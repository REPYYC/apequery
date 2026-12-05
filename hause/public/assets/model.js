/* HAUSE teaching model. Built from hause/src/model with esbuild + three.js. Do not edit by hand. */
(()=>{var yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jc=0,cl=1,Qc=2;var Qs=1,eh=2,ps=3,Si=0,en=1,Ht=2,Vn=0,ms=1,gs=2,hl=3,ul=4,th=5;var Ui=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,dl=204,fl=205,hh=206,uh=207,dh=208,fh=209,ph=210,mh=211,gh=212,_h=213,xh=214,Hr=0,Gr=1,Wr=2,rs=3,Xr=4,qr=5,Yr=6,Zr=7,ba=0,yh=1,vh=2,Cn=0,pl=1,ml=2,gl=3,_l=4,xl=5,yl=6,vl=7;var Sl=300,Mi=301,Fi=302,wa=303,Ea=304,er=306,$r=1e3,On=1001,Jr=1002,kt=1003,Sh=1004;var tr=1005;var Vt=1006,Ta=1007;var bi=1008;var rn=1009,Ml=1010,bl=1011,_s=1012,Aa=1013,Pn=1014,In=1015,Ln=1016,Ra=1017,Ca=1018,xs=1020,wl=35902,El=35899,Tl=1021,Al=1022,yn=1023,Bn=1026,wi=1027,Rl=1028,Pa=1029,Ei=1030,Ia=1031;var La=1033,nr=33776,ir=33777,sr=33778,rr=33779,Da=35840,Na=35841,Ua=35842,Fa=35843,Oa=36196,Ba=37492,ka=37496,za=37488,Va=37489,ar=37490,Ha=37491,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,$a=37814,Ja=37815,Ka=37816,ja=37817,Qa=37818,eo=37819,to=37820,no=37821,io=36492,so=36494,ro=36495,ao=36283,oo=36284,or=36285,lo=36286;var Ls=2300,Kr=2301,zr=2302,tl=2303,nl=2400,il=2401,sl=2402;var Mh=3200;var co=0,bh=1,Qn="",dn="srgb",Ds="srgb-linear",Ns="linear",dt="srgb";var Vr=7680;var wh=519,Eh=512,Th=513,Ah=514,ho=515,Rh=516,Ch=517,uo=518,Ph=519,Ih=35044;var Cl="300 es",Tn=2e3,as=2001;function ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Us(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lh(){let n=Us("canvas");return n.style.display="block",n}var wc={},os=null;function Pl(...n){let e="THREE."+n.shift();os?os("log",e,...n):console.log(e,...n)}function Dh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=Dh(n);let e="THREE."+n.shift();if(os)os("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Dh(n);let e="THREE."+n.shift();if(os)os("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Li(...n){let e=n.join(" ");e in wc||(wc[e]=!0,ze(...n))}function Nh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Uh={[Hr]:Gr,[Wr]:Yr,[Xr]:Zr,[rs]:qr,[Gr]:Hr,[Yr]:Wr,[Zr]:Xr,[qr]:rs},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ec=1234567,Ps=Math.PI/180,ls=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Il(n,e){return(n%e+e)%e}function ed(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function td(n,e,t){return n!==e?(t-n)/(e-n):0}function Is(n,e,t){return(1-t)*n+t*e}function nd(n,e,t,i){return Is(n,e,1-Math.exp(-t*i))}function id(n,e=1){return e-Math.abs(Il(n,e*2)-e)}function sd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ad(n,e){return n+Math.floor(Math.random()*(e-n+1))}function od(n,e){return n+Math.random()*(e-n)}function ld(n){return n*(.5-Math.random())}function cd(n){n!==void 0&&(Ec=n);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(n){return n*Ps}function ud(n){return n*ls}function dd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function md(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*_,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*_,o*l);break;case"ZYZ":n.set(c*_,c*p,o*h,o*l);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ll={DEG2RAD:Ps,RAD2DEG:ls,generateUUID:ys,clamp:nt,euclideanModulo:Il,mapLinear:ed,inverseLerp:td,lerp:Is,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:ad,randFloat:od,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:dd,ceilPowerOfTwo:fd,floorPowerOfTwo:pd,setQuaternionFromProperEuler:md,normalize:jt,denormalize:is},Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var Ye=Ol,Qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],_=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==p||h!==_){let m=c*u+l*p+h*_+d*S;m<0&&(u=-u,p=-p,_=-_,S=-S,m=-m);let f=1-o;if(m<.9995){let A=Math.acos(m),P=Math.sin(A);f=Math.sin(f*A)/P,o=Math.sin(o*A)/P,c=c*f+u*o,l=l*f+p*o,h=h*f+_*o,d=d*f+S*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+_*o,d=d*f+S*o;let A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+h*d+c*p-l*u,e[t+1]=c*_+h*u+l*d-o*p,e[t+2]=l*_+h*p+o*u-c*d,e[t+3]=h*_-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d+u*p*_;break;case"YZX":this._x=u*h*d+l*p*_,this._y=l*p*d+u*h*_,this._z=l*h*_-u*p*d,this._w=l*h*d-u*p*_;break;case"XZY":this._x=u*h*d-l*p*_,this._y=l*p*d-u*h*_,this._z=l*h*_+u*p*d,this._w=l*h*d+u*p*_;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bl=class Bl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;var U=Bl,Do=new U,Tc=new Qt,kl=class kl{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],S=s[0],m=s[3],f=s[6],A=s[1],P=s[4],M=s[7],E=s[2],y=s[5],w=s[8];return r[0]=a*S+o*A+c*E,r[3]=a*m+o*P+c*y,r[6]=a*f+o*M+c*w,r[1]=l*S+h*A+d*E,r[4]=l*m+h*P+d*y,r[7]=l*f+h*M+d*w,r[2]=u*S+p*A+_*E,r[5]=u*m+p*P+_*y,r[8]=u*f+p*M+_*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,_=t*d+i*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=d*S,e[1]=(s*l-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*c-l*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;var qe=kl,No=new qe,Ac=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let n={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Li("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Li("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ds]:{primaries:e,whitePoint:i,transfer:Ns,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var at=gd();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,jr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wi===void 0&&(Wi=Us("canvas")),Wi.width=e.width,Wi.height=e.height;let s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jn(t[i]/255)*255):t[i]=jn(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,cs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var xd=0,Fo=new U,nn=class n extends An{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=On,s=On,r=Vt,a=bi,o=yn,c=rn,l=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ys(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Sl;nn.DEFAULT_ANISOTROPY=1;var zl=class zl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],_=c[9],S=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,M=(p+1)/2,E=(f+1)/2,y=(h+u)/4,w=(d+S)/4,x=(_+m)/4;return P>M&&P>E?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=y/i,r=w/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=x/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=w/r,s=x/r),this.set(i,s,r,t),this}let A=Math.sqrt((m-_)*(m-_)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(d-S)/A,this.z=(u-h)/A,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;var Tt=zl,Qr=class extends An{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new nn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Qr{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fs=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ma=class Ma{constructor(e,t,i,s,r,a,o,c,l,h,d,u,p,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,p,_,S,m)}set(e,t,i,s,r,a,o,c,l,h,d,u,p,_,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,_=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+_*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=_+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,_=l*h,S=l*d;t[0]=u+S*o,t[4]=_*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-_,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,_=l*h,S=l*d;t[0]=u-S*o,t[4]=-a*d,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,_=o*h,S=o*d;t[0]=c*h,t[4]=_*l-p,t[8]=u*l+S,t[1]=c*d,t[5]=S*l+u,t[9]=p*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,_=o*c,S=o*l;t[0]=c*h,t[4]=S-u*d,t[8]=_*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+_,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*l,_=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+S,t[5]=a*h,t[9]=p*d-_,t[2]=_*d-p,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,vd)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ri.crossVectors(i,hn),ri.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ri.crossVectors(i,hn)),ri.normalize(),_r.crossVectors(hn,ri),s[0]=ri.x,s[4]=_r.x,s[8]=hn.x,s[1]=ri.y,s[5]=_r.y,s[9]=hn.y,s[2]=ri.z,s[6]=_r.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],S=i[6],m=i[10],f=i[14],A=i[3],P=i[7],M=i[11],E=i[15],y=s[0],w=s[4],x=s[8],b=s[12],R=s[1],C=s[5],F=s[9],z=s[13],D=s[2],G=s[6],K=s[10],Y=s[14],ie=s[3],q=s[7],ne=s[11],se=s[15];return r[0]=a*y+o*R+c*D+l*ie,r[4]=a*w+o*C+c*G+l*q,r[8]=a*x+o*F+c*K+l*ne,r[12]=a*b+o*z+c*Y+l*se,r[1]=h*y+d*R+u*D+p*ie,r[5]=h*w+d*C+u*G+p*q,r[9]=h*x+d*F+u*K+p*ne,r[13]=h*b+d*z+u*Y+p*se,r[2]=_*y+S*R+m*D+f*ie,r[6]=_*w+S*C+m*G+f*q,r[10]=_*x+S*F+m*K+f*ne,r[14]=_*b+S*z+m*Y+f*se,r[3]=A*y+P*R+M*D+E*ie,r[7]=A*w+P*C+M*G+E*q,r[11]=A*x+P*F+M*K+E*ne,r[15]=A*b+P*z+M*Y+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],_=e[3],S=e[7],m=e[11],f=e[15],A=c*p-l*u,P=o*p-l*d,M=o*u-c*d,E=a*p-l*h,y=a*u-c*h,w=a*d-o*h;return t*(S*A-m*P+f*M)-i*(_*A-m*E+f*y)+s*(_*P-S*E+f*w)-r*(_*M-S*y+m*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],_=e[12],S=e[13],m=e[14],f=e[15],A=t*o-i*a,P=t*c-s*a,M=t*l-r*a,E=i*c-s*o,y=i*l-r*o,w=s*l-r*c,x=h*S-d*_,b=h*m-u*_,R=h*f-p*_,C=d*m-u*S,F=d*f-p*S,z=u*f-p*m,D=A*z-P*F+M*C+E*R-y*b+w*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(o*z-c*F+l*C)*G,e[1]=(s*F-i*z-r*C)*G,e[2]=(S*w-m*y+f*E)*G,e[3]=(u*y-d*w-p*E)*G,e[4]=(c*R-a*z-l*b)*G,e[5]=(t*z-s*R+r*b)*G,e[6]=(m*M-_*w-f*P)*G,e[7]=(h*w-u*M+p*P)*G,e[8]=(a*F-o*R+l*x)*G,e[9]=(i*R-t*F-r*x)*G,e[10]=(_*y-S*M+f*A)*G,e[11]=(d*M-h*y-p*A)*G,e[12]=(o*b-a*C-c*x)*G,e[13]=(t*C-i*b+s*x)*G,e[14]=(S*P-_*E-m*A)*G,e[15]=(h*E-d*P+u*A)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,_=r*d,S=a*h,m=a*d,f=o*d,A=c*l,P=c*h,M=c*d,E=i.x,y=i.y,w=i.z;return s[0]=(1-(S+f))*E,s[1]=(p+M)*E,s[2]=(_-P)*E,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(u+f))*y,s[6]=(m+A)*y,s[7]=0,s[8]=(_+P)*w,s[9]=(m-A)*w,s[10]=(1-(u+S))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length(),o=Xi.set(s[4],s[5],s[6]).length(),c=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,h=1/o,d=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,t.setFromRotationMatrix(bn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Tn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),_,S;if(c)_=r/(a-r),S=a*r/(a-r);else if(o===Tn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===as)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Tn,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),_,S;if(c)_=1/(a-r),S=a/(a-r);else if(o===Tn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===as)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ma.prototype.isMatrix4=!0;var pt=Ma,Xi=new U,bn=new pt,yd=new U(0,0,0),vd=new U(1,1,1),ri=new U,_r=new U,hn=new U,Cc=new pt,Pc=new Qt,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sd=0,Ic=new U,qi=new Qt,Yn=new pt,xr=new U,Es=new U,Md=new U,bd=new Qt,Lc=new U(1,0,0),Dc=new U(0,1,0),Nc=new U(0,0,1),Uc={type:"added"},wd={type:"removed"},Yi={type:"childadded",child:null},Oo={type:"childremoved",child:null},zt=class n extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Rn,i=new Qt,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Nc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xr.copy(e):xr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Es,xr,this.up):Yn.lookAt(xr,Es,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Yn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Oo.child=e,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zt.DEFAULT_UP=new U(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),f=this._getHandJoint(l,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Il(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Bo(a,r,e+1/3),this.g=Bo(a,r,e),this.b=Bo(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=Fh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return at.workingToColorSpace(Xt.copy(this),e),Math.round(nt(Xt.r*255,0,255))*65536+Math.round(nt(Xt.g*255,0,255))*256+Math.round(nt(Xt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=dn){at.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(yr);let i=Is(ai.h,yr.h,t),s=Is(ai.s,yr.s,t),r=Is(ai.l,yr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Ze;Ze.NAMES=Fh;var Bs=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new U,Zn=new U,ko=new U,$n=new U,Zi=new U,$i=new U,Fc=new U,zo=new U,Vo=new U,Ho=new U,Go=new Tt,Wo=new Tt,Xo=new Tt,hi=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),Zn.subVectors(i,t),ko.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Zn),c=wn.dot(ko),l=Zn.dot(Zn),h=Zn.dot(ko),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,_=(a*h-o*c)*u;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(e,t),Wo.fromBufferAttribute(e,i),Xo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),Zn.subVectors(e,t),wn.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,i),$i.subVectors(r,i),zo.subVectors(e,i);let c=Zi.dot(zo),l=$i.dot(zo);if(c<=0&&l<=0)return t.copy(i);Vo.subVectors(e,s);let h=Zi.dot(Vo),d=$i.dot(Vo);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Zi,a);Ho.subVectors(e,r);let p=Zi.dot(Ho),_=$i.dot(Ho);if(_>=0&&p<=_)return t.copy(r);let S=p*l-c*_;if(S<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector($i,o);let m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return Fc.subVectors(r,s),o=(d-h)/(d-h+(p-_)),t.copy(s).addScaledVector(Fc,o);let f=1/(m+S+u);return a=S*f,o=u*f,t.copy(i).addScaledVector(Zi,a).addScaledVector($i,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vr.copy(i.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),Sr.subVectors(this.max,Ts),Ji.subVectors(e.a,Ts),Ki.subVectors(e.b,Ts),ji.subVectors(e.c,Ts),oi.subVectors(Ki,Ji),li.subVectors(ji,Ki),Ri.subVectors(Ji,ji);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ri.z,Ri.y,oi.z,0,-oi.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!qo(t,Ji,Ki,ji,Sr)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,Ji,Ki,ji,Sr))?!1:(Mr.crossVectors(oi,li),t=[Mr.x,Mr.y,Mr.z],qo(t,Ji,Ki,ji,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Jn=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,vr=new ui,Ji=new U,Ki=new U,ji=new U,oi=new U,li=new U,Ri=new U,Ts=new U,Sr=new U,Mr=new U,Ci=new U;function qo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ci.fromArray(n,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=i.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lt=new U,br=new Ye,Td=0,_n=class extends An{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ih,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),i=jt(i,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var ks=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var zs=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ad=new ui,As=new U,Yo=new U,di=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ad.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(As,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Yo)),this.expandByPoint(As.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rd=0,gn=new pt,Zo=new zt,Qi=new U,un=new ui,Rs=new ui,Bt=new U,At=class n extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ju(e)?zs:ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(un.min,Rs.min),un.expandByPoint(Bt),Bt.addVectors(un.max,Rs.max),un.expandByPoint(Bt)):(un.expandByPoint(Rs.min),un.expandByPoint(Rs.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bt.fromBufferAttribute(o,l),c&&(Qi.fromBufferAttribute(e,l),Bt.add(Qi)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let x=0;x<i.count;x++)o[x]=new U,c[x]=new U;let l=new U,h=new U,d=new U,u=new Ye,p=new Ye,_=new Ye,S=new U,m=new U;function f(x,b,R){l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,R),h.sub(l),d.sub(l),p.sub(u),_.sub(u);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(S.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(C),o[x].add(S),o[b].add(S),o[R].add(S),c[x].add(m),c[b].add(m),c[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let x=0,b=A.length;x<b;++x){let R=A[x],C=R.start,F=R.count;for(let z=C,D=C+F;z<D;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let P=new U,M=new U,E=new U,y=new U;function w(x){E.fromBufferAttribute(s,x),y.copy(E);let b=o[x];P.copy(b),P.sub(E.multiplyScalar(E.dot(b))).normalize(),M.crossVectors(y,b);let C=M.dot(c[x])<0?-1:1;a.setXYZW(x,P.x,P.y,P.z,C)}for(let x=0,b=A.length;x<b;++x){let R=A[x],C=R.start,F=R.count;for(let z=C,D=C+F;z<D;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,_=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let f=0;f<h;f++)u[_++]=l[p++]}return new _n(u,h,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new U,Cd=new U,Pd=new qe,fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$o.subVectors(i,t).cross(Cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pd.getNormalMatrix(e),s=this.coplanarPoint($o).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Id=0,kn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=ms,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Kn=new U,Jo=new U,wr=new U,Er=new U,fi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jo.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Er.dot(this.direction),c=-Er.dot(wr),l=Er.lengthSq(),h=Math.abs(1-a*a),d,u,p,_;if(h>0)if(d=a*c-o,u=a*o-c,_=r*h,d>=0)if(u>=-_)if(u<=_){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jo).addScaledVector(wr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);let i=Kn.dot(this.direction),s=Kn.dot(Kn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,_=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=i.x-a.x,A=i.y-a.y,P=i.z-a.z,M=Math.abs(c),E=Math.abs(l),y=Math.abs(h),w,x,b,R,C,F,z,D,G,K,Y,ie;if(M>=E&&M>=y?(b=c,F=d,G=_,ie=f,c>=0?(w=l,x=h,R=u,C=p,z=S,D=m,K=A,Y=P):(w=h,x=l,R=p,C=u,z=m,D=S,K=P,Y=A)):E>=y?(b=l,F=u,G=S,ie=A,l>=0?(w=h,x=c,R=p,C=d,z=m,D=_,K=P,Y=f):(w=c,x=h,R=d,C=p,z=_,D=m,K=f,Y=P)):(b=h,F=p,G=m,ie=P,h>=0?(w=c,x=l,R=d,C=u,z=_,D=S,K=f,Y=A):(w=l,x=c,R=u,C=d,z=S,D=_,K=A,Y=f)),b===0)return null;let q=w/b,ne=x/b,se=1/b,Fe=R-q*F,Le=C-ne*F,ft=z-q*G,ae=D-ne*G,ue=K-q*ie,B=Y-ne*ie,Z=ue*ae-B*ft,oe=Fe*B-Le*ue,ke=ft*Le-ae*Fe;if(s){if(Z<0||oe<0||ke<0)return null}else if((Z<0||oe<0||ke<0)&&(Z>0||oe>0||ke>0))return null;let we=Z+oe+ke;if(we===0)return null;let $e=se*(Z*F+oe*G+ke*ie);return(we>0?$e<0:$e>0)?null:this.at($e/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oc=new pt,Pi=new fi,Tr=new di,Bc=new U,Ar=new U,Rr=new U,Cr=new U,Ko=new U,Pr=new U,kc=new U,Ir=new U,Ct=class extends zt{constructor(e=new At,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ko.fromBufferAttribute(d,e),a?Pr.addScaledVector(Ko,h):Pr.addScaledVector(Ko.sub(t),h))}t.add(Pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Tr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Tr,Bc)===null||Pi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Oc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Oc),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],f=a[m.materialIndex],A=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,E=P;M<E;M+=3){let y=o.getX(M),w=o.getX(M+1),x=o.getX(M+2);s=Lr(this,f,e,i,l,h,d,y,w,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=_,f=S;m<f;m+=3){let A=o.getX(m),P=o.getX(m+1),M=o.getX(m+2);s=Lr(this,a,e,i,l,h,d,A,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let m=u[_],f=a[m.materialIndex],A=Math.max(m.start,p.start),P=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,E=P;M<E;M+=3){let y=M,w=M+1,x=M+2;s=Lr(this,f,e,i,l,h,d,y,w,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let m=_,f=S;m<f;m+=3){let A=m,P=m+1,M=m+2;s=Lr(this,a,e,i,l,h,d,A,P,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ld(n,e,t,i,s,r,a,o){let c;if(e.side===en?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Si,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ir);return l<t.near||l>t.far?null:{distance:l,point:Ir.clone(),object:n}}function Lr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ar),n.getVertexPosition(c,Rr),n.getVertexPosition(l,Cr);let h=Ld(n,e,t,i,Ar,Rr,Cr,kc);if(h){let d=new U;hi.getBarycoord(kc,Ar,Rr,Cr,d),s&&(h.uv=hi.getInterpolatedAttribute(s,o,c,l,d,new Ye)),r&&(h.uv1=hi.getInterpolatedAttribute(r,o,c,l,d,new Ye)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,c,l,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};hi.getNormal(Ar,Rr,Cr,u.normal),h.face=u,h.barycoord=d}return h}var ta=class extends nn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=kt,h=kt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=new di,Dd=new Ye(.5,.5),Dr=new U,us=class{constructor(e=new fn,t=new fn,i=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],_=r[8],S=r[9],m=r[10],f=r[11],A=r[12],P=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,f-_,E-A).normalize(),s[1].setComponents(l+a,p+h,f+_,E+A).normalize(),s[2].setComponents(l+o,p+d,f+S,E+P).normalize(),s[3].setComponents(l-o,p-d,f-S,E-P).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,p-u,f-m,E-M).normalize();else if(s[4].setComponents(l-c,p-u,f-m,E-M).normalize(),t===Tn)s[5].setComponents(l+c,p+u,f+m,E+M).normalize();else if(t===as)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=Dd.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zn=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},na=new U,ia=new U,zc=new pt,Cs=new fi,Nr=new di,jo=new U,Vc=new U,Vs=class extends zt{constructor(e=new At,t=new zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)na.fromBufferAttribute(t,s-1),ia.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=na.distanceTo(ia);e.setAttribute("lineDistance",new Qe(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;zc.copy(s).invert(),Cs.copy(e.ray).applyMatrix4(zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=p,m=_-1;S<m;S+=l){let f=h.getX(S),A=h.getX(S+1),P=Ur(this,e,Cs,c,f,A,S);P&&t.push(P)}if(this.isLineLoop){let S=h.getX(_-1),m=h.getX(p),f=Ur(this,e,Cs,c,S,m,_-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let S=p,m=_-1;S<m;S+=l){let f=Ur(this,e,Cs,c,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Ur(this,e,Cs,c,_-1,p,_-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ur(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(na.fromBufferAttribute(o,s),ia.fromBufferAttribute(o,r),t.distanceSqToSegment(na,ia,jo,Vc)>i)return;jo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(jo);if(!(l<e.near||l>e.far))return{distance:l,point:Vc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Hc=new U,Gc=new U,Di=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Hc.fromBufferAttribute(t,s),Gc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hc.distanceTo(Gc);e.setAttribute("lineDistance",new Qe(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hs=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sa=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wc=new pt,rl=new fi,Fr=new di,Or=new U,Gs=class extends zt{constructor(e=new At,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,e.ray.intersectsSphere(Fr)===!1)return;Wc.copy(s).invert(),rl.copy(e.ray).applyMatrix4(Wc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=u,S=p;_<S;_++){let m=l.getX(_);Or.fromBufferAttribute(d,m),Xc(Or,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,S=p;_<S;_++)Or.fromBufferAttribute(d,_),Xc(Or,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xc(n,e,t,i,s,r,a){let o=rl.distanceSqToPoint(n);if(o<t){let c=new U;rl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ws=class extends nn{constructor(e=[],t=Mi,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var pi=class extends nn{constructor(e,t,i=Pn,s,r,a,o=kt,c=kt,l,h=Bn,d=1){if(h!==Bn&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends pi{constructor(e,t=Pn,i=Mi,s,r,a=kt,o=kt,c,l=Bn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ds=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function _(S,m,f,A,P,M,E,y,w,x,b){let R=M/w,C=E/x,F=M/2,z=E/2,D=y/2,G=w+1,K=x+1,Y=0,ie=0,q=new U;for(let ne=0;ne<K;ne++){let se=ne*C-z;for(let Fe=0;Fe<G;Fe++){let Le=Fe*R-F;q[S]=Le*A,q[m]=se*P,q[f]=D,l.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[f]=y>0?1:-1,h.push(q.x,q.y,q.z),d.push(Fe/w),d.push(1-ne/x),Y+=1}}for(let ne=0;ne<x;ne++)for(let se=0;se<w;se++){let Fe=u+se+G*ne,Le=u+se+G*(ne+1),ft=u+(se+1)+G*(ne+1),ae=u+(se+1)+G*ne;c.push(Fe,Le,ae),c.push(Le,ft,ae),ie+=6}o.addGroup(p,ie,b),p+=ie,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ni=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],_=[],S=[],m=[];for(let f=0;f<h;f++){let A=f*u-a;for(let P=0;P<l;P++){let M=P*d-r;_.push(M,-A,0),S.push(0,0,1),m.push(P/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<o;A++){let P=A+l*f,M=A+l*(f+1),E=A+1+l*(f+1),y=A+1+l*f;p.push(P,M,y),p.push(M,E,y)}this.setIndex(p),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(S,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Oi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qc(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=Oi(n[t]);for(let s in i)e[s]=i[s]}return e}function qc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Oh={clone:Oi,merge:$t},Ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ud,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=Nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},aa=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qs=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ba,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function es(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var mi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends mi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:r=e,o=2*t-i;break;case sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case il:a=e,c=2*i-t;break;case sl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-t)/(s-t),S=_*_,m=S*_,f=-u*m+2*u*S-u*_,A=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*_+1,P=(-1-p)*m+(1.5+p)*S+.5*_,M=p*m-p*S;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+A*a[l+E]+P*a[c+E]+M*a[d+E];return r}},ha=class extends mi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},ua=class extends mi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},da=class extends mi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-t)/(s-t),S=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*_;return r}let u=o*2,p=e-1;for(let _=0;_!==o;++_){let S=a[l+_],m=a[c+_],f=p*u+_*2,A=d[f],P=d[f+1],M=e*u+_*2,E=h[M],y=h[M+1],w=Bd(i,t,A,E,s);r[_]=Bh(w,S,P,y,m)}return r}};function Bh(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Od(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Bd(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Bh(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Od(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Qo(e.settings)&&(i.settings={inTangents:es(e.settings.inTangents,Array),outTangents:es(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case zr:t=this.InterpolantFactoryMethodSmooth;break;case tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Qo(this.settings)&&(Yc(this.settings.inTangents,e),Yc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Qu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let _=0;_!==i;++_){let S=t[d+_];if(S!==t[u+_]||S!==t[p+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Kr;var gi=class extends pn{constructor(e,t,i){super(e,t,i)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ls;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends pn{constructor(e,t,i,s){super(e,t,i,s)}};fa.prototype.ValueTypeName="color";var pa=class extends pn{constructor(e,t,i,s){super(e,t,i,s)}};pa.prototype.ValueTypeName="number";var ma=class extends mi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Qt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ys=class extends pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends pn{constructor(e,t,i){super(e,t,i)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ls;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends pn{constructor(e,t,i,s){super(e,t,i,s)}};ga.prototype.ValueTypeName="vector";var _a=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new _a,xa=class{constructor(e){this.manager=e!==void 0?e:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$s=class extends Zs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new pt,Zc=new U,$c=new U,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),$c.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($c),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===as||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Br=new U,kr=new Qt,Fn=new U,Js=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,kr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Br,kr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,kr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new U,Jc=new Ye,Kc=new Ye,qt=class extends Js{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Kc),t.subVectors(Kc,Jc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fs=class extends Js{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},al=class extends ya{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new al}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ts=-90,ns=1,va=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(ts,ns,e,t);s.layers=this.layers,this.add(s);let r=new qt(ts,ns,e,t);r.layers=this.layers,this.add(r);let a=new qt(ts,ns,e,t);a.layers=this.layers,this.add(a);let o=new qt(ts,ns,e,t);o.layers=this.layers,this.add(o);let c=new qt(ts,ns,e,t);c.layers=this.layers,this.add(c);let l=new qt(ts,ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===as)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Sa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nl="\\[\\]\\.:\\/",kd=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",zd="[^"+Nl.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Hd=/(WCOD+)?/.source.replace("WCOD",zd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Xd=new RegExp("^"+Vd+Hd+Gd+Wd+"$"),qd=["material","materials","bones","map"],ol=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kd,"")}static parseTrackName(e){let t=Xd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ol;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var xi=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vl=class Vl{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Vl.prototype.isMatrix2=!0;var ll=Vl;var js=class extends An{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fl(n,e,t,i){let s=Yd(i);switch(t){case Tl:return n*e;case Rl:return n*e/s.components*s.byteLength;case Pa:return n*e/s.components*s.byteLength;case Ei:return n*e*2/s.components*s.byteLength;case Ia:return n*e*2/s.components*s.byteLength;case Al:return n*e*3/s.components*s.byteLength;case yn:return n*e*4/s.components*s.byteLength;case La:return n*e*4/s.components*s.byteLength;case nr:case ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:case Fa:return Math.max(n,16)*Math.max(e,8)/4;case Da:case Ua:return Math.max(n,8)*Math.max(e,8)/2;case Oa:case Ba:case za:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:case ar:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case to:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case no:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case io:case so:case ro:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ao:case oo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case or:case lo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yd(n){switch(n){case rn:case Ml:return{byteLength:1,components:1};case _s:case bl:case Ln:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case Pn:case Aa:case In:return{byteLength:4,components:1};case wl:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function ou(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $d(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){let _=d[u],S=d[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++u,d[u]=S)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let S=d[p];n.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Gf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,$f=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jf=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,op=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ym=`#define PHONG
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
}`,vm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Sm=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Em=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Qd,alphatest_fragment:ef,alphatest_pars_fragment:tf,aomap_fragment:nf,aomap_pars_fragment:sf,batching_pars_vertex:rf,batching_vertex:af,begin_vertex:of,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:pf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:_f,color_pars_vertex:xf,color_vertex:yf,common:vf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:bf,displacementmap_vertex:wf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Tf,colorspace_fragment:Af,colorspace_pars_fragment:Rf,envmap_fragment:Cf,envmap_common_pars_fragment:Pf,envmap_pars_fragment:If,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Gf,envmap_vertex:Df,fog_vertex:Nf,fog_pars_vertex:Uf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:kf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Hf,lights_toon_fragment:Wf,lights_toon_pars_fragment:Xf,lights_phong_fragment:qf,lights_phong_pars_fragment:Yf,lights_physical_fragment:Zf,lights_physical_pars_fragment:$f,lights_fragment_begin:Jf,lights_fragment_maps:Kf,lights_fragment_end:jf,lightprobes_pars_fragment:Qf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:yp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Tp,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:kp,skinnormal_vertex:zp,specularmap_fragment:Vp,specularmap_pars_fragment:Hp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:$p,worldpos_vertex:Jp,background_vert:Kp,background_frag:jp,backgroundCube_vert:Qp,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distance_vert:rm,distance_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:ym,meshphong_frag:vm,meshphysical_vert:Sm,meshphysical_frag:Mm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Em,points_frag:Tm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},ye={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Gn={basic:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:$t([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:$t([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:$t([ye.points,ye.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:$t([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:$t([ye.common,ye.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:$t([ye.sprite,ye.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:$t([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:$t([ye.lights,ye.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Gn.physical={uniforms:$t([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var fo={r:0,b:0,g:0},Im=new pt,lu=new qe;lu.set(-1,0,0,0,1,0,0,0,1);function Lm(n,e,t,i,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function p(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){let M=A.backgroundBlurriness>0;P=e.get(P,M)}return P}function _(A){let P=!1,M=p(A);M===null?m(a,o):M&&M.isColor&&(m(M,1),P=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,P){let M=p(P);M&&(M.isCubeTexture||M.mapping===er)?(l===void 0&&(l=new Ct(new ds(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Oi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lu),l.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ct(new Ni(2,2),new Zt({name:"BackgroundMaterial",uniforms:Oi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=at.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,P){A.getRGB(fo,Dl(n)),t.buffers.color.setClear(fo.r,fo.g,fo.b,P,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,P=1){a.set(A),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,m(a,o)},render:_,addToRenderList:S,dispose:f}}function Dm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,F,z,D,G){let K=!1,Y=d(C,D,z,F);r!==Y&&(r=Y,l(r.object)),K=p(C,D,z,G),K&&_(C,D,z,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(C,F,z,D),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function d(C,F,z,D){let G=D.wireframe===!0,K=i[F.id];K===void 0&&(K={},i[F.id]=K);let Y=C.isInstancedMesh===!0?C.id:0,ie=K[Y];ie===void 0&&(ie={},K[Y]=ie);let q=ie[z.id];q===void 0&&(q={},ie[z.id]=q);let ne=q[G];return ne===void 0&&(ne=u(c()),q[G]=ne),ne}function u(C){let F=[],z=[],D=[];for(let G=0;G<t;G++)F[G]=0,z[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,F,z,D){let G=r.attributes,K=F.attributes,Y=0,ie=z.getAttributes();for(let q in ie)if(ie[q].location>=0){let se=G[q],Fe=K[q];if(Fe===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Fe=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Fe=C.instanceColor)),se===void 0||se.attribute!==Fe||Fe&&se.data!==Fe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function _(C,F,z,D){let G={},K=F.attributes,Y=0,ie=z.getAttributes();for(let q in ie)if(ie[q].location>=0){let se=K[q];se===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));let Fe={};Fe.attribute=se,se&&se.data&&(Fe.data=se.data),G[q]=Fe,Y++}r.attributes=G,r.attributesNum=Y,r.index=D}function S(){let C=r.newAttributes;for(let F=0,z=C.length;F<z;F++)C[F]=0}function m(C){f(C,0)}function f(C,F){let z=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;z[C]=1,D[C]===0&&(n.enableVertexAttribArray(C),D[C]=1),G[C]!==F&&(n.vertexAttribDivisor(C,F),G[C]=F)}function A(){let C=r.newAttributes,F=r.enabledAttributes;for(let z=0,D=F.length;z<D;z++)F[z]!==C[z]&&(n.disableVertexAttribArray(z),F[z]=0)}function P(C,F,z,D,G,K,Y){Y===!0?n.vertexAttribIPointer(C,F,z,G,K):n.vertexAttribPointer(C,F,z,D,G,K)}function M(C,F,z,D){S();let G=D.attributes,K=z.getAttributes(),Y=F.defaultAttributeValues;for(let ie in K){let q=K[ie];if(q.location>=0){let ne=G[ie];if(ne===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor)),ne!==void 0){let se=ne.normalized,Fe=ne.itemSize,Le=e.get(ne);if(Le===void 0)continue;let ft=Le.buffer,ae=Le.type,ue=Le.bytesPerElement,B=ae===n.INT||ae===n.UNSIGNED_INT||ne.gpuType===Aa;if(ne.isInterleavedBufferAttribute){let Z=ne.data,oe=Z.stride,ke=ne.offset;if(Z.isInstancedInterleavedBuffer){for(let we=0;we<q.locationSize;we++)f(q.location+we,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<q.locationSize;we++)m(q.location+we);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let we=0;we<q.locationSize;we++)P(q.location+we,Fe/q.locationSize,ae,se,oe*ue,(ke+Fe/q.locationSize*we)*ue,B)}else{if(ne.isInstancedBufferAttribute){for(let Z=0;Z<q.locationSize;Z++)f(q.location+Z,ne.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Z=0;Z<q.locationSize;Z++)m(q.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Z=0;Z<q.locationSize;Z++)P(q.location+Z,Fe/q.locationSize,ae,se,Fe*ue,Fe/q.locationSize*Z*ue,B)}}else if(Y!==void 0){let se=Y[ie];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(q.location,se);break;case 3:n.vertexAttrib3fv(q.location,se);break;case 4:n.vertexAttrib4fv(q.location,se);break;default:n.vertexAttrib1fv(q.location,se)}}}}A()}function E(){b();for(let C in i){let F=i[C];for(let z in F){let D=F[z];for(let G in D){let K=D[G];for(let Y in K)h(K[Y].object),delete K[Y];delete D[G]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;let F=i[C.id];for(let z in F){let D=F[z];for(let G in D){let K=D[G];for(let Y in K)h(K[Y].object),delete K[Y];delete D[G]}}delete i[C.id]}function w(C){for(let F in i){let z=i[F];for(let D in z){let G=z[D];if(G[C.id]===void 0)continue;let K=G[C.id];for(let Y in K)h(K[Y].object),delete K[Y];delete G[C.id]}}}function x(C){for(let F in i){let z=i[F],D=C.isInstancedMesh===!0?C.id:0,G=z[D];if(G!==void 0){for(let K in G){let Y=G[K];for(let ie in Y)h(Y[ie].object),delete Y[ie];delete G[K]}delete z[D],Object.keys(z).length===0&&delete i[F]}}}function b(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:m,disableUnusedAttributes:A}}function Nm(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==yn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let x=w===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==rn&&w!==In&&!x&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ze("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:M,maxSamples:E,samples:y}}function Fm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new fn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let _=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let A=r?0:i,P=A*4,M=f.clippingState||null;c.value=M,M=h(_,u,P,p);for(let E=0;E!==P;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,_){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=c.value,_!==!0||m===null){let f=p+S*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let P=0,M=p;P!==S;++P,M+=4)a.copy(d[P]).applyMatrix4(A,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Ss=4,Om=6,Bm=20,km=256,lr=new fs,zh=new Ze,Hl=null,Gl=0,Wl=0,Xl=!1,zm=new U,Bi=new U,mo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=zm}=r;Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ln,format:yn,colorSpace:Ds,depthBuffer:!1},s=Vh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vm(r)),this._blurMaterial=Gm(r,e,t),this._ggxMaterial=Hm(r,e,t)}return s}_compileMaterial(e){let t=new Ct(new At,e);this._renderer.compile(t,lr)}_sceneToCubeUV(e,t,i,s,r){let c=new qt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(zh),d.toneMapping=Cn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ct(new ds,new xn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,f=!1,A=e.background;A?A.isColor&&(m.color.copy(A),e.background=null,f=!0):(m.color.copy(zh),f=!0);for(let P=0;P<6;P++){let M=P%3;M===0?(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[P],r.y,r.z)):M===1?(c.up.set(0,0,l[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[P],r.z)):(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[P]));let E=this._cubeSize;vs(s,M*E,P>2?E:0,E,E),d.setRenderTarget(s),f&&d.render(S,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Mi||e.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;vs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,lr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,p=d*u,{_lodMax:_}=this,S=this._sizeLods[i],m=3*S*(i>_-Ss?i-_+Ss:0),f=4*(this._cubeSize-S);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=_-t,vs(r,m,f,3*S,2*S),s.setRenderTarget(r),s.render(o,lr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-i,vs(e,m,f,3*S,2*S),s.setRenderTarget(e),s.render(o,lr)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Ss?s-this._lodMax+Ss:0),u=4*(this._cubeSize-h);vs(t,d,u,3*h,2*h),a.setRenderTarget(t),a.render(c,lr)}};function Vm(n){let e=[],t=[],i=n,s=n-Ss+1+Om;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,_=new Float32Array(p*u*d),S=new Float32Array(p*u*d);for(let f=0;f<d;f++){let A=f%3*2/3-1,P=f>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(M,p*u*f);for(let E=0;E<u;E++){let y=h[E*2]*2-1,w=h[E*2+1]*2-1;f===0?Bi.set(1,w,y):f===1?Bi.set(-y,1,-w):f===2?Bi.set(-y,w,1):f===3?Bi.set(-1,w,-y):f===4?Bi.set(-y,-1,w):Bi.set(y,w,-1),Bi.toArray(S,(f*u+E)*p)}}let m=new At;m.setAttribute("position",new _n(_,p)),m.setAttribute("outputDirection",new _n(S,p)),t.push(new Ct(m,null)),i>Ss&&i--}return{lodMeshes:t,sizeLods:e}}function Vh(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=er,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Hm(n,e,t){return new Zt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:km,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Gm(n,e,t){return new Zt({name:"SphericalGaussianBlur",defines:{SAMPLES:Bm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Hh(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Gh(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function xo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var go=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Oi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Vn});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Vt),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function Wm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wa||p===Ea)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new go(_.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,_=p===wa||p===Ea,S=p===Mi||p===Fi;if(_||S){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new mo(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let A=u.image;return _&&A&&A.height>0||S&&A&&c(A)?(i===null&&(i=new mo(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===wa?u.mapping=Mi:p===Ea&&(u.mapping=Fi),u}function c(u){let p=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&p++;return p===_}function l(u){let p=u.target;p.removeEventListener("dispose",l);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Xm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function qm(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,_=d.attributes.position,S=0;if(_===void 0)return;if(p!==null){let A=p.array;S=p.version;for(let P=0,M=A.length;P<M;P+=3){let E=A[P+0],y=A[P+1],w=A[P+2];u.push(E,y,y,w,w,E)}}else{let A=_.array;S=_.version;for(let P=0,M=A.length/3-1;P<M;P+=3){let E=P+0,y=P+1,w=P+2;u.push(E,y,y,w,w,E)}}let m=new(_.count>=65535?zs:ks)(u,1);m.version=S;let f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Ym(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let S=0;for(let m=0;m<p;m++)S+=u[m];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Zm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $m(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],P=0;p===!0&&(P=1),_===!0&&(P=2),S===!0&&(P=3);let M=o.attributes.position.count*P,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*E*4*d),w=new Fs(y,M,E,d);w.type=In,w.needsUpdate=!0;let x=P*4;for(let R=0;R<d;R++){let C=m[R],F=f[R],z=A[R],D=M*E*4*R;for(let G=0;G<C.count;G++){let K=G*x;p===!0&&(s.fromBufferAttribute(C,G),y[D+K+0]=s.x,y[D+K+1]=s.y,y[D+K+2]=s.z,y[D+K+3]=0),_===!0&&(s.fromBufferAttribute(F,G),y[D+K+4]=s.x,y[D+K+5]=s.y,y[D+K+6]=s.z,y[D+K+7]=0),S===!0&&(s.fromBufferAttribute(z,G),y[D+K+8]=s.x,y[D+K+9]=s.y,y[D+K+10]=s.z,y[D+K+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Ye(M,E)},i.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Jm(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Km={[pl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[_l]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function jm(n,e,t,i,s,r){let a=new sn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new At;l.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(l,h),u=new fs(-1,1,1,-1,0,1),p=null,_=null,S=!1,m,f=null,A=[],P=!1;this.setSize=function(M,E){a.setSize(M,E),o!==null&&o.setSize(M,E),c!==null&&c.setSize(M,E);for(let y=0;y<A.length;y++){let w=A[y];w.setSize&&w.setSize(M,E)}},this.setEffects=function(M){A=M,P=A.length>0&&A[0].isRenderPass===!0;let E=a.width,y=a.height;A.length>0&&o===null&&(o=new sn(E,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),c=new sn(E,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<A.length;w++){let x=A[w];x.setSize&&x.setSize(E,y)}},this.begin=function(M,E){if(S||M.toneMapping===Cn&&A.length===0)return!1;if(f=E,E!==null){let y=E.width,w=E.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return P===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Cn,!0},this.hasRenderPass=function(){return P},this.end=function(M,E){M.toneMapping=m,S=!0;let y=a,w=o;for(let x=0;x<A.length;x++){let b=A[x];b.enabled!==!1&&(b.render(M,w,y,E),b.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,h.defines={},at.getTransfer(p)===dt&&(h.defines.SRGB_TRANSFER="");let x=Km[_];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(f),M.render(d,u),f=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var cu=new nn,Zl=new pi(1,1),hu=new Fs,uu=new ea,du=new Ws,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function bs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yo(n,e){let t=Xh[e];t===void 0&&(t=new Int32Array(e),Xh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function i0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),Nt(t,i)}}function s0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Yh.set(i),n.uniformMatrix3fv(this.addr,!1,Yh),Nt(t,i)}}function r0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;qh.set(i),n.uniformMatrix4fv(this.addr,!1,qh),Nt(t,i)}}function a0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function l0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function h0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function p0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zl.compareFunction=t.isReversedDepthBuffer()?uo:ho,r=Zl):r=cu,t.setTexture2D(e||r,s)}function m0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||uu,s)}function g0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||du,s)}function _0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hu,s)}function x0(n){switch(n){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(n,e){n.uniform1fv(this.addr,e)}function v0(n,e){let t=bs(e,this.size,2);n.uniform2fv(this.addr,t)}function S0(n,e){let t=bs(e,this.size,3);n.uniform3fv(this.addr,t)}function M0(n,e){let t=bs(e,this.size,4);n.uniform4fv(this.addr,t)}function b0(n,e){let t=bs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w0(n,e){let t=bs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function E0(n,e){let t=bs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T0(n,e){n.uniform1iv(this.addr,e)}function A0(n,e){n.uniform2iv(this.addr,e)}function R0(n,e){n.uniform3iv(this.addr,e)}function C0(n,e){n.uniform4iv(this.addr,e)}function P0(n,e){n.uniform1uiv(this.addr,e)}function I0(n,e){n.uniform2uiv(this.addr,e)}function L0(n,e){n.uniform3uiv(this.addr,e)}function D0(n,e){n.uniform4uiv(this.addr,e)}function N0(n,e,t){let i=this.cache,s=e.length,r=yo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zl:a=cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function U0(n,e,t){let i=this.cache,s=e.length,r=yo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uu,r[a])}function F0(n,e,t){let i=this.cache,s=e.length,r=yo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||du,r[a])}function O0(n,e,t){let i=this.cache,s=e.length,r=yo(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hu,r[a])}function B0(n){switch(n){case 5126:return y0;case 35664:return v0;case 35665:return S0;case 35666:return M0;case 35674:return b0;case 35675:return w0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}var $l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}},Jl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}},Kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ql=/(\w+)(\])?(\[|\.)?/g;function $h(n,e){n.seq.push(e),n.map[e.id]=e}function k0(n,e,t){let i=n.name,s=i.length;for(ql.lastIndex=0;;){let r=ql.exec(i),a=ql.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$h(t,l===void 0?new $l(o,n,e):new Jl(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Kl(o),$h(t,d)),t=d}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);k0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var z0=37297,V0=0;function H0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kh=new qe;function G0(n){at._getMatrix(Kh,at.workingColorSpace,n);let e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Ns:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H0(n.getShaderSource(e),o)}else return r}function W0(n,e){let t=G0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var X0={[pl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[_l]:"ACESFilmic",[yl]:"AgX",[vl]:"Neutral",[xl]:"Custom"};function q0(n,e){let t=X0[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var po=new U;function Y0(){at.getLuminanceCoefficients(po);let n=po.x.toFixed(4),e=po.y.toFixed(4),t=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function $0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function hr(n){return n!==""}function Qh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(K0,Q0)}var j0=new Map;function Q0(n,e){let t=tt[e];if(t===void 0){let i=j0.get(e);if(i!==void 0)t=tt[i],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jl(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(n){return n.replace(eg,tg)}function tg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ng={[Qs]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function ig(n){return ng[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[Mi]:"ENVMAP_TYPE_CUBE",[Fi]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE_UV"};function rg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":sg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ag={[Fi]:"ENVMAP_MODE_REFRACTION"};function og(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ag[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lg={[ba]:"ENVMAP_BLENDING_MULTIPLY",[yh]:"ENVMAP_BLENDING_MIX",[vh]:"ENVMAP_BLENDING_ADD"};function cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lg[n.combine]||"ENVMAP_BLENDING_NONE"}function hg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ug(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ig(t),l=rg(t),h=og(t),d=cg(t),u=hg(t),p=Z0(t),_=$0(r),S=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(hr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(hr).join(`
`),f.length>0&&(f+=`
`)):(m=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),f=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Cn?q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),Y0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hr).join(`
`)),a=jl(a),a=Qh(a,t),a=eu(a,t),o=jl(o),o=Qh(o,t),o=eu(o,t),a=tu(a),o=tu(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let P=A+m+a,M=A+f+o,E=Jh(s,s.VERTEX_SHADER,P),y=Jh(s,s.FRAGMENT_SHADER,M);s.attachShader(S,E),s.attachShader(S,y),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function w(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(S)||"",z=s.getShaderInfoLog(E)||"",D=s.getShaderInfoLog(y)||"",G=F.trim(),K=z.trim(),Y=D.trim(),ie=!0,q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,E,y);else{let ne=jh(s,E,"vertex"),se=jh(s,y,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+ne+`
`+se)}else G!==""?ze("WebGLProgram: Program Info Log:",G):(K===""||Y==="")&&(q=!1);q&&(C.diagnostics={runnable:ie,programLog:G,vertexShader:{log:K,prefix:m},fragmentShader:{log:Y,prefix:f}})}s.deleteShader(E),s.deleteShader(y),x=new Ms(s,S),b=J0(s,S)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(S,z0)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=E,this.fragmentShader=y,this}var dg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ec(e),t.set(e,i)),i}},ec=class{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}};function fg(n){return n===Ei||n===ar||n===or}function pg(n,e,t,i,s,r){let a=new Os,o=new Ql,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function S(x,b,R,C,F,z){let D=C.fog,G=F.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ie=e.get(x.envMap||K,Y),q=ie&&ie.mapping===er?ie.image.height:null,ne=p[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Fe=se!==void 0?se.length:0,Le=0;G.morphAttributes.position!==void 0&&(Le=1),G.morphAttributes.normal!==void 0&&(Le=2),G.morphAttributes.color!==void 0&&(Le=3);let ft,ae,ue,B;if(ne){let Mt=Gn[ne];ft=Mt.vertexShader,ae=Mt.fragmentShader}else{ft=x.vertexShader,ae=x.fragmentShader;let Mt=o.getVertexShaderStage(x),ht=o.getFragmentShaderStage(x);o.update(x,Mt,ht),ue=Mt.id,B=ht.id}let Z=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,$e=!!x.map,xt=!!x.matcap,Ke=!!ie,it=!!x.aoMap,gt=!!x.lightMap,je=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Pt=!!x.displacementMap,Re=!!x.emissiveMap,Be=!!x.metalnessMap,Ae=!!x.roughnessMap,I=x.anisotropy>0,St=x.clearcoat>0,rt=x.dispersion>0,T=x.retroreflectivity>0,g=x.iridescence>0,O=x.sheen>0,W=x.transmission>0,$=I&&!!x.anisotropyMap,le=St&&!!x.clearcoatMap,he=St&&!!x.clearcoatNormalMap,J=St&&!!x.clearcoatRoughnessMap,ee=g&&!!x.iridescenceMap,de=g&&!!x.iridescenceThicknessMap,Ne=O&&!!x.sheenColorMap,xe=O&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Ue=!!x.specularColorMap,Ve=!!x.specularIntensityMap,Je=W&&!!x.transmissionMap,N=W&&!!x.thicknessMap,pe=!!x.gradientMap,j=!!x.alphaMap,me=x.alphaTest>0,Me=!!x.alphaHash,re=!!x.extensions,Oe=Cn;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Oe=n.toneMapping);let Ie={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ft,fragmentShader:ae,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:xt,envMap:Ke,envMapMode:Ke&&ie.mapping,envMapCubeUVHeight:q,aoMap:it,lightMap:gt,bumpMap:je,normalMap:vt,displacementMap:Pt,emissiveMap:Re,normalMapObjectSpace:vt&&x.normalMapType===bh,normalMapTangentSpace:vt&&x.normalMapType===co,packedNormalMap:vt&&x.normalMapType===co&&fg(x.normalMap.format),metalnessMap:Be,roughnessMap:Ae,anisotropy:I,anisotropyMap:$,clearcoat:St,clearcoatMap:le,clearcoatNormalMap:he,clearcoatRoughnessMap:J,dispersion:rt,retroreflection:T,iridescence:g,iridescenceMap:ee,iridescenceThicknessMap:de,sheen:O,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:fe,specularColorMap:Ue,specularIntensityMap:Ve,transmission:W,transmissionMap:Je,thicknessMap:N,gradientMap:pe,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:me,alphaHash:Me,combine:x.combine,mapUv:$e&&_(x.map.channel),aoMapUv:it&&_(x.aoMap.channel),lightMapUv:gt&&_(x.lightMap.channel),bumpMapUv:je&&_(x.bumpMap.channel),normalMapUv:vt&&_(x.normalMap.channel),displacementMapUv:Pt&&_(x.displacementMap.channel),emissiveMapUv:Re&&_(x.emissiveMap.channel),metalnessMapUv:Be&&_(x.metalnessMap.channel),roughnessMapUv:Ae&&_(x.roughnessMap.channel),anisotropyMapUv:$&&_(x.anisotropyMap.channel),clearcoatMapUv:le&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(x.sheenRoughnessMap.channel),specularMapUv:fe&&_(x.specularMap.channel),specularColorMapUv:Ue&&_(x.specularColorMap.channel),specularIntensityMapUv:Ve&&_(x.specularIntensityMap.channel),transmissionMapUv:Je&&_(x.transmissionMap.channel),thicknessMapUv:N&&_(x.thicknessMap.channel),alphaMapUv:j&&_(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(vt||I),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&($e||j),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Oe,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:Re&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function m(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(f(b,x),A(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function A(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function P(x){let b=p[x.type],R;if(b){let C=Gn[b];R=Oh.clone(C.uniforms)}else R=x.uniforms;return R}function M(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new ug(n,b,x,s),l.push(R),h.set(b,R)),R}function E(x){if(--x.usedTimes===0){let b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function w(){o.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:P,acquireProgram:M,releaseProgram:E,releaseShaderCache:y,programs:l,dispose:w}}function mg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function iu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function su(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,S,m,f){let A=n[e];return A===void 0?(A={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:f},n[e]=A):(A.id=u.id,A.object=u,A.geometry=p,A.material=_,A.materialVariant=a(u),A.groupOrder=S,A.renderOrder=u.renderOrder,A.z=m,A.group=f),e++,A}function c(u,p,_,S,m,f,A){A.reversedDepth===!0&&(m=-m);let P=o(u,p,_,S,m,f);_.transmission>0?i.push(P):_.transparent===!0?s.push(P):t.push(P)}function l(u,p,_,S,m,f){let A=o(u,p,_,S,m,f);_.transmission>0?i.unshift(A):_.transparent===!0?s.unshift(A):t.unshift(A)}function h(u,p){t.length>1&&t.sort(u||gg),i.length>1&&i.sort(p||iu),s.length>1&&s.sort(p||iu)}function d(){for(let u=e,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function _g(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new su,n.set(i,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ze};break;case"SpotLight":t={position:new U,direction:new U,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function yg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vg=0;function Sg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mg(n){let e=new xg,t=yg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,r=new pt,a=new pt;function o(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,_=0,S=0,m=0,f=0,A=0,P=0,M=0,E=0,y=0,w=0,x=0,b=0,R=0;l.sort(Sg);for(let F=0,z=l.length;F<z;F++){let D=l[F],G=D.color,K=D.intensity,Y=D.distance,ie=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ei?ie=D.shadow.map.texture:ie=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*K,d+=G.g*K,u+=G.b*K;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],K);R++}else if(D.isSunLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[_]=se,i.sunShadowMap[_]=ie;let Fe=ne.getViewportCount();for(let Le=0;Le<Fe;Le++)i.sunShadowMatrix[S+Le]=ne.getMatrix(Le),i.sunShadowCascade[S+Le]=ne._cascadeData[Le];S+=Fe,_++}i.sun[p]=q,p++}else if(D.isDirectionalLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=ie,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=q,m++}else if(D.isSpotLight){let q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(G).multiplyScalar(K),q.distance=Y,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[A]=q;let ne=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,ne.updateMatrices(D),D.castShadow&&b++),i.spotLightMatrix[A]=ne.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,i.spotShadow[A]=se,i.spotShadowMap[A]=ie,w++}A++}else if(D.isRectAreaLight){let q=e.get(D);q.color.copy(G).multiplyScalar(K),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[P]=q,P++}else if(D.isPointLight){let q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let ne=D.shadow,se=t.get(D);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,i.pointShadow[f]=se,i.pointShadowMap[f]=ie,i.pointShadowMatrix[f]=D.shadow.matrix,y++}i.point[f]=q,f++}else if(D.isHemisphereLight){let q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(K),q.groundColor.copy(D.groundColor).multiplyScalar(K),i.hemi[M]=q,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==A||C.rectAreaLength!==P||C.hemiLength!==M||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==y||C.numSpotShadows!==w||C.numSpotMaps!==x||C.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=A,i.rectArea.length=P,i.point.length=f,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,C.sunLength=p,C.directionalLength=m,C.pointLength=f,C.spotLength=A,C.rectAreaLength=P,C.hemiLength=M,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=y,C.numSpotShadows=w,C.numSpotMaps=x,C.numLightProbes=R,i.version=vg++)}function c(l,h){let d=0,u=0,p=0,_=0,S=0,m=0,f=h.matrixWorldInverse;for(let A=0,P=l.length;A<P;A++){let M=l[A];if(M.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(M.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),_++}else if(M.isRectAreaLight){let E=i.rectArea[S];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(M.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function ru(n){let e=new Mg(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function bg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ru(n),e.set(s,[o])):r>=a.length?(o=new ru(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Tg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ag=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],au=new pt,cr=new U,Yl=new U;function Rg(n,e,t){let i=new us,s=new Ye,r=new Ye,a=new Tt,o=new oa,c=new la,l={},h=t.maxTextureSize,d={[Si]:en,[en]:Si,[Ht]:Ht},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:wg,fragmentShader:Eg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new At;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ct(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let f=this.type;this.render=function(y,w,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===eh&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let b=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Vn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=f!==this.type;z&&w.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=y.length;D<G;D++){let K=y[D],Y=K.shadow;if(Y===void 0){ze("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ie=Y.getFrameExtents();s.multiply(ie),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,Y.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=q,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ps){if(K.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new sn(s.x,s.y,{format:Ei,type:Ln,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new pi(s.x,s.y,In),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=Bn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=kt,Y.map.depthTexture.magFilter=kt}else K.isPointLight?(Y.map=new go(s.x),Y.map.depthTexture=new ra(s.x,Pn)):(Y.map=new sn(s.x,s.y),Y.map.depthTexture=new pi(s.x,s.y,Pn)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=Bn,this.type===Qs?(Y.map.depthTexture.compareFunction=q?uo:ho,Y.map.depthTexture.minFilter=Vt,Y.map.depthTexture.magFilter=Vt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=kt,Y.map.depthTexture.magFilter=kt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ne=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,x);for(let se=0;se<ne;se++){let Fe=Y.getCamera(se);if(K.isPointLight){let Le=Y.camera,ft=Y.matrix,ae=K.distance||Le.far;ae!==Le.far&&(Le.far=ae,Le.updateProjectionMatrix()),cr.setFromMatrixPosition(K.matrixWorld),Le.position.copy(cr),Yl.copy(Le.position),Yl.add(Tg[se]),Le.up.copy(Ag[se]),Le.lookAt(Yl),Le.updateMatrixWorld(),ft.makeTranslation(-cr.x,-cr.y,-cr.z),au.multiplyMatrices(Le.projectionMatrix,Le.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(au,Le.coordinateSystem,Le.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,se),n.clear();else{se===0&&(n.setRenderTarget(Y.map),n.clear());let Le=Y.getViewport(se);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),F.viewport(a)}i=Y.getFrustum(se),M(w,x,Fe,K,this.type)}Y.isPointLightShadow!==!0&&this.type===ps&&A(Y,x),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,R,C)};function A(y,w){let x=e.update(S);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new sn(s.x,s.y,{format:Ei,type:Ln}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,x,u,S,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,x,p,S,null)}function P(y,w,x,b){let R=null,C=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)R=C;else if(R=x.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=R.uuid,z=w.uuid,D=l[F];D===void 0&&(D={},l[F]=D);let G=D[z];G===void 0&&(G=R.clone(),D[z]=G,w.addEventListener("dispose",E)),R=G}if(R.visible=w.visible,R.wireframe=w.wireframe,b===ps?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:d[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=x}return R}function M(y,w,x,b,R){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===ps)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let z=e.update(y),D=y.material;if(Array.isArray(D)){let G=z.groups;for(let K=0,Y=G.length;K<Y;K++){let ie=G[K],q=D[ie.materialIndex];if(q&&q.visible){let ne=P(y,q,b,R);y.onBeforeShadow(n,y,w,x,z,ne,ie),n.renderBufferDirect(x,null,z,ne,y,ie),y.onAfterShadow(n,y,w,x,z,ne,ie)}}}else if(D.visible){let G=P(y,D,b,R);y.onBeforeShadow(n,y,w,x,z,G,null),n.renderBufferDirect(x,null,z,G,y,null),y.onAfterShadow(n,y,w,x,z,G,null)}}let F=y.children;for(let z=0,D=F.length;z<D;z++)M(F[z],w,x,b,R)}function E(y){y.target.removeEventListener("dispose",E);for(let x in l){let b=l[x],R=y.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function Cg(n,e){function t(){let N=!1,pe=new Tt,j=null,me=new Tt(0,0,0,0);return{setMask:function(Me){j!==Me&&!N&&(n.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){N=Me},setClear:function(Me,re,Oe,Ie,Mt){Mt===!0&&(Me*=Ie,re*=Ie,Oe*=Ie),pe.set(Me,re,Oe,Ie),me.equals(pe)===!1&&(n.clearColor(Me,re,Oe,Ie),me.copy(pe))},reset:function(){N=!1,j=null,me.set(-1,0,0,0)}}}function i(){let N=!1,pe=!1,j=null,me=null,Me=null;return{setReversed:function(re){if(pe!==re){let Oe=e.get("EXT_clip_control");re?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),pe=re;let Ie=Me;Me=null,this.setClear(Ie)}},getReversed:function(){return pe},setTest:function(re){re?Z(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(re){j!==re&&!N&&(n.depthMask(re),j=re)},setFunc:function(re){if(pe&&(re=Uh[re]),me!==re){switch(re){case Hr:n.depthFunc(n.NEVER);break;case Gr:n.depthFunc(n.ALWAYS);break;case Wr:n.depthFunc(n.LESS);break;case rs:n.depthFunc(n.LEQUAL);break;case Xr:n.depthFunc(n.EQUAL);break;case qr:n.depthFunc(n.GEQUAL);break;case Yr:n.depthFunc(n.GREATER);break;case Zr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=re}},setLocked:function(re){N=re},setClear:function(re){Me!==re&&(Me=re,pe&&(re=1-re),n.clearDepth(re))},reset:function(){N=!1,j=null,me=null,Me=null,pe=!1}}}function s(){let N=!1,pe=null,j=null,me=null,Me=null,re=null,Oe=null,Ie=null,Mt=null;return{setTest:function(ht){N||(ht?Z(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(ht){pe!==ht&&!N&&(n.stencilMask(ht),pe=ht)},setFunc:function(ht,Mn,Nn){(j!==ht||me!==Mn||Me!==Nn)&&(n.stencilFunc(ht,Mn,Nn),j=ht,me=Mn,Me=Nn)},setOp:function(ht,Mn,Nn){(re!==ht||Oe!==Mn||Ie!==Nn)&&(n.stencilOp(ht,Mn,Nn),re=ht,Oe=Mn,Ie=Nn)},setLocked:function(ht){N=ht},setClear:function(ht){Mt!==ht&&(n.clearStencil(ht),Mt=ht)},reset:function(){N=!1,pe=null,j=null,me=null,Me=null,re=null,Oe=null,Ie=null,Mt=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u={},p=new WeakMap,_=[],S=null,m=!1,f=null,A=null,P=null,M=null,E=null,y=null,w=null,x=new Ze(0,0,0),b=0,R=!1,C=null,F=null,z=null,D=null,G=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ie=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=ie>=2);let ne=null,se={},Fe=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),ft=new Tt().fromArray(Fe),ae=new Tt().fromArray(Le);function ue(N,pe,j,me){let Me=new Uint8Array(4),re=n.createTexture();n.bindTexture(N,re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<j;Oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(pe+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return re}let B={};B[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(rs),je(!1),vt(cl),Z(n.CULL_FACE),it(Vn);function Z(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function oe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ke(N,pe){return u[N]!==pe?(n.bindFramebuffer(N,pe),u[N]=pe,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function we(N,pe){let j=_,me=!1;if(N){j=p.get(pe),j===void 0&&(j=[],p.set(pe,j));let Me=N.textures;if(j.length!==Me.length||j[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Oe=Me.length;re<Oe;re++)j[re]=n.COLOR_ATTACHMENT0+re;j.length=Me.length,me=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,me=!0);me&&n.drawBuffers(j)}function $e(N){return S!==N?(n.useProgram(N),S=N,!0):!1}let xt={[Ui]:n.FUNC_ADD,[nh]:n.FUNC_SUBTRACT,[ih]:n.FUNC_REVERSE_SUBTRACT};xt[sh]=n.MIN,xt[rh]=n.MAX;let Ke={[ah]:n.ZERO,[oh]:n.ONE,[lh]:n.SRC_COLOR,[dl]:n.SRC_ALPHA,[ph]:n.SRC_ALPHA_SATURATE,[dh]:n.DST_COLOR,[hh]:n.DST_ALPHA,[ch]:n.ONE_MINUS_SRC_COLOR,[fl]:n.ONE_MINUS_SRC_ALPHA,[fh]:n.ONE_MINUS_DST_COLOR,[uh]:n.ONE_MINUS_DST_ALPHA,[mh]:n.CONSTANT_COLOR,[gh]:n.ONE_MINUS_CONSTANT_COLOR,[_h]:n.CONSTANT_ALPHA,[xh]:n.ONE_MINUS_CONSTANT_ALPHA};function it(N,pe,j,me,Me,re,Oe,Ie,Mt,ht){if(N===Vn){m===!0&&(oe(n.BLEND),m=!1);return}if(m===!1&&(Z(n.BLEND),m=!0),N!==th){if(N!==f||ht!==R){if((A!==Ui||E!==Ui)&&(n.blendEquation(n.FUNC_ADD),A=Ui,E=Ui),ht)switch(N){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gs:n.blendFunc(n.ONE,n.ONE);break;case hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ul:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}P=null,M=null,y=null,w=null,x.set(0,0,0),b=0,f=N,R=ht}return}Me=Me||pe,re=re||j,Oe=Oe||me,(pe!==A||Me!==E)&&(n.blendEquationSeparate(xt[pe],xt[Me]),A=pe,E=Me),(j!==P||me!==M||re!==y||Oe!==w)&&(n.blendFuncSeparate(Ke[j],Ke[me],Ke[re],Ke[Oe]),P=j,M=me,y=re,w=Oe),(Ie.equals(x)===!1||Mt!==b)&&(n.blendColor(Ie.r,Ie.g,Ie.b,Mt),x.copy(Ie),b=Mt),f=N,R=!1}function gt(N,pe){N.side===Ht?oe(n.CULL_FACE):Z(n.CULL_FACE);let j=N.side===en;pe&&(j=!j),je(j),N.blending===ms&&N.transparent===!1?it(Vn):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function vt(N){N!==jc?(Z(n.CULL_FACE),N!==F&&(N===cl?n.cullFace(n.BACK):N===Qc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),F=N}function Pt(N){N!==z&&(Y&&n.lineWidth(N),z=N)}function Re(N,pe,j){N?(Z(n.POLYGON_OFFSET_FILL),(D!==pe||G!==j)&&(D=pe,G=j,a.getReversed()&&(pe=-pe),n.polygonOffset(pe,j))):oe(n.POLYGON_OFFSET_FILL)}function Be(N){N?Z(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=n.TEXTURE0+K-1),ne!==N&&(n.activeTexture(N),ne=N)}function I(N,pe,j){j===void 0&&(ne===null?j=n.TEXTURE0+K-1:j=ne);let me=se[j];me===void 0&&(me={type:void 0,texture:void 0},se[j]=me),(me.type!==N||me.texture!==pe)&&(ne!==j&&(n.activeTexture(j),ne=j),n.bindTexture(N,pe||B[N]),me.type=N,me.texture=pe)}function St(){let N=se[ne];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function T(){try{n.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function g(){try{n.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function O(){try{n.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function le(){try{n.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function he(){try{n.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function J(){try{n.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ee(){try{n.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function de(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Ne(N,pe){d[N]!==pe&&(n.pixelStorei(N,pe),d[N]=pe)}function xe(N){ft.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ft.copy(N))}function fe(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Ue(N,pe){let j=l.get(pe);j===void 0&&(j=new WeakMap,l.set(pe,j));let me=j.get(N);me===void 0&&(me=n.getUniformBlockIndex(pe,N.name),j.set(N,me))}function Ve(N,pe){let me=l.get(pe).get(N);c.get(pe)!==me&&(n.uniformBlockBinding(pe,me,N.__bindingPointIndex),c.set(pe,me))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ne=null,se={},u={},p=new WeakMap,_=[],S=null,m=!1,f=null,A=null,P=null,M=null,E=null,y=null,w=null,x=new Ze(0,0,0),b=0,R=!1,C=null,F=null,z=null,D=null,G=null,ft.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:oe,bindFramebuffer:ke,drawBuffers:we,useProgram:$e,setBlending:it,setMaterial:gt,setFlipSided:je,setCullFace:vt,setLineWidth:Pt,setPolygonOffset:Re,setScissorTest:Be,activeTexture:Ae,bindTexture:I,unbindTexture:St,compressedTexImage2D:rt,compressedTexImage3D:T,texImage2D:J,texImage3D:ee,pixelStorei:Ne,getParameter:de,updateUBOMapping:Ue,uniformBlockBinding:Ve,texStorage2D:le,texStorage3D:he,texSubImage2D:g,texSubImage3D:O,compressedTexSubImage2D:W,compressedTexSubImage3D:$,scissor:xe,viewport:fe,reset:Je}}function Pg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,h=new WeakMap,d=new Set,u,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(T,g){return _?new OffscreenCanvas(T,g):Us("canvas")}function m(T,g,O){let W=1,$=rt(T);if(($.width>O||$.height>O)&&(W=O/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(W*$.width),he=Math.floor(W*$.height);u===void 0&&(u=S(le,he));let J=g?S(le,he):u;return J.width=le,J.height=he,J.getContext("2d").drawImage(T,0,0,le,he),ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+le+"x"+he+")."),J}else return"data"in T&&ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function f(T){return T.generateMipmaps}function A(T){n.generateMipmap(T)}function P(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,g,O,W,$,le=!1){if(T!==null){if(n[T]!==void 0)return n[T];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he;W&&(he=e.get("EXT_texture_norm16"),he||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8),O===n.UNSIGNED_SHORT&&he&&(J=he.R16_EXT),O===n.SHORT&&he&&(J=he.R16_SNORM_EXT)),g===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),g===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8),O===n.UNSIGNED_SHORT&&he&&(J=he.RG16_EXT),O===n.SHORT&&he&&(J=he.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),g===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),g===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),g===n.RGB&&(O===n.UNSIGNED_SHORT&&he&&(J=he.RGB16_EXT),O===n.SHORT&&he&&(J=he.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),g===n.RGBA){let ee=le?Ns:at.getTransfer($);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=ee===dt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&he&&(J=he.RGBA16_EXT),O===n.SHORT&&he&&(J=he.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(T,g){let O;return T?g===null||g===Pn||g===xs?O=n.DEPTH24_STENCIL8:g===In?O=n.DEPTH32F_STENCIL8:g===_s&&(O=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Pn||g===xs?O=n.DEPTH_COMPONENT24:g===In?O=n.DEPTH_COMPONENT32F:g===_s&&(O=n.DEPTH_COMPONENT16),O}function y(T,g){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==kt&&T.minFilter!==Vt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function w(T){let g=T.target;g.removeEventListener("dispose",w),b(g),g.isVideoTexture&&h.delete(g),g.isHTMLTexture&&d.delete(g)}function x(T){let g=T.target;g.removeEventListener("dispose",x),C(g)}function b(T){let g=i.get(T);if(g.__webglInit===void 0)return;let O=T.source,W=p.get(O);if(W){let $=W[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(T),Object.keys(W).length===0&&p.delete(O)}i.remove(T)}function R(T){let g=i.get(T);n.deleteTexture(g.__webglTexture);let O=T.source,W=p.get(O);delete W[g.__cacheKey],a.memory.textures--}function C(T){let g=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(g.__webglFramebuffer[W]))for(let $=0;$<g.__webglFramebuffer[W].length;$++)n.deleteFramebuffer(g.__webglFramebuffer[W][$]);else n.deleteFramebuffer(g.__webglFramebuffer[W]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[W])}else{if(Array.isArray(g.__webglFramebuffer))for(let W=0;W<g.__webglFramebuffer.length;W++)n.deleteFramebuffer(g.__webglFramebuffer[W]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let W=0;W<g.__webglColorRenderbuffer.length;W++)g.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[W]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let O=T.textures;for(let W=0,$=O.length;W<$;W++){let le=i.get(O[W]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(O[W])}i.remove(T)}let F=0;function z(){F=0}function D(){return F}function G(T){F=T}function K(){let T=F;return T>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function Y(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function ie(T,g){let O=i.get(T);if(T.isVideoTexture&&I(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let W=T.image;if(W===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(O,T,g);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+g)}function q(T,g){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){oe(O,T,g);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+g)}function ne(T,g){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){oe(O,T,g);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+g)}function se(T,g){let O=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&O.__version!==T.version){ke(O,T,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+g)}let Fe={[$r]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},Le={[kt]:n.NEAREST,[Sh]:n.NEAREST_MIPMAP_NEAREST,[tr]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},ft={[Eh]:n.NEVER,[Ph]:n.ALWAYS,[Th]:n.LESS,[ho]:n.LEQUAL,[Ah]:n.EQUAL,[uo]:n.GEQUAL,[Rh]:n.GREATER,[Ch]:n.NOTEQUAL};function ae(T,g){if(g.type===In&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Vt||g.magFilter===Ta||g.magFilter===tr||g.magFilter===bi||g.minFilter===Vt||g.minFilter===Ta||g.minFilter===tr||g.minFilter===bi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Fe[g.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Fe[g.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Fe[g.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Le[g.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Le[g.minFilter]),g.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ft[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===kt||g.minFilter!==tr&&g.minFilter!==bi||g.type===In&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ue(T,g){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",w));let W=g.source,$=p.get(W);$===void 0&&($={},p.set(W,$));let le=Y(g);if(le!==T.__cacheKey){$[le]===void 0&&($[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[le].usedTimes++;let he=$[T.__cacheKey];he!==void 0&&($[T.__cacheKey].usedTimes--,he.usedTimes===0&&R(g)),T.__cacheKey=le,T.__webglTexture=$[le].texture}return O}function B(T,g,O){return Math.floor(Math.floor(T/O)/g)}function Z(T,g,O,W){let le=T.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,O,W,g.data);else{le.sort((Ne,xe)=>Ne.start-xe.start);let he=0;for(let Ne=1;Ne<le.length;Ne++){let xe=le[he],fe=le[Ne],Ue=xe.start+xe.count,Ve=B(fe.start,g.width,4),Je=B(xe.start,g.width,4);fe.start<=Ue+1&&Ve===Je&&B(fe.start+fe.count-1,g.width,4)===Ve?xe.count=Math.max(xe.count,fe.start+fe.count-xe.start):(++he,le[he]=fe)}le.length=he+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let Ne=0,xe=le.length;Ne<xe;Ne++){let fe=le[Ne],Ue=Math.floor(fe.start/4),Ve=Math.ceil(fe.count/4),Je=Ue%g.width,N=Math.floor(Ue/g.width),pe=Ve,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Je,N,pe,j,O,W,g.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function oe(T,g,O){let W=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(W=n.TEXTURE_3D);let $=ue(T,g),le=g.source;t.bindTexture(W,T.__webglTexture,n.TEXTURE0+O);let he=i.get(le);if(le.version!==he.__version||$===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let j=at.getPrimaries(at.workingColorSpace),me=g.colorSpace===Qn?null:at.getPrimaries(g.colorSpace),Me=g.colorSpace===Qn||j===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let ee=m(g.image,!1,s.maxTextureSize);ee=St(g,ee);let de=r.convert(g.format,g.colorSpace),Ne=r.convert(g.type),xe=M(g.internalFormat,de,Ne,g.normalized,g.colorSpace,g.isVideoTexture);ae(W,g);let fe,Ue=g.mipmaps,Ve=g.isVideoTexture!==!0,Je=he.__version===void 0||$===!0,N=le.dataReady,pe=y(g,ee);if(g.isDepthTexture)xe=E(g.format===wi,g.type),Je&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,xe,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,xe,ee.width,ee.height,0,de,Ne,null));else if(g.isDataTexture)if(Ue.length>0){Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,pe,xe,Ue[0].width,Ue[0].height);for(let j=0,me=Ue.length;j<me;j++)fe=Ue[j],Ve?N&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,fe.width,fe.height,de,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,j,xe,fe.width,fe.height,0,de,Ne,fe.data);g.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(n.TEXTURE_2D,pe,xe,ee.width,ee.height),N&&Z(g,ee,de,Ne)):t.texImage2D(n.TEXTURE_2D,0,xe,ee.width,ee.height,0,de,Ne,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ve&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,xe,Ue[0].width,Ue[0].height,ee.depth);for(let j=0,me=Ue.length;j<me;j++)if(fe=Ue[j],g.format!==yn)if(de!==null)if(Ve){if(N)if(g.layerUpdates.size>0){let Me=Fl(fe.width,fe.height,g.format,g.type);for(let re of g.layerUpdates){let Oe=fe.data.subarray(re*Me/fe.data.BYTES_PER_ELEMENT,(re+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,re,fe.width,fe.height,1,de,Oe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,fe.width,fe.height,ee.depth,de,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,xe,fe.width,fe.height,ee.depth,0,fe.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,fe.width,fe.height,ee.depth,de,Ne,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,xe,fe.width,fe.height,ee.depth,0,de,Ne,fe.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,pe,xe,Ue[0].width,Ue[0].height);for(let j=0,me=Ue.length;j<me;j++)fe=Ue[j],g.format!==yn?de!==null?Ve?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,j,xe,fe.width,fe.height,0,fe.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?N&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,fe.width,fe.height,de,Ne,fe.data):t.texImage2D(n.TEXTURE_2D,j,xe,fe.width,fe.height,0,de,Ne,fe.data)}else if(g.isDataArrayTexture)if(Ve){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,xe,ee.width,ee.height,ee.depth),N)if(g.layerUpdates.size>0){let j=Fl(ee.width,ee.height,g.format,g.type);for(let me of g.layerUpdates){let Me=ee.data.subarray(me*j/ee.data.BYTES_PER_ELEMENT,(me+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,ee.width,ee.height,1,de,Ne,Me)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,Ne,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ee.width,ee.height,ee.depth,0,de,Ne,ee.data);else if(g.isData3DTexture)Ve?(Je&&t.texStorage3D(n.TEXTURE_3D,pe,xe,ee.width,ee.height,ee.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,Ne,ee.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ee.width,ee.height,ee.depth,0,de,Ne,ee.data);else if(g.isFramebufferTexture){if(Je)if(Ve)t.texStorage2D(n.TEXTURE_2D,pe,xe,ee.width,ee.height);else{let j=ee.width,me=ee.height;for(let Me=0;Me<pe;Me++)t.texImage2D(n.TEXTURE_2D,Me,xe,j,me,0,de,Ne,null),j>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){let j=n.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),ee.parentNode!==j){j.appendChild(ee),d.add(g),j.onpaint=me=>{let Me=me.changedElements;for(let re of d)Me.includes(re.image)&&(re.needsUpdate=!0)},j.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let Me=n.RGBA,re=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Me,re,Oe,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ve&&Je){let j=rt(Ue[0]);t.texStorage2D(n.TEXTURE_2D,pe,xe,j.width,j.height)}for(let j=0,me=Ue.length;j<me;j++)fe=Ue[j],Ve?N&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,de,Ne,fe):t.texImage2D(n.TEXTURE_2D,j,xe,de,Ne,fe);g.generateMipmaps=!1}else if(Ve){if(Je){let j=rt(ee);t.texStorage2D(n.TEXTURE_2D,pe,xe,j.width,j.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Ne,ee)}else t.texImage2D(n.TEXTURE_2D,0,xe,de,Ne,ee);f(g)&&A(W),he.__version=le.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function ke(T,g,O){if(g.image.length!==6)return;let W=ue(T,g),$=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);let le=i.get($);if($.version!==le.__version||W===!0){t.activeTexture(n.TEXTURE0+O);let he=at.getPrimaries(at.workingColorSpace),J=g.colorSpace===Qn?null:at.getPrimaries(g.colorSpace),ee=g.colorSpace===Qn||he===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let de=g.isCompressedTexture||g.image[0].isCompressedTexture,Ne=g.image[0]&&g.image[0].isDataTexture,xe=[];for(let re=0;re<6;re++)!de&&!Ne?xe[re]=m(g.image[re],!0,s.maxCubemapSize):xe[re]=Ne?g.image[re].image:g.image[re],xe[re]=St(g,xe[re]);let fe=xe[0],Ue=r.convert(g.format,g.colorSpace),Ve=r.convert(g.type),Je=M(g.internalFormat,Ue,Ve,g.normalized,g.colorSpace),N=g.isVideoTexture!==!0,pe=le.__version===void 0||W===!0,j=$.dataReady,me=y(g,fe);ae(n.TEXTURE_CUBE_MAP,g);let Me;if(de){N&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,fe.width,fe.height);for(let re=0;re<6;re++){Me=xe[re].mipmaps;for(let Oe=0;Oe<Me.length;Oe++){let Ie=Me[Oe];g.format!==yn?Ue!==null?N?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,0,0,Ie.width,Ie.height,Ue,Ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,Je,Ie.width,Ie.height,0,Ie.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,0,0,Ie.width,Ie.height,Ue,Ve,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,Je,Ie.width,Ie.height,0,Ue,Ve,Ie.data)}}}else{if(Me=g.mipmaps,N&&pe){Me.length>0&&me++;let re=rt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Je,re.width,re.height)}for(let re=0;re<6;re++)if(Ne){N?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,xe[re].width,xe[re].height,Ue,Ve,xe[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,xe[re].width,xe[re].height,0,Ue,Ve,xe[re].data);for(let Oe=0;Oe<Me.length;Oe++){let Mt=Me[Oe].image[re].image;N?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,0,0,Mt.width,Mt.height,Ue,Ve,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,Je,Mt.width,Mt.height,0,Ue,Ve,Mt.data)}}else{N?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ue,Ve,xe[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ue,Ve,xe[re]);for(let Oe=0;Oe<Me.length;Oe++){let Ie=Me[Oe];N?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,0,0,Ue,Ve,Ie.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,Je,Ue,Ve,Ie.image[re])}}}f(g)&&A(n.TEXTURE_CUBE_MAP),le.__version=$.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function we(T,g,O,W,$,le){let he=r.convert(O.format,O.colorSpace),J=r.convert(O.type),ee=M(O.internalFormat,he,J,O.normalized,O.colorSpace),de=i.get(g),Ne=i.get(O);if(Ne.__renderTarget=g,!de.__hasExternalTextures){let xe=Math.max(1,g.width>>le),fe=Math.max(1,g.height>>le);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,le,ee,xe,fe,g.depth,0,he,J,null):t.texImage2D($,le,ee,xe,fe,0,he,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ae(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,$,Ne.__webglTexture,0,Be(g)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,$,Ne.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(T,g,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),g.depthBuffer){let W=g.depthTexture,$=W&&W.isDepthTexture?W.type:null,le=E(g.stencilBuffer,$),he=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(g),le,g.width,g.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(g),le,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,le,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,T)}else{let W=g.textures;for(let $=0;$<W.length;$++){let le=W[$],he=r.convert(le.format,le.colorSpace),J=r.convert(le.type),ee=M(le.internalFormat,he,J,le.normalized,le.colorSpace);Ae(g)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(g),ee,g.width,g.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(g),ee,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,ee,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(T,g,O){let W=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),W){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",w)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ae(n.TEXTURE_CUBE_MAP,g.depthTexture);let de=r.convert(g.depthTexture.format),Ne=r.convert(g.depthTexture.type),xe;g.depthTexture.format===Bn?xe=n.DEPTH_COMPONENT24:g.depthTexture.format===wi&&(xe=n.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,xe,g.width,g.height,0,de,Ne,null)}}else ie(g.depthTexture,0);let le=$.__webglTexture,he=Be(g),J=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ee=g.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===Bn)Ae(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,le,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,le,0);else if(g.depthTexture.format===wi)Ae(g)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,J,le,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ee,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(T){let g=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),W){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=W}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)xt(g.__webglFramebuffer[W],T,W);else{let W=T.texture.mipmaps;W&&W.length>0?xt(g.__webglFramebuffer[0],T,0):xt(g.__webglFramebuffer,T,0)}else if(O){g.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[W]),g.__webglDepthbuffer[W]===void 0)g.__webglDepthbuffer[W]=n.createRenderbuffer(),$e(g.__webglDepthbuffer[W],T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,le)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),$e(g.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(T,g,O){let W=i.get(T);g!==void 0&&we(W.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ke(T)}function gt(T){let g=T.texture,O=i.get(T),W=i.get(g);T.addEventListener("dispose",x);let $=T.textures,le=T.isWebGLCubeRenderTarget===!0,he=$.length>1;if(he||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=g.version,a.memory.textures++),le){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let ee=0;ee<g.mipmaps.length;ee++)O.__webglFramebuffer[J][ee]=n.createFramebuffer()}else O.__webglFramebuffer[J]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)O.__webglFramebuffer[J]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(he)for(let J=0,ee=$.length;J<ee;J++){let de=i.get($[J]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Ae(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let ee=$[J];O.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let de=r.convert(ee.format,ee.colorSpace),Ne=r.convert(ee.type),xe=M(ee.internalFormat,de,Ne,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),fe=Be(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,xe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,O.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ae(n.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)we(O.__webglFramebuffer[J][ee],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else we(O.__webglFramebuffer[J],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);f(g)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let J=0,ee=$.length;J<ee;J++){let de=$[J],Ne=i.get(de),xe=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ne.__webglTexture),ae(xe,de),we(O.__webglFramebuffer,T,de,n.COLOR_ATTACHMENT0+J,xe,0),f(de)&&A(xe)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,W.__webglTexture),ae(J,g),g.mipmaps&&g.mipmaps.length>0)for(let ee=0;ee<g.mipmaps.length;ee++)we(O.__webglFramebuffer[ee],T,g,n.COLOR_ATTACHMENT0,J,ee);else we(O.__webglFramebuffer,T,g,n.COLOR_ATTACHMENT0,J,0);f(g)&&A(J),t.unbindTexture()}T.depthBuffer&&Ke(T)}function je(T){let g=T.textures;for(let O=0,W=g.length;O<W;O++){let $=g[O];if(f($)){let le=P(T),he=i.get($).__webglTexture;t.bindTexture(le,he),A(le),t.unbindTexture()}}}let vt=[],Pt=[];function Re(T){if(T.samples>0){if(Ae(T)===!1){let g=T.textures,O=T.width,W=T.height,$=n.COLOR_BUFFER_BIT,le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(T),J=g.length>1;if(J)for(let de=0;de<g.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);let ee=T.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let de=0;de<g.length;de++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let Ne=i.get(g[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,$,n.NEAREST),c===!0&&(vt.length=0,Pt.length=0,vt.push(n.COLOR_ATTACHMENT0+de),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(vt.push(le),Pt.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<g.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let Ne=i.get(g[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let g=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function Be(T){return Math.min(s.maxSamples,T.samples)}function Ae(T){let g=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function I(T){let g=a.render.frame;h.get(T)!==g&&(h.set(T,g),T.update())}function St(T,g){let O=T.colorSpace,W=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Ds&&O!==Qn&&(at.getTransfer(O)===dt?(W!==yn||$!==rn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",O)),g}function rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=D,this.setTextureUnits=G,this.setTexture2D=ie,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=se,this.rebindTextures=it,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ig(n,e){function t(i,s=Qn){let r,a=at.getTransfer(s);if(i===rn)return n.UNSIGNED_BYTE;if(i===Ra)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===El)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ml)return n.BYTE;if(i===bl)return n.SHORT;if(i===_s)return n.UNSIGNED_SHORT;if(i===Aa)return n.INT;if(i===Pn)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Tl)return n.ALPHA;if(i===Al)return n.RGB;if(i===yn)return n.RGBA;if(i===Bn)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pa)return n.RED_INTEGER;if(i===Ei)return n.RG;if(i===Ia)return n.RG_INTEGER;if(i===La)return n.RGBA_INTEGER;if(i===nr||i===ir||i===sr||i===rr)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Da||i===Na||i===Ua||i===Fa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oa||i===Ba||i===ka||i===za||i===Va||i===ar||i===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oa||i===Ba)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ka)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===za)return r.COMPRESSED_R11_EAC;if(i===Va)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ar)return r.COMPRESSED_RG11_EAC;if(i===Ha)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===Za||i===$a||i===Ja||i===Ka||i===ja||i===Qa||i===eo||i===to||i===no)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ga)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ya)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Za)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ka)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eo)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===to)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===no)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===io||i===so||i===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===io)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ao||i===oo||i===or||i===lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zt({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends An{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,_=null,S=typeof XRWebGLBinding<"u",m=new tc,f={},A=t.getContextAttributes(),P=null,M=null,E=[],y=[],w=new Ye,x=null,b=null,R=new qt;R.viewport=new Tt;let C=new qt;C.viewport=new Tt;let F=[R,C],z=new Sa,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=E[B];return Z===void 0&&(Z=new hs,E[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=E[B];return Z===void 0&&(Z=new hs,E[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=E[B];return Z===void 0&&(Z=new hs,E[B]=Z),Z.getHandSpace()};function K(B){let Z=y.indexOf(B.inputSource);if(Z===-1)return;let oe=E[Z];oe!==void 0&&(oe.update(B.inputSource,B.frame,l||a),oe.dispatchEvent({type:B.type,data:B.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ie);for(let B=0;B<E.length;B++){let Z=y[B];Z!==null&&(y[B]=null,E[B].disconnect(Z))}D=null,G=null,m.reset();for(let B in f)delete f[B];if(e.setRenderTarget(P),p=null,u=null,d=null,s=null,M=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),b!==null){let B=b.camera;B.fov=b.fov,B.zoom=b.zoom,B.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ie),A.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ke=null,we=null;A.depth&&(we=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=A.stencil?wi:Bn,ke=A.stencil?xs:Pn);let $e={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new sn(u.textureWidth,u.textureHeight,{format:yn,type:rn,depthTexture:new pi(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new sn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(B){for(let Z=0;Z<B.removed.length;Z++){let oe=B.removed[Z],ke=y.indexOf(oe);ke>=0&&(y[ke]=null,E[ke].disconnect(oe))}for(let Z=0;Z<B.added.length;Z++){let oe=B.added[Z],ke=y.indexOf(oe);if(ke===-1){for(let $e=0;$e<E.length;$e++)if($e>=y.length){y.push(oe),ke=$e;break}else if(y[$e]===null){y[$e]=oe,ke=$e;break}if(ke===-1)break}let we=E[ke];we&&we.connect(oe)}}let q=new U,ne=new U;function se(B,Z,oe){q.setFromMatrixPosition(Z.matrixWorld),ne.setFromMatrixPosition(oe.matrixWorld);let ke=q.distanceTo(ne),we=Z.projectionMatrix.elements,$e=oe.projectionMatrix.elements,xt=we[14]/(we[10]-1),Ke=we[14]/(we[10]+1),it=(we[9]+1)/we[5],gt=(we[9]-1)/we[5],je=(we[8]-1)/we[0],vt=($e[8]+1)/$e[0],Pt=xt*je,Re=xt*vt,Be=ke/(-je+vt),Ae=Be*-je;if(Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ae),B.translateZ(Be),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),we[10]===-1)B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let I=xt+Be,St=Ke+Be,rt=Pt-Ae,T=Re+(ke-Ae),g=it*Ke/St*I,O=gt*Ke/St*I;B.projectionMatrix.makePerspective(rt,T,g,O,I,St),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function Fe(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Z=B.near,oe=B.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),z.near=C.near=R.near=Z,z.far=C.far=R.far=oe,(D!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,G=z.far),z.layers.mask=B.layers.mask|6,R.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;let ke=B.parent,we=z.cameras;Fe(z,ke);for(let $e=0;$e<we.length;$e++)Fe(we[$e],ke);we.length===2?se(z,R,C):z.projectionMatrix.copy(R.projectionMatrix),b===null&&B.isPerspectiveCamera&&(b={camera:B,fov:B.fov,zoom:B.zoom}),Le(B,z,ke)};function Le(B,Z,oe){oe===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(oe.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ls*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(B){c=B,u!==null&&(u.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(B){return f[B]};let ft=null;function ae(B,Z){if(h=Z.getViewerPose(l||a),_=Z,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ke=!1;oe.length!==z.cameras.length&&(z.cameras.length=0,ke=!0);for(let Ke=0;Ke<oe.length;Ke++){let it=oe[Ke],gt=null;if(p!==null)gt=p.getViewport(it);else{let vt=d.getViewSubImage(u,it);gt=vt.viewport,Ke===0&&(e.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(M))}let je=F[Ke];je===void 0&&(je=new qt,je.layers.enable(Ke),je.viewport=new Tt,F[Ke]=je),je.matrix.fromArray(it.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(it.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),Ke===0&&(z.matrix.copy(je.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ke===!0&&z.cameras.push(je)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Ke=d.getDepthInformation(oe[0]);Ke&&Ke.isValid&&Ke.texture&&m.init(Ke,s.renderState)}if(we&&we.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Ke=0;Ke<oe.length;Ke++){let it=oe[Ke].camera;if(it){let gt=f[it];gt||(gt=new Xs,f[it]=gt);let je=d.getCameraImage(it);gt.sourceTexture=je}}}}for(let oe=0;oe<E.length;oe++){let ke=y[oe],we=E[oe];ke!==null&&we!==void 0&&we.update(ke,Z,l||a)}ft&&ft(B,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),_=null}let ue=new ou;ue.setAnimationLoop(ae),this.setAnimationLoop=function(B){ft=B},this.dispose=function(){}}},Ng=new pt,fu=new qe;fu.set(-1,0,0,0,1,0,0,0,1);function Ug(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Dl(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,P,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,A,P):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===en&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===en&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),P=A.envMap,M=A.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,A,P){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=P*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fg(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let y=E.program;i.uniformBlockBinding(M,y)}function l(M,E){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",A));let w=E.program;i.updateUBOMapping(M,w);let x=e.render.frame;r[M.id]!==x&&(u(M),r[M.id]=x)}function h(M){let E=d();M.__bindingPointIndex=E;let y=n.createBuffer(),w=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let E=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let x=0,b=y.length;x<b;x++){let R=y[x];if(Array.isArray(R))for(let C=0,F=R.length;C<F;C++)p(R[C],x,C,w);else p(R,x,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,E,y,w){if(S(M,E,y,w)===!0){let x=M.__offset,b=M.value;if(Array.isArray(b)){let R=0;for(let C=0;C<b.length;C++){let F=b[C],z=f(F);_(F,M.__data,R),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(R+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(b,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,M.__data)}}function _(M,E,y){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,y)}function S(M,E,y,w){let x=M.value,b=E+"_"+y;if(w[b]===void 0)return typeof x=="number"||typeof x=="boolean"?w[b]=x:ArrayBuffer.isView(x)?w[b]=x.slice():w[b]=x.clone(),!0;{let R=w[b];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return w[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(M){let E=M.uniforms,y=0,w=16;for(let b=0,R=E.length;b<R;b++){let C=Array.isArray(E[b])?E[b]:[E[b]];for(let F=0,z=C.length;F<z;F++){let D=C[F],G=Array.isArray(D.value)?D.value:[D.value];for(let K=0,Y=G.length;K<Y;K++){let ie=G[K],q=f(ie),ne=y%w,se=ne%q.boundary,Fe=ne+se;y+=se,Fe!==0&&w-Fe<q.storage&&(y+=w-Fe),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=q.storage}}}let x=y%w;return x>0&&(y+=w-x),M.__size=y,M.__cache={},this}function f(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",M),E}function A(M){let E=M.target;E.removeEventListener("dispose",A);let y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function P(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:P}}var Og=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Bg(){return Hn===null&&(Hn=new ta(Og,16,16,Ei,Ln),Hn.name="DFG_LUT",Hn.minFilter=Vt,Hn.magFilter=Vt,Hn.wrapS=On,Hn.wrapT=On,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var _o=class{constructor(e={}){let{canvas:t=Lh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=rn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let S=p,m=new Set([La,Ia,Pa]),f=new Set([rn,Pn,_s,xs,Ra,Ca]),A=new Uint32Array(4),P=new Int32Array(4),M=new U,E=null,y=null,w=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,F=null,z=null,D=null,G=null;this._outputColorSpace=dn;let K=0,Y=0,ie=null,q=-1,ne=null,se=new Tt,Fe=new Tt,Le=null,ft=new Ze(0),ae=0,ue=t.width,B=t.height,Z=1,oe=null,ke=null,we=new Tt(0,0,ue,B),$e=new Tt(0,0,ue,B),xt=!1,Ke=new us,it=!1,gt=!1,je=new pt,vt=new U,Pt=new Tt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ae(){return ie===null?Z:1}let I=i;function St(v,L){return t.getContext(v,L)}let rt,T,g,O,W,$,le,he,J,ee,de,Ne,xe,fe,Ue,Ve,Je,N,pe,j,me,Me,re;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Mn,!1),I===null){let L="webgl2";if(I=St(L,v),I===null)throw St(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(v){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Xe("WebGLRenderer: "+v.message),v}function Oe(){rt=new Xm(I),rt.init(),me=new Ig(I,rt),T=new Um(I,rt,e,me),g=new Cg(I,rt),T.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),z=I.createFramebuffer(),D=I.createFramebuffer(),G=I.createFramebuffer(),O=new Zm(I),W=new mg,$=new Pg(I,rt,g,W,T,me,O),le=new Wm(R),he=new $d(I),Me=new Dm(I,he),J=new qm(I,he,O,Me),ee=new Jm(I,J,he,Me,O),N=new $m(I,T,$),Ue=new Fm(W),de=new pg(R,le,rt,T,Me,Ue),Ne=new Ug(R,W),xe=new _g,fe=new bg(rt),Je=new Lm(R,le,g,ee,_,c),Ve=new Rg(R,ee,T),re=new Fg(I,O,T,g),pe=new Nm(I,rt,O),j=new Ym(I,rt,O),O.programs=de.programs,R.capabilities=T,R.extensions=rt,R.properties=W,R.renderLists=xe,R.shadowMap=Ve,R.state=g,R.info=O}S!==rn&&(b=new jm(S,t.width,t.height,o,s,r));let Ie=new nc(R,I);this.xr=Ie,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(v){v!==void 0&&(Z=v,this.setSize(ue,B,!1))},this.getSize=function(v){return v.set(ue,B)},this.setSize=function(v,L,X=!0){if(Ie.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=v,B=L,t.width=Math.floor(v*Z),t.height=Math.floor(L*Z),X===!0&&(t.style.width=v+"px",t.style.height=L+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(ue*Z,B*Z).floor()},this.setDrawingBufferSize=function(v,L,X){ue=v,B=L,Z=X,t.width=Math.floor(v*X),t.height=Math.floor(L*X),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(S===rn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(se)},this.getViewport=function(v){return v.copy(we)},this.setViewport=function(v,L,X,V){v.isVector4?we.set(v.x,v.y,v.z,v.w):we.set(v,L,X,V),g.viewport(se.copy(we).multiplyScalar(Z).round())},this.getScissor=function(v){return v.copy($e)},this.setScissor=function(v,L,X,V){v.isVector4?$e.set(v.x,v.y,v.z,v.w):$e.set(v,L,X,V),g.scissor(Fe.copy($e).multiplyScalar(Z).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(v){g.setScissorTest(xt=v)},this.setOpaqueSort=function(v){oe=v},this.setTransparentSort=function(v){ke=v},this.getClearColor=function(v){return v.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,X=!0){let V=0;if(v){let H=!1;if(ie!==null){let Se=ie.texture.format;H=m.has(Se)}if(H){let Se=ie.texture.type,Te=f.has(Se),ve=Je.getClearColor(),Ce=Je.getClearAlpha(),De=ve.r,et=ve.g,st=ve.b;Te?(A[0]=De,A[1]=et,A[2]=st,A[3]=Ce,I.clearBufferuiv(I.COLOR,0,A)):(P[0]=De,P[1]=et,P[2]=st,P[3]=Ce,I.clearBufferiv(I.COLOR,0,P))}else V|=I.COLOR_BUFFER_BIT}L&&(V|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Mn,!1),Je.dispose(),xe.dispose(),fe.dispose(),W.dispose(),le.dispose(),ee.dispose(),Me.dispose(),re.dispose(),de.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",mc),Ie.removeEventListener("sessionend",gc),Ai.stop()};function Mt(v){v.preventDefault(),Pl("WebGLRenderer: Context Lost."),C=!0}function ht(){Pl("WebGLRenderer: Context Restored."),C=!1;let v=O.autoReset,L=Ve.enabled,X=Ve.autoUpdate,V=Ve.needsUpdate,H=Ve.type;Oe(),O.autoReset=v,Ve.enabled=L,Ve.autoUpdate=X,Ve.needsUpdate=V,Ve.type=H}function Mn(v){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Nn(v){let L=v.target;L.removeEventListener("dispose",Nn),Xu(L)}function Xu(v){qu(v),W.remove(v)}function qu(v){let L=W.get(v).programs;L!==void 0&&(L.forEach(function(X){de.releaseProgram(X)}),v.isShaderMaterial&&de.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,X,V,H,Se){L===null&&(L=Re);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,ve=$u(v,L,X,V,H);g.setMaterial(V,Te);let Ce=X.index,De=1;if(V.wireframe===!0){if(Ce=J.getWireframeAttribute(X),Ce===void 0)return;De=2}let et=X.drawRange,st=X.attributes.position,Pe=et.start*De,ut=(et.start+et.count)*De;Se!==null&&(Pe=Math.max(Pe,Se.start*De),ut=Math.min(ut,(Se.start+Se.count)*De)),Ce!==null?(Pe=Math.max(Pe,0),ut=Math.min(ut,Ce.count)):st!=null&&(Pe=Math.max(Pe,0),ut=Math.min(ut,st.count));let It=ut-Pe;if(It<0||It===1/0)return;Me.setup(H,V,ve,X,Ce);let wt,yt=pe;if(Ce!==null&&(wt=he.get(Ce),yt=j,yt.setIndex(wt)),H.isMesh)V.wireframe===!0?(g.setLineWidth(V.wireframeLinewidth*Ae()),yt.setMode(I.LINES)):yt.setMode(I.TRIANGLES);else if(H.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),g.setLineWidth(Gt*Ae()),H.isLineSegments?yt.setMode(I.LINES):H.isLineLoop?yt.setMode(I.LINE_LOOP):yt.setMode(I.LINE_STRIP)}else H.isPoints?yt.setMode(I.POINTS):H.isSprite&&yt.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Gt=H._multiDrawStarts,Ee=H._multiDrawCounts,Kt=H._multiDrawCount,lt=Ce?he.get(Ce).bytesPerElement:1,mn=W.get(V).currentProgram.getUniforms();for(let Un=0;Un<Kt;Un++)mn.setValue(I,"_gl_DrawID",Un),yt.render(Gt[Un]/lt,Ee[Un])}else if(H.isInstancedMesh)yt.renderInstances(Pe,It,H.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,Gt);yt.renderInstances(Pe,It,Ee)}else yt.render(Pe,It)};function pc(v,L,X,V){F!==null&&v.isNodeMaterial&&F.setObject(V,v),it===!0&&Ue.setState(v,X,!1),v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=en,v.needsUpdate=!0,gr(v,L,V),v.side=Si,v.needsUpdate=!0,gr(v,L,V),v.side=Ht):gr(v,L,V)}this.compile=function(v,L,X=null){X===null&&(X=v),F!==null&&F.renderStart(v,L,X),y=fe.get(X),y.init(L),x.push(y),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),v!==X&&v.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),gt=this.localClippingEnabled,it=Ue.init(this.clippingPlanes,gt),it===!0&&Ue.setGlobalState(this.clippingPlanes,L),F!==null&&Ve.render(y.state.shadowsArray,X,L);let V=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Se=H.material;if(Se)if(Array.isArray(Se))for(let Te=0;Te<Se.length;Te++){let ve=Se[Te];pc(ve,X,L,H),V.add(ve)}else pc(Se,X,L,H),V.add(Se)}),y=x.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(v,L,X=null){let V=this.compile(v,L,X);return new Promise(H=>{function Se(){if(V.forEach(function(Te){let Ce=W.get(Te).currentProgram;(Ce===void 0||Ce.isReady())&&V.delete(Te)}),V.size===0){H(v);return}setTimeout(Se,10)}rt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Io=null;function Yu(v){Io&&Io(v)}function mc(){Ai.stop()}function gc(){Ai.start()}let Ai=new ou;Ai.setAnimationLoop(Yu),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(v){Io=v,Ie.setAnimationLoop(v),v===null?Ai.stop():Ai.start()},Ie.addEventListener("sessionstart",mc),Ie.addEventListener("sessionend",gc),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(v,L);let X=Ie.enabled===!0&&Ie.isPresenting===!0,V=b!==null&&(ie===null||X)&&b.begin(R,ie);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(L),L=Ie.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,L,ie),y=fe.get(v,x.length),y.init(L),y.state.textureUnits=$.getTextureUnits(),x.push(y),je.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Ke.setFromProjectionMatrix(je,Tn,L.reversedDepth),gt=this.localClippingEnabled,it=Ue.init(this.clippingPlanes,gt),E=xe.get(v,w.length),E.init(),w.push(E),Ie.enabled===!0&&Ie.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&Lo(Te,L,-1/0,R.sortObjects)}Lo(v,L,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(y.state.lightsArray),R.sortObjects===!0&&E.sort(oe,ke),Be=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Be&&Je.addToRenderList(E,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&Ue.beginShadows();let H=y.state.shadowsArray;if(Ve.render(H,v,L),it===!0&&Ue.endShadows(),(V&&b.hasRenderPass())===!1){let Te=E.opaque,ve=E.transmissive;if(y.setupLights(),L.isArrayCamera){let Ce=L.cameras;if(ve.length>0)for(let De=0,et=Ce.length;De<et;De++){let st=Ce[De];xc(Te,ve,v,st)}Be&&Je.render(v);for(let De=0,et=Ce.length;De<et;De++){let st=Ce[De];_c(E,v,st,st.viewport)}}else ve.length>0&&xc(Te,ve,v,L),Be&&Je.render(v),_c(E,v,L)}ie!==null&&Y===0&&($.updateMultisampleRenderTarget(ie),$.updateRenderTargetMipmap(ie)),V&&b.end(R),v.isScene===!0&&v.onAfterRender(R,v,L),Me.resetDefaultState(),q=-1,ne=null,x.pop(),x.length>0?(y=x[x.length-1],$.setTextureUnits(y.state.textureUnits),it===!0&&Ue.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,w.pop(),w.length>0?E=w[w.length-1]:E=null,F!==null&&F.renderEnd()};function Lo(v,L,X,V){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)y.pushLightProbeGrid(v);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||v.intersectsFrustum(Ke)){V&&Pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(je);let Te=ee.update(v),ve=v.material;ve.visible&&E.push(v,Te,ve,X,Pt.z,null,L)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||v.intersectsFrustum(Ke))){let Te=ee.update(v),ve=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pt.copy(v.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Pt.copy(Te.boundingSphere.center)),Pt.applyMatrix4(v.matrixWorld).applyMatrix4(je)),Array.isArray(ve)){let Ce=Te.groups;for(let De=0,et=Ce.length;De<et;De++){let st=Ce[De],Pe=ve[st.materialIndex];Pe&&Pe.visible&&E.push(v,Te,Pe,X,Pt.z,st,L)}}else ve.visible&&E.push(v,Te,ve,X,Pt.z,null,L)}}let Se=v.children;for(let Te=0,ve=Se.length;Te<ve;Te++)Lo(Se[Te],L,X,V)}function _c(v,L,X,V){let{opaque:H,transmissive:Se,transparent:Te}=v;y.setupLightsView(X),it===!0&&Ue.setGlobalState(R.clippingPlanes,X),V&&g.viewport(se.copy(V)),H.length>0&&mr(H,L,X),Se.length>0&&mr(Se,L,X),Te.length>0&&mr(Te,L,X),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function xc(v,L,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Pe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new sn(1,1,{generateMipmaps:!0,type:Pe?Ln:rn,minFilter:bi,samples:Math.max(4,T.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Se=y.state.transmissionRenderTarget[V.id],Te=V.viewport||se;Se.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Ce=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Se),R.getClearColor(ft),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),Be&&Je.render(X);let et=R.toneMapping;R.toneMapping=Cn;let st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),it===!0&&Ue.setGlobalState(R.clippingPlanes,V),mr(v,X,V),$.updateMultisampleRenderTarget(Se),$.updateRenderTargetMipmap(Se),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ut=0,It=L.length;ut<It;ut++){let wt=L[ut],{object:yt,geometry:Gt,material:Ee,group:Kt}=wt;if(Ee.side===Ht&&yt.layers.test(V.layers)){let lt=Ee.side;Ee.side=en,Ee.needsUpdate=!0,yc(yt,X,V,Gt,Ee,Kt),Ee.side=lt,Ee.needsUpdate=!0,Pe=!0}}Pe===!0&&($.updateMultisampleRenderTarget(Se),$.updateRenderTargetMipmap(Se))}R.setRenderTarget(ve,Ce,De),R.setClearColor(ft,ae),st!==void 0&&(V.viewport=st),R.toneMapping=et}function mr(v,L,X){let V=L.isScene===!0?L.overrideMaterial:null;for(let H=0,Se=v.length;H<Se;H++){let Te=v[H],{object:ve,geometry:Ce,group:De}=Te,et=Te.material;et.allowOverride===!0&&V!==null&&(et=V),ve.layers.test(X.layers)&&yc(ve,L,X,Ce,et,De)}}function yc(v,L,X,V,H,Se){F!==null&&H.isNodeMaterial&&F.setObject(v,H),v.onBeforeRender(R,L,X,V,H,Se),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(R,L,X,V,v,Se),H.transparent===!0&&H.side===Ht&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,v,Se),H.side=Si,H.needsUpdate=!0,R.renderBufferDirect(X,L,V,H,v,Se),H.side=Ht):R.renderBufferDirect(X,L,V,H,v,Se),v.onAfterRender(R,L,X,V,H,Se)}function gr(v,L,X){L.isScene!==!0&&(L=Re);let V=W.get(v),H=y.state.lights,Se=y.state.shadowsArray,Te=H.state.version,ve=de.getParameters(v,H.state,Se,L,X,y.state.lightProbeGridArray),Ce=de.getProgramCacheKey(ve),De=V.programs;V.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let et=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;V.envMap=le.get(v.envMap||V.environment,et),V.envMapRotation=V.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,De===void 0&&(v.addEventListener("dispose",Nn),De=new Map,V.programs=De);let st=De.get(Ce);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===Te)return Sc(v,ve),st}else ve.uniforms=de.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,X,ve),v.onBeforeCompile(ve,R),st=de.acquireProgram(ve,Ce),De.set(Ce,st),V.uniforms=ve.uniforms;let Pe=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pe.clippingPlanes=Ue.uniform),Sc(v,ve),V.needsLights=Ku(v),V.lightsStateVersion=Te,V.needsLights&&(Pe.ambientLightColor.value=H.state.ambient,Pe.lightProbe.value=H.state.probe,Pe.sunLights.value=H.state.sun,Pe.sunLightShadows.value=H.state.sunShadow,Pe.directionalLights.value=H.state.directional,Pe.directionalLightShadows.value=H.state.directionalShadow,Pe.spotLights.value=H.state.spot,Pe.spotLightShadows.value=H.state.spotShadow,Pe.rectAreaLights.value=H.state.rectArea,Pe.ltc_1.value=H.state.rectAreaLTC1,Pe.ltc_2.value=H.state.rectAreaLTC2,Pe.pointLights.value=H.state.point,Pe.pointLightShadows.value=H.state.pointShadow,Pe.hemisphereLights.value=H.state.hemi,Pe.sunShadowMatrix.value=H.state.sunShadowMatrix,Pe.sunShadowCascade.value=H.state.sunShadowCascade,Pe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pe.spotLightMatrix.value=H.state.spotLightMatrix,Pe.spotLightMap.value=H.state.spotLightMap,Pe.pointShadowMatrix.value=H.state.pointShadowMatrix),V.lightProbeGrid=y.state.lightProbeGridArray.length>0,V.currentProgram=st,V.uniformsList=null,st}function vc(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ms.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Sc(v,L){let X=W.get(v);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Zu(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;M.setFromMatrixPosition(L.matrixWorld);for(let X=0,V=v.length;X<V;X++){let H=v[X];if(H.texture!==null&&H.boundingBox.containsPoint(M))return H}return null}function $u(v,L,X,V,H){L.isScene!==!0&&(L=Re),$.resetTextureUnits();let Se=L.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,ve=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:at.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=le.get(V.envMap||Te,Ce),et=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,st=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Pe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,It=!!X.morphAttributes.color,wt=Cn;V.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=R.toneMapping);let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Gt=yt!==void 0?yt.length:0,Ee=W.get(V),Kt=y.state.lights;if(it===!0&&(gt===!0||v!==ne)){let bt=v===ne&&V.id===q;Ue.setState(V,v,bt)}let lt=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Kt.state.version||Ee.outputColorSpace!==ve||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==De||V.fog===!0&&Ee.fog!==Se||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Ue.numPlanes||Ee.numIntersection!==Ue.numIntersection)||Ee.vertexAlphas!==et||Ee.vertexTangents!==st||Ee.morphTargets!==Pe||Ee.morphNormals!==ut||Ee.morphColors!==It||Ee.toneMapping!==wt||Ee.morphTargetsCount!==Gt||!!Ee.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(lt=!0):(lt=!0,Ee.__version=V.version);let mn=Ee.currentProgram;lt===!0&&(mn=gr(V,L,H),F&&V.isNodeMaterial&&F.onUpdateProgram(V,mn,Ee));let Un=!1,ni=!1,Hi=!1,_t=mn.getUniforms(),Rt=Ee.uniforms;if(g.useProgram(mn.program)&&(Un=!0,ni=!0,Hi=!0),V.id!==q&&(q=V.id,ni=!0),Ee.needsLights){let bt=Zu(y.state.lightProbeGridArray,H);Ee.lightProbeGrid!==bt&&(Ee.lightProbeGrid=bt,ni=!0)}if(Un||ne!==v){g.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),_t.setValue(I,"projectionMatrix",v.projectionMatrix),_t.setValue(I,"viewMatrix",v.matrixWorldInverse);let si=_t.map.cameraPosition;si!==void 0&&si.setValue(I,vt.setFromMatrixPosition(v.matrixWorld)),T.logarithmicDepthBuffer&&_t.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_t.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),ne!==v&&(ne=v,ni=!0,Hi=!0)}if(Ee.needsLights&&(Kt.state.sunShadowMap.length>0&&_t.setValue(I,"sunShadowMap",Kt.state.sunShadowMap,$),Kt.state.directionalShadowMap.length>0&&_t.setValue(I,"directionalShadowMap",Kt.state.directionalShadowMap,$),Kt.state.spotShadowMap.length>0&&_t.setValue(I,"spotShadowMap",Kt.state.spotShadowMap,$),Kt.state.pointShadowMap.length>0&&_t.setValue(I,"pointShadowMap",Kt.state.pointShadowMap,$)),H.isSkinnedMesh){_t.setOptional(I,H,"bindMatrix"),_t.setOptional(I,H,"bindMatrixInverse");let bt=H.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),_t.setValue(I,"boneTexture",bt.boneTexture,$))}H.isBatchedMesh&&(_t.setOptional(I,H,"batchingTexture"),_t.setValue(I,"batchingTexture",H._matricesTexture,$),_t.setOptional(I,H,"batchingIdTexture"),_t.setValue(I,"batchingIdTexture",H._indirectTexture,$),_t.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(I,"batchingColorTexture",H._colorsTexture,$));let ii=X.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&N.update(H,X,mn),(ni||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,_t.setValue(I,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(Rt.envMapIntensity.value=L.environmentIntensity),Rt.dfgLUT!==void 0&&(Rt.dfgLUT.value=Bg()),ni){if(_t.setValue(I,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&Ju(Rt,Hi),Se&&V.fog===!0&&Ne.refreshFogUniforms(Rt,Se),Ne.refreshMaterialUniforms(Rt,V,Z,B,y.state.transmissionRenderTarget[v.id]),Ee.needsLights&&Ee.lightProbeGrid){let bt=Ee.lightProbeGrid;Rt.probesSH.value=bt.texture,Rt.probesMin.value.copy(bt.boundingBox.min),Rt.probesMax.value.copy(bt.boundingBox.max),Rt.probesResolution.value.copy(bt.resolution)}Ms.upload(I,vc(Ee),Rt,$)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ms.upload(I,vc(Ee),Rt,$),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_t.setValue(I,"center",H.center),_t.setValue(I,"modelViewMatrix",H.modelViewMatrix),_t.setValue(I,"normalMatrix",H.normalMatrix),_t.setValue(I,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let bt=V.uniformsGroups;for(let si=0,Gi=bt.length;si<Gi;si++){let bc=bt[si];re.update(bc,mn),re.bind(bc,mn)}}return mn}function Ju(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Ku(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(v,L,X){let V=W.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),W.get(v.texture).__webglTexture=L,W.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let X=W.get(v);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,X=0){ie=v,K=L,Y=X;let V=null,H=!1,Se=!1;if(v){let ve=W.get(v);if(ve.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(I.FRAMEBUFFER,ve.__webglFramebuffer),se.copy(v.viewport),Fe.copy(v.scissor),Le=v.scissorTest,g.viewport(se),g.scissor(Fe),g.setScissorTest(Le),q=-1;return}else if(ve.__webglFramebuffer===void 0)$.setupRenderTarget(v);else if(ve.__hasExternalTextures)$.rebindTextures(v,W.get(v.texture).__webglTexture,W.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let et=v.depthTexture;if(ve.__boundDepthTexture!==et){if(et!==null&&W.has(et)&&(v.width!==et.image.width||v.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(v)}}let Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Se=!0);let De=W.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(De[L])?V=De[L][X]:V=De[L],H=!0):v.samples>0&&$.useMultisampledRTT(v)===!1?V=W.get(v).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,se.copy(v.viewport),Fe.copy(v.scissor),Le=v.scissorTest}else se.copy(we).multiplyScalar(Z).floor(),Fe.copy($e).multiplyScalar(Z).floor(),Le=xt;if(X!==0&&(V=z),g.bindFramebuffer(I.FRAMEBUFFER,V)&&g.drawBuffers(v,V),g.viewport(se),g.scissor(Fe),g.setScissorTest(Le),H){let ve=W.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,ve.__webglTexture,X)}else if(Se){let ve=L;for(let Ce=0;Ce<v.textures.length;Ce++){let De=W.get(v.textures[Ce]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ce,De.__webglTexture,X,ve)}}else if(v!==null&&X!==0){let ve=W.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,X)}q=-1};function Mc(v){let L=W.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=T.textureFormatReadable(v.format),L.__typeReadable=T.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,X,V,H,Se,Te,ve=0){if(!(v&&v.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=W.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){g.bindFramebuffer(I.FRAMEBUFFER,Ce);try{let De=v.textures[ve],et=De.format,st=De.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Pe=Mc(De);if(Pe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-V&&X>=0&&X<=v.height-H&&I.readPixels(L,X,V,H,me.convert(et),me.convert(st),Se)}finally{let De=ie!==null?W.get(ie).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(v,L,X,V,H,Se,Te,ve=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=W.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(L>=0&&L<=v.width-V&&X>=0&&X<=v.height-H){g.bindFramebuffer(I.FRAMEBUFFER,Ce);let De=v.textures[ve],et=De.format,st=De.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ve);let Pe=Mc(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),I.readPixels(L,X,V,H,me.convert(et),me.convert(st),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let It=ie!==null?W.get(ie).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,It);let wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Nh(I,wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ut),I.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,X=0){let V=Math.pow(2,-X),H=Math.floor(v.image.width*V),Se=Math.floor(v.image.height*V),Te=L!==null?L.x:0,ve=L!==null?L.y:0;$.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Te,ve,H,Se),g.unbindTexture()},this.copyTextureToTexture=function(v,L,X=null,V=null,H=0,Se=0){let Te,ve,Ce,De,et,st,Pe,ut,It,wt=v.isCompressedTexture?v.mipmaps[Se]:v.image;if(X!==null)Te=X.max.x-X.min.x,ve=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,et=X.min.y,st=X.isBox3?X.min.z:0;else{let Rt=Math.pow(2,-H);Te=Math.floor(wt.width*Rt),ve=Math.floor(wt.height*Rt),v.isDataArrayTexture?Ce=wt.depth:v.isData3DTexture?Ce=Math.floor(wt.depth*Rt):Ce=1,De=0,et=0,st=0}V!==null?(Pe=V.x,ut=V.y,It=V.z):(Pe=0,ut=0,It=0);let yt=me.convert(L.format),Gt=me.convert(L.type),Ee;L.isData3DTexture?($.setTexture3D(L,0),Ee=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?($.setTexture2DArray(L,0),Ee=I.TEXTURE_2D_ARRAY):($.setTexture2D(L,0),Ee=I.TEXTURE_2D),g.activeTexture(I.TEXTURE0),g.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),g.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),g.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let Kt=g.getParameter(I.UNPACK_ROW_LENGTH),lt=g.getParameter(I.UNPACK_IMAGE_HEIGHT),mn=g.getParameter(I.UNPACK_SKIP_PIXELS),Un=g.getParameter(I.UNPACK_SKIP_ROWS),ni=g.getParameter(I.UNPACK_SKIP_IMAGES);g.pixelStorei(I.UNPACK_ROW_LENGTH,wt.width),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt.height),g.pixelStorei(I.UNPACK_SKIP_PIXELS,De),g.pixelStorei(I.UNPACK_SKIP_ROWS,et),g.pixelStorei(I.UNPACK_SKIP_IMAGES,st);let Hi=v.isDataArrayTexture||v.isData3DTexture,_t=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let Rt=W.get(v),ii=W.get(L),bt=W.get(Rt.__renderTarget),si=W.get(ii.__renderTarget);g.bindFramebuffer(I.READ_FRAMEBUFFER,bt.__webglFramebuffer),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let Gi=0;Gi<Ce;Gi++)Hi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(v).__webglTexture,H,st+Gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,W.get(L).__webglTexture,Se,It+Gi)),I.blitFramebuffer(De,et,Te,ve,Pe,ut,Te,ve,I.DEPTH_BUFFER_BIT,I.NEAREST);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||W.has(v)){let Rt=W.get(v),ii=W.get(L);g.bindFramebuffer(I.READ_FRAMEBUFFER,D),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let bt=0;bt<Ce;bt++)Hi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,H,st+bt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,H),_t?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ii.__webglTexture,Se,It+bt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ii.__webglTexture,Se),H!==0?I.blitFramebuffer(De,et,Te,ve,Pe,ut,Te,ve,I.COLOR_BUFFER_BIT,I.NEAREST):_t?I.copyTexSubImage3D(Ee,Se,Pe,ut,It+bt,De,et,Te,ve):I.copyTexSubImage2D(Ee,Se,Pe,ut,De,et,Te,ve);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _t?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Ee,Se,Pe,ut,It,Te,ve,Ce,yt,Gt,wt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,Se,Pe,ut,It,Te,ve,Ce,yt,wt.data):I.texSubImage3D(Ee,Se,Pe,ut,It,Te,ve,Ce,yt,Gt,wt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,Pe,ut,Te,ve,yt,Gt,wt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,Pe,ut,wt.width,wt.height,yt,wt.data):I.texSubImage2D(I.TEXTURE_2D,Se,Pe,ut,Te,ve,yt,Gt,wt);g.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,lt),g.pixelStorei(I.UNPACK_SKIP_PIXELS,mn),g.pixelStorei(I.UNPACK_SKIP_ROWS,Un),g.pixelStorei(I.UNPACK_SKIP_IMAGES,ni),Se===0&&L.generateMipmaps&&I.generateMipmap(Ee),g.unbindTexture()},this.initRenderTarget=function(v){W.get(v).__webglFramebuffer===void 0&&$.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?$.setTextureCube(v,0):v.isData3DTexture?$.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?$.setTexture2DArray(v,0):$.setTexture2D(v,0),g.unbindTexture()},this.resetState=function(){K=0,Y=0,ie=null,g.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var pu={type:"change"},rc={type:"start"},gu={type:"end"},vo=new fi,mu=new fn,kg=Math.cos(70*Ll.DEG2RAD),Ut=new U,an=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sc=1e-6,So=class extends js{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yi.ROTATE,MIDDLE:yi.DOLLY,RIGHT:yi.PAN},this.touches={ONE:vi.ROTATE,TWO:vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Qt,this._lastTargetPosition=new U,this._quat=new Qt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xi,this._sphericalDelta=new xi,this._scale=1,this._panOffset=new U,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new U,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vg.bind(this),this._onPointerDown=zg.bind(this),this._onPointerUp=Hg.bind(this),this._onContextMenu=$g.bind(this),this._onMouseWheel=Xg.bind(this),this._onKeyDown=qg.bind(this),this._onTouchStart=Yg.bind(this),this._onTouchMove=Zg.bind(this),this._onMouseDown=Gg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=Jg.bind(this),this._interceptControlUp=Kg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pu),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ut.copy(t).sub(this.target),Ut.applyQuaternion(this._quat),this._spherical.setFromVector3(Ut),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=an:i>Math.PI&&(i-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ut.setFromSpherical(this._spherical),Ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ut.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vo.origin.copy(this.object.position),vo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vo.direction))<kg?this.object.lookAt(this.target):(mu.setFromNormalAndCoplanarPoint(this.object.up,this.target),vo.intersectPlane(mu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sc||this._lastTargetPosition.distanceToSquared(this.target)>sc?(this.dispatchEvent(pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ut.setFromMatrixColumn(t,0),Ut.multiplyScalar(-e),this._panOffset.add(Ut)}_panUp(e,t){this.screenSpacePanning===!0?Ut.setFromMatrixColumn(t,1):(Ut.setFromMatrixColumn(t,0),Ut.crossVectors(this.object.up,Ut)),Ut.multiplyScalar(e),this._panOffset.add(Ut)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ut.copy(s).sub(this.target);let r=Ut.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function zg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Hg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gu),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Gg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=mt.DOLLY;break;case yi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}break;case yi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(rc)}function Wg(n){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Xg(n){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(n.preventDefault(),this.dispatchEvent(rc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(gu))}function qg(n){this.enabled!==!1&&this._handleKeyDown(n)}function Yg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case vi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=mt.TOUCH_ROTATE;break;case vi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=mt.TOUCH_DOLLY_PAN;break;case vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(rc)}function Zg(n){switch(this._trackPointer(n),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=mt.NONE}}function $g(n){this.enabled!==!1&&n.preventDefault()}function Jg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ot={supply:{c:16751181,n:"Warm supply air"},cool:{c:7329535,n:"Cooled supply air"},ret:{c:9215231,n:"Return air"},fresh:{c:8255936,n:"Fresh outdoor air"},stale:{c:13214330,n:"Stale indoor air"},gas:{c:16767053,n:"Natural gas"},flue:{c:14708826,n:"Hot exhaust"},pvc:{c:13159634,n:"Cool exhaust / intake air"},hot:{c:16734780,n:"Hot water"},cold:{c:4172287,n:"Cold water"},warm:{c:16752704,n:"Warm return water"},drain:{c:10466442,n:"Drain / waste"},vent:{c:12172493,n:"Plumbing vent (air)"},storm:{c:5814271,n:"Rain and groundwater"},wire:{c:16763210,n:"Electricity (AC)"},dc:{c:8255936,n:"Solar power (DC)"},ctrl:{c:13038158,n:"Control signal"},hotgas:{c:16743121,n:"Refrigerant: hot gas"},liquid:{c:11111679,n:"Refrigerant: liquid"},coldgas:{c:7653375,n:"Refrigerant: cool gas"},loopout:{c:4569304,n:"Ground loop: out to the ground"},loopin:{c:6283424,n:"Ground loop: back, warmer"},radon:{c:14257407,n:"Radon in soil gas"},heat:{c:16738877,n:"Heat leaving the house"},melt:{c:10475775,n:"Meltwater"},sun:{c:16769162,n:"Sunlight"},ground:{c:6283386,n:"Grounding and bonding"},snow:{c:14674418,n:"Snow and ice"},leak:{c:16757642,n:"Warm, moist house air"}},Ft={body:2106668,dark:1382686,steel:4870749,white:12172986,copper:12088115,pvc:13620182,soil:3814187,edge:9411238},Mo=new Ze,vn=new U,Kv=new pt,_u=new Qt,xu=new Rn,ei=n=>(Mo.setHex(n),[Mo.r,Mo.g,Mo.b]),jg=new U(1,1,1),yu=(n,e)=>(xu.set(e?e[0]:0,e?e[1]:0,e?e[2]:0),_u.setFromEuler(xu),new pt().compose(new U(n[0],n[1],n[2]),_u,jg)),Qg=[[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]],e_=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],bo=class{constructor(){this.p=[],this.n=[],this.c=[],this.gp=[],this.gc=[],this.e=[],this.ec=[]}_tri(e,t,i,s,r){let a=r?this.gp:this.p,o=r?this.gc:this.c;for(let c of i)vn.set(c[0],c[1],c[2]).applyMatrix4(e),a.push(vn.x,vn.y,vn.z),o.push(s[0],s[1],s[2]),r||this.n.push(t.x,t.y,t.z)}_edge(e,t,i,s){vn.set(t[0],t[1],t[2]).applyMatrix4(e),this.e.push(vn.x,vn.y,vn.z),vn.set(i[0],i[1],i[2]).applyMatrix4(e),this.e.push(vn.x,vn.y,vn.z),this.ec.push(s[0],s[1],s[2],s[0],s[1],s[2])}box(e,t,i=Ft.body,s={}){let r=yu(e,s.rot),a=ei(i),o=t[0]/2,c=t[1]/2,l=t[2]/2,h=new U,d=new qe().setFromMatrix4(r);for(let[u,p]of Qg){h.set(u[0],u[1],u[2]).applyMatrix3(d);let _=p.map(S=>[S[0]*o,S[1]*c,S[2]*l]);s.wire||this._tri(r,h,[_[0],_[1],_[2],_[0],_[2],_[3]],a,s.glow)}if(s.edge!==!1){let u=ei(s.edge||(s.glow?i:Ft.edge)),p=[];for(let _=0;_<8;_++)p.push([(_&1?1:-1)*o,(_&2?1:-1)*c,(_&4?1:-1)*l]);for(let[_,S]of e_)this._edge(r,p[_],p[S],u)}return this}cyl(e,t,i,s=Ft.body,r={}){let a=r.axis||"y",o=a==="x"?[0,0,-Math.PI/2]:a==="z"?[Math.PI/2,0,0]:r.rot,c=yu(e,o),l=new qe().setFromMatrix4(c),h=ei(s),d=r.seg||16,u=r.r2==null?t:r.r2,p=new U,_=(S,m,f)=>{let A=S/d*Math.PI*2;return[Math.cos(A)*f,m,Math.sin(A)*f]};for(let S=0;S<d;S++){let m=_(S,-i/2,t),f=_(S+1,-i/2,t),A=_(S,i/2,u),P=_(S+1,i/2,u),M=(S+.5)/d*Math.PI*2;if(p.set(Math.cos(M),0,Math.sin(M)).applyMatrix3(l),this._tri(c,p,[m,A,P,m,P,f],h,r.glow),p.set(0,1,0).applyMatrix3(l),this._tri(c,p,[[0,i/2,0],P,A],h,r.glow),p.set(0,-1,0).applyMatrix3(l),this._tri(c,p,[[0,-i/2,0],m,f],h,r.glow),r.edge!==!1){let E=ei(r.edge||(r.glow?s:Ft.edge));this._edge(c,m,f,E),this._edge(c,A,P,E),S%(d/4)===0&&this._edge(c,m,A,E)}}return this}line(e,t=Ft.edge){let i=ei(t),s=new pt;for(let r=1;r<e.length;r++)this._edge(s,e[r-1],e[r],i);return this}build(){let e=new Yt;if(this.p.length){let t=new At;t.setAttribute("position",new Qe(this.p,3)),t.setAttribute("normal",new Qe(this.n,3)),t.setAttribute("color",new Qe(this.c,3)),e.add(new Ct(t,new qs({vertexColors:!0})))}if(this.gp.length){let t=new At;t.setAttribute("position",new Qe(this.gp,3)),t.setAttribute("color",new Qe(this.gc,3)),e.add(new Ct(t,new xn({vertexColors:!0,toneMapped:!1})))}if(this.e.length){let t=new At;t.setAttribute("position",new Qe(this.e,3)),t.setAttribute("color",new Qe(this.ec,3)),e.add(new Di(t,new zn({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1})))}return e}},t_=`
attribute vec3 aCol; attribute float aU; attribute float aS; attribute float aSpd;
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN;
void main() { vCol = aCol; vU = aU; vS = aS; vSpd = aSpd; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,n_=`
precision mediump float;
uniform float uTime; uniform float uReveal; uniform float uFocus; uniform float uDim;
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN;
void main() {
  if (vS > uReveal) discard;
  float d = fract(vU * 1.7 - uTime * vSpd);
  float pulse = smoothstep(0.0, 0.14, d) * (1.0 - smoothstep(0.42, 0.72, d));
  if (vSpd == 0.0) pulse = 0.35;
  float rim = pow(1.0 - abs(vN.z), 1.6);
  float head = smoothstep(uReveal - 0.22, uReveal, vS) * step(uReveal, 98.0);
  float st = floor(vS);
  float lit = uFocus < 0.0 ? 1.0 : (abs(st - uFocus) < 0.5 ? 1.25 : uDim);
  vec3 col = vCol * (0.26 + 1.05 * pulse + 0.4 * rim) * lit + vCol * head * 1.6;
  gl_FragColor = vec4(col, 1.0);
}`,wo=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.v=[]}_run(e,t,i,s,r,a){let o=e.map(M=>new U(M[0],M[1],M[2])),c=0,l=[];for(let M=1;M<o.length;M++){let E=o[M].distanceTo(o[M-1]);l.push(E),c+=E}if(c<1e-5)return;let h=a.gain||1,d=a.freq||1,u=ei(s).map(M=>M*h),p=ei(r??s).map(M=>M*h),_=0,S=new U,m=new U,f=new U,A=new U,P=new U;for(let M=1;M<o.length;M++){let E=l[M-1];if(E<1e-5)continue;S.subVectors(o[M],o[M-1]).normalize(),Math.abs(S.y)>.95?m.set(1,0,0):m.set(0,1,0).cross(S).normalize(),f.crossVectors(S,m).normalize();let y=a.ext,w=M===1,x=M===o.length-1;A.copy(o[M-1]).addScaledVector(S,w?0:-y),P.copy(o[M]).addScaledVector(S,x?0:y);let b=_/c,R=(_+E)/c,C=a.ring(m,f),F=C.length;for(let z=0;z<F;z++){let D=C[z],G=C[(z+1)%F],K=[[A,D,b,_],[P,D,R,_+E],[P,G,R,_+E],[A,D,b,_],[P,G,R,_+E],[A,G,b,_]];for(let[Y,ie,q,ne]of K)this.p.push(Y.x+ie.o.x,Y.y+ie.o.y,Y.z+ie.o.z),this.n.push(ie.n.x,ie.n.y,ie.n.z),this.c.push(u[0]+(p[0]-u[0])*q,u[1]+(p[1]-u[1])*q,u[2]+(p[2]-u[2])*q),this.u.push(ne*d),this.s.push(t+q*.98),this.v.push(i*d)}_+=E}}pipe(e,t,i,s,r,a){let o=t<.03?5:8;this._run(e,i,s,r,a,{ext:t*.6,gain:t>=.07?.7:1,freq:t>=.07?.6:1,ring:(c,l)=>{let h=[];for(let d=0;d<o;d++){let u=d/o*Math.PI*2,p=new U().addScaledVector(c,Math.cos(u)).addScaledVector(l,Math.sin(u));h.push({n:p,o:p.clone().multiplyScalar(t)})}return h}})}duct(e,t,i,s,r,a,o){this._run(e,s,r,a,o,{ext:Math.min(t,i)/2,gain:.5,freq:.45,ring:(c,l)=>{let h=[],d=Math.abs(l.y)<.5,u=(d?i:t)/2,p=(d?t:i)/2;return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([_,S])=>{h.push({n:new U().addScaledVector(c,_).addScaledVector(l,S).normalize(),o:new U().addScaledVector(c,_*u).addScaledVector(l,S*p)})}),h}})}build(e){if(!this.p.length)return null;let t=new At;t.setAttribute("position",new Qe(this.p,3)),t.setAttribute("normal",new Qe(this.n,3)),t.setAttribute("aCol",new Qe(this.c,3)),t.setAttribute("aU",new Qe(this.u,1)),t.setAttribute("aS",new Qe(this.s,1)),t.setAttribute("aSpd",new Qe(this.v,1));let i=new Zt({uniforms:e,vertexShader:t_,fragmentShader:n_,transparent:!0,blending:gs,depthWrite:!1,side:Ht}),s=new Ct(t,i);return s.renderOrder=3,s}},i_=`
attribute vec3 aDir; attribute vec3 aOff; attribute vec4 aSeed; attribute vec3 aCol; attribute float aS;
uniform float uTime; uniform float uReveal; uniform float uScale; uniform float uFocus; uniform float uDim;
varying vec3 vCol; varying float vA;
void main() {
  float t = fract(aSeed.x + uTime * aSeed.y);
  vec3 p = position + aDir * t + aOff * (0.25 + t);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float on = step(aS, uReveal);
  float lit = uFocus < 0.0 ? 1.0 : (abs(floor(aS) - uFocus) < 0.5 ? 1.2 : uDim);
  vA = sin(3.14159 * t) * on * lit; vCol = aCol;
  gl_PointSize = aSeed.z * uScale * on / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,s_=`
precision mediump float;
varying vec3 vCol; varying float vA;
void main() { vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = (1.0 - d); gl_FragColor = vec4(vCol * a * (0.45 + a) * vA, 1.0); }`,Eo=class{constructor(){this.p=[],this.d=[],this.o=[],this.s=[],this.c=[],this.st=[],this.seed=7}_r(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}add({at:e,dir:t,len:i=1,spread:s=.15,n:r=14,color:a,st:o=0,speed:c=.4,size:l=1,area:h}){let d=ei(a),u=Math.hypot(t[0],t[1],t[2])||1;for(let p=0;p<r;p++){let _=h?(this._r()-.5)*h[0]:0,S=h?(this._r()-.5)*h[1]:0,m=h?(this._r()-.5)*h[2]:0;this.p.push(e[0]+_,e[1]+S,e[2]+m),this.d.push(t[0]/u*i,t[1]/u*i,t[2]/u*i),this.o.push((this._r()-.5)*2*s,(this._r()-.5)*2*s,(this._r()-.5)*2*s),this.s.push(this._r(),c*(.75+this._r()*.5),l*(.7+this._r()*.6),0),this.c.push(d[0],d[1],d[2]),this.st.push(o+.5)}}build(e){if(!this.p.length)return null;let t=new At;t.setAttribute("position",new Qe(this.p,3)),t.setAttribute("aDir",new Qe(this.d,3)),t.setAttribute("aOff",new Qe(this.o,3)),t.setAttribute("aSeed",new Qe(this.s,4)),t.setAttribute("aCol",new Qe(this.c,3)),t.setAttribute("aS",new Qe(this.st,1));let i=new Zt({uniforms:e,vertexShader:i_,fragmentShader:s_,transparent:!0,blending:gs,depthWrite:!1,depthTest:!0}),s=new Gs(t,i);return s.frustumCulled=!1,s.renderOrder=4,s}};function r_(n){let e=[[0,[.05,.1,.45]],[.25,[0,.5,.7]],[.5,[.2,.75,.3]],[.72,[1,.8,.1]],[.88,[1,.42,.08]],[1,[1,.12,.1]]];n=Math.min(1,Math.max(0,n));for(let t=1;t<e.length;t++)if(n<=e[t][0]){let[i,s]=e[t-1],[r,a]=e[t],o=(n-i)/(r-i);return[s[0]+(a[0]-s[0])*o,s[1]+(a[1]-s[1])*o,s[2]+(a[2]-s[2])*o]}return e[e.length-1][1]}var To=class{constructor(){this.p=[],this.c=[]}quad(e,t,i,s,r,a={}){let o=a.color!=null?ei(a.color):r_(r),c=a.gain==null?1:a.gain;for(let l of[e,t,i,e,i,s])this.p.push(l[0],l[1],l[2]),this.c.push(o[0]*c,o[1]*c,o[2]*c)}build(){if(!this.p.length)return null;let e=new At;e.setAttribute("position",new Qe(this.p,3)),e.setAttribute("color",new Qe(this.c,3));let t=new Ct(e,new xn({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,side:Ht,toneMapped:!1}));return t.renderOrder=2,t}};var We=-5,Ge=5,He=-4,ge=4,te=-2.3,k=.6,Q=3.5,ce=6.4,tn=8.8,be=n=>tn-.6*Math.abs(n),ct=.22,on=Q-.36,ac=[["z",ge,-3,k+1.55,.85,.7],["z",ge,3.6,k+1.55,.75,.7],["z",ge,-3,Q+1.5,.8,.65],["z",ge,3,Q+1.5,.8,.65],["z",He,-3,k+1.55,.85,.7],["z",He,1.3,k+1.8,.55,.45],["z",He,-3,Q+1.5,.8,.65],["z",He,3.4,Q+1.75,.4,.35],["x",We,.6,Q+1.5,.7,.65],["x",Ge,-1.6,k+1.55,.7,.7],["x",Ge,1.6,Q+1.5,.7,.65],["z",ge,3.4,-.15,.5,.28],["x",Ge,-2.2,-.15,.5,.28]],vu=([n,e,t,i,s,r],a=0)=>{let o=(c,l)=>n==="z"?[c,l,e+Math.sign(e)*a]:[e+Math.sign(e)*a,l,c];return[o(t-s,i-r),o(t+s,i-r),o(t+s,i+r),o(t-s,i+r)]};function Su(){let n=[],e=[],t=[],i=[],s=(y,w,x=1)=>{n.push(y[0],y[1],y[2],w[0],w[1],w[2]),e.push(x,x,x,x,x,x)},r=(y,w=1,x=!0)=>{for(let b=1;b<y.length;b++)s(y[b-1],y[b],w);x&&s(y[y.length-1],y[0],w)},a=(y,w,x,b,R=1)=>{for(let C of[y,w,x,y,x,b])t.push(C[0],C[1],C[2]),i.push(R,R,R)},o=(y,w,x,b,R,C,F=.5)=>{r([[y,w,x],[b,w,x],[b,w,C],[y,w,C]],F),r([[y,R,x],[b,R,x],[b,R,C],[y,R,C]],F),[[y,x],[b,x],[b,C],[y,C]].forEach(([z,D])=>s([z,w,D],[z,R,D],F))},c=(y,w,x,b,R,C)=>{let F=(z,D)=>y==="z"?[z,D,w]:[w,D,z];r([F(x-R,b-C),F(x+R,b-C),F(x+R,b+C),F(x-R,b+C)],1),s(F(x,b-C),F(x,b+C),.55),a(F(x-R,b-C),F(x+R,b-C),F(x+R,b+C),F(x-R,b+C),2.2)},h=be(4.55),d=5.35;[te,k,Q,ce].forEach((y,w)=>{r([[We,y,He],[Ge,y,He],[Ge,y,ge],[We,y,ge]],w===0?.7:1),a([We,y,He],[Ge,y,He],[Ge,y,ge],[We,y,ge],w===0?1.6:1.1)}),[[We,He],[Ge,He],[Ge,ge],[We,ge]].forEach(([y,w])=>s([y,te,w],[y,ce,w],1)),r([[We-.2,te-.25,He-.2],[Ge+.2,te-.25,He-.2],[Ge+.2,te-.25,ge+.2],[We-.2,te-.25,ge+.2]],.4),a([We,te,ge],[Ge,te,ge],[Ge,ce,ge],[We,ce,ge],.6),a([We,te,He],[Ge,te,He],[Ge,ce,He],[We,ce,He],.6),a([We,te,He],[We,te,ge],[We,ce,ge],[We,ce,He],.6),a([Ge,te,He],[Ge,te,ge],[Ge,ce,ge],[Ge,ce,He],.6),s([-d,tn,0],[d,tn,0],1.2),[4.55,-4.55].forEach(y=>{s([-d,h,y],[d,h,y],1.2),[-d,d].forEach(w=>s([w,h,y],[w,tn,0],1.2)),a([-d,h,y],[d,h,y],[d,tn,0],[-d,tn,0],.9)}),[We,Ge].forEach(y=>{s([y,ce,He],[y,tn,0],.6),s([y,ce,ge],[y,tn,0],.6)});let u=11,p=-9.5,_=11.5;r([[-u,0,p],[u,0,p],[u,0,_],[-u,0,_]],.5);for(let y=-u+2;y<u;y+=2)s([y,0,p],[y,0,_],.09);for(let y=p+1.5;y<_;y+=2)s([-u,0,y],[u,0,y],.09);r([[We,0,He],[Ge,0,He],[Ge,0,ge],[We,0,ge]],.9),[6.6,7.7,8.4].forEach(y=>s([-u,0,y],[u,0,y],.35)),a([-u,0,8.4],[u,0,8.4],[u,0,_],[-u,0,_],.9),r([[1.15,0,ge],[2.05,0,ge],[2.05,0,6.6],[1.15,0,6.6]],.3,!1),o(1,0,ge,2.2,k,ge+.7,.4),ac.forEach(y=>c(...y)),r([[1.15,k,ge],[2.05,k,ge],[2.05,k+2.1,ge],[1.15,k+2.1,ge]],1),a([1.15,k,ge],[2.05,k,ge],[2.05,k+2.1,ge],[1.15,k+2.1,ge],1.4);let S=(y,w,x,b)=>{r([[y[0],x,y[1]],[w[0],x,w[1]],[w[0],b,w[1]],[y[0],b,y[1]]],.3),a([y[0],x,y[1]],[w[0],x,w[1]],[w[0],b,w[1]],[y[0],b,y[1]],.35)};S([We,-.2],[-1.4,-.2],k,Q),S([.2,-.2],[Ge,-.2],k,Q),S([-.6,.6],[-.6,3.4],k,Q),S([We,-.2],[-1,-.2],Q,ce),S([.2,-.2],[Ge,-.2],Q,ce),S([-.6,.6],[-.6,ge],Q,ce),S([1,He],[1,-.2],Q,ce),S([-1.2,-1.2],[-1.2,He],te,k),S([-1.2,-1.2],[We,-1.2],te,k);let m=(y,w,x,b)=>{s([-.5,y,x],[-.5,w,b],.4),s([.45,y,x],[.45,w,b],.4);for(let C=0;C<=12;C++){let F=C/12;s([-.5,y+(w-y)*F,x+(b-x)*F],[.45,y+(w-y)*F,x+(b-x)*F],.22)}};m(k,Q,.5,3.4),m(te,k,3.4,.5),o(.5,k,-3.95,4.1,k+.9,-3.35,.5),o(2.85,k,-3.95,3.55,k+.95,-3.3,.8),o(4.2,k,-3.95,4.9,k+1.8,-3.25,.5),o(1,k+.78,-3.85,1.6,k+.92,-3.45,.9),o(1.4,k,-2.3,3.4,k+.9,-1.5,.4),o(-3.9,k,.5,-1.7,k+.75,1.3,.3),o(-4.95,k,1.5,-4.6,k+1.2,2.7,.6),o(-3.9,k+.7,-2.6,-2.1,k+.78,-1.5,.3),o(1.2,Q,-3.95,2,Q+.85,-3.45,.7),o(2.65,Q,-3.95,3.1,Q+.42,-3.3,.7),o(2.65,Q+.42,-3.95,3.1,Q+.85,-3.75,.7),o(3.5,Q,-3.95,4.95,Q+.55,-3.15,.7),o(-4.6,Q,1.2,-2.6,Q+.5,3,.28),o(1.8,Q,1.3,3.8,Q+.5,3.1,.28),o(-4.6,Q,-3.2,-2.8,Q+.5,-1.4,.28),o(3.2,te,-3.9,3.95,te+.95,-3.2,.6),o(4.05,te,-3.9,4.8,te+.95,-3.2,.6);let f=new Yt,A=new At;A.setAttribute("position",new Qe(n,3)),A.setAttribute("color",new Qe(e,3));let P=new Di(A,new zn({vertexColors:!0,color:10465474,transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1})),M=new At;M.setAttribute("position",new Qe(t,3)),M.setAttribute("color",new Qe(i,3));let E=new Ct(M,new xn({vertexColors:!0,color:9085629,transparent:!0,opacity:.028,depthWrite:!1,side:Ht,toneMapped:!1}));return E.renderOrder=1,P.renderOrder=1,f.add(E,P),{group:f,lines:P,faces:E,setStrength(y){P.material.opacity=.42*y,E.material.opacity=.028*y}}}var _e={house:[0,2.6,0],mech:[-3,-1.2,-2.6],furnace:[-3.5,-1.3,-2.2],plenum:[-3.5,-.1,-2.4],stat:[-.62,k+1.45,1.6],filter:[-3,-1.95,-2.4],outdoor:[-5.95,.6,-2.6],tank:[-1.8,-1.3,-3.3],chimney:[-2.4,be(.2)+.9,-.2],sidevent:[-5.3,.42,-1.5],panel:[4.85,-.9,2.5],meter:[5.14,1.5,2.5],gasmeter:[-5.3,.55,-3.7],watermain:[-.8,-1.6,3.6],stack:[2.3,2,-3.8],kitchen:[1.3,k+.9,-3.6],bath:[3,Q+.6,-3.4],laundry:[3.6,te+.9,-3.5],sump:[4.4,te,.6],cleanout:[1.8,te,3.3],street:[1,-2.6,9],attic:[0,ce+.8,0],upperhall:[-.6,Q+.5,1.2],mainhall:[-.6,k+.5,1.2]},a_=[[-2.9,k,3.55],[3.3,k,3.55],[2.2,k,-3.1],[-1.9,k,-3.55]],o_=[[-3.2,Q,3.55],[3,Q,3.55],[-3.2,Q,-3.55],[3.4,Q,-2.2]];function ln(n,{kind:e="supply",sup:t=0,ret:i=1,puffs:s=!0}={}){let r={st:t,speed:.9},a={r:.085,st:t,speed:.9};n.duct(e,[[-3.22,ct,-2.4],[4,ct,-2.4]],{w:.5,h:.24,...r}),n.pipe(e,[[-2.9,ct,-2.2],[-2.9,ct,3.55],[-2.9,k,3.55]],a),n.pipe(e,[[3.3,ct,-2.2],[3.3,ct,3.55],[3.3,k,3.55]],a),n.pipe(e,[[2.2,ct,-2.6],[2.2,ct,-3.1],[2.2,k,-3.1]],a),n.pipe(e,[[-1.9,ct,-2.6],[-1.9,ct,-3.55],[-1.9,k,-3.55]],a),n.duct(e,[[.5,ct,-2.2],[.5,ct,-.2],[.5,on,-.2]],{w:.34,h:.16,...r}),n.duct(e,[[.5,on,-.2],[-3.2,on,-.2]],{w:.34,h:.16,...r}),n.duct(e,[[.5,on,-.2],[3.4,on,-.2]],{w:.34,h:.16,...r}),n.pipe(e,[[-3.2,on,-.2],[-3.2,on,3.55],[-3.2,Q,3.55]],a),n.pipe(e,[[3,on,-.2],[3,on,3.55],[3,Q,3.55]],a),n.pipe(e,[[-3.2,on,-.2],[-3.2,on,-3.55],[-3.2,Q,-3.55]],a),n.pipe(e,[[3.4,on,-.2],[3.4,on,-2.2],[3.4,Q,-2.2]],a),[...a_,...o_].forEach(([c,l,h])=>{n.glow([c,l+.02,h],[.42,.03,.16],ot[e].c),s&&n.emit(e,{at:[c,l+.05,h],dir:[0,1,0],len:1.5,spread:.22,n:9,st:t,speed:.32,size:1.1})});let o={w:.5,h:.24,st:i,speed:.8};n.duct("ret",[[-.6,Q+.5,1.2],[-.6,ct,1.2]],{w:.4,h:.14,st:i,speed:.8}),n.duct("ret",[[-.6,ct,1.2],[-.6,ct,-1.3],[-2.6,ct,-1.3],[-2.6,-1.95,-1.3],[-2.6,-1.95,-2.4],[-3.17,-1.95,-2.4]],o),[k,Q].forEach(c=>{n.glow([-.6,c+.5,1.2],[.04,.4,.7],ot.ret.c),n.emit("ret",{at:[-2,c+.5,1.2],dir:[1,0,0],len:1.35,spread:.2,n:9,st:i,speed:.4,size:1})}),n.glow([-3.14,-1.95,-2.4],[.05,.5,.62],15332048)}function Jt(n,{type:e="gas",coil:t=!1,st:i=0}={}){n.box([-3.5,-1.45,-2.4],[.62,1.5,.75],e==="geo"?2568762:Ft.body),n.line([[-3.81,-1.72,-2.02],[-3.19,-1.72,-2.02]]),n.glow([-3.5,-1.98,-2.02],[.36,.2,.012],3359055),t?(n.box([-3.5,-.47,-2.4],[.64,.46,.77],3752525),n.box([-3.5,.05,-2.4],[.56,.58,.66],Ft.steel)):n.box([-3.5,-.18,-2.4],[.56,1.04,.66],Ft.steel),e==="gas"&&(n.glow([-3.5,-1.2,-2.02],[.42,.07,.014],16747050),n.glow([-3.5,-1.3,-2.02],[.42,.03,.014],4891647)),(e==="elec"||e==="ah")&&[0,1,2].forEach(s=>n.glow([-3.5,-1.02-s*.12,-2.02],[.42,.035,.014],e==="ah"?9058842:16734762)),e==="geo"&&(n.glow([-3.5,-1.2,-2.02],[.3,.3,.014],2056018),n.cyl([-3.5,-1.2,-2],.12,.04,6283424,{axis:"z",glow:!0}))}function ki(n,e=0,t=[-3.5,-1,-2.02]){n.glow(_e.stat,[.03,.2,.26],ot.ctrl.c),n.wire("ctrl",[_e.stat,[-.62,.38,1.6],[-.62,.38,-1],[t[0],.38,-1],[t[0],.38,t[2]+.02],t],{st:e})}function cn(n,e=0,{all:t=!1,street:i=!1,tank:s=!1,svc:r=e,meter:a=e,furnace:o=!0}={}){n.box([-5.3,.6,-3.7],[.3,.36,.34],Ft.steel),n.cyl([-5.3,.88,-3.7],.09,.1,8028812);let c={r:.035,st:e,speed:.5};i&&(n.pipe("gas",[[-9.5,-1,9.4],[9.5,-1,9.4]],{r:.09,st:r,speed:.35}),n.pipe("gas",[[-5.6,-1,9.4],[-5.6,-1,-3.7],[-5.6,.4,-3.7],[-5.45,.4,-3.7]],{r:.04,st:r,speed:.5})),n.pipe("gas",[[-5.15,.45,-3.7],[-3.95,.45,-3.7]],{...c,st:a}),o&&n.pipe("gas",[[-3.95,.45,-3.7],[-3.95,-1.3,-3.7],[-3.95,-1.3,-2.5],[-3.81,-1.3,-2.5]],c),(t||s)&&(n.pipe("gas",[[-3.95,.45,-3.7],[-1.8,.45,-3.7]],c),n.pipe("gas",[[-1.8,.45,-3.7],[-1.8,-1.95,-3.7],[-1.8,-1.95,-3.58]],c)),t&&(n.pipe("gas",[[-1.8,.45,-3.7],[3.2,.45,-3.7],[3.2,k+.5,-3.7]],c),n.pipe("gas",[[-4.8,.45,-3.7],[-4.8,.45,2.1],[-4.8,k+.25,2.1]],c))}function Ti(n,{st:e=0,lines:t=e,liquid:i=t,mode:s="heat",to:r=[-3.81,-.47,-2.5]}={}){n.box([-5.95,.03,-2.6],[1.25,.06,1.25],3817285,{edge:!1}),n.box([-5.95,.53,-2.6],[.95,.94,.95],2764855);for(let h=0;h<6;h++)n.line([[-6.43,.18+h*.14,-2.12],[-5.47,.18+h*.14,-2.12]],6055538);n.fan([-5.95,1.02,-2.6],.38,"y");let a=s==="heat";if(n.emit(a?"cool":"supply",{at:[-5.95,1.05,-2.6],dir:[0,1,0],len:1.6,spread:.3,n:16,st:e,speed:.45,size:1.2}),n.emit("fresh",{at:[-7.2,.55,-2.6],dir:[1,0,0],len:.8,spread:.25,n:8,st:e,speed:.5,size:.9}),t==null)return;let o=(h,d)=>[[-5.47,.45+d,-2.5+h],[-4.4,.45+d,-2.5+h],[-4.4,r[1]+d,-2.5+h],[r[0],r[1]+d,r[2]+h]],c=o(0,0),l=o(.1,-.06);a?(n.pipe("hotgas",c,{r:.04,st:t,speed:.8}),n.pipe("liquid",l.slice().reverse(),{r:.022,st:i,speed:.6})):(n.pipe("coldgas",c.slice().reverse(),{r:.04,st:t,speed:.8}),n.pipe("liquid",l,{r:.022,st:i,speed:.6}))}function ws(n,e=0){n.cyl([-2.9,te+.01,-1.8],.1,.02,5858158),n.pipe("drain",[[-3.5,-2,-2.02],[-3.5,-2.24,-1.9],[-2.9,-2.24,-1.8]],{r:.02,st:e,speed:.3})}var ti=[4.85,-.45,2.5];function Sn(n,e={}){n.box([4.9,-.9,2.5],[.14,.9,.5],2896699);for(let t=0;t<7;t++)n.glow([4.82,-.56-t*.1,2.4],[.012,.05,.14],e.dim?5195312:16763210),n.glow([4.82,-.56-t*.1,2.6],[.012,.05,.14],e.dim?5195312:16763210)}var ur=(n,e,t)=>[ti,[4.6,.42,2.5],[4.6,.42,e],[n,.42,e],[n,t,e]];function Wn(n,{cold:e=0,hot:t=1,svc:i=e,hoseSt:s=e,street:r=!0,hose:a=!0,tankTop:o=-.7,toTank:c=!0}={}){let l={r:.032,st:e,speed:.6},h={r:.03,st:t,speed:.6};r&&(n.pipe("cold",[[-9.5,-2.7,9.9],[9.5,-2.7,9.9]],{r:.1,st:i,speed:.3}),n.pipe("cold",[[-.8,-2.7,9.9],[-.8,-2.7,3.6],[-.8,-1.25,3.6]],{r:.04,st:i,speed:.6}),n.box([-.8,-1.9,3.6],[.12,.12,.12],13187626),n.cyl([-.8,-1.55,3.6],.1,.14,Ft.steel,{axis:"z"})),e!=null&&(n.pipe("cold",[[-.8,-1.25,3.6],[-.8,.32,3.6],[-.8,.32,-3]],l),c&&n.pipe("cold",[[-.8,.32,-3],[-1.66,.32,-3],[-1.66,.32,-3.3],[-1.66,o,-3.3]],l),n.pipe("cold",[[-.8,.32,-3],[2.05,.32,-3],[2.05,.32,-3.78],[2.05,Q+.3,-3.78]],l),n.pipe("cold",[[2.05,k+.45,-3.78],[1.38,k+.45,-3.78],[1.38,k+.95,-3.7]],l),n.pipe("cold",[[2.05,Q+.3,-3.78],[4.9,Q+.3,-3.78],[4.9,Q+.75,-3.78]],l),n.pipe("cold",[[2.05,Q+.3,-3.78],[1.68,Q+.3,-3.78],[1.68,Q+.9,-3.72]],l),n.pipe("cold",[[2.88,Q+.3,-3.78],[2.88,Q+.55,-3.78]],l),n.pipe("cold",[[2.05,.32,-3],[3.5,.32,-3],[3.5,.32,-3.85],[3.5,te+1.15,-3.85]],l),a&&(n.pipe("cold",[[-.2,.32,-3],[-.2,.32,-4.12]],{...l,st:s}),n.glow([-.2,.32,-4.16],[.1,.1,.08],ot.cold.c))),t!=null&&(n.pipe("hot",[[-1.94,o,-3.3],[-1.94,.26,-3.3],[-1.94,.26,-3.15],[2.18,.26,-3.15],[2.18,.26,-3.84],[2.18,Q+.24,-3.84]],h),n.pipe("hot",[[2.18,k+.38,-3.84],[1.22,k+.38,-3.84],[1.22,k+.95,-3.7]],h),n.pipe("hot",[[2.18,Q+.24,-3.84],[4.78,Q+.24,-3.84],[4.78,Q+.75,-3.84]],h),n.pipe("hot",[[2.18,Q+.24,-3.84],[1.52,Q+.24,-3.84],[1.52,Q+.9,-3.72]],h),n.pipe("hot",[[2.18,.26,-3.15],[3.66,.26,-3.15],[3.66,.26,-3.9],[3.66,te+1.15,-3.9]],h))}function Dn(n,e=Ft.white){n.cyl([-1.8,-1.45,-3.3],.3,1.5,e,{seg:20}),n.cyl([-1.8,-2.24,-3.3],.34,.06,3817285,{seg:20,edge:!1})}var zi=[[-4.86,k+2.35,.6],[-4.86,Q+2.3,2.2],[-4.86,Q+2.3,-2.2]];function Ao(n,{mode:e="heat",lines:t=1,air:i=2}={}){let s=e==="heat";zi.forEach(([r,a,o],c)=>{n.box([r,a,o],[.24,.3,.95],12172986),n.glow([r+.13,a-.12,o],[.012,.03,.8],3752525);let l=[[-5.5,.85+c*.07,-2.6],[-5.12-c*.05,.85+c*.07,-2.6],[-5.12-c*.05,a,-2.6],[-5.12-c*.05,a,o],[-4.98,a,o]],h=l.map(([d,u,p])=>[d,u-.07,p+.05]);s?(n.pipe("hotgas",l,{r:.032,st:t,speed:.8}),n.pipe("liquid",h.reverse(),{r:.018,st:t,speed:.6})):(n.pipe("liquid",h,{r:.018,st:t,speed:.6}),n.pipe("coldgas",l.slice().reverse(),{r:.032,st:t,speed:.8})),n.emit(s?"supply":"cool",{at:[r+.15,a-.15,o],dir:[1,-.32,0],len:2.6,spread:.3,n:16,st:i,speed:.3,size:1.2,area:[0,0,.7]}),n.emit("ret",{at:[r+1.1,a+.5,o],dir:[-1,-.25,0],len:.95,spread:.1,n:5,st:i,speed:.3,size:.8,area:[0,0,.7]})})}var l_=["Fuel","Efficiency","Moves heat by","Also cools","Typical life"],Xn=(n,e,t,i,s,r=[])=>[["Fuel",n],["Efficiency",e],["Moves heat by",t],["Also cools",i],["Typical life",s],...r],bu=[[-3,k,3.8,"f"],[3.6,k,3.8,"f"],[4.82,k,-1.6,"r"],[-3.9,k,-3.8,"b"],[-3,Q,3.8,"f"],[3,Q,3.8,"f"],[-4.82,Q,.6,"l"],[4.82,Q,1.6,"r"],[-3.9,Q,-3.8,"b"]],wu=([n,e,t,i])=>{let s=i==="f"||i==="b",r=.52,a=e+.3;return i==="f"?{a:[n-r,a,t],b:[n+r,a,t],s:[n-r,.42,3.7],r:[n+r,.3,3.5],along:s}:i==="b"?{a:[n-r,a,t],b:[n+r,a,t],s:[n-r,.42,-3.7],r:[n+r,.3,-3.5],along:s}:i==="l"?{a:[n,a,t-r],b:[n,a,t+r],s:[-4.6,.42,t-r],r:[-4.4,.3,t+r],along:s}:{a:[n,a,t+r],b:[n,a,t-r],s:[4.6,.42,t+r],r:[4.4,.3,t-r],along:s}};function Mu(n,e){n.box([-3.5,-.95,-3.72],[.6,.9,.4],2831164),n.glow([-3.5,-1.05,-3.51],[.3,.08,.012],16747050),n.glow([-3.5,-.72,-3.51],[.2,.08,.012],5204794),n.cyl([-3.35,-.25,-3.7],.09,.14,4165466,{axis:"z"}),n.cyl([-2.85,-1.1,-3.72],.16,.42,9059122),n.pipe("cold",[[-2.85,-.89,-3.72],[-2.85,-.4,-3.72],[-3.2,-.4,-3.72]],{r:.02,st:e,speed:0,legend:!1})}function c_(n,{sup:e,ret:t,emitSt:i}){let s={r:.035,st:e,speed:.6},r={r:.035,st:t,speed:.6};n.pipe("hot",[[-3.35,-.5,-3.7],[-3.35,.42,-3.7],[-4.6,.42,-3.7],[-4.6,.42,3.7],[4.6,.42,3.7],[4.6,.42,-2.2]],s),n.pipe("warm",[[4.4,.3,-2.2],[4.4,.3,3.5],[-4.4,.3,3.5],[-4.4,.3,-3.5],[-3.2,.3,-3.5],[-3.65,.3,-3.7],[-3.65,-.5,-3.7]],r),bu.forEach(a=>{let[o,c,l,h]=a,d=wu(a),u=d.along?[1.25,.55,.1]:[.1,.55,1.25],p=h==="f"?[0,0,-.12]:h==="b"?[0,0,.12]:h==="l"?[.12,0,0]:[-.12,0,0];n.box([o+p[0],c+.45,l+p[2]],u,6961712,{edge:14256746});for(let _=-2;_<=2;_++)n.line(d.along?[[o+_*.2+p[0],c+.2,l+p[2]*1.5],[o+_*.2+p[0],c+.7,l+p[2]*1.5]]:[[o+p[0]*1.5,c+.2,l+_*.2],[o+p[0]*1.5,c+.7,l+_*.2]],14256746);n.pipe("hot",[d.s,[d.s[0],d.a[1],d.s[2]],d.a],{r:.022,st:e,speed:.6}),n.pipe("warm",[d.b,[d.b[0],d.r[1],d.b[2]],d.r],{r:.022,st:t,speed:.6}),n.emit("supply",{at:[o+p[0]*2,c+.75,l+p[2]*2],dir:[0,1,0],len:1.5,spread:.12,n:8,st:i,speed:.22,size:1,area:d.along?[1.1,0,.05]:[.05,0,1.1]})})}function h_(n,e,t,i,s,r=.42){let a=[],o=!1;for(let c=t;c<=i+1e-6;c+=r)a.push(o?[e,s,c]:[n,s,c],o?[n,s,c]:[e,s,c]),o=!o;return a}var oc=["Rooms far from the furnace that never warm up (duct balance or leaks)","A filter that has not been changed in three months"],Eu={id:"heating",name:"Heating",group:"Comfort",pick:"Heating type",compare:l_,icon:"M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.5C9.8 9.5 11 8 12 3zM7 21h10",summary:"How the house makes heat and gets it to every room. Change the heat source and watch the whole system change with it.",variants:[{id:"furnace-he",name:"Gas furnace \xB7 high-efficiency",blurb:"A condensing furnace burns natural gas and takes so much heat out of the exhaust that the exhaust turns to water. What is left is cool enough to leave through plastic pipe in the side wall.",facts:Xn("Natural gas","95\u201398% AFUE","Warm air in ducts","With an added AC coil","15\u201320 years",[["Venting","Plastic pipe through the side wall"]]),steps:[{t:"The thermostat calls for heat",d:"When the hallway drops below the set temperature, the thermostat closes a low-voltage circuit. The furnace runs its safety checks and starts its ignition sequence.",at:_e.stat,dist:9,az:1.1},{t:"Gas burns in a sealed chamber",d:"Combustion air comes in from outdoors through one plastic pipe. Gas from the meter burns inside sealed burners, so the flame never shares air with the house.",at:_e.furnace,dist:7.5,az:.5},{t:"Two heat exchangers take the heat",d:"Hot exhaust passes through a primary and then a secondary heat exchanger. The second cools it enough that its water vapour condenses, which releases extra heat. That water drains to the floor drain.",at:[-3.3,-1.7,-2.1],dist:5.5,az:.5},{t:"Cool exhaust leaves through the wall",d:"The exhaust is now cool enough for plastic pipe. A small fan pushes it out through the side wall, above the snow line and clear of windows.",at:_e.sidevent,dist:8,az:-.5},{t:"The blower sends warm air to every room",d:"The blower pushes house air across the hot exchangers, into the supply trunk and out through floor registers. Registers sit near outside walls and windows, where the house loses the most heat.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Cooler room air is pulled back through the hall grilles, down the return duct and through the filter. A clogged filter starves the furnace of air, which is the most common reason one overheats and shuts off.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Short cycles, or the burner shutting off early (often a dirty filter)","Snow or ice blocking the side-wall pipes","Water around the furnace base (a blocked condensate drain)","A carbon monoxide alarm: leave the house, then call"],build(n){Jt(n,{type:"gas"}),ki(n,0),cn(n,1),n.pipe("fresh",[[-5.3,.42,-1.45],[-3.3,.42,-1.45],[-3.3,-.9,-1.45],[-3.3,-.9,-2.02]],{r:.06,st:1,speed:.7}),n.emit("fresh",{at:[-6.2,.42,-1.45],dir:[1,0,0],len:.9,spread:.12,n:6,st:1,speed:.5}),ws(n,2),n.pipe("pvc",[[-3.7,-.9,-2.02],[-3.7,-.9,-1.6],[-3.7,.42,-1.6],[-5.3,.42,-1.6]],{r:.06,st:3,speed:.7}),n.emit("pvc",{at:[-5.3,.42,-1.6],dir:[-1,.5,0],len:1.3,spread:.2,n:12,st:3,speed:.4,size:1.3}),ln(n,{sup:4,ret:5}),n.label("Thermostat",_e.stat,0),n.label("Sealed burner",[-3.5,-1.2,-2.02],1),n.label("Gas meter",_e.gasmeter,1),n.label("Combustion air in",[-5.3,.42,-1.45],1),n.label("Condensate to the floor drain",[-2.9,te,-1.8],2),n.label("Exhaust out",[-5.3,.42,-1.6],3),n.label("Supply trunk",[1.5,ct,-2.4],4),n.label("Floor register",[-2.9,k,3.55],4),n.label("Return grille",_e.upperhall,5),n.label("Filter",_e.filter,5),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Supply air",[3.3,k+.6,3.55],0,{key:!0}),n.label("Return air",_e.mainhall,0,{key:!0})}},{id:"furnace-mid",name:"Gas furnace \xB7 mid-efficiency",blurb:"The older standard: one heat exchanger, hot exhaust, and a metal chimney through the roof. About a fifth of the heat in the gas leaves with the exhaust. New furnaces sold in Canada must now be condensing models.",facts:Xn("Natural gas","About 80% AFUE","Warm air in ducts","With an added AC coil","15\u201325 years",[["Venting","Metal chimney through the roof"]]),steps:[{t:"The thermostat calls for heat",d:"The thermostat closes a low-voltage circuit and the furnace begins its ignition sequence.",at:_e.stat,dist:9,az:1.1},{t:"The burner uses air from the basement",d:"Unlike a sealed furnace, this one burns air taken from the room around it. A combustion-air duct from outdoors keeps the basement from being starved of air.",at:_e.furnace,dist:7.5,az:.5},{t:"One heat exchanger, hot exhaust",d:"The flame heats a single metal heat exchanger. The exhaust leaves at well over 150 \xB0C, hot enough to rise on its own, and that heat is lost.",at:[-3.2,-.6,-1.6],dist:6,az:.5},{t:"Exhaust rises up the chimney",d:"The flue runs up through the house to the roof, usually sharing the chimney with a gas water heater. It only works while the chimney stays warm and nothing pulls air back down it.",at:[-2.4,5.2,-.2],dist:20,az:.5,el:.3},{t:"The blower sends warm air to every room",d:"House air is pushed across the hot exchanger, into the supply trunk and out through the floor registers.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Room air is pulled back through the hall grilles and the filter to be heated again.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Soot or melted plastic near the flue (exhaust spilling back into the house)","Rust flakes on the burners or a yellow, lazy flame","Bath fans, a dryer and a range hood running together can pull exhaust back down the chimney","A carbon monoxide alarm: leave the house, then call"],build(n){Jt(n,{type:"gas"}),ki(n,0),cn(n,1),n.pipe("fresh",[[-5.3,.42,-1.5],[-4.6,.42,-1.5],[-4.6,-2,-1.5]],{r:.07,st:1,speed:.6}),n.emit("fresh",{at:[-4.5,-1.9,-1.5],dir:[1,.25,-.5],len:1,spread:.15,n:10,st:1,speed:.35});let e=be(.2)+.9;n.pipe("flue",[[-3.5,-.95,-2.02],[-3.5,-.95,-1.75],[-3.5,-.1,-1.75],[-2.4,-.1,-.2]],{r:.08,st:2,speed:.8}),n.pipe("flue",[[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.09,st:3,speed:.8,to:"pvc"}),n.cyl([-2.4,e+.08,-.2],.16,.1,Ft.steel),n.emit("flue",{at:[-2.4,e+.15,-.2],dir:[.3,1,0],len:1.8,spread:.3,n:16,st:3,speed:.35,size:1.4}),ln(n,{sup:4,ret:5}),n.label("Thermostat",_e.stat,0),n.label("Open burner",[-3.5,-1.2,-2.02],1),n.label("Combustion air from outdoors",[-4.6,-2,-1.5],1),n.label("Hot flue pipe",[-3.5,-.1,-1.75],2),n.label("Chimney cap",[-2.4,e,-.2],3),n.label("Supply trunk",[1.5,ct,-2.4],4),n.label("Return grille",_e.upperhall,5),n.label("Filter",_e.filter,5),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Chimney",[-2.4,e,-.2],0,{key:!0})}},{id:"furnace-elec",name:"Electric furnace",blurb:"Electric elements heat the air directly. There is no flame, no gas and no vent. Every unit of heat is bought as electricity, so running cost depends entirely on the rate you pay.",facts:Xn("Electricity","100% (1 unit of heat per unit of power)","Warm air in ducts","With an added AC coil","20\u201330 years",[["Venting","None"]]),steps:[{t:"The thermostat calls for heat",d:"The thermostat signals the furnace control board.",at:_e.stat,dist:9,az:1.1},{t:"The panel feeds a large circuit",d:"An electric furnace draws far more current than any other appliance in the house, often on its own 60 to 100 amp, 240 volt circuit. The panel and the service have to be big enough for it.",at:[1.5,0,.5],dist:17,az:.9},{t:"Elements switch on in stages",d:"Banks of resistance elements, like oversized toaster wires, come on one after another so the load does not hit the panel all at once.",at:_e.furnace,dist:6.5,az:.5},{t:"The blower sends warm air to every room",d:"Air blown across the hot elements goes out through the same trunk and registers a gas furnace would use.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Room air returns through the hall grilles and the filter.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Breakers that trip when the heat comes on","A panel with no spare capacity for anything else","A burning-dust smell that lasts beyond the first run of the season",...oc],build(n){Jt(n,{type:"elec"}),ki(n,0),Sn(n),n.wire("wire",[ti,[4.6,.42,2.5],[4.6,.42,-1.9],[-3.5,.42,-1.9],[-3.5,-.85,-1.9],[-3.5,-.85,-2.02]],{st:1,r:.03}),n.emit("supply",{at:[-3.5,-1.15,-1.95],dir:[0,0,1],len:.5,spread:.2,n:8,st:2,speed:.3}),ln(n,{sup:3,ret:4}),n.label("Thermostat",_e.stat,0),n.label("Main panel",_e.panel,1),n.label("240 V feed",[.5,.42,-1.9],1),n.label("Heating elements",[-3.5,-1.1,-2.02],2),n.label("Supply trunk",[1.5,ct,-2.4],3),n.label("Return grille",_e.upperhall,4),n.label("Filter",_e.filter,4),n.label("Electric furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Panel",_e.panel,0,{key:!0})}},{id:"heat-pump",name:"Air-source heat pump",blurb:"A heat pump moves heat instead of making it. Refrigerant picks up heat from the outdoor air, even when that air is cold, and a compressor delivers it indoors. Each unit of electricity moves two to four units of heat.",facts:Xn("Electricity","200\u2013400% (COP 2\u20134)","Warm air in ducts","Yes, it runs in reverse","About 15 years",[["Cold weather","Cold-climate models heat to about \u221225 \xB0C, with backup"]]),steps:[{t:"The outdoor coil absorbs heat",d:"Liquid refrigerant enters the outdoor coil colder than the outdoor air. The fan pulls air across the coil, and the refrigerant boils into a gas as it soaks up heat. This works below freezing because the refrigerant is colder still.",at:_e.outdoor,dist:8,az:-.7},{t:"The compressor raises the temperature",d:"The compressor squeezes that gas. Squeezing a gas heats it, to well above room temperature. Nearly all the electricity the system uses goes into this step.",at:_e.outdoor,dist:6.5,az:-.3},{t:"The indoor coil hands the heat over",d:"Hot gas travels through the larger insulated line to the coil above the air handler. House air blowing across the coil takes the heat, and the refrigerant condenses back into a liquid.",at:[-3.9,-.3,-2.4],dist:7,az:.4},{t:"The liquid goes back out and expands",d:"The liquid returns through the smaller line. An expansion valve drops its pressure, which makes it very cold, and the loop starts again.",at:[-4.8,.2,-2.5],dist:7,az:-.2},{t:"Ducts carry gentler, steadier heat",d:"Air leaves the registers at about 35 to 45 \xB0C, cooler than furnace air, so the system runs longer and more evenly. Return air comes back through the filter as usual.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Defrost and backup heat",d:"In damp cold, frost builds on the outdoor coil. The unit briefly reverses to melt it. Electric backup elements in the air handler cover defrost and the coldest hours.",at:[-4.2,-.2,-2.4],dist:9,az:-.1}],watch:["An outdoor unit buried in snow, or ice that never clears","Backup heat running most of the time (high bills)","Weak or lukewarm airflow from the registers","Blocked coil fins or a clogged filter"],build(n){Jt(n,{type:"ah",coil:!0}),ki(n,4),Ti(n,{st:0,lines:2,liquid:3,mode:"heat"}),n.glow([-5.95,.35,-2.11],[.3,.3,.012],3877453),n.cyl([-5.95,.35,-2.1],.13,.03,ot.hotgas.c,{axis:"z",glow:!0}),ln(n,{sup:4,ret:4}),n.emit("supply",{at:[-3.5,-1.1,-1.95],dir:[0,0,1],len:.5,spread:.2,n:6,st:5,speed:.3}),n.emit("melt",{at:[-5.95,.2,-2.6],dir:[0,-1,0],len:.25,spread:.3,n:8,st:5,speed:.5,size:.7}),n.label("Outdoor coil and fan",[-5.95,1.1,-2.6],0),n.label("Outdoor air in",[-7.1,.55,-2.6],0),n.label("Compressor",[-5.95,.35,-2.1],1),n.label("Hot gas line",[-4.4,.45,-2.5],2),n.label("Indoor coil",[-3.5,-.47,-2.02],2),n.label("Liquid line and expansion valve",[-5.2,.39,-2.4],3),n.label("Supply trunk",[1.5,ct,-2.4],4),n.label("Return grille",_e.upperhall,4),n.label("Backup elements",[-3.5,-1.1,-2.02],5),n.label("Defrost meltwater",[-5.95,.05,-2.6],5),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Air handler and coil",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"dual-fuel",name:"Hybrid \xB7 heat pump + gas furnace",blurb:"Two heat sources share one set of ducts. The heat pump does the heating for most of the winter, and the gas furnace takes over below a set outdoor temperature. The installer picks that switch-over point from your energy rates and the equipment.",facts:Xn("Electricity and natural gas","COP 2\u20134 on the heat pump, 95%+ on gas","Warm air in ducts","Yes","About 15 years",[["Cold weather","Gas takes over in deep cold"]]),steps:[{t:"Mild cold: the heat pump runs",d:"Above the switch-over temperature the outdoor unit collects heat from the air and sends it indoors as hot refrigerant gas.",at:_e.outdoor,dist:8,az:-.7},{t:"A coil sits on top of the furnace",d:"The refrigerant gives up its heat in a coil mounted on the furnace outlet. The furnace blower moves the air; its burner stays off.",at:[-3.9,-.3,-2.4],dist:7,az:.4},{t:"Deep cold: the furnace takes over",d:"Below the switch-over temperature the control shuts the heat pump off and fires the gas furnace. The two do not run together, because hot furnace air blowing over the coil would overload the heat pump.",at:_e.furnace,dist:7.5,az:.5},{t:"Furnace exhaust leaves through the wall",d:"While it runs on gas, the furnace vents through plastic pipe in the side wall, the same as any condensing furnace.",at:_e.sidevent,dist:8,az:-.5},{t:"One set of ducts either way",d:"Whichever source is running, the heat reaches the rooms through the same trunk, registers and return.",at:[0,1.6,0],dist:22,az:.62,el:.36}],watch:["A switch-over temperature set by guesswork rather than rates","The furnace running in mild weather (a failed outdoor sensor or a heat pump fault)","Snow around the outdoor unit or the side-wall pipes",...oc.slice(1)],build(n){Jt(n,{type:"gas",coil:!0}),ki(n,2),Ti(n,{st:0,lines:1,mode:"heat"}),cn(n,2),ws(n,2),n.pipe("fresh",[[-5.3,.42,-1.45],[-3.3,.42,-1.45],[-3.3,-.9,-1.45],[-3.3,-.9,-2.02]],{r:.06,st:2,speed:.7}),n.pipe("pvc",[[-3.7,-.9,-2.02],[-3.7,-.9,-1.6],[-3.7,.42,-1.6],[-5.3,.42,-1.6]],{r:.06,st:3,speed:.7}),n.emit("pvc",{at:[-5.3,.42,-1.6],dir:[-1,.5,0],len:1.3,spread:.2,n:12,st:3,speed:.4,size:1.3}),n.glow([-6.6,1.3,-2.6],[.05,.16,.1],ot.ctrl.c),ln(n,{sup:4,ret:4}),n.label("Outdoor unit",[-5.95,1.1,-2.6],0),n.label("Refrigerant lines",[-4.4,.45,-2.5],1),n.label("Coil on the furnace",[-3.5,-.47,-2.02],1),n.label("Gas burner",[-3.5,-1.2,-2.02],2),n.label("Outdoor temperature sensor",[-6.6,1.3,-2.6],2),n.label("Exhaust out",[-5.3,.42,-1.6],3),n.label("Supply trunk",[1.5,ct,-2.4],4),n.label("Heat pump",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Gas furnace",[-3.5,-.7,-2.4],0,{key:!0})}},{id:"boiler",name:"Boiler + radiators",blurb:"A boiler heats water instead of air. A pump sends it through radiators, each one gives up its heat to the room, and the water comes back cooler to be heated again. There are no ducts, so cooling and fresh air need their own systems.",facts:Xn("Natural gas (or electricity)","85\u201395% AFUE","Hot water in pipes","No","20\u201330 years"),steps:[{t:"The boiler heats water",d:"A burner heats water inside a sealed heat exchanger, usually to between 60 and 80 \xB0C. Despite the name, it never boils.",at:[-3.4,-.9,-3.4],dist:6.5,az:.4},{t:"A pump circulates it",d:"A circulator pump pushes the hot water into the supply main that runs around the basement ceiling, with a branch rising to each radiator.",at:[-1,.6,1],dist:20,az:.62,el:.4},{t:"Radiators warm the room",d:"Each radiator gives off heat two ways: it radiates to people and objects, and it warms the air beside it, which rises past the window above. That is why radiators sit under windows.",at:[-3,k+.6,3.8],dist:8,az:.3},{t:"Cooler water returns",d:"Water leaves each radiator 10 to 20 degrees cooler and flows back along the return main to the boiler.",at:[1,.3,2],dist:18,az:.9,el:.45},{t:"The expansion tank absorbs pressure",d:"Water expands as it heats. A small tank with an air cushion takes up the extra volume, and a relief valve opens if the pressure ever climbs too high.",at:[-2.9,-1,-3.6],dist:5.5,az:.3}],watch:["Banging or gurgling pipes (air trapped in the system)","A radiator that is hot at the bottom and cold at the top (needs bleeding)","System pressure that keeps dropping","A relief valve that drips"],build(n){Mu(n,4),cn(n,0),n.pipe("pvc",[[-3.5,-.5,-3.75],[-3.5,.42,-3.75],[-3.5,.42,-4.3]],{r:.05,st:0,speed:.6}),n.emit("pvc",{at:[-3.5,.42,-4.3],dir:[0,.5,-1],len:1.1,spread:.2,n:10,st:0,speed:.4,size:1.2}),c_(n,{sup:1,ret:3,emitSt:2}),n.label("Boiler",[-3.5,-.5,-3.72],0),n.label("Circulator pump",[-3.35,-.25,-3.7],1),n.label("Supply main",[-4.6,.42,0],1),n.label("Radiator",[-3,k+.75,3.7],2),n.label("Warm air rises past the window",[-3,k+1.8,3.6],2),n.label("Return main",[0,.3,3.5],3),n.label("Expansion tank",[-2.85,-.9,-3.72],4),n.label("Boiler",[-3.5,-.5,-3.72],0,{key:!0}),n.label("Radiators",[3,Q+.75,3.7],0,{key:!0})}},{id:"radiant",name:"In-floor radiant",blurb:"Warm water runs through loops of tubing in the floor, and the whole floor becomes one large, gentle radiator. Because the surface is so big, the water only needs to be warm, not hot.",facts:Xn("Gas boiler, electric boiler or heat pump","85\u201395% AFUE with a gas boiler","Warm water in floor tubing","No","Tubing 50+ years, boiler 15\u201325"),steps:[{t:"The boiler makes warm water",d:"A boiler, or a heat pump, heats the water. A mixing valve blends it down to about 30 to 45 \xB0C, much cooler than radiators need.",at:[-3.4,-.9,-3.4],dist:6.5,az:.4},{t:"The manifold splits it into zones",d:"At the manifold the flow divides into separate loops, one per area of the house. Each loop has its own valve, and usually its own thermostat.",at:[-2.4,-.8,-3.6],dist:5.5,az:.3},{t:"Tubing snakes through the floor",d:"Each loop is one continuous length of plastic tubing with no joints in the floor. It winds back and forth at even spacing so the whole surface warms evenly.",at:[0,k,0],dist:20,az:.62,el:.75},{t:"The floor radiates heat",d:"A warm floor heats people and furniture directly rather than heating the air first. Rooms feel comfortable at a lower air temperature, with no drafts and no noise.",at:[0,k+1,1],dist:18,az:.4,el:.3},{t:"Slow, steady control",d:"A floor takes hours to warm up and hours to cool down. Radiant heat works best set to one temperature and left alone, not turned down at night.",at:[0,0,0],dist:24,az:.62,el:.4}],watch:["One zone that stays cold (a stuck valve or air in the loop)","Pressure that keeps dropping (a leak)","Thick carpet or rugs, which insulate the floor from the room","No ducts: the house still needs ventilation"],build(n){Mu(n,0),cn(n,0),n.pipe("pvc",[[-3.5,-.5,-3.75],[-3.5,.42,-3.75],[-3.5,.42,-4.3]],{r:.05,st:0,speed:.6}),n.box([-2.3,-.75,-3.85],[.9,.34,.12],3752525),[-2.6,-2.4,-2.2,-2].forEach(i=>{n.glow([i,-.66,-3.78],[.06,.06,.02],ot.hot.c),n.glow([i,-.84,-3.78],[.06,.06,.02],ot.warm.c)}),n.pipe("hot",[[-3.35,-.5,-3.7],[-3.35,-.3,-3.7],[-2.75,-.3,-3.8],[-2.75,-.66,-3.8]],{r:.03,st:1,speed:.6}),n.pipe("warm",[[-1.85,-.84,-3.8],[-1.85,-.2,-3.8],[-3.65,-.2,-3.7],[-3.65,-.5,-3.7]],{r:.03,st:1,speed:.6});let e=k-.05;[[-4.6,-.9,.3,3.6,e,-2.6],[.8,4.6,.3,3.6,e,-2.4],[-4.6,4.6,-3.5,-.6,e,-2.2],[-.6,4.6,-3.4,3.4,te+.05,-2]].forEach(([i,s,r,a,o,c])=>{let l=h_(i,s,r,a,o),h=l[0],d=l[l.length-1];n.pipe("hot",[[c,-.66,-3.78],[c,o,-3.78],[h[0],o,-3.78],...l,[d[0],o,-3.7],[c+.07,o,-3.7],[c+.07,-.84,-3.78]],{r:.026,st:2,speed:.55,to:"warm"}),n.emit("supply",{at:[(i+s)/2,o+.08,(r+a)/2],dir:[0,1,0],len:1,spread:.05,n:26,st:3,speed:.16,size:.9,area:[s-i,0,a-r]})}),[[-.62,k+1.45,1.6],[4.9,k+1.45,.4],[.3,te+1.45,-1]].forEach(i=>n.glow(i,[.04,.18,.22],ot.ctrl.c)),n.label("Boiler and mixing valve",[-3.5,-.5,-3.72],0),n.label("Manifold",[-2.3,-.55,-3.85],1),n.label("One loop per zone",[-2.7,k,2],2),n.label("Basement slab loop",[2,te,0],2),n.label("Heat radiates from the floor",[2.6,k+.9,2],3),n.label("Zone thermostat",[-.62,k+1.45,1.6],4),n.label("Manifold",[-2.3,-.55,-3.85],0,{key:!0}),n.label("Tubing in the floor",[2.6,k,2],0,{key:!0})}},{id:"baseboard",name:"Electric baseboard",blurb:"A heating element in each room, each with its own thermostat. Baseboards are the simplest system to install and have almost nothing to service. Like any resistance heat, every unit of warmth is bought as electricity.",facts:Xn("Electricity","100% (1 unit of heat per unit of power)","Convection, room by room","No","20+ years"),steps:[{t:"The panel feeds each room",d:"Baseboards run on 240 volt circuits from the main panel. A whole house of them is a large electrical load, so the panel and service must be sized for it.",at:[1.5,.3,1],dist:19,az:.9,el:.4},{t:"Each room has its own thermostat",d:"A wall thermostat switches that room's heater. Empty rooms can be kept cooler, which is where baseboards save money.",at:[-4.4,k+1.3,2.9],dist:8,az:.4},{t:"The element heats the air beside it",d:"Current through the element heats metal fins. Air touching the fins warms, rises, and is replaced by cooler air drawn in along the floor. There is no fan.",at:[-3,k+.5,3.7],dist:6.5,az:.3},{t:"Heat stays in the room it is made in",d:"Nothing carries air between rooms, so a closed door keeps its heat. It also means there is no filter and no fresh-air supply: ventilation has to come from somewhere else.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Furniture or curtains against a heater (blocks airflow, and a fire risk)","A burning-dust smell that does not clear","Breakers near their limit when every room is on","Old dial thermostats that swing the temperature widely"],build(n){Sn(n),bu.forEach((e,t)=>{let[i,s,r,a]=e,o=wu(e),c=o.along?[1.3,.2,.08]:[.08,.2,1.3],l=a==="f"?[0,0,-.1]:a==="b"?[0,0,.1]:a==="l"?[.1,0,0]:[-.1,0,0],h=i+l[0],d=r+l[2];n.box([h,s+.14,d],c,3817285,{edge:16754027}),n.glow([h,s+.14,d],o.along?[1.2,.04,.09]:[.09,.04,1.2],16738858),n.wire("wire",ur(o.a[0],o.a[2],s+.14),{st:0,r:.016});let u=o.along?[i+.95,s+1.4,r]:[i,s+1.4,r+.95];n.glow(u,o.along?[.2,.2,.04]:[.04,.2,.2],ot.ctrl.c),n.wire("ctrl",[u,[u[0],s+.14,u[2]]],{st:1}),n.emit("supply",{at:[h+l[0],s+.3,d+l[2]],dir:[0,1,0],len:1.5,spread:.1,n:8,st:2,speed:.22,area:o.along?[1.1,0,.05]:[.05,0,1.1]}),n.emit("ret",{at:[h+l[0]*9,s+.06,d+l[2]*9],dir:[-l[0],0,-l[2]],len:.8,spread:.04,n:4,st:2,speed:.25,size:.8,area:o.along?[1,0,0]:[0,0,1],legend:!1}),t===0&&(n.label("Baseboard heater",[h,s+.3,d],2),n.label("Room thermostat",u,1))}),n.label("Main panel",_e.panel,0),n.label("240 V circuits",[4.6,.42,0],0),n.label("Warm air rises, cool air is drawn in",[-3,k+1.3,3.5],2),n.label("No air moves between rooms",[-.6,Q+1.2,.6],3),n.label("Panel",_e.panel,0,{key:!0}),n.label("A heater and thermostat in each room",[-3,Q+.4,3.7],0,{key:!0})}},{id:"geothermal",name:"Ground-source heat pump",blurb:"The same heat-pump cycle, trading heat with the ground instead of the air. A few metres down, the ground holds close to the same temperature all year, so the system works from a steady source in any weather.",facts:Xn("Electricity","300\u2013500% (COP 3\u20135)","Warm air in ducts (or warm water)","Yes","Indoor unit 20\u201325 years, ground loop 50+"),steps:[{t:"A loop of pipe runs through the ground",d:"Sealed plastic pipe is buried in boreholes or trenches and filled with a water and antifreeze mix. A small pump circulates it. Real boreholes go 60 metres or more; they are shortened here.",at:[-1.5,-4.5,-6.6],dist:20,az:-2.6,el:.2},{t:"The fluid comes back warmer",d:"The fluid goes out colder than the ground and returns a few degrees warmer, having picked up heat from the soil and rock around the pipe.",at:[-1.5,-5.5,-6.7],dist:15,az:-2.3,el:.15},{t:"The heat pump concentrates that heat",d:"Indoors, refrigerant absorbs the heat from the loop fluid, and the compressor raises it to a useful temperature, the same way an air-source heat pump does.",at:_e.furnace,dist:7,az:.5},{t:"Ducts deliver it",d:"A blower moves house air across the hot coil and out through the ducts. Some systems heat water for radiant floors instead.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"No outdoor unit, no defrost",d:"Everything mechanical is indoors and the source never drops to \u221230 \xB0C, so output stays steady in deep cold. In summer the cycle reverses and puts house heat into the ground.",at:[-2,-1,-5],dist:24,az:-2.2,el:.3}],watch:["Loop pressure or flow faults on the control panel","A loop too small for the house runs colder and less efficiently each winter","High drilling cost up front, which is the main trade-off",...oc.slice(1)],build(n){Jt(n,{type:"geo"}),ki(n,3);let e={r:.045,st:0,speed:.5},t=-1.9,i=-1.72,s=-6.4,r=[-4.4,-1.5,1.4],a=-8.6;n.pipe("loopout",[[-3.81,t,-2.6],[-4.4,t,-2.6],[-4.4,t,s],[r[2],t,s]],e),r.forEach(o=>{n.pipe("loopout",[[o,t,s],[o,a,s],[o,a,s-.4],[o,i,s-.4]],{r:.04,st:1,speed:.5,to:"loopin"}),n.emit("loopin",{at:[o-1.1,-5,s-.2],dir:[1,0,0],len:.9,spread:.1,n:14,st:1,speed:.25,size:.9,area:[0,6,.3],legend:!1}),n.emit("loopin",{at:[o+1.1,-5,s-.2],dir:[-1,0,0],len:.9,spread:.1,n:14,st:1,speed:.25,size:.9,area:[0,6,.3],legend:!1}),n.line([[o-.25,0,s-.2],[o+.25,0,s-.2]],6283424),n.line([[o,0,s-.45],[o,0,s+.05]],6283424)}),n.pipe("loopin",[[r[2],i,s-.4],[-4.1,i,s-.4],[-4.1,i,-2.75],[-3.81,i,-2.75]],{r:.045,st:1,speed:.5}),n.cyl([-4.25,-1.8,-3.2],.1,.16,4165466,{axis:"z"}),ln(n,{sup:3,ret:3}),n.label("Boreholes",[-1.5,-3,s],0),n.label("Out: colder than the ground",[-4.4,t,-5],0),n.label("Heat from the ground",[1.4,-5.5,s-.2],1),n.label("Back: a few degrees warmer",[-1.5,i,s-.4],1),n.label("Heat pump unit",[-3.5,-.9,-2.02],2),n.label("Loop pump",[-4.25,-1.8,-3.2],2),n.label("Supply trunk",[1.5,ct,-2.4],3),n.label("Ground loop",[-1.5,-4,s],0,{key:!0}),n.label("Heat pump",[-3.5,-.7,-2.4],0,{key:!0})}},{id:"mini-split",name:"Ductless mini-split",blurb:"A heat pump without ducts. One outdoor unit feeds wall-mounted indoor heads through small refrigerant lines, and each head heats or cools its own zone. It suits houses that have no ductwork, and additions the main system cannot reach.",facts:Xn("Electricity","200\u2013400% (COP 2\u20134)","A fan in each indoor head","Yes","About 15 years"),steps:[{t:"The outdoor unit collects heat",d:"As in any air-source heat pump, the outdoor coil absorbs heat from the air and the compressor raises its temperature.",at:_e.outdoor,dist:8,az:-.7},{t:"Small lines run to each head",d:"A pair of insulated copper lines, a power cable and a drain hose reach each indoor head through a hole about 7 cm wide. No ducts are needed.",at:[-5.1,3.6,-.6],dist:15,az:-1,el:.2},{t:"Each head heats its own zone",d:"Inside each head, a quiet fan blows room air across the coil. Every head has its own remote and setpoint, so unused rooms can be turned down.",at:[-3.6,k+1.9,.6],dist:9,az:.5},{t:"Rooms without a head lag behind",d:"Heat only reaches other rooms by drifting through open doors. Bedrooms with closed doors, and the basement, often need their own head or a small backup heater.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Dirty filters in the heads (they need rinsing every few weeks in season)","Water dripping indoors (a blocked drain hose)","Rooms with closed doors that stay cold","An outdoor unit mounted where snow drifts over it"],build(n){Ti(n,{st:0,lines:null,mode:"heat"});let e=zi;Ao(n,{mode:"heat",lines:1,air:2}),n.label("Outdoor unit",[-5.95,1.1,-2.6],0),n.label("Refrigerant lines on the outside wall",[-5.12,3.4,-2.6],1),n.label("Indoor head",e[0],2),n.label("Warm air",[-3.2,k+1.7,.6],2),n.label("No head here: heat arrives only through open doors",[3,Q+.8,2],3),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Indoor heads",e[1],0,{key:!0})}}]};var Tu={at:[0,1.6,0],dist:22,az:.62,el:.36},Cu={id:"cooling",name:"Cooling",group:"Comfort",pick:"Cooling type",icon:"M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2",summary:"Cooling does not add cold. It picks heat up indoors and carries it outside, using the same refrigerant loop as a heat pump.",variants:[{id:"central-ac",name:"Central air conditioner",blurb:"A central air conditioner adds a cold coil on top of the furnace and a condensing unit outdoors. It uses the furnace's blower and ducts to move the air.",facts:[["Uses","Electricity"],["Efficiency","Rated in SEER2; a higher number uses less power"],["Shares","The furnace blower, filter and ducts"],["Also heats","No"],["Typical life","About 15 years"]],steps:[{t:"Warm house air is pulled back",d:"The furnace blower draws warm room air through the return grilles and the filter, the same path it takes in winter.",at:[-1.6,.6,-.6],dist:11,az:.2},{t:"The cold coil absorbs heat and moisture",d:"Cold liquid refrigerant boils inside the coil above the furnace, soaking up heat from the air passing over it. Water vapour in that air condenses on the coil and drains away, which is why air conditioning also dries the house.",at:[-3.6,-.5,-2.3],dist:6,az:.4},{t:"The outdoor unit gets rid of the heat",d:"The refrigerant, now a gas carrying the house's heat, runs outside. The compressor squeezes it hot, and the outdoor coil and fan release that heat to the outdoor air.",at:_e.outdoor,dist:8,az:-.7},{t:"Cool, drier air goes to the rooms",d:"The blower sends the cooled air through the same supply ducts. A ten-degree drop between return and supply air is typical.",...Tu},{t:"Why upstairs stays warmer",d:"Cold air is heavy and settles downstairs, while the sun heats the roof above. Ducts sized for heating often carry too little air upstairs for cooling. Partly closing basement registers in summer sends more of it up.",at:[0,Q+1,0],dist:16,az:.62,el:.3}],watch:["Ice on the indoor coil or the copper lines (low airflow or low refrigerant)","Water at the base of the furnace (a blocked condensate drain)","An outdoor coil clogged with cottonwood fluff, leaves or grass","Warm air from the registers while the outdoor unit runs"],build(n){Jt(n,{type:"gas",coil:!0}),Ti(n,{st:2,lines:2,liquid:1,mode:"cool"}),ws(n,1),n.glow([-3.5,-.47,-2.01],[.5,.3,.012],2977679),ln(n,{kind:"cool",sup:3,ret:0}),n.label("Return grille",_e.mainhall,0),n.label("Filter",_e.filter,0),n.label("Cold coil",[-3.5,-.47,-2.02],1),n.label("Liquid refrigerant in",[-4.4,.39,-2.4],1),n.label("Condensate drain",[-2.9,te,-1.8],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Compressor and outdoor coil",[-5.95,.6,-2.1],2),n.label("Cooled supply air",[1.5,ct,-2.4],3),n.label("Warmest rooms",[3,Q+.9,2.5],4),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Coil on the furnace",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"hp-cool",name:"Heat pump \xB7 cooling mode",blurb:"A heat pump cools exactly the way an air conditioner does. The only difference is a reversing valve, which lets the same equipment run the loop the other way in winter.",facts:[["Uses","Electricity"],["Efficiency","Rated in SEER2 for cooling"],["Shares","Its own air handler and the ducts"],["Also heats","Yes"],["Typical life","About 15 years"]],steps:[{t:"A valve swaps the two coils",d:"In summer the reversing valve sends the refrigerant the opposite way round the loop. The indoor coil becomes the cold one and the outdoor coil becomes the hot one.",at:_e.outdoor,dist:7,az:-.4},{t:"The indoor coil absorbs heat",d:"Refrigerant boils in the indoor coil and takes heat and moisture out of the house air.",at:[-3.6,-.5,-2.3],dist:6,az:.4},{t:"The outdoor unit rejects it",d:"The compressor raises the refrigerant's temperature above the outdoor air, and the outdoor coil gives the heat away.",at:_e.outdoor,dist:8,az:-.7},{t:"Cool air through the ducts",d:"The air handler delivers cooled air to every room, and return air comes back through the filter.",...Tu}],watch:["A unit stuck in one mode (a failed reversing valve)","Ice on the lines in summer","Water at the air handler (a blocked condensate drain)","Grass and fluff on the outdoor coil"],build(n){Jt(n,{type:"ah",coil:!0}),Ti(n,{st:2,lines:2,liquid:1,mode:"cool"}),ws(n,1),n.box([-5.95,.82,-2.11],[.22,.12,.02],8018575,{glow:!0}),ln(n,{kind:"cool",sup:3,ret:3}),n.label("Reversing valve",[-5.95,.82,-2.1],0),n.label("Cold coil",[-3.5,-.47,-2.02],1),n.label("Condensate drain",[-2.9,te,-1.8],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Cooled supply air",[1.5,ct,-2.4],3),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Air handler and coil",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"ductless-cool",name:"Ductless mini-split",blurb:"Each wall-mounted head cools the room it is in. There are no ducts to lose cooling along the way, and rooms that are not in use can be left off.",facts:[["Uses","Electricity"],["Efficiency","Among the highest SEER2 ratings"],["Shares","Nothing: no ducts needed"],["Also heats","Yes"],["Typical life","About 15 years"]],steps:[{t:"The head pulls in warm room air",d:"A fan in each head draws room air in at the top and across a cold coil.",at:[-3.6,k+1.9,.6],dist:9,az:.5},{t:"Heat and water leave through the wall",d:"Refrigerant carries the heat out through small copper lines. Water that condenses on the coil runs outside through a drain hose.",at:[-5.1,3.4,-.8],dist:15,az:-1,el:.2},{t:"The outdoor unit rejects the heat",d:"One outdoor unit serves every head, and its compressor slows down or speeds up to match however many are running.",at:_e.outdoor,dist:8,az:-.7},{t:"Each room sets its own temperature",d:"Every head has its own remote. Cooling only reaches rooms with a head, or rooms open to one.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Water dripping down the inside wall (a blocked or badly sloped drain hose)","Musty smell from a head (the coil and filters need cleaning)","Rooms without a head staying hot"],build(n){Ti(n,{st:2,lines:null,mode:"cool"}),Ao(n,{mode:"cool",lines:1,air:0}),zi.forEach(([e,t,i])=>{n.pipe("melt",[[-4.98,t-.16,i+.3],[-5.2,t-.3,i+.3],[-5.2,.15,i+.3]],{r:.012,st:1,speed:.4})}),n.label("Indoor head",zi[0],0),n.label("Cooled air",[-3.2,k+1.7,.6],0),n.label("Refrigerant lines",[-5.12,3.4,-2.6],1),n.label("Condensate hose",[-5.2,1.6,.9],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Indoor heads",zi[1],0,{key:!0})}}]};function Au(n){n.box([-.9,-.35,-2.9],[.9,.55,.5],3095108),n.glow([-.9,-.35,-2.64],[.42,.42,.012],2379866),n.line([[-1.11,-.56,-2.63],[-.69,-.14,-2.63]],8255936),n.line([[-1.11,-.14,-2.63],[-.69,-.56,-2.63]],13214330),n.pipe("stale",[[3,ce-.1,-2.6],[1,ce-.1,-2.6],[1,-.2,-2.6],[-.45,-.2,-2.75]],{r:.07,st:0,speed:.7}),n.pipe("stale",[[1,Q-.12,-1.3],[1,Q-.12,-2.6]],{r:.06,st:0,speed:.7}),n.glow([3,ce-.04,-2.6],[.3,.02,.3],ot.stale.c),n.glow([1,Q-.04,-1.3],[.3,.02,.3],ot.stale.c),n.emit("stale",{at:[3,ce-1.2,-2.6],dir:[0,1,0],len:1.1,spread:.3,n:12,st:0,speed:.35}),n.emit("stale",{at:[1,Q-1.2,-1.3],dir:[0,1,0],len:1.1,spread:.3,n:10,st:0,speed:.35}),n.pipe("fresh",[[.3,.42,-4.3],[.3,.42,-3.1],[.3,-.2,-3.1],[-.45,-.2,-3.1]],{r:.07,st:1,speed:.7}),n.box([.3,.42,-4.2],[.3,.26,.14],5858158),n.emit("fresh",{at:[.3,.8,-5.6],dir:[0,-.3,1],len:1.3,spread:.25,n:12,st:1,speed:.4}),n.pipe("fresh",[[-1.35,-.2,-2.75],[-1.6,-.2,-2.75],[-1.6,-.2,-1.3],[-1.6,ct-.1,-1.3]],{r:.07,st:3,speed:.7,to:"supply"}),n.pipe("stale",[[-.45,-.5,-2.8],[2.9,-.5,-2.8],[2.9,.42,-2.8],[2.9,.42,-4.3]],{r:.07,st:4,speed:.7,to:"pvc"}),n.box([2.9,.42,-4.2],[.3,.26,.14],5858158),n.emit("pvc",{at:[2.9,.42,-4.35],dir:[0,.4,-1],len:1.4,spread:.25,n:12,st:4,speed:.4,size:1.2}),n.pipe("drain",[[-.9,-.62,-2.9],[-.9,-2.24,-2.9],[-2.8,-2.24,-1.9]],{r:.014,st:4,speed:.3}),n.cyl([-2.9,te+.01,-1.8],.1,.02,5858158),Jt(n,{type:"gas"}),ln(n,{kind:"fresh",sup:3,ret:3,puffs:!0})}var Ru=n=>[{t:"Stale air is collected where it is made",d:"Grilles in the bathrooms and near the kitchen pull out the dampest, most used air in the house and duct it down to the ventilator.",at:[2,Q+1.2,-2.2],dist:13,az:.9,el:.3},{t:"Fresh air is drawn in from outside",d:"A second, separate fan pulls outdoor air in through a hood on the wall and a filter.",at:[.3,.2,-4],dist:8,az:2.6},{t:"The core trades heat, not air",d:n,at:[-.9,-.35,-2.7],dist:5.5,az:.3},{t:"Fresh air is spread through the ducts",d:"The tempered fresh air feeds into the furnace return, and the furnace fan carries it to every room. Some houses give the ventilator its own small ducts to the bedrooms instead.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Stale air leaves, already cooled",d:"The exhaust goes out through a second hood, kept about two metres from the intake so the two streams do not mix. Water wrung out of the outgoing air drains away, and in deep cold the unit pauses now and then to defrost its core.",at:[2.9,.2,-4],dist:8,az:2.4}],Pu={id:"ventilation",name:"Ventilation",group:"Comfort",pick:"Ventilation type",icon:"M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5",summary:"A tight house keeps heat in, and keeps moisture, cooking fumes and stale air in with it. Ventilation swaps indoor air for outdoor air on purpose, instead of leaving it to leaks.",variants:[{id:"hrv",name:"HRV \xB7 heat recovery ventilator",blurb:"Two small fans run all the time: one brings fresh air in, the other sends stale air out. The two streams pass through a core where the outgoing air warms the incoming air, so most of the heat stays in the house.",facts:[["Heat kept","About 60\u201385% of the heat in the outgoing air"],["Moisture","Leaves with the stale air, so it dries the house in winter"],["Runs","Continuously, at low speed"],["Upkeep","Rinse the filters every 2\u20133 months, clean the core yearly"],["Typical life","15\u201320 years"]],steps:Ru("Inside the core, the two streams pass in thin alternating channels separated by plates. Heat moves through the plates from the warm outgoing air to the cold incoming air. The air itself never mixes."),watch:["Windows that stay wet in winter (the unit is off, undersized or clogged)","Filters nobody has rinsed in a year","Outdoor hoods blocked by snow, lint or a wasp nest","A unit that was switched off because it felt drafty"],build(n){Au(n),n.label("Bathroom exhaust grille",[3,ce-.1,-2.6],0),n.label("Kitchen-area grille",[1,Q-.12,-1.3],0),n.label("Fresh air hood",[.3,.42,-4.3],1),n.label("Heat-exchange core",[-.9,-.35,-2.64],2),n.label("Into the furnace return",[-1.6,ct,-1.3],3),n.label("Exhaust hood",[2.9,.42,-4.3],4),n.label("Condensate drain",[-.9,-1.4,-2.9],4),n.label("HRV",[-.9,-.08,-2.9],0,{key:!0}),n.label("Fresh air in",[.3,.42,-4.3],0,{key:!0}),n.label("Stale air out",[2.9,.42,-4.3],0,{key:!0})}},{id:"erv",name:"ERV \xB7 energy recovery ventilator",blurb:"An ERV does everything an HRV does, and its core also lets some water vapour cross between the two air streams. In a dry prairie winter that keeps some humidity indoors, and in humid summer weather it keeps some out.",facts:[["Heat kept","About 60\u201380%"],["Moisture","Part of it is passed back to the incoming air"],["Runs","Continuously, at low speed"],["Upkeep","Rinse the filters every 2\u20133 months; follow the maker's advice for the core"],["Typical life","15\u201320 years"]],steps:Ru("The core's plates are made of a membrane that passes heat and water vapour, but not air. In winter, warmth and some moisture move from the outgoing air into the dry incoming air, so the house does not dry out as fast."),watch:["A house that is already too humid in winter may do better with an HRV","Filters nobody has rinsed in a year","Outdoor hoods blocked by snow or lint","A core washed in a way the maker does not allow (some membranes cannot be soaked)"],build(n){Au(n),n.emit("melt",{at:[-.9,-.35,-2.6],dir:[0,0,.01],len:.1,spread:.2,n:14,st:2,speed:.3,size:.6,legend:!1}),n.label("Bathroom exhaust grille",[3,ce-.1,-2.6],0),n.label("Fresh air hood",[.3,.42,-4.3],1),n.label("Core passes heat and moisture",[-.9,-.35,-2.64],2),n.label("Into the furnace return",[-1.6,ct,-1.3],3),n.label("Exhaust hood",[2.9,.42,-4.3],4),n.label("ERV",[-.9,-.08,-2.9],0,{key:!0}),n.label("Fresh air in",[.3,.42,-4.3],0,{key:!0}),n.label("Stale air out",[2.9,.42,-4.3],0,{key:!0})}},{id:"exhaust",name:"Exhaust fans only",blurb:"Many older houses have no ventilator. Bathroom fans, the range hood and the dryer push air out, and replacement air finds its own way in through gaps, an open window or a simple fresh-air duct.",facts:[["Heat kept","None: the warm air is simply thrown away"],["Moisture","Removed only while a fan is running"],["Runs","When someone switches a fan on"],["Upkeep","Clean fan grilles and the dryer vent"],["Typical life","Fans 10\u201315 years"]],steps:[{t:"Fans push stale air out",d:"A bathroom fan, the range hood and the dryer each send indoor air outside through their own duct. A bath fan should run for 20 minutes after a shower to clear the moisture.",at:[3,Q+.8,-2.8],dist:14,az:.9,el:.3},{t:"Replacement air has to come from somewhere",d:"Every litre pushed out is replaced by a litre pulled in. With no planned inlet, it comes through gaps around windows, the sill plate and the attic hatch: cold, unfiltered, and wherever the leaks happen to be.",at:[0,2.5,2],dist:22,az:.3,el:.3},{t:"A fresh-air duct gives it a path",d:"Many houses have a duct from outdoors into the furnace return. When the furnace fan runs, it draws in outside air, mixes it with house air and warms it before it reaches the rooms.",at:[-3.6,.2,-1],dist:9,az:-.4},{t:"The risk: pulling exhaust back in",d:"Several fans running at once can lower the pressure in the house enough to pull flue gases back down the chimney of an older furnace or water heater. Sealed-combustion appliances are not affected.",at:[-2.4,.5,-1.6],dist:10,az:.5}],watch:["Bath fans that vent into the attic instead of outdoors","A fan that is running but cannot hold a tissue to its grille","Lint packed into the dryer vent or its outside flap","Soot or scorching at a water heater's draft hood"],build(n){Jt(n,{type:"gas"});let e=be(-2.6);n.box([3,ce-.12,-2.6],[.34,.2,.34],4870749),n.fan([3,ce-.24,-2.6],.13,"y",14),n.pipe("stale",[[3,ce,-2.6],[3,ce+.35,-2.6],[3,e+.05,-2.6]],{r:.06,st:0,speed:.8}),n.emit("stale",{at:[3,e+.1,-2.6],dir:[.2,1,0],len:1.2,spread:.2,n:10,st:0,speed:.4}),n.emit("stale",{at:[3,ce-1.3,-2.6],dir:[0,1,0],len:1,spread:.3,n:10,st:0,speed:.35}),n.box([3.2,k+1.95,-3.6],[.7,.14,.5],4870749),n.pipe("stale",[[3.2,k+2,-3.6],[3.2,k+2.35,-3.6],[3.2,k+2.35,-4.3]],{r:.07,st:0,speed:.8}),n.emit("stale",{at:[3.2,k+1,-3.5],dir:[0,1,0],len:.9,spread:.2,n:8,st:0,speed:.4}),n.pipe("stale",[[4.4,te+.6,-3.9],[4.4,.42,-3.9],[4.4,.42,-4.3]],{r:.06,st:0,speed:.8}),[[3.2,k+2.35,-4.3],[4.4,.42,-4.3]].forEach(t=>n.emit("stale",{at:t,dir:[0,.3,-1],len:1,spread:.2,n:8,st:0,speed:.4})),[[-3,k+1.5,4.7,0,0,-1],[3.6,k+1.5,4.7,0,0,-1],[-3,Q+1.5,4.7,0,0,-1],[5.7,k+1.5,-1.6,-1,0,0],[-5.7,Q+1.5,.6,1,0,0],[0,k-.15,4.7,0,0,-1],[-5.7,k-.15,1,1,0,0]].forEach(([t,i,s,r,a,o])=>n.emit("fresh",{at:[t,i,s],dir:[r,a,o],len:1.5,spread:.12,n:8,st:1,speed:.3,size:.9,area:[r?0:1.4,.2,o?0:1.4]})),n.pipe("fresh",[[-5.3,.42,-.8],[-2.2,.42,-.8],[-2.2,ct+.1,-1.2]],{r:.07,st:2,speed:.6}),n.box([-5.12,.42,-.8],[.14,.26,.3],5858158),ln(n,{kind:"fresh",sup:2,ret:2,puffs:!1}),n.cyl([-1.8,-1.45,-3.3],.3,1.5,12172986,{seg:20}),n.pipe("flue",[[-2.4,be(.2)+.9,-.2],[-2.4,-.1,-.2],[-1.8,-.1,-3.3],[-1.8,-.6,-3.3]],{r:.07,st:3,speed:.5}),n.emit("flue",{at:[-1.8,-.62,-3.3],dir:[.4,-.2,1],len:.9,spread:.25,n:12,st:3,speed:.3,size:1.2}),n.label("Bath fan",[3,ce-.12,-2.6],0),n.label("Range hood",[3.2,k+1.95,-3.6],0),n.label("Dryer vent",[4.4,.42,-4.3],0),n.label("Leaks around windows",[-3,k+1.5,4],1),n.label("Leaks at the sill",[0,k-.15,4],1),n.label("Fresh-air duct to the return",[-3.8,.42,-.8],2),n.label("Flue gas pulled back down",[-2.4,2.5,-.2],3),n.label("Spilling at the draft hood",[-1.8,-.6,-3.3],3),n.label("Bath fan",[3,ce-.12,-2.6],0,{key:!0}),n.label("Range hood",[3.2,k+1.95,-3.6],0,{key:!0})}}]};var Ro=-.7,dr={at:[1.5,2.2,-2.5],dist:20,az:.9,el:.3},lc=(n,e)=>{n.glow([-1.5,-.85,-3.3],[.08,.08,.08],14263361),n.pipe("hot",[[-1.5,-.85,-3.3],[-1.42,-.85,-3.3],[-1.42,-2.05,-3.3]],{r:.018,st:e,speed:0,legend:!1})},cc=(n,e)=>{n.label("Cold in",[-1.66,Ro+.3,-3.3],0),n.label("Hot out",[-1.94,.26,-3.3],e),n.label("Kitchen tap",_e.kitchen,e),n.label("Bathroom",_e.bath,e)},Iu={id:"hot-water",name:"Hot water",group:"Water",pick:"Water heater type",icon:"M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 8h4M12 12c1 1.5 2 2.5 2 3.8a2 2 0 0 1-4 0c0-1.3 1-2.3 2-3.8z",summary:"Cold water goes in, hot water comes out. The five common heaters differ in the fuel they use, whether they store water, and how they get rid of exhaust.",variants:[{id:"tank-gas",name:"Gas tank",blurb:"The standard water heater: an insulated steel tank with a gas burner underneath and a flue running up through the middle. It keeps a tankful hot all day, ready for use.",facts:[["Fuel","Natural gas"],["Efficiency","UEF about 0.6"],["Stores","150\u2013190 litres"],["Venting","Up a chimney, by natural draft"],["Typical life","8\u201312 years"]],steps:[{t:"Cold water enters at the bottom",d:"The cold line connects at the top, but a dip tube inside carries the water down to the bottom of the tank, so it does not cool the hot water waiting at the top.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"A burner heats the tank from below",d:"When the thermostat senses cool water, the gas valve opens and the burner lights under the tank. Heat passes through the tank bottom and through the flue that runs up its centre.",at:[-1.8,-1.9,-3.2],dist:5.5,az:.4},{t:"Exhaust rises up the chimney",d:"Hot exhaust leaves through a draft hood on top and rises up the chimney on its own. The hood is open to the room, which is why this type can spill exhaust if the house is under suction.",at:[-2.2,3.5,-1.5],dist:20,az:.5,el:.3},{t:"Hot water leaves from the top",d:"Heated water rises to the top of the tank. Opening any hot tap lets house pressure push it out along the hot lines, while cold water refills the bottom.",...dr},{t:"Two safety parts",d:"A relief valve opens if temperature or pressure gets too high, with a pipe that ends near the floor. Inside, a sacrificial anode rod corrodes so the steel tank does not. When the anode is used up, the tank starts to rust.",at:[-1.5,-1.3,-3.2],dist:5,az:.3}],watch:["Rust-coloured hot water, or water on the floor under the tank","Rumbling or popping (sediment on the tank bottom)","A tank more than ten years old: replace it before it leaks, not after","Scorch marks or melted plastic near the draft hood"],build(n){Dn(n),cn(n,1,{tank:!0,furnace:!1}),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.cyl([-1.8,-.62,-3.3],.12,.12,Ft.steel),Wn(n,{cold:0,hot:3,street:!1,hose:!1});let e=be(.2)+.9;n.pipe("flue",[[-1.8,-.55,-3.3],[-1.8,-.1,-3.3],[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.07,st:2,speed:.6,to:"pvc"}),n.emit("flue",{at:[-2.4,e+.1,-.2],dir:[.3,1,0],len:1.6,spread:.3,n:12,st:2,speed:.35,size:1.3}),lc(n,4),cc(n,3),n.label("Burner",[-1.8,-2.1,-3],1),n.label("Gas line",[-1.8,-1,-3.7],1),n.label("Draft hood",[-1.8,-.55,-3.3],2),n.label("Relief valve",[-1.5,-.85,-3.3],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,k+1.6,-3.84],0,{key:!0})}},{id:"tank-pv",name:"Power-vented tank",blurb:"The same tank and burner, with a small fan on top that pushes the exhaust out through plastic pipe in the wall. It needs no chimney, which is why it replaced the chimney type in most newer houses.",facts:[["Fuel","Natural gas, plus a little electricity"],["Efficiency","UEF about 0.65\u20130.7"],["Stores","150\u2013190 litres"],["Venting","Fan-forced through the side wall"],["Typical life","8\u201312 years"]],steps:[{t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"The burner heats the tank",d:"The burner works the same way as in a chimney-vented tank.",at:[-1.8,-1.9,-3.2],dist:5.5,az:.4},{t:"A fan pushes the exhaust outside",d:"A blower on top of the tank mixes the exhaust with room air to cool it, then forces it out through plastic pipe. Because the fan does the work, the exhaust cannot be pulled back into the house.",at:[-1.8,0,-3.8],dist:7,az:2.7},{t:"Hot water leaves from the top",d:"House pressure pushes hot water out to the taps as cold water refills the tank.",...dr},{t:"It needs power to run",d:"The fan and controls plug into an outlet. In a power cut the tank stays hot for a while, but it cannot reheat until the power is back.",at:[-1.8,-.5,-3.2],dist:5,az:.3}],watch:["A fan that has become loud or rattles","Snow or ice over the wall vent","Water under the tank","A tank more than ten years old"],build(n){Dn(n),cn(n,1,{tank:!0,furnace:!1}),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.box([-1.8,-.58,-3.3],[.34,.22,.34],3752525),n.fan([-1.8,-.46,-3.3],.12,"y",16),Wn(n,{cold:0,hot:3,street:!1,hose:!1}),n.pipe("pvc",[[-1.8,-.47,-3.45],[-1.8,.42,-3.45],[-1.8,.42,-4.3]],{r:.06,st:2,speed:.8}),n.emit("pvc",{at:[-1.8,.42,-4.3],dir:[0,.4,-1],len:1.3,spread:.2,n:12,st:2,speed:.4,size:1.3}),n.emit("fresh",{at:[-1.1,-.5,-3],dir:[-1,0,-.4],len:.6,spread:.1,n:6,st:2,speed:.3,size:.8,legend:!1}),n.wire("wire",[[-1.55,-.58,-3.3],[-1.3,-.58,-3.3],[-1.3,-.58,-3.95]],{st:4}),n.glow([-1.3,-.58,-3.97],[.12,.16,.02],ot.wire.c),lc(n,4),cc(n,3),n.label("Burner",[-1.8,-2.1,-3],1),n.label("Vent fan",[-1.8,-.46,-3.3],2),n.label("Exhaust out the wall",[-1.8,.42,-4.3],2),n.label("Plugs into an outlet",[-1.3,-.58,-3.95],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Wall vent",[-1.8,.42,-4.3],0,{key:!0})}},{id:"tankless",name:"Tankless (on demand)",blurb:"A tankless heater stores nothing. When a hot tap opens, a powerful burner heats the water as it flows through. It never runs out, but it can only heat so many litres a minute.",facts:[["Fuel","Natural gas"],["Efficiency","UEF 0.9 or higher"],["Stores","Nothing"],["Venting","Sealed pipes through the side wall"],["Typical life","About 20 years"]],steps:[{t:"A tap opens and water starts to flow",d:"A flow sensor inside the unit notices water moving and tells the burner to light. With every tap closed, the unit is off and uses no gas.",at:_e.kitchen,dist:9,az:.9},{t:"A large burner fires",d:"The burner is three to four times as powerful as a tank's, because it has seconds rather than an hour to do the job. That often means a larger gas line.",at:[-1.8,-.9,-3.4],dist:5.5,az:.4},{t:"Water is heated as it passes through",d:"Cold water winds through a heat exchanger above the flame and leaves at the set temperature. The burner turns itself up or down to match the flow.",at:[-1.8,-.7,-3.4],dist:4.8,az:.2},{t:"Hot water for as long as the tap is open",d:"It will run a shower all day, but two showers and a washing machine together may be more than it can heat at once, especially in winter when the incoming water is near freezing.",...dr},{t:"Sealed venting and yearly flushing",d:"Air comes in and exhaust goes out through pipes in the wall. Minerals in hard water build up in the narrow heat exchanger, so the unit should be flushed with a descaling solution about once a year.",at:[-1.8,0,-3.9],dist:7,az:2.7}],watch:["A burst of cold water mid-shower (flow dropped below the minimum)","Less hot water each winter (scale in the heat exchanger)","An error code on the display: note it for the technician","A gas line too small for the unit"],build(n){n.box([-1.8,-.9,-3.82],[.5,.75,.26],12172986),n.glow([-1.8,-1.12,-3.68],[.34,.08,.012],16747050),n.glow([-1.8,-.72,-3.68],[.16,.07,.012],5204794),cn(n,1,{furnace:!1}),n.pipe("gas",[[-3.95,.45,-3.7],[-1.95,.45,-3.7],[-1.95,-.5,-3.74]],{r:.045,st:1,speed:.5}),Wn(n,{cold:0,hot:3,street:!1,hose:!1,toTank:!1}),n.pipe("cold",[[-.8,.32,-3],[-1.66,.32,-3],[-1.66,.32,-3.3],[-1.66,-1.5,-3.3],[-1.66,-1.5,-3.7],[-1.66,-1.28,-3.75]],{r:.032,st:0,speed:.6}),n.pipe("cold",[[-1.66,-1.2,-3.76],[-1.74,-.7,-3.76],[-1.86,-1,-3.76],[-1.94,-1.28,-3.76]],{r:.022,st:2,speed:.6,to:"hot"}),n.pipe("hot",[[-1.94,-1.28,-3.75],[-1.94,-1.5,-3.6],[-1.94,-1.5,-3.3],[-1.94,Ro,-3.3]],{r:.03,st:3,speed:.6}),n.pipe("pvc",[[-1.7,-.52,-3.85],[-1.7,.42,-3.85],[-1.7,.42,-4.3]],{r:.05,st:4,speed:.8}),n.pipe("fresh",[[-1.9,.3,-4.3],[-1.9,.3,-3.85],[-1.9,-.52,-3.85]],{r:.05,st:4,speed:.8}),n.emit("pvc",{at:[-1.7,.42,-4.3],dir:[0,.4,-1],len:1.2,spread:.2,n:10,st:4,speed:.4,size:1.2}),n.label("Flow sensor",[-1.66,-1.28,-3.75],0),n.label("Open tap",_e.kitchen,0),n.label("Burner",[-1.8,-1.12,-3.68],1),n.label("Larger gas line",[-2.8,.45,-3.7],1),n.label("Heat exchanger",[-1.8,-.8,-3.68],2),n.label("Hot out",[-1.94,.26,-3.3],3),n.label("Bathroom",_e.bath,3),n.label("Air in, exhaust out",[-1.8,.42,-4.3],4),n.label("Tankless heater",[-1.8,-.5,-3.82],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,k+1.6,-3.84],0,{key:!0})}},{id:"tank-elec",name:"Electric tank",blurb:"Two electric elements sit inside the tank, in the water itself. There is no burner, no gas line and no vent, so it can go almost anywhere. It heats more slowly than gas.",facts:[["Fuel","Electricity"],["Efficiency","UEF about 0.9"],["Stores","150\u2013270 litres"],["Venting","None"],["Typical life","10\u201315 years"]],steps:[{t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"The panel feeds a 240 volt circuit",d:"The heater has its own 30 amp circuit from the main panel.",at:[1.5,0,0],dist:18,az:.9,el:.4},{t:"Two elements take turns",d:"The upper element heats the top of the tank first, so some hot water is ready quickly. Then it switches off and the lower element heats the rest. Only one runs at a time.",at:[-1.8,-1.4,-3.1],dist:5,az:.3},{t:"Hot water leaves from the top",d:"House pressure pushes hot water out to the taps as cold water refills the bottom.",...dr},{t:"Relief valve and anode",d:"The same two protections as a gas tank: a relief valve for pressure and temperature, and an anode rod that corrodes in place of the steel.",at:[-1.5,-1.3,-3.2],dist:5,az:.3}],watch:["Half as much hot water as before (one element has failed)","A breaker that trips repeatedly","Rust-coloured water or a damp floor","Rumbling from sediment over the lower element"],build(n){Dn(n),Sn(n),n.glow([-1.8,-1.05,-2.99],[.3,.05,.02],16734762),n.glow([-1.8,-1.85,-2.99],[.3,.05,.02],16734762),n.box([-1.8,-1.05,-2.98],[.16,.16,.03],3752525),n.box([-1.8,-1.85,-2.98],[.16,.16,.03],3752525),n.wire("wire",[...ur(-1.8,-2.9,-.7)],{st:1,r:.026}),Wn(n,{cold:0,hot:3,street:!1,hose:!1}),n.emit("hot",{at:[-1.8,-1.05,-2.95],dir:[0,1,0],len:.3,spread:.12,n:6,st:2,speed:.4,size:.7,legend:!1}),lc(n,4),cc(n,3),n.label("Main panel",_e.panel,1),n.label("Upper element",[-1.8,-1.05,-2.98],2),n.label("Lower element",[-1.8,-1.85,-2.98],2),n.label("Relief valve",[-1.5,-.85,-3.3],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Panel",_e.panel,0,{key:!0})}},{id:"hpwh",name:"Heat pump water heater",blurb:"A small heat pump on top of the tank takes heat from the air in the room and puts it into the water. It uses roughly a third of the electricity of a standard electric tank, and it cools and dries the room it sits in.",facts:[["Fuel","Electricity"],["Efficiency","UEF 3 to 4 (300\u2013400%)"],["Stores","190\u2013300 litres"],["Venting","None, but it needs room air around it"],["Typical life","10\u201315 years"]],steps:[{t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"A fan pulls room air across a cold coil",d:"The unit on top draws in basement air. Refrigerant in the coil absorbs heat from that air, even at ordinary room temperature.",at:[-1.8,-.3,-3.1],dist:5.5,az:.3},{t:"The compressor moves the heat into the tank",d:"The compressor raises the refrigerant's temperature and sends it through a coil wrapped around the tank, where it gives its heat to the water.",at:[-1.8,-1.3,-3.1],dist:5,az:.3},{t:"Cool, dry air comes out",d:"The air leaves a few degrees cooler and drier. That helps in a damp basement in summer. In winter the heat it takes was made by your furnace, which is part of the trade-off. Water wrung from the air drains to the floor drain.",at:[-1.2,-.6,-2.6],dist:7,az:.2},{t:"Hot water out, with backup elements",d:"Hot water leaves from the top as usual. The heat pump recovers more slowly than a burner, so the tank has ordinary elements that help when demand is heavy.",...dr}],watch:["A unit shut in a small closet with no airflow","A blocked air filter on top","Water under the tank from a blocked condensate line","Fan and compressor noise, if it sits under a bedroom"],build(n){Dn(n),Sn(n),n.cyl([-1.8,-.48,-3.3],.31,.44,3095108,{seg:20}),n.fan([-1.8,-.24,-3.3],.2,"y",12),n.glow([-1.8,-1.2,-2.99],[.3,.035,.02],9058842),n.wire("wire",[...ur(-1.8,-2.9,-.4)],{st:1,r:.022}),Wn(n,{cold:0,hot:4,street:!1,hose:!1,tankTop:-.26}),n.emit("supply",{at:[-.6,-.3,-2.4],dir:[-1,0,-.8],len:1.2,spread:.25,n:14,st:1,speed:.35,size:1.1});for(let e=0;e<5;e++)n.pipe("hotgas",[[-1.49,-1-e*.22,-3.3],[-1.8,-1-e*.22,-2.99],[-2.11,-1-e*.22,-3.3]],{r:.016,st:2,speed:.7,to:"liquid"});n.emit("cool",{at:[-2.1,-.4,-3.2],dir:[-1,-.3,.8],len:1.3,spread:.25,n:14,st:3,speed:.35,size:1.1}),n.pipe("melt",[[-1.5,-.6,-3.1],[-1.4,-2.24,-3],[-2.8,-2.24,-1.9]],{r:.012,st:3,speed:.3}),n.cyl([-2.9,te+.01,-1.8],.1,.02,5858158),n.label("Cold in",[-1.66,.1,-3.3],0),n.label("Room air in",[-.9,-.3,-2.6],1),n.label("Heat pump unit",[-1.8,-.4,-3],1),n.label("Coil around the tank",[-1.8,-1.4,-2.99],2),n.label("Cooler, drier air out",[-2.9,-.6,-2.6],3),n.label("Condensate drain",[-2.2,-2.24,-2.4],3),n.label("Hot out",[-1.94,.26,-3.3],4),n.label("Bathroom",_e.bath,4),n.label("Heat pump water heater",[-1.8,-.26,-3.3],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,k+1.6,-3.84],0,{key:!0})}}]},Lu={id:"water-supply",name:"Water supply",group:"Water",pick:"Piping layout",icon:"M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",summary:"Water arrives under pressure from the street and is pushed to every tap. Nothing pumps it inside the house: city pressure does all the work.",variants:[{id:"branch",name:"Trunk and branch",blurb:"The traditional layout. One larger line runs the length of the house, and smaller branches tee off to each fixture. It is how copper has always been installed and how most houses are plumbed.",facts:[["Pressure","Usually 345\u2013550 kPa (50\u201380 psi)"],["Service depth","Below the frost line, about 2.5 m in Calgary"],["Pipe","Copper or PEX; grey poly-B in many 1980s\u201390s homes"],["Main shut-off","Where the line enters, beside the meter"]],steps:[{t:"A service line from the street",d:"A buried line runs from the city main to the house, deep enough that it never freezes. The city owns the main; the part on your property is usually yours.",at:[-.5,-2.2,6.5],dist:15,az:.2,el:.2},{t:"The main shut-off and the meter",d:"Just inside the wall is the main shut-off valve, then the meter. This valve stops all water to the house. Everyone who lives there should know where it is before a pipe bursts.",at:_e.watermain,dist:6.5,az:.3},{t:"The cold trunk feeds every fixture",d:"A trunk line runs along the basement ceiling. Branches tee off and rise inside the walls to the kitchen, the bathrooms and the laundry.",at:[1,1.5,-1.5],dist:20,az:.9,el:.35},{t:"One branch feeds the water heater",d:"Part of the cold supply goes into the water heater. A second set of lines carries hot water from there to every fixture that needs it, running alongside the cold.",at:[-.5,0,-3],dist:10,az:.5},{t:"Outdoor taps need a frost-free valve",d:"A frost-free hose bib has its shut-off deep inside the warm wall, so the part outside drains empty. A hose left attached in autumn traps water in it, and that is how they split.",at:[-.2,.3,-4],dist:7,az:2.8}],watch:["Not knowing where the main shut-off is, or finding it seized","Grey plastic pipe stamped PB (polybutylene), which becomes brittle and fails at the fittings","Pressure that hammers or bangs when a tap closes","Green stains or pinhole leaks on copper"],build(n){Dn(n),Wn(n,{svc:0,cold:2,hot:3,hoseSt:4}),n.label("City water main",[3,-2.7,9.9],0),n.label("Service line, below frost",[-.8,-2.7,6.5],0),n.label("Main shut-off",[-.8,-1.9,3.6],1),n.label("Meter",[-.8,-1.55,3.6],1),n.label("Cold trunk",[-.8,.32,0],2),n.label("Kitchen",_e.kitchen,2),n.label("Bathroom",_e.bath,2),n.label("Laundry",_e.laundry,2),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("Hot lines",[.5,.26,-3.15],3),n.label("Frost-free hose bib",[-.2,.32,-4.16],4),n.label("Main shut-off",[-.8,-1.9,3.6],0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("From the street",[-.8,-2.7,7.5],0,{key:!0})}},{id:"manifold",name:"Home-run manifold",blurb:"A newer layout made possible by flexible PEX tubing. Every fixture gets its own line, cold and hot, from a central manifold. It works like an electrical panel for water.",facts:[["Pressure","Usually 345\u2013550 kPa (50\u201380 psi)"],["Service depth","Below the frost line"],["Pipe","PEX, one unbroken length per fixture"],["Shut-offs","One for each line, at the manifold"]],steps:[{t:"Service line, shut-off and meter",d:"Water arrives the same way: a buried service line, the main shut-off, then the meter.",at:_e.watermain,dist:8,az:.3},{t:"The manifold: a panel for water",d:"The supply enters a manifold with a row of ports. Each port has its own small valve and feeds exactly one fixture.",at:[-.2,-.9,3.4],dist:5.5,az:.2},{t:"One cold line to each fixture",d:"Each line is a single length of tubing from the manifold to the fixture, with no joints hidden inside walls or ceilings. Joints are where leaks start.",at:[1,1.5,-1],dist:21,az:.9,el:.4},{t:"Hot lines from a second manifold",d:"The water heater feeds a hot manifold, which sends a dedicated hot line to each fixture the same way.",at:[-1,0,-1],dist:14,az:.6,el:.4},{t:"What you gain",d:"One fixture can be shut off without touching the others, and a shower holds its temperature when someone else opens a tap. The cost is more tubing and a wall of valves to find space for.",at:[-.2,-.9,3.4],dist:7,az:.5}],watch:["Unlabelled manifold ports: label them once and they save time for years","PEX left in sunlight, which breaks it down","Tubing run tight around corners with no room to expand","The main shut-off still matters: know where it is"],build(n){Dn(n),Wn(n,{svc:0,cold:null,hot:null}),n.box([.1,-.95,3.82],[1.3,.2,.1],2838394),n.box([.1,-.6,3.82],[1.3,.2,.1],8008488),n.pipe("cold",[[-.8,-1.25,3.6],[-.8,-.95,3.6],[-.55,-.95,3.8]],{r:.035,st:1,speed:.6}),n.pipe("cold",[[-.4,-.95,3.74],[-.4,.3,3.74],[-1.2,.3,3.74],[-1.2,.3,-3.3],[-1.66,.3,-3.3],[-1.66,Ro,-3.3]],{r:.032,st:3,speed:.6}),n.pipe("hot",[[-1.94,Ro,-3.3],[-1.94,.22,-3.3],[-1.05,.22,-3.3],[-1.05,.22,3.74],[-.45,.22,3.74],[-.45,-.6,3.76]],{r:.032,st:3,speed:.6}),[[1.3,-3.78,k+.95,1],[1.6,-3.78,Q+.9,1],[2.88,-3.78,Q+.55,0],[4.84,-3.78,Q+.75,1],[3.58,-3.86,te+1.15,1],[-.2,-4.12,.36,0]].forEach(([t,i,s,r],a)=>{let o=-.3+a*.16,c=3.2-a*.12,l=-3.3-a*.06;n.glow([o,-.95,3.75],[.06,.1,.03],ot.cold.c),n.pipe("cold",[[o,-.95,3.76],[o,.36,3.76],[o,.36,c],[4.3-a*.12,.36,c],[4.3-a*.12,.36,l],[t,.36,l],[t,.36,i],[t,s,i]].filter((h,d,u)=>!(d===3||d===4)||t>.5),{r:.02,st:2,speed:.6}),r&&(n.glow([o+.06,-.6,3.75],[.06,.1,.03],ot.hot.c),n.pipe("hot",[[o+.06,-.6,3.76],[o+.06,.28,3.76],[o+.06,.28,c-.05],[4.36-a*.12,.28,c-.05],[4.36-a*.12,.28,l+.05],[t-.12,.28,l+.05],[t-.12,.28,i-.04],[t-.12,s,i-.04]],{r:.02,st:3,speed:.6}))}),n.label("Main shut-off and meter",[-.8,-1.7,3.6],0),n.label("Cold manifold",[.1,-.95,3.82],1),n.label("Hot manifold",[.1,-.6,3.82],3),n.label("One line per fixture",[4,.36,0],2),n.label("Kitchen",_e.kitchen,2),n.label("Bathroom",_e.bath,2),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("A valve for every line",[.6,-.78,3.82],4),n.label("Manifolds",[.1,-.6,3.82],0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0})}}]};function Co(n,e){let t=typeof e=="number"?{trap:e,branch:e,stack:e,vent:e,out:e}:e,i={r:.035,st:t.branch,speed:.5},s=Q-.2;[[4.2,Q-.12,-3.5],[2.88,Q+.1,-3.6],[1.6,Q+.5,-3.8],[1.3,k+.55,-3.8],[3.6,te+.85,-3.82],[-2.9,te-.1,-1.8]].forEach(c=>n.glow(c,[.13,.1,.1],ot.cold.c)),n.pipe("drain",[[4.2,Q-.05,-3.5],[4.2,s,-3.5],[4.2,s,-3.8],[2.3,s-.06,-3.8]],i),n.pipe("drain",[[2.88,Q,-3.6],[2.88,s-.02,-3.6],[2.88,s-.03,-3.8]],{...i,r:.05}),n.pipe("drain",[[1.6,Q+.5,-3.8],[1.6,s,-3.8],[2.3,s-.04,-3.8]],i),n.pipe("drain",[[1.3,k+.55,-3.8],[1.3,k+.28,-3.8],[2.3,k+.2,-3.8]],i),n.pipe("drain",[[3.6,te+.95,-3.82],[3.6,-2.55,-3.82],[2.3,-2.6,-3.82]],i),n.cyl([-2.9,te+.01,-1.8],.1,.02,5858158),n.pipe("drain",[[-2.9,te,-1.8],[-2.9,-2.6,-1.8],[1.9,-2.72,1.2]],i),n.pipe("drain",[[2.3,s,-3.8],[2.3,-2.6,-3.8]],{r:.055,st:t.stack,speed:.7}),n.pipe("drain",[[2.3,-2.6,-3.8],[2.3,-2.62,-3.2],[1.8,-2.75,1.5],[1.8,-2.82,3.9]],{r:.055,st:t.stack,speed:.5});let r=Q+1.5,a=be(-3.8)+.5,o={r:.03,st:t.vent,speed:.4};n.pipe("vent",[[2.3,a,-3.8],[2.3,s,-3.8]],{...o,r:.045}),n.pipe("vent",[[2.3,r,-3.8],[1,r,-3.8],[1,k+.6,-3.8],[1.3,k+.6,-3.8]],o),n.pipe("vent",[[1.6,r,-3.8],[1.6,Q+.55,-3.8]],o),n.pipe("vent",[[2.3,r,-3.8],[4.2,r,-3.8],[4.2,Q,-3.62]],o),n.emit("vent",{at:[2.3,a+.9,-3.8],dir:[0,-1,0],len:.9,spread:.12,n:8,st:t.vent,speed:.4,size:.9}),n.pipe("drain",[[1.8,-2.8,3.4],[1.8,te,3.4]],{r:.05,st:t.out,speed:0}),n.cyl([1.8,te+.02,3.4],.09,.04,12172986),n.pipe("drain",[[1.8,-2.82,3.9],[1.8,-3.15,9]],{r:.06,st:t.out,speed:.5}),n.pipe("drain",[[-9.5,-3.2,9],[9.5,-3.2,9]],{r:.14,st:t.out,speed:.35})}var Du={id:"drains",name:"Drains and vents",group:"Water",pick:"View",icon:"M4 4h16M8 4v5a4 4 0 0 0 8 0V4M12 13v8M9 21h6",summary:"Supply water is pushed by pressure. Waste water has only gravity. Every drain pipe slopes downhill, and a second set of pipes lets air in so the water can flow.",variants:[{id:"gravity",name:"How it drains",blurb:"Used water falls through sloped pipes to a vertical stack, then runs under the basement floor and out to the city sewer. Traps and vents keep sewer gas out of the house along the way.",facts:[["Slope","About 2 cm per metre (\xBC inch per foot)"],["Stack","75\u2013100 mm pipe; cast iron or ABS plastic"],["Lateral","Yours to maintain to the property line"],["Older lines","Clay tile before about 1980, prone to roots"]],steps:[{t:"Every fixture has a trap",d:"The bend under each sink, tub and floor drain stays full of water. That plug of water is all that stops sewer gas rising into the room. A drain that is never used can dry out and start to smell.",at:[2.6,Q+.3,-3.5],dist:8,az:.6},{t:"Branch drains slope to the stack",d:"From each trap, a pipe slopes gently downhill inside the floor to the main stack. Too little slope and solids settle; too much and the water outruns them.",at:[2.6,2.4,-3.6],dist:13,az:.5,el:.2},{t:"The stack and the building drain",d:"Waste drops down the vertical stack to below the basement floor, then runs along the building drain, still sloping, toward the street.",at:[2,-1.5,-.5],dist:15,az:.9,el:.25},{t:"Vents let air in behind the water",d:"Water moving down a pipe pushes air ahead of it and pulls air behind it. Without a vent it would suck the traps dry, the way a finger over a straw holds liquid in. Vent pipes join the stack and end open above the roof.",at:[2.5,Q+1.8,-3.7],dist:14,az:.5,el:.15},{t:"The cleanout and the lateral",d:"A capped cleanout in the basement floor gives access to the line. Beyond the wall, the sewer lateral carries everything to the city main. Tree roots, grease and sagging sections in the lateral cause most backups.",at:[1.6,-2.4,5.5],dist:15,az:.4,el:.2}],watch:["Gurgling drains or a toilet that bubbles when the washer drains (a blocked vent or a line starting to clog)","Several fixtures backing up at once: that is the main line, not one drain","A sewer smell near a floor drain (the trap has dried out: pour in water)","Mature trees over the line, or a house built before 1980 that has never had a camera inspection"],build(n){Co(n,{trap:0,branch:1,stack:2,vent:3,out:4}),n.label("Trap: a water seal",[1.6,Q+.5,-3.8],0),n.label("Tub trap",[4.2,Q-.12,-3.5],0),n.label("Kitchen trap",[1.3,k+.55,-3.8],0),n.label("Branch drain",[3.4,Q-.2,-3.8],1),n.label("Main stack",[2.3,1.2,-3.8],2),n.label("Building drain under the slab",[1.9,-2.7,.5],2),n.label("Vent through the roof",[2.3,be(-3.8)+.5,-3.8],3),n.label("Vent pipes",[3.4,Q+1.5,-3.8],3),n.label("Cleanout",[1.8,te,3.4],4),n.label("Sewer lateral",[1.8,-3,6.5],4),n.label("City sewer main",[-3,-3.2,9],4),n.label("Main stack",[2.3,1.2,-3.8],0,{key:!0}),n.label("Roof vent",[2.3,be(-3.8)+.5,-3.8],0,{key:!0}),n.label("To the city sewer",[1.8,-3,7.5],0,{key:!0})}},{id:"backwater",name:"Backwater valve",blurb:"In a severe storm the city sewer can fill faster than it drains. A backwater valve is a one-way flap in your line that lets waste out and closes if anything tries to come back.",facts:[["Where","In the main line, under the basement floor near the front wall"],["Works by","A flap that floats shut on reverse flow"],["Upkeep","Open the access lid and clean the flap once a year"],["While closed","Nothing in the house can drain"]],steps:[{t:"Normally everything flows out",d:"Day to day the flap lies open and waste passes straight through to the city main.",at:[1.8,-2.2,4],dist:13,az:.4,el:.2},{t:"A big storm fills the main",d:"In older areas, rain and sewage can share pipes, and in any area a blocked or overloaded main can fill. The level in the main rises above the level of your basement floor.",at:[1,-2.4,8.5],dist:15,az:.3,el:.2},{t:"Sewage tries to come back",d:"Water finds its own level. Without a valve, it runs back up your lateral and comes out of the lowest opening in the house, which is the basement floor drain.",at:[1.8,-2.6,5.5],dist:11,az:.5,el:.2},{t:"The flap closes",d:"Reverse flow lifts the flap and holds it shut against its seal. The harder the main pushes, the tighter it closes.",at:[1.8,-2.6,3],dist:6.5,az:.5},{t:"Wait before you use water",d:"While the flap is closed, nothing can leave the house either. Running a shower or the washing machine during the storm fills your own pipes and floods the basement from inside.",at:[0,-1,0],dist:22,az:.62,el:.3}],watch:["A valve nobody has opened in years: debris can hold the flap open","No access lid in the floor, or one that has been carpeted or tiled over","Insurers often ask whether one is fitted before they offer sewer-backup cover","Downspouts wired into the sewer line, which add to the problem"],build(n){Co(n,0),n.box([1.8,-2.74,3],[.34,.3,.5],3095108),n.box([1.8,te+.02,3],[.4,.04,.4],12172986),n.line([[1.8,-2.58,3],[1.8,te,3]],12172986),n.emit("storm",{at:[0,5,9.2],dir:[0,-1,0],len:5,spread:.2,n:70,st:1,speed:.7,size:.8,area:[18,0,2.4]}),n.pipe("storm",[[-9.5,-3.2,9],[9.5,-3.2,9]],{r:.17,st:1,speed:.6}),n.pipe("storm",[[1.8,-3.15,9],[1.8,-2.84,3.3]],{r:.075,st:2,speed:.5,to:"drain"}),n.glow([1.8,-2.74,3.26],[.26,.24,.03],13038158),n.label("Flap open",[1.8,-2.74,3],0),n.label("City main, running full",[-3,-3.2,9],1),n.label("Reverse flow",[1.8,-3,6],2),n.label("Floor drain: the lowest opening",[-2.9,te,-1.8],2),n.label("Flap closed",[1.8,-2.74,3.26],3),n.label("Access lid",[1.8,te,3],3),n.label("Nothing can drain until it reopens",[2.3,.5,-3.8],4),n.label("Backwater valve",[1.8,te,3],0,{key:!0}),n.label("City sewer main",[-3,-3.2,9],0,{key:!0})}}]},Nu={id:"drainage",name:"Rain and groundwater",group:"Water",icon:"M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",summary:"A basement stays dry because water is led away from it at every level: off the roof, across the ground, and out from around the footing.",variants:[{id:"rain",name:"A rainy day",blurb:"Most wet basements start at the roof. A modest house roof sheds thousands of litres in one storm, and where that water lands decides how hard everything below ground has to work.",facts:[["Downspouts","Discharge about 2 m from the foundation"],["Grading","Ground should fall away from the house on every side"],["Sump pump life","About 7\u201310 years"],["Test","Pour a bucket of water into the pit each spring"]],steps:[{t:"The roof collects it, the eavestroughs catch it",d:"Rain runs down the shingles into the eavestroughs. A trough clogged with leaves overflows and drops the whole roof's water beside the foundation.",at:[0,6.2,2],dist:20,az:.5,el:.3},{t:"Downspouts carry it away from the wall",d:"Each downspout needs an extension that lets the water go about two metres out, onto ground that slopes away. A downspout that ends at the wall undoes everything else.",at:[5.3,1.5,5.2],dist:11,az:.9,el:.2},{t:"The ground slopes away from the house",d:"Soil settles beside a foundation over the years and starts to tip water back toward the wall. Topping up the grade is the cheapest basement repair there is.",at:[0,.2,5.5],dist:18,az:.3,el:.35},{t:"Weeping tile drains the footing",d:"Water that still soaks down meets a perforated pipe laid in gravel around the base of the foundation. It collects groundwater before the level can rise against the wall.",at:[2,-2.4,3],dist:16,az:.8,el:.2},{t:"The sump pump lifts it out",d:"The weeping tile empties into a pit in the basement floor. When the water reaches a float switch, the pump sends it up and out through a pipe, discharging on your own lot well clear of the house.",at:[4.6,-1.2,.8],dist:9,az:1.2,el:.2},{t:"When it fails",d:"Storms are when pumps are needed and when power goes out. A battery backup, a high-water alarm and a discharge line that cannot freeze shut are what stand between a storm and a flooded basement.",at:[4.4,-2,.6],dist:6,az:1}],watch:["Eavestroughs overflowing in rain, or stains down the siding below them","Soil, mulch or a flower bed sloping toward the wall","White powdery deposits or damp patches on basement walls","A sump pump that has not run in years: test it","A discharge hose frozen solid, or one that ends at the wall"],build(n){let e=be(4.55)-.05,t=-2.78;n.emit("storm",{at:[0,13,0],dir:[.12,-1,0],len:6.5,spread:.1,n:150,st:0,speed:.75,size:.8,area:[15,0,13]}),[1,-1].forEach(i=>{n.pipe("storm",[[-5.35*i,e,4.6*i],[5.3*i,e,4.6*i]],{r:.07,st:0,speed:.5});for(let s=-4;s<=4;s+=2)n.pipe("storm",[[s,be(.6)+.03,.6*i],[s,e+.08,4.5*i]],{r:.014,st:0,speed:.9});n.pipe("storm",[[5.3*i,e,4.6*i],[5.3*i,.22,4.6*i],[5.3*i,.1,6.7*i]],{r:.055,st:1,speed:.9}),n.emit("storm",{at:[5.3*i,.1,6.7*i],dir:[.3*i,-.1,i],len:1.6,spread:.3,n:12,st:1,speed:.5}),[-3,0,3].forEach(s=>n.emit("storm",{at:[s,.05,4.3*i],dir:[0,0,i],len:2.6,spread:.02,n:7,st:2,speed:.3,size:.8,area:[2.4,0,0]})),[-3,3].forEach(s=>n.emit("storm",{at:[s,-.1,4.45*i],dir:[0,-1,0],len:2.5,spread:.08,n:9,st:3,speed:.25,size:.8,area:[3.5,0,.3]}))}),n.line([[-5,.02,4.02],[-5,.3,4.02],[-5,.3,4.02]],5814271),n.pipe("storm",[[-5.35,t,-4.35],[-5.35,t,4.35],[5.35,t,4.35],[5.35,t,.6],[4.5,t,.6]],{r:.05,st:3,speed:.45}),n.pipe("storm",[[-5.35,t,-4.35],[5.35,t,-4.35],[5.35,t,.6]],{r:.05,st:3,speed:.45}),n.cyl([4.4,te-.38,.6],.3,.76,2568762,{seg:18}),n.cyl([4.4,te-.5,.6],.12,.3,4165466),n.glow([4.4,te-.22,.6],[.5,.02,.5],ot.storm.c),n.pipe("storm",[[4.4,-2.6,.6],[4.4,.42,.6],[5.6,.42,.6],[5.6,.15,.6],[7.7,.08,.6]],{r:.04,st:4,speed:.9}),n.emit("storm",{at:[7.7,.08,.6],dir:[1,-.05,.2],len:1.5,spread:.3,n:12,st:4,speed:.5}),n.box([4.85,te+.5,1.1],[.2,.3,.4],3752525),n.glow([4.74,te+.55,1.1],[.012,.08,.08],13038158),n.wire("wire",[[4.75,te+.4,1.1],[4.4,te+.1,.9],[4.4,te-.2,.7]],{st:5}),n.label("Eavestrough",[0,e,4.6],0),n.label("Downspout",[5.3,3,4.6],1),n.label("Extension: about 2 m out",[5.3,.1,6.7],1),n.label("Ground slopes away",[0,.05,5.6],2),n.label("Weeping tile at the footing",[0,t,4.35],3),n.label("Water soaking down",[3,-1.2,4.45],3),n.label("Sump pit and pump",[4.4,te,.6],4),n.label("Discharge on your own lot",[7.7,.08,.6],4),n.label("Battery backup and alarm",[4.85,te+.5,1.1],5),n.label("Eavestroughs",[0,e,4.6],0,{key:!0}),n.label("Weeping tile",[-5.35,t,0],0,{key:!0}),n.label("Sump pump",[4.4,te,.6],0,{key:!0})}}]};var u_=Math.atan(.6);function fr(n,{st:e=0,meter:t=e,out:i=!1}={}){n.box([8.6,.38,7.2],[.95,.76,.75],3099194),n.wire("wire",[[-9.5,-.9,7.2],[9.5,-.9,7.2]],{st:e,r:.035,speed:1.2});let s=[[8.6,0,7.2],[8.6,-.9,7.2],[8.6,-.9,2.5],[5.26,-.9,2.5],[5.26,1.5,2.5]];n.wire("wire",i?s.slice().reverse():s,{st:e,r:.03}),n.cyl([5.14,1.5,2.5],.15,.14,12172986,{axis:"x"}),n.box([5.08,1.25,2.5],[.1,.3,.24],Ft.steel);let r=[[5.14,1.3,2.5],[5.14,.42,2.5],[4.9,.42,2.5],[4.9,-.45,2.5]];n.wire("wire",i?r.slice().reverse():r,{st:t,r:.03})}function pr(n,{st:e=0,big:t=e,safe:i=e}={}){let s=l=>{n.cyl(l,.14,.03,16773316,{glow:!0,edge:!1})},r=l=>n.glow(l,[.09,.13,.03],ot.wire.c);n.wire("wire",[ti,[4.6,.42,2.5],[4.6,.42,-3.92],[4.6,k+1.1,-3.92],[.8,k+1.1,-3.92]],{st:e}),[3.9,2.4,.8].forEach(l=>r([l,k+1.1,-3.94])),n.wire("wire",[ti,[4.75,.4,2.5],[4.75,.4,3.9],[-4.8,.4,3.9],[-4.8,k+.35,3.9]],{st:e}),[-4.8,-1.4,2.6,4.4].forEach(l=>{n.wire("wire",[[l,.4,3.9],[l,k+.35,3.9]],{st:e}),r([l,k+.35,3.93])});let a=Q-.06,o=ce-.06;n.wire("wire",[ti,[4.93,.42,2.3],[4.93,.42,.6],[4.93,a,.6],[2.4,a,.6],[2.4,a,-1.9]],{st:e}),n.wire("wire",[[2.4,a,.6],[-2.6,a,.6],[-2.6,a,2]],{st:e}),n.wire("wire",[[-2.6,a,.6],[-3,a,-2]],{st:e}),[[2.4,a,-1.9],[-2.6,a,2],[-3,a,-2],[2.4,a,.6]].forEach(s),n.wire("wire",[[4.93,a,.6],[4.93,o,.6],[2.8,o,.6],[2.8,o,2.2]],{st:e}),n.wire("wire",[[2.8,o,.6],[-3.4,o,.6],[-3.4,o,2.2]],{st:e}),n.wire("wire",[[-3.4,o,.6],[-3.4,o,-2.2]],{st:e}),n.wire("wire",[[2.8,o,.6],[3,o,-2.6]],{st:e}),[[2.8,o,2.2],[-3.4,o,2.2],[-3.4,o,-2.2],[3,o,-2.6]].forEach(s);let c={st:t,r:.03};n.wire("wire",[ti,[4.45,.36,2.5],[4.45,.36,-3.5],[3.2,.36,-3.5],[3.2,k+.4,-3.5]],c),n.wire("wire",[[4.45,.36,-3.5],[4.45,.36,-3.92],[4.45,te+.7,-3.92]],c),n.wire("wire",[ti,[4.93,.36,2.7],[4.93,.36,3.5],[5.14,.36,3.5],[5.14,1.15,3.5]],c),n.box([5.14,1.35,3.5],[.12,.44,.3],3095108),n.glow([5.21,1.42,3.5],[.012,.08,.14],8255936),n.pipe("wire",[[5.2,1.2,3.5],[5.5,.5,3.8],[6.05,.7,4.4]],{r:.022,st:t,speed:1.7}),n.box([6.9,.62,4.9],[1.7,.7,4],1777702,{edge:8358550,wire:!0}),n.box([6.9,1.2,4.7],[1.5,.5,2],1777702,{edge:8358550,wire:!0}),n.wire("ground",[[4.9,-1.35,2.5],[4.9,-1.7,2.5],[5.5,-1.7,2.5],[5.5,-3.4,2.5]],{st:i,speed:.4}),n.wire("ground",[[4.9,-1.35,2.5],[4.9,-2,2.5],[4.9,-2,3.7],[-.8,-2,3.7]],{st:i,speed:.4}),n.glow([3.9,k+1.24,-3.94],[.06,.06,.03],ot.ground.c),n.glow([2.4,k+1.24,-3.94],[.06,.06,.03],ot.ground.c),n.glow([1.9,Q+1.2,-3.94],[.09,.13,.03],ot.ground.c)}function Uu(n,{st:e=0,dc:t=e,ac:i=e}={}){[1.25,2.6].forEach(s=>{for(let r=-3.25;r<=3.3;r+=1.3)n.box([r,be(s)+.09,s],[1.2,.05,1.2],1451581,{rot:[u_,0,0],edge:6262736})}),n.emit("sun",{at:[2,be(1.9)+4.5,5.2],dir:[-.35,-1,-.72],len:5.2,spread:.03,n:70,st:e,speed:.5,size:.9,area:[7.6,0,2.6]}),n.wire("dc",[[-3.25,be(1.9)+.02,1.9],[3.9,be(1.9)+.02,1.9],[4.93,be(1.9)-.1,1.7],[4.93,-.55,1.7]],{st:t,r:.022}),n.box([4.9,-.9,1.7],[.16,.6,.44],12172986),n.glow([4.81,-.8,1.7],[.012,.1,.2],8255936),n.wire("wire",[[4.88,-1.1,1.92],[4.88,-1.1,2.26]],{st:i,r:.026})}var d_=[["Service","100 A in older homes, 200 A in most newer ones"],["Voltage","120 V for lights and plugs, 240 V for large loads"],["Panel life","25\u201340 years"],["Known issues","Aluminum wiring (about 1965\u20131978), fuse panels, 60 A services"]],Fu={id:"electrical",name:"Electrical",group:"Power",pick:"Power source",icon:"M13 2 5 13h6l-1 9 9-12h-6z",summary:"Power comes in on one cable, passes one meter and one main breaker, and then splits into circuits. Each circuit is sized and protected for the wire it runs on.",variants:[{id:"grid",name:"Grid power",blurb:"The standard arrangement: a utility transformer on the street feeds the house through a meter and a main panel. From the panel, separate circuits run to lights, plugs and large appliances.",facts:d_,steps:[{t:"Power arrives at 240 volts",d:"A transformer near the street steps the neighbourhood's high voltage down to 240 volts and sends it to the house on a buried or overhead cable with two live wires and a neutral.",at:[6.2,0,5],dist:13,az:.9,el:.25},{t:"The meter counts what you use",d:"Everything the house draws passes through the meter on the outside wall. The utility's responsibility ends here and yours begins.",at:_e.meter,dist:7,az:1.2},{t:"The main breaker and the panel",d:"Inside, the main breaker can shut the whole house off and limits its total draw. Below it, rows of smaller breakers each protect one circuit. A breaker protects the wire in the wall from overheating; it does not protect the appliance.",at:_e.panel,dist:5.5,az:1},{t:"120 volt circuits: lights and plugs",d:"Each ordinary circuit uses one live wire and the neutral for 120 volts, usually on a 15 amp breaker. A circuit loops through several lights or outlets, which is why one tripped breaker can darken half a floor.",at:[0,2.6,0],dist:23,az:.62,el:.36},{t:"240 volt circuits: the big loads",d:"The range, dryer, air conditioner, electric heat and an EV charger use both live wires for 240 volts, each on its own heavier circuit. Adding one of these is what usually uses up a panel's capacity.",at:[4.5,.4,.5],dist:15,az:1.2,el:.3},{t:"Three layers of protection",d:"Grounding gives stray current a safe path to earth. GFCI outlets near water cut power in a fraction of a second if current leaks through a person. AFCI breakers on bedroom circuits trip on the sparking that starts wiring fires.",at:[4.6,-1.2,2.6],dist:9,az:1}],watch:["Breakers that trip repeatedly, or feel warm","Lights that dim when an appliance starts","Two-prong outlets, or outlets near water with no test and reset buttons","A panel with no free spaces before you add an EV charger or heat pump","Scorch marks, buzzing or a burning smell at an outlet or the panel: stop using it and call"],build(n){fr(n,{st:0,meter:1}),Sn(n),pr(n,{st:3,big:4,safe:5}),n.label("Street transformer",[8.6,.76,7.2],0),n.label("Service cable",[8.6,-.9,4.5],0),n.label("Meter",_e.meter,1),n.label("Main panel",_e.panel,2),n.label("Main breaker",[4.82,-.5,2.5],2),n.label("Ceiling light",[-2.6,Q-.06,2],3),n.label("Receptacle",[-1.4,k+.35,3.93],3),n.label("Kitchen counter circuit",[2.4,k+1.1,-3.94],3),n.label("Range",[3.2,k+.4,-3.5],4),n.label("Dryer",[4.45,te+.7,-3.92],4),n.label("EV charger",[5.14,1.35,3.5],4),n.label("Ground rod",[5.5,-3.2,2.5],5),n.label("Bond to the water pipe",[1.5,-2,3.7],5),n.label("GFCI outlets near water",[3.9,k+1.24,-3.94],5),n.label("Meter",_e.meter,0,{key:!0}),n.label("Main panel",_e.panel,0,{key:!0}),n.label("Street transformer",[8.6,.76,7.2],0,{key:!0})}},{id:"solar",name:"Solar, grid-tied",blurb:"Panels on the roof make electricity whenever the sun is on them. The house uses it first and any surplus flows out to the grid for credit. The grid still covers nights and dull days.",facts:[["Makes","DC power, converted to AC for the house"],["Typical size","5\u201310 kW on a house"],["Best roof","South-facing and unshaded; east and west still work"],["In a power cut","Shuts off, unless there is a battery"],["Typical life","Panels 25\u201330 years, inverter 10\u201315"]],steps:[{t:"Sunlight frees electrons in the panels",d:"Each panel is a set of silicon cells. Light striking a cell knocks electrons loose and they flow as direct current. More light means more current, and a cold, clear day is ideal.",at:[0,be(1.9),2.2],dist:16,az:.3,el:.5},{t:"DC runs down to the inverter",d:"The panels are wired together and the direct current runs down through the house to an inverter. Some systems put a small inverter under every panel instead.",at:[4.6,3,1.8],dist:16,az:1.3,el:.2},{t:"The inverter matches the grid",d:"The inverter turns DC into 240 volt alternating current, timed exactly with the grid, and feeds it into the panel through its own breaker. From there it is ordinary power.",at:[4.7,-.9,2],dist:5.5,az:1},{t:"The house uses solar first",d:"Anything running in the house draws on the solar power before it draws on the grid. On a bright day the meter slows, then stops.",at:[0,2.6,0],dist:23,az:.62,el:.36},{t:"Surplus flows out through the meter",d:"When the panels make more than the house needs, the extra runs backward through a two-way meter to the grid, and the retailer credits it on your bill.",at:[6,.3,4.5],dist:13,az:1,el:.25},{t:"At night, and in a power cut",d:"After dark the grid supplies the house as usual. If the grid goes down, a grid-tied system switches itself off within a fraction of a second so it cannot energise lines that crews are working on.",at:_e.meter,dist:9,az:1.1}],watch:["Shade from trees or a neighbour's roof, which cuts output far more than its size suggests","A roof due for new shingles: replace it first, since the array has to come off to do it later","An inverter showing a fault light","Output dropping year over year faster than the maker's warranty curve"],build(n){Uu(n,{st:0,dc:1,ac:2}),Sn(n),pr(n,{st:3}),fr(n,{st:4,meter:4,out:!0}),n.label("Solar panels",[0,be(1.25)+.2,1.25],0),n.label("DC cable",[4.93,4,1.7],1),n.label("Inverter",[4.9,-.6,1.7],2),n.label("Solar breaker",[4.82,-1.1,2.4],2),n.label("House loads run on solar",[-2.6,Q-.06,2],3),n.label("Two-way meter",_e.meter,4),n.label("Surplus to the grid",[8.6,-.9,4.8],4),n.label("Shuts off if the grid fails",[4.9,-.2,1.7],5),n.label("Solar array",[0,be(1.25)+.2,1.25],0,{key:!0}),n.label("Inverter",[4.9,-.6,1.7],0,{key:!0}),n.label("Meter",_e.meter,0,{key:!0})}},{id:"solar-battery",name:"Solar + battery",blurb:"A battery stores the solar power the house does not use at midday and gives it back in the evening. With a transfer switch, it can also keep chosen circuits running when the grid is down.",facts:[["Stores","About 10\u201315 kWh in a typical home battery"],["Runs","Chosen circuits for hours, not the whole house for days"],["In a power cut","Isolates the house and keeps running"],["Recharges from","Solar, or the grid"],["Typical life","10\u201315 years"]],steps:[{t:"Midday: solar charges the battery",d:"When the panels make more than the house is using, the surplus fills the battery before any is exported to the grid.",at:[4.5,2.5,1.2],dist:17,az:1.2,el:.3},{t:"Evening: the battery runs the house",d:"After sunset the battery discharges through the inverter, and the house draws on it before it draws on the grid.",at:[4.7,-1.1,1.4],dist:6.5,az:1},{t:"Grid failure: the gateway opens",d:"A transfer switch between the meter and the panel senses the grid drop out and disconnects the house from it in an instant. The house becomes its own small island and nothing feeds back to the street.",at:[4.8,-.2,2.9],dist:6,az:1.2},{t:"Backed-up circuits stay on",d:"The battery carries the circuits chosen in advance, usually the fridge, the furnace fan, the sump pump, some lights and outlets. Heavy loads like the range and dryer are normally left off.",at:[0,1.5,0],dist:23,az:.62,el:.36},{t:"The sun recharges it next day",d:"Unlike a generator, the system refuels itself. As long as there is daylight on the panels the battery recovers, and a long outage becomes a matter of managing loads.",at:[0,be(1.9),2.2],dist:17,az:.4,el:.45}],watch:["Expecting whole-house backup from one battery: list the circuits that matter","A battery installed where it gets very cold or very hot","Not knowing which circuits are backed up until the power is out","Sump pump and furnace fan left off the backed-up panel"],build(n){Uu(n,{st:0,dc:0,ac:1}),Sn(n),fr(n,{st:2,meter:2}),n.box([4.88,-1.2,.75],[.2,1.1,.75],14277846),n.glow([4.77,-.8,.75],[.012,.05,.4],8255936),[0,1,2,3].forEach(e=>n.glow([4.77,-1-e*.16,.75],[.012,.1,.5],e<3?5226362:2438444)),n.wire("dc",[[4.9,-1.2,1.48],[4.9,-1.2,1.13]],{st:0,r:.026}),n.wire("dc",[[4.86,-1.4,1.13],[4.86,-1.4,1.48]],{st:1,r:.026}),n.box([4.9,-.1,3],[.14,.4,.34],3752525),n.glow([4.82,-.1,3],[.012,.12,.12],13038158),n.line([[4.9,.42,2.5],[4.9,.1,3]],16763210),pr(n,{st:3}),n.label("Solar panels",[0,be(1.25)+.2,1.25],0),n.label("Battery charging",[4.88,-.65,.75],0),n.label("Battery to inverter",[4.86,-1.4,1.3],1),n.label("Inverter",[4.9,-.6,1.7],1),n.label("Gateway (transfer switch)",[4.9,-.1,3],2),n.label("Grid, disconnected",_e.meter,2),n.label("Backed-up circuits",[2.4,Q-.06,.6],3),n.label("Sun recharges the battery",[0,be(1.25)+.2,1.25],4),n.label("Solar array",[0,be(1.25)+.2,1.25],0,{key:!0}),n.label("Battery",[4.88,-.65,.75],0,{key:!0}),n.label("Gateway",[4.9,-.1,3],0,{key:!0})}}]},Ou={id:"gas",name:"Natural gas",group:"Power",icon:"M4 12h4M16 12h4M8 8h8v8H8zM12 4v4M10 4h4M12 16v4",summary:"Gas arrives under the street, is reduced to a very low pressure at the meter, and runs in its own pipes to each appliance that burns it.",variants:[{id:"gas",name:"From the street to the flame",blurb:"A gas system is simple: one pipe in, a regulator and meter, then a branch to each appliance. What matters is that every joint is tight, every appliance gets air to burn with, and every flame has somewhere to send its exhaust.",facts:[["House pressure","About 1.75 kPa, a quarter of one psi"],["Pipe","Black steel, or flexible yellow-jacketed tubing"],["Shut-off","A valve at the meter, and one at each appliance"],["Smell","Added on purpose: sulphur, like rotten eggs"]],steps:[{t:"Gas arrives under the street",d:"A main runs under the street or the lane, and a smaller service line branches to each house. Both are shallow enough to hit with a shovel, which is why you call for a line locate before you dig.",at:[-5.4,-.8,4],dist:17,az:-.5,el:.25},{t:"The regulator and the meter",d:"At the outside wall a regulator drops the pressure to a very low, steady level, and the meter measures the volume passing through. The valve on the riser shuts off the whole house: a quarter turn, so the handle sits across the pipe.",at:_e.gasmeter,dist:6,az:-2.3},{t:"Branch lines to each appliance",d:"Inside, the pipe runs along the basement ceiling and branches to each appliance. Every branch ends in its own shut-off valve within reach of the appliance.",at:[-1,.4,-2.5],dist:15,az:.4,el:.4},{t:"Each appliance burns it and vents it",d:"Burning gas with enough air makes heat, carbon dioxide and water vapour. Starve the flame of air and it makes carbon monoxide instead. That is why each appliance needs its air supply and its vent kept clear.",at:[-2.5,-.8,-2.8],dist:9,az:.4},{t:"If you smell gas",d:"Leave the house and leave the door open. Do not touch light switches, phones or anything else that could spark. Call the gas emergency line or 911 from outside. A carbon monoxide alarm on every level covers the danger you cannot smell.",at:[0,2.6,0],dist:24,az:.62,el:.34}],watch:["A rotten-egg smell, even a faint or passing one","A yellow or flickering flame where it should be blue","Soot around an appliance or its vent","Carbon monoxide alarms older than their marked expiry","Anything stored against the furnace or water heater"],build(n){cn(n,2,{all:!0,street:!0,svc:0,meter:1}),Jt(n,{type:"gas"}),Dn(n),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.cyl([-1.8,-.62,-3.3],.12,.12,Ft.steel),[[3,-3.75],[3.4,-3.75],[3,-3.45],[3.4,-3.45]].forEach(([t,i])=>n.cyl([t,k+.97,i],.09,.02,4891647,{glow:!0,edge:!1,seg:12})),n.glow([-4.72,k+.35,2.1],[.05,.3,.8],16747050),n.glow([-4.7,k+.2,2.1],[.05,.1,.8],4891647);let e=be(.2)+.9;n.pipe("flue",[[-3.5,-.95,-2.02],[-3.5,-.95,-1.75],[-3.5,-.1,-1.75],[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.08,st:3,speed:.7,to:"pvc"}),n.pipe("flue",[[-1.8,-.55,-3.3],[-1.8,-.1,-3.3],[-2.4,-.1,-.2]],{r:.07,st:3,speed:.6}),n.emit("flue",{at:[-2.4,e+.1,-.2],dir:[.3,1,0],len:1.7,spread:.3,n:14,st:3,speed:.35,size:1.3}),n.emit("fresh",{at:[-2.7,-1.6,-1.6],dir:[-.4,.1,-1],len:.9,spread:.3,n:12,st:3,speed:.3}),[[0,k+2.6,.9],[0,Q+2.6,.9],[0,te+2.5,.9]].forEach(t=>n.cyl(t,.13,.05,13038158,{glow:!0,edge:!1,seg:14})),n.label("Gas main",[-2,-1,9.4],0),n.label("Service line",[-5.6,-1,3],0),n.label("Regulator and meter",_e.gasmeter,1),n.label("Main shut-off",[-5.6,.3,-3.7],1),n.label("Furnace",[-3.5,-.7,-2.4],2),n.label("Water heater",[-1.8,-.7,-3.3],2),n.label("Range",[3.2,k+.97,-3.6],2),n.label("Fireplace",[-4.72,k+.5,2.1],2),n.label("Air for the flame",[-2.9,-1.5,-2],3),n.label("Exhaust up the chimney",[-2.4,4,-.2],3),n.label("CO alarm on every level",[0,k+2.6,.9],4),n.label("Gas meter",_e.gasmeter,0,{key:!0}),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Range",[3.2,k+.97,-3.6],0,{key:!0}),n.label("Fireplace",[-4.72,k+.5,2.1],0,{key:!0})}}]};function hc(n,e){let t=(a,o=22)=>Math.max(0,Math.round(a*o));n.heat([We,ce,He],[Ge,ce,He],[Ge,ce,ge],[We,ce,ge],e.attic),n.emit("heat",{at:[0,ce+.1,0],dir:[0,1,0],len:2,spread:.1,n:t(e.attic,70),st:0,speed:.22,size:1.1,area:[9,0,7]});let i=(a,o,c,l)=>{n.heat([We,a,ge],[Ge,a,ge],[Ge,o,ge],[We,o,ge],c),n.heat([We,a,He],[Ge,a,He],[Ge,o,He],[We,o,He],c),n.heat([We,a,He],[We,a,ge],[We,o,ge],[We,o,He],c),n.heat([Ge,a,He],[Ge,a,ge],[Ge,o,ge],[Ge,o,He],c);let h=(a+o)/2,d=o-a,u=t(c,16);n.emit("heat",{at:[0,h,ge+.05],dir:[0,.3,1],len:1.3,spread:.08,n:u,st:l,speed:.2,area:[9,d,0]}),n.emit("heat",{at:[0,h,He-.05],dir:[0,.3,-1],len:1.3,spread:.08,n:u,st:l,speed:.2,area:[9,d,0]}),n.emit("heat",{at:[Ge+.05,h,0],dir:[1,.3,0],len:1.3,spread:.08,n:u,st:l,speed:.2,area:[0,d,7]}),n.emit("heat",{at:[We-.05,h,0],dir:[-1,.3,0],len:1.3,spread:.08,n:u,st:l,speed:.2,area:[0,d,7]})};i(k,Q,e.walls,1),i(Q,ce,e.walls,1),ac.forEach(a=>{let o=a[3]<k,c=vu(a,.03);n.heat(c[0],c[1],c[2],c[3],e.windows,{gain:1.25});let[l,h,d,u]=a,p=Math.sign(h);n.emit("heat",{at:l==="z"?[d,u,h+p*.08]:[h+p*.08,u,d],dir:l==="z"?[0,.35,p]:[p,.35,0],len:1.7,spread:.1,n:t(e.windows,o?6:12),st:2,speed:.26,size:1.2,area:l==="z"?[a[4]*1.6,a[5]*1.6,0]:[0,a[5]*1.6,a[4]*1.6]})}),n.heat([1.15,k,ge+.03],[2.05,k,ge+.03],[2.05,k+2.1,ge+.03],[1.15,k+2.1,ge+.03],e.door,{gain:1.2});let s=(a,o,c,l)=>n.heat([a[0],a[1],a[2]],[o[0],a[1],o[2]],[o[0],o[1],o[2]],[a[0],o[1],a[2]],c,{gain:l});[[[We,te,ge],[Ge,k-.3,ge]],[[We,te,He],[Ge,k-.3,He]],[[We,te,He],[We,k-.3,ge]],[[Ge,te,He],[Ge,k-.3,ge]]].forEach(([a,o])=>s(a,o,e.basement,1)),[[[We,k-.3,ge+.02],[Ge,k,ge+.02]],[[We,k-.3,He-.02],[Ge,k,He-.02]],[[We-.02,k-.3,He],[We-.02,k,ge]],[[Ge+.02,k-.3,He],[Ge+.02,k,ge]]].forEach(([a,o])=>s(a,o,e.rim,1.2)),n.heat([We,te,He],[Ge,te,He],[Ge,te,ge],[We,te,ge],e.slab),n.emit("heat",{at:[0,.3,ge+.05],dir:[0,.2,1],len:1.2,spread:.06,n:t(e.rim,22),st:3,speed:.22,area:[9.6,.3,0]}),n.emit("heat",{at:[Ge+.05,.3,0],dir:[1,.2,0],len:1.2,spread:.06,n:t(e.rim,18),st:3,speed:.22,area:[0,.3,7.6]}),n.emit("heat",{at:[0,-1.2,ge+.05],dir:[0,0,1],len:.8,spread:.05,n:t(e.basement,20),st:3,speed:.14,size:.9,area:[9.6,2,0]});let r=e.leak;[[-2.5,ce,1.5],[2.4,ce,-1.8],[0,ce,.9],[-3.2,ce,-2.2],[3,ce,2.4]].forEach(a=>n.emit("leak",{at:a,dir:[0,1,0],len:1.8,spread:.18,n:t(r,9),st:4,speed:.4,size:1.3})),[[-3,k-.15,5.4,0,0,-1],[3,k-.15,5.4,0,0,-1],[6.4,k-.15,0,-1,0,0],[-6.4,k-.15,-1,1,0,0],[3.4,-.15,5.3,0,0,-1]].forEach(([a,o,c,l,h,d])=>n.emit("fresh",{at:[a,o,c],dir:[l,h,d],len:1.4,spread:.1,n:t(r,9),st:4,speed:.35,size:1.1,area:[l?0:2.5,.1,d?0:2.5]})),n.emit("leak",{at:[0,k+.3,.5],dir:[0,1,0],len:5.4,spread:.5,n:t(r,16),st:4,speed:.12,size:1,area:[1.2,0,2.5],legend:!1})}var uc=n=>[{t:"The ceiling under the attic",d:"Warm air collects at the top of the house and pushes on the ceiling all winter. Attic insulation is the cheapest to add, because it is simply laid or blown on top of what is there.",at:[0,ce,0],dist:19,az:.62,el:.5},{t:"The walls",d:"Walls are the largest surface. Heat passes most easily through the wood studs, which insulate far less than the insulation between them. Adding more usually means working from the outside when the siding is replaced.",at:[0,3.4,1],dist:23,az:.4,el:.25},{t:"Windows and doors",d:"Even a good window insulates a small fraction as well as the wall around it, so glass shows up as the hottest patches. A second or third pane, a coating that reflects heat back in, and a tight frame each make a real difference.",at:[-1,3.2,4],dist:16,az:.25,el:.2},{t:"The basement and the rim joist",d:"Bare concrete conducts heat readily. The band where the wood floor frame sits on the foundation is thin and leaky and is one of the worst spots in an older house.",at:[0,-.6,4],dist:15,az:.3,el:.15},{t:"Air leaks and the stack effect",d:"Warm air is buoyant. It escapes through gaps at the top of the house, and that pulls cold air in through gaps at the bottom. In many older houses this moving air carries off as much heat as all the surfaces combined.",at:[0,3,0],dist:25,az:.62,el:.3},n],zu={id:"envelope",name:"Heat loss",group:"Shell",pick:"House",icon:"M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",summary:"Every heating system is only replacing heat the house is losing. This is a heat map of where it goes: blue surfaces hold heat in, red ones let it out.",variants:[{id:"original",name:"1970s, as built",shell:.55,blurb:"A typical house of its time: thin attic insulation, two-by-four walls, early double-pane windows, a bare concrete basement and a great many small air leaks.",facts:[["Attic","R-12 to R-20"],["Walls","R-8 to R-12"],["Windows","Double-pane, metal or wood frames"],["Basement","Bare concrete"],["Air leakage","6\u201310 air changes per hour at test pressure"]],steps:uc({t:"Where to start",d:"In a house like this, sealing the air leaks and topping up the attic come first because they cost the least for what they save. The rim joist and basement walls come next. Windows usually come last: they are the most expensive way to save a unit of heat.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["Rooms that are cold near the floor and warm at the ceiling","Frost or condensation on windows in winter","Icicles and bare patches on the roof after snow","A furnace that runs constantly in a cold snap"],build(n){hc(n,{attic:.8,walls:.68,windows:1,door:.86,basement:.88,rim:1,slab:.5,leak:1}),dc(n)}},{id:"upgraded",name:"Upgraded",shell:.55,blurb:"The same house after the usual retrofits: air sealing, a deep layer of attic insulation, insulated basement walls and rim joist, and new triple-pane windows.",facts:[["Attic","R-50 or more"],["Walls","R-12, or R-20 with exterior insulation"],["Windows","Triple-pane, coated, insulated frames"],["Basement","R-12 to R-20 walls"],["Air leakage","About 3 air changes per hour at test pressure"]],steps:uc({t:"What changed, and what did not",d:"The attic, basement and air leaks improved the most. The walls barely changed, because adding to them means re-siding. A tighter house also holds moisture in, so it needs a ventilator running to stay healthy.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["Condensation on windows after air sealing: the house now needs planned ventilation","Attic insulation blocking the soffit vents","Basement insulation installed against a wall that still gets wet"],build(n){hc(n,{attic:.26,walls:.52,windows:.7,door:.55,basement:.36,rim:.4,slab:.38,leak:.4}),dc(n)}},{id:"high-performance",name:"High-performance new build",shell:.55,blurb:"A house designed around its shell: thick, continuous insulation on every side including under the slab, triple-pane windows and an airtight layer that is tested before the drywall goes on.",facts:[["Attic","R-60 to R-80"],["Walls","R-30 to R-40"],["Windows","Triple-pane, coated, insulated frames"],["Basement","Insulated walls and under the slab"],["Air leakage","1 air change per hour or less at test pressure"]],steps:uc({t:"A small heater is enough",d:"With this little heat escaping, the house needs a fraction of the heating equipment. The windows are now the weakest part of the shell, and a heat recovery ventilator is essential because almost no air gets in by accident.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["A ventilator that is switched off: this house depends on it","Holes cut through the air barrier for later wiring or plumbing","Overheating in summer from large unshaded windows"],build(n){hc(n,{attic:.1,walls:.16,windows:.44,door:.3,basement:.14,rim:.14,slab:.1,leak:.12}),dc(n)}}]};function dc(n){n.label("Ceiling",[0,ce,0],0),n.label("Wall",[3,k+1.6,ge],1),n.label("Stud lines conduct heat",[-1,Q+1.4,ge],1),n.label("Window",[-3,k+1.55,ge],2),n.label("Front door",[1.6,k+1.4,ge],2),n.label("Rim joist",[0,k-.15,ge],3),n.label("Basement wall",[-2,-1.2,ge],3),n.label("Warm air leaks out high",[0,ce+1.2,.9],4),n.label("Cold air is pulled in low",[3,k-.15,4.6],4),n.label("Windows",[-3,Q+1.5,ge],0,{key:!0}),n.label("Attic",[0,ce+.3,0],0,{key:!0}),n.label("Rim joist",[3.5,k-.15,ge],0,{key:!0})}var f_=[[-4.8,te,3.8],[4.8,te,-3.8],[4.4,te,.6],[-2.9,te,-1.8],[1.8,te,3.4],[.5,te,-.5],[-4.8,te,-1.5]];function Bu(n,{st:e=0,enter:t=1,room:i=2,drawn:s=!1}){n.emit("radon",{at:[0,-5.2,0],dir:[0,1,0],len:2.6,spread:.2,n:260,st:e,speed:.16,size:1.9,area:[13,1.2,11]}),n.line([[.5,te+.01,-.5],[1.2,te+.01,.3],[.9,te+.01,1.1],[1.7,te+.01,1.9]],14257407),n.line([[-1.5,te+.01,1],[-2.3,te+.01,1.6],[-2.1,te+.01,2.6]],14257407),n.cyl([4.4,te-.3,.6],.3,.6,2568762,{seg:16}),n.cyl([-2.9,te+.01,-1.8],.1,.02,5858158),s||(f_.forEach(r=>n.emit("radon",{at:[r[0],r[1]-.3,r[2]],dir:[0,1,0],len:1.5,spread:.2,n:12,st:t,speed:.3,size:2})),n.emit("radon",{at:[0,te+1.4,0],dir:[.3,.15,.2],len:1.2,spread:.5,n:130,st:i,speed:.07,size:2,area:[9.4,2.4,7.4]}),n.emit("radon",{at:[0,k+.2,2],dir:[0,1,0],len:2.2,spread:.4,n:12,st:i,speed:.08,size:1,area:[1,0,2.5],legend:!1}))}var Vu={id:"radon",name:"Radon",group:"Shell",pick:"Basement",icon:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M4.2 16.5l3.5-2M16.3 9.5l3.5-2",summary:"Radon is a radioactive gas that seeps out of the ground everywhere. Outdoors it blows away. A house can draw it in and hold it, and you cannot see or smell it.",variants:[{id:"unmitigated",name:"Without mitigation",blurb:"Any house in contact with the ground can have high radon: new or old, with or without a basement. The level depends on the soil under that one house and how the house breathes, so the house next door tells you nothing.",facts:[["Canadian guideline","200 Bq/m\xB3: act if a long-term test is above it"],["Test","At least 91 days, in the heating season"],["Where","The lowest level someone spends time on"],["Health","The leading cause of lung cancer in people who have never smoked"]],steps:[{t:"Radon comes from the ground",d:"Uranium is present in small amounts in ordinary soil and rock. As it decays it produces radon, a gas that moves up through the spaces between soil grains.",at:[0,-3.4,2],dist:18,az:.5,el:.12},{t:"It gets in through gaps",d:"The gas enters wherever the house is open to the soil: the joint where the floor meets the wall, cracks in the slab, the sump pit, floor drains, and the holes where pipes pass through.",at:[1,-2.2,1],dist:14,az:.7,el:.45},{t:"The house pulls it in and holds it",d:"In winter, warm air rising and leaking out of the top of the house leaves the basement at slightly lower pressure than the soil. That steady suction draws soil gas in, and closed windows keep it there.",at:[0,.5,0],dist:24,az:.62,el:.25},{t:"Only a test tells you",d:"A small detector left on the lowest lived-in level for three months or more gives a reliable average, because levels swing from day to day. Short tests of a few days can mislead in either direction.",at:[.3,-1.4,-1],dist:8,az:.4}],watch:["A house that has never had a long-term test","A finished basement used as a bedroom or playroom","An open sump pit or an untrapped floor drain","A result above 200 Bq/m\xB3: Health Canada advises fixing it within two years, sooner if it is much higher"],build(n){Bu(n,{st:0,enter:1,room:2}),n.box([.3,te+.95,-1],[.4,.04,.3],4870749),n.cyl([.3,te+1.02,-1],.07,.1,14277846),n.label("Soil gas",[3,-4,3],0),n.label("Slab crack",[1.2,te,.3],1),n.label("Floor-wall joint",[-4.8,te,3.8],1),n.label("Sump pit",[4.4,te,.6],1),n.label("Floor drain",[-2.9,te,-1.8],1),n.label("Radon collects in the basement",[2,-1,2],2),n.label("Warm air leaving the top pulls on the bottom",[0,ce,0],2),n.label("Long-term detector",[.3,te+1.02,-1],3),n.label("Soil gas",[3,-4,3],0,{key:!0}),n.label("Entry points in the slab",[1.2,te,.3],0,{key:!0})}},{id:"mitigated",name:"With a mitigation system",blurb:"The standard fix is sub-slab depressurisation: a pipe through the basement floor and a small fan that runs all the time. It lowers the pressure under the slab so soil gas is drawn into the pipe instead of into the house.",facts:[["Typical result","A reduction of 80% or more"],["Fan","Runs continuously on about as much power as a light bulb"],["Installed in","Usually less than a day"],["Fan life","About 10 years"],["Afterwards","Re-test to confirm, then every few years"]],steps:[{t:"A suction point under the slab",d:"The installer cores a hole through the basement floor and hollows out a small pit in the gravel beneath it. That pit is where the system draws from.",at:[.6,-2.3,-3],dist:7,az:.5,el:.3},{t:"A fan that never stops",d:"A sealed pipe rises from the pit to a quiet inline fan. The fan keeps the gravel bed under the whole slab at lower pressure than the basement air.",at:[.6,-.6,-3.2],dist:6.5,az:.4},{t:"Soil gas is drawn to the pipe",d:"With the pressure reversed, air now leaks down through the slab's gaps rather than up, and soil gas from under the whole floor moves sideways to the suction point.",at:[0,-2.8,0],dist:17,az:.7,el:.35},{t:"It is released outdoors",d:"The pipe carries the gas outside and releases it away from windows and doors, where it thins out in the open air within a few metres.",at:[.6,.6,-4.6],dist:8,az:2.7},{t:"Sealing helps the fan",d:"A sealed lid on the sump pit, sealant in the larger cracks and a trap in the floor drain close the easy paths, so the fan can hold suction under the slab with less effort.",at:[3,-2.2,.5],dist:10,az:.9,el:.4},{t:"A gauge, then a new test",d:"A simple liquid gauge on the pipe shows at a glance that the fan is pulling. The proof is a second long-term test after the system has run through part of a winter.",at:[.6,-1.3,-3.2],dist:5,az:.4}],watch:["A gauge reading level on both sides: the fan has stopped","A fan unplugged because it hums","No follow-up test after installation","A discharge point under a window or beside a door"],build(n){Bu(n,{st:2,drawn:!0}),n.cyl([.6,te-.22,-3.2],.26,.4,2761776,{seg:14}),n.pipe("radon",[[.6,-2.5,-3.2],[.6,-.75,-3.2]],{r:.06,st:1,speed:.6}),n.box([.6,-.55,-3.2],[.34,.4,.34],14277846),n.fan([.6,-.33,-3.2],.13,"y",14),n.pipe("radon",[[.6,-.35,-3.2],[.6,.42,-3.2],[.6,.42,-4.35]],{r:.06,st:3,speed:.6}),n.box([.6,.42,-4.25],[.22,.22,.2],5858158),n.emit("radon",{at:[.6,.45,-4.4],dir:[0,.45,-1],len:2.6,spread:.6,n:26,st:3,speed:.3,size:1.3}),[[-4,2.5],[4,2.5],[-4,-1],[4,-2],[0,3],[-2,-3.4],[3,-3.4],[.6,0]].forEach(([e,t])=>{let i=.6-e,s=-3.2-t,r=Math.hypot(i,s);n.emit("radon",{at:[e,te-.25,t],dir:[i,0,s],len:r*.85,spread:.12,n:Math.round(8+r*1.5),st:2,speed:.22,size:1.8})}),n.box([4.4,te+.03,.6],[.7,.05,.7],13038158,{glow:!0}),n.line([[.5,te+.02,-.5],[1.2,te+.02,.3],[.9,te+.02,1.1],[1.7,te+.02,1.9]],13038158),n.line([[-1.5,te+.02,1],[-2.3,te+.02,1.6],[-2.1,te+.02,2.6]],13038158),n.glow([.6,-1.3,-3.12],[.1,.24,.02],16734780),n.box([.6,-1.3,-3.13],[.16,.32,.02],14277846,{edge:!1}),n.label("Suction pit",[.6,te,-3.2],0),n.label("Fan",[.6,-.55,-3.2],1),n.label("Sealed pipe",[.6,-1.8,-3.2],1),n.label("Gas moves to the pit",[-2,te-.25,0],2),n.label("Released outdoors",[.6,.42,-4.35],3),n.label("Sealed sump lid",[4.4,te,.6],4),n.label("Sealed cracks",[1.2,te,.3],4),n.label("Pressure gauge",[.6,-1.3,-3.12],5),n.label("Radon fan",[.6,-.55,-3.2],0,{key:!0}),n.label("Vent to outdoors",[.6,.42,-4.35],0,{key:!0})}}]},Po=Math.atan(.6);function ku(n,e){n.box([0,ce+.2,0],[9.8,.36,7.4],6969900,{edge:14267498}),n.line([[We,ce+.01,He],[Ge,ce+.01,He],[Ge,ce+.01,ge],[We,ce+.01,ge],[We,ce+.01,He]],8255936)}var Hu={id:"roof",name:"Roof and attic",group:"Shell",pick:"Condition",icon:"M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",summary:"The attic is not part of the heated house. It is a cold, ventilated space whose job is to keep the roof dry from underneath, and it only works if the ceiling below it is sealed.",variants:[{id:"vented",name:"Working as designed",blurb:"Heat stays in the house because of the insulation and the air barrier at the ceiling. Outdoor air washes through the attic from the eaves to the peak, carrying off any moisture that does get in.",facts:[["Insulation","About R-50 to R-60 in new homes"],["Venting","Roughly 1 unit of vent area per 300 of ceiling, split low and high"],["Asphalt shingles","15\u201325 years; less after hail"],["Hail","Class 4 impact-rated shingles resist it best"]],steps:[{t:"Insulation lies on the attic floor",d:"A deep layer of loose or batt insulation covers the ceiling of the rooms below. Its depth should be even all the way to the outside walls, which is the hardest place to reach.",at:[0,ce+.4,0],dist:17,az:.62,el:.42},{t:"An air barrier underneath it",d:"Insulation slows heat but air passes straight through it. A sealed layer at the ceiling stops warm, damp house air from getting into the attic. Every light fixture, fan, pipe and hatch that goes through it is a possible leak.",at:[0,ce-.3,0],dist:15,az:.5,el:.25},{t:"Cold air comes in at the eaves",d:"Vents in the soffit under the roof overhang let outdoor air in. Baffles hold the insulation back so the air has a clear channel up the underside of the roof.",at:[0,ce+.2,4.2],dist:11,az:.4,el:.2},{t:"And leaves at the top",d:"The air rises along the roof deck and leaves through vents near the peak. That steady flow keeps the deck close to the outdoor temperature and dries off any moisture.",at:[0,tn-.4,0],dist:14,az:.62,el:.4},{t:"Fans vent outside, never into the attic",d:"A bathroom fan moves litres of water vapour in a single shower. Its duct should be insulated and run all the way to a hood on the roof or wall. One that ends in the attic rains on the insulation.",at:[3,ce+.7,-2.6],dist:9,az:.9,el:.3}],watch:["Insulation pushed into the eaves, blocking the soffit vents","A bath fan duct that ends in the attic or lies disconnected","Dark stains on the underside of the roof deck","Curling, cracked or bald shingles, and granules in the eavestroughs","Dents on vents and flashing after hail: the shingles took the same hits"],build(n){ku(n),[1,-1].forEach(e=>{for(let t=-4.2;t<=4.3;t+=1.4)n.pipe("fresh",[[t,be(4.5)-.12,4.5*e],[t,be(3.9)-.1,3.9*e],[t,tn-.22,.12*e]],{r:.03,st:2,speed:.7,to:"stale"}),n.emit("fresh",{at:[t,be(4.5)-.9,4.75*e],dir:[0,1,-.25*e],len:.8,spread:.08,n:4,st:2,speed:.4,size:.9}),n.box([t,be(3.75)-.2,3.75*e],[.5,.02,.9],4876943,{rot:[Po*e,0,0],edge:8038655});n.glow([0,be(4.52)-.08,4.52*e],[10.4,.02,.12],8255936)}),n.box([0,tn+.04,0],[9.6,.08,.36],3752525),n.emit("stale",{at:[0,tn+.1,0],dir:[.15,1,0],len:1.3,spread:.12,n:26,st:3,speed:.35,size:1,area:[9.4,0,.2]}),n.box([3,ce-.12,-2.6],[.34,.2,.34],4870749),n.pipe("leak",[[3,ce,-2.6],[3,ce+.6,-2.6],[3,be(-2.2)-.1,-2.2],[3,be(-2.2)+.12,-2.2]],{r:.07,st:4,speed:.8}),n.box([3,be(-2.2)+.14,-2.2],[.3,.14,.3],5858158),n.emit("leak",{at:[3,be(-2.2)+.22,-2.2],dir:[.2,1,0],len:1,spread:.2,n:9,st:4,speed:.4}),n.label("Insulation",[-2,ce+.4,1],0),n.label("Air barrier at the ceiling",[2,ce,2],1),n.label("Soffit vent",[0,be(4.52),4.52],2),n.label("Baffle",[1.4,be(3.75)-.2,3.75],2),n.label("Ridge vent",[-2,tn+.1,0],3),n.label("Air path under the roof deck",[-1.4,be(2),2],3),n.label("Bath fan duct to a roof hood",[3,be(-2.2)+.14,-2.2],4),n.label("Ridge vent",[-2,tn+.1,0],0,{key:!0}),n.label("Soffit vents",[0,be(4.52),4.52],0,{key:!0}),n.label("Insulation",[-2,ce+.4,1],0,{key:!0})}},{id:"ice-dam",name:"Ice dams and attic frost",blurb:"The two classic winter roof problems have the same cause: warm, damp house air getting into the attic. One shows up outside as ice at the eaves, the other inside as frost under the roof deck.",facts:[["Cause","Air leaks through the ceiling, more than thin insulation"],["Shows as","Icicles, bare roof patches, ceiling stains in spring"],["Fix order","Seal the leaks, then insulate, then check the vents"],["Backstop","Waterproof membrane under the shingles at the eaves"]],steps:[{t:"Warm air leaks into the attic",d:"House air rises through gaps around ceiling lights, the attic hatch, plumbing stacks and the tops of interior walls. It brings heat and a great deal of water vapour with it.",at:[0,ce+.3,0],dist:16,az:.62,el:.4},{t:"Snow melts from underneath",d:"The leaked heat warms the roof deck above freezing even on a cold day. The bottom of the snow pack melts and water runs down the shingles under the snow.",at:[0,be(1.5),2],dist:14,az:.4,el:.45},{t:"It refreezes at the cold eave",d:"The overhang has no warm attic beneath it. When the meltwater reaches it, it freezes. Layer by layer it builds a ridge of ice with icicles hanging from it.",at:[0,be(4.4),4.6],dist:10,az:.35,el:.15},{t:"Water backs up under the shingles",d:"More meltwater pools behind the ice ridge. Shingles shed running water but they are not sealed against standing water, so it works its way under them and into the wall and ceiling below.",at:[-1,ce,3.8],dist:9,az:.3,el:.2},{t:"Frost under the roof deck",d:"Meanwhile the water vapour in the leaked air freezes onto the cold underside of the roof. It can build up for weeks. When a warm spell arrives it melts all at once and drips through the ceiling, which gets mistaken for a roof leak.",at:[0,be(1.5)-.4,-1.5],dist:12,az:2.4,el:.1},{t:"The fix is below the roof",d:"Chipping ice and heating cables treat the symptom. The cure is to seal the ceiling so warm air stays in the house, then bring the insulation up to depth and confirm the vents are clear.",at:[0,ce,0],dist:20,az:.62,el:.35}],watch:["Large icicles along the eaves, especially over one area","Patches of bare roof while the neighbours' are still white","Brown ceiling stains near outside walls in late winter","Frost on nail tips when you look into the attic in a cold snap","Dripping from ceiling fixtures during a chinook"],build(n){ku(n),[[-2.5,1.5],[2.4,-1.8],[0,.9],[-3.2,-2.2],[3,2.4]].forEach(([e,t])=>{n.glow([e,ce+.02,t],[.3,.02,.3],16757642),n.emit("leak",{at:[e,ce-.5,t],dir:[0,1,0],len:2,spread:.2,n:12,st:0,speed:.35,size:1.2})}),[1,-1].forEach(e=>{n.box([0,be(1.3)+.14,1.3*e],[10.4,.1,2.9],10465471,{rot:[Po*e,0,0],edge:14674418}),n.box([0,be(3.7)+.2,3.7*e],[10.4,.24,1.9],13030108,{rot:[Po*e,0,0],edge:14674418}),n.heat([-5.3,be(.2)+.03,.2*e],[5.3,be(.2)+.03,.2*e],[5.3,be(2.8)+.03,2.8*e],[-5.3,be(2.8)+.03,2.8*e],.86,{gain:.9});for(let t=-4.5;t<=4.6;t+=1)n.pipe("melt",[[t,be(.5)+.05,.5*e],[t,be(4.3)+.05,4.3*e]],{r:.016,st:1,speed:.6});n.box([0,be(4.45)+.14,4.45*e],[10.5,.26,.5],9425151,{rot:[Po*e,0,0],glow:!0,edge:!1});for(let t=-5;t<=5;t+=.55)n.cyl([t,be(4.7)-.22-Math.abs(t*7)%3*.05,4.72*e],0,.34+Math.abs(t*7)%3*.1,9425151,{r2:.04,glow:!0,edge:!1,seg:6});n.pipe("melt",[[-1,be(4.2),4.2*e],[-1,be(3.95)-.05,3.95*e],[-1,ce+.4,3.96*e],[-1,Q+1.6,3.96*e]],{r:.022,st:3,speed:.4}),n.glow([-1,ce-.03,3.6*e],[1.3,.02,.6],9071162),n.heat([-5,be(.6)-.06,.6*e],[5,be(.6)-.06,.6*e],[5,be(3.4)-.06,3.4*e],[-5,be(3.4)-.06,3.4*e],0,{color:14674418,gain:.5}),n.emit("melt",{at:[0,be(2)-.15,2*e],dir:[0,-1,0],len:1.2,spread:.05,n:26,st:4,speed:.3,size:.9,area:[9,0,2.6]})}),n.label("Leak at a ceiling light",[-2.5,ce,1.5],0),n.label("Attic hatch",[0,ce,.9],0),n.label("Warm roof deck",[2,be(1.5),1.5],1),n.label("Meltwater under the snow",[-3.5,be(2.5),2.5],1),n.label("Ice dam",[2,be(4.45)+.2,4.45],2),n.label("Icicles",[-3,be(4.7)-.4,4.72],2),n.label("Water under the shingles",[-1,be(4),4],3),n.label("Stain at the ceiling edge",[-1,ce,3.6],3),n.label("Frost on the deck",[2,be(2)-.1,-2],4),n.label("Seal here first",[2.4,ce,-1.8],5),n.label("Ice dam",[2,be(4.45)+.2,4.45],0,{key:!0}),n.label("Air leaks in the ceiling",[-2.5,ce,1.5],0,{key:!0})}}]};var p_={id:"house",name:"The whole house",group:"Overview",icon:"M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",summary:"A house is a set of separate systems threaded through the same walls and floors. Seen together they look tangled. Taken one at a time, each is simple.",variants:[{id:"all",name:"All systems",blurb:"This is a typical two-storey house on a full basement with a gas furnace, shown as an x-ray. Step through the layers here, then pick any system on the list to see how it works and what the alternatives are.",facts:[["Air","Furnace, supply ducts and return ducts"],["Water","Supply lines in, drains and vents out"],["Power","Service, meter, panel and circuits"],["Fuel","Gas meter and a branch to each appliance"]],steps:[{t:"Air",d:"The furnace pushes warm air through a trunk duct under the main floor and up through the walls to every room. A second set of ducts brings it back. The same ducts carry cooling and fresh air.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Water in, water out",d:"Cold water arrives under pressure from the street, and part of it is heated. Used water leaves by gravity through sloped drains to the sewer, with vent pipes rising through the roof to let air in behind it.",at:[1,1.2,-1],dist:22,az:.9,el:.32},{t:"Power",d:"One cable from the street transformer passes the meter and the main breaker, then splits at the panel into circuits for lights, outlets and large appliances.",at:[1.5,2,1],dist:23,az:1.1,el:.32},{t:"Fuel",d:"Natural gas comes in through a regulator and meter and runs in its own pipe to the furnace, the water heater, the range and the fireplace.",at:[-1.5,.5,-1],dist:20,az:-.3,el:.34},{t:"It all meets in the mechanical room",d:"The furnace, the water heater, the main water line, the gas line and the floor drain sit within a few steps of each other. Knowing this one corner of the basement is most of knowing the house.",at:_e.mech,dist:9,az:.5,el:.3,st:3}],build(n){Jt(n,{type:"gas"}),Dn(n),Sn(n),ln(n,{sup:0,ret:0,puffs:!1}),Wn(n,{cold:1,hot:1}),Co(n,1),fr(n,{st:2}),pr(n,{st:2}),cn(n,3,{all:!0,street:!0}),n.label("Supply trunk",[1.5,ct,-2.4],0),n.label("Return duct",[-.6,k+1.6,1.2],0),n.label("Water service",[-.8,-2.7,6.5],1),n.label("Main stack",[2.3,Q-.6,-3.8],1),n.label("Sewer lateral",[1.8,-3,6.5],1),n.label("Meter",_e.meter,2),n.label("Main panel",_e.panel,2),n.label("Gas meter",_e.gasmeter,3),n.label("Furnace",[-3.5,-.7,-2.4],3),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Main panel",_e.panel,0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Main stack",[2.3,Q-.6,-3.8],0,{key:!0})}}]},fc=[p_,Eu,Cu,Pu,Iu,Lu,Du,Nu,Fu,Ou,zu,Vu,Hu];var Ot=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),qn=n=>document.getElementById(n),m_=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/></svg>`;function Gu({systems:n,engine:e,reduce:t}){let i=qn("mdlRail"),s=qn("mdlPanel"),r=qn("mdlLegend"),a=qn("mdlCompare"),o={sys:0,variant:0,step:null,playing:!1},c=0,l=()=>n[o.sys],h=()=>l().variants[o.variant];i.innerHTML=n.map((y,w)=>`<button type="button" class="mdl-sys" data-i="${w}" aria-pressed="false">${m_(y.icon)}<span>${Ot(y.name)}</span><em>${y.variants.length>1?y.variants.length:""}</em></button>`).join(""),i.addEventListener("click",y=>{let w=y.target.closest(".mdl-sys");w&&P(+w.dataset.i,0)});function d(){o.playing=!1,clearTimeout(c);let y=s.querySelector(".mdl-play");y&&(y.setAttribute("aria-pressed","false"),y.querySelector("span").textContent="Play")}function u(){let y=h().steps;if(!y.length)return;o.playing=!0;let w=s.querySelector(".mdl-play");w&&(w.setAttribute("aria-pressed","true"),w.querySelector("span").textContent="Pause");let x=()=>{let b=o.step==null?0:o.step+1;if(b>=y.length){d();return}f(b,!0),c=setTimeout(x,3400+y[b].d.length*42)};o.step!=null&&o.step>=y.length-1&&(o.step=null),x()}let p=qn("mdlStepper"),_=qn("mdlStepN"),S=qn("mdlStepT");function m(){if(!p)return;let y=h().steps,w=o.step,x=String(y.length).padStart(2,"0");_.textContent=w==null?`Tour \xB7 ${y.length} steps`:`${String(w+1).padStart(2,"0")} / ${x}`,S.textContent=w==null?"":y[w].t,p.querySelector('[data-d="-1"]').disabled=w==null,p.querySelector('[data-d="1"]').disabled=w!=null&&w>=y.length-1}p&&p.addEventListener("click",y=>{let w=y.target.closest("button");if(!w||w.disabled)return;let x=+w.dataset.d,b=o.step;f(x>0?b==null?0:b+1:b===0?null:b-1,!1,!0)});function f(y,w,x){w||d(),o.step=y,m(),s.querySelectorAll(".mdl-step").forEach((C,F)=>{let z=F===y;C.classList.toggle("is-on",z),C.classList.toggle("is-done",y!=null&&F<y),C.querySelector("button").setAttribute("aria-expanded",String(z))});let b=s.querySelector(".mdl-overview");b&&(b.hidden=y==null),e&&e.step(y);let R=s.querySelector(".mdl-step.is-on");if(R&&(w||x)){let C=s.scrollHeight>s.clientHeight+4;R.scrollIntoView({block:C?"nearest":"start",behavior:t?"auto":"smooth"})}}function A(){let y=l(),w=h(),x=String(o.sys+1).padStart(2,"0"),b=y.variants.length>1;s.innerHTML=`
      <p class="eyebrow"><span class="code">${x} / ${String(n.length).padStart(2,"0")}</span> ${Ot(y.group||"System")}</p>
      <h2 class="mdl-title">${Ot(y.name)}</h2>
      <p class="mdl-sum">${Ot(y.summary)}</p>
      ${b?`<h3 class="mdl-h">${Ot(y.pick||"Type")}</h3>
      <div class="mdl-variants" role="group" aria-label="${Ot(y.pick||"Type")}">${y.variants.map((R,C)=>`<button type="button" class="mdl-var" data-i="${C}" aria-pressed="${C===o.variant}">${Ot(R.name)}</button>`).join("")}</div>`:""}
      <div class="mdl-card">
        ${b?`<h3>${Ot(w.name)}</h3>`:""}
        <p>${Ot(w.blurb)}</p>
        ${w.facts&&w.facts.length?`<dl class="mdl-facts">${w.facts.map(([R,C])=>`<div><dt>${Ot(R)}</dt><dd>${Ot(C)}</dd></div>`).join("")}</dl>`:""}
      </div>
      <div class="mdl-steps-head"><h3 class="mdl-h">How it works</h3>
        <button type="button" class="mdl-overview" hidden>Show everything</button>
        <button type="button" class="mdl-play" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>Play</span></button></div>
      <ol class="mdl-steps">${w.steps.map((R,C)=>`<li class="mdl-step"><button type="button" data-i="${C}" aria-expanded="false"><b>${String(C+1).padStart(2,"0")}</b><span><strong>${Ot(R.t)}</strong><span class="mdl-step__d">${Ot(R.d)}</span></span></button></li>`).join("")}</ol>
      ${w.watch&&w.watch.length?`<h3 class="mdl-h">Watch for</h3><ul class="mdl-watch">${w.watch.map(R=>`<li>${Ot(R)}</li>`).join("")}</ul>`:""}
      <div class="mdl-cta"><a class="btn" href="./#request">Get matched with a pro <span aria-hidden="true">\u2197</span></a>
      <p class="small">General education, drawn to explain the idea rather than to scale. Equipment, codes and layouts vary by house, so have a licensed pro confirm anything before you act on it.</p></div>`,s.scrollTop=0}s.addEventListener("click",y=>{let w=y.target.closest(".mdl-var");if(w){P(o.sys,+w.dataset.i);return}let x=y.target.closest(".mdl-step button");if(x){let b=+x.dataset.i;f(o.step===b?null:b);return}if(y.target.closest(".mdl-play")){o.playing?d():u();return}y.target.closest(".mdl-overview")&&f(null)});function P(y,w,x){d(),o.sys=y,o.variant=w,o.step=null,i.querySelectorAll(".mdl-sys").forEach((C,F)=>C.setAttribute("aria-pressed",String(F===y)));let b=i.querySelector('.mdl-sys[aria-pressed="true"]');b&&i.scrollWidth>i.clientWidth&&i.scrollTo({left:b.offsetLeft-i.clientWidth/2+b.offsetWidth/2,behavior:t?"auto":"smooth"}),A();let R=[];if(e&&(R=e.select(h()).kinds),r.innerHTML=R.map(C=>`<span><i style="background:${C.color}"></i>${Ot(C.name)}</span>`).join(""),r.hidden=!R.length,m(),!x)try{history.replaceState(null,"","#"+l().id+(o.variant?"--"+h().id:""))}catch{}}let M=qn("mdlTools");if(M&&e&&(M.addEventListener("click",y=>{let w=y.target.closest("button");if(!w)return;if(w.dataset.act==="home"){e.home();return}let x=w.getAttribute("aria-pressed")!=="true";w.setAttribute("aria-pressed",String(x)),w.dataset.act==="spin"&&e.spin(x),w.dataset.act==="labels"&&e.showLabels(x)}),e.onUser(()=>{let y=M.querySelector('[data-act="spin"]');y&&y.setAttribute("aria-pressed","false");let w=qn("mdlHint");w&&w.classList.add("is-gone")})),document.addEventListener("keydown",y=>{if(y.altKey||y.ctrlKey||y.metaKey||/^(INPUT|TEXTAREA|SELECT)$/.test(y.target.tagName))return;let w=h().steps.length;y.key==="ArrowRight"?(f(o.step==null?0:Math.min(w-1,o.step+1)),y.preventDefault()):y.key==="ArrowLeft"&&(f(o.step==null||o.step===0?null:o.step-1),y.preventDefault())}),a){let y=n.find(w=>w.compare);if(y){let w=y.compare;a.innerHTML=`<table><caption class="sr">${Ot(y.name)} types compared</caption><thead><tr><th scope="col">Type</th>${w.map(x=>`<th scope="col">${Ot(x)}</th>`).join("")}</tr></thead><tbody>${y.variants.map((x,b)=>`<tr><th scope="row"><button type="button" data-i="${b}">${Ot(x.name)}</button></th>${w.map(R=>`<td>${Ot((x.facts.find(C=>C[0]===R)||["","\u2013"])[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`,a.addEventListener("click",x=>{let b=x.target.closest("button");if(!b)return;P(n.indexOf(y),+b.dataset.i);let R=qn("mdlStage");R&&R.scrollIntoView({block:"start",behavior:t?"auto":"smooth"})})}}function E(y){let[w,x]=location.hash.replace(/^#/,"").split(/--|\//),b=n.findIndex(C=>C.id===w);if(b<0)return!1;let R=Math.max(0,n[b].variants.findIndex(C=>C.id===x));return P(b,R,y),!0}return E(!0)||P(0,0,!0),window.addEventListener("hashchange",()=>E(!0)),{go:P,setStep:f,play:u,stop:d,state:o}}var Vi=matchMedia("(prefers-reduced-motion: reduce)").matches,g_=matchMedia("(pointer: coarse)").matches,__=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,x_=(n,e)=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||e;function y_(n,e,t){let i;try{i=new _o({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return null}if(!i.getContext())return null;i.setPixelRatio(Math.min(window.devicePixelRatio||1,g_?1.75:2));let s=new Bs,r=new qt(34,1,.1,200),a=()=>{s.background=new Ze(x_("--night","#0b0c0e"))};a(),window.addEventListener("hause:palette",()=>requestAnimationFrame(a)),s.add(new $s(15134455,2764856,1.9));let o=new Ks(16777215,2.2);o.position.set(6,12,9),s.add(o);let c=Su();s.add(c.group);let l=new So(r,e);l.enableDamping=!0,l.dampingFactor=.09,l.enablePan=!1,l.rotateSpeed=.7,l.zoomSpeed=.7,l.minDistance=3.5,l.maxDistance=46,l.minPolarAngle=.25,l.maxPolarAngle=Math.PI*.62,l.autoRotateSpeed=.55;let h={uTime:{value:0},uReveal:{value:99},uFocus:{value:-1},uDim:{value:.3},uScale:{value:60}},d={target:[0,2.7,.2],az:.62,el:.32,dist:27.5},u=1,p=1,_=null,S=[],m=null,f=null,A=null,P=1,M=!0,E=()=>{};function y(ae){let ue=new bo,B=new wo,Z=new Eo,oe=new To,ke=[],we=[],$e=[],xt=(Re,Be)=>{Be&&Be.legend===!1||$e.includes(Re)||$e.push(Re)},Ke=0,it=Re=>(Re>Ke&&(Ke=Re),Re||0),gt={pipe(Re,Be,Ae={}){xt(Re,Ae),Ae.to&&xt(Ae.to,Ae),B.pipe(Be,Ae.r||.04,it(Ae.st),Ae.speed==null?.6:Ae.speed,ot[Re].c,Ae.to?ot[Ae.to].c:null)},duct(Re,Be,Ae={}){xt(Re,Ae),Ae.to&&xt(Ae.to,Ae),B.duct(Be,Ae.w||.4,Ae.h||.24,it(Ae.st),Ae.speed==null?.8:Ae.speed,ot[Re].c,Ae.to?ot[Ae.to].c:null)},wire(Re,Be,Ae={}){xt(Re,Ae),B.pipe(Be,Ae.r||.018,it(Ae.st),Ae.speed==null?1.7:Ae.speed,ot[Re].c,null)},emit(Re,Be){xt(Re,Be),it(Be.st),Z.add({...Be,color:ot[Re].c})},box(Re,Be,Ae,I){ue.box(Re,Be,Ae,I)},cyl(Re,Be,Ae,I,St){ue.cyl(Re,Be,Ae,I,St)},glow(Re,Be,Ae){ue.box(Re,Be,Ae,{glow:!0,edge:!1})},line(Re,Be){ue.line(Re,Be)},heat(Re,Be,Ae,I,St,rt){oe.quad(Re,Be,Ae,I,St,rt)},fan(Re,Be,Ae="y",I=9){ke.push({at:Re,r:Be,axis:Ae,speed:I})},label(Re,Be,Ae=0,I={}){we.push({text:Re,at:Be,st:Ae,key:!!I.key})},note:xt};ae.build(gt);let je=new Yt;je.add(ue.build()),[B.build(h),Z.build(h),oe.build()].forEach(Re=>Re&&je.add(Re));let vt=new xn({color:11121856,transparent:!0,opacity:.75,side:Ht,toneMapped:!1}),Pt=ke.map(Re=>{let Be=new Yt,Ae=new Ni(Re.r*.9,Re.r*.34);for(let rt=0;rt<3;rt++){let T=new Ct(Ae,vt);T.rotation.x=-Math.PI/2;let g=new Yt;T.position.x=Re.r*.5,g.add(T),g.rotation.y=rt*Math.PI*2/3,Be.add(g)}let I=new Hs(new At().setFromPoints(Array.from({length:28},(rt,T)=>new U(Math.cos(T/28*Math.PI*2)*Re.r,0,Math.sin(T/28*Math.PI*2)*Re.r))),new zn({color:9411238,toneMapped:!1}));Be.add(I);let St=new Yt;return St.position.set(Re.at[0],Re.at[1],Re.at[2]),Re.axis==="x"&&(St.rotation.z=Math.PI/2),Re.axis==="z"&&(St.rotation.x=Math.PI/2),St.add(Be),je.add(St),{g:Be,speed:Re.speed}});return{group:je,labels:we,kinds:$e,maxSt:Ke,spinners:Pt}}function w(ae){ae.traverse(ue=>{ue.geometry&&ue.geometry.dispose(),ue.material&&ue.material.dispose()}),s.remove(ae)}let x=new U;function b(ae,ue){x.set(ue[0],ue[1],ue[2]).project(r);let B=x.z<1&&x.x>-1.1&&x.x<1.1&&x.y>-1.1&&x.y<1.1;ae.style.opacity=B?"":"0",B&&(ae.style.transform=`translate3d(${((x.x+1)/2*u).toFixed(1)}px, ${((1-x.y)/2*p).toFixed(1)}px, 0)`)}function R(ae){if(t.textContent="",S=[],m=null,!!_&&(_.labels.filter(ue=>ae==null?ue.key:ue.st===ae).forEach(ue=>{let B=document.createElement("span");B.className="mdl-label",B.textContent=ue.text,t.appendChild(B),S.push({el:B,at:ue.at})}),ae!=null&&_.steps[ae]&&_.steps[ae].at)){let ue=document.createElement("i");ue.className="mdl-marker",t.appendChild(ue),m={el:ue,at:_.steps[ae].at}}}let C=new xi,F=new U;function z(){return F.subVectors(r.position,l.target),C.setFromVector3(F),{target:l.target.toArray(),az:C.theta,el:Math.PI/2-C.phi,dist:C.radius}}function D(ae){l.target.set(ae.target[0],ae.target[1],ae.target[2]),C.set(ae.dist,Math.PI/2-ae.el,ae.az),F.setFromSpherical(C),r.position.copy(l.target).add(F),r.lookAt(l.target)}function G(ae,ue=1100){let B=z(),Z=ae.az-B.az;Z=((Z+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;let oe={target:ae.target,az:B.az+Z,el:ae.el,dist:ae.dist};if(Vi||ue===0){D(oe),f=null;return}f={from:B,to:oe,t0:performance.now(),ms:ue}}let K=()=>({target:d.target,az:d.az,el:d.el,dist:d.dist*P});function Y(ae){if(!ae||!ae.at){let oe=K();G({...oe,az:z().az});return}let ue=z(),B=ae.dist||9,Z=B>=16;G({target:ae.at,az:ae.az==null?ue.az:ae.az,el:ae.el==null?Math.max(.16,Math.min(.5,ue.el)):ae.el,dist:Math.min(l.maxDistance,Z?B*1.2*P:B*1.35*Math.max(1,P*.85)*(p<420?1.3:1))})}function ie(ae){return _&&w(_.group),_=y(ae),_.steps=ae.steps||[],s.add(_.group),c.setStrength(ae.shell==null?1:ae.shell),h.uFocus.value=-1,Vi?(h.uReveal.value=99,A=null):(h.uReveal.value=0,A={from:0,to:_.maxSt+1,t0:performance.now(),ms:Math.min(3200,900+(_.maxSt+1)*420),done:99}),R(null),Y(null),{kinds:_.kinds.map(ue=>({id:ue,name:ot[ue].n,color:"#"+ot[ue].c.toString(16).padStart(6,"0")}))}}function q(ae){if(!_)return;if(ae==null){h.uFocus.value=-1,h.uReveal.value=99,A=null,R(null),Y(null);return}let ue=_.steps[ae];if(!ue)return;let B=ue.st==null?ae:ue.st;h.uFocus.value=B;let Z=h.uReveal.value>98?B:Math.min(h.uReveal.value,B);Vi?(h.uReveal.value=B+1,A=null):(h.uReveal.value=Z,A={from:Z,to:B+1,t0:performance.now(),ms:1300,done:B+1}),R(ae),Y(ue)}function ne(){let ae=n.getBoundingClientRect();u=Math.max(1,Math.round(ae.width)),p=Math.max(1,Math.round(ae.height)),i.setSize(u,p,!1),r.aspect=u/p,r.updateProjectionMatrix();let ue=Math.max(1,1.18/r.aspect)*(p<420?1.06:1);if(Math.abs(ue-P)>.01){let B=z();P=ue,f||D({...B,dist:Math.min(l.maxDistance,B.dist)})}h.uScale.value=p*i.getPixelRatio()*.13}let se=0;new ResizeObserver(()=>{clearTimeout(se),se=setTimeout(ne,60)}).observe(n),ne(),D(K()),l.addEventListener("start",()=>{f=null,l.autoRotate=!1,E()}),new IntersectionObserver(ae=>{M=ae[0].isIntersecting},{threshold:0}).observe(n);let Fe=0,Le=performance.now();function ft(){requestAnimationFrame(ft);let ae=performance.now(),ue=Math.min(.05,(ae-Le)/1e3);if(Le=ae,!(!M||document.hidden)){if(Fe+=ue*(Vi?.25:1),h.uTime.value=Fe,A){let B=Math.min(1,(ae-A.t0)/A.ms);h.uReveal.value=A.from+(A.to-A.from)*B,B>=1&&(h.uReveal.value=A.done,A=null)}if(f){let B=Math.min(1,(ae-f.t0)/f.ms),Z=__(B),oe=f.from,ke=f.to;D({target:[oe.target[0]+(ke.target[0]-oe.target[0])*Z,oe.target[1]+(ke.target[1]-oe.target[1])*Z,oe.target[2]+(ke.target[2]-oe.target[2])*Z],az:oe.az+(ke.az-oe.az)*Z,el:oe.el+(ke.el-oe.el)*Z,dist:oe.dist+(ke.dist-oe.dist)*Z}),B>=1&&(f=null)}else l.update();_&&_.spinners.forEach(B=>{B.g.rotation.y+=ue*B.speed*(Vi?.2:1)}),i.render(s,r),S.forEach(B=>b(B.el,B.at)),m&&b(m.el,m.at)}}return requestAnimationFrame(ft),{select:ie,step:q,home(){G(K())},spin(ae){l.autoRotate=!!ae&&!Vi},showLabels(ae){t.hidden=!ae},onUser(ae){E=ae},debug:{camera:r,controls:l,uniforms:h,scene:s,pose:z,renderer:i}}}function Wu(){let n=document.getElementById("mdlStage"),e=document.getElementById("mdlCanvas"),t=document.getElementById("mdlLabels");if(!n)return;let i=null;try{i=y_(n,e,t)}catch(s){console.error(s),i=null}document.documentElement.classList.add(i?"has-model":"no-model"),window.HAUSE_MODEL={engine:i,systems:fc,ui:Gu({systems:fc,engine:i,reduce:Vi})}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Wu):Wu();})();
