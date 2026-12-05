/* HAUSE teaching model. Built from hause/src/model with esbuild + three.js. Do not edit by hand. */
(()=>{var Ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mc=0,Sl=1,gc=2;var cr=1,_c=2,Ss=3,Ai=0,ln=1,Zt=2,Kn=0,Ms=1,Ts=2,Ml=3,Tl=4,yc=5;var Gi=100,xc=101,vc=102,wc=103,bc=104,Sc=200,Mc=201,Tc=202,Ec=203,El=204,Al=205,Ac=206,Rc=207,Cc=208,Ic=209,Pc=210,Lc=211,Dc=212,Nc=213,Uc=214,jr=0,Qr=1,ea=2,ps=3,ta=4,na=5,ia=6,sa=7,Da=0,Fc=1,Oc=2,kn=0,Rl=1,Cl=2,Il=3,Pl=4,Ll=5,Dl=6,Nl=7;var Ul=300,Ri=301,Wi=302,Na=303,Ua=304,ur=306,ra=1e3,qn=1001,aa=1002,Gt=1003,kc=1004;var dr=1005;var Yt=1006,Fa=1007;var Ci=1008;var mn=1009,Fl=1010,Ol=1011,Es=1012,Oa=1013,Bn=1014,zn=1015,Vn=1016,ka=1017,Ba=1018,As=1020,kl=35902,Bl=35899,zl=1021,Vl=1022,Rn=1023,Yn=1026,Ii=1027,Hl=1028,za=1029,Pi=1030,Va=1031;var Ha=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,$a=37496,Ka=37488,Ja=37489,_r=37490,ja=37491,Qa=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,ho=37818,co=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,_o=36283,yo=36284,yr=36285,xo=36286;var Gs=2300,oa=2301,Kr=2302,ml=2303,gl=2400,_l=2401,yl=2402;var Bc=3200;var vo=0,zc=1,ai="",wn="srgb",Ws="srgb-linear",Xs="linear",yt="srgb";var Jr=7680;var Vc=519,Hc=512,Gc=513,Wc=514,wo=515,Xc=516,qc=517,bo=518,Yc=519,Zc=35044;var Gl="300 es",Un=2e3,ms=2001;function yd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $c(){let n=qs("canvas");return n.style.display="block",n}var Vh={},gs=null;function Wl(...n){let e="THREE."+n.shift();gs?gs("log",e,...n):console.log(e,...n)}function Kc(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=Kc(n);let e="THREE."+n.shift();if(gs)gs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Kc(n);let e="THREE."+n.shift();if(gs)gs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zi(...n){let e=n.join(" ");e in Vh||(Vh[e]=!0,He(...n))}function Jc(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jc={[jr]:Qr,[ea]:ia,[ta]:sa,[ps]:na,[Qr]:jr,[ia]:ea,[sa]:ta,[na]:ps},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Vs=Math.PI/180,_s=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Xl(n,e){return(n%e+e)%e}function vd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wd(n,e,t){return n!==e?(t-n)/(e-n):0}function Hs(n,e,t){return(1-t)*n+t*e}function bd(n,e,t,i){return Hs(n,e,1-Math.exp(-t*i))}function Sd(n,e=1){return e-Math.abs(Xl(n,e*2)-e)}function Md(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Td(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ed(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ad(n,e){return n+Math.random()*(e-n)}function Rd(n){return n*(.5-Math.random())}function Cd(n){n!==void 0&&(Hh=n);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(n){return n*Vs}function Pd(n){return n*_s}function Ld(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Dd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Nd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ud(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),f=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),m=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*u,l*d,o*h);break;case"YZY":n.set(l*d,o*f,l*u,o*h);break;case"ZXZ":n.set(l*u,l*d,o*f,o*h);break;case"XZX":n.set(o*f,l*_,l*m,o*h);break;case"YXY":n.set(l*m,o*f,l*_,o*h);break;case"ZYZ":n.set(l*_,l*m,o*f,o*h);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ql={DEG2RAD:Vs,RAD2DEG:_s,generateUUID:Rs,clamp:at,euclideanModulo:Xl,mapLinear:vd,inverseLerp:wd,lerp:Hs,damp:bd,pingpong:Sd,smoothstep:Md,smootherstep:Td,randInt:Ed,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Nd,setQuaternionFromProperEuler:Ud,normalize:an,denormalize:ds},Jl=class Jl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jl.prototype.isVector2=!0;var $e=Jl,on=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(u!==b||l!==d||h!==m||f!==_){let g=l*d+h*m+f*_+u*b;g<0&&(d=-d,m=-m,_=-_,b=-b,g=-g);let p=1-o;if(g<.9995){let R=Math.acos(g),N=Math.sin(R);p=Math.sin(p*R)/N,o=Math.sin(o*R)/N,l=l*p+d*o,h=h*p+m*o,f=f*p+_*o,u=u*p+b*o}else{l=l*p+d*o,h=h*p+m*o,f=f*p+_*o,u=u*p+b*o;let R=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=R,h*=R,f*=R,u*=R}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],f=i[s+3],u=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+f*u+l*m-h*d,e[t+1]=l*_+f*d+h*u-o*m,e[t+2]=h*_+f*m+o*d-l*u,e[t+3]=f*_-o*u-l*d-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(s/2),u=o(r/2),d=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*f*u+h*m*_,this._y=h*m*u-d*f*_,this._z=h*f*_+d*m*u,this._w=h*f*u-d*m*_;break;case"YXZ":this._x=d*f*u+h*m*_,this._y=h*m*u-d*f*_,this._z=h*f*_-d*m*u,this._w=h*f*u+d*m*_;break;case"ZXY":this._x=d*f*u-h*m*_,this._y=h*m*u+d*f*_,this._z=h*f*_+d*m*u,this._w=h*f*u-d*m*_;break;case"ZYX":this._x=d*f*u-h*m*_,this._y=h*m*u+d*f*_,this._z=h*f*_-d*m*u,this._w=h*f*u+d*m*_;break;case"YZX":this._x=d*f*u+h*m*_,this._y=h*m*u+d*f*_,this._z=h*f*_-d*m*u,this._w=h*f*u-d*m*_;break;case"XZY":this._x=d*f*u-h*m*_,this._y=h*m*u-d*f*_,this._z=h*f*_+d*m*u,this._w=h*f*u+d*m*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],u=t[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(f-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-i*h,this._z=r*f+a*h+i*l-s*o,this._w=a*f-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jl=class jl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),f=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*f,this.y=i+l*f+o*h-r*u,this.z=s+l*u+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jl.prototype.isVector3=!0;var B=jl,Yo=new B,Gh=new on,Ql=class Ql{constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],m=i[5],_=i[8],b=s[0],g=s[3],p=s[6],R=s[1],N=s[4],S=s[7],A=s[2],v=s[5],C=s[8];return r[0]=a*b+o*R+l*A,r[3]=a*g+o*N+l*v,r[6]=a*p+o*S+l*C,r[1]=h*b+f*R+u*A,r[4]=h*g+f*N+u*v,r[7]=h*p+f*S+u*C,r[2]=d*b+m*R+_*A,r[5]=d*g+m*N+_*v,r[8]=d*p+m*S+_*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*r*f+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],u=f*a-o*h,d=o*l-f*r,m=h*r-a*l,_=t*u+i*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=u*b,e[1]=(s*h-f*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(f*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(i*l-h*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ql.prototype.isMatrix3=!0;var Ye=Ql,Zo=new Ye,Wh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:Xs,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var ct=Fd();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qi,la=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qi===void 0&&(Qi=qs("canvas")),Qi.width=e.width,Qi.height=e.height;let s=Qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ri(t[i]/255)*255):t[i]=ri(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Od=0,ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?la.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var kd=0,Ko=new B,fn=class n extends Fn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qn,s=qn,r=Yt,a=Ci,o=Rn,l=mn,h=n.DEFAULT_ANISOTROPY,f=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Rs(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ra:e.x=e.x-Math.floor(e.x);break;case qn:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ra:e.y=e.y-Math.floor(e.y);break;case qn:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ul;fn.DEFAULT_ANISOTROPY=1;var eh=class eh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],f=l[4],u=l[8],d=l[1],m=l[5],_=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+b)<.1&&Math.abs(_+g)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(h+1)/2,S=(m+1)/2,A=(p+1)/2,v=(f+d)/4,C=(u+b)/4,y=(_+g)/4;return N>S&&N>A?N<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(N),s=v/i,r=C/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=v/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=C/r,s=y/r),this.set(i,s,r,t),this}let R=Math.sqrt((g-_)*(g-_)+(u-b)*(u-b)+(d-f)*(d-f));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(u-b)/R,this.z=(d-f)/R,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;var Pt=eh,ha=class extends Fn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new fn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends ha{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ys=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var La=class La{constructor(e,t,i,s,r,a,o,l,h,f,u,d,m,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,f,u,d,m,_,b,g)}set(e,t,i,s,r,a,o,l,h,f,u,d,m,_,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=u,p[14]=d,p[3]=m,p[7]=_,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),a=1/es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*f,m=a*u,_=o*f,b=o*u;t[0]=l*f,t[4]=-l*u,t[8]=h,t[1]=m+_*h,t[5]=d-b*h,t[9]=-o*l,t[2]=b-d*h,t[6]=_+m*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*f,m=l*u,_=h*f,b=h*u;t[0]=d+b*o,t[4]=_*o-m,t[8]=a*h,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=m*o-_,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*f,m=l*u,_=h*f,b=h*u;t[0]=d-b*o,t[4]=-a*u,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*f,t[9]=b-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*f,m=a*u,_=o*f,b=o*u;t[0]=l*f,t[4]=_*h-m,t[8]=d*h+b,t[1]=l*u,t[5]=b*h+d,t[9]=m*h-_,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*h,_=o*l,b=o*h;t[0]=l*f,t[4]=b-d*u,t[8]=_*u+m,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=m*u+_,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,m=a*h,_=o*l,b=o*h;t[0]=l*f,t[4]=-u,t[8]=h*f,t[1]=d*u+b,t[5]=a*f,t[9]=m*u-_,t[2]=_*u-m,t[6]=o*f,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bd,e,zd)}lookAt(e,t,i){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),ui.crossVectors(i,xn),ui.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),ui.crossVectors(i,xn)),ui.normalize(),Ar.crossVectors(xn,ui),s[0]=ui.x,s[4]=Ar.x,s[8]=xn.x,s[1]=ui.y,s[5]=Ar.y,s[9]=xn.y,s[2]=ui.z,s[6]=Ar.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],m=i[13],_=i[2],b=i[6],g=i[10],p=i[14],R=i[3],N=i[7],S=i[11],A=i[15],v=s[0],C=s[4],y=s[8],E=s[12],D=s[1],L=s[5],V=s[9],X=s[13],U=s[2],q=s[6],ne=s[10],ee=s[14],ue=s[3],Z=s[7],le=s[11],se=s[15];return r[0]=a*v+o*D+l*U+h*ue,r[4]=a*C+o*L+l*q+h*Z,r[8]=a*y+o*V+l*ne+h*le,r[12]=a*E+o*X+l*ee+h*se,r[1]=f*v+u*D+d*U+m*ue,r[5]=f*C+u*L+d*q+m*Z,r[9]=f*y+u*V+d*ne+m*le,r[13]=f*E+u*X+d*ee+m*se,r[2]=_*v+b*D+g*U+p*ue,r[6]=_*C+b*L+g*q+p*Z,r[10]=_*y+b*V+g*ne+p*le,r[14]=_*E+b*X+g*ee+p*se,r[3]=R*v+N*D+S*U+A*ue,r[7]=R*C+N*L+S*q+A*Z,r[11]=R*y+N*V+S*ne+A*le,r[15]=R*E+N*X+S*ee+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],u=e[6],d=e[10],m=e[14],_=e[3],b=e[7],g=e[11],p=e[15],R=l*m-h*d,N=o*m-h*u,S=o*d-l*u,A=a*m-h*f,v=a*d-l*f,C=a*u-o*f;return t*(b*R-g*N+p*S)-i*(_*R-g*A+p*v)+s*(_*N-b*A+p*C)-r*(_*S-b*v+g*C)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-i*(r*f-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],u=e[9],d=e[10],m=e[11],_=e[12],b=e[13],g=e[14],p=e[15],R=t*o-i*a,N=t*l-s*a,S=t*h-r*a,A=i*l-s*o,v=i*h-r*o,C=s*h-r*l,y=f*b-u*_,E=f*g-d*_,D=f*p-m*_,L=u*g-d*b,V=u*p-m*b,X=d*p-m*g,U=R*X-N*V+S*L+A*D-v*E+C*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/U;return e[0]=(o*X-l*V+h*L)*q,e[1]=(s*V-i*X-r*L)*q,e[2]=(b*C-g*v+p*A)*q,e[3]=(d*v-u*C-m*A)*q,e[4]=(l*D-a*X-h*E)*q,e[5]=(t*X-s*D+r*E)*q,e[6]=(g*S-_*C-p*N)*q,e[7]=(f*C-d*S+m*N)*q,e[8]=(a*V-o*D+h*y)*q,e[9]=(i*D-t*V-r*y)*q,e[10]=(_*v-b*S+p*R)*q,e[11]=(u*S-f*v-m*R)*q,e[12]=(o*E-a*L-l*y)*q,e[13]=(t*L-i*E+s*y)*q,e[14]=(b*N-_*A-g*R)*q,e[15]=(f*A-u*N+d*R)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,f=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+i,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,f=a+a,u=o+o,d=r*h,m=r*f,_=r*u,b=a*f,g=a*u,p=o*u,R=l*h,N=l*f,S=l*u,A=i.x,v=i.y,C=i.z;return s[0]=(1-(b+p))*A,s[1]=(m+S)*A,s[2]=(_-N)*A,s[3]=0,s[4]=(m-S)*v,s[5]=(1-(d+p))*v,s[6]=(g+R)*v,s[7]=0,s[8]=(_+N)*C,s[9]=(g-R)*C,s[10]=(1-(d+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let h=1/a,f=1/o,u=1/l;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Un,l=!1){let h=this.elements,f=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Un)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ms)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un,l=!1){let h=this.elements,f=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Un)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===ms)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=_,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};La.prototype.isMatrix4=!0;var xt=La,es=new B,Ln=new xt,Bd=new B(0,0,0),zd=new B(1,1,1),ui=new B,Ar=new B,xn=new B,qh=new xt,Yh=new on,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vd=0,Zh=new B,ts=new on,ei=new xt,Rr=new B,Fs=new B,Hd=new B,Gd=new on,$h=new B(1,0,0),Kh=new B(0,1,0),Jh=new B(0,0,1),jh={type:"added"},Wd={type:"removed"},ns={type:"childadded",child:null},Jo={type:"childremoved",child:null},Wt=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new On,i=new on,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ye}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(Jh,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(Jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rr.copy(e):Rr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Fs,Rr,this.up):ei.lookAt(Rr,Fs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(ei),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jh),ns.child=e,this.dispatchEvent(ns),ns.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wd),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jh),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wt.DEFAULT_UP=new B(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(h,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,_=.005;h.inputState.pinching&&d>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function jo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Xl(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=jo(a,r,e+1/3),this.g=jo(a,r,e),this.b=jo(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=Qc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return ct.workingToColorSpace(Qt.copy(this),e),Math.round(at(Qt.r*255,0,255))*65536+Math.round(at(Qt.g*255,0,255))*256+Math.round(at(Qt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=wn){ct.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Cr);let i=Hs(di.h,Cr.h,t),s=Hs(di.s,Cr.s,t),r=Hs(di.l,Cr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Qe;Qe.NAMES=Qc;var $s=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new B,ti=new B,Qo=new B,ni=new B,is=new B,ss=new B,Qh=new B,el=new B,tl=new B,nl=new B,il=new Pt,sl=new Pt,rl=new Pt,gi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),ti.subVectors(i,t),Qo.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(ti),l=Dn.dot(Qo),h=ti.dot(ti),f=ti.dot(Qo),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(h*l-o*f)*d,_=(a*f-o*l)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,i),rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(il,r.x),a.addScaledVector(sl,r.y),a.addScaledVector(rl,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ti.subVectors(e,t),Dn.cross(ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Dn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,i),ss.subVectors(r,i),el.subVectors(e,i);let l=is.dot(el),h=ss.dot(el);if(l<=0&&h<=0)return t.copy(i);tl.subVectors(e,s);let f=is.dot(tl),u=ss.dot(tl);if(f>=0&&u<=f)return t.copy(s);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(is,a);nl.subVectors(e,r);let m=is.dot(nl),_=ss.dot(nl);if(_>=0&&m<=_)return t.copy(r);let b=m*h-l*_;if(b<=0&&h>=0&&_<=0)return o=h/(h-_),t.copy(i).addScaledVector(ss,o);let g=f*_-m*u;if(g<=0&&u-f>=0&&m-_>=0)return Qh.subVectors(r,s),o=(u-f)/(u-f+(m-_)),t.copy(s).addScaledVector(Qh,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(i).addScaledVector(is,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Pr.subVectors(this.max,Os),rs.subVectors(e.a,Os),as.subVectors(e.b,Os),os.subVectors(e.c,Os),fi.subVectors(as,rs),pi.subVectors(os,as),Fi.subVectors(rs,os);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Fi.z,Fi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Fi.z,0,-Fi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Fi.y,Fi.x,0];return!al(t,rs,as,os,Pr)||(t=[1,0,0,0,1,0,0,0,1],!al(t,rs,as,os,Pr))?!1:(Lr.crossVectors(fi,pi),t=[Lr.x,Lr.y,Lr.z],al(t,rs,as,os,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new B,new B,new B,new B,new B,new B,new B,new B],Nn=new B,Ir=new _i,rs=new B,as=new B,os=new B,fi=new B,pi=new B,Fi=new B,Os=new B,Pr=new B,Lr=new B,Oi=new B;function al(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Oi.fromArray(n,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),h=t.dot(Oi),f=i.dot(Oi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var kt=new B,Dr=new $e,qd=0,En=class extends Fn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ks=class extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Js=class extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}},Yd=new _i,ks=new B,ol=new B,yi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Yd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(ol)),this.expandByPoint(ks.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zd=0,Tn=new xt,ll=new Wt,ls=new B,vn=new _i,Bs=new _i,Ht=new B,Lt=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?Js:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,i){return Tn.makeTranslation(e,t,i),this.applyMatrix4(Tn),this}scale(e,t,i){return Tn.makeScale(e,t,i),this.applyMatrix4(Tn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(vn.min,Bs.min),vn.expandByPoint(Ht),Ht.addVectors(vn.max,Bs.max),vn.expandByPoint(Ht)):(vn.expandByPoint(Bs.min),vn.expandByPoint(Bs.max))}vn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Ht.fromBufferAttribute(o,h),l&&(ls.fromBufferAttribute(e,h),Ht.add(ls)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new B,l[y]=new B;let h=new B,f=new B,u=new B,d=new $e,m=new $e,_=new $e,b=new B,g=new B;function p(y,E,D){h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,D),f.sub(h),u.sub(h),m.sub(d),_.sub(d);let L=1/(m.x*_.y-_.x*m.y);isFinite(L)&&(b.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(L),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(L),o[y].add(b),o[E].add(b),o[D].add(b),l[y].add(g),l[E].add(g),l[D].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let y=0,E=R.length;y<E;++y){let D=R[y],L=D.start,V=D.count;for(let X=L,U=L+V;X<U;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let N=new B,S=new B,A=new B,v=new B;function C(y){A.fromBufferAttribute(s,y),v.copy(A);let E=o[y];N.copy(E),N.sub(A.multiplyScalar(A.dot(E))).normalize(),S.crossVectors(v,E);let L=S.dot(l[y])<0?-1:1;a.setXYZW(y,N.x,N.y,N.z,L)}for(let y=0,E=R.length;y<E;++y){let D=R[y],L=D.start,V=D.count;for(let X=L,U=L+V;X<U;X+=3)C(e.getX(X+0)),C(e.getX(X+1)),C(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,h=new B,f=new B,u=new B;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,g),o.add(f),l.add(f),h.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,u=o.normalized,d=new h.constructor(l.length*f),m=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*f;for(let p=0;p<f;p++)d[_++]=h[m++]}return new En(d,f,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,u=h.length;f<u;f++){let d=h[f],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new B,$d=new B,Kd=new Ye,qt=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hl.subVectors(i,t).cross($d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kd.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jd=0,Zn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Ms,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Al,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new qt().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var si=new B,cl=new B,Nr=new B,Ur=new B,xi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cl.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Ur.dot(this.direction),l=-Ur.dot(Nr),h=Ur.lengthSq(),f=Math.abs(1-a*a),u,d,m,_;if(f>0)if(u=a*l-o,d=a*o-l,_=r*f,u>=0)if(d>=-_)if(d<=_){let b=1/f;u*=b,d*=b,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cl).addScaledVector(Nr,d),m}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,u=e.x-a.x,d=e.y-a.y,m=e.z-a.z,_=t.x-a.x,b=t.y-a.y,g=t.z-a.z,p=i.x-a.x,R=i.y-a.y,N=i.z-a.z,S=Math.abs(l),A=Math.abs(h),v=Math.abs(f),C,y,E,D,L,V,X,U,q,ne,ee,ue;if(S>=A&&S>=v?(E=l,V=u,q=_,ue=p,l>=0?(C=h,y=f,D=d,L=m,X=b,U=g,ne=R,ee=N):(C=f,y=h,D=m,L=d,X=g,U=b,ne=N,ee=R)):A>=v?(E=h,V=d,q=b,ue=R,h>=0?(C=f,y=l,D=m,L=u,X=g,U=_,ne=N,ee=p):(C=l,y=f,D=u,L=m,X=_,U=g,ne=p,ee=N)):(E=f,V=m,q=g,ue=N,f>=0?(C=l,y=h,D=u,L=d,X=_,U=b,ne=p,ee=R):(C=h,y=l,D=d,L=u,X=b,U=_,ne=R,ee=p)),E===0)return null;let Z=C/E,le=y/E,se=1/E,ze=D-Z*V,Re=L-le*V,it=X-Z*q,Ze=U-le*q,We=ne-Z*ue,Q=ee-le*ue,ae=We*Ze-Q*it,be=ze*Q-Re*We,Oe=it*Re-Ze*ze;if(s){if(ae<0||be<0||Oe<0)return null}else if((ae<0||be<0||Oe<0)&&(ae>0||be>0||Oe>0))return null;let ve=ae+be+Oe;if(ve===0)return null;let Ke=se*(ae*V+be*q+Oe*ue);return(ve>0?Ke<0:Ke>0)?null:this.at(Ke/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Da,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ec=new xt,ki=new xi,Fr=new yi,tc=new B,Or=new B,kr=new B,Br=new B,ul=new B,zr=new B,nc=new B,Vr=new B,Ut=class extends Wt{constructor(e=new Lt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let f=o[l],u=r[l];f!==0&&(ul.fromBufferAttribute(u,e),a?zr.addScaledVector(ul,f):zr.addScaledVector(ul.sub(t),f))}t.add(zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Fr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Fr,tc)===null||ki.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(r).invert(),ki.copy(e.ray).applyMatrix4(ec),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let g=d[_],p=a[g.materialIndex],R=Math.max(g.start,m.start),N=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=R,A=N;S<A;S+=3){let v=o.getX(S),C=o.getX(S+1),y=o.getX(S+2);s=Hr(this,p,e,i,h,f,u,v,C,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let R=o.getX(g),N=o.getX(g+1),S=o.getX(g+2);s=Hr(this,a,e,i,h,f,u,R,N,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=d.length;_<b;_++){let g=d[_],p=a[g.materialIndex],R=Math.max(g.start,m.start),N=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=R,A=N;S<A;S+=3){let v=S,C=S+1,y=S+2;s=Hr(this,p,e,i,h,f,u,v,C,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let R=g,N=g+1,S=g+2;s=Hr(this,a,e,i,h,f,u,R,N,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jd(n,e,t,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ai,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Vr);return h<t.near||h>t.far?null:{distance:h,point:Vr.clone(),object:n}}function Hr(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,Or),n.getVertexPosition(l,kr),n.getVertexPosition(h,Br);let f=jd(n,e,t,i,Or,kr,Br,nc);if(f){let u=new B;gi.getBarycoord(nc,Or,kr,Br,u),s&&(f.uv=gi.getInterpolatedAttribute(s,o,l,h,u,new $e)),r&&(f.uv1=gi.getInterpolatedAttribute(r,o,l,h,u,new $e)),a&&(f.normal=gi.getInterpolatedAttribute(a,o,l,h,u,new B),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new B,materialIndex:0};gi.getNormal(Or,kr,Br,d.normal),f.face=d,f.barycoord=u}return f}var ua=class extends fn{constructor(e=null,t=1,i=1,s,r,a,o,l,h=Gt,f=Gt,u,d){super(null,a,o,l,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=new yi,Qd=new $e(.5,.5),Gr=new B,vs=class{constructor(e=new qt,t=new qt,i=new qt,s=new qt,r=new qt,a=new qt){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],f=r[4],u=r[5],d=r[6],m=r[7],_=r[8],b=r[9],g=r[10],p=r[11],R=r[12],N=r[13],S=r[14],A=r[15];if(s[0].setComponents(h-a,m-f,p-_,A-R).normalize(),s[1].setComponents(h+a,m+f,p+_,A+R).normalize(),s[2].setComponents(h+o,m+u,p+b,A+N).normalize(),s[3].setComponents(h-o,m-u,p-b,A-N).normalize(),i)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(h-l,m-d,p-g,A-S).normalize();else if(s[4].setComponents(h-l,m-d,p-g,A-S).normalize(),t===Un)s[5].setComponents(h+l,m+d,p+g,A+S).normalize();else if(t===ms)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=Qd.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $n=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new B,fa=new B,ic=new xt,zs=new xi,Wr=new yi,dl=new B,sc=new B,js=class extends Wt{constructor(e=new Lt,t=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)da.fromBufferAttribute(t,s-1),fa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=da.distanceTo(fa);e.setAttribute("lineDistance",new nt(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;ic.copy(s).invert(),zs.copy(e.ray).applyMatrix4(ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let b=m,g=_-1;b<g;b+=h){let p=f.getX(b),R=f.getX(b+1),N=Xr(this,e,zs,l,p,R,b);N&&t.push(N)}if(this.isLineLoop){let b=f.getX(_-1),g=f.getX(m),p=Xr(this,e,zs,l,b,g,_-1);p&&t.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let b=m,g=_-1;b<g;b+=h){let p=Xr(this,e,zs,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Xr(this,e,zs,l,_-1,m,_-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xr(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(da.fromBufferAttribute(o,s),fa.fromBufferAttribute(o,r),t.distanceSqToSegment(da,fa,dl,sc)>i)return;dl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(dl);if(!(h<e.near||h>e.far))return{distance:h,point:sc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var rc=new B,ac=new B,Vi=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rc.fromBufferAttribute(t,s),ac.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rc.distanceTo(ac);e.setAttribute("lineDistance",new nt(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qs=class extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pa=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oc=new xt,xl=new xi,qr=new yi,Yr=new B,er=class extends Wt{constructor(e=new Lt,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;oc.copy(s).invert(),xl.copy(e.ray).applyMatrix4(oc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,b=m;_<b;_++){let g=h.getX(_);Yr.fromBufferAttribute(u,g),lc(Yr,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,b=m;_<b;_++)Yr.fromBufferAttribute(u,_),lc(Yr,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lc(n,e,t,i,s,r,a){let o=xl.distanceSqToPoint(n);if(o<t){let l=new B;xl.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends fn{constructor(e=[],t=Ri,i,s,r,a,o,l,h,f){super(e,t,i,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var vi=class extends fn{constructor(e,t,i=Bn,s,r,a,o=Gt,l=Gt,h,f=Yn,u=1){if(f!==Yn&&f!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends vi{constructor(e,t=Bn,i=Ri,s,r,a=Gt,o=Gt,l,h=Yn){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ws=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],u=[],d=0,m=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(u,2));function _(b,g,p,R,N,S,A,v,C,y,E){let D=S/C,L=A/y,V=S/2,X=A/2,U=v/2,q=C+1,ne=y+1,ee=0,ue=0,Z=new B;for(let le=0;le<ne;le++){let se=le*L-X;for(let ze=0;ze<q;ze++){let Re=ze*D-V;Z[b]=Re*R,Z[g]=se*N,Z[p]=U,h.push(Z.x,Z.y,Z.z),Z[b]=0,Z[g]=0,Z[p]=v>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(ze/C),u.push(1-le/y),ee+=1}}for(let le=0;le<y;le++)for(let se=0;se<C;se++){let ze=d+se+q*le,Re=d+se+q*(le+1),it=d+(se+1)+q*(le+1),Ze=d+(se+1)+q*le;l.push(ze,Re,Ze),l.push(Re,it,Ze),ue+=6}o.addGroup(m,ue,E),m+=ue,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hi=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,f=l+1,u=e/o,d=t/l,m=[],_=[],b=[],g=[];for(let p=0;p<f;p++){let R=p*d-a;for(let N=0;N<h;N++){let S=N*u-r;_.push(S,-R,0),b.push(0,0,1),g.push(N/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<o;R++){let N=R+h*p,S=R+h*(p+1),A=R+1+h*(p+1),v=R+1+h*p;m.push(N,S,v),m.push(S,A,v)}this.setIndex(m),this.setAttribute("position",new nt(_,3)),this.setAttribute("normal",new nt(b,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Xi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(hc(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=Xi(n[t]);for(let s in i)e[s]=i[s]}return e}function hc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ef(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var eu={clone:Xi,merge:sn},tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ga=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ir=class extends Zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Da,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ya=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends wi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _l:r=e,o=2*t-i;break;case yl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _l:a=e,l=2*i-t;break;case yl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(i-t)/(s-t),b=_*_,g=b*_,p=-d*g+2*d*b-d*_,R=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*_+1,N=(-1-m)*g+(1.5+m)*b+.5*_,S=m*g-m*b;for(let A=0;A!==o;++A)r[A]=p*a[f+A]+R*a[h+A]+N*a[l+A]+S*a[u+A];return r}},va=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(s-t),u=1-f;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*f;return r}},wa=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ba=class extends wi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let _=(i-t)/(s-t),b=1-_;for(let g=0;g!==o;++g)r[g]=a[h+g]*b+a[l+g]*_;return r}let d=o*2,m=e-1;for(let _=0;_!==o;++_){let b=a[h+_],g=a[l+_],p=m*d+_*2,R=u[p],N=u[p+1],S=e*d+_*2,A=f[S],v=f[S+1],C=rf(i,t,R,A,s);r[_]=tu(C,b,N,v,g)}return r}};function tu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function sf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function rf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=tu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=sf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),fl(e.settings)&&(i.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case Kr:t=this.InterpolantFactoryMethodSmooth;break;case ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Kr;case this.InterpolantFactoryMethodBezier:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;fl(this.settings)&&(cc(this.settings.inTangents,e),cc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){qe("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let _=0;_!==i;++_){let b=t[u+_];if(b!==t[d+_]||b!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=oa;var bi=class extends bn{constructor(e,t,i){super(e,t,i)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Gs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Sa.prototype.ValueTypeName="color";var Ma=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Ma.prototype.ValueTypeName="number";var Ta=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)on.slerpFlat(r,0,a,h-o,a,h,l);return r}},sr=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends bn{constructor(e,t,i){super(e,t,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Gs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends bn{constructor(e,t,i,s){super(e,t,i,s)}};Ea.prototype.ValueTypeName="vector";var Aa=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let m=h[u],_=h[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nu=new Aa,Ra=class{constructor(e){this.manager=e!==void 0?e:nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ar=class extends rr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pl=new xt,uc=new B,dc=new B,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(uc),dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zr=new B,$r=new on,Xn=new B,or=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zr,$r,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,$r,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zr,$r,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,$r,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new B,fc=new $e,pc=new $e,en=class extends or{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bs=class extends or{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends Ca{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new vl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=-90,us=1,Ia=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(cs,us,e,t);s.layers=this.layers,this.add(s);let r=new en(cs,us,e,t);r.layers=this.layers,this.add(r);let a=new en(cs,us,e,t);a.layers=this.layers,this.add(a);let o=new en(cs,us,e,t);o.layers=this.layers,this.add(o);let l=new en(cs,us,e,t);l.layers=this.layers,this.add(l);let h=new en(cs,us,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ms)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Pa=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zl="\\[\\]\\.:\\/",af=new RegExp("["+Zl+"]","g"),$l="[^"+Zl+"]",of="[^"+Zl.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",$l),hf=/(WCOD+)?/.source.replace("WCOD",of),cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),df=new RegExp("^"+lf+hf+cf+uf+"$"),ff=["material","materials","bones","map"],wl=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){let t=df.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ff.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=wl;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var Mi=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var th=class th{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};th.prototype.isMatrix2=!0;var bl=th;var hr=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Kl(n,e,t,i){let s=pf(i);switch(t){case zl:return n*e;case Hl:return n*e/s.components*s.byteLength;case za:return n*e/s.components*s.byteLength;case Pi:return n*e*2/s.components*s.byteLength;case Va:return n*e*2/s.components*s.byteLength;case Vl:return n*e*3/s.components*s.byteLength;case Rn:return n*e*4/s.components*s.byteLength;case Ha:return n*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(n,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case Za:case Ka:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:case _r:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case co:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _o:case yo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yr:case xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pf(n){switch(n){case mn:case Fl:return{byteLength:1,components:1};case Es:case Ol:case Vn:return{byteLength:2,components:1};case ka:case Ba:return{byteLength:2,components:4};case Bn:case Oa:case zn:return{byteLength:4,components:1};case kl:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Mu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gf(n){let e=new WeakMap;function t(o,l){let h=o.array,f=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),o.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let f=l.array,u=l.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<u.length;m++){let _=u[d],b=u[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++d,u[d]=b)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let b=u[m];n.bufferSubData(h,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var _f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,gp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:_f,alphahash_pars_fragment:yf,alphamap_fragment:xf,alphamap_pars_fragment:vf,alphatest_fragment:wf,alphatest_pars_fragment:bf,aomap_fragment:Sf,aomap_pars_fragment:Mf,batching_pars_vertex:Tf,batching_vertex:Ef,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:If,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:kf,color_vertex:Bf,common:zf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:$f,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:hp,envmap_vertex:Qf,fog_vertex:ep,fog_pars_vertex:tp,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:cp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:_p,lights_fragment_end:yp,lightprobes_pars_fragment:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Sp,map_fragment:Mp,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:kp,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:$p,dithering_pars_fragment:Kp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:cm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:ym,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:wm,cube_frag:bm,depth_vert:Sm,depth_frag:Mm,distance_vert:Tm,distance_frag:Em,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:$m,sprite_frag:Km},we={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},jn={basic:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:sn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:sn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Qe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:sn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:sn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:sn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:sn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:sn([we.common,we.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:sn([we.lights,we.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};jn.physical={uniforms:sn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var So={r:0,b:0,g:0},Jm=new xt,Tu=new Ye;Tu.set(-1,0,0,0,1,0,0,0,1);function jm(n,e,t,i,s,r){let a=new Qe(0),o=s===!0?0:1,l,h,f=null,u=0,d=null;function m(R){let N=R.isScene===!0?R.background:null;if(N&&N.isTexture){let S=R.backgroundBlurriness>0;N=e.get(N,S)}return N}function _(R){let N=!1,S=m(R);S===null?g(a,o):S&&S.isColor&&(g(S,1),N=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(R,N){let S=m(N);S&&(S.isCubeTexture||S.mapping===ur)?(h===void 0&&(h=new Ut(new ws(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Xi(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,v,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(N.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Tu),h.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,(f!==S||u!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,d=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ut(new Hi(2,2),new nn({name:"BackgroundMaterial",uniforms:Xi(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,l.material.toneMapped=ct.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function g(R,N){R.getRGB(So,Yl(n)),t.buffers.color.setClear(So.r,So.g,So.b,N,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,N=1){a.set(R),o=N,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,g(a,o)},render:_,addToRenderList:b,dispose:p}}function Qm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,V,X,U,q){let ne=!1,ee=u(L,U,X,V);r!==ee&&(r=ee,h(r.object)),ne=m(L,U,X,q),ne&&_(L,U,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,S(L,V,X,U),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function u(L,V,X,U){let q=U.wireframe===!0,ne=i[V.id];ne===void 0&&(ne={},i[V.id]=ne);let ee=L.isInstancedMesh===!0?L.id:0,ue=ne[ee];ue===void 0&&(ue={},ne[ee]=ue);let Z=ue[X.id];Z===void 0&&(Z={},ue[X.id]=Z);let le=Z[q];return le===void 0&&(le=d(l()),Z[q]=le),le}function d(L){let V=[],X=[],U=[];for(let q=0;q<t;q++)V[q]=0,X[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:U,object:L,attributes:{},index:null}}function m(L,V,X,U){let q=r.attributes,ne=V.attributes,ee=0,ue=X.getAttributes();for(let Z in ue)if(ue[Z].location>=0){let se=q[Z],ze=ne[Z];if(ze===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ze=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ze=L.instanceColor)),se===void 0||se.attribute!==ze||ze&&se.data!==ze.data)return!0;ee++}return r.attributesNum!==ee||r.index!==U}function _(L,V,X,U){let q={},ne=V.attributes,ee=0,ue=X.getAttributes();for(let Z in ue)if(ue[Z].location>=0){let se=ne[Z];se===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));let ze={};ze.attribute=se,se&&se.data&&(ze.data=se.data),q[Z]=ze,ee++}r.attributes=q,r.attributesNum=ee,r.index=U}function b(){let L=r.newAttributes;for(let V=0,X=L.length;V<X;V++)L[V]=0}function g(L){p(L,0)}function p(L,V){let X=r.newAttributes,U=r.enabledAttributes,q=r.attributeDivisors;X[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),q[L]!==V&&(n.vertexAttribDivisor(L,V),q[L]=V)}function R(){let L=r.newAttributes,V=r.enabledAttributes;for(let X=0,U=V.length;X<U;X++)V[X]!==L[X]&&(n.disableVertexAttribArray(X),V[X]=0)}function N(L,V,X,U,q,ne,ee){ee===!0?n.vertexAttribIPointer(L,V,X,q,ne):n.vertexAttribPointer(L,V,X,U,q,ne)}function S(L,V,X,U){b();let q=U.attributes,ne=X.getAttributes(),ee=V.defaultAttributeValues;for(let ue in ne){let Z=ne[ue];if(Z.location>=0){let le=q[ue];if(le===void 0&&(ue==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),ue==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),le!==void 0){let se=le.normalized,ze=le.itemSize,Re=e.get(le);if(Re===void 0)continue;let it=Re.buffer,Ze=Re.type,We=Re.bytesPerElement,Q=Ze===n.INT||Ze===n.UNSIGNED_INT||le.gpuType===Oa;if(le.isInterleavedBufferAttribute){let ae=le.data,be=ae.stride,Oe=le.offset;if(ae.isInstancedInterleavedBuffer){for(let ve=0;ve<Z.locationSize;ve++)p(Z.location+ve,ae.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ve=0;ve<Z.locationSize;ve++)g(Z.location+ve);n.bindBuffer(n.ARRAY_BUFFER,it);for(let ve=0;ve<Z.locationSize;ve++)N(Z.location+ve,ze/Z.locationSize,Ze,se,be*We,(Oe+ze/Z.locationSize*ve)*We,Q)}else{if(le.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae,le.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ae=0;ae<Z.locationSize;ae++)g(Z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,it);for(let ae=0;ae<Z.locationSize;ae++)N(Z.location+ae,ze/Z.locationSize,Ze,se,ze*We,ze/Z.locationSize*ae*We,Q)}}else if(ee!==void 0){let se=ee[ue];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(Z.location,se);break;case 3:n.vertexAttrib3fv(Z.location,se);break;case 4:n.vertexAttrib4fv(Z.location,se);break;default:n.vertexAttrib1fv(Z.location,se)}}}}R()}function A(){E();for(let L in i){let V=i[L];for(let X in V){let U=V[X];for(let q in U){let ne=U[q];for(let ee in ne)f(ne[ee].object),delete ne[ee];delete U[q]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let V=i[L.id];for(let X in V){let U=V[X];for(let q in U){let ne=U[q];for(let ee in ne)f(ne[ee].object),delete ne[ee];delete U[q]}}delete i[L.id]}function C(L){for(let V in i){let X=i[V];for(let U in X){let q=X[U];if(q[L.id]===void 0)continue;let ne=q[L.id];for(let ee in ne)f(ne[ee].object),delete ne[ee];delete q[L.id]}}}function y(L){for(let V in i){let X=i[V],U=L.isInstancedMesh===!0?L.id:0,q=X[U];if(q!==void 0){for(let ne in q){let ee=q[ne];for(let ue in ee)f(ee[ue].object),delete ee[ue];delete q[ne]}delete X[U],Object.keys(X).length===0&&delete i[V]}}}function E(){D(),a=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:g,disableUnusedAttributes:R}}function e0(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Rn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let y=C===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==mn&&C!==zn&&!y&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(He("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:S,maxSamples:A,samples:v}}function n0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qt,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,m){let _=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!g)r?f(null):h();else{let R=r?0:i,N=R*4,S=p.clippingState||null;l.value=S,S=f(_,d,N,m);for(let A=0;A!==N;++A)S[A]=t[A];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,m,_){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let p=m+b*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<p)&&(g=new Float32Array(p));for(let N=0,S=m;N!==b;++N,S+=4)a.copy(u[N]).applyMatrix4(R,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Is=4,i0=6,s0=20,r0=256,xr=new bs,iu=new Qe,nh=null,ih=0,sh=0,rh=!1,a0=new B,qi=new B,To=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=a0}=r;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,e.scissorTest=!1,Cs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Vn,format:Rn,colorSpace:Ws,depthBuffer:!1},s=su(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=o0(r)),this._blurMaterial=h0(r,e,t),this._ggxMaterial=l0(r,e,t)}return s}_compileMaterial(e){let t=new Ut(new Lt,e);this._renderer.compile(t,xr)}_sceneToCubeUV(e,t,i,s,r){let l=new en(90,1,t,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(iu),u.toneMapping=kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ut(new ws,new An({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,g=b.material,p=!1,R=e.background;R?R.isColor&&(g.color.copy(R),e.background=null,p=!0):(g.color.copy(iu),p=!0);for(let N=0;N<6;N++){let S=N%3;S===0?(l.up.set(0,h[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[N],r.y,r.z)):S===1?(l.up.set(0,0,h[N]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[N],r.z)):(l.up.set(0,h[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[N]));let A=this._cubeSize;Cs(s,S*A,N>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(b,l),u.render(e,l)}u.toneMapping=m,u.autoClear=d,e.background=R}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ri||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Cs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,xr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,h=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(h*h-f*f),d=h*1.25,m=u*d,{_lodMax:_}=this,b=this._sizeLods[i],g=3*b*(i>_-Is?i-_+Is:0),p=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=_-t,Cs(r,g,p,3*b,2*b),s.setRenderTarget(r),s.render(o,xr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,Cs(e,g,p,3*b,2*b),s.setRenderTarget(e),s.render(o,xr)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[s];l.material=o;let h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],u=3*f*(s>this._lodMax-Is?s-this._lodMax+Is:0),d=4*(this._cubeSize-f);Cs(t,u,d,3*f,2*f),a.setRenderTarget(t),a.render(l,xr)}};function o0(n){let e=[],t=[],i=n,s=n-Is+1+i0;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,h=1+o,f=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,d=6,m=3,_=new Float32Array(m*d*u),b=new Float32Array(m*d*u);for(let p=0;p<u;p++){let R=p%3*2/3-1,N=p>2?0:-1,S=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];_.set(S,m*d*p);for(let A=0;A<d;A++){let v=f[A*2]*2-1,C=f[A*2+1]*2-1;p===0?qi.set(1,C,v):p===1?qi.set(-v,1,-C):p===2?qi.set(-v,C,1):p===3?qi.set(-1,C,-v):p===4?qi.set(-v,-1,C):qi.set(v,C,-1),qi.toArray(b,(p*d+A)*m)}}let g=new Lt;g.setAttribute("position",new En(_,m)),g.setAttribute("outputDirection",new En(b,m)),t.push(new Ut(g,null)),i>Is&&i--}return{lodMeshes:t,sizeLods:e}}function su(n,e,t){let i=new pn(n,e,t);return i.texture.mapping=ur,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function l0(n,e,t){return new nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:r0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function h0(n,e,t){return new nn({name:"SphericalGaussianBlur",defines:{SAMPLES:s0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ru(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function au(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ro(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Eo=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Xi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Kn});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Yt),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function c0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Na||m===Ua)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let b=new Eo(_.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",h),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let m=d.mapping,_=m===Na||m===Ua,b=m===Ri||m===Wi;if(_||b){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new To(n)),g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let R=d.image;return _&&R&&R.height>0||b&&R&&l(R)?(i===null&&(i=new To(n)),g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,m){return m===Na?d.mapping=Ri:m===Ua&&(d.mapping=Wi),d}function l(d){let m=0,_=6;for(let b=0;b<_;b++)d[b]!==void 0&&m++;return m===_}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function u0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zi("WebGLRenderer: "+i+" extension not supported."),s}}}function d0(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function h(u){let d=[],m=u.index,_=u.attributes.position,b=0;if(_===void 0)return;if(m!==null){let R=m.array;b=m.version;for(let N=0,S=R.length;N<S;N+=3){let A=R[N+0],v=R[N+1],C=R[N+2];d.push(A,v,v,C,C,A)}}else{let R=_.array;b=_.version;for(let N=0,S=R.length/3-1;N<S;N+=3){let A=N+0,v=N+1,C=N+2;d.push(A,v,v,C,C,A)}}let g=new(_.count>=65535?Js:Ks)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function f(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function f0(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function h(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let b=0;for(let g=0;g<m;g++)b+=d[g];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function p0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function m0(n,e,t){let i=new WeakMap,s=new Pt;function r(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],N=0;m===!0&&(N=1),_===!0&&(N=2),b===!0&&(N=3);let S=o.attributes.position.count*N,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*A*4*u),C=new Ys(v,S,A,u);C.type=zn,C.needsUpdate=!0;let y=N*4;for(let D=0;D<u;D++){let L=g[D],V=p[D],X=R[D],U=S*A*4*D;for(let q=0;q<L.count;q++){let ne=q*y;m===!0&&(s.fromBufferAttribute(L,q),v[U+ne+0]=s.x,v[U+ne+1]=s.y,v[U+ne+2]=s.z,v[U+ne+3]=0),_===!0&&(s.fromBufferAttribute(V,q),v[U+ne+4]=s.x,v[U+ne+5]=s.y,v[U+ne+6]=s.z,v[U+ne+7]=0),b===!0&&(s.fromBufferAttribute(X,q),v[U+ne+8]=s.x,v[U+ne+9]=s.y,v[U+ne+10]=s.z,v[U+ne+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new $e(S,A)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function g0(n,e,t,i,s){let r=new WeakMap;function a(h){let f=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return d}function o(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var _0={[Rl]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function y0(n,e,t,i,s,r){let a=new pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=new Lt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let f=new ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(h,f),d=new bs(-1,1,1,-1,0,1),m=null,_=null,b=!1,g,p=null,R=[],N=!1;this.setSize=function(S,A){a.setSize(S,A),o!==null&&o.setSize(S,A),l!==null&&l.setSize(S,A);for(let v=0;v<R.length;v++){let C=R[v];C.setSize&&C.setSize(S,A)}},this.setEffects=function(S){R=S,N=R.length>0&&R[0].isRenderPass===!0;let A=a.width,v=a.height;R.length>0&&o===null&&(o=new pn(A,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(A,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<R.length;C++){let y=R[C];y.setSize&&y.setSize(A,v)}},this.begin=function(S,A){if(b||S.toneMapping===kn&&R.length===0)return!1;if(p=A,A!==null){let v=A.width,C=A.height;(a.width!==v||a.height!==C)&&this.setSize(v,C)}return N===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=kn,!0},this.hasRenderPass=function(){return N},this.end=function(S,A){S.toneMapping=g,b=!0;let v=a,C=o;for(let y=0;y<R.length;y++){let E=R[y];E.enabled!==!1&&(E.render(S,C,v,A),E.needsSwap!==!1&&(v=C,C=C===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,f.defines={},ct.getTransfer(m)===yt&&(f.defines.SRGB_TRANSFER="");let y=_0[_];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(p),S.render(u,d),p=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Eu=new fn,lh=new vi(1,1),Au=new Ys,Ru=new ca,Cu=new tr,ou=[],lu=[],hu=new Float32Array(16),cu=new Float32Array(9),uu=new Float32Array(4);function Ls(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Co(n,e){let t=lu[e];t===void 0&&(t=new Int32Array(e),lu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function v0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function w0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function b0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function S0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;uu.set(i),n.uniformMatrix2fv(this.addr,!1,uu),zt(t,i)}}function M0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;cu.set(i),n.uniformMatrix3fv(this.addr,!1,cu),zt(t,i)}}function T0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),zt(t,i)}}function E0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function I0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function L0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function D0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function N0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lh.compareFunction=t.isReversedDepthBuffer()?bo:wo,r=lh):r=Eu,t.setTexture2D(e||r,s)}function U0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ru,s)}function F0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Cu,s)}function O0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Au,s)}function k0(n){switch(n){case 5126:return x0;case 35664:return v0;case 35665:return w0;case 35666:return b0;case 35674:return S0;case 35675:return M0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(n,e){n.uniform1fv(this.addr,e)}function z0(n,e){let t=Ls(e,this.size,2);n.uniform2fv(this.addr,t)}function V0(n,e){let t=Ls(e,this.size,3);n.uniform3fv(this.addr,t)}function H0(n,e){let t=Ls(e,this.size,4);n.uniform4fv(this.addr,t)}function G0(n,e){let t=Ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function W0(n,e){let t=Ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function X0(n,e){let t=Ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function q0(n,e){n.uniform1iv(this.addr,e)}function Y0(n,e){n.uniform2iv(this.addr,e)}function Z0(n,e){n.uniform3iv(this.addr,e)}function $0(n,e){n.uniform4iv(this.addr,e)}function K0(n,e){n.uniform1uiv(this.addr,e)}function J0(n,e){n.uniform2uiv(this.addr,e)}function j0(n,e){n.uniform3uiv(this.addr,e)}function Q0(n,e){n.uniform4uiv(this.addr,e)}function eg(n,e,t){let i=this.cache,s=e.length,r=Co(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=lh:a=Eu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tg(n,e,t){let i=this.cache,s=e.length,r=Co(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function ng(n,e,t){let i=this.cache,s=e.length,r=Co(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cu,r[a])}function ig(n,e,t){let i=this.cache,s=e.length,r=Co(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function sg(n){switch(n){case 5126:return B0;case 35664:return z0;case 35665:return V0;case 35666:return H0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return J0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}},ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function du(n,e){n.seq.push(e),n.map[e.id]=e}function rg(n,e,t){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){du(t,h===void 0?new hh(o,n,e):new ch(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uh(o),du(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function fu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ag=37297,og=0;function lg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pu=new Ye;function hg(n){ct._getMatrix(pu,ct.workingColorSpace,n);let e=`mat3( ${pu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Xs:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lg(n.getShaderSource(e),o)}else return r}function cg(n,e){let t=hg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ug={[Rl]:"Linear",[Cl]:"Reinhard",[Il]:"Cineon",[Pl]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Ll]:"Custom"};function dg(n,e){let t=ug[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mo=new B;function fg(){ct.getLuminanceCoefficients(Mo);let n=Mo.x.toFixed(4),e=Mo.y.toFixed(4),t=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function mg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wr(n){return n!==""}function gu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(_g,xg)}var yg=new Map;function xg(n,e){let t=rt[e];if(t===void 0){let i=yg.get(e);if(i!==void 0)t=rt[i],He('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return dh(t)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(n){return n.replace(vg,wg)}function wg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var bg={[cr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Sg(n){return bg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[Ri]:"ENVMAP_TYPE_CUBE",[Wi]:"ENVMAP_TYPE_CUBE",[ur]:"ENVMAP_TYPE_CUBE_UV"};function Tg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Mg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Eg={[Wi]:"ENVMAP_MODE_REFRACTION"};function Ag(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Eg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rg={[Da]:"ENVMAP_BLENDING_MULTIPLY",[Fc]:"ENVMAP_BLENDING_MIX",[Oc]:"ENVMAP_BLENDING_ADD"};function Cg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[n.combine]||"ENVMAP_BLENDING_NONE"}function Ig(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Pg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sg(t),h=Tg(t),f=Ag(t),u=Cg(t),d=Ig(t),m=pg(t),_=mg(r),b=s.createProgram(),g,p,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(wr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(wr).join(`
`),p.length>0&&(p+=`
`)):(g=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?rt.tonemapping_pars_fragment:"",t.toneMapping!==kn?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=dh(a),a=gu(a,t),a=_u(a,t),o=dh(o),o=gu(o,t),o=_u(o,t),a=yu(a),o=yu(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let N=R+g+a,S=R+p+o,A=fu(s,s.VERTEX_SHADER,N),v=fu(s,s.FRAGMENT_SHADER,S);s.attachShader(b,A),s.attachShader(b,v),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(L){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",U=s.getShaderInfoLog(v)||"",q=V.trim(),ne=X.trim(),ee=U.trim(),ue=!0,Z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ue=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,A,v);else{let le=mu(s,A,"vertex"),se=mu(s,v,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+le+`
`+se)}else q!==""?He("WebGLProgram: Program Info Log:",q):(ne===""||ee==="")&&(Z=!1);Z&&(L.diagnostics={runnable:ue,programLog:q,vertexShader:{log:ne,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(A),s.deleteShader(v),y=new Ps(s,b),E=gg(s,b)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(b,ag)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=v,this}var Lg=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Dg(n){return n===Pi||n===_r||n===yr}function Ng(n,e,t,i,s,r){let a=new Zs,o=new fh,l=new Set,h=[],f=new Map,u=i.logarithmicDepthBuffer,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function b(y,E,D,L,V,X){let U=L.fog,q=V.geometry,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ue=e.get(y.envMap||ne,ee),Z=ue&&ue.mapping===ur?ue.image.height:null,le=m[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&He("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ze=se!==void 0?se.length:0,Re=0;q.morphAttributes.position!==void 0&&(Re=1),q.morphAttributes.normal!==void 0&&(Re=2),q.morphAttributes.color!==void 0&&(Re=3);let it,Ze,We,Q;if(le){let Mt=jn[le];it=Mt.vertexShader,Ze=Mt.fragmentShader}else{it=y.vertexShader,Ze=y.fragmentShader;let Mt=o.getVertexShaderStage(y),gt=o.getFragmentShaderStage(y);o.update(y,Mt,gt),We=Mt.id,Q=gt.id}let ae=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Oe=V.isInstancedMesh===!0,ve=V.isBatchedMesh===!0,Ke=!!y.map,pt=!!y.matcap,tt=!!ue,Xe=!!y.aoMap,lt=!!y.lightMap,je=!!y.bumpMap&&y.wireframe===!1,mt=!!y.normalMap,bt=!!y.displacementMap,Et=!!y.emissiveMap,ft=!!y.metalnessMap,At=!!y.roughnessMap,O=y.anisotropy>0,te=y.clearcoat>0,he=y.dispersion>0,M=y.retroreflectivity>0,c=y.iridescence>0,w=y.sheen>0,T=y.transmission>0,P=O&&!!y.anisotropyMap,W=te&&!!y.clearcoatMap,j=te&&!!y.clearcoatNormalMap,K=te&&!!y.clearcoatRoughnessMap,ie=c&&!!y.iridescenceMap,ge=c&&!!y.iridescenceThicknessMap,Pe=w&&!!y.sheenColorMap,xe=w&&!!y.sheenRoughnessMap,me=!!y.specularMap,ke=!!y.specularColorMap,Ve=!!y.specularIntensityMap,Je=T&&!!y.transmissionMap,k=T&&!!y.thicknessMap,re=!!y.gradientMap,Y=!!y.alphaMap,oe=y.alphaTest>0,pe=!!y.alphaHash,ce=!!y.extensions,Ae=kn;y.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let Ce={shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:Ze,defines:y.defines,customVertexShaderID:We,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ve,batchingColor:ve&&V._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&V.instanceColor!==null,instancingMorph:Oe&&V.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ke,matcap:pt,envMap:tt,envMapMode:tt&&ue.mapping,envMapCubeUVHeight:Z,aoMap:Xe,lightMap:lt,bumpMap:je,normalMap:mt,displacementMap:bt,emissiveMap:Et,normalMapObjectSpace:mt&&y.normalMapType===zc,normalMapTangentSpace:mt&&y.normalMapType===vo,packedNormalMap:mt&&y.normalMapType===vo&&Dg(y.normalMap.format),metalnessMap:ft,roughnessMap:At,anisotropy:O,anisotropyMap:P,clearcoat:te,clearcoatMap:W,clearcoatNormalMap:j,clearcoatRoughnessMap:K,dispersion:he,retroreflection:M,iridescence:c,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:w,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:me,specularColorMap:ke,specularIntensityMap:Ve,transmission:T,transmissionMap:Je,thicknessMap:k,gradientMap:re,opaque:y.transparent===!1&&y.blending===Ms&&y.alphaToCoverage===!1,alphaMap:Y,alphaTest:oe,alphaHash:pe,combine:y.combine,mapUv:Ke&&_(y.map.channel),aoMapUv:Xe&&_(y.aoMap.channel),lightMapUv:lt&&_(y.lightMap.channel),bumpMapUv:je&&_(y.bumpMap.channel),normalMapUv:mt&&_(y.normalMap.channel),displacementMapUv:bt&&_(y.displacementMap.channel),emissiveMapUv:Et&&_(y.emissiveMap.channel),metalnessMapUv:ft&&_(y.metalnessMap.channel),roughnessMapUv:At&&_(y.roughnessMap.channel),anisotropyMapUv:P&&_(y.anisotropyMap.channel),clearcoatMapUv:W&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:j&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(y.sheenRoughnessMap.channel),specularMapUv:me&&_(y.specularMap.channel),specularColorMapUv:ke&&_(y.specularColorMap.channel),specularIntensityMapUv:Ve&&_(y.specularIntensityMap.channel),transmissionMapUv:Je&&_(y.transmissionMap.channel),thicknessMapUv:k&&_(y.thicknessMap.channel),alphaMapUv:Y&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(mt||O),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Ke||Y),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&mt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ke&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&ct.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Zt,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ce&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function g(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)E.push(D),E.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(p(E,y),R(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function p(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function R(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function N(y){let E=m[y.type],D;if(E){let L=jn[E];D=eu.clone(L.uniforms)}else D=y.uniforms;return D}function S(y,E){let D=f.get(E);return D!==void 0?++D.usedTimes:(D=new Pg(n,E,y,s),h.push(D),f.set(E,D)),D}function A(y){if(--y.usedTimes===0){let E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),f.delete(y.cacheKey),y.destroy()}}function v(y){o.remove(y)}function C(){o.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:N,acquireProgram:S,releaseProgram:A,releaseShaderCache:v,programs:h,dispose:C}}function Ug(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,b,g,p){let R=n[e];return R===void 0?(R={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:p},n[e]=R):(R.id=d.id,R.object=d,R.geometry=m,R.material=_,R.materialVariant=a(d),R.groupOrder=b,R.renderOrder=d.renderOrder,R.z=g,R.group=p),e++,R}function l(d,m,_,b,g,p,R){R.reversedDepth===!0&&(g=-g);let N=o(d,m,_,b,g,p);_.transmission>0?i.push(N):_.transparent===!0?s.push(N):t.push(N)}function h(d,m,_,b,g,p){let R=o(d,m,_,b,g,p);_.transmission>0?i.unshift(R):_.transparent===!0?s.unshift(R):t.unshift(R)}function f(d,m){t.length>1&&t.sort(d||Fg),i.length>1&&i.sort(m||vu),s.length>1&&s.sort(m||vu)}function u(){for(let d=e,m=n.length;d<m;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:f}}function Og(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wu,n.set(i,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function kg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Qe};break;case"SpotLight":t={position:new B,direction:new B,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Bg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zg=0;function Vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hg(n){let e=new kg,t=Bg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new B);let s=new B,r=new xt,a=new xt;function o(h){let f=0,u=0,d=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,_=0,b=0,g=0,p=0,R=0,N=0,S=0,A=0,v=0,C=0,y=0,E=0,D=0;h.sort(Vg);for(let V=0,X=h.length;V<X;V++){let U=h[V],q=U.color,ne=U.intensity,ee=U.distance,ue=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Pi?ue=U.shadow.map.texture:ue=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=q.r*ne,u+=q.g*ne,d+=q.b*ne;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(U.sh.coefficients[Z],ne);D++}else if(U.isSunLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let le=U.shadow,se=t.get(U);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),i.sunShadow[_]=se,i.sunShadowMap[_]=ue;let ze=le.getViewportCount();for(let Re=0;Re<ze;Re++)i.sunShadowMatrix[b+Re]=le.getMatrix(Re),i.sunShadowCascade[b+Re]=le._cascadeData[Re];b+=ze,_++}i.sun[m]=Z,m++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let le=U.shadow,se=t.get(U);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=ue,i.directionalShadowMatrix[g]=U.shadow.matrix,A++}i.directional[g]=Z,g++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(q).multiplyScalar(ne),Z.distance=ee,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[R]=Z;let le=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,le.updateMatrices(U),U.castShadow&&E++),i.spotLightMatrix[R]=le.matrix,U.castShadow){let se=t.get(U);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,i.spotShadow[R]=se,i.spotShadowMap[R]=ue,C++}R++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(q).multiplyScalar(ne),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[N]=Z,N++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let le=U.shadow,se=t.get(U);se.shadowIntensity=le.intensity,se.shadowBias=le.bias,se.shadowNormalBias=le.normalBias,se.shadowRadius=le.radius,se.shadowMapSize=le.mapSize,se.shadowCameraNear=le.camera.near,se.shadowCameraFar=le.camera.far,i.pointShadow[p]=se,i.pointShadowMap[p]=ue,i.pointShadowMatrix[p]=U.shadow.matrix,v++}i.point[p]=Z,p++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(ne),Z.groundColor.copy(U.groundColor).multiplyScalar(ne),i.hemi[S]=Z,S++}}N>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==m||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==R||L.rectAreaLength!==N||L.hemiLength!==S||L.numSunShadows!==_||L.numDirectionalShadows!==A||L.numPointShadows!==v||L.numSpotShadows!==C||L.numSpotMaps!==y||L.numLightProbes!==D)&&(i.sun.length=m,i.directional.length=g,i.spot.length=R,i.rectArea.length=N,i.point.length=p,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=C,i.spotShadowMap.length=C,i.spotLightMatrix.length=C+y-E,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=D,L.sunLength=m,L.directionalLength=g,L.pointLength=p,L.spotLength=R,L.rectAreaLength=N,L.hemiLength=S,L.numSunShadows=_,L.numDirectionalShadows=A,L.numPointShadows=v,L.numSpotShadows=C,L.numSpotMaps=y,L.numLightProbes=D,i.version=zg++)}function l(h,f){let u=0,d=0,m=0,_=0,b=0,g=0,p=f.matrixWorldInverse;for(let R=0,N=h.length;R<N;R++){let S=h[R];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(S.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function bu(n){let e=new Hg(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){s.push(d)}function h(){e.setup(t)}function f(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Gg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bu(n),e.set(s,[o])):r>=a.length?(o=new bu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Yg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Su=new xt,vr=new B,oh=new B;function Zg(n,e,t){let i=new vs,s=new $e,r=new $e,a=new Pt,o=new _a,l=new ya,h={},f=t.maxTextureSize,u={[Ai]:ln,[ln]:Ai,[Zt]:Zt},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Lt;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ut(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(v,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===_c&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let E=n.getRenderTarget(),D=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Kn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let X=p!==this.type;X&&C.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(q=>q.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,q=v.length;U<q;U++){let ne=v[U],ee=ne.shadow;if(ee===void 0){He("WebGLShadowMap:",ne,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let ue=ee.getFrameExtents();s.multiply(ue),r.copy(ee.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ue.x),s.x=r.x*ue.x,ee.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ue.y),s.y=r.y*ue.y,ee.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=Z,ee.map===null||X===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===Ss){if(ne.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new pn(s.x,s.y,{format:Pi,type:Vn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),ee.map.texture.name=ne.name+".shadowMap",ee.map.depthTexture=new vi(s.x,s.y,zn),ee.map.depthTexture.name=ne.name+".shadowMapDepth",ee.map.depthTexture.format=Yn,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Gt,ee.map.depthTexture.magFilter=Gt}else ne.isPointLight?(ee.map=new Eo(s.x),ee.map.depthTexture=new ma(s.x,Bn)):(ee.map=new pn(s.x,s.y),ee.map.depthTexture=new vi(s.x,s.y,Bn)),ee.map.depthTexture.name=ne.name+".shadowMap",ee.map.depthTexture.format=Yn,this.type===cr?(ee.map.depthTexture.compareFunction=Z?bo:wo,ee.map.depthTexture.minFilter=Yt,ee.map.depthTexture.magFilter=Yt):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Gt,ee.map.depthTexture.magFilter=Gt);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);let le=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();ne.isPointLight!==!0&&ee.updateMatrices(ne,y);for(let se=0;se<le;se++){let ze=ee.getCamera(se);if(ne.isPointLight){let Re=ee.camera,it=ee.matrix,Ze=ne.distance||Re.far;Ze!==Re.far&&(Re.far=Ze,Re.updateProjectionMatrix()),vr.setFromMatrixPosition(ne.matrixWorld),Re.position.copy(vr),oh.copy(Re.position),oh.add(qg[se]),Re.up.copy(Yg[se]),Re.lookAt(oh),Re.updateMatrixWorld(),it.makeTranslation(-vr.x,-vr.y,-vr.z),Su.multiplyMatrices(Re.projectionMatrix,Re.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(Su,Re.coordinateSystem,Re.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)n.setRenderTarget(ee.map,se),n.clear();else{se===0&&(n.setRenderTarget(ee.map),n.clear());let Re=ee.getViewport(se);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),V.viewport(a)}i=ee.getFrustum(se),S(C,y,ze,ne,this.type)}ee.isPointLightShadow!==!0&&this.type===Ss&&R(ee,y),ee.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,D,L)};function R(v,C){let y=e.update(b);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new pn(s.x,s.y,{format:Pi,type:Vn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(C,null,y,d,b,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(C,null,y,m,b,null)}function N(v,C,y,E){let D=null,L=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)D=L;else if(D=y.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let V=D.uuid,X=C.uuid,U=h[V];U===void 0&&(U={},h[V]=U);let q=U[X];q===void 0&&(q=D.clone(),U[X]=q,C.addEventListener("dispose",A)),D=q}if(D.visible=C.visible,D.wireframe=C.wireframe,E===Ss?D.side=C.shadowSide!==null?C.shadowSide:C.side:D.side=C.shadowSide!==null?C.shadowSide:u[C.side],D.alphaMap=C.alphaMap,D.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,D.map=C.map,D.clipShadows=C.clipShadows,D.clippingPlanes=C.clippingPlanes,D.clipIntersection=C.clipIntersection,D.displacementMap=C.displacementMap,D.displacementScale=C.displacementScale,D.displacementBias=C.displacementBias,D.wireframeLinewidth=C.wireframeLinewidth,D.linewidth=C.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=n.properties.get(D);V.light=y}return D}function S(v,C,y,E,D){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===Ss)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let X=e.update(v),U=v.material;if(Array.isArray(U)){let q=X.groups;for(let ne=0,ee=q.length;ne<ee;ne++){let ue=q[ne],Z=U[ue.materialIndex];if(Z&&Z.visible){let le=N(v,Z,E,D);v.onBeforeShadow(n,v,C,y,X,le,ue),n.renderBufferDirect(y,null,X,le,v,ue),v.onAfterShadow(n,v,C,y,X,le,ue)}}}else if(U.visible){let q=N(v,U,E,D);v.onBeforeShadow(n,v,C,y,X,q,null),n.renderBufferDirect(y,null,X,q,v,null),v.onAfterShadow(n,v,C,y,X,q,null)}}let V=v.children;for(let X=0,U=V.length;X<U;X++)S(V[X],C,y,E,D)}function A(v){v.target.removeEventListener("dispose",A);for(let y in h){let E=h[y],D=v.target.uuid;D in E&&(E[D].dispose(),delete E[D])}}}function $g(n,e){function t(){let k=!1,re=new Pt,Y=null,oe=new Pt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!k&&(n.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){k=pe},setClear:function(pe,ce,Ae,Ce,Mt){Mt===!0&&(pe*=Ce,ce*=Ce,Ae*=Ce),re.set(pe,ce,Ae,Ce),oe.equals(re)===!1&&(n.clearColor(pe,ce,Ae,Ce),oe.copy(re))},reset:function(){k=!1,Y=null,oe.set(-1,0,0,0)}}}function i(){let k=!1,re=!1,Y=null,oe=null,pe=null;return{setReversed:function(ce){if(re!==ce){let Ae=e.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),re=ce;let Ce=pe;pe=null,this.setClear(Ce)}},getReversed:function(){return re},setTest:function(ce){ce?ae(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(ce){Y!==ce&&!k&&(n.depthMask(ce),Y=ce)},setFunc:function(ce){if(re&&(ce=jc[ce]),oe!==ce){switch(ce){case jr:n.depthFunc(n.NEVER);break;case Qr:n.depthFunc(n.ALWAYS);break;case ea:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case ta:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case ia:n.depthFunc(n.GREATER);break;case sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=ce}},setLocked:function(ce){k=ce},setClear:function(ce){pe!==ce&&(pe=ce,re&&(ce=1-ce),n.clearDepth(ce))},reset:function(){k=!1,Y=null,oe=null,pe=null,re=!1}}}function s(){let k=!1,re=null,Y=null,oe=null,pe=null,ce=null,Ae=null,Ce=null,Mt=null;return{setTest:function(gt){k||(gt?ae(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(gt){re!==gt&&!k&&(n.stencilMask(gt),re=gt)},setFunc:function(gt,Pn,Gn){(Y!==gt||oe!==Pn||pe!==Gn)&&(n.stencilFunc(gt,Pn,Gn),Y=gt,oe=Pn,pe=Gn)},setOp:function(gt,Pn,Gn){(ce!==gt||Ae!==Pn||Ce!==Gn)&&(n.stencilOp(gt,Pn,Gn),ce=gt,Ae=Pn,Ce=Gn)},setLocked:function(gt){k=gt},setClear:function(gt){Mt!==gt&&(n.clearStencil(gt),Mt=gt)},reset:function(){k=!1,re=null,Y=null,oe=null,pe=null,ce=null,Ae=null,Ce=null,Mt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,h=new WeakMap,f={},u={},d={},m=new WeakMap,_=[],b=null,g=!1,p=null,R=null,N=null,S=null,A=null,v=null,C=null,y=new Qe(0,0,0),E=0,D=!1,L=null,V=null,X=null,U=null,q=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,ue=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Z)[1]),ee=ue>=1):Z.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),ee=ue>=2);let le=null,se={},ze=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),it=new Pt().fromArray(ze),Ze=new Pt().fromArray(Re);function We(k,re,Y,oe){let pe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(k,ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<Y;Ae++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(re+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ce}let Q={};Q[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(ps),je(!1),mt(Sl),ae(n.CULL_FACE),Xe(Kn);function ae(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function be(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Oe(k,re){return d[k]!==re?(n.bindFramebuffer(k,re),d[k]=re,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ve(k,re){let Y=_,oe=!1;if(k){Y=m.get(re),Y===void 0&&(Y=[],m.set(re,Y));let pe=k.textures;if(Y.length!==pe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ae=pe.length;ce<Ae;ce++)Y[ce]=n.COLOR_ATTACHMENT0+ce;Y.length=pe.length,oe=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,oe=!0);oe&&n.drawBuffers(Y)}function Ke(k){return b!==k?(n.useProgram(k),b=k,!0):!1}let pt={[Gi]:n.FUNC_ADD,[xc]:n.FUNC_SUBTRACT,[vc]:n.FUNC_REVERSE_SUBTRACT};pt[wc]=n.MIN,pt[bc]=n.MAX;let tt={[Sc]:n.ZERO,[Mc]:n.ONE,[Tc]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Pc]:n.SRC_ALPHA_SATURATE,[Cc]:n.DST_COLOR,[Ac]:n.DST_ALPHA,[Ec]:n.ONE_MINUS_SRC_COLOR,[Al]:n.ONE_MINUS_SRC_ALPHA,[Ic]:n.ONE_MINUS_DST_COLOR,[Rc]:n.ONE_MINUS_DST_ALPHA,[Lc]:n.CONSTANT_COLOR,[Dc]:n.ONE_MINUS_CONSTANT_COLOR,[Nc]:n.CONSTANT_ALPHA,[Uc]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(k,re,Y,oe,pe,ce,Ae,Ce,Mt,gt){if(k===Kn){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(ae(n.BLEND),g=!0),k!==yc){if(k!==p||gt!==D){if((R!==Gi||A!==Gi)&&(n.blendEquation(n.FUNC_ADD),R=Gi,A=Gi),gt)switch(k){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFunc(n.ONE,n.ONE);break;case Ml:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ml:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",k);break}N=null,S=null,v=null,C=null,y.set(0,0,0),E=0,p=k,D=gt}return}pe=pe||re,ce=ce||Y,Ae=Ae||oe,(re!==R||pe!==A)&&(n.blendEquationSeparate(pt[re],pt[pe]),R=re,A=pe),(Y!==N||oe!==S||ce!==v||Ae!==C)&&(n.blendFuncSeparate(tt[Y],tt[oe],tt[ce],tt[Ae]),N=Y,S=oe,v=ce,C=Ae),(Ce.equals(y)===!1||Mt!==E)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Mt),y.copy(Ce),E=Mt),p=k,D=!1}function lt(k,re){k.side===Zt?be(n.CULL_FACE):ae(n.CULL_FACE);let Y=k.side===ln;re&&(Y=!Y),je(Y),k.blending===Ms&&k.transparent===!1?Xe(Kn):Xe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let oe=k.stencilWrite;o.setTest(oe),oe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(k){L!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),L=k)}function mt(k){k!==mc?(ae(n.CULL_FACE),k!==V&&(k===Sl?n.cullFace(n.BACK):k===gc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),V=k}function bt(k){k!==X&&(ee&&n.lineWidth(k),X=k)}function Et(k,re,Y){k?(ae(n.POLYGON_OFFSET_FILL),(U!==re||q!==Y)&&(U=re,q=Y,a.getReversed()&&(re=-re),n.polygonOffset(re,Y))):be(n.POLYGON_OFFSET_FILL)}function ft(k){k?ae(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function At(k){k===void 0&&(k=n.TEXTURE0+ne-1),le!==k&&(n.activeTexture(k),le=k)}function O(k,re,Y){Y===void 0&&(le===null?Y=n.TEXTURE0+ne-1:Y=le);let oe=se[Y];oe===void 0&&(oe={type:void 0,texture:void 0},se[Y]=oe),(oe.type!==k||oe.texture!==re)&&(le!==Y&&(n.activeTexture(Y),le=Y),n.bindTexture(k,re||Q[k]),oe.type=k,oe.texture=re)}function te(){let k=se[le];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function M(){try{n.compressedTexImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function c(){try{n.texSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function w(){try{n.texSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function T(){try{n.compressedTexSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function P(){try{n.compressedTexSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function W(){try{n.texStorage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function j(){try{n.texStorage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function K(){try{n.texImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function ie(){try{n.texImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function ge(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function Pe(k,re){u[k]!==re&&(n.pixelStorei(k,re),u[k]=re)}function xe(k){it.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),it.copy(k))}function me(k){Ze.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Ze.copy(k))}function ke(k,re){let Y=h.get(re);Y===void 0&&(Y=new WeakMap,h.set(re,Y));let oe=Y.get(k);oe===void 0&&(oe=n.getUniformBlockIndex(re,k.name),Y.set(k,oe))}function Ve(k,re){let oe=h.get(re).get(k);l.get(re)!==oe&&(n.uniformBlockBinding(re,oe,k.__bindingPointIndex),l.set(re,oe))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},le=null,se={},d={},m=new WeakMap,_=[],b=null,g=!1,p=null,R=null,N=null,S=null,A=null,v=null,C=null,y=new Qe(0,0,0),E=0,D=!1,L=null,V=null,X=null,U=null,q=null,it.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:be,bindFramebuffer:Oe,drawBuffers:ve,useProgram:Ke,setBlending:Xe,setMaterial:lt,setFlipSided:je,setCullFace:mt,setLineWidth:bt,setPolygonOffset:Et,setScissorTest:ft,activeTexture:At,bindTexture:O,unbindTexture:te,compressedTexImage2D:he,compressedTexImage3D:M,texImage2D:K,texImage3D:ie,pixelStorei:Pe,getParameter:ge,updateUBOMapping:ke,uniformBlockBinding:Ve,texStorage2D:W,texStorage3D:j,texSubImage2D:c,texSubImage3D:w,compressedTexSubImage2D:T,compressedTexSubImage3D:P,scissor:xe,viewport:me,reset:Je}}function Kg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $e,f=new WeakMap,u=new Set,d,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(M,c){return _?new OffscreenCanvas(M,c):qs("canvas")}function g(M,c,w){let T=1,P=he(M);if((P.width>w||P.height>w)&&(T=w/Math.max(P.width,P.height)),T<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let W=Math.floor(T*P.width),j=Math.floor(T*P.height);d===void 0&&(d=b(W,j));let K=c?b(W,j):d;return K.width=W,K.height=j,K.getContext("2d").drawImage(M,0,0,W,j),He("WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+W+"x"+j+")."),K}else return"data"in M&&He("WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),M;return M}function p(M){return M.generateMipmaps}function R(M){n.generateMipmap(M)}function N(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(M,c,w,T,P,W=!1){if(M!==null){if(n[M]!==void 0)return n[M];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let j;T&&(j=e.get("EXT_texture_norm16"),j||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=c;if(c===n.RED&&(w===n.FLOAT&&(K=n.R32F),w===n.HALF_FLOAT&&(K=n.R16F),w===n.UNSIGNED_BYTE&&(K=n.R8),w===n.UNSIGNED_SHORT&&j&&(K=j.R16_EXT),w===n.SHORT&&j&&(K=j.R16_SNORM_EXT)),c===n.RED_INTEGER&&(w===n.UNSIGNED_BYTE&&(K=n.R8UI),w===n.UNSIGNED_SHORT&&(K=n.R16UI),w===n.UNSIGNED_INT&&(K=n.R32UI),w===n.BYTE&&(K=n.R8I),w===n.SHORT&&(K=n.R16I),w===n.INT&&(K=n.R32I)),c===n.RG&&(w===n.FLOAT&&(K=n.RG32F),w===n.HALF_FLOAT&&(K=n.RG16F),w===n.UNSIGNED_BYTE&&(K=n.RG8),w===n.UNSIGNED_SHORT&&j&&(K=j.RG16_EXT),w===n.SHORT&&j&&(K=j.RG16_SNORM_EXT)),c===n.RG_INTEGER&&(w===n.UNSIGNED_BYTE&&(K=n.RG8UI),w===n.UNSIGNED_SHORT&&(K=n.RG16UI),w===n.UNSIGNED_INT&&(K=n.RG32UI),w===n.BYTE&&(K=n.RG8I),w===n.SHORT&&(K=n.RG16I),w===n.INT&&(K=n.RG32I)),c===n.RGB_INTEGER&&(w===n.UNSIGNED_BYTE&&(K=n.RGB8UI),w===n.UNSIGNED_SHORT&&(K=n.RGB16UI),w===n.UNSIGNED_INT&&(K=n.RGB32UI),w===n.BYTE&&(K=n.RGB8I),w===n.SHORT&&(K=n.RGB16I),w===n.INT&&(K=n.RGB32I)),c===n.RGBA_INTEGER&&(w===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),w===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),w===n.UNSIGNED_INT&&(K=n.RGBA32UI),w===n.BYTE&&(K=n.RGBA8I),w===n.SHORT&&(K=n.RGBA16I),w===n.INT&&(K=n.RGBA32I)),c===n.RGB&&(w===n.UNSIGNED_SHORT&&j&&(K=j.RGB16_EXT),w===n.SHORT&&j&&(K=j.RGB16_SNORM_EXT),w===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),c===n.RGBA){let ie=W?Xs:ct.getTransfer(P);w===n.FLOAT&&(K=n.RGBA32F),w===n.HALF_FLOAT&&(K=n.RGBA16F),w===n.UNSIGNED_BYTE&&(K=ie===yt?n.SRGB8_ALPHA8:n.RGBA8),w===n.UNSIGNED_SHORT&&j&&(K=j.RGBA16_EXT),w===n.SHORT&&j&&(K=j.RGBA16_SNORM_EXT),w===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),w===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function A(M,c){let w;return M?c===null||c===Bn||c===As?w=n.DEPTH24_STENCIL8:c===zn?w=n.DEPTH32F_STENCIL8:c===Es&&(w=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===Bn||c===As?w=n.DEPTH_COMPONENT24:c===zn?w=n.DEPTH_COMPONENT32F:c===Es&&(w=n.DEPTH_COMPONENT16),w}function v(M,c){return p(M)===!0||M.isFramebufferTexture&&M.minFilter!==Gt&&M.minFilter!==Yt?Math.log2(Math.max(c.width,c.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?c.mipmaps.length:1}function C(M){let c=M.target;c.removeEventListener("dispose",C),E(c),c.isVideoTexture&&f.delete(c),c.isHTMLTexture&&u.delete(c)}function y(M){let c=M.target;c.removeEventListener("dispose",y),L(c)}function E(M){let c=i.get(M);if(c.__webglInit===void 0)return;let w=M.source,T=m.get(w);if(T){let P=T[c.__cacheKey];P.usedTimes--,P.usedTimes===0&&D(M),Object.keys(T).length===0&&m.delete(w)}i.remove(M)}function D(M){let c=i.get(M);n.deleteTexture(c.__webglTexture);let w=M.source,T=m.get(w);delete T[c.__cacheKey],a.memory.textures--}function L(M){let c=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(c.__webglFramebuffer[T]))for(let P=0;P<c.__webglFramebuffer[T].length;P++)n.deleteFramebuffer(c.__webglFramebuffer[T][P]);else n.deleteFramebuffer(c.__webglFramebuffer[T]);c.__webglDepthbuffer&&n.deleteRenderbuffer(c.__webglDepthbuffer[T])}else{if(Array.isArray(c.__webglFramebuffer))for(let T=0;T<c.__webglFramebuffer.length;T++)n.deleteFramebuffer(c.__webglFramebuffer[T]);else n.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&n.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&n.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let T=0;T<c.__webglColorRenderbuffer.length;T++)c.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(c.__webglColorRenderbuffer[T]);c.__webglDepthRenderbuffer&&n.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let w=M.textures;for(let T=0,P=w.length;T<P;T++){let W=i.get(w[T]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(w[T])}i.remove(M)}let V=0;function X(){V=0}function U(){return V}function q(M){V=M}function ne(){let M=V;return M>=s.maxTextures&&He("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,M}function ee(M){let c=[];return c.push(M.wrapS),c.push(M.wrapT),c.push(M.wrapR||0),c.push(M.magFilter),c.push(M.minFilter),c.push(M.anisotropy),c.push(M.internalFormat),c.push(M.format),c.push(M.type),c.push(M.generateMipmaps),c.push(M.premultiplyAlpha),c.push(M.flipY),c.push(M.unpackAlignment),c.push(M.colorSpace),c.join()}function ue(M,c){let w=i.get(M);if(M.isVideoTexture&&O(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&w.__version!==M.version){let T=M.image;if(T===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{be(w,M,c);return}}else M.isExternalTexture&&(w.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,w.__webglTexture,n.TEXTURE0+c)}function Z(M,c){let w=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&w.__version!==M.version){be(w,M,c);return}else M.isExternalTexture&&(w.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,w.__webglTexture,n.TEXTURE0+c)}function le(M,c){let w=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&w.__version!==M.version){be(w,M,c);return}t.bindTexture(n.TEXTURE_3D,w.__webglTexture,n.TEXTURE0+c)}function se(M,c){let w=i.get(M);if(M.isCubeDepthTexture!==!0&&M.version>0&&w.__version!==M.version){Oe(w,M,c);return}t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+c)}let ze={[ra]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[aa]:n.MIRRORED_REPEAT},Re={[Gt]:n.NEAREST,[kc]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},it={[Hc]:n.NEVER,[Yc]:n.ALWAYS,[Gc]:n.LESS,[wo]:n.LEQUAL,[Wc]:n.EQUAL,[bo]:n.GEQUAL,[Xc]:n.GREATER,[qc]:n.NOTEQUAL};function Ze(M,c){if(c.type===zn&&e.has("OES_texture_float_linear")===!1&&(c.magFilter===Yt||c.magFilter===Fa||c.magFilter===dr||c.magFilter===Ci||c.minFilter===Yt||c.minFilter===Fa||c.minFilter===dr||c.minFilter===Ci)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,ze[c.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,ze[c.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,ze[c.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,Re[c.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,Re[c.minFilter]),c.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,it[c.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===Gt||c.minFilter!==dr&&c.minFilter!==Ci||c.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){let w=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,w.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,s.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function We(M,c){let w=!1;M.__webglInit===void 0&&(M.__webglInit=!0,c.addEventListener("dispose",C));let T=c.source,P=m.get(T);P===void 0&&(P={},m.set(T,P));let W=ee(c);if(W!==M.__cacheKey){P[W]===void 0&&(P[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,w=!0),P[W].usedTimes++;let j=P[M.__cacheKey];j!==void 0&&(P[M.__cacheKey].usedTimes--,j.usedTimes===0&&D(c)),M.__cacheKey=W,M.__webglTexture=P[W].texture}return w}function Q(M,c,w){return Math.floor(Math.floor(M/w)/c)}function ae(M,c,w,T){let W=M.updateRanges;if(W.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,c.width,c.height,w,T,c.data);else{W.sort((Pe,xe)=>Pe.start-xe.start);let j=0;for(let Pe=1;Pe<W.length;Pe++){let xe=W[j],me=W[Pe],ke=xe.start+xe.count,Ve=Q(me.start,c.width,4),Je=Q(xe.start,c.width,4);me.start<=ke+1&&Ve===Je&&Q(me.start+me.count-1,c.width,4)===Ve?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++j,W[j]=me)}W.length=j+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,c.width);for(let Pe=0,xe=W.length;Pe<xe;Pe++){let me=W[Pe],ke=Math.floor(me.start/4),Ve=Math.ceil(me.count/4),Je=ke%c.width,k=Math.floor(ke/c.width),re=Ve,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Je,k,re,Y,w,T,c.data)}M.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function be(M,c,w){let T=n.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(T=n.TEXTURE_2D_ARRAY),c.isData3DTexture&&(T=n.TEXTURE_3D);let P=We(M,c),W=c.source;t.bindTexture(T,M.__webglTexture,n.TEXTURE0+w);let j=i.get(W);if(W.version!==j.__version||P===!0){if(t.activeTexture(n.TEXTURE0+w),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){let Y=ct.getPrimaries(ct.workingColorSpace),oe=c.colorSpace===ai?null:ct.getPrimaries(c.colorSpace),pe=c.colorSpace===ai||Y===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,c.unpackAlignment);let ie=g(c.image,!1,s.maxTextureSize);ie=te(c,ie);let ge=r.convert(c.format,c.colorSpace),Pe=r.convert(c.type),xe=S(c.internalFormat,ge,Pe,c.normalized,c.colorSpace,c.isVideoTexture);Ze(T,c);let me,ke=c.mipmaps,Ve=c.isVideoTexture!==!0,Je=j.__version===void 0||P===!0,k=W.dataReady,re=v(c,ie);if(c.isDepthTexture)xe=A(c.format===Ii,c.type),Je&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,xe,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,xe,ie.width,ie.height,0,ge,Pe,null));else if(c.isDataTexture)if(ke.length>0){Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,re,xe,ke[0].width,ke[0].height);for(let Y=0,oe=ke.length;Y<oe;Y++)me=ke[Y],Ve?k&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me.width,me.height,ge,Pe,me.data):t.texImage2D(n.TEXTURE_2D,Y,xe,me.width,me.height,0,ge,Pe,me.data);c.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(n.TEXTURE_2D,re,xe,ie.width,ie.height),k&&ae(c,ie,ge,Pe)):t.texImage2D(n.TEXTURE_2D,0,xe,ie.width,ie.height,0,ge,Pe,ie.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){Ve&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,xe,ke[0].width,ke[0].height,ie.depth);for(let Y=0,oe=ke.length;Y<oe;Y++)if(me=ke[Y],c.format!==Rn)if(ge!==null)if(Ve){if(k)if(c.layerUpdates.size>0){let pe=Kl(me.width,me.height,c.format,c.type);for(let ce of c.layerUpdates){let Ae=me.data.subarray(ce*pe/me.data.BYTES_PER_ELEMENT,(ce+1)*pe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ce,me.width,me.height,1,ge,Ae)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,me.width,me.height,ie.depth,ge,me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,xe,me.width,me.height,ie.depth,0,me.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,me.width,me.height,ie.depth,ge,Pe,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,xe,me.width,me.height,ie.depth,0,ge,Pe,me.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{Ve&&Je&&t.texStorage2D(n.TEXTURE_2D,re,xe,ke[0].width,ke[0].height);for(let Y=0,oe=ke.length;Y<oe;Y++)me=ke[Y],c.format!==Rn?ge!==null?Ve?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,xe,me.width,me.height,0,me.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?k&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,me.width,me.height,ge,Pe,me.data):t.texImage2D(n.TEXTURE_2D,Y,xe,me.width,me.height,0,ge,Pe,me.data)}else if(c.isDataArrayTexture)if(Ve){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,xe,ie.width,ie.height,ie.depth),k)if(c.layerUpdates.size>0){let Y=Kl(ie.width,ie.height,c.format,c.type);for(let oe of c.layerUpdates){let pe=ie.data.subarray(oe*Y/ie.data.BYTES_PER_ELEMENT,(oe+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,ie.width,ie.height,1,ge,Pe,pe)}c.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(c.isData3DTexture)Ve?(Je&&t.texStorage3D(n.TEXTURE_3D,re,xe,ie.width,ie.height,ie.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Pe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ie.width,ie.height,ie.depth,0,ge,Pe,ie.data);else if(c.isFramebufferTexture){if(Je)if(Ve)t.texStorage2D(n.TEXTURE_2D,re,xe,ie.width,ie.height);else{let Y=ie.width,oe=ie.height;for(let pe=0;pe<re;pe++)t.texImage2D(n.TEXTURE_2D,pe,xe,Y,oe,0,ge,Pe,null),Y>>=1,oe>>=1}}else if(c.isHTMLTexture){if("texElementImage2D"in n){let Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),ie.parentNode!==Y){Y.appendChild(ie),u.add(c),Y.onpaint=oe=>{let pe=oe.changedElements;for(let ce of u)pe.includes(ce.image)&&(ce.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let pe=n.RGBA,ce=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pe,ce,Ae,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ve&&Je){let Y=he(ke[0]);t.texStorage2D(n.TEXTURE_2D,re,xe,Y.width,Y.height)}for(let Y=0,oe=ke.length;Y<oe;Y++)me=ke[Y],Ve?k&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ge,Pe,me):t.texImage2D(n.TEXTURE_2D,Y,xe,ge,Pe,me);c.generateMipmaps=!1}else if(Ve){if(Je){let Y=he(ie);t.texStorage2D(n.TEXTURE_2D,re,xe,Y.width,Y.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Pe,ie)}else t.texImage2D(n.TEXTURE_2D,0,xe,ge,Pe,ie);p(c)&&R(T),j.__version=W.version,c.onUpdate&&c.onUpdate(c)}M.__version=c.version}function Oe(M,c,w){if(c.image.length!==6)return;let T=We(M,c),P=c.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+w);let W=i.get(P);if(P.version!==W.__version||T===!0){t.activeTexture(n.TEXTURE0+w);let j=ct.getPrimaries(ct.workingColorSpace),K=c.colorSpace===ai?null:ct.getPrimaries(c.colorSpace),ie=c.colorSpace===ai||j===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ge=c.isCompressedTexture||c.image[0].isCompressedTexture,Pe=c.image[0]&&c.image[0].isDataTexture,xe=[];for(let ce=0;ce<6;ce++)!ge&&!Pe?xe[ce]=g(c.image[ce],!0,s.maxCubemapSize):xe[ce]=Pe?c.image[ce].image:c.image[ce],xe[ce]=te(c,xe[ce]);let me=xe[0],ke=r.convert(c.format,c.colorSpace),Ve=r.convert(c.type),Je=S(c.internalFormat,ke,Ve,c.normalized,c.colorSpace),k=c.isVideoTexture!==!0,re=W.__version===void 0||T===!0,Y=P.dataReady,oe=v(c,me);Ze(n.TEXTURE_CUBE_MAP,c);let pe;if(ge){k&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Je,me.width,me.height);for(let ce=0;ce<6;ce++){pe=xe[ce].mipmaps;for(let Ae=0;Ae<pe.length;Ae++){let Ce=pe[Ae];c.format!==Rn?ke!==null?k?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Ce.width,Ce.height,ke,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,Je,Ce.width,Ce.height,0,Ce.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Ce.width,Ce.height,ke,Ve,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,Je,Ce.width,Ce.height,0,ke,Ve,Ce.data)}}}else{if(pe=c.mipmaps,k&&re){pe.length>0&&oe++;let ce=he(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Je,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Pe){k?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,xe[ce].width,xe[ce].height,ke,Ve,xe[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Je,xe[ce].width,xe[ce].height,0,ke,Ve,xe[ce].data);for(let Ae=0;Ae<pe.length;Ae++){let Mt=pe[Ae].image[ce].image;k?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,Mt.width,Mt.height,ke,Ve,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,Je,Mt.width,Mt.height,0,ke,Ve,Mt.data)}}else{k?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ke,Ve,xe[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Je,ke,Ve,xe[ce]);for(let Ae=0;Ae<pe.length;Ae++){let Ce=pe[Ae];k?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,ke,Ve,Ce.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,Je,ke,Ve,Ce.image[ce])}}}p(c)&&R(n.TEXTURE_CUBE_MAP),W.__version=P.version,c.onUpdate&&c.onUpdate(c)}M.__version=c.version}function ve(M,c,w,T,P,W){let j=r.convert(w.format,w.colorSpace),K=r.convert(w.type),ie=S(w.internalFormat,j,K,w.normalized,w.colorSpace),ge=i.get(c),Pe=i.get(w);if(Pe.__renderTarget=c,!ge.__hasExternalTextures){let xe=Math.max(1,c.width>>W),me=Math.max(1,c.height>>W);P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?t.texImage3D(P,W,ie,xe,me,c.depth,0,j,K,null):t.texImage2D(P,W,ie,xe,me,0,j,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),At(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,P,Pe.__webglTexture,0,ft(c)):(P===n.TEXTURE_2D||P>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,T,P,Pe.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(M,c,w){if(n.bindRenderbuffer(n.RENDERBUFFER,M),c.depthBuffer){let T=c.depthTexture,P=T&&T.isDepthTexture?T.type:null,W=A(c.stencilBuffer,P),j=c.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(c)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(c),W,c.width,c.height):w?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(c),W,c.width,c.height):n.renderbufferStorage(n.RENDERBUFFER,W,c.width,c.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,M)}else{let T=c.textures;for(let P=0;P<T.length;P++){let W=T[P],j=r.convert(W.format,W.colorSpace),K=r.convert(W.type),ie=S(W.internalFormat,j,K,W.normalized,W.colorSpace);At(c)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(c),ie,c.width,c.height):w?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(c),ie,c.width,c.height):n.renderbufferStorage(n.RENDERBUFFER,ie,c.width,c.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(M,c,w){let T=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let P=i.get(c.depthTexture);if(P.__renderTarget=c,(!P.__webglTexture||c.depthTexture.image.width!==c.width||c.depthTexture.image.height!==c.height)&&(c.depthTexture.image.width=c.width,c.depthTexture.image.height=c.height,c.depthTexture.needsUpdate=!0),T){if(P.__webglInit===void 0&&(P.__webglInit=!0,c.depthTexture.addEventListener("dispose",C)),P.__webglTexture===void 0){P.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,c.depthTexture);let ge=r.convert(c.depthTexture.format),Pe=r.convert(c.depthTexture.type),xe;c.depthTexture.format===Yn?xe=n.DEPTH_COMPONENT24:c.depthTexture.format===Ii&&(xe=n.DEPTH24_STENCIL8);for(let me=0;me<6;me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,xe,c.width,c.height,0,ge,Pe,null)}}else ue(c.depthTexture,0);let W=P.__webglTexture,j=ft(c),K=T?n.TEXTURE_CUBE_MAP_POSITIVE_X+w:n.TEXTURE_2D,ie=c.depthTexture.format===Ii?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(c.depthTexture.format===Yn)At(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,K,W,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ie,K,W,0);else if(c.depthTexture.format===Ii)At(c)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,K,W,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ie,K,W,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(M){let c=i.get(M),w=M.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==M.depthTexture){let T=M.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),T){let P=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,T.removeEventListener("dispose",P)};T.addEventListener("dispose",P),c.__depthDisposeCallback=P}c.__boundDepthTexture=T}if(M.depthTexture&&!c.__autoAllocateDepthBuffer)if(w)for(let T=0;T<6;T++)pt(c.__webglFramebuffer[T],M,T);else{let T=M.texture.mipmaps;T&&T.length>0?pt(c.__webglFramebuffer[0],M,0):pt(c.__webglFramebuffer,M,0)}else if(w){c.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer[T]),c.__webglDepthbuffer[T]===void 0)c.__webglDepthbuffer[T]=n.createRenderbuffer(),Ke(c.__webglDepthbuffer[T],M,!1);else{let P=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=c.__webglDepthbuffer[T];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,W)}}else{let T=M.texture.mipmaps;if(T&&T.length>0?t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=n.createRenderbuffer(),Ke(c.__webglDepthbuffer,M,!1);else{let P=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=c.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,P,n.RENDERBUFFER,W)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(M,c,w){let T=i.get(M);c!==void 0&&ve(T.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),w!==void 0&&tt(M)}function lt(M){let c=M.texture,w=i.get(M),T=i.get(c);M.addEventListener("dispose",y);let P=M.textures,W=M.isWebGLCubeRenderTarget===!0,j=P.length>1;if(j||(T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture()),T.__version=c.version,a.memory.textures++),W){w.__webglFramebuffer=[];for(let K=0;K<6;K++)if(c.mipmaps&&c.mipmaps.length>0){w.__webglFramebuffer[K]=[];for(let ie=0;ie<c.mipmaps.length;ie++)w.__webglFramebuffer[K][ie]=n.createFramebuffer()}else w.__webglFramebuffer[K]=n.createFramebuffer()}else{if(c.mipmaps&&c.mipmaps.length>0){w.__webglFramebuffer=[];for(let K=0;K<c.mipmaps.length;K++)w.__webglFramebuffer[K]=n.createFramebuffer()}else w.__webglFramebuffer=n.createFramebuffer();if(j)for(let K=0,ie=P.length;K<ie;K++){let ge=i.get(P[K]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&At(M)===!1){w.__webglMultisampledFramebuffer=n.createFramebuffer(),w.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer);for(let K=0;K<P.length;K++){let ie=P[K];w.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,w.__webglColorRenderbuffer[K]);let ge=r.convert(ie.format,ie.colorSpace),Pe=r.convert(ie.type),xe=S(ie.internalFormat,ge,Pe,ie.normalized,ie.colorSpace,M.isXRRenderTarget===!0),me=ft(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,xe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,w.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(w.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(w.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,c);for(let K=0;K<6;K++)if(c.mipmaps&&c.mipmaps.length>0)for(let ie=0;ie<c.mipmaps.length;ie++)ve(w.__webglFramebuffer[K][ie],M,c,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ie);else ve(w.__webglFramebuffer[K],M,c,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(c)&&R(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){for(let K=0,ie=P.length;K<ie;K++){let ge=P[K],Pe=i.get(ge),xe=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(xe=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Pe.__webglTexture),Ze(xe,ge),ve(w.__webglFramebuffer,M,ge,n.COLOR_ATTACHMENT0+K,xe,0),p(ge)&&R(xe)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(K=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,T.__webglTexture),Ze(K,c),c.mipmaps&&c.mipmaps.length>0)for(let ie=0;ie<c.mipmaps.length;ie++)ve(w.__webglFramebuffer[ie],M,c,n.COLOR_ATTACHMENT0,K,ie);else ve(w.__webglFramebuffer,M,c,n.COLOR_ATTACHMENT0,K,0);p(c)&&R(K),t.unbindTexture()}M.depthBuffer&&tt(M)}function je(M){let c=M.textures;for(let w=0,T=c.length;w<T;w++){let P=c[w];if(p(P)){let W=N(M),j=i.get(P).__webglTexture;t.bindTexture(W,j),R(W),t.unbindTexture()}}}let mt=[],bt=[];function Et(M){if(M.samples>0){if(At(M)===!1){let c=M.textures,w=M.width,T=M.height,P=n.COLOR_BUFFER_BIT,W=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=i.get(M),K=c.length>1;if(K)for(let ge=0;ge<c.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);let ie=M.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ge=0;ge<c.length;ge++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(P|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(P|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,j.__webglColorRenderbuffer[ge]);let Pe=i.get(c[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,w,T,0,0,w,T,P,n.NEAREST),l===!0&&(mt.length=0,bt.length=0,mt.push(n.COLOR_ATTACHMENT0+ge),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&(mt.push(W),bt.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ge=0;ge<c.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,j.__webglColorRenderbuffer[ge]);let Pe=i.get(c[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let c=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[c])}}}function ft(M){return Math.min(s.maxSamples,M.samples)}function At(M){let c=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function O(M){let c=a.render.frame;f.get(M)!==c&&(f.set(M,c),M.update())}function te(M,c){let w=M.colorSpace,T=M.format,P=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||w!==Ws&&w!==ai&&(ct.getTransfer(w)===yt?(T!==Rn||P!==mn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",w)),c}function he(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(h.width=M.naturalWidth||M.width,h.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(h.width=M.displayWidth,h.height=M.displayHeight):(h.width=M.width,h.height=M.height),h}this.allocateTextureUnit=ne,this.resetTextureUnits=X,this.getTextureUnits=U,this.setTextureUnits=q,this.setTexture2D=ue,this.setTexture2DArray=Z,this.setTexture3D=le,this.setTextureCube=se,this.rebindTextures=Xe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=At,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Jg(n,e){function t(i,s=ai){let r,a=ct.getTransfer(s);if(i===mn)return n.UNSIGNED_BYTE;if(i===ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fl)return n.BYTE;if(i===Ol)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===Oa)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===zl)return n.ALPHA;if(i===Vl)return n.RGB;if(i===Rn)return n.RGBA;if(i===Yn)return n.DEPTH_COMPONENT;if(i===Ii)return n.DEPTH_STENCIL;if(i===Hl)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Pi)return n.RG;if(i===Va)return n.RG_INTEGER;if(i===Ha)return n.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ga||i===Wa||i===Xa||i===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Za||i===$a||i===Ka||i===Ja||i===_r||i===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ya||i===Za)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$a)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return r.COMPRESSED_R11_EAC;if(i===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===_r)return r.COMPRESSED_RG11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===ho||i===co||i===uo||i===fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===to)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===no)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ao)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===co)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===po||i===mo||i===go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===po)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_o||i===yo||i===yr||i===xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Fn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,u=null,d=null,m=null,_=null,b=typeof XRWebGLBinding<"u",g=new mh,p={},R=t.getContextAttributes(),N=null,S=null,A=[],v=[],C=new $e,y=null,E=null,D=new en;D.viewport=new Pt;let L=new en;L.viewport=new Pt;let V=[D,L],X=new Pa,U=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ae=A[Q];return ae===void 0&&(ae=new xs,A[Q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Q){let ae=A[Q];return ae===void 0&&(ae=new xs,A[Q]=ae),ae.getGripSpace()},this.getHand=function(Q){let ae=A[Q];return ae===void 0&&(ae=new xs,A[Q]=ae),ae.getHandSpace()};function ne(Q){let ae=v.indexOf(Q.inputSource);if(ae===-1)return;let be=A[ae];be!==void 0&&(be.update(Q.inputSource,Q.frame,h||a),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function ee(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",ue);for(let Q=0;Q<A.length;Q++){let ae=v[Q];ae!==null&&(v[Q]=null,A[Q].disconnect(ae))}U=null,q=null,g.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(N),m=null,d=null,u=null,s=null,S=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",ue),R.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Oe=null,ve=null;R.depth&&(ve=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=R.stencil?Ii:Yn,Oe=R.stencil?As:Bn);let Ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new pn(d.textureWidth,d.textureHeight,{format:Rn,type:mn,depthTexture:new vi(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new pn(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ue(Q){for(let ae=0;ae<Q.removed.length;ae++){let be=Q.removed[ae],Oe=v.indexOf(be);Oe>=0&&(v[Oe]=null,A[Oe].disconnect(be))}for(let ae=0;ae<Q.added.length;ae++){let be=Q.added[ae],Oe=v.indexOf(be);if(Oe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=v.length){v.push(be),Oe=Ke;break}else if(v[Ke]===null){v[Ke]=be,Oe=Ke;break}if(Oe===-1)break}let ve=A[Oe];ve&&ve.connect(be)}}let Z=new B,le=new B;function se(Q,ae,be){Z.setFromMatrixPosition(ae.matrixWorld),le.setFromMatrixPosition(be.matrixWorld);let Oe=Z.distanceTo(le),ve=ae.projectionMatrix.elements,Ke=be.projectionMatrix.elements,pt=ve[14]/(ve[10]-1),tt=ve[14]/(ve[10]+1),Xe=(ve[9]+1)/ve[5],lt=(ve[9]-1)/ve[5],je=(ve[8]-1)/ve[0],mt=(Ke[8]+1)/Ke[0],bt=pt*je,Et=pt*mt,ft=Oe/(-je+mt),At=ft*-je;if(ae.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(At),Q.translateZ(ft),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ve[10]===-1)Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let O=pt+ft,te=tt+ft,he=bt-At,M=Et+(Oe-At),c=Xe*tt/te*O,w=lt*tt/te*O;Q.projectionMatrix.makePerspective(he,M,c,w,O,te),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ze(Q,ae){ae===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ae.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ae=Q.near,be=Q.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(be=g.depthFar)),X.near=L.near=D.near=ae,X.far=L.far=D.far=be,(U!==X.near||q!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,q=X.far),X.layers.mask=Q.layers.mask|6,D.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;let Oe=Q.parent,ve=X.cameras;ze(X,Oe);for(let Ke=0;Ke<ve.length;Ke++)ze(ve[Ke],Oe);ve.length===2?se(X,D,L):X.projectionMatrix.copy(D.projectionMatrix),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),Re(Q,X,Oe)};function Re(Q,ae,be){be===null?Q.matrix.copy(ae.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ae.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ae.projectionMatrix),Q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=_s*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(Q){return p[Q]};let it=null;function Ze(Q,ae){if(f=ae.getViewerPose(h||a),_=ae,f!==null){let be=f.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Oe=!1;be.length!==X.cameras.length&&(X.cameras.length=0,Oe=!0);for(let tt=0;tt<be.length;tt++){let Xe=be[tt],lt=null;if(m!==null)lt=m.getViewport(Xe);else{let mt=u.getViewSubImage(d,Xe);lt=mt.viewport,tt===0&&(e.setRenderTargetTextures(S,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(S))}let je=V[tt];je===void 0&&(je=new en,je.layers.enable(tt),je.viewport=new Pt,V[tt]=je),je.matrix.fromArray(Xe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Xe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(lt.x,lt.y,lt.width,lt.height),tt===0&&(X.matrix.copy(je.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Oe===!0&&X.cameras.push(je)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let tt=u.getDepthInformation(be[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(ve&&ve.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let tt=0;tt<be.length;tt++){let Xe=be[tt].camera;if(Xe){let lt=p[Xe];lt||(lt=new nr,p[Xe]=lt);let je=u.getCameraImage(Xe);lt.sourceTexture=je}}}}for(let be=0;be<A.length;be++){let Oe=v[be],ve=A[be];Oe!==null&&ve!==void 0&&ve.update(Oe,ae,h||a)}it&&it(Q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}let We=new Mu;We.setAnimationLoop(Ze),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}},e_=new xt,Iu=new Ye;Iu.set(-1,0,0,0,1,0,0,0,1);function t_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Yl(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,R,N,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,R,N):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let R=e.get(p),N=R.envMap,S=R.envMapRotation;N&&(g.envMap.value=N,g.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(S)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Iu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,R,N){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*R,g.scale.value=N*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,R){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let R=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,A){let v=A.program;i.uniformBlockBinding(S,v)}function h(S,A){let v=s[S.id];v===void 0&&(g(S),v=f(S),s[S.id]=v,S.addEventListener("dispose",R));let C=A.program;i.updateUBOMapping(S,C);let y=e.render.frame;r[S.id]!==y&&(d(S),r[S.id]=y)}function f(S){let A=u();S.__bindingPointIndex=A;let v=n.createBuffer(),C=S.__size,y=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,C,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let A=s[S.id],v=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let y=0,E=v.length;y<E;y++){let D=v[y];if(Array.isArray(D))for(let L=0,V=D.length;L<V;L++)m(D[L],y,L,C);else m(D,y,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,A,v,C){if(b(S,A,v,C)===!0){let y=S.__offset,E=S.value;if(Array.isArray(E)){let D=0;for(let L=0;L<E.length;L++){let V=E[L],X=p(V);_(V,S.__data,D),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(E,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function _(S,A,v){typeof S=="number"||typeof S=="boolean"?A[0]=S:S.isMatrix3?(A[0]=S.elements[0],A[1]=S.elements[1],A[2]=S.elements[2],A[3]=0,A[4]=S.elements[3],A[5]=S.elements[4],A[6]=S.elements[5],A[7]=0,A[8]=S.elements[6],A[9]=S.elements[7],A[10]=S.elements[8],A[11]=0):ArrayBuffer.isView(S)?A.set(new S.constructor(S.buffer,S.byteOffset,A.length)):S.toArray(A,v)}function b(S,A,v,C){let y=S.value,E=A+"_"+v;if(C[E]===void 0)return typeof y=="number"||typeof y=="boolean"?C[E]=y:ArrayBuffer.isView(y)?C[E]=y.slice():C[E]=y.clone(),!0;{let D=C[E];if(typeof y=="number"||typeof y=="boolean"){if(D!==y)return C[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(D.equals(y)===!1)return D.copy(y),!0}}return!1}function g(S){let A=S.uniforms,v=0,C=16;for(let E=0,D=A.length;E<D;E++){let L=Array.isArray(A[E])?A[E]:[A[E]];for(let V=0,X=L.length;V<X;V++){let U=L[V],q=Array.isArray(U.value)?U.value:[U.value];for(let ne=0,ee=q.length;ne<ee;ne++){let ue=q[ne],Z=p(ue),le=v%C,se=le%Z.boundary,ze=le+se;v+=se,ze!==0&&C-ze<Z.storage&&(v+=C-ze),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=Z.storage}}}let y=v%C;return y>0&&(v+=C-y),S.__size=v,S.__cache={},this}function p(S){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):He("WebGLRenderer: Unsupported uniform value type.",S),A}function R(S){let A=S.target;A.removeEventListener("dispose",R);let v=a.indexOf(A.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function N(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:h,dispose:N}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function s_(){return Jn===null&&(Jn=new ua(i_,16,16,Pi,Vn),Jn.name="DFG_LUT",Jn.minFilter=Yt,Jn.magFilter=Yt,Jn.wrapS=qn,Jn.wrapT=qn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Ao=class{constructor(e={}){let{canvas:t=$c(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=mn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=m,g=new Set([Ha,Va,za]),p=new Set([mn,Bn,Es,As,ka,Ba]),R=new Uint32Array(4),N=new Int32Array(4),S=new B,A=null,v=null,C=[],y=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,L=!1,V=null,X=null,U=null,q=null;this._outputColorSpace=wn;let ne=0,ee=0,ue=null,Z=-1,le=null,se=new Pt,ze=new Pt,Re=null,it=new Qe(0),Ze=0,We=t.width,Q=t.height,ae=1,be=null,Oe=null,ve=new Pt(0,0,We,Q),Ke=new Pt(0,0,We,Q),pt=!1,tt=new vs,Xe=!1,lt=!1,je=new xt,mt=new B,bt=new Pt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function At(){return ue===null?ae:1}let O=i;function te(x,F){return t.getContext(x,F)}let he,M,c,w,T,P,W,j,K,ie,ge,Pe,xe,me,ke,Ve,Je,k,re,Y,oe,pe,ce;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Mt,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Pn,!1),O===null){let F="webgl2";if(O=te(F,x),O===null)throw te(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(x){throw t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Pn,!1),qe("WebGLRenderer: "+x.message),x}function Ae(){he=new u0(O),he.init(),oe=new Jg(O,he),M=new t0(O,he,e,oe),c=new $g(O,he),M.reversedDepthBuffer&&d&&c.buffers.depth.setReversed(!0),X=O.createFramebuffer(),U=O.createFramebuffer(),q=O.createFramebuffer(),w=new p0(O),T=new Ug,P=new Kg(O,he,c,T,M,oe,w),W=new c0(D),j=new gf(O),pe=new Qm(O,j),K=new d0(O,j,w,pe),ie=new g0(O,K,j,pe,w),k=new m0(O,M,P),ke=new n0(T),ge=new Ng(D,W,he,M,pe,ke),Pe=new t_(D,T),xe=new Og,me=new Gg(he),Je=new jm(D,W,c,ie,_,l),Ve=new Zg(D,ie,M),ce=new n_(O,w,M,c),re=new e0(O,he,w),Y=new f0(O,he,w),w.programs=ge.programs,D.capabilities=M,D.extensions=he,D.properties=T,D.renderLists=xe,D.shadowMap=Ve,D.state=c,D.info=w}b!==mn&&(E=new y0(b,t.width,t.height,o,s,r));let Ce=new gh(D,O);this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let x=he.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=he.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(x){x!==void 0&&(ae=x,this.setSize(We,Q,!1))},this.getSize=function(x){return x.set(We,Q)},this.setSize=function(x,F,$=!0){if(Ce.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}We=x,Q=F,t.width=Math.floor(x*ae),t.height=Math.floor(F*ae),$===!0&&(t.style.width=x+"px",t.style.height=F+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(We*ae,Q*ae).floor()},this.setDrawingBufferSize=function(x,F,$){We=x,Q=F,ae=$,t.width=Math.floor(x*$),t.height=Math.floor(F*$),this.setViewport(0,0,x,F)},this.setEffects=function(x){if(b===mn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let F=0;F<x.length;F++)if(x[F].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(se)},this.getViewport=function(x){return x.copy(ve)},this.setViewport=function(x,F,$,H){x.isVector4?ve.set(x.x,x.y,x.z,x.w):ve.set(x,F,$,H),c.viewport(se.copy(ve).multiplyScalar(ae).round())},this.getScissor=function(x){return x.copy(Ke)},this.setScissor=function(x,F,$,H){x.isVector4?Ke.set(x.x,x.y,x.z,x.w):Ke.set(x,F,$,H),c.scissor(ze.copy(Ke).multiplyScalar(ae).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(x){c.setScissorTest(pt=x)},this.setOpaqueSort=function(x){be=x},this.setTransparentSort=function(x){Oe=x},this.getClearColor=function(x){return x.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,$=!0){let H=0;if(x){let G=!1;if(ue!==null){let Me=ue.texture.format;G=g.has(Me)}if(G){let Me=ue.texture.type,Ee=p.has(Me),Se=Je.getClearColor(),Le=Je.getClearAlpha(),Be=Se.r,st=Se.g,ht=Se.b;Ee?(R[0]=Be,R[1]=st,R[2]=ht,R[3]=Le,O.clearBufferuiv(O.COLOR,0,R)):(N[0]=Be,N[1]=st,N[2]=ht,N[3]=Le,O.clearBufferiv(O.COLOR,0,N))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Mt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Pn,!1),Je.dispose(),xe.dispose(),me.dispose(),T.dispose(),W.dispose(),ie.dispose(),pe.dispose(),ce.dispose(),ge.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Lh),Ce.removeEventListener("sessionend",Dh),Ui.stop()};function Mt(x){x.preventDefault(),Wl("WebGLRenderer: Context Lost."),L=!0}function gt(){Wl("WebGLRenderer: Context Restored."),L=!1;let x=w.autoReset,F=Ve.enabled,$=Ve.autoUpdate,H=Ve.needsUpdate,G=Ve.type;Ae(),w.autoReset=x,Ve.enabled=F,Ve.autoUpdate=$,Ve.needsUpdate=H,Ve.type=G}function Pn(x){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Gn(x){let F=x.target;F.removeEventListener("dispose",Gn),ud(F)}function ud(x){dd(x),T.remove(x)}function dd(x){let F=T.get(x).programs;F!==void 0&&(F.forEach(function($){ge.releaseProgram($)}),x.isShaderMaterial&&ge.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,$,H,G,Me){F===null&&(F=Et);let Ee=G.isMesh&&G.matrixWorld.determinantAffine()<0,Se=md(x,F,$,H,G);c.setMaterial(H,Ee);let Le=$.index,Be=1;if(H.wireframe===!0){if(Le=K.getWireframeAttribute($),Le===void 0)return;Be=2}let st=$.drawRange,ht=$.attributes.position,De=st.start*Be,_t=(st.start+st.count)*Be;Me!==null&&(De=Math.max(De,Me.start*Be),_t=Math.min(_t,(Me.start+Me.count)*Be)),Le!==null?(De=Math.max(De,0),_t=Math.min(_t,Le.count)):ht!=null&&(De=Math.max(De,0),_t=Math.min(_t,ht.count));let Ot=_t-De;if(Ot<0||Ot===1/0)return;pe.setup(G,H,Se,$,Le);let Rt,St=re;if(Le!==null&&(Rt=j.get(Le),St=Y,St.setIndex(Rt)),G.isMesh)H.wireframe===!0?(c.setLineWidth(H.wireframeLinewidth*At()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(G.isLine){let Jt=H.linewidth;Jt===void 0&&(Jt=1),c.setLineWidth(Jt*At()),G.isLineSegments?St.setMode(O.LINES):G.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else G.isPoints?St.setMode(O.POINTS):G.isSprite&&St.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(he.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Jt=G._multiDrawStarts,Te=G._multiDrawCounts,rn=G._multiDrawCount,ut=Le?j.get(Le).bytesPerElement:1,Mn=T.get(H).currentProgram.getUniforms();for(let Wn=0;Wn<rn;Wn++)Mn.setValue(O,"_gl_DrawID",Wn),St.render(Jt[Wn]/ut,Te[Wn])}else if(G.isInstancedMesh)St.renderInstances(De,Ot,G.count);else if($.isInstancedBufferGeometry){let Jt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Te=Math.min($.instanceCount,Jt);St.renderInstances(De,Ot,Te)}else St.render(De,Ot)};function Ph(x,F,$,H){V!==null&&x.isNodeMaterial&&V.setObject(H,x),Xe===!0&&ke.setState(x,$,!1),x.transparent===!0&&x.side===Zt&&x.forceSinglePass===!1?(x.side=ln,x.needsUpdate=!0,Er(x,F,H),x.side=Ai,x.needsUpdate=!0,Er(x,F,H),x.side=Zt):Er(x,F,H)}this.compile=function(x,F,$=null){$===null&&($=x),V!==null&&V.renderStart(x,F,$),v=me.get($),v.init(F),y.push(v),$.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),x!==$&&x.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights(),V!==null&&V.updateLights(v.state.lightsArray),lt=this.localClippingEnabled,Xe=ke.init(this.clippingPlanes,lt),Xe===!0&&ke.setGlobalState(this.clippingPlanes,F),V!==null&&Ve.render(v.state.shadowsArray,$,F);let H=new Set;return x.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Me=G.material;if(Me)if(Array.isArray(Me))for(let Ee=0;Ee<Me.length;Ee++){let Se=Me[Ee];Ph(Se,$,F,G),H.add(Se)}else Ph(Me,$,F,G),H.add(Me)}),v=y.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(x,F,$=null){let H=this.compile(x,F,$);return new Promise(G=>{function Me(){if(H.forEach(function(Ee){let Le=T.get(Ee).currentProgram;(Le===void 0||Le.isReady())&&H.delete(Ee)}),H.size===0){G(x);return}setTimeout(Me,10)}he.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Xo=null;function fd(x){Xo&&Xo(x)}function Lh(){Ui.stop()}function Dh(){Ui.start()}let Ui=new Mu;Ui.setAnimationLoop(fd),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(x){Xo=x,Ce.setAnimationLoop(x),x===null?Ui.stop():Ui.start()},Ce.addEventListener("sessionstart",Lh),Ce.addEventListener("sessionend",Dh),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(x,F);let $=Ce.enabled===!0&&Ce.isPresenting===!0,H=E!==null&&(ue===null||$)&&E.begin(D,ue);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(F),F=Ce.getCamera()),x.isScene===!0&&x.onBeforeRender(D,x,F,ue),v=me.get(x,y.length),v.init(F),v.state.textureUnits=P.getTextureUnits(),y.push(v),je.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),tt.setFromProjectionMatrix(je,Un,F.reversedDepth),lt=this.localClippingEnabled,Xe=ke.init(this.clippingPlanes,lt),A=xe.get(x,C.length),A.init(),C.push(A),Ce.enabled===!0&&Ce.isPresenting===!0){let Ee=D.xr.getDepthSensingMesh();Ee!==null&&qo(Ee,F,-1/0,D.sortObjects)}qo(x,F,0,D.sortObjects),A.finish(),V!==null&&V.updateLights(v.state.lightsArray),D.sortObjects===!0&&A.sort(be,Oe),ft=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,ft&&Je.addToRenderList(A,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Xe===!0&&ke.beginShadows();let G=v.state.shadowsArray;if(Ve.render(G,x,F),Xe===!0&&ke.endShadows(),(H&&E.hasRenderPass())===!1){let Ee=A.opaque,Se=A.transmissive;if(v.setupLights(),F.isArrayCamera){let Le=F.cameras;if(Se.length>0)for(let Be=0,st=Le.length;Be<st;Be++){let ht=Le[Be];Uh(Ee,Se,x,ht)}ft&&Je.render(x);for(let Be=0,st=Le.length;Be<st;Be++){let ht=Le[Be];Nh(A,x,ht,ht.viewport)}}else Se.length>0&&Uh(Ee,Se,x,F),ft&&Je.render(x),Nh(A,x,F)}ue!==null&&ee===0&&(P.updateMultisampleRenderTarget(ue),P.updateRenderTargetMipmap(ue)),H&&E.end(D),x.isScene===!0&&x.onAfterRender(D,x,F),pe.resetDefaultState(),Z=-1,le=null,y.pop(),y.length>0?(v=y[y.length-1],P.setTextureUnits(v.state.textureUnits),Xe===!0&&ke.setGlobalState(D.clippingPlanes,v.state.camera)):v=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,V!==null&&V.renderEnd()};function qo(x,F,$,H){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)$=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLightProbeGrid)v.pushLightProbeGrid(x);else if(x.isLight)v.pushLight(x),x.castShadow&&v.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(tt)){H&&bt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(je);let Ee=ie.update(x),Se=x.material;Se.visible&&A.push(x,Ee,Se,$,bt.z,null,F)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(tt))){let Ee=ie.update(x),Se=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),bt.copy(x.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),bt.copy(Ee.boundingSphere.center)),bt.applyMatrix4(x.matrixWorld).applyMatrix4(je)),Array.isArray(Se)){let Le=Ee.groups;for(let Be=0,st=Le.length;Be<st;Be++){let ht=Le[Be],De=Se[ht.materialIndex];De&&De.visible&&A.push(x,Ee,De,$,bt.z,ht,F)}}else Se.visible&&A.push(x,Ee,Se,$,bt.z,null,F)}}let Me=x.children;for(let Ee=0,Se=Me.length;Ee<Se;Ee++)qo(Me[Ee],F,$,H)}function Nh(x,F,$,H){let{opaque:G,transmissive:Me,transparent:Ee}=x;v.setupLightsView($),Xe===!0&&ke.setGlobalState(D.clippingPlanes,$),H&&c.viewport(se.copy(H)),G.length>0&&Tr(G,F,$),Me.length>0&&Tr(Me,F,$),Ee.length>0&&Tr(Ee,F,$),c.buffers.depth.setTest(!0),c.buffers.depth.setMask(!0),c.buffers.color.setMask(!0),c.setPolygonOffset(!1)}function Uh(x,F,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[H.id]===void 0){let De=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[H.id]=new pn(1,1,{generateMipmaps:!0,type:De?Vn:mn,minFilter:Ci,samples:Math.max(4,M.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Me=v.state.transmissionRenderTarget[H.id],Ee=H.viewport||se;Me.setSize(Ee.z*D.transmissionResolutionScale,Ee.w*D.transmissionResolutionScale);let Se=D.getRenderTarget(),Le=D.getActiveCubeFace(),Be=D.getActiveMipmapLevel();D.setRenderTarget(Me),D.getClearColor(it),Ze=D.getClearAlpha(),Ze<1&&D.setClearColor(16777215,.5),D.clear(),ft&&Je.render($);let st=D.toneMapping;D.toneMapping=kn;let ht=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),v.setupLightsView(H),Xe===!0&&ke.setGlobalState(D.clippingPlanes,H),Tr(x,$,H),P.updateMultisampleRenderTarget(Me),P.updateRenderTargetMipmap(Me),he.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let _t=0,Ot=F.length;_t<Ot;_t++){let Rt=F[_t],{object:St,geometry:Jt,material:Te,group:rn}=Rt;if(Te.side===Zt&&St.layers.test(H.layers)){let ut=Te.side;Te.side=ln,Te.needsUpdate=!0,Fh(St,$,H,Jt,Te,rn),Te.side=ut,Te.needsUpdate=!0,De=!0}}De===!0&&(P.updateMultisampleRenderTarget(Me),P.updateRenderTargetMipmap(Me))}D.setRenderTarget(Se,Le,Be),D.setClearColor(it,Ze),ht!==void 0&&(H.viewport=ht),D.toneMapping=st}function Tr(x,F,$){let H=F.isScene===!0?F.overrideMaterial:null;for(let G=0,Me=x.length;G<Me;G++){let Ee=x[G],{object:Se,geometry:Le,group:Be}=Ee,st=Ee.material;st.allowOverride===!0&&H!==null&&(st=H),Se.layers.test($.layers)&&Fh(Se,F,$,Le,st,Be)}}function Fh(x,F,$,H,G,Me){V!==null&&G.isNodeMaterial&&V.setObject(x,G),x.onBeforeRender(D,F,$,H,G,Me),x.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),G.onBeforeRender(D,F,$,H,x,Me),G.transparent===!0&&G.side===Zt&&G.forceSinglePass===!1?(G.side=ln,G.needsUpdate=!0,D.renderBufferDirect($,F,H,G,x,Me),G.side=Ai,G.needsUpdate=!0,D.renderBufferDirect($,F,H,G,x,Me),G.side=Zt):D.renderBufferDirect($,F,H,G,x,Me),x.onAfterRender(D,F,$,H,G,Me)}function Er(x,F,$){F.isScene!==!0&&(F=Et);let H=T.get(x),G=v.state.lights,Me=v.state.shadowsArray,Ee=G.state.version,Se=ge.getParameters(x,G.state,Me,F,$,v.state.lightProbeGridArray),Le=ge.getProgramCacheKey(Se),Be=H.programs;H.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let st=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;H.envMap=W.get(x.envMap||H.environment,st),H.envMapRotation=H.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,Be===void 0&&(x.addEventListener("dispose",Gn),Be=new Map,H.programs=Be);let ht=Be.get(Le);if(ht!==void 0){if(H.currentProgram===ht&&H.lightsStateVersion===Ee)return kh(x,Se),ht}else Se.uniforms=ge.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,$,Se),x.onBeforeCompile(Se,D),ht=ge.acquireProgram(Se,Le),Be.set(Le,ht),H.uniforms=Se.uniforms;let De=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(De.clippingPlanes=ke.uniform),kh(x,Se),H.needsLights=_d(x),H.lightsStateVersion=Ee,H.needsLights&&(De.ambientLightColor.value=G.state.ambient,De.lightProbe.value=G.state.probe,De.sunLights.value=G.state.sun,De.sunLightShadows.value=G.state.sunShadow,De.directionalLights.value=G.state.directional,De.directionalLightShadows.value=G.state.directionalShadow,De.spotLights.value=G.state.spot,De.spotLightShadows.value=G.state.spotShadow,De.rectAreaLights.value=G.state.rectArea,De.ltc_1.value=G.state.rectAreaLTC1,De.ltc_2.value=G.state.rectAreaLTC2,De.pointLights.value=G.state.point,De.pointLightShadows.value=G.state.pointShadow,De.hemisphereLights.value=G.state.hemi,De.sunShadowMatrix.value=G.state.sunShadowMatrix,De.sunShadowCascade.value=G.state.sunShadowCascade,De.directionalShadowMatrix.value=G.state.directionalShadowMatrix,De.spotLightMatrix.value=G.state.spotLightMatrix,De.spotLightMap.value=G.state.spotLightMap,De.pointShadowMatrix.value=G.state.pointShadowMatrix),H.lightProbeGrid=v.state.lightProbeGridArray.length>0,H.currentProgram=ht,H.uniformsList=null,ht}function Oh(x){if(x.uniformsList===null){let F=x.currentProgram.getUniforms();x.uniformsList=Ps.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function kh(x,F){let $=T.get(x);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function pd(x,F){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;S.setFromMatrixPosition(F.matrixWorld);for(let $=0,H=x.length;$<H;$++){let G=x[$];if(G.texture!==null&&G.boundingBox.containsPoint(S))return G}return null}function md(x,F,$,H,G){F.isScene!==!0&&(F=Et),P.resetTextureUnits();let Me=F.fog,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Se=ue===null?D.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ct.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Be=W.get(H.envMap||Ee,Le),st=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,Ot=!!$.morphAttributes.color,Rt=kn;H.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Rt=D.toneMapping);let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Jt=St!==void 0?St.length:0,Te=T.get(H),rn=v.state.lights;if(Xe===!0&&(lt===!0||x!==le)){let Tt=x===le&&H.id===Z;ke.setState(H,x,Tt)}let ut=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==rn.state.version||Te.outputColorSpace!==Se||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==Be||H.fog===!0&&Te.fog!==Me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ke.numPlanes||Te.numIntersection!==ke.numIntersection)||Te.vertexAlphas!==st||Te.vertexTangents!==ht||Te.morphTargets!==De||Te.morphNormals!==_t||Te.morphColors!==Ot||Te.toneMapping!==Rt||Te.morphTargetsCount!==Jt||!!Te.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,Te.__version=H.version);let Mn=Te.currentProgram;ut===!0&&(Mn=Er(H,F,G),V&&H.isNodeMaterial&&V.onUpdateProgram(H,Mn,Te));let Wn=!1,li=!1,Ji=!1,wt=Mn.getUniforms(),Nt=Te.uniforms;if(c.useProgram(Mn.program)&&(Wn=!0,li=!0,Ji=!0),H.id!==Z&&(Z=H.id,li=!0),Te.needsLights){let Tt=pd(v.state.lightProbeGridArray,G);Te.lightProbeGrid!==Tt&&(Te.lightProbeGrid=Tt,li=!0)}if(Wn||le!==x){c.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",x.projectionMatrix),wt.setValue(O,"viewMatrix",x.matrixWorldInverse);let ci=wt.map.cameraPosition;ci!==void 0&&ci.setValue(O,mt.setFromMatrixPosition(x.matrixWorld)),M.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&wt.setValue(O,"isOrthographic",x.isOrthographicCamera===!0),le!==x&&(le=x,li=!0,Ji=!0)}if(Te.needsLights&&(rn.state.sunShadowMap.length>0&&wt.setValue(O,"sunShadowMap",rn.state.sunShadowMap,P),rn.state.directionalShadowMap.length>0&&wt.setValue(O,"directionalShadowMap",rn.state.directionalShadowMap,P),rn.state.spotShadowMap.length>0&&wt.setValue(O,"spotShadowMap",rn.state.spotShadowMap,P),rn.state.pointShadowMap.length>0&&wt.setValue(O,"pointShadowMap",rn.state.pointShadowMap,P)),G.isSkinnedMesh){wt.setOptional(O,G,"bindMatrix"),wt.setOptional(O,G,"bindMatrixInverse");let Tt=G.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),wt.setValue(O,"boneTexture",Tt.boneTexture,P))}G.isBatchedMesh&&(wt.setOptional(O,G,"batchingTexture"),wt.setValue(O,"batchingTexture",G._matricesTexture,P),wt.setOptional(O,G,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",G._indirectTexture,P),wt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",G._colorsTexture,P));let hi=$.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&k.update(G,$,Mn),(li||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,wt.setValue(O,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Nt.envMapIntensity.value=F.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=s_()),li){if(wt.setValue(O,"toneMappingExposure",D.toneMappingExposure),Te.needsLights&&gd(Nt,Ji),Me&&H.fog===!0&&Pe.refreshFogUniforms(Nt,Me),Pe.refreshMaterialUniforms(Nt,H,ae,Q,v.state.transmissionRenderTarget[x.id]),Te.needsLights&&Te.lightProbeGrid){let Tt=Te.lightProbeGrid;Nt.probesSH.value=Tt.texture,Nt.probesMin.value.copy(Tt.boundingBox.min),Nt.probesMax.value.copy(Tt.boundingBox.max),Nt.probesResolution.value.copy(Tt.resolution)}Ps.upload(O,Oh(Te),Nt,P)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ps.upload(O,Oh(Te),Nt,P),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&wt.setValue(O,"center",G.center),wt.setValue(O,"modelViewMatrix",G.modelViewMatrix),wt.setValue(O,"normalMatrix",G.normalMatrix),wt.setValue(O,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Tt=H.uniformsGroups;for(let ci=0,ji=Tt.length;ci<ji;ci++){let zh=Tt[ci];ce.update(zh,Mn),ce.bind(zh,Mn)}}return Mn}function gd(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.sunLights.needsUpdate=F,x.sunLightShadows.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function _d(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(x,F,$){let H=T.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),T.get(x.texture).__webglTexture=F,T.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){let $=T.get(x);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(x,F=0,$=0){ue=x,ne=F,ee=$;let H=null,G=!1,Me=!1;if(x){let Se=T.get(x);if(Se.__useDefaultFramebuffer!==void 0){c.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),se.copy(x.viewport),ze.copy(x.scissor),Re=x.scissorTest,c.viewport(se),c.scissor(ze),c.setScissorTest(Re),Z=-1;return}else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(x);else if(Se.__hasExternalTextures)P.rebindTextures(x,T.get(x.texture).__webglTexture,T.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let st=x.depthTexture;if(Se.__boundDepthTexture!==st){if(st!==null&&T.has(st)&&(x.width!==st.image.width||x.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(x)}}let Le=x.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let Be=T.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Be[F])?H=Be[F][$]:H=Be[F],G=!0):x.samples>0&&P.useMultisampledRTT(x)===!1?H=T.get(x).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[$]:H=Be,se.copy(x.viewport),ze.copy(x.scissor),Re=x.scissorTest}else se.copy(ve).multiplyScalar(ae).floor(),ze.copy(Ke).multiplyScalar(ae).floor(),Re=pt;if($!==0&&(H=X),c.bindFramebuffer(O.FRAMEBUFFER,H)&&c.drawBuffers(x,H),c.viewport(se),c.scissor(ze),c.setScissorTest(Re),G){let Se=T.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,$)}else if(Me){let Se=F;for(let Le=0;Le<x.textures.length;Le++){let Be=T.get(x.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Be.__webglTexture,$,Se)}}else if(x!==null&&$!==0){let Se=T.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,$)}Z=-1};function Bh(x){let F=T.get(x);return(F.__readFormat!==x.format||F.__readType!==x.type)&&(F.__readFormat=x.format,F.__readType=x.type,F.__formatReadable=M.textureFormatReadable(x.format),F.__typeReadable=M.textureTypeReadable(x.type)),F}this.readRenderTargetPixels=function(x,F,$,H,G,Me,Ee,Se=0){if(!(x&&x.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=T.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){c.bindFramebuffer(O.FRAMEBUFFER,Le);try{let Be=x.textures[Se],st=Be.format,ht=Be.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);let De=Bh(Be);if(De.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-H&&$>=0&&$<=x.height-G&&O.readPixels(F,$,H,G,oe.convert(st),oe.convert(ht),Me)}finally{let Be=ue!==null?T.get(ue).__webglFramebuffer:null;c.bindFramebuffer(O.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(x,F,$,H,G,Me,Ee,Se=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=T.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le)if(F>=0&&F<=x.width-H&&$>=0&&$<=x.height-G){c.bindFramebuffer(O.FRAMEBUFFER,Le);let Be=x.textures[Se],st=Be.format,ht=Be.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);let De=Bh(Be);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,Me.byteLength,O.STREAM_READ),O.readPixels(F,$,H,G,oe.convert(st),oe.convert(ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ot=ue!==null?T.get(ue).__webglFramebuffer:null;c.bindFramebuffer(O.FRAMEBUFFER,Ot);let Rt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Jc(O,Rt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Me),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_t),O.deleteSync(Rt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,$=0){let H=Math.pow(2,-$),G=Math.floor(x.image.width*H),Me=Math.floor(x.image.height*H),Ee=F!==null?F.x:0,Se=F!==null?F.y:0;P.setTexture2D(x,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Ee,Se,G,Me),c.unbindTexture()},this.copyTextureToTexture=function(x,F,$=null,H=null,G=0,Me=0){let Ee,Se,Le,Be,st,ht,De,_t,Ot,Rt=x.isCompressedTexture?x.mipmaps[Me]:x.image;if($!==null)Ee=$.max.x-$.min.x,Se=$.max.y-$.min.y,Le=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,st=$.min.y,ht=$.isBox3?$.min.z:0;else{let Nt=Math.pow(2,-G);Ee=Math.floor(Rt.width*Nt),Se=Math.floor(Rt.height*Nt),x.isDataArrayTexture?Le=Rt.depth:x.isData3DTexture?Le=Math.floor(Rt.depth*Nt):Le=1,Be=0,st=0,ht=0}H!==null?(De=H.x,_t=H.y,Ot=H.z):(De=0,_t=0,Ot=0);let St=oe.convert(F.format),Jt=oe.convert(F.type),Te;F.isData3DTexture?(P.setTexture3D(F,0),Te=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Te=O.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Te=O.TEXTURE_2D),c.activeTexture(O.TEXTURE0),c.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),c.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),c.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let rn=c.getParameter(O.UNPACK_ROW_LENGTH),ut=c.getParameter(O.UNPACK_IMAGE_HEIGHT),Mn=c.getParameter(O.UNPACK_SKIP_PIXELS),Wn=c.getParameter(O.UNPACK_SKIP_ROWS),li=c.getParameter(O.UNPACK_SKIP_IMAGES);c.pixelStorei(O.UNPACK_ROW_LENGTH,Rt.width),c.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt.height),c.pixelStorei(O.UNPACK_SKIP_PIXELS,Be),c.pixelStorei(O.UNPACK_SKIP_ROWS,st),c.pixelStorei(O.UNPACK_SKIP_IMAGES,ht);let Ji=x.isDataArrayTexture||x.isData3DTexture,wt=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){let Nt=T.get(x),hi=T.get(F),Tt=T.get(Nt.__renderTarget),ci=T.get(hi.__renderTarget);c.bindFramebuffer(O.READ_FRAMEBUFFER,Tt.__webglFramebuffer),c.bindFramebuffer(O.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let ji=0;ji<Le;ji++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,T.get(x).__webglTexture,G,ht+ji),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,T.get(F).__webglTexture,Me,Ot+ji)),O.blitFramebuffer(Be,st,Ee,Se,De,_t,Ee,Se,O.DEPTH_BUFFER_BIT,O.NEAREST);c.bindFramebuffer(O.READ_FRAMEBUFFER,null),c.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||x.isRenderTargetTexture||T.has(x)){let Nt=T.get(x),hi=T.get(F);c.bindFramebuffer(O.READ_FRAMEBUFFER,U),c.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Tt=0;Tt<Le;Tt++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.__webglTexture,G,ht+Tt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nt.__webglTexture,G),wt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hi.__webglTexture,Me,Ot+Tt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hi.__webglTexture,Me),G!==0?O.blitFramebuffer(Be,st,Ee,Se,De,_t,Ee,Se,O.COLOR_BUFFER_BIT,O.NEAREST):wt?O.copyTexSubImage3D(Te,Me,De,_t,Ot+Tt,Be,st,Ee,Se):O.copyTexSubImage2D(Te,Me,De,_t,Be,st,Ee,Se);c.bindFramebuffer(O.READ_FRAMEBUFFER,null),c.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wt?x.isDataTexture||x.isData3DTexture?O.texSubImage3D(Te,Me,De,_t,Ot,Ee,Se,Le,St,Jt,Rt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,Me,De,_t,Ot,Ee,Se,Le,St,Rt.data):O.texSubImage3D(Te,Me,De,_t,Ot,Ee,Se,Le,St,Jt,Rt):x.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Me,De,_t,Ee,Se,St,Jt,Rt.data):x.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Me,De,_t,Rt.width,Rt.height,St,Rt.data):O.texSubImage2D(O.TEXTURE_2D,Me,De,_t,Ee,Se,St,Jt,Rt);c.pixelStorei(O.UNPACK_ROW_LENGTH,rn),c.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut),c.pixelStorei(O.UNPACK_SKIP_PIXELS,Mn),c.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),c.pixelStorei(O.UNPACK_SKIP_IMAGES,li),Me===0&&F.generateMipmaps&&O.generateMipmap(Te),c.unbindTexture()},this.initRenderTarget=function(x){T.get(x).__webglFramebuffer===void 0&&P.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?P.setTextureCube(x,0):x.isData3DTexture?P.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?P.setTexture2DArray(x,0):P.setTexture2D(x,0),c.unbindTexture()},this.resetState=function(){ne=0,ee=0,ue=null,c.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Pu={type:"change"},xh={type:"start"},Du={type:"end"},Io=new xi,Lu=new qt,r_=Math.cos(70*ql.DEG2RAD),Vt=new B,gn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yh=1e-6,Po=class extends hr{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ti.ROTATE,MIDDLE:Ti.DOLLY,RIGHT:Ti.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new on,this._lastTargetPosition=new B,this._quat=new on().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mi,this._sphericalDelta=new Mi,this._scale=1,this._panOffset=new B,this._rotateStart=new $e,this._rotateEnd=new $e,this._rotateDelta=new $e,this._panStart=new $e,this._panEnd=new $e,this._panDelta=new $e,this._dollyStart=new $e,this._dollyEnd=new $e,this._dollyDelta=new $e,this._dollyDirection=new B,this._mouse=new $e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o_.bind(this),this._onPointerDown=a_.bind(this),this._onPointerUp=l_.bind(this),this._onContextMenu=m_.bind(this),this._onMouseWheel=u_.bind(this),this._onKeyDown=d_.bind(this),this._onTouchStart=f_.bind(this),this._onTouchMove=p_.bind(this),this._onMouseDown=h_.bind(this),this._onMouseMove=c_.bind(this),this._interceptControlDown=g_.bind(this),this._interceptControlUp=__.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=gn:i>Math.PI&&(i-=gn),s<-Math.PI?s+=gn:s>Math.PI&&(s-=gn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Vt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new B(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Io.origin.copy(this.object.position),Io.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Io.direction))<r_?this.object.lookAt(this.target):(Lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Io.intersectPlane(Lu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yh||this._lastTargetPosition.distanceToSquared(this.target)>yh?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?gn/60*this.autoRotateSpeed*e:gn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Vt.copy(s).sub(this.target);let r=Vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(gn*this._rotateDelta.x/t.clientHeight),this._rotateUp(gn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new $e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function a_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function o_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function l_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function h_(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case Ti.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case Ti.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(xh)}function c_(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function u_(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(xh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Du))}function d_(n){this.enabled!==!1&&this._handleKeyDown(n)}function f_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(xh)}function p_(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function m_(n){this.enabled!==!1&&n.preventDefault()}function g_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function __(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ot={supply:{c:16751181,n:"Warm supply air"},cool:{c:7329535,n:"Cooled supply air"},ret:{c:9215231,n:"Return air"},fresh:{c:8255936,n:"Fresh outdoor air"},stale:{c:13214330,n:"Stale indoor air"},gas:{c:16767053,n:"Natural gas"},flue:{c:14708826,n:"Hot exhaust"},pvc:{c:13159634,n:"Cool exhaust / intake air"},hot:{c:16734780,n:"Hot water"},cold:{c:4172287,n:"Cold water"},warm:{c:16752704,n:"Warm return water"},drain:{c:10466442,n:"Drain / waste"},vent:{c:12172493,n:"Plumbing vent (air)"},storm:{c:5814271,n:"Rain and groundwater"},wire:{c:16763210,n:"Electricity (AC)"},dc:{c:8255936,n:"Solar power (DC)"},ctrl:{c:13038158,n:"Control signal"},hotgas:{c:16743121,n:"Refrigerant: hot gas"},liquid:{c:11111679,n:"Refrigerant: liquid"},coldgas:{c:7653375,n:"Refrigerant: cool gas"},loopout:{c:4569304,n:"Ground loop: out to the ground"},loopin:{c:6283424,n:"Ground loop: back, warmer"},radon:{c:14257407,n:"Radon in soil gas"},heat:{c:16738877,n:"Heat leaving the house"},melt:{c:10475775,n:"Meltwater"},sun:{c:16769162,n:"Sunlight"},ground:{c:6283386,n:"Grounding and bonding"},snow:{c:14674418,n:"Snow and ice"},leak:{c:16757642,n:"Warm, moist house air"},load:{c:16757575,n:"Weight on the structure"},smoke:{c:11055290,n:"Smoke"},exit:{c:6283386,n:"Way out"}},Dt={body:2106668,dark:1382686,steel:4870749,white:12172986,copper:12088115,pvc:13620182,soil:3814187,edge:9411238},Lo=new Qe,Cn=new B,y1=new xt,Nu=new on,Uu=new On,oi=n=>(Lo.setHex(n),[Lo.r,Lo.g,Lo.b]),y_=new B(1,1,1),Fu=(n,e)=>(Uu.set(e?e[0]:0,e?e[1]:0,e?e[2]:0),Nu.setFromEuler(Uu),new xt().compose(new B(n[0],n[1],n[2]),Nu,y_)),x_=[[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]],v_=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Do=class{constructor(){this.p=[],this.n=[],this.c=[],this.gp=[],this.gc=[],this.e=[],this.ec=[]}_tri(e,t,i,s,r){let a=r?this.gp:this.p,o=r?this.gc:this.c;for(let l of i)Cn.set(l[0],l[1],l[2]).applyMatrix4(e),a.push(Cn.x,Cn.y,Cn.z),o.push(s[0],s[1],s[2]),r||this.n.push(t.x,t.y,t.z)}_edge(e,t,i,s){Cn.set(t[0],t[1],t[2]).applyMatrix4(e),this.e.push(Cn.x,Cn.y,Cn.z),Cn.set(i[0],i[1],i[2]).applyMatrix4(e),this.e.push(Cn.x,Cn.y,Cn.z),this.ec.push(s[0],s[1],s[2],s[0],s[1],s[2])}box(e,t,i=Dt.body,s={}){let r=Fu(e,s.rot),a=oi(i),o=t[0]/2,l=t[1]/2,h=t[2]/2,f=new B,u=new Ye().setFromMatrix4(r);for(let[d,m]of x_){f.set(d[0],d[1],d[2]).applyMatrix3(u);let _=m.map(b=>[b[0]*o,b[1]*l,b[2]*h]);s.wire||this._tri(r,f,[_[0],_[1],_[2],_[0],_[2],_[3]],a,s.glow)}if(s.edge!==!1){let d=oi(s.edge||(s.glow?i:Dt.edge)),m=[];for(let _=0;_<8;_++)m.push([(_&1?1:-1)*o,(_&2?1:-1)*l,(_&4?1:-1)*h]);for(let[_,b]of v_)this._edge(r,m[_],m[b],d)}return this}cyl(e,t,i,s=Dt.body,r={}){let a=r.axis||"y",o=a==="x"?[0,0,-Math.PI/2]:a==="z"?[Math.PI/2,0,0]:r.rot,l=Fu(e,o),h=new Ye().setFromMatrix4(l),f=oi(s),u=r.seg||16,d=r.r2==null?t:r.r2,m=new B,_=(b,g,p)=>{let R=b/u*Math.PI*2;return[Math.cos(R)*p,g,Math.sin(R)*p]};for(let b=0;b<u;b++){let g=_(b,-i/2,t),p=_(b+1,-i/2,t),R=_(b,i/2,d),N=_(b+1,i/2,d),S=(b+.5)/u*Math.PI*2;if(m.set(Math.cos(S),0,Math.sin(S)).applyMatrix3(h),this._tri(l,m,[g,R,N,g,N,p],f,r.glow),m.set(0,1,0).applyMatrix3(h),this._tri(l,m,[[0,i/2,0],N,R],f,r.glow),m.set(0,-1,0).applyMatrix3(h),this._tri(l,m,[[0,-i/2,0],g,p],f,r.glow),r.edge!==!1){let A=oi(r.edge||(r.glow?s:Dt.edge));this._edge(l,g,p,A),this._edge(l,R,N,A),b%(u/4)===0&&this._edge(l,g,R,A)}}return this}line(e,t=Dt.edge){let i=oi(t),s=new xt;for(let r=1;r<e.length;r++)this._edge(s,e[r-1],e[r],i);return this}build(){let e=new tn;if(this.p.length){let t=new Lt;t.setAttribute("position",new nt(this.p,3)),t.setAttribute("normal",new nt(this.n,3)),t.setAttribute("color",new nt(this.c,3));let i=new Ut(t,new ir({vertexColors:!0}));e.add(i),e.userData.body=i}if(this.gp.length){let t=new Lt;t.setAttribute("position",new nt(this.gp,3)),t.setAttribute("color",new nt(this.gc,3)),e.add(new Ut(t,new An({vertexColors:!0,toneMapped:!1})))}if(this.e.length){let t=new Lt;t.setAttribute("position",new nt(this.e,3)),t.setAttribute("color",new nt(this.ec,3)),e.add(new Vi(t,new $n({vertexColors:!0,transparent:!0,opacity:.85,toneMapped:!1})))}return e}},w_=`
attribute vec3 aCol; attribute float aU; attribute float aS; attribute float aSpd;
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN;
#include <clipping_planes_pars_vertex>
void main() { vCol = aCol; vU = aU; vS = aS; vSpd = aSpd; vN = normalize(normalMatrix * normal); vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,Ou=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif`,b_=Ou+`
uniform float uTime; uniform float uReveal; uniform float uFocus; uniform float uDim; uniform float uGain;
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN;
#include <clipping_planes_pars_fragment>
void main() {
#include <clipping_planes_fragment>
  if (vS > uReveal) discard;
  float d = fract(vU * 1.7 - uTime * vSpd);
  float pulse = smoothstep(0.0, 0.14, d) * (1.0 - smoothstep(0.42, 0.72, d));
  if (vSpd == 0.0) pulse = 0.35;
  float rim = pow(1.0 - abs(vN.z), 1.6);
  float head = smoothstep(uReveal - 0.22, uReveal, vS) * step(uReveal, 98.0);
  float st = floor(vS);
  float lit = uFocus < 0.0 ? 1.0 : (abs(st - uFocus) < 0.5 ? 1.25 : uDim);
  vec3 col = vCol * (0.26 + 1.05 * pulse + 0.4 * rim) * lit + vCol * head * 1.6;
  gl_FragColor = vec4(col * uGain, 1.0);
}`,No=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.s=[],this.v=[]}_run(e,t,i,s,r,a){let o=e.map(S=>new B(S[0],S[1],S[2])),l=0,h=[];for(let S=1;S<o.length;S++){let A=o[S].distanceTo(o[S-1]);h.push(A),l+=A}if(l<1e-5)return;let f=a.gain||1,u=a.freq||1,d=oi(s).map(S=>S*f),m=oi(r??s).map(S=>S*f),_=0,b=new B,g=new B,p=new B,R=new B,N=new B;for(let S=1;S<o.length;S++){let A=h[S-1];if(A<1e-5)continue;b.subVectors(o[S],o[S-1]).normalize(),Math.abs(b.y)>.95?g.set(1,0,0):g.set(0,1,0).cross(b).normalize(),p.crossVectors(b,g).normalize();let v=a.ext,C=S===1,y=S===o.length-1;R.copy(o[S-1]).addScaledVector(b,C?0:-v),N.copy(o[S]).addScaledVector(b,y?0:v);let E=_/l,D=(_+A)/l,L=a.ring(g,p),V=L.length;for(let X=0;X<V;X++){let U=L[X],q=L[(X+1)%V],ne=[[R,U,E,_],[N,U,D,_+A],[N,q,D,_+A],[R,U,E,_],[N,q,D,_+A],[R,q,E,_]];for(let[ee,ue,Z,le]of ne)this.p.push(ee.x+ue.o.x,ee.y+ue.o.y,ee.z+ue.o.z),this.n.push(ue.n.x,ue.n.y,ue.n.z),this.c.push(d[0]+(m[0]-d[0])*Z,d[1]+(m[1]-d[1])*Z,d[2]+(m[2]-d[2])*Z),this.u.push(le*u),this.s.push(t+Z*.98),this.v.push(i*u)}_+=A}}pipe(e,t,i,s,r,a){let o=t<.03?5:8;this._run(e,i,s,r,a,{ext:t*.6,gain:t>=.07?.7:1,freq:t>=.07?.6:1,ring:(l,h)=>{let f=[];for(let u=0;u<o;u++){let d=u/o*Math.PI*2,m=new B().addScaledVector(l,Math.cos(d)).addScaledVector(h,Math.sin(d));f.push({n:m,o:m.clone().multiplyScalar(t)})}return f}})}duct(e,t,i,s,r,a,o){this._run(e,s,r,a,o,{ext:Math.min(t,i)/2,gain:.5,freq:.45,ring:(l,h)=>{let f=[],u=Math.abs(h.y)<.5,d=(u?i:t)/2,m=(u?t:i)/2;return[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([_,b])=>{f.push({n:new B().addScaledVector(l,_).addScaledVector(h,b).normalize(),o:new B().addScaledVector(l,_*d).addScaledVector(h,b*m)})}),f}})}build(e){if(!this.p.length)return null;let t=new Lt;t.setAttribute("position",new nt(this.p,3)),t.setAttribute("normal",new nt(this.n,3)),t.setAttribute("aCol",new nt(this.c,3)),t.setAttribute("aU",new nt(this.u,1)),t.setAttribute("aS",new nt(this.s,1)),t.setAttribute("aSpd",new nt(this.v,1));let i=new nn({uniforms:e,vertexShader:w_,fragmentShader:b_,transparent:!0,blending:Ts,depthWrite:!1,side:Zt,clipping:!0}),s=new Ut(t,i);return s.renderOrder=3,s}},S_=`
attribute vec3 aDir; attribute vec3 aOff; attribute vec4 aSeed; attribute vec3 aCol; attribute float aS;
uniform float uTime; uniform float uReveal; uniform float uScale; uniform float uFocus; uniform float uDim; uniform float uGain;
varying vec3 vCol; varying float vA;
#include <clipping_planes_pars_vertex>
void main() {
  float t = fract(aSeed.x + uTime * aSeed.y);
  vec3 p = position + aDir * t + aOff * (0.25 + t);
  vec4 mv = modelViewMatrix * vec4(p, 1.0); vec4 mvPosition = mv;
#include <clipping_planes_vertex>
  float on = step(aS, uReveal);
  float lit = uFocus < 0.0 ? 1.0 : (abs(floor(aS) - uFocus) < 0.5 ? 1.2 : uDim);
  vA = sin(3.14159 * t) * on * lit * uGain; vCol = aCol;
  gl_PointSize = aSeed.z * uScale * on / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,M_=Ou+`
varying vec3 vCol; varying float vA;
#include <clipping_planes_pars_fragment>
void main() {
#include <clipping_planes_fragment>
  vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = (1.0 - d); gl_FragColor = vec4(vCol * a * (0.45 + a) * vA, 1.0); }`,Uo=class{constructor(){this.p=[],this.d=[],this.o=[],this.s=[],this.c=[],this.st=[],this.seed=7}_r(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}add({at:e,dir:t,len:i=1,spread:s=.15,n:r=14,color:a,st:o=0,speed:l=.4,size:h=1,area:f}){let u=oi(a),d=Math.hypot(t[0],t[1],t[2])||1;for(let m=0;m<r;m++){let _=f?(this._r()-.5)*f[0]:0,b=f?(this._r()-.5)*f[1]:0,g=f?(this._r()-.5)*f[2]:0;this.p.push(e[0]+_,e[1]+b,e[2]+g),this.d.push(t[0]/d*i,t[1]/d*i,t[2]/d*i),this.o.push((this._r()-.5)*2*s,(this._r()-.5)*2*s,(this._r()-.5)*2*s),this.s.push(this._r(),l*(.75+this._r()*.5),h*(.7+this._r()*.6),0),this.c.push(u[0],u[1],u[2]),this.st.push(o+.5)}}build(e){if(!this.p.length)return null;let t=new Lt;t.setAttribute("position",new nt(this.p,3)),t.setAttribute("aDir",new nt(this.d,3)),t.setAttribute("aOff",new nt(this.o,3)),t.setAttribute("aSeed",new nt(this.s,4)),t.setAttribute("aCol",new nt(this.c,3)),t.setAttribute("aS",new nt(this.st,1));let i=new nn({uniforms:e,vertexShader:S_,fragmentShader:M_,transparent:!0,blending:Ts,depthWrite:!1,depthTest:!0,clipping:!0}),s=new er(t,i);return s.frustumCulled=!1,s.renderOrder=4,s}};function T_(n){let e=[[0,[.05,.1,.45]],[.25,[0,.5,.7]],[.5,[.2,.75,.3]],[.72,[1,.8,.1]],[.88,[1,.42,.08]],[1,[1,.12,.1]]];n=Math.min(1,Math.max(0,n));for(let t=1;t<e.length;t++)if(n<=e[t][0]){let[i,s]=e[t-1],[r,a]=e[t],o=(n-i)/(r-i);return[s[0]+(a[0]-s[0])*o,s[1]+(a[1]-s[1])*o,s[2]+(a[2]-s[2])*o]}return e[e.length-1][1]}var Fo=class{constructor(){this.p=[],this.c=[]}quad(e,t,i,s,r,a={}){let o=a.color!=null?oi(a.color):T_(r),l=a.gain==null?1:a.gain;for(let h of[e,t,i,e,i,s])this.p.push(h[0],h[1],h[2]),this.c.push(o[0]*l,o[1]*l,o[2]*l)}build(){if(!this.p.length)return null;let e=new Lt;e.setAttribute("position",new nt(this.p,3)),e.setAttribute("color",new nt(this.c,3));let t=new Ut(e,new An({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,side:Zt,toneMapped:!1}));return t.renderOrder=2,t}};var Ie=-5,Ne=5,Ue=-4,fe=4,J=-2.3,I=.6,z=3.5,de=6.4,Ft=8.8,_e=n=>Ft-.6*Math.abs(n),dt=.22,_n=z-.36,vh=[["z",fe,-3,I+1.55,.85,.7],["z",fe,3.6,I+1.55,.75,.7],["z",fe,-3,z+1.5,.8,.65],["z",fe,3,z+1.5,.8,.65],["z",Ue,-3,I+1.55,.85,.7],["z",Ue,1.3,I+1.8,.55,.45],["z",Ue,-3,z+1.5,.8,.65],["z",Ue,3.4,z+1.75,.4,.35],["x",Ie,.6,z+1.5,.7,.65],["x",Ne,-1.6,I+1.55,.7,.7],["x",Ne,1.6,z+1.5,.7,.65],["z",fe,3.4,-.15,.5,.28],["x",Ne,-2.2,-.15,.5,.28]],ku=([n,e,t,i,s,r],a=0)=>{let o=(l,h)=>n==="z"?[l,h,e+Math.sign(e)*a]:[e+Math.sign(e)*a,h,l];return[o(t-s,i-r),o(t+s,i-r),o(t+s,i+r),o(t-s,i+r)]};function Bu(){let n=[],e=[],t=[],i=[],s=(v,C,y=1)=>{n.push(v[0],v[1],v[2],C[0],C[1],C[2]),e.push(y,y,y,y,y,y)},r=(v,C=1,y=!0)=>{for(let E=1;E<v.length;E++)s(v[E-1],v[E],C);y&&s(v[v.length-1],v[0],C)},a=(v,C,y,E,D=1)=>{for(let L of[v,C,y,v,y,E])t.push(L[0],L[1],L[2]),i.push(D,D,D)},o=(v,C,y,E,D,L,V=.5)=>{r([[v,C,y],[E,C,y],[E,C,L],[v,C,L]],V),r([[v,D,y],[E,D,y],[E,D,L],[v,D,L]],V),[[v,y],[E,y],[E,L],[v,L]].forEach(([X,U])=>s([X,C,U],[X,D,U],V))},l=(v,C,y,E,D,L)=>{let V=(X,U)=>v==="z"?[X,U,C]:[C,U,X];r([V(y-D,E-L),V(y+D,E-L),V(y+D,E+L),V(y-D,E+L)],1),s(V(y,E-L),V(y,E+L),.55),a(V(y-D,E-L),V(y+D,E-L),V(y+D,E+L),V(y-D,E+L),2.2)},f=_e(4.55),u=5.35;[J,I,z,de].forEach((v,C)=>{r([[Ie,v,Ue],[Ne,v,Ue],[Ne,v,fe],[Ie,v,fe]],C===0?.7:1),a([Ie,v,Ue],[Ne,v,Ue],[Ne,v,fe],[Ie,v,fe],C===0?1.6:1.1)}),[[Ie,Ue],[Ne,Ue],[Ne,fe],[Ie,fe]].forEach(([v,C])=>s([v,J,C],[v,de,C],1)),r([[Ie-.2,J-.25,Ue-.2],[Ne+.2,J-.25,Ue-.2],[Ne+.2,J-.25,fe+.2],[Ie-.2,J-.25,fe+.2]],.4),a([Ie,J,fe],[Ne,J,fe],[Ne,de,fe],[Ie,de,fe],.6),a([Ie,J,Ue],[Ne,J,Ue],[Ne,de,Ue],[Ie,de,Ue],.6),a([Ie,J,Ue],[Ie,J,fe],[Ie,de,fe],[Ie,de,Ue],.6),a([Ne,J,Ue],[Ne,J,fe],[Ne,de,fe],[Ne,de,Ue],.6),s([-u,Ft,0],[u,Ft,0],1.2),[4.55,-4.55].forEach(v=>{s([-u,f,v],[u,f,v],1.2),[-u,u].forEach(C=>s([C,f,v],[C,Ft,0],1.2)),a([-u,f,v],[u,f,v],[u,Ft,0],[-u,Ft,0],.9)}),[Ie,Ne].forEach(v=>{s([v,de,Ue],[v,Ft,0],.6),s([v,de,fe],[v,Ft,0],.6)});let d=11,m=-9.5,_=11.5;r([[-d,0,m],[d,0,m],[d,0,_],[-d,0,_]],.5);for(let v=-d+2;v<d;v+=2)s([v,0,m],[v,0,_],.09);for(let v=m+1.5;v<_;v+=2)s([-d,0,v],[d,0,v],.09);r([[Ie,0,Ue],[Ne,0,Ue],[Ne,0,fe],[Ie,0,fe]],.9),[6.6,7.7,8.4].forEach(v=>s([-d,0,v],[d,0,v],.35)),a([-d,0,8.4],[d,0,8.4],[d,0,_],[-d,0,_],.9),r([[1.15,0,fe],[2.05,0,fe],[2.05,0,6.6],[1.15,0,6.6]],.3,!1),o(1,0,fe,2.2,I,fe+.7,.4),vh.forEach(v=>l(...v)),r([[1.15,I,fe],[2.05,I,fe],[2.05,I+2.1,fe],[1.15,I+2.1,fe]],1),a([1.15,I,fe],[2.05,I,fe],[2.05,I+2.1,fe],[1.15,I+2.1,fe],1.4);let b=(v,C,y,E)=>{r([[v[0],y,v[1]],[C[0],y,C[1]],[C[0],E,C[1]],[v[0],E,v[1]]],.3),a([v[0],y,v[1]],[C[0],y,C[1]],[C[0],E,C[1]],[v[0],E,v[1]],.35)};b([Ie,-.2],[-1.4,-.2],I,z),b([.2,-.2],[Ne,-.2],I,z),b([-.6,.6],[-.6,3.4],I,z),b([Ie,-.2],[-1,-.2],z,de),b([.2,-.2],[Ne,-.2],z,de),b([-.6,.6],[-.6,fe],z,de),b([1,Ue],[1,-.2],z,de),b([-1.2,-1.2],[-1.2,Ue],J,I),b([-1.2,-1.2],[Ie,-1.2],J,I);let g=(v,C,y,E)=>{s([-.5,v,y],[-.5,C,E],.4),s([.45,v,y],[.45,C,E],.4);for(let L=0;L<=12;L++){let V=L/12;s([-.5,v+(C-v)*V,y+(E-y)*V],[.45,v+(C-v)*V,y+(E-y)*V],.22)}};g(I,z,.5,3.4),g(J,I,3.4,.5),o(.5,I,-3.95,4.1,I+.9,-3.35,.5),o(2.85,I,-3.95,3.55,I+.95,-3.3,.8),o(4.2,I,-3.95,4.9,I+1.8,-3.25,.5),o(1,I+.78,-3.85,1.6,I+.92,-3.45,.9),o(1.4,I,-2.3,3.4,I+.9,-1.5,.4),o(-3.9,I,.5,-1.7,I+.75,1.3,.3),o(-4.95,I,1.5,-4.6,I+1.2,2.7,.6),o(-3.9,I+.7,-2.6,-2.1,I+.78,-1.5,.3),o(1.2,z,-3.95,2,z+.85,-3.45,.7),o(2.65,z,-3.95,3.1,z+.42,-3.3,.7),o(2.65,z+.42,-3.95,3.1,z+.85,-3.75,.7),o(3.5,z,-3.95,4.95,z+.55,-3.15,.7),o(-4.6,z,1.2,-2.6,z+.5,3,.28),o(1.8,z,1.3,3.8,z+.5,3.1,.28),o(-4.6,z,-3.2,-2.8,z+.5,-1.4,.28),o(3.2,J,-3.9,3.95,J+.95,-3.2,.6),o(4.05,J,-3.9,4.8,J+.95,-3.2,.6);let p=new tn,R=new Lt;R.setAttribute("position",new nt(n,3)),R.setAttribute("color",new nt(e,3));let N=new Vi(R,new $n({vertexColors:!0,color:10465474,transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1})),S=new Lt;S.setAttribute("position",new nt(t,3)),S.setAttribute("color",new nt(i,3));let A=new Ut(S,new An({vertexColors:!0,color:9085629,transparent:!0,opacity:.028,depthWrite:!1,side:Zt,toneMapped:!1}));return A.renderOrder=1,N.renderOrder=1,p.add(A,N),{group:p,lines:N,faces:A,setStrength(v){N.material.opacity=.42*v,A.material.opacity=.028*v}}}var ye={house:[0,2.6,0],mech:[-3,-1.2,-2.6],furnace:[-3.5,-1.3,-2.2],plenum:[-3.5,-.1,-2.4],stat:[-.62,I+1.45,1.6],filter:[-3,-1.95,-2.4],outdoor:[-5.95,.6,-2.6],tank:[-1.8,-1.3,-3.3],chimney:[-2.4,_e(.2)+.9,-.2],sidevent:[-5.3,.42,-1.5],panel:[4.85,-.9,2.5],meter:[5.14,1.5,2.5],gasmeter:[-5.3,.55,-3.7],watermain:[-.8,-1.6,3.6],stack:[2.3,2,-3.8],kitchen:[1.3,I+.9,-3.6],bath:[3,z+.6,-3.4],laundry:[3.6,J+.9,-3.5],sump:[4.4,J,.6],cleanout:[1.8,J,3.3],street:[1,-2.6,9],attic:[0,de+.8,0],upperhall:[-.6,z+.5,1.2],mainhall:[-.6,I+.5,1.2]},E_=[[-2.9,I,3.55],[3.3,I,3.55],[2.2,I,-3.1],[-1.9,I,-3.55]],A_=[[-3.2,z,3.55],[3,z,3.55],[-3.2,z,-3.55],[3.4,z,-2.2]];function hn(n,{kind:e="supply",sup:t=0,ret:i=1,puffs:s=!0}={}){let r={st:t,speed:.9},a={r:.085,st:t,speed:.9};n.duct(e,[[-3.22,dt,-2.4],[4,dt,-2.4]],{w:.5,h:.24,...r}),n.pipe(e,[[-2.9,dt,-2.2],[-2.9,dt,3.55],[-2.9,I,3.55]],a),n.pipe(e,[[3.3,dt,-2.2],[3.3,dt,3.55],[3.3,I,3.55]],a),n.pipe(e,[[2.2,dt,-2.6],[2.2,dt,-3.1],[2.2,I,-3.1]],a),n.pipe(e,[[-1.9,dt,-2.6],[-1.9,dt,-3.55],[-1.9,I,-3.55]],a),n.duct(e,[[.5,dt,-2.2],[.5,dt,-.2],[.5,_n,-.2]],{w:.34,h:.16,...r}),n.duct(e,[[.5,_n,-.2],[-3.2,_n,-.2]],{w:.34,h:.16,...r}),n.duct(e,[[.5,_n,-.2],[3.4,_n,-.2]],{w:.34,h:.16,...r}),n.pipe(e,[[-3.2,_n,-.2],[-3.2,_n,3.55],[-3.2,z,3.55]],a),n.pipe(e,[[3,_n,-.2],[3,_n,3.55],[3,z,3.55]],a),n.pipe(e,[[-3.2,_n,-.2],[-3.2,_n,-3.55],[-3.2,z,-3.55]],a),n.pipe(e,[[3.4,_n,-.2],[3.4,_n,-2.2],[3.4,z,-2.2]],a),[...E_,...A_].forEach(([l,h,f])=>{n.glow([l,h+.02,f],[.42,.03,.16],ot[e].c),s&&n.emit(e,{at:[l,h+.05,f],dir:[0,1,0],len:1.5,spread:.22,n:9,st:t,speed:.32,size:1.1})});let o={w:.5,h:.24,st:i,speed:.8};n.duct("ret",[[-.6,z+.5,1.2],[-.6,dt,1.2]],{w:.4,h:.14,st:i,speed:.8}),n.duct("ret",[[-.6,dt,1.2],[-.6,dt,-1.3],[-2.6,dt,-1.3],[-2.6,-1.95,-1.3],[-2.6,-1.95,-2.4],[-3.17,-1.95,-2.4]],o),[I,z].forEach(l=>{n.glow([-.6,l+.5,1.2],[.04,.4,.7],ot.ret.c),n.emit("ret",{at:[-2,l+.5,1.2],dir:[1,0,0],len:1.35,spread:.2,n:9,st:i,speed:.4,size:1})}),n.glow([-3.14,-1.95,-2.4],[.05,.5,.62],15332048)}function $t(n,{type:e="gas",coil:t=!1,he:i=!0,st:s={}}={}){let r=s.fire||0,a=s.hx==null?r:s.hx,o=s.air||0;n.box([-3.5,-1.45,-2.4],[.62,1.5,.75],e==="geo"?2568762:Dt.body),n.line([[-3.81,-1.72,-2.02],[-3.19,-1.72,-2.02]]),n.glow([-3.5,-1.98,-2.02],[.36,.2,.012],3359055),t?(n.box([-3.5,-.47,-2.4],[.64,.46,.77],3752525),n.box([-3.5,.05,-2.4],[.56,.58,.66],Dt.steel)):n.box([-3.5,-.18,-2.4],[.56,1.04,.66],Dt.steel),e==="gas"&&(n.glow([-3.5,-1.2,-2.02],[.42,.07,.014],16747050),n.glow([-3.5,-1.3,-2.02],[.42,.03,.014],4891647)),(e==="elec"||e==="ah")&&[0,1,2].forEach(l=>n.glow([-3.5,-1.02-l*.12,-2.02],[.42,.035,.014],e==="ah"?9058842:16734762)),e==="geo"&&(n.glow([-3.5,-1.2,-2.02],[.3,.3,.014],2056018),n.cyl([-3.5,-1.2,-2],.12,.04,6283424,{axis:"z",glow:!0})),n.cyl([-3.5,-1.95,-2.4],.2,.34,5858158,{axis:"x",seg:14}),n.fan([-3.5,-1.95,-2.2],.17,"z",16),n.pipe("ret",[[-3.22,-1.95,-2.4],[-3.5,-1.95,-2.4],[-3.5,-1.62,-2.4],[-3.5,-.74,-2.4]],{r:.1,st:o,speed:.9,to:"supply",legend:!1}),e==="gas"&&s.fire!==!1&&([-3.68,-3.5,-3.32].forEach(l=>{n.cyl([l,-1.27,-2.2],.03,.26,16747050,{axis:"z",glow:!0,edge:!1,seg:8}),n.pipe("flue",[[l,-1.27,-2.1],[l,-1.27,-2.66],[l,-1.06,-2.66],[l,-1.06,-2.16],[l,-.86,-2.16],[l,-.86,-2.62]],{r:.034,st:r,speed:.9,legend:!1})}),i?(n.box([-3.5,-1.12,-2.72],[.5,.42,.06],6060678,{edge:10475775}),n.pipe("flue",[[-3.5,-.86,-2.62],[-3.5,-.9,-2.72],[-3.5,-1.36,-2.72]],{r:.045,st:a,speed:.7,to:"pvc",legend:!1}),n.cyl([-3.62,-1.46,-2.6],.08,.08,5858158,{axis:"z",seg:12}),n.pipe("pvc",[[-3.5,-1.36,-2.72],[-3.62,-1.46,-2.6],[-3.7,-1.46,-2.3],[-3.7,-.9,-2.3],[-3.7,-.9,-2.03]],{r:.04,st:a,speed:.7,legend:!1}),n.pipe("melt",[[-3.4,-1.34,-2.72],[-3.4,-1.9,-2.6],[-3.5,-2,-2.1]],{r:.014,st:a,speed:.4,legend:!1})):n.pipe("flue",[[-3.5,-.86,-2.62],[-3.5,-.95,-2.3],[-3.5,-.95,-2.03]],{r:.05,st:a,speed:.8,legend:!1})),(e==="elec"||e==="ah")&&[0,1,2].forEach(l=>n.cyl([-3.5,-1-l*.14,-2.4],.025,.5,e==="ah"?9058842:16734762,{axis:"x",glow:!0,edge:!1,seg:8})),e==="geo"&&(n.cyl([-3.62,-1.25,-2.55],.13,.36,1777702,{seg:14}),n.pipe("loopin",[[-3.8,-1.72,-2.75],[-3.3,-1.72,-2.75],[-3.3,-1.5,-2.75],[-3.3,-1.5,-2.25],[-3.3,-1.72,-2.25],[-3.8,-1.9,-2.6]],{r:.03,st:r,speed:.5,to:"loopout",legend:!1}),n.pipe("hotgas",[[-3.62,-1.07,-2.55],[-3.62,-.9,-2.4],[-3.4,-.84,-2.4]],{r:.022,st:r,speed:.8,legend:!1})),t&&(n.box([-3.63,-.47,-2.4],[.035,.44,.66],5211816,{rot:[0,0,-.5],edge:10475775}),n.box([-3.37,-.47,-2.4],[.035,.44,.66],5211816,{rot:[0,0,.5],edge:10475775}))}function Yi(n,e=0,t=[-3.5,-1,-2.02]){n.glow(ye.stat,[.03,.2,.26],ot.ctrl.c),n.wire("ctrl",[ye.stat,[-.62,.38,1.6],[-.62,.38,-1],[t[0],.38,-1],[t[0],.38,t[2]+.02],t],{st:e})}function cn(n,e=0,{all:t=!1,street:i=!1,tank:s=!1,svc:r=e,meter:a=e,furnace:o=!0}={}){n.box([-5.3,.6,-3.7],[.3,.36,.34],Dt.steel),n.cyl([-5.3,.88,-3.7],.09,.1,8028812);let l={r:.035,st:e,speed:.5};i&&(n.pipe("gas",[[-9.5,-1,9.4],[9.5,-1,9.4]],{r:.09,st:r,speed:.35}),n.pipe("gas",[[-5.6,-1,9.4],[-5.6,-1,-3.7],[-5.6,.4,-3.7],[-5.45,.4,-3.7]],{r:.04,st:r,speed:.5})),n.pipe("gas",[[-5.15,.45,-3.7],[-3.95,.45,-3.7]],{...l,st:a}),o&&n.pipe("gas",[[-3.95,.45,-3.7],[-3.95,-1.3,-3.7],[-3.95,-1.3,-2.5],[-3.81,-1.3,-2.5]],l),(t||s)&&(n.pipe("gas",[[-3.95,.45,-3.7],[-1.8,.45,-3.7]],l),n.pipe("gas",[[-1.8,.45,-3.7],[-1.8,-1.95,-3.7],[-1.8,-1.95,-3.58]],l)),t&&(n.pipe("gas",[[-1.8,.45,-3.7],[3.2,.45,-3.7],[3.2,I+.5,-3.7]],l),n.pipe("gas",[[-4.8,.45,-3.7],[-4.8,.45,2.1],[-4.8,I+.25,2.1]],l))}function Li(n,{st:e=0,lines:t=e,liquid:i=t,mode:s="heat",to:r=[-3.81,-.47,-2.5]}={}){n.box([-5.95,.03,-2.6],[1.25,.06,1.25],3817285,{edge:!1}),n.box([-5.95,.53,-2.6],[.95,.94,.95],2764855);for(let f=0;f<6;f++)n.line([[-6.43,.18+f*.14,-2.12],[-5.47,.18+f*.14,-2.12]],6055538);n.fan([-5.95,1.02,-2.6],.38,"y");let a=s==="heat";if(n.cyl([-5.8,.34,-2.75],.15,.42,1382686,{seg:14}),n.cyl([-5.8,.57,-2.75],.16,.03,ot.hotgas.c,{glow:!0,edge:!1,seg:14}),n.pipe(a?"coldgas":"hotgas",[[-6.38,.2,-2.16],[-6.38,.2,-3.04],[-5.52,.2,-3.04],[-5.52,.55,-3.04],[-6.38,.55,-3.04],[-6.38,.55,-2.16],[-6.38,.88,-2.16],[-6.38,.88,-3.04],[-5.52,.88,-3.04]],{r:.02,st:e,speed:.7,legend:!1}),n.emit(a?"cool":"supply",{at:[-5.95,1.05,-2.6],dir:[0,1,0],len:1.6,spread:.3,n:16,st:e,speed:.45,size:1.2}),n.emit("fresh",{at:[-7.2,.55,-2.6],dir:[1,0,0],len:.8,spread:.25,n:8,st:e,speed:.5,size:.9}),t==null)return;let o=(f,u)=>[[-5.47,.45+u,-2.5+f],[-4.4,.45+u,-2.5+f],[-4.4,r[1]+u,-2.5+f],[r[0],r[1]+u,r[2]+f]],l=o(0,0),h=o(.1,-.06);a?(n.pipe("hotgas",l,{r:.04,st:t,speed:.8}),n.pipe("liquid",h.slice().reverse(),{r:.022,st:i,speed:.6})):(n.pipe("coldgas",l.slice().reverse(),{r:.04,st:t,speed:.8}),n.pipe("liquid",h,{r:.022,st:i,speed:.6}))}function Ds(n,e=0){n.cyl([-2.9,J+.01,-1.8],.1,.02,5858158),n.pipe("drain",[[-3.5,-2,-2.02],[-3.5,-2.24,-1.9],[-2.9,-2.24,-1.8]],{r:.02,st:e,speed:.3})}var Hn=[4.85,-.45,2.5];function un(n,e={}){n.box([4.9,-.9,2.5],[.14,.9,.5],2896699);for(let t=0;t<7;t++)n.glow([4.82,-.56-t*.1,2.4],[.012,.05,.14],e.dim?5195312:16763210),n.glow([4.82,-.56-t*.1,2.6],[.012,.05,.14],e.dim?5195312:16763210)}var br=(n,e,t)=>[Hn,[4.6,.42,2.5],[4.6,.42,e],[n,.42,e],[n,t,e]];function Sn(n,{cold:e=0,hot:t=1,svc:i=e,hoseSt:s=e,street:r=!0,hose:a=!0,tankTop:o=-.7,toTank:l=!0,entry:h=!0}={}){let f={r:.032,st:e,speed:.6},u={r:.03,st:t,speed:.6};r&&(n.pipe("cold",[[-9.5,-2.7,9.9],[9.5,-2.7,9.9]],{r:.1,st:i,speed:.3}),n.pipe("cold",[[-.8,-2.7,9.9],[-.8,-2.7,3.6],[-.8,-1.25,3.6]],{r:.04,st:i,speed:.6}),n.box([-.8,-1.9,3.6],[.12,.12,.12],13187626),n.cyl([-.8,-1.55,3.6],.1,.14,Dt.steel,{axis:"z"})),e!=null&&(h&&n.pipe("cold",[[-.8,-1.25,3.6],[-.8,.32,3.6],[-.8,.32,-3]],f),l&&n.pipe("cold",[[-.8,.32,-3],[-1.66,.32,-3],[-1.66,.32,-3.3],[-1.66,o,-3.3]],f),n.pipe("cold",[[-.8,.32,-3],[2.05,.32,-3],[2.05,.32,-3.78],[2.05,z+.3,-3.78]],f),n.pipe("cold",[[2.05,I+.45,-3.78],[1.38,I+.45,-3.78],[1.38,I+.95,-3.7]],f),n.pipe("cold",[[2.05,z+.3,-3.78],[4.9,z+.3,-3.78],[4.9,z+.75,-3.78]],f),n.pipe("cold",[[2.05,z+.3,-3.78],[1.68,z+.3,-3.78],[1.68,z+.9,-3.72]],f),n.pipe("cold",[[2.88,z+.3,-3.78],[2.88,z+.55,-3.78]],f),n.pipe("cold",[[2.05,.32,-3],[3.5,.32,-3],[3.5,.32,-3.85],[3.5,J+1.15,-3.85]],f),a&&(n.pipe("cold",[[-.2,.32,-3],[-.2,.32,-4.12]],{...f,st:s}),n.glow([-.2,.32,-4.16],[.1,.1,.08],ot.cold.c))),t!=null&&(n.pipe("hot",[[-1.94,o,-3.3],[-1.94,.26,-3.3],[-1.94,.26,-3.15],[2.18,.26,-3.15],[2.18,.26,-3.84],[2.18,z+.24,-3.84]],u),n.pipe("hot",[[2.18,I+.38,-3.84],[1.22,I+.38,-3.84],[1.22,I+.95,-3.7]],u),n.pipe("hot",[[2.18,z+.24,-3.84],[4.78,z+.24,-3.84],[4.78,z+.75,-3.84]],u),n.pipe("hot",[[2.18,z+.24,-3.84],[1.52,z+.24,-3.84],[1.52,z+.9,-3.72]],u),n.pipe("hot",[[2.18,.26,-3.15],[3.66,.26,-3.15],[3.66,.26,-3.9],[3.66,J+1.15,-3.9]],u))}function yn(n,e=Dt.white,t={}){let i=t.top==null?-.7:t.top,s=t.st||0;n.cyl([-1.8,-1.45,-3.3],.3,1.5,e,{seg:20}),n.cyl([-1.8,-2.24,-3.3],.34,.06,3817285,{seg:20,edge:!1}),t.inside&&(n.pipe("cold",[[-1.66,i,-3.3],[-1.66,-2,-3.3]],{r:.022,st:s,speed:.6,legend:!1}),n.pipe("hot",[[-1.94,-.95,-3.3],[-1.94,i,-3.3]],{r:.022,st:s,speed:.6,legend:!1}),n.emit("hot",{at:[-1.8,-1.9,-3.3],dir:[0,1,0],len:1.1,spread:.12,n:12,st:s,speed:.25,size:.8,legend:!1}),n.line([[-1.8,-.72,-3.18],[-1.8,-1.75,-3.18]],13226198),t.inside==="gas"&&(n.cyl([-1.8,-2.12,-3.3],.2,.03,16747050,{glow:!0,edge:!1,seg:14}),n.pipe("flue",[[-1.8,-2.08,-3.3],[-1.8,-.72,-3.3]],{r:.05,st:s,speed:.6,legend:!1})),t.inside==="elec"&&[-1.05,-1.85].forEach(r=>n.cyl([-1.8,r,-3.2],.02,.36,16734762,{axis:"z",glow:!0,edge:!1,seg:8})))}var Zi=[[-4.86,I+2.35,.6],[-4.86,z+2.3,2.2],[-4.86,z+2.3,-2.2]];function Oo(n,{mode:e="heat",lines:t=1,air:i=2}={}){let s=e==="heat";Zi.forEach(([r,a,o],l)=>{n.box([r,a,o],[.24,.3,.95],12172986),n.glow([r+.13,a-.12,o],[.012,.03,.8],3752525);let h=[[-5.5,.85+l*.07,-2.6],[-5.12-l*.05,.85+l*.07,-2.6],[-5.12-l*.05,a,-2.6],[-5.12-l*.05,a,o],[-4.98,a,o]],f=h.map(([u,d,m])=>[u,d-.07,m+.05]);s?(n.pipe("hotgas",h,{r:.032,st:t,speed:.8}),n.pipe("liquid",f.reverse(),{r:.018,st:t,speed:.6})):(n.pipe("liquid",f,{r:.018,st:t,speed:.6}),n.pipe("coldgas",h.slice().reverse(),{r:.032,st:t,speed:.8})),n.emit(s?"supply":"cool",{at:[r+.15,a-.15,o],dir:[1,-.32,0],len:2.6,spread:.3,n:16,st:i,speed:.3,size:1.2,area:[0,0,.7]}),n.emit("ret",{at:[r+1.1,a+.5,o],dir:[-1,-.25,0],len:.95,spread:.1,n:5,st:i,speed:.3,size:.8,area:[0,0,.7]})})}var R_=["Fuel","Efficiency","Moves heat by","Also cools","Typical life"],Qn=(n,e,t,i,s,r=[])=>[["Fuel",n],["Efficiency",e],["Moves heat by",t],["Also cools",i],["Typical life",s],...r],Vu=[[-3,I,3.8,"f"],[3.6,I,3.8,"f"],[4.82,I,-1.6,"r"],[-3.9,I,-3.8,"b"],[-3,z,3.8,"f"],[3,z,3.8,"f"],[-4.82,z,.6,"l"],[4.82,z,1.6,"r"],[-3.9,z,-3.8,"b"]],Hu=([n,e,t,i])=>{let s=i==="f"||i==="b",r=.52,a=e+.3;return i==="f"?{a:[n-r,a,t],b:[n+r,a,t],s:[n-r,.42,3.7],r:[n+r,.3,3.5],along:s}:i==="b"?{a:[n-r,a,t],b:[n+r,a,t],s:[n-r,.42,-3.7],r:[n+r,.3,-3.5],along:s}:i==="l"?{a:[n,a,t-r],b:[n,a,t+r],s:[-4.6,.42,t-r],r:[-4.4,.3,t+r],along:s}:{a:[n,a,t+r],b:[n,a,t-r],s:[4.6,.42,t+r],r:[4.4,.3,t-r],along:s}};function zu(n,e){n.box([-3.5,-.95,-3.72],[.6,.9,.4],2831164),n.glow([-3.5,-1.05,-3.51],[.3,.08,.012],16747050),n.glow([-3.5,-.72,-3.51],[.2,.08,.012],5204794),n.cyl([-3.35,-.25,-3.7],.09,.14,4165466,{axis:"z"}),n.cyl([-2.85,-1.1,-3.72],.16,.42,9059122),n.pipe("cold",[[-2.85,-.89,-3.72],[-2.85,-.4,-3.72],[-3.2,-.4,-3.72]],{r:.02,st:e,speed:0,legend:!1})}function C_(n,{sup:e,ret:t,emitSt:i}){let s={r:.035,st:e,speed:.6},r={r:.035,st:t,speed:.6};n.pipe("hot",[[-3.35,-.5,-3.7],[-3.35,.42,-3.7],[-4.6,.42,-3.7],[-4.6,.42,3.7],[4.6,.42,3.7],[4.6,.42,-2.2]],s),n.pipe("warm",[[4.4,.3,-2.2],[4.4,.3,3.5],[-4.4,.3,3.5],[-4.4,.3,-3.5],[-3.2,.3,-3.5],[-3.65,.3,-3.7],[-3.65,-.5,-3.7]],r),Vu.forEach(a=>{let[o,l,h,f]=a,u=Hu(a),d=u.along?[1.25,.55,.1]:[.1,.55,1.25],m=f==="f"?[0,0,-.12]:f==="b"?[0,0,.12]:f==="l"?[.12,0,0]:[-.12,0,0];n.box([o+m[0],l+.45,h+m[2]],d,6961712,{edge:14256746});for(let _=-2;_<=2;_++)n.line(u.along?[[o+_*.2+m[0],l+.2,h+m[2]*1.5],[o+_*.2+m[0],l+.7,h+m[2]*1.5]]:[[o+m[0]*1.5,l+.2,h+_*.2],[o+m[0]*1.5,l+.7,h+_*.2]],14256746);n.pipe("hot",[u.s,[u.s[0],u.a[1],u.s[2]],u.a],{r:.022,st:e,speed:.6}),n.pipe("warm",[u.b,[u.b[0],u.r[1],u.b[2]],u.r],{r:.022,st:t,speed:.6}),n.emit("supply",{at:[o+m[0]*2,l+.75,h+m[2]*2],dir:[0,1,0],len:1.5,spread:.12,n:8,st:i,speed:.22,size:1,area:u.along?[1.1,0,.05]:[.05,0,1.1]})})}function I_(n,e,t,i,s,r=.42){let a=[],o=!1;for(let l=t;l<=i+1e-6;l+=r)a.push(o?[e,s,l]:[n,s,l],o?[n,s,l]:[e,s,l]),o=!o;return a}var wh=["Rooms far from the furnace that never warm up (duct balance or leaks)","A filter that has not been changed in three months"],Gu={id:"heating",name:"Heating",group:"Comfort",pick:"Heating type",compare:R_,icon:"M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.5C9.8 9.5 11 8 12 3zM7 21h10",summary:"How the house makes heat and gets it to every room. Change the heat source and watch the whole system change with it.",variants:[{id:"furnace-he",name:"Gas furnace \xB7 high-efficiency",blurb:"A condensing furnace burns natural gas and takes so much heat out of the exhaust that the exhaust turns to water. What is left is cool enough to leave through plastic pipe in the side wall.",facts:Qn("Natural gas","95\u201398% AFUE","Warm air in ducts","With an added AC coil","15\u201320 years",[["Venting","Plastic pipe through the side wall"]]),steps:[{t:"The thermostat calls for heat",d:"When the hallway drops below the set temperature, the thermostat closes a low-voltage circuit. The furnace runs its safety checks and starts its ignition sequence.",at:ye.stat,dist:9,az:1.1},{inside:!0,t:"Gas burns in a sealed chamber",d:"Combustion air comes in from outdoors through one plastic pipe. Gas from the meter burns inside sealed burners, so the flame never shares air with the house.",at:ye.furnace,dist:7.5,az:.5},{inside:!0,t:"Two heat exchangers take the heat",d:"Hot exhaust passes through a primary and then a secondary heat exchanger. The second cools it enough that its water vapour condenses, which releases extra heat. That water drains to the floor drain.",at:[-3.3,-1.7,-2.1],dist:5.5,az:.5},{t:"Cool exhaust leaves through the wall",d:"The exhaust is now cool enough for plastic pipe. A small fan pushes it out through the side wall, above the snow line and clear of windows.",at:ye.sidevent,dist:8,az:-.5},{t:"The blower sends warm air to every room",d:"The blower pushes house air across the hot exchangers, into the supply trunk and out through floor registers. Registers sit near outside walls and windows, where the house loses the most heat.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Cooler room air is pulled back through the hall grilles, down the return duct and through the filter. A clogged filter starves the furnace of air, which is the most common reason one overheats and shuts off.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Short cycles, or the burner shutting off early (often a dirty filter)","Snow or ice blocking the side-wall pipes","Water around the furnace base (a blocked condensate drain)","A carbon monoxide alarm: leave the house, then call"],build(n){$t(n,{type:"gas",st:{fire:1,hx:2,air:4}}),Yi(n,0),cn(n,1),n.pipe("fresh",[[-5.3,.42,-1.45],[-3.3,.42,-1.45],[-3.3,-.9,-1.45],[-3.3,-.9,-2.02]],{r:.06,st:1,speed:.7}),n.emit("fresh",{at:[-6.2,.42,-1.45],dir:[1,0,0],len:.9,spread:.12,n:6,st:1,speed:.5}),Ds(n,2),n.pipe("pvc",[[-3.7,-.9,-2.02],[-3.7,-.9,-1.6],[-3.7,.42,-1.6],[-5.3,.42,-1.6]],{r:.06,st:3,speed:.7}),n.emit("pvc",{at:[-5.3,.42,-1.6],dir:[-1,.5,0],len:1.3,spread:.2,n:12,st:3,speed:.4,size:1.3}),hn(n,{sup:4,ret:5}),n.label("Thermostat",ye.stat,0),n.label("Sealed burner",[-3.5,-1.2,-2.02],1),n.label("Gas meter",ye.gasmeter,1),n.label("Combustion air in",[-5.3,.42,-1.45],1),n.label("Condensate to the floor drain",[-2.9,J,-1.8],2),n.label("Exhaust out",[-5.3,.42,-1.6],3),n.label("Supply trunk",[1.5,dt,-2.4],4),n.label("Floor register",[-2.9,I,3.55],4),n.label("Return grille",ye.upperhall,5),n.label("Filter",ye.filter,5),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Supply air",[3.3,I+.6,3.55],0,{key:!0}),n.label("Return air",ye.mainhall,0,{key:!0})}},{id:"furnace-mid",name:"Gas furnace \xB7 mid-efficiency",blurb:"The older standard: one heat exchanger, hot exhaust, and a metal chimney through the roof. About a fifth of the heat in the gas leaves with the exhaust. New furnaces sold in Canada must now be condensing models.",facts:Qn("Natural gas","About 80% AFUE","Warm air in ducts","With an added AC coil","15\u201325 years",[["Venting","Metal chimney through the roof"]]),steps:[{t:"The thermostat calls for heat",d:"The thermostat closes a low-voltage circuit and the furnace begins its ignition sequence.",at:ye.stat,dist:9,az:1.1},{t:"The burner uses air from the basement",d:"Unlike a sealed furnace, this one burns air taken from the room around it. A combustion-air duct from outdoors keeps the basement from being starved of air.",at:ye.furnace,dist:7.5,az:.5},{inside:!0,t:"One heat exchanger, hot exhaust",d:"The flame heats a single metal heat exchanger. The exhaust leaves at well over 150 \xB0C, hot enough to rise on its own, and that heat is lost.",at:[-3.2,-.6,-1.6],dist:6,az:.5},{t:"Exhaust rises up the chimney",d:"The flue runs up through the house to the roof, usually sharing the chimney with a gas water heater. It only works while the chimney stays warm and nothing pulls air back down it.",at:[-2.4,5.2,-.2],dist:20,az:.5,el:.3},{t:"The blower sends warm air to every room",d:"House air is pushed across the hot exchanger, into the supply trunk and out through the floor registers.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Room air is pulled back through the hall grilles and the filter to be heated again.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Soot or melted plastic near the flue (exhaust spilling back into the house)","Rust flakes on the burners or a yellow, lazy flame","Bath fans, a dryer and a range hood running together can pull exhaust back down the chimney","A carbon monoxide alarm: leave the house, then call"],build(n){$t(n,{type:"gas",he:!1,st:{fire:1,hx:2,air:4}}),Yi(n,0),cn(n,1),n.pipe("fresh",[[-5.3,.42,-1.5],[-4.6,.42,-1.5],[-4.6,-2,-1.5]],{r:.07,st:1,speed:.6}),n.emit("fresh",{at:[-4.5,-1.9,-1.5],dir:[1,.25,-.5],len:1,spread:.15,n:10,st:1,speed:.35});let e=_e(.2)+.9;n.pipe("flue",[[-3.5,-.95,-2.02],[-3.5,-.95,-1.75],[-3.5,-.1,-1.75],[-2.4,-.1,-.2]],{r:.08,st:2,speed:.8}),n.pipe("flue",[[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.09,st:3,speed:.8,to:"pvc"}),n.cyl([-2.4,e+.08,-.2],.16,.1,Dt.steel),n.emit("flue",{at:[-2.4,e+.15,-.2],dir:[.3,1,0],len:1.8,spread:.3,n:16,st:3,speed:.35,size:1.4}),hn(n,{sup:4,ret:5}),n.label("Thermostat",ye.stat,0),n.label("Open burner",[-3.5,-1.2,-2.02],1),n.label("Combustion air from outdoors",[-4.6,-2,-1.5],1),n.label("Hot flue pipe",[-3.5,-.1,-1.75],2),n.label("Chimney cap",[-2.4,e,-.2],3),n.label("Supply trunk",[1.5,dt,-2.4],4),n.label("Return grille",ye.upperhall,5),n.label("Filter",ye.filter,5),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Chimney",[-2.4,e,-.2],0,{key:!0})}},{id:"furnace-elec",name:"Electric furnace",blurb:"Electric elements heat the air directly. There is no flame, no gas and no vent. Every unit of heat is bought as electricity, so running cost depends entirely on the rate you pay.",facts:Qn("Electricity","100% (1 unit of heat per unit of power)","Warm air in ducts","With an added AC coil","20\u201330 years",[["Venting","None"]]),steps:[{t:"The thermostat calls for heat",d:"The thermostat signals the furnace control board.",at:ye.stat,dist:9,az:1.1},{t:"The panel feeds a large circuit",d:"An electric furnace draws far more current than any other appliance in the house, often on its own 60 to 100 amp, 240 volt circuit. The panel and the service have to be big enough for it.",at:[1.5,0,.5],dist:17,az:.9},{inside:!0,t:"Elements switch on in stages",d:"Banks of resistance elements, like oversized toaster wires, come on one after another so the load does not hit the panel all at once.",at:ye.furnace,dist:6.5,az:.5},{t:"The blower sends warm air to every room",d:"Air blown across the hot elements goes out through the same trunk and registers a gas furnace would use.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Return air comes back through the filter",d:"Room air returns through the hall grilles and the filter.",at:[-1.6,.4,-.6],dist:11,az:.2}],watch:["Breakers that trip when the heat comes on","A panel with no spare capacity for anything else","A burning-dust smell that lasts beyond the first run of the season",...wh],build(n){$t(n,{type:"elec",st:{air:3}}),Yi(n,0),un(n),n.wire("wire",[Hn,[4.6,.42,2.5],[4.6,.42,-1.9],[-3.5,.42,-1.9],[-3.5,-.85,-1.9],[-3.5,-.85,-2.02]],{st:1,r:.03}),n.emit("supply",{at:[-3.5,-1.15,-1.95],dir:[0,0,1],len:.5,spread:.2,n:8,st:2,speed:.3}),hn(n,{sup:3,ret:4}),n.label("Thermostat",ye.stat,0),n.label("Main panel",ye.panel,1),n.label("240 V feed",[.5,.42,-1.9],1),n.label("Heating elements",[-3.5,-1.1,-2.02],2),n.label("Supply trunk",[1.5,dt,-2.4],3),n.label("Return grille",ye.upperhall,4),n.label("Filter",ye.filter,4),n.label("Electric furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Panel",ye.panel,0,{key:!0})}},{id:"heat-pump",name:"Air-source heat pump",blurb:"A heat pump moves heat instead of making it. Refrigerant picks up heat from the outdoor air, even when that air is cold, and a compressor delivers it indoors. Each unit of electricity moves two to four units of heat.",facts:Qn("Electricity","200\u2013400% (COP 2\u20134)","Warm air in ducts","Yes, it runs in reverse","About 15 years",[["Cold weather","Cold-climate models heat to about \u221225 \xB0C, with backup"]]),steps:[{t:"The outdoor coil absorbs heat",d:"Liquid refrigerant enters the outdoor coil colder than the outdoor air. The fan pulls air across the coil, and the refrigerant boils into a gas as it soaks up heat. This works below freezing because the refrigerant is colder still.",at:ye.outdoor,dist:8,az:-.7},{inside:!0,t:"The compressor raises the temperature",d:"The compressor squeezes that gas. Squeezing a gas heats it, to well above room temperature. Nearly all the electricity the system uses goes into this step.",at:ye.outdoor,dist:6.5,az:-.3},{inside:!0,t:"The indoor coil hands the heat over",d:"Hot gas travels through the larger insulated line to the coil above the air handler. House air blowing across the coil takes the heat, and the refrigerant condenses back into a liquid.",at:[-3.9,-.3,-2.4],dist:7,az:.4},{t:"The liquid goes back out and expands",d:"The liquid returns through the smaller line. An expansion valve drops its pressure, which makes it very cold, and the loop starts again.",at:[-4.8,.2,-2.5],dist:7,az:-.2},{t:"Ducts carry gentler, steadier heat",d:"Air leaves the registers at about 35 to 45 \xB0C, cooler than furnace air, so the system runs longer and more evenly. Return air comes back through the filter as usual.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Defrost and backup heat",d:"In damp cold, frost builds on the outdoor coil. The unit briefly reverses to melt it. Electric backup elements in the air handler cover defrost and the coldest hours.",at:[-4.2,-.2,-2.4],dist:9,az:-.1}],watch:["An outdoor unit buried in snow, or ice that never clears","Backup heat running most of the time (high bills)","Weak or lukewarm airflow from the registers","Blocked coil fins or a clogged filter"],build(n){$t(n,{type:"ah",coil:!0,st:{air:4}}),Yi(n,4),Li(n,{st:0,lines:2,liquid:3,mode:"heat"}),n.glow([-5.95,.35,-2.11],[.3,.3,.012],3877453),n.cyl([-5.95,.35,-2.1],.13,.03,ot.hotgas.c,{axis:"z",glow:!0}),hn(n,{sup:4,ret:4}),n.emit("supply",{at:[-3.5,-1.1,-1.95],dir:[0,0,1],len:.5,spread:.2,n:6,st:5,speed:.3}),n.emit("melt",{at:[-5.95,.2,-2.6],dir:[0,-1,0],len:.25,spread:.3,n:8,st:5,speed:.5,size:.7}),n.label("Outdoor coil and fan",[-5.95,1.1,-2.6],0),n.label("Outdoor air in",[-7.1,.55,-2.6],0),n.label("Compressor",[-5.95,.35,-2.1],1),n.label("Hot gas line",[-4.4,.45,-2.5],2),n.label("Indoor coil",[-3.5,-.47,-2.02],2),n.label("Liquid line and expansion valve",[-5.2,.39,-2.4],3),n.label("Supply trunk",[1.5,dt,-2.4],4),n.label("Return grille",ye.upperhall,4),n.label("Backup elements",[-3.5,-1.1,-2.02],5),n.label("Defrost meltwater",[-5.95,.05,-2.6],5),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Air handler and coil",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"dual-fuel",name:"Hybrid \xB7 heat pump + gas furnace",blurb:"Two heat sources share one set of ducts. The heat pump does the heating for most of the winter, and the gas furnace takes over below a set outdoor temperature. The installer picks that switch-over point from your energy rates and the equipment.",facts:Qn("Electricity and natural gas","COP 2\u20134 on the heat pump, 95%+ on gas","Warm air in ducts","Yes","About 15 years",[["Cold weather","Gas takes over in deep cold"]]),steps:[{t:"Mild cold: the heat pump runs",d:"Above the switch-over temperature the outdoor unit collects heat from the air and sends it indoors as hot refrigerant gas.",at:ye.outdoor,dist:8,az:-.7},{inside:!0,t:"A coil sits on top of the furnace",d:"The refrigerant gives up its heat in a coil mounted on the furnace outlet. The furnace blower moves the air; its burner stays off.",at:[-3.9,-.3,-2.4],dist:7,az:.4},{inside:!0,t:"Deep cold: the furnace takes over",d:"Below the switch-over temperature the control shuts the heat pump off and fires the gas furnace. The two do not run together, because hot furnace air blowing over the coil would overload the heat pump.",at:ye.furnace,dist:7.5,az:.5},{t:"Furnace exhaust leaves through the wall",d:"While it runs on gas, the furnace vents through plastic pipe in the side wall, the same as any condensing furnace.",at:ye.sidevent,dist:8,az:-.5},{t:"One set of ducts either way",d:"Whichever source is running, the heat reaches the rooms through the same trunk, registers and return.",at:[0,1.6,0],dist:22,az:.62,el:.36}],watch:["A switch-over temperature set by guesswork rather than rates","The furnace running in mild weather (a failed outdoor sensor or a heat pump fault)","Snow around the outdoor unit or the side-wall pipes",...wh.slice(1)],build(n){$t(n,{type:"gas",coil:!0,st:{fire:2,hx:2,air:4}}),Yi(n,2),Li(n,{st:0,lines:1,mode:"heat"}),cn(n,2),Ds(n,2),n.pipe("fresh",[[-5.3,.42,-1.45],[-3.3,.42,-1.45],[-3.3,-.9,-1.45],[-3.3,-.9,-2.02]],{r:.06,st:2,speed:.7}),n.pipe("pvc",[[-3.7,-.9,-2.02],[-3.7,-.9,-1.6],[-3.7,.42,-1.6],[-5.3,.42,-1.6]],{r:.06,st:3,speed:.7}),n.emit("pvc",{at:[-5.3,.42,-1.6],dir:[-1,.5,0],len:1.3,spread:.2,n:12,st:3,speed:.4,size:1.3}),n.glow([-6.6,1.3,-2.6],[.05,.16,.1],ot.ctrl.c),hn(n,{sup:4,ret:4}),n.label("Outdoor unit",[-5.95,1.1,-2.6],0),n.label("Refrigerant lines",[-4.4,.45,-2.5],1),n.label("Coil on the furnace",[-3.5,-.47,-2.02],1),n.label("Gas burner",[-3.5,-1.2,-2.02],2),n.label("Outdoor temperature sensor",[-6.6,1.3,-2.6],2),n.label("Exhaust out",[-5.3,.42,-1.6],3),n.label("Supply trunk",[1.5,dt,-2.4],4),n.label("Heat pump",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Gas furnace",[-3.5,-.7,-2.4],0,{key:!0})}},{id:"boiler",name:"Boiler + radiators",blurb:"A boiler heats water instead of air. A pump sends it through radiators, each one gives up its heat to the room, and the water comes back cooler to be heated again. There are no ducts, so cooling and fresh air need their own systems.",facts:Qn("Natural gas (or electricity)","85\u201395% AFUE","Hot water in pipes","No","20\u201330 years"),steps:[{t:"The boiler heats water",d:"A burner heats water inside a sealed heat exchanger, usually to between 60 and 80 \xB0C. Despite the name, it never boils.",at:[-3.4,-.9,-3.4],dist:6.5,az:.4},{t:"A pump circulates it",d:"A circulator pump pushes the hot water into the supply main that runs around the basement ceiling, with a branch rising to each radiator.",at:[-1,.6,1],dist:20,az:.62,el:.4},{t:"Radiators warm the room",d:"Each radiator gives off heat two ways: it radiates to people and objects, and it warms the air beside it, which rises past the window above. That is why radiators sit under windows.",at:[-3,I+.6,3.8],dist:8,az:.3},{t:"Cooler water returns",d:"Water leaves each radiator 10 to 20 degrees cooler and flows back along the return main to the boiler.",at:[1,.3,2],dist:18,az:.9,el:.45},{t:"The expansion tank absorbs pressure",d:"Water expands as it heats. A small tank with an air cushion takes up the extra volume, and a relief valve opens if the pressure ever climbs too high.",at:[-2.9,-1,-3.6],dist:5.5,az:.3}],watch:["Banging or gurgling pipes (air trapped in the system)","A radiator that is hot at the bottom and cold at the top (needs bleeding)","System pressure that keeps dropping","A relief valve that drips"],build(n){zu(n,4),cn(n,0),n.pipe("pvc",[[-3.5,-.5,-3.75],[-3.5,.42,-3.75],[-3.5,.42,-4.3]],{r:.05,st:0,speed:.6}),n.emit("pvc",{at:[-3.5,.42,-4.3],dir:[0,.5,-1],len:1.1,spread:.2,n:10,st:0,speed:.4,size:1.2}),C_(n,{sup:1,ret:3,emitSt:2}),n.label("Boiler",[-3.5,-.5,-3.72],0),n.label("Circulator pump",[-3.35,-.25,-3.7],1),n.label("Supply main",[-4.6,.42,0],1),n.label("Radiator",[-3,I+.75,3.7],2),n.label("Warm air rises past the window",[-3,I+1.8,3.6],2),n.label("Return main",[0,.3,3.5],3),n.label("Expansion tank",[-2.85,-.9,-3.72],4),n.label("Boiler",[-3.5,-.5,-3.72],0,{key:!0}),n.label("Radiators",[3,z+.75,3.7],0,{key:!0})}},{id:"radiant",name:"In-floor radiant",blurb:"Warm water runs through loops of tubing in the floor, and the whole floor becomes one large, gentle radiator. Because the surface is so big, the water only needs to be warm, not hot.",facts:Qn("Gas boiler, electric boiler or heat pump","85\u201395% AFUE with a gas boiler","Warm water in floor tubing","No","Tubing 50+ years, boiler 15\u201325"),steps:[{t:"The boiler makes warm water",d:"A boiler, or a heat pump, heats the water. A mixing valve blends it down to about 30 to 45 \xB0C, much cooler than radiators need.",at:[-3.4,-.9,-3.4],dist:6.5,az:.4},{t:"The manifold splits it into zones",d:"At the manifold the flow divides into separate loops, one per area of the house. Each loop has its own valve, and usually its own thermostat.",at:[-2.4,-.8,-3.6],dist:5.5,az:.3},{t:"Tubing snakes through the floor",d:"Each loop is one continuous length of plastic tubing with no joints in the floor. It winds back and forth at even spacing so the whole surface warms evenly.",at:[0,I,0],dist:20,az:.62,el:.75},{t:"The floor radiates heat",d:"A warm floor heats people and furniture directly rather than heating the air first. Rooms feel comfortable at a lower air temperature, with no drafts and no noise.",at:[0,I+1,1],dist:18,az:.4,el:.3},{t:"Slow, steady control",d:"A floor takes hours to warm up and hours to cool down. Radiant heat works best set to one temperature and left alone, not turned down at night.",at:[0,0,0],dist:24,az:.62,el:.4}],watch:["One zone that stays cold (a stuck valve or air in the loop)","Pressure that keeps dropping (a leak)","Thick carpet or rugs, which insulate the floor from the room","No ducts: the house still needs ventilation"],build(n){zu(n,0),cn(n,0),n.pipe("pvc",[[-3.5,-.5,-3.75],[-3.5,.42,-3.75],[-3.5,.42,-4.3]],{r:.05,st:0,speed:.6}),n.box([-2.3,-.75,-3.85],[.9,.34,.12],3752525),[-2.6,-2.4,-2.2,-2].forEach(i=>{n.glow([i,-.66,-3.78],[.06,.06,.02],ot.hot.c),n.glow([i,-.84,-3.78],[.06,.06,.02],ot.warm.c)}),n.pipe("hot",[[-3.35,-.5,-3.7],[-3.35,-.3,-3.7],[-2.75,-.3,-3.8],[-2.75,-.66,-3.8]],{r:.03,st:1,speed:.6}),n.pipe("warm",[[-1.85,-.84,-3.8],[-1.85,-.2,-3.8],[-3.65,-.2,-3.7],[-3.65,-.5,-3.7]],{r:.03,st:1,speed:.6});let e=I-.05;[[-4.6,-.9,.3,3.6,e,-2.6],[.8,4.6,.3,3.6,e,-2.4],[-4.6,4.6,-3.5,-.6,e,-2.2],[-.6,4.6,-3.4,3.4,J+.05,-2]].forEach(([i,s,r,a,o,l])=>{let h=I_(i,s,r,a,o),f=h[0],u=h[h.length-1];n.pipe("hot",[[l,-.66,-3.78],[l,o,-3.78],[f[0],o,-3.78],...h,[u[0],o,-3.7],[l+.07,o,-3.7],[l+.07,-.84,-3.78]],{r:.026,st:2,speed:.55,to:"warm"}),n.emit("supply",{at:[(i+s)/2,o+.08,(r+a)/2],dir:[0,1,0],len:1,spread:.05,n:26,st:3,speed:.16,size:.9,area:[s-i,0,a-r]})}),[[-.62,I+1.45,1.6],[4.9,I+1.45,.4],[.3,J+1.45,-1]].forEach(i=>n.glow(i,[.04,.18,.22],ot.ctrl.c)),n.label("Boiler and mixing valve",[-3.5,-.5,-3.72],0),n.label("Manifold",[-2.3,-.55,-3.85],1),n.label("One loop per zone",[-2.7,I,2],2),n.label("Basement slab loop",[2,J,0],2),n.label("Heat radiates from the floor",[2.6,I+.9,2],3),n.label("Zone thermostat",[-.62,I+1.45,1.6],4),n.label("Manifold",[-2.3,-.55,-3.85],0,{key:!0}),n.label("Tubing in the floor",[2.6,I,2],0,{key:!0})}},{id:"baseboard",name:"Electric baseboard",blurb:"A heating element in each room, each with its own thermostat. Baseboards are the simplest system to install and have almost nothing to service. Like any resistance heat, every unit of warmth is bought as electricity.",facts:Qn("Electricity","100% (1 unit of heat per unit of power)","Convection, room by room","No","20+ years"),steps:[{t:"The panel feeds each room",d:"Baseboards run on 240 volt circuits from the main panel. A whole house of them is a large electrical load, so the panel and service must be sized for it.",at:[1.5,.3,1],dist:19,az:.9,el:.4},{t:"Each room has its own thermostat",d:"A wall thermostat switches that room's heater. Empty rooms can be kept cooler, which is where baseboards save money.",at:[-4.4,I+1.3,2.9],dist:8,az:.4},{t:"The element heats the air beside it",d:"Current through the element heats metal fins. Air touching the fins warms, rises, and is replaced by cooler air drawn in along the floor. There is no fan.",at:[-3,I+.5,3.7],dist:6.5,az:.3},{t:"Heat stays in the room it is made in",d:"Nothing carries air between rooms, so a closed door keeps its heat. It also means there is no filter and no fresh-air supply: ventilation has to come from somewhere else.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Furniture or curtains against a heater (blocks airflow, and a fire risk)","A burning-dust smell that does not clear","Breakers near their limit when every room is on","Old dial thermostats that swing the temperature widely"],build(n){un(n),Vu.forEach((e,t)=>{let[i,s,r,a]=e,o=Hu(e),l=o.along?[1.3,.2,.08]:[.08,.2,1.3],h=a==="f"?[0,0,-.1]:a==="b"?[0,0,.1]:a==="l"?[.1,0,0]:[-.1,0,0],f=i+h[0],u=r+h[2];n.box([f,s+.14,u],l,3817285,{edge:16754027}),n.glow([f,s+.14,u],o.along?[1.2,.04,.09]:[.09,.04,1.2],16738858),n.wire("wire",br(o.a[0],o.a[2],s+.14),{st:0,r:.016});let d=o.along?[i+.95,s+1.4,r]:[i,s+1.4,r+.95];n.glow(d,o.along?[.2,.2,.04]:[.04,.2,.2],ot.ctrl.c),n.wire("ctrl",[d,[d[0],s+.14,d[2]]],{st:1}),n.emit("supply",{at:[f+h[0],s+.3,u+h[2]],dir:[0,1,0],len:1.5,spread:.1,n:8,st:2,speed:.22,area:o.along?[1.1,0,.05]:[.05,0,1.1]}),n.emit("ret",{at:[f+h[0]*9,s+.06,u+h[2]*9],dir:[-h[0],0,-h[2]],len:.8,spread:.04,n:4,st:2,speed:.25,size:.8,area:o.along?[1,0,0]:[0,0,1],legend:!1}),t===0&&(n.label("Baseboard heater",[f,s+.3,u],2),n.label("Room thermostat",d,1))}),n.label("Main panel",ye.panel,0),n.label("240 V circuits",[4.6,.42,0],0),n.label("Warm air rises, cool air is drawn in",[-3,I+1.3,3.5],2),n.label("No air moves between rooms",[-.6,z+1.2,.6],3),n.label("Panel",ye.panel,0,{key:!0}),n.label("A heater and thermostat in each room",[-3,z+.4,3.7],0,{key:!0})}},{id:"geothermal",name:"Ground-source heat pump",blurb:"The same heat-pump cycle, trading heat with the ground instead of the air. A few metres down, the ground holds close to the same temperature all year, so the system works from a steady source in any weather.",facts:Qn("Electricity","300\u2013500% (COP 3\u20135)","Warm air in ducts (or warm water)","Yes","Indoor unit 20\u201325 years, ground loop 50+"),steps:[{t:"A loop of pipe runs through the ground",d:"Sealed plastic pipe is buried in boreholes or trenches and filled with a water and antifreeze mix. A small pump circulates it. Real boreholes go 60 metres or more; they are shortened here.",at:[-1.5,-4.5,-6.6],dist:20,az:-2.6,el:.2},{t:"The fluid comes back warmer",d:"The fluid goes out colder than the ground and returns a few degrees warmer, having picked up heat from the soil and rock around the pipe.",at:[-1.5,-5.5,-6.7],dist:15,az:-2.3,el:.15},{inside:!0,t:"The heat pump concentrates that heat",d:"Indoors, refrigerant absorbs the heat from the loop fluid, and the compressor raises it to a useful temperature, the same way an air-source heat pump does.",at:ye.furnace,dist:7,az:.5},{t:"Ducts deliver it",d:"A blower moves house air across the hot coil and out through the ducts. Some systems heat water for radiant floors instead.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"No outdoor unit, no defrost",d:"Everything mechanical is indoors and the source never drops to \u221230 \xB0C, so output stays steady in deep cold. In summer the cycle reverses and puts house heat into the ground.",at:[-2,-1,-5],dist:24,az:-2.2,el:.3}],watch:["Loop pressure or flow faults on the control panel","A loop too small for the house runs colder and less efficiently each winter","High drilling cost up front, which is the main trade-off",...wh.slice(1)],build(n){$t(n,{type:"geo",st:{fire:2,air:3}}),Yi(n,3);let e={r:.045,st:0,speed:.5},t=-1.9,i=-1.72,s=-6.4,r=[-4.4,-1.5,1.4],a=-8.6;n.pipe("loopout",[[-3.81,t,-2.6],[-4.4,t,-2.6],[-4.4,t,s],[r[2],t,s]],e),r.forEach(o=>{n.pipe("loopout",[[o,t,s],[o,a,s],[o,a,s-.4],[o,i,s-.4]],{r:.04,st:1,speed:.5,to:"loopin"}),n.emit("loopin",{at:[o-1.1,-5,s-.2],dir:[1,0,0],len:.9,spread:.1,n:14,st:1,speed:.25,size:.9,area:[0,6,.3],legend:!1}),n.emit("loopin",{at:[o+1.1,-5,s-.2],dir:[-1,0,0],len:.9,spread:.1,n:14,st:1,speed:.25,size:.9,area:[0,6,.3],legend:!1}),n.line([[o-.25,0,s-.2],[o+.25,0,s-.2]],6283424),n.line([[o,0,s-.45],[o,0,s+.05]],6283424)}),n.pipe("loopin",[[r[2],i,s-.4],[-4.1,i,s-.4],[-4.1,i,-2.75],[-3.81,i,-2.75]],{r:.045,st:1,speed:.5}),n.cyl([-4.25,-1.8,-3.2],.1,.16,4165466,{axis:"z"}),hn(n,{sup:3,ret:3}),n.label("Boreholes",[-1.5,-3,s],0),n.label("Out: colder than the ground",[-4.4,t,-5],0),n.label("Heat from the ground",[1.4,-5.5,s-.2],1),n.label("Back: a few degrees warmer",[-1.5,i,s-.4],1),n.label("Heat pump unit",[-3.5,-.9,-2.02],2),n.label("Loop pump",[-4.25,-1.8,-3.2],2),n.label("Supply trunk",[1.5,dt,-2.4],3),n.label("Ground loop",[-1.5,-4,s],0,{key:!0}),n.label("Heat pump",[-3.5,-.7,-2.4],0,{key:!0})}},{id:"mini-split",name:"Ductless mini-split",blurb:"A heat pump without ducts. One outdoor unit feeds wall-mounted indoor heads through small refrigerant lines, and each head heats or cools its own zone. It suits houses that have no ductwork, and additions the main system cannot reach.",facts:Qn("Electricity","200\u2013400% (COP 2\u20134)","A fan in each indoor head","Yes","About 15 years"),steps:[{t:"The outdoor unit collects heat",d:"As in any air-source heat pump, the outdoor coil absorbs heat from the air and the compressor raises its temperature.",at:ye.outdoor,dist:8,az:-.7},{t:"Small lines run to each head",d:"A pair of insulated copper lines, a power cable and a drain hose reach each indoor head through a hole about 7 cm wide. No ducts are needed.",at:[-5.1,3.6,-.6],dist:15,az:-1,el:.2},{t:"Each head heats its own zone",d:"Inside each head, a quiet fan blows room air across the coil. Every head has its own remote and setpoint, so unused rooms can be turned down.",at:[-3.6,I+1.9,.6],dist:9,az:.5},{t:"Rooms without a head lag behind",d:"Heat only reaches other rooms by drifting through open doors. Bedrooms with closed doors, and the basement, often need their own head or a small backup heater.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Dirty filters in the heads (they need rinsing every few weeks in season)","Water dripping indoors (a blocked drain hose)","Rooms with closed doors that stay cold","An outdoor unit mounted where snow drifts over it"],build(n){Li(n,{st:0,lines:null,mode:"heat"});let e=Zi;Oo(n,{mode:"heat",lines:1,air:2}),n.label("Outdoor unit",[-5.95,1.1,-2.6],0),n.label("Refrigerant lines on the outside wall",[-5.12,3.4,-2.6],1),n.label("Indoor head",e[0],2),n.label("Warm air",[-3.2,I+1.7,.6],2),n.label("No head here: heat arrives only through open doors",[3,z+.8,2],3),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Indoor heads",e[1],0,{key:!0})}}]};var Wu={at:[0,1.6,0],dist:22,az:.62,el:.36},Yu={id:"cooling",name:"Cooling",group:"Comfort",pick:"Cooling type",icon:"M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2",summary:"Cooling does not add cold. It picks heat up indoors and carries it outside, using the same refrigerant loop as a heat pump.",variants:[{id:"central-ac",name:"Central air conditioner",blurb:"A central air conditioner adds a cold coil on top of the furnace and a condensing unit outdoors. It uses the furnace's blower and ducts to move the air.",facts:[["Uses","Electricity"],["Efficiency","Rated in SEER2; a higher number uses less power"],["Shares","The furnace blower, filter and ducts"],["Also heats","No"],["Typical life","About 15 years"]],steps:[{t:"Warm house air is pulled back",d:"The furnace blower draws warm room air through the return grilles and the filter, the same path it takes in winter.",at:[-1.6,.6,-.6],dist:11,az:.2},{inside:!0,t:"The cold coil absorbs heat and moisture",d:"Cold liquid refrigerant boils inside the coil above the furnace, soaking up heat from the air passing over it. Water vapour in that air condenses on the coil and drains away, which is why air conditioning also dries the house.",at:[-3.6,-.5,-2.3],dist:6,az:.4},{inside:!0,t:"The outdoor unit gets rid of the heat",d:"The refrigerant, now a gas carrying the house's heat, runs outside. The compressor squeezes it hot, and the outdoor coil and fan release that heat to the outdoor air.",at:ye.outdoor,dist:8,az:-.7},{t:"Cool, drier air goes to the rooms",d:"The blower sends the cooled air through the same supply ducts. A ten-degree drop between return and supply air is typical.",...Wu},{t:"Why upstairs stays warmer",d:"Cold air is heavy and settles downstairs, while the sun heats the roof above. Ducts sized for heating often carry too little air upstairs for cooling. Partly closing basement registers in summer sends more of it up.",at:[0,z+1,0],dist:16,az:.62,el:.3}],watch:["Ice on the indoor coil or the copper lines (low airflow or low refrigerant)","Water at the base of the furnace (a blocked condensate drain)","An outdoor coil clogged with cottonwood fluff, leaves or grass","Warm air from the registers while the outdoor unit runs"],build(n){$t(n,{type:"gas",coil:!0,st:{fire:!1,air:3}}),Li(n,{st:2,lines:2,liquid:1,mode:"cool"}),Ds(n,1),n.glow([-3.5,-.47,-2.01],[.5,.3,.012],2977679),hn(n,{kind:"cool",sup:3,ret:0}),n.label("Return grille",ye.mainhall,0),n.label("Filter",ye.filter,0),n.label("Cold coil",[-3.5,-.47,-2.02],1),n.label("Liquid refrigerant in",[-4.4,.39,-2.4],1),n.label("Condensate drain",[-2.9,J,-1.8],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Compressor and outdoor coil",[-5.95,.6,-2.1],2),n.label("Cooled supply air",[1.5,dt,-2.4],3),n.label("Warmest rooms",[3,z+.9,2.5],4),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Coil on the furnace",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"hp-cool",name:"Heat pump \xB7 cooling mode",blurb:"A heat pump cools exactly the way an air conditioner does. The only difference is a reversing valve, which lets the same equipment run the loop the other way in winter.",facts:[["Uses","Electricity"],["Efficiency","Rated in SEER2 for cooling"],["Shares","Its own air handler and the ducts"],["Also heats","Yes"],["Typical life","About 15 years"]],steps:[{t:"A valve swaps the two coils",d:"In summer the reversing valve sends the refrigerant the opposite way round the loop. The indoor coil becomes the cold one and the outdoor coil becomes the hot one.",at:ye.outdoor,dist:7,az:-.4},{inside:!0,t:"The indoor coil absorbs heat",d:"Refrigerant boils in the indoor coil and takes heat and moisture out of the house air.",at:[-3.6,-.5,-2.3],dist:6,az:.4},{inside:!0,t:"The outdoor unit rejects it",d:"The compressor raises the refrigerant's temperature above the outdoor air, and the outdoor coil gives the heat away.",at:ye.outdoor,dist:8,az:-.7},{t:"Cool air through the ducts",d:"The air handler delivers cooled air to every room, and return air comes back through the filter.",...Wu}],watch:["A unit stuck in one mode (a failed reversing valve)","Ice on the lines in summer","Water at the air handler (a blocked condensate drain)","Grass and fluff on the outdoor coil"],build(n){$t(n,{type:"ah",coil:!0,st:{air:3}}),Li(n,{st:2,lines:2,liquid:1,mode:"cool"}),Ds(n,1),n.box([-5.95,.82,-2.11],[.22,.12,.02],8018575,{glow:!0}),hn(n,{kind:"cool",sup:3,ret:3}),n.label("Reversing valve",[-5.95,.82,-2.1],0),n.label("Cold coil",[-3.5,-.47,-2.02],1),n.label("Condensate drain",[-2.9,J,-1.8],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Cooled supply air",[1.5,dt,-2.4],3),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Air handler and coil",[-3.5,-.3,-2.4],0,{key:!0})}},{id:"ductless-cool",name:"Ductless mini-split",blurb:"Each wall-mounted head cools the room it is in. There are no ducts to lose cooling along the way, and rooms that are not in use can be left off.",facts:[["Uses","Electricity"],["Efficiency","Among the highest SEER2 ratings"],["Shares","Nothing: no ducts needed"],["Also heats","Yes"],["Typical life","About 15 years"]],steps:[{t:"The head pulls in warm room air",d:"A fan in each head draws room air in at the top and across a cold coil.",at:[-3.6,I+1.9,.6],dist:9,az:.5},{t:"Heat and water leave through the wall",d:"Refrigerant carries the heat out through small copper lines. Water that condenses on the coil runs outside through a drain hose.",at:[-5.1,3.4,-.8],dist:15,az:-1,el:.2},{t:"The outdoor unit rejects the heat",d:"One outdoor unit serves every head, and its compressor slows down or speeds up to match however many are running.",at:ye.outdoor,dist:8,az:-.7},{t:"Each room sets its own temperature",d:"Every head has its own remote. Cooling only reaches rooms with a head, or rooms open to one.",at:[0,3,0],dist:23,az:.62,el:.36}],watch:["Water dripping down the inside wall (a blocked or badly sloped drain hose)","Musty smell from a head (the coil and filters need cleaning)","Rooms without a head staying hot"],build(n){Li(n,{st:2,lines:null,mode:"cool"}),Oo(n,{mode:"cool",lines:1,air:0}),Zi.forEach(([e,t,i])=>{n.pipe("melt",[[-4.98,t-.16,i+.3],[-5.2,t-.3,i+.3],[-5.2,.15,i+.3]],{r:.012,st:1,speed:.4})}),n.label("Indoor head",Zi[0],0),n.label("Cooled air",[-3.2,I+1.7,.6],0),n.label("Refrigerant lines",[-5.12,3.4,-2.6],1),n.label("Condensate hose",[-5.2,1.6,.9],1),n.label("Heat leaves here",[-5.95,1.6,-2.6],2),n.label("Outdoor unit",[-5.95,1.1,-2.6],0,{key:!0}),n.label("Indoor heads",Zi[1],0,{key:!0})}}]};function Xu(n){n.box([-.9,-.35,-2.9],[.9,.55,.5],3095108),n.glow([-.9,-.35,-2.64],[.42,.42,.012],2379866),n.line([[-1.11,-.56,-2.63],[-.69,-.14,-2.63]],8255936),n.line([[-1.11,-.14,-2.63],[-.69,-.56,-2.63]],13214330),n.pipe("stale",[[3,de-.1,-2.6],[1,de-.1,-2.6],[1,.08,-2.6],[-1.15,.08,-2.78],[-1.15,-.08,-2.78]],{r:.07,st:0,speed:.7}),n.pipe("stale",[[1,z-.12,-1.3],[1,z-.12,-2.6]],{r:.06,st:0,speed:.7}),n.glow([3,de-.04,-2.6],[.3,.02,.3],ot.stale.c),n.glow([1,z-.04,-1.3],[.3,.02,.3],ot.stale.c),n.emit("stale",{at:[3,de-1.2,-2.6],dir:[0,1,0],len:1.1,spread:.3,n:12,st:0,speed:.35}),n.emit("stale",{at:[1,z-1.2,-1.3],dir:[0,1,0],len:1.1,spread:.3,n:10,st:0,speed:.35}),n.pipe("fresh",[[.3,.42,-4.3],[.3,.42,-3.1],[.3,-.2,-3.1],[-.45,-.2,-3.1]],{r:.07,st:1,speed:.7}),n.box([.3,.42,-4.2],[.3,.26,.14],5858158),n.emit("fresh",{at:[.3,.8,-5.6],dir:[0,-.3,1],len:1.3,spread:.25,n:12,st:1,speed:.4}),n.pipe("fresh",[[-1.35,-.5,-2.8],[-1.6,-.5,-2.8],[-1.6,-.5,-1.3],[-1.6,dt-.1,-1.3]],{r:.07,st:3,speed:.7,to:"supply"}),n.box([-.9,-.35,-2.9],[.33,.33,.42],6060678,{rot:[0,0,Math.PI/4],edge:10475775}),n.pipe("fresh",[[-.47,-.2,-3.08],[-.66,-.2,-2.9],[-1.14,-.5,-2.9],[-1.33,-.5,-2.82]],{r:.05,st:2,speed:.7,to:"supply",legend:!1}),n.pipe("stale",[[-1.15,-.1,-2.8],[-1.14,-.2,-2.9],[-.66,-.5,-2.9],[-.47,-.5,-2.82]],{r:.05,st:2,speed:.7,to:"pvc",legend:!1}),n.fan([-.6,-.5,-2.86],.09,"x",14),n.fan([-1.2,-.5,-2.86],.09,"x",14),n.pipe("stale",[[-.45,-.5,-2.8],[2.9,-.5,-2.8],[2.9,.42,-2.8],[2.9,.42,-4.3]],{r:.07,st:4,speed:.7,to:"pvc"}),n.box([2.9,.42,-4.2],[.3,.26,.14],5858158),n.emit("pvc",{at:[2.9,.42,-4.35],dir:[0,.4,-1],len:1.4,spread:.25,n:12,st:4,speed:.4,size:1.2}),n.pipe("drain",[[-.9,-.62,-2.9],[-.9,-2.24,-2.9],[-2.8,-2.24,-1.9]],{r:.014,st:4,speed:.3}),n.cyl([-2.9,J+.01,-1.8],.1,.02,5858158),$t(n,{type:"gas"}),hn(n,{kind:"fresh",sup:3,ret:3,puffs:!0})}var qu=n=>[{t:"Stale air is collected where it is made",d:"Grilles in the bathrooms and near the kitchen pull out the dampest, most used air in the house and duct it down to the ventilator.",at:[2,z+1.2,-2.2],dist:13,az:.9,el:.3},{t:"Fresh air is drawn in from outside",d:"A second, separate fan pulls outdoor air in through a hood on the wall and a filter.",at:[.3,.2,-4],dist:8,az:2.6},{inside:!0,t:"The core trades heat, not air",d:n,at:[-.9,-.35,-2.7],dist:5.5,az:.3},{t:"Fresh air is spread through the ducts",d:"The tempered fresh air feeds into the furnace return, and the furnace fan carries it to every room. Some houses give the ventilator its own small ducts to the bedrooms instead.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Stale air leaves, already cooled",d:"The exhaust goes out through a second hood, kept about two metres from the intake so the two streams do not mix. Water wrung out of the outgoing air drains away, and in deep cold the unit pauses now and then to defrost its core.",at:[2.9,.2,-4],dist:8,az:2.4}],Zu={id:"ventilation",name:"Ventilation",group:"Comfort",pick:"Ventilation type",icon:"M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5",summary:"A tight house keeps heat in, and keeps moisture, cooking fumes and stale air in with it. Ventilation swaps indoor air for outdoor air on purpose, instead of leaving it to leaks.",variants:[{id:"hrv",name:"HRV \xB7 heat recovery ventilator",blurb:"Two small fans run all the time: one brings fresh air in, the other sends stale air out. The two streams pass through a core where the outgoing air warms the incoming air, so most of the heat stays in the house.",facts:[["Heat kept","About 60\u201385% of the heat in the outgoing air"],["Moisture","Leaves with the stale air, so it dries the house in winter"],["Runs","Continuously, at low speed"],["Upkeep","Rinse the filters every 2\u20133 months, clean the core yearly"],["Typical life","15\u201320 years"]],steps:qu("Inside the core, the two streams pass in thin alternating channels separated by plates. Heat moves through the plates from the warm outgoing air to the cold incoming air. The air itself never mixes."),watch:["Windows that stay wet in winter (the unit is off, undersized or clogged)","Filters nobody has rinsed in a year","Outdoor hoods blocked by snow, lint or a wasp nest","A unit that was switched off because it felt drafty"],build(n){Xu(n),n.label("Bathroom exhaust grille",[3,de-.1,-2.6],0),n.label("Kitchen-area grille",[1,z-.12,-1.3],0),n.label("Fresh air hood",[.3,.42,-4.3],1),n.label("Heat-exchange core",[-.9,-.35,-2.64],2),n.label("Into the furnace return",[-1.6,dt,-1.3],3),n.label("Exhaust hood",[2.9,.42,-4.3],4),n.label("Condensate drain",[-.9,-1.4,-2.9],4),n.label("HRV",[-.9,-.08,-2.9],0,{key:!0}),n.label("Fresh air in",[.3,.42,-4.3],0,{key:!0}),n.label("Stale air out",[2.9,.42,-4.3],0,{key:!0})}},{id:"erv",name:"ERV \xB7 energy recovery ventilator",blurb:"An ERV does everything an HRV does, and its core also lets some water vapour cross between the two air streams. In a dry prairie winter that keeps some humidity indoors, and in humid summer weather it keeps some out.",facts:[["Heat kept","About 60\u201380%"],["Moisture","Part of it is passed back to the incoming air"],["Runs","Continuously, at low speed"],["Upkeep","Rinse the filters every 2\u20133 months; follow the maker's advice for the core"],["Typical life","15\u201320 years"]],steps:qu("The core's plates are made of a membrane that passes heat and water vapour, but not air. In winter, warmth and some moisture move from the outgoing air into the dry incoming air, so the house does not dry out as fast."),watch:["A house that is already too humid in winter may do better with an HRV","Filters nobody has rinsed in a year","Outdoor hoods blocked by snow or lint","A core washed in a way the maker does not allow (some membranes cannot be soaked)"],build(n){Xu(n),n.emit("melt",{at:[-.9,-.35,-2.6],dir:[0,0,.01],len:.1,spread:.2,n:14,st:2,speed:.3,size:.6,legend:!1}),n.label("Bathroom exhaust grille",[3,de-.1,-2.6],0),n.label("Fresh air hood",[.3,.42,-4.3],1),n.label("Core passes heat and moisture",[-.9,-.35,-2.64],2),n.label("Into the furnace return",[-1.6,dt,-1.3],3),n.label("Exhaust hood",[2.9,.42,-4.3],4),n.label("ERV",[-.9,-.08,-2.9],0,{key:!0}),n.label("Fresh air in",[.3,.42,-4.3],0,{key:!0}),n.label("Stale air out",[2.9,.42,-4.3],0,{key:!0})}},{id:"exhaust",name:"Exhaust fans only",blurb:"Many older houses have no ventilator. Bathroom fans, the range hood and the dryer push air out, and replacement air finds its own way in through gaps, an open window or a simple fresh-air duct.",facts:[["Heat kept","None: the warm air is simply thrown away"],["Moisture","Removed only while a fan is running"],["Runs","When someone switches a fan on"],["Upkeep","Clean fan grilles and the dryer vent"],["Typical life","Fans 10\u201315 years"]],steps:[{t:"Fans push stale air out",d:"A bathroom fan, the range hood and the dryer each send indoor air outside through their own duct. A bath fan should run for 20 minutes after a shower to clear the moisture.",at:[3,z+.8,-2.8],dist:14,az:.9,el:.3},{t:"Replacement air has to come from somewhere",d:"Every litre pushed out is replaced by a litre pulled in. With no planned inlet, it comes through gaps around windows, the sill plate and the attic hatch: cold, unfiltered, and wherever the leaks happen to be.",at:[0,2.5,2],dist:22,az:.3,el:.3},{t:"A fresh-air duct gives it a path",d:"Many houses have a duct from outdoors into the furnace return. When the furnace fan runs, it draws in outside air, mixes it with house air and warms it before it reaches the rooms.",at:[-3.6,.2,-1],dist:9,az:-.4},{t:"The risk: pulling exhaust back in",d:"Several fans running at once can lower the pressure in the house enough to pull flue gases back down the chimney of an older furnace or water heater. Sealed-combustion appliances are not affected.",at:[-2.4,.5,-1.6],dist:10,az:.5}],watch:["Bath fans that vent into the attic instead of outdoors","A fan that is running but cannot hold a tissue to its grille","Lint packed into the dryer vent or its outside flap","Soot or scorching at a water heater's draft hood"],build(n){$t(n,{type:"gas"});let e=_e(-2.6);n.box([3,de-.12,-2.6],[.34,.2,.34],4870749),n.fan([3,de-.24,-2.6],.13,"y",14),n.pipe("stale",[[3,de,-2.6],[3,de+.35,-2.6],[3,e+.05,-2.6]],{r:.06,st:0,speed:.8}),n.emit("stale",{at:[3,e+.1,-2.6],dir:[.2,1,0],len:1.2,spread:.2,n:10,st:0,speed:.4}),n.emit("stale",{at:[3,de-1.3,-2.6],dir:[0,1,0],len:1,spread:.3,n:10,st:0,speed:.35}),n.box([3.2,I+1.95,-3.6],[.7,.14,.5],4870749),n.pipe("stale",[[3.2,I+2,-3.6],[3.2,I+2.35,-3.6],[3.2,I+2.35,-4.3]],{r:.07,st:0,speed:.8}),n.emit("stale",{at:[3.2,I+1,-3.5],dir:[0,1,0],len:.9,spread:.2,n:8,st:0,speed:.4}),n.pipe("stale",[[4.4,J+.6,-3.9],[4.4,.42,-3.9],[4.4,.42,-4.3]],{r:.06,st:0,speed:.8}),[[3.2,I+2.35,-4.3],[4.4,.42,-4.3]].forEach(t=>n.emit("stale",{at:t,dir:[0,.3,-1],len:1,spread:.2,n:8,st:0,speed:.4})),[[-3,I+1.5,4.7,0,0,-1],[3.6,I+1.5,4.7,0,0,-1],[-3,z+1.5,4.7,0,0,-1],[5.7,I+1.5,-1.6,-1,0,0],[-5.7,z+1.5,.6,1,0,0],[0,I-.15,4.7,0,0,-1],[-5.7,I-.15,1,1,0,0]].forEach(([t,i,s,r,a,o])=>n.emit("fresh",{at:[t,i,s],dir:[r,a,o],len:1.5,spread:.12,n:8,st:1,speed:.3,size:.9,area:[r?0:1.4,.2,o?0:1.4]})),n.pipe("fresh",[[-5.3,.42,-.8],[-2.2,.42,-.8],[-2.2,dt+.1,-1.2]],{r:.07,st:2,speed:.6}),n.box([-5.12,.42,-.8],[.14,.26,.3],5858158),hn(n,{kind:"fresh",sup:2,ret:2,puffs:!1}),n.cyl([-1.8,-1.45,-3.3],.3,1.5,12172986,{seg:20}),n.pipe("flue",[[-2.4,_e(.2)+.9,-.2],[-2.4,-.1,-.2],[-1.8,-.1,-3.3],[-1.8,-.6,-3.3]],{r:.07,st:3,speed:.5}),n.emit("flue",{at:[-1.8,-.62,-3.3],dir:[.4,-.2,1],len:.9,spread:.25,n:12,st:3,speed:.3,size:1.2}),n.label("Bath fan",[3,de-.12,-2.6],0),n.label("Range hood",[3.2,I+1.95,-3.6],0),n.label("Dryer vent",[4.4,.42,-4.3],0),n.label("Leaks around windows",[-3,I+1.5,4],1),n.label("Leaks at the sill",[0,I-.15,4],1),n.label("Fresh-air duct to the return",[-3.8,.42,-.8],2),n.label("Flue gas pulled back down",[-2.4,2.5,-.2],3),n.label("Spilling at the draft hood",[-1.8,-.6,-3.3],3),n.label("Bath fan",[3,de-.12,-2.6],0,{key:!0}),n.label("Range hood",[3.2,I+1.95,-3.6],0,{key:!0})}}]};var ko=-.7,Sr={at:[1.5,2.2,-2.5],dist:20,az:.9,el:.3},bh=(n,e)=>{n.glow([-1.5,-.85,-3.3],[.08,.08,.08],14263361),n.pipe("hot",[[-1.5,-.85,-3.3],[-1.42,-.85,-3.3],[-1.42,-2.05,-3.3]],{r:.018,st:e,speed:0,legend:!1})},Sh=(n,e)=>{n.label("Cold in",[-1.66,ko+.3,-3.3],0),n.label("Hot out",[-1.94,.26,-3.3],e),n.label("Kitchen tap",ye.kitchen,e),n.label("Bathroom",ye.bath,e)},$u={id:"hot-water",name:"Hot water",group:"Water",pick:"Water heater type",icon:"M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 8h4M12 12c1 1.5 2 2.5 2 3.8a2 2 0 0 1-4 0c0-1.3 1-2.3 2-3.8z",summary:"Cold water goes in, hot water comes out. The five common heaters differ in the fuel they use, whether they store water, and how they get rid of exhaust.",variants:[{id:"tank-gas",name:"Gas tank",blurb:"The standard water heater: an insulated steel tank with a gas burner underneath and a flue running up through the middle. It keeps a tankful hot all day, ready for use.",facts:[["Fuel","Natural gas"],["Efficiency","UEF about 0.6"],["Stores","150\u2013190 litres"],["Venting","Up a chimney, by natural draft"],["Typical life","8\u201312 years"]],steps:[{inside:!0,t:"Cold water enters at the bottom",d:"The cold line connects at the top, but a dip tube inside carries the water down to the bottom of the tank, so it does not cool the hot water waiting at the top.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{inside:!0,t:"A burner heats the tank from below",d:"When the thermostat senses cool water, the gas valve opens and the burner lights under the tank. Heat passes through the tank bottom and through the flue that runs up its centre.",at:[-1.8,-1.9,-3.2],dist:5.5,az:.4},{t:"Exhaust rises up the chimney",d:"Hot exhaust leaves through a draft hood on top and rises up the chimney on its own. The hood is open to the room, which is why this type can spill exhaust if the house is under suction.",at:[-2.2,3.5,-1.5],dist:20,az:.5,el:.3},{t:"Hot water leaves from the top",d:"Heated water rises to the top of the tank. Opening any hot tap lets house pressure push it out along the hot lines, while cold water refills the bottom.",...Sr},{inside:!0,t:"Two safety parts",d:"A relief valve opens if temperature or pressure gets too high, with a pipe that ends near the floor. Inside, a sacrificial anode rod corrodes so the steel tank does not. When the anode is used up, the tank starts to rust.",at:[-1.5,-1.3,-3.2],dist:5,az:.3}],watch:["Rust-coloured hot water, or water on the floor under the tank","Rumbling or popping (sediment on the tank bottom)","A tank more than ten years old: replace it before it leaks, not after","Scorch marks or melted plastic near the draft hood"],build(n){yn(n,void 0,{inside:"gas",st:1}),cn(n,1,{tank:!0,furnace:!1}),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.cyl([-1.8,-.62,-3.3],.12,.12,Dt.steel),Sn(n,{cold:0,hot:3,street:!1,hose:!1});let e=_e(.2)+.9;n.pipe("flue",[[-1.8,-.55,-3.3],[-1.8,-.1,-3.3],[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.07,st:2,speed:.6,to:"pvc"}),n.emit("flue",{at:[-2.4,e+.1,-.2],dir:[.3,1,0],len:1.6,spread:.3,n:12,st:2,speed:.35,size:1.3}),bh(n,4),Sh(n,3),n.label("Burner",[-1.8,-2.1,-3],1),n.label("Gas line",[-1.8,-1,-3.7],1),n.label("Draft hood",[-1.8,-.55,-3.3],2),n.label("Relief valve",[-1.5,-.85,-3.3],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,I+1.6,-3.84],0,{key:!0})}},{id:"tank-pv",name:"Power-vented tank",blurb:"The same tank and burner, with a small fan on top that pushes the exhaust out through plastic pipe in the wall. It needs no chimney, which is why it replaced the chimney type in most newer houses.",facts:[["Fuel","Natural gas, plus a little electricity"],["Efficiency","UEF about 0.65\u20130.7"],["Stores","150\u2013190 litres"],["Venting","Fan-forced through the side wall"],["Typical life","8\u201312 years"]],steps:[{inside:!0,t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{inside:!0,t:"The burner heats the tank",d:"The burner works the same way as in a chimney-vented tank.",at:[-1.8,-1.9,-3.2],dist:5.5,az:.4},{t:"A fan pushes the exhaust outside",d:"A blower on top of the tank mixes the exhaust with room air to cool it, then forces it out through plastic pipe. Because the fan does the work, the exhaust cannot be pulled back into the house.",at:[-1.8,0,-3.8],dist:7,az:2.7},{t:"Hot water leaves from the top",d:"House pressure pushes hot water out to the taps as cold water refills the tank.",...Sr},{t:"It needs power to run",d:"The fan and controls plug into an outlet. In a power cut the tank stays hot for a while, but it cannot reheat until the power is back.",at:[-1.8,-.5,-3.2],dist:5,az:.3}],watch:["A fan that has become loud or rattles","Snow or ice over the wall vent","Water under the tank","A tank more than ten years old"],build(n){yn(n,void 0,{inside:"gas",st:1}),cn(n,1,{tank:!0,furnace:!1}),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.box([-1.8,-.58,-3.3],[.34,.22,.34],3752525),n.fan([-1.8,-.46,-3.3],.12,"y",16),Sn(n,{cold:0,hot:3,street:!1,hose:!1}),n.pipe("pvc",[[-1.8,-.47,-3.45],[-1.8,.42,-3.45],[-1.8,.42,-4.3]],{r:.06,st:2,speed:.8}),n.emit("pvc",{at:[-1.8,.42,-4.3],dir:[0,.4,-1],len:1.3,spread:.2,n:12,st:2,speed:.4,size:1.3}),n.emit("fresh",{at:[-1.1,-.5,-3],dir:[-1,0,-.4],len:.6,spread:.1,n:6,st:2,speed:.3,size:.8,legend:!1}),n.wire("wire",[[-1.55,-.58,-3.3],[-1.3,-.58,-3.3],[-1.3,-.58,-3.95]],{st:4}),n.glow([-1.3,-.58,-3.97],[.12,.16,.02],ot.wire.c),bh(n,4),Sh(n,3),n.label("Burner",[-1.8,-2.1,-3],1),n.label("Vent fan",[-1.8,-.46,-3.3],2),n.label("Exhaust out the wall",[-1.8,.42,-4.3],2),n.label("Plugs into an outlet",[-1.3,-.58,-3.95],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Wall vent",[-1.8,.42,-4.3],0,{key:!0})}},{id:"tankless",name:"Tankless (on demand)",blurb:"A tankless heater stores nothing. When a hot tap opens, a powerful burner heats the water as it flows through. It never runs out, but it can only heat so many litres a minute.",facts:[["Fuel","Natural gas"],["Efficiency","UEF 0.9 or higher"],["Stores","Nothing"],["Venting","Sealed pipes through the side wall"],["Typical life","About 20 years"]],steps:[{t:"A tap opens and water starts to flow",d:"A flow sensor inside the unit notices water moving and tells the burner to light. With every tap closed, the unit is off and uses no gas.",at:ye.kitchen,dist:9,az:.9},{t:"A large burner fires",d:"The burner is three to four times as powerful as a tank's, because it has seconds rather than an hour to do the job. That often means a larger gas line.",at:[-1.8,-.9,-3.4],dist:5.5,az:.4},{inside:!0,t:"Water is heated as it passes through",d:"Cold water winds through a heat exchanger above the flame and leaves at the set temperature. The burner turns itself up or down to match the flow.",at:[-1.8,-.7,-3.4],dist:4.8,az:.2},{t:"Hot water for as long as the tap is open",d:"It will run a shower all day, but two showers and a washing machine together may be more than it can heat at once, especially in winter when the incoming water is near freezing.",...Sr},{t:"Sealed venting and yearly flushing",d:"Air comes in and exhaust goes out through pipes in the wall. Minerals in hard water build up in the narrow heat exchanger, so the unit should be flushed with a descaling solution about once a year.",at:[-1.8,0,-3.9],dist:7,az:2.7}],watch:["A burst of cold water mid-shower (flow dropped below the minimum)","Less hot water each winter (scale in the heat exchanger)","An error code on the display: note it for the technician","A gas line too small for the unit"],build(n){n.box([-1.8,-.9,-3.82],[.5,.75,.26],12172986),n.glow([-1.8,-1.12,-3.68],[.34,.08,.012],16747050),n.glow([-1.8,-.72,-3.68],[.16,.07,.012],5204794),cn(n,1,{furnace:!1}),n.pipe("gas",[[-3.95,.45,-3.7],[-1.95,.45,-3.7],[-1.95,-.5,-3.74]],{r:.045,st:1,speed:.5}),Sn(n,{cold:0,hot:3,street:!1,hose:!1,toTank:!1}),n.pipe("cold",[[-.8,.32,-3],[-1.66,.32,-3],[-1.66,.32,-3.3],[-1.66,-1.5,-3.3],[-1.66,-1.5,-3.7],[-1.66,-1.28,-3.75]],{r:.032,st:0,speed:.6}),n.pipe("cold",[[-1.66,-1.2,-3.76],[-1.74,-.7,-3.76],[-1.86,-1,-3.76],[-1.94,-1.28,-3.76]],{r:.022,st:2,speed:.6,to:"hot"}),n.pipe("hot",[[-1.94,-1.28,-3.75],[-1.94,-1.5,-3.6],[-1.94,-1.5,-3.3],[-1.94,ko,-3.3]],{r:.03,st:3,speed:.6}),n.pipe("pvc",[[-1.7,-.52,-3.85],[-1.7,.42,-3.85],[-1.7,.42,-4.3]],{r:.05,st:4,speed:.8}),n.pipe("fresh",[[-1.9,.3,-4.3],[-1.9,.3,-3.85],[-1.9,-.52,-3.85]],{r:.05,st:4,speed:.8}),n.emit("pvc",{at:[-1.7,.42,-4.3],dir:[0,.4,-1],len:1.2,spread:.2,n:10,st:4,speed:.4,size:1.2}),n.label("Flow sensor",[-1.66,-1.28,-3.75],0),n.label("Open tap",ye.kitchen,0),n.label("Burner",[-1.8,-1.12,-3.68],1),n.label("Larger gas line",[-2.8,.45,-3.7],1),n.label("Heat exchanger",[-1.8,-.8,-3.68],2),n.label("Hot out",[-1.94,.26,-3.3],3),n.label("Bathroom",ye.bath,3),n.label("Air in, exhaust out",[-1.8,.42,-4.3],4),n.label("Tankless heater",[-1.8,-.5,-3.82],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,I+1.6,-3.84],0,{key:!0})}},{id:"tank-elec",name:"Electric tank",blurb:"Two electric elements sit inside the tank, in the water itself. There is no burner, no gas line and no vent, so it can go almost anywhere. It heats more slowly than gas.",facts:[["Fuel","Electricity"],["Efficiency","UEF about 0.9"],["Stores","150\u2013270 litres"],["Venting","None"],["Typical life","10\u201315 years"]],steps:[{inside:!0,t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"The panel feeds a 240 volt circuit",d:"The heater has its own 30 amp circuit from the main panel.",at:[1.5,0,0],dist:18,az:.9,el:.4},{inside:!0,t:"Two elements take turns",d:"The upper element heats the top of the tank first, so some hot water is ready quickly. Then it switches off and the lower element heats the rest. Only one runs at a time.",at:[-1.8,-1.4,-3.1],dist:5,az:.3},{t:"Hot water leaves from the top",d:"House pressure pushes hot water out to the taps as cold water refills the bottom.",...Sr},{t:"Relief valve and anode",d:"The same two protections as a gas tank: a relief valve for pressure and temperature, and an anode rod that corrodes in place of the steel.",at:[-1.5,-1.3,-3.2],dist:5,az:.3}],watch:["Half as much hot water as before (one element has failed)","A breaker that trips repeatedly","Rust-coloured water or a damp floor","Rumbling from sediment over the lower element"],build(n){yn(n,void 0,{inside:"elec",st:0}),un(n),n.glow([-1.8,-1.05,-2.99],[.3,.05,.02],16734762),n.glow([-1.8,-1.85,-2.99],[.3,.05,.02],16734762),n.box([-1.8,-1.05,-2.98],[.16,.16,.03],3752525),n.box([-1.8,-1.85,-2.98],[.16,.16,.03],3752525),n.wire("wire",[...br(-1.8,-2.9,-.7)],{st:1,r:.026}),Sn(n,{cold:0,hot:3,street:!1,hose:!1}),n.emit("hot",{at:[-1.8,-1.05,-2.95],dir:[0,1,0],len:.3,spread:.12,n:6,st:2,speed:.4,size:.7,legend:!1}),bh(n,4),Sh(n,3),n.label("Main panel",ye.panel,1),n.label("Upper element",[-1.8,-1.05,-2.98],2),n.label("Lower element",[-1.8,-1.85,-2.98],2),n.label("Relief valve",[-1.5,-.85,-3.3],4),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Panel",ye.panel,0,{key:!0})}},{id:"hpwh",name:"Heat pump water heater",blurb:"A small heat pump on top of the tank takes heat from the air in the room and puts it into the water. It uses roughly a third of the electricity of a standard electric tank, and it cools and dries the room it sits in.",facts:[["Fuel","Electricity"],["Efficiency","UEF 3 to 4 (300\u2013400%)"],["Stores","190\u2013300 litres"],["Venting","None, but it needs room air around it"],["Typical life","10\u201315 years"]],steps:[{inside:!0,t:"Cold water enters at the bottom",d:"A dip tube carries incoming cold water to the bottom of the tank.",at:[-1.6,-.6,-3.2],dist:6,az:.4},{t:"A fan pulls room air across a cold coil",d:"The unit on top draws in basement air. Refrigerant in the coil absorbs heat from that air, even at ordinary room temperature.",at:[-1.8,-.3,-3.1],dist:5.5,az:.3},{inside:!0,t:"The compressor moves the heat into the tank",d:"The compressor raises the refrigerant's temperature and sends it through a coil wrapped around the tank, where it gives its heat to the water.",at:[-1.8,-1.3,-3.1],dist:5,az:.3},{t:"Cool, dry air comes out",d:"The air leaves a few degrees cooler and drier. That helps in a damp basement in summer. In winter the heat it takes was made by your furnace, which is part of the trade-off. Water wrung from the air drains to the floor drain.",at:[-1.2,-.6,-2.6],dist:7,az:.2},{t:"Hot water out, with backup elements",d:"Hot water leaves from the top as usual. The heat pump recovers more slowly than a burner, so the tank has ordinary elements that help when demand is heavy.",...Sr}],watch:["A unit shut in a small closet with no airflow","A blocked air filter on top","Water under the tank from a blocked condensate line","Fan and compressor noise, if it sits under a bedroom"],build(n){yn(n,void 0,{inside:"plain",st:0,top:-.26}),un(n),n.cyl([-1.8,-.48,-3.3],.31,.44,3095108,{seg:20}),n.fan([-1.8,-.24,-3.3],.2,"y",12),n.glow([-1.8,-1.2,-2.99],[.3,.035,.02],9058842),n.wire("wire",[...br(-1.8,-2.9,-.4)],{st:1,r:.022}),Sn(n,{cold:0,hot:4,street:!1,hose:!1,tankTop:-.26}),n.emit("supply",{at:[-.6,-.3,-2.4],dir:[-1,0,-.8],len:1.2,spread:.25,n:14,st:1,speed:.35,size:1.1});for(let e=0;e<5;e++)n.pipe("hotgas",[[-1.49,-1-e*.22,-3.3],[-1.8,-1-e*.22,-2.99],[-2.11,-1-e*.22,-3.3]],{r:.016,st:2,speed:.7,to:"liquid"});n.emit("cool",{at:[-2.1,-.4,-3.2],dir:[-1,-.3,.8],len:1.3,spread:.25,n:14,st:3,speed:.35,size:1.1}),n.pipe("melt",[[-1.5,-.6,-3.1],[-1.4,-2.24,-3],[-2.8,-2.24,-1.9]],{r:.012,st:3,speed:.3}),n.cyl([-2.9,J+.01,-1.8],.1,.02,5858158),n.label("Cold in",[-1.66,.1,-3.3],0),n.label("Room air in",[-.9,-.3,-2.6],1),n.label("Heat pump unit",[-1.8,-.4,-3],1),n.label("Coil around the tank",[-1.8,-1.4,-2.99],2),n.label("Cooler, drier air out",[-2.9,-.6,-2.6],3),n.label("Condensate drain",[-2.2,-2.24,-2.4],3),n.label("Hot out",[-1.94,.26,-3.3],4),n.label("Bathroom",ye.bath,4),n.label("Heat pump water heater",[-1.8,-.26,-3.3],0,{key:!0}),n.label("Hot water to the fixtures",[2.18,I+1.6,-3.84],0,{key:!0})}}]},Bo={id:"water-supply",name:"Water supply",group:"Water",pick:"Piping layout",icon:"M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",summary:"Water arrives under pressure from the street and is pushed to every tap. Nothing pumps it inside the house: city pressure does all the work.",variants:[{id:"branch",name:"Trunk and branch",blurb:"The traditional layout. One larger line runs the length of the house, and smaller branches tee off to each fixture. It is how copper has always been installed and how most houses are plumbed.",facts:[["Pressure","Usually 345\u2013550 kPa (50\u201380 psi)"],["Service depth","Below the frost line, about 2.5 m in Calgary"],["Pipe","Copper or PEX; grey poly-B in many 1980s\u201390s homes"],["Main shut-off","Where the line enters, beside the meter"]],steps:[{t:"A service line from the street",d:"A buried line runs from the city main to the house, deep enough that it never freezes. The city owns the main; the part on your property is usually yours.",at:[-.5,-2.2,6.5],dist:15,az:.2,el:.2},{t:"The main shut-off and the meter",d:"Just inside the wall is the main shut-off valve, then the meter. This valve stops all water to the house. Everyone who lives there should know where it is before a pipe bursts.",at:ye.watermain,dist:6.5,az:.3},{t:"The cold trunk feeds every fixture",d:"A trunk line runs along the basement ceiling. Branches tee off and rise inside the walls to the kitchen, the bathrooms and the laundry.",at:[1,1.5,-1.5],dist:20,az:.9,el:.35},{t:"One branch feeds the water heater",d:"Part of the cold supply goes into the water heater. A second set of lines carries hot water from there to every fixture that needs it, running alongside the cold.",at:[-.5,0,-3],dist:10,az:.5},{t:"Outdoor taps need a frost-free valve",d:"A frost-free hose bib has its shut-off deep inside the warm wall, so the part outside drains empty. A hose left attached in autumn traps water in it, and that is how they split.",at:[-.2,.3,-4],dist:7,az:2.8}],watch:["Not knowing where the main shut-off is, or finding it seized","Grey plastic pipe stamped PB (polybutylene), which becomes brittle and fails at the fittings","Pressure that hammers or bangs when a tap closes","Green stains or pinhole leaks on copper"],build(n){yn(n),Sn(n,{svc:0,cold:2,hot:3,hoseSt:4}),n.label("City water main",[3,-2.7,9.9],0),n.label("Service line, below frost",[-.8,-2.7,6.5],0),n.label("Main shut-off",[-.8,-1.9,3.6],1),n.label("Meter",[-.8,-1.55,3.6],1),n.label("Cold trunk",[-.8,.32,0],2),n.label("Kitchen",ye.kitchen,2),n.label("Bathroom",ye.bath,2),n.label("Laundry",ye.laundry,2),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("Hot lines",[.5,.26,-3.15],3),n.label("Frost-free hose bib",[-.2,.32,-4.16],4),n.label("Main shut-off",[-.8,-1.9,3.6],0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("From the street",[-.8,-2.7,7.5],0,{key:!0})}},{id:"manifold",name:"Home-run manifold",blurb:"A newer layout made possible by flexible PEX tubing. Every fixture gets its own line, cold and hot, from a central manifold. It works like an electrical panel for water.",facts:[["Pressure","Usually 345\u2013550 kPa (50\u201380 psi)"],["Service depth","Below the frost line"],["Pipe","PEX, one unbroken length per fixture"],["Shut-offs","One for each line, at the manifold"]],steps:[{t:"Service line, shut-off and meter",d:"Water arrives the same way: a buried service line, the main shut-off, then the meter.",at:ye.watermain,dist:8,az:.3},{t:"The manifold: a panel for water",d:"The supply enters a manifold with a row of ports. Each port has its own small valve and feeds exactly one fixture.",at:[-.2,-.9,3.4],dist:5.5,az:.2},{t:"One cold line to each fixture",d:"Each line is a single length of tubing from the manifold to the fixture, with no joints hidden inside walls or ceilings. Joints are where leaks start.",at:[1,1.5,-1],dist:21,az:.9,el:.4},{t:"Hot lines from a second manifold",d:"The water heater feeds a hot manifold, which sends a dedicated hot line to each fixture the same way.",at:[-1,0,-1],dist:14,az:.6,el:.4},{t:"What you gain",d:"One fixture can be shut off without touching the others, and a shower holds its temperature when someone else opens a tap. The cost is more tubing and a wall of valves to find space for.",at:[-.2,-.9,3.4],dist:7,az:.5}],watch:["Unlabelled manifold ports: label them once and they save time for years","PEX left in sunlight, which breaks it down","Tubing run tight around corners with no room to expand","The main shut-off still matters: know where it is"],build(n){yn(n),Sn(n,{svc:0,cold:null,hot:null}),n.box([.1,-.95,3.82],[1.3,.2,.1],2838394),n.box([.1,-.6,3.82],[1.3,.2,.1],8008488),n.pipe("cold",[[-.8,-1.25,3.6],[-.8,-.95,3.6],[-.55,-.95,3.8]],{r:.035,st:1,speed:.6}),n.pipe("cold",[[-.4,-.95,3.74],[-.4,.3,3.74],[-1.2,.3,3.74],[-1.2,.3,-3.3],[-1.66,.3,-3.3],[-1.66,ko,-3.3]],{r:.032,st:3,speed:.6}),n.pipe("hot",[[-1.94,ko,-3.3],[-1.94,.22,-3.3],[-1.05,.22,-3.3],[-1.05,.22,3.74],[-.45,.22,3.74],[-.45,-.6,3.76]],{r:.032,st:3,speed:.6}),[[1.3,-3.78,I+.95,1],[1.6,-3.78,z+.9,1],[2.88,-3.78,z+.55,0],[4.84,-3.78,z+.75,1],[3.58,-3.86,J+1.15,1],[-.2,-4.12,.36,0]].forEach(([t,i,s,r],a)=>{let o=-.3+a*.16,l=3.2-a*.12,h=-3.3-a*.06;n.glow([o,-.95,3.75],[.06,.1,.03],ot.cold.c),n.pipe("cold",[[o,-.95,3.76],[o,.36,3.76],[o,.36,l],[4.3-a*.12,.36,l],[4.3-a*.12,.36,h],[t,.36,h],[t,.36,i],[t,s,i]].filter((f,u,d)=>!(u===3||u===4)||t>.5),{r:.02,st:2,speed:.6}),r&&(n.glow([o+.06,-.6,3.75],[.06,.1,.03],ot.hot.c),n.pipe("hot",[[o+.06,-.6,3.76],[o+.06,.28,3.76],[o+.06,.28,l-.05],[4.36-a*.12,.28,l-.05],[4.36-a*.12,.28,h+.05],[t-.12,.28,h+.05],[t-.12,.28,i-.04],[t-.12,s,i-.04]],{r:.02,st:3,speed:.6}))}),n.label("Main shut-off and meter",[-.8,-1.7,3.6],0),n.label("Cold manifold",[.1,-.95,3.82],1),n.label("Hot manifold",[.1,-.6,3.82],3),n.label("One line per fixture",[4,.36,0],2),n.label("Kitchen",ye.kitchen,2),n.label("Bathroom",ye.bath,2),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("A valve for every line",[.6,-.78,3.82],4),n.label("Manifolds",[.1,-.6,3.82],0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0})}}]};function Mr(n,e){let t=typeof e=="number"?{trap:e,branch:e,stack:e,vent:e,out:e}:e,i={r:.035,st:t.branch,speed:.5},s=z-.2;[[4.2,z-.12,-3.5],[2.88,z+.1,-3.6],[1.6,z+.5,-3.8],[1.3,I+.55,-3.8],[3.6,J+.85,-3.82],[-2.9,J-.1,-1.8]].forEach(l=>n.glow(l,[.13,.1,.1],ot.cold.c)),n.pipe("drain",[[4.2,z-.05,-3.5],[4.2,s,-3.5],[4.2,s,-3.8],[2.3,s-.06,-3.8]],i),n.pipe("drain",[[2.88,z,-3.6],[2.88,s-.02,-3.6],[2.88,s-.03,-3.8]],{...i,r:.05}),n.pipe("drain",[[1.6,z+.5,-3.8],[1.6,s,-3.8],[2.3,s-.04,-3.8]],i),n.pipe("drain",[[1.3,I+.55,-3.8],[1.3,I+.28,-3.8],[2.3,I+.2,-3.8]],i),n.pipe("drain",[[3.6,J+.95,-3.82],[3.6,-2.55,-3.82],[2.3,-2.6,-3.82]],i),n.cyl([-2.9,J+.01,-1.8],.1,.02,5858158),n.pipe("drain",[[-2.9,J,-1.8],[-2.9,-2.6,-1.8],[1.9,-2.72,1.2]],i),n.pipe("drain",[[2.3,s,-3.8],[2.3,-2.6,-3.8]],{r:.055,st:t.stack,speed:.7}),n.pipe("drain",[[2.3,-2.6,-3.8],[2.3,-2.62,-3.2],[1.8,-2.75,1.5],[1.8,-2.82,3.9]],{r:.055,st:t.stack,speed:.5});let r=z+1.5,a=_e(-3.8)+.5,o={r:.03,st:t.vent,speed:.4};n.pipe("vent",[[2.3,a,-3.8],[2.3,s,-3.8]],{...o,r:.045}),n.pipe("vent",[[2.3,r,-3.8],[1,r,-3.8],[1,I+.6,-3.8],[1.3,I+.6,-3.8]],o),n.pipe("vent",[[1.6,r,-3.8],[1.6,z+.55,-3.8]],o),n.pipe("vent",[[2.3,r,-3.8],[4.2,r,-3.8],[4.2,z,-3.62]],o),n.emit("vent",{at:[2.3,a+.9,-3.8],dir:[0,-1,0],len:.9,spread:.12,n:8,st:t.vent,speed:.4,size:.9}),n.pipe("drain",[[1.8,-2.8,3.4],[1.8,J,3.4]],{r:.05,st:t.out,speed:0}),n.cyl([1.8,J+.02,3.4],.09,.04,12172986),n.pipe("drain",[[1.8,-2.82,3.9],[1.8,-3.15,9]],{r:.06,st:t.out,speed:.5}),n.pipe("drain",[[-9.5,-3.2,9],[9.5,-3.2,9]],{r:.14,st:t.out,speed:.35})}var zo={id:"drains",name:"Drains and vents",group:"Water",pick:"View",icon:"M4 4h16M8 4v5a4 4 0 0 0 8 0V4M12 13v8M9 21h6",summary:"Supply water is pushed by pressure. Waste water has only gravity. Every drain pipe slopes downhill, and a second set of pipes lets air in so the water can flow.",variants:[{id:"gravity",name:"How it drains",blurb:"Used water falls through sloped pipes to a vertical stack, then runs under the basement floor and out to the city sewer. Traps and vents keep sewer gas out of the house along the way.",facts:[["Slope","About 2 cm per metre (\xBC inch per foot)"],["Stack","75\u2013100 mm pipe; cast iron or ABS plastic"],["Lateral","Yours to maintain to the property line"],["Older lines","Clay tile before about 1980, prone to roots"]],steps:[{t:"Every fixture has a trap",d:"The bend under each sink, tub and floor drain stays full of water. That plug of water is all that stops sewer gas rising into the room. A drain that is never used can dry out and start to smell.",at:[2.6,z+.3,-3.5],dist:8,az:.6},{t:"Branch drains slope to the stack",d:"From each trap, a pipe slopes gently downhill inside the floor to the main stack. Too little slope and solids settle; too much and the water outruns them.",at:[2.6,2.4,-3.6],dist:13,az:.5,el:.2},{t:"The stack and the building drain",d:"Waste drops down the vertical stack to below the basement floor, then runs along the building drain, still sloping, toward the street.",at:[2,-1.5,-.5],dist:15,az:.9,el:.25},{t:"Vents let air in behind the water",d:"Water moving down a pipe pushes air ahead of it and pulls air behind it. Without a vent it would suck the traps dry, the way a finger over a straw holds liquid in. Vent pipes join the stack and end open above the roof.",at:[2.5,z+1.8,-3.7],dist:14,az:.5,el:.15},{t:"The cleanout and the lateral",d:"A capped cleanout in the basement floor gives access to the line. Beyond the wall, the sewer lateral carries everything to the city main. Tree roots, grease and sagging sections in the lateral cause most backups.",at:[1.6,-2.4,5.5],dist:15,az:.4,el:.2}],watch:["Gurgling drains or a toilet that bubbles when the washer drains (a blocked vent or a line starting to clog)","Several fixtures backing up at once: that is the main line, not one drain","A sewer smell near a floor drain (the trap has dried out: pour in water)","Mature trees over the line, or a house built before 1980 that has never had a camera inspection"],build(n){Mr(n,{trap:0,branch:1,stack:2,vent:3,out:4}),n.label("Trap: a water seal",[1.6,z+.5,-3.8],0),n.label("Tub trap",[4.2,z-.12,-3.5],0),n.label("Kitchen trap",[1.3,I+.55,-3.8],0),n.label("Branch drain",[3.4,z-.2,-3.8],1),n.label("Main stack",[2.3,1.2,-3.8],2),n.label("Building drain under the slab",[1.9,-2.7,.5],2),n.label("Vent through the roof",[2.3,_e(-3.8)+.5,-3.8],3),n.label("Vent pipes",[3.4,z+1.5,-3.8],3),n.label("Cleanout",[1.8,J,3.4],4),n.label("Sewer lateral",[1.8,-3,6.5],4),n.label("City sewer main",[-3,-3.2,9],4),n.label("Main stack",[2.3,1.2,-3.8],0,{key:!0}),n.label("Roof vent",[2.3,_e(-3.8)+.5,-3.8],0,{key:!0}),n.label("To the city sewer",[1.8,-3,7.5],0,{key:!0})}},{id:"backwater",name:"Backwater valve",blurb:"In a severe storm the city sewer can fill faster than it drains. A backwater valve is a one-way flap in your line that lets waste out and closes if anything tries to come back.",facts:[["Where","In the main line, under the basement floor near the front wall"],["Works by","A flap that floats shut on reverse flow"],["Upkeep","Open the access lid and clean the flap once a year"],["While closed","Nothing in the house can drain"]],steps:[{t:"Normally everything flows out",d:"Day to day the flap lies open and waste passes straight through to the city main.",at:[1.8,-2.2,4],dist:13,az:.4,el:.2},{t:"A big storm fills the main",d:"In older areas, rain and sewage can share pipes, and in any area a blocked or overloaded main can fill. The level in the main rises above the level of your basement floor.",at:[1,-2.4,8.5],dist:15,az:.3,el:.2},{t:"Sewage tries to come back",d:"Water finds its own level. Without a valve, it runs back up your lateral and comes out of the lowest opening in the house, which is the basement floor drain.",at:[1.8,-2.6,5.5],dist:11,az:.5,el:.2},{t:"The flap closes",d:"Reverse flow lifts the flap and holds it shut against its seal. The harder the main pushes, the tighter it closes.",at:[1.8,-2.6,3],dist:6.5,az:.5},{t:"Wait before you use water",d:"While the flap is closed, nothing can leave the house either. Running a shower or the washing machine during the storm fills your own pipes and floods the basement from inside.",at:[0,-1,0],dist:22,az:.62,el:.3}],watch:["A valve nobody has opened in years: debris can hold the flap open","No access lid in the floor, or one that has been carpeted or tiled over","Insurers often ask whether one is fitted before they offer sewer-backup cover","Downspouts wired into the sewer line, which add to the problem"],build(n){Mr(n,0),n.box([1.8,-2.74,3],[.34,.3,.5],3095108),n.box([1.8,J+.02,3],[.4,.04,.4],12172986),n.line([[1.8,-2.58,3],[1.8,J,3]],12172986),n.emit("storm",{at:[0,5,9.2],dir:[0,-1,0],len:5,spread:.2,n:70,st:1,speed:.7,size:.8,area:[18,0,2.4]}),n.pipe("storm",[[-9.5,-3.2,9],[9.5,-3.2,9]],{r:.17,st:1,speed:.6}),n.pipe("storm",[[1.8,-3.15,9],[1.8,-2.84,3.3]],{r:.075,st:2,speed:.5,to:"drain"}),n.glow([1.8,-2.74,3.26],[.26,.24,.03],13038158),n.label("Flap open",[1.8,-2.74,3],0),n.label("City main, running full",[-3,-3.2,9],1),n.label("Reverse flow",[1.8,-3,6],2),n.label("Floor drain: the lowest opening",[-2.9,J,-1.8],2),n.label("Flap closed",[1.8,-2.74,3.26],3),n.label("Access lid",[1.8,J,3],3),n.label("Nothing can drain until it reopens",[2.3,.5,-3.8],4),n.label("Backwater valve",[1.8,J,3],0,{key:!0}),n.label("City sewer main",[-3,-3.2,9],0,{key:!0})}}]},Ku={id:"drainage",name:"Rain and groundwater",group:"Water",icon:"M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",summary:"A basement stays dry because water is led away from it at every level: off the roof, across the ground, and out from around the footing.",variants:[{id:"rain",name:"A rainy day",blurb:"Most wet basements start at the roof. A modest house roof sheds thousands of litres in one storm, and where that water lands decides how hard everything below ground has to work.",facts:[["Downspouts","Discharge about 2 m from the foundation"],["Grading","Ground should fall away from the house on every side"],["Sump pump life","About 7\u201310 years"],["Test","Pour a bucket of water into the pit each spring"]],steps:[{t:"The roof collects it, the eavestroughs catch it",d:"Rain runs down the shingles into the eavestroughs. A trough clogged with leaves overflows and drops the whole roof's water beside the foundation.",at:[0,6.2,2],dist:20,az:.5,el:.3},{t:"Downspouts carry it away from the wall",d:"Each downspout needs an extension that lets the water go about two metres out, onto ground that slopes away. A downspout that ends at the wall undoes everything else.",at:[5.3,1.5,5.2],dist:11,az:.9,el:.2},{t:"The ground slopes away from the house",d:"Soil settles beside a foundation over the years and starts to tip water back toward the wall. Topping up the grade is the cheapest basement repair there is.",at:[0,.2,5.5],dist:18,az:.3,el:.35},{t:"Weeping tile drains the footing",d:"Water that still soaks down meets a perforated pipe laid in gravel around the base of the foundation. It collects groundwater before the level can rise against the wall.",at:[2,-2.4,3],dist:16,az:.8,el:.2},{t:"The sump pump lifts it out",d:"The weeping tile empties into a pit in the basement floor. When the water reaches a float switch, the pump sends it up and out through a pipe, discharging on your own lot well clear of the house.",at:[4.6,-1.2,.8],dist:9,az:1.2,el:.2},{t:"When it fails",d:"Storms are when pumps are needed and when power goes out. A battery backup, a high-water alarm and a discharge line that cannot freeze shut are what stand between a storm and a flooded basement.",at:[4.4,-2,.6],dist:6,az:1}],watch:["Eavestroughs overflowing in rain, or stains down the siding below them","Soil, mulch or a flower bed sloping toward the wall","White powdery deposits or damp patches on basement walls","A sump pump that has not run in years: test it","A discharge hose frozen solid, or one that ends at the wall"],build(n){let e=_e(4.55)-.05,t=-2.78;n.emit("storm",{at:[0,13,0],dir:[.12,-1,0],len:6.5,spread:.1,n:150,st:0,speed:.75,size:.8,area:[15,0,13]}),[1,-1].forEach(i=>{n.pipe("storm",[[-5.35*i,e,4.6*i],[5.3*i,e,4.6*i]],{r:.07,st:0,speed:.5});for(let s=-4;s<=4;s+=2)n.pipe("storm",[[s,_e(.6)+.03,.6*i],[s,e+.08,4.5*i]],{r:.014,st:0,speed:.9});n.pipe("storm",[[5.3*i,e,4.6*i],[5.3*i,.22,4.6*i],[5.3*i,.1,6.7*i]],{r:.055,st:1,speed:.9}),n.emit("storm",{at:[5.3*i,.1,6.7*i],dir:[.3*i,-.1,i],len:1.6,spread:.3,n:12,st:1,speed:.5}),[-3,0,3].forEach(s=>n.emit("storm",{at:[s,.05,4.3*i],dir:[0,0,i],len:2.6,spread:.02,n:7,st:2,speed:.3,size:.8,area:[2.4,0,0]})),[-3,3].forEach(s=>n.emit("storm",{at:[s,-.1,4.45*i],dir:[0,-1,0],len:2.5,spread:.08,n:9,st:3,speed:.25,size:.8,area:[3.5,0,.3]}))}),n.line([[-5,.02,4.02],[-5,.3,4.02],[-5,.3,4.02]],5814271),n.pipe("storm",[[-5.35,t,-4.35],[-5.35,t,4.35],[5.35,t,4.35],[5.35,t,.6],[4.5,t,.6]],{r:.05,st:3,speed:.45}),n.pipe("storm",[[-5.35,t,-4.35],[5.35,t,-4.35],[5.35,t,.6]],{r:.05,st:3,speed:.45}),n.cyl([4.4,J-.38,.6],.3,.76,2568762,{seg:18}),n.cyl([4.4,J-.5,.6],.12,.3,4165466),n.glow([4.4,J-.22,.6],[.5,.02,.5],ot.storm.c),n.pipe("storm",[[4.4,-2.6,.6],[4.4,.42,.6],[5.6,.42,.6],[5.6,.15,.6],[7.7,.08,.6]],{r:.04,st:4,speed:.9}),n.emit("storm",{at:[7.7,.08,.6],dir:[1,-.05,.2],len:1.5,spread:.3,n:12,st:4,speed:.5}),n.box([4.85,J+.5,1.1],[.2,.3,.4],3752525),n.glow([4.74,J+.55,1.1],[.012,.08,.08],13038158),n.wire("wire",[[4.75,J+.4,1.1],[4.4,J+.1,.9],[4.4,J-.2,.7]],{st:5}),n.label("Eavestrough",[0,e,4.6],0),n.label("Downspout",[5.3,3,4.6],1),n.label("Extension: about 2 m out",[5.3,.1,6.7],1),n.label("Ground slopes away",[0,.05,5.6],2),n.label("Weeping tile at the footing",[0,t,4.35],3),n.label("Water soaking down",[3,-1.2,4.45],3),n.label("Sump pit and pump",[4.4,J,.6],4),n.label("Discharge on your own lot",[7.7,.08,.6],4),n.label("Battery backup and alarm",[4.85,J+.5,1.1],5),n.label("Eavestroughs",[0,e,4.6],0,{key:!0}),n.label("Weeping tile",[-5.35,t,0],0,{key:!0}),n.label("Sump pump",[4.4,J,.6],0,{key:!0})}}]};var P_=Math.atan(.6);function Di(n,{st:e=0,meter:t=e,out:i=!1}={}){n.box([8.6,.38,7.2],[.95,.76,.75],3099194),n.wire("wire",[[-9.5,-.9,7.2],[9.5,-.9,7.2]],{st:e,r:.035,speed:1.2});let s=[[8.6,0,7.2],[8.6,-.9,7.2],[8.6,-.9,2.5],[5.26,-.9,2.5],[5.26,1.5,2.5]];n.wire("wire",i?s.slice().reverse():s,{st:e,r:.03}),n.cyl([5.14,1.5,2.5],.15,.14,12172986,{axis:"x"}),n.box([5.08,1.25,2.5],[.1,.3,.24],Dt.steel);let r=[[5.14,1.3,2.5],[5.14,.42,2.5],[4.9,.42,2.5],[4.9,-.45,2.5]];n.wire("wire",i?r.slice().reverse():r,{st:t,r:.03})}function Ni(n,{st:e=0,big:t=e,safe:i=e}={}){let s=h=>{n.cyl(h,.14,.03,16773316,{glow:!0,edge:!1})},r=h=>n.glow(h,[.09,.13,.03],ot.wire.c);n.wire("wire",[Hn,[4.6,.42,2.5],[4.6,.42,-3.92],[4.6,I+1.1,-3.92],[.8,I+1.1,-3.92]],{st:e}),[3.9,2.4,.8].forEach(h=>r([h,I+1.1,-3.94])),n.wire("wire",[Hn,[4.75,.4,2.5],[4.75,.4,3.9],[-4.8,.4,3.9],[-4.8,I+.35,3.9]],{st:e}),[-4.8,-1.4,2.6,4.4].forEach(h=>{n.wire("wire",[[h,.4,3.9],[h,I+.35,3.9]],{st:e}),r([h,I+.35,3.93])});let a=z-.06,o=de-.06;n.wire("wire",[Hn,[4.93,.42,2.3],[4.93,.42,.6],[4.93,a,.6],[2.4,a,.6],[2.4,a,-1.9]],{st:e}),n.wire("wire",[[2.4,a,.6],[-2.6,a,.6],[-2.6,a,2]],{st:e}),n.wire("wire",[[-2.6,a,.6],[-3,a,-2]],{st:e}),[[2.4,a,-1.9],[-2.6,a,2],[-3,a,-2],[2.4,a,.6]].forEach(s),n.wire("wire",[[4.93,a,.6],[4.93,o,.6],[2.8,o,.6],[2.8,o,2.2]],{st:e}),n.wire("wire",[[2.8,o,.6],[-3.4,o,.6],[-3.4,o,2.2]],{st:e}),n.wire("wire",[[-3.4,o,.6],[-3.4,o,-2.2]],{st:e}),n.wire("wire",[[2.8,o,.6],[3,o,-2.6]],{st:e}),[[2.8,o,2.2],[-3.4,o,2.2],[-3.4,o,-2.2],[3,o,-2.6]].forEach(s);let l={st:t,r:.03};n.wire("wire",[Hn,[4.45,.36,2.5],[4.45,.36,-3.5],[3.2,.36,-3.5],[3.2,I+.4,-3.5]],l),n.wire("wire",[[4.45,.36,-3.5],[4.45,.36,-3.92],[4.45,J+.7,-3.92]],l),n.wire("wire",[Hn,[4.93,.36,2.7],[4.93,.36,3.5],[5.14,.36,3.5],[5.14,1.15,3.5]],l),n.box([5.14,1.35,3.5],[.12,.44,.3],3095108),n.glow([5.21,1.42,3.5],[.012,.08,.14],8255936),n.pipe("wire",[[5.2,1.2,3.5],[5.5,.5,3.8],[6.05,.7,4.4]],{r:.022,st:t,speed:1.7}),n.box([6.9,.62,4.9],[1.7,.7,4],1777702,{edge:8358550,wire:!0}),n.box([6.9,1.2,4.7],[1.5,.5,2],1777702,{edge:8358550,wire:!0}),n.wire("ground",[[4.9,-1.35,2.5],[4.9,-1.7,2.5],[5.5,-1.7,2.5],[5.5,-3.4,2.5]],{st:i,speed:.4}),n.wire("ground",[[4.9,-1.35,2.5],[4.9,-2,2.5],[4.9,-2,3.7],[-.8,-2,3.7]],{st:i,speed:.4}),n.glow([3.9,I+1.24,-3.94],[.06,.06,.03],ot.ground.c),n.glow([2.4,I+1.24,-3.94],[.06,.06,.03],ot.ground.c),n.glow([1.9,z+1.2,-3.94],[.09,.13,.03],ot.ground.c)}function Ju(n,{st:e=0,dc:t=e,ac:i=e}={}){[1.25,2.6].forEach(s=>{for(let r=-3.25;r<=3.3;r+=1.3)n.box([r,_e(s)+.09,s],[1.2,.05,1.2],1451581,{rot:[P_,0,0],edge:6262736})}),n.emit("sun",{at:[2,_e(1.9)+4.5,5.2],dir:[-.35,-1,-.72],len:5.2,spread:.03,n:70,st:e,speed:.5,size:.9,area:[7.6,0,2.6]}),n.wire("dc",[[-3.25,_e(1.9)+.02,1.9],[3.9,_e(1.9)+.02,1.9],[4.93,_e(1.9)-.1,1.7],[4.93,-.55,1.7]],{st:t,r:.022}),n.box([4.9,-.9,1.7],[.16,.6,.44],12172986),n.glow([4.81,-.8,1.7],[.012,.1,.2],8255936),n.wire("wire",[[4.88,-1.1,1.92],[4.88,-1.1,2.26]],{st:i,r:.026})}var L_=[["Service","100 A in older homes, 200 A in most newer ones"],["Voltage","120 V for lights and plugs, 240 V for large loads"],["Panel life","25\u201340 years"],["Known issues","Aluminum wiring (about 1965\u20131978), fuse panels, 60 A services"]],Vo={id:"electrical",name:"Electrical",group:"Power",pick:"Power source",icon:"M13 2 5 13h6l-1 9 9-12h-6z",summary:"Power comes in on one cable, passes one meter and one main breaker, and then splits into circuits. Each circuit is sized and protected for the wire it runs on.",variants:[{id:"grid",name:"Grid power",blurb:"The standard arrangement: a utility transformer on the street feeds the house through a meter and a main panel. From the panel, separate circuits run to lights, plugs and large appliances.",facts:L_,steps:[{t:"Power arrives at 240 volts",d:"A transformer near the street steps the neighbourhood's high voltage down to 240 volts and sends it to the house on a buried or overhead cable with two live wires and a neutral.",at:[6.2,0,5],dist:13,az:.9,el:.25},{t:"The meter counts what you use",d:"Everything the house draws passes through the meter on the outside wall. The utility's responsibility ends here and yours begins.",at:ye.meter,dist:7,az:1.2},{t:"The main breaker and the panel",d:"Inside, the main breaker can shut the whole house off and limits its total draw. Below it, rows of smaller breakers each protect one circuit. A breaker protects the wire in the wall from overheating; it does not protect the appliance.",at:ye.panel,dist:5.5,az:1},{t:"120 volt circuits: lights and plugs",d:"Each ordinary circuit uses one live wire and the neutral for 120 volts, usually on a 15 amp breaker. A circuit loops through several lights or outlets, which is why one tripped breaker can darken half a floor.",at:[0,2.6,0],dist:23,az:.62,el:.36},{t:"240 volt circuits: the big loads",d:"The range, dryer, air conditioner, electric heat and an EV charger use both live wires for 240 volts, each on its own heavier circuit. Adding one of these is what usually uses up a panel's capacity.",at:[4.5,.4,.5],dist:15,az:1.2,el:.3},{t:"Three layers of protection",d:"Grounding gives stray current a safe path to earth. GFCI outlets near water cut power in a fraction of a second if current leaks through a person. AFCI breakers on bedroom circuits trip on the sparking that starts wiring fires.",at:[4.6,-1.2,2.6],dist:9,az:1}],watch:["Breakers that trip repeatedly, or feel warm","Lights that dim when an appliance starts","Two-prong outlets, or outlets near water with no test and reset buttons","A panel with no free spaces before you add an EV charger or heat pump","Scorch marks, buzzing or a burning smell at an outlet or the panel: stop using it and call"],build(n){Di(n,{st:0,meter:1}),un(n),Ni(n,{st:3,big:4,safe:5}),n.label("Street transformer",[8.6,.76,7.2],0),n.label("Service cable",[8.6,-.9,4.5],0),n.label("Meter",ye.meter,1),n.label("Main panel",ye.panel,2),n.label("Main breaker",[4.82,-.5,2.5],2),n.label("Ceiling light",[-2.6,z-.06,2],3),n.label("Receptacle",[-1.4,I+.35,3.93],3),n.label("Kitchen counter circuit",[2.4,I+1.1,-3.94],3),n.label("Range",[3.2,I+.4,-3.5],4),n.label("Dryer",[4.45,J+.7,-3.92],4),n.label("EV charger",[5.14,1.35,3.5],4),n.label("Ground rod",[5.5,-3.2,2.5],5),n.label("Bond to the water pipe",[1.5,-2,3.7],5),n.label("GFCI outlets near water",[3.9,I+1.24,-3.94],5),n.label("Meter",ye.meter,0,{key:!0}),n.label("Main panel",ye.panel,0,{key:!0}),n.label("Street transformer",[8.6,.76,7.2],0,{key:!0})}},{id:"solar",name:"Solar, grid-tied",blurb:"Panels on the roof make electricity whenever the sun is on them. The house uses it first and any surplus flows out to the grid for credit. The grid still covers nights and dull days.",facts:[["Makes","DC power, converted to AC for the house"],["Typical size","5\u201310 kW on a house"],["Best roof","South-facing and unshaded; east and west still work"],["In a power cut","Shuts off, unless there is a battery"],["Typical life","Panels 25\u201330 years, inverter 10\u201315"]],steps:[{t:"Sunlight frees electrons in the panels",d:"Each panel is a set of silicon cells. Light striking a cell knocks electrons loose and they flow as direct current. More light means more current, and a cold, clear day is ideal.",at:[0,_e(1.9),2.2],dist:16,az:.3,el:.5},{t:"DC runs down to the inverter",d:"The panels are wired together and the direct current runs down through the house to an inverter. Some systems put a small inverter under every panel instead.",at:[4.6,3,1.8],dist:16,az:1.3,el:.2},{t:"The inverter matches the grid",d:"The inverter turns DC into 240 volt alternating current, timed exactly with the grid, and feeds it into the panel through its own breaker. From there it is ordinary power.",at:[4.7,-.9,2],dist:5.5,az:1},{t:"The house uses solar first",d:"Anything running in the house draws on the solar power before it draws on the grid. On a bright day the meter slows, then stops.",at:[0,2.6,0],dist:23,az:.62,el:.36},{t:"Surplus flows out through the meter",d:"When the panels make more than the house needs, the extra runs backward through a two-way meter to the grid, and the retailer credits it on your bill.",at:[6,.3,4.5],dist:13,az:1,el:.25},{t:"At night, and in a power cut",d:"After dark the grid supplies the house as usual. If the grid goes down, a grid-tied system switches itself off within a fraction of a second so it cannot energise lines that crews are working on.",at:ye.meter,dist:9,az:1.1}],watch:["Shade from trees or a neighbour's roof, which cuts output far more than its size suggests","A roof due for new shingles: replace it first, since the array has to come off to do it later","An inverter showing a fault light","Output dropping year over year faster than the maker's warranty curve"],build(n){Ju(n,{st:0,dc:1,ac:2}),un(n),Ni(n,{st:3}),Di(n,{st:4,meter:4,out:!0}),n.label("Solar panels",[0,_e(1.25)+.2,1.25],0),n.label("DC cable",[4.93,4,1.7],1),n.label("Inverter",[4.9,-.6,1.7],2),n.label("Solar breaker",[4.82,-1.1,2.4],2),n.label("House loads run on solar",[-2.6,z-.06,2],3),n.label("Two-way meter",ye.meter,4),n.label("Surplus to the grid",[8.6,-.9,4.8],4),n.label("Shuts off if the grid fails",[4.9,-.2,1.7],5),n.label("Solar array",[0,_e(1.25)+.2,1.25],0,{key:!0}),n.label("Inverter",[4.9,-.6,1.7],0,{key:!0}),n.label("Meter",ye.meter,0,{key:!0})}},{id:"solar-battery",name:"Solar + battery",blurb:"A battery stores the solar power the house does not use at midday and gives it back in the evening. With a transfer switch, it can also keep chosen circuits running when the grid is down.",facts:[["Stores","About 10\u201315 kWh in a typical home battery"],["Runs","Chosen circuits for hours, not the whole house for days"],["In a power cut","Isolates the house and keeps running"],["Recharges from","Solar, or the grid"],["Typical life","10\u201315 years"]],steps:[{t:"Midday: solar charges the battery",d:"When the panels make more than the house is using, the surplus fills the battery before any is exported to the grid.",at:[4.5,2.5,1.2],dist:17,az:1.2,el:.3},{t:"Evening: the battery runs the house",d:"After sunset the battery discharges through the inverter, and the house draws on it before it draws on the grid.",at:[4.7,-1.1,1.4],dist:6.5,az:1},{t:"Grid failure: the gateway opens",d:"A transfer switch between the meter and the panel senses the grid drop out and disconnects the house from it in an instant. The house becomes its own small island and nothing feeds back to the street.",at:[4.8,-.2,2.9],dist:6,az:1.2},{t:"Backed-up circuits stay on",d:"The battery carries the circuits chosen in advance, usually the fridge, the furnace fan, the sump pump, some lights and outlets. Heavy loads like the range and dryer are normally left off.",at:[0,1.5,0],dist:23,az:.62,el:.36},{t:"The sun recharges it next day",d:"Unlike a generator, the system refuels itself. As long as there is daylight on the panels the battery recovers, and a long outage becomes a matter of managing loads.",at:[0,_e(1.9),2.2],dist:17,az:.4,el:.45}],watch:["Expecting whole-house backup from one battery: list the circuits that matter","A battery installed where it gets very cold or very hot","Not knowing which circuits are backed up until the power is out","Sump pump and furnace fan left off the backed-up panel"],build(n){Ju(n,{st:0,dc:0,ac:1}),un(n),Di(n,{st:2,meter:2}),n.box([4.88,-1.2,.75],[.2,1.1,.75],14277846),n.glow([4.77,-.8,.75],[.012,.05,.4],8255936),[0,1,2,3].forEach(e=>n.glow([4.77,-1-e*.16,.75],[.012,.1,.5],e<3?5226362:2438444)),n.wire("dc",[[4.9,-1.2,1.48],[4.9,-1.2,1.13]],{st:0,r:.026}),n.wire("dc",[[4.86,-1.4,1.13],[4.86,-1.4,1.48]],{st:1,r:.026}),n.box([4.9,-.1,3],[.14,.4,.34],3752525),n.glow([4.82,-.1,3],[.012,.12,.12],13038158),n.line([[4.9,.42,2.5],[4.9,.1,3]],16763210),Ni(n,{st:3}),n.label("Solar panels",[0,_e(1.25)+.2,1.25],0),n.label("Battery charging",[4.88,-.65,.75],0),n.label("Battery to inverter",[4.86,-1.4,1.3],1),n.label("Inverter",[4.9,-.6,1.7],1),n.label("Gateway (transfer switch)",[4.9,-.1,3],2),n.label("Grid, disconnected",ye.meter,2),n.label("Backed-up circuits",[2.4,z-.06,.6],3),n.label("Sun recharges the battery",[0,_e(1.25)+.2,1.25],4),n.label("Solar array",[0,_e(1.25)+.2,1.25],0,{key:!0}),n.label("Battery",[4.88,-.65,.75],0,{key:!0}),n.label("Gateway",[4.9,-.1,3],0,{key:!0})}}]},ju={id:"gas",name:"Natural gas",group:"Power",icon:"M4 12h4M16 12h4M8 8h8v8H8zM12 4v4M10 4h4M12 16v4",summary:"Gas arrives under the street, is reduced to a very low pressure at the meter, and runs in its own pipes to each appliance that burns it.",variants:[{id:"gas",name:"From the street to the flame",blurb:"A gas system is simple: one pipe in, a regulator and meter, then a branch to each appliance. What matters is that every joint is tight, every appliance gets air to burn with, and every flame has somewhere to send its exhaust.",facts:[["House pressure","About 1.75 kPa, a quarter of one psi"],["Pipe","Black steel, or flexible yellow-jacketed tubing"],["Shut-off","A valve at the meter, and one at each appliance"],["Smell","Added on purpose: sulphur, like rotten eggs"]],steps:[{t:"Gas arrives under the street",d:"A main runs under the street or the lane, and a smaller service line branches to each house. Both are shallow enough to hit with a shovel, which is why you call for a line locate before you dig.",at:[-5.4,-.8,4],dist:17,az:-.5,el:.25},{t:"The regulator and the meter",d:"At the outside wall a regulator drops the pressure to a very low, steady level, and the meter measures the volume passing through. The valve on the riser shuts off the whole house: a quarter turn, so the handle sits across the pipe.",at:ye.gasmeter,dist:6,az:-2.3},{t:"Branch lines to each appliance",d:"Inside, the pipe runs along the basement ceiling and branches to each appliance. Every branch ends in its own shut-off valve within reach of the appliance.",at:[-1,.4,-2.5],dist:15,az:.4,el:.4},{t:"Each appliance burns it and vents it",d:"Burning gas with enough air makes heat, carbon dioxide and water vapour. Starve the flame of air and it makes carbon monoxide instead. That is why each appliance needs its air supply and its vent kept clear.",at:[-2.5,-.8,-2.8],dist:9,az:.4},{t:"If you smell gas",d:"Leave the house and leave the door open. Do not touch light switches, phones or anything else that could spark. Call the gas emergency line or 911 from outside. A carbon monoxide alarm on every level covers the danger you cannot smell.",at:[0,2.6,0],dist:24,az:.62,el:.34}],watch:["A rotten-egg smell, even a faint or passing one","A yellow or flickering flame where it should be blue","Soot around an appliance or its vent","Carbon monoxide alarms older than their marked expiry","Anything stored against the furnace or water heater"],build(n){cn(n,2,{all:!0,street:!0,svc:0,meter:1}),$t(n,{type:"gas"}),yn(n),n.glow([-1.8,-2.1,-3],[.3,.06,.02],16747050),n.cyl([-1.8,-.62,-3.3],.12,.12,Dt.steel),[[3,-3.75],[3.4,-3.75],[3,-3.45],[3.4,-3.45]].forEach(([t,i])=>n.cyl([t,I+.97,i],.09,.02,4891647,{glow:!0,edge:!1,seg:12})),n.glow([-4.72,I+.35,2.1],[.05,.3,.8],16747050),n.glow([-4.7,I+.2,2.1],[.05,.1,.8],4891647);let e=_e(.2)+.9;n.pipe("flue",[[-3.5,-.95,-2.02],[-3.5,-.95,-1.75],[-3.5,-.1,-1.75],[-2.4,-.1,-.2],[-2.4,e,-.2]],{r:.08,st:3,speed:.7,to:"pvc"}),n.pipe("flue",[[-1.8,-.55,-3.3],[-1.8,-.1,-3.3],[-2.4,-.1,-.2]],{r:.07,st:3,speed:.6}),n.emit("flue",{at:[-2.4,e+.1,-.2],dir:[.3,1,0],len:1.7,spread:.3,n:14,st:3,speed:.35,size:1.3}),n.emit("fresh",{at:[-2.7,-1.6,-1.6],dir:[-.4,.1,-1],len:.9,spread:.3,n:12,st:3,speed:.3}),[[0,I+2.6,.9],[0,z+2.6,.9],[0,J+2.5,.9]].forEach(t=>n.cyl(t,.13,.05,13038158,{glow:!0,edge:!1,seg:14})),n.label("Gas main",[-2,-1,9.4],0),n.label("Service line",[-5.6,-1,3],0),n.label("Regulator and meter",ye.gasmeter,1),n.label("Main shut-off",[-5.6,.3,-3.7],1),n.label("Furnace",[-3.5,-.7,-2.4],2),n.label("Water heater",[-1.8,-.7,-3.3],2),n.label("Range",[3.2,I+.97,-3.6],2),n.label("Fireplace",[-4.72,I+.5,2.1],2),n.label("Air for the flame",[-2.9,-1.5,-2],3),n.label("Exhaust up the chimney",[-2.4,4,-.2],3),n.label("CO alarm on every level",[0,I+2.6,.9],4),n.label("Gas meter",ye.gasmeter,0,{key:!0}),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Range",[3.2,I+.97,-3.6],0,{key:!0}),n.label("Fireplace",[-4.72,I+.5,2.1],0,{key:!0})}}]};function Mh(n,e){let t=(a,o=22)=>Math.max(0,Math.round(a*o));n.heat([Ie,de,Ue],[Ne,de,Ue],[Ne,de,fe],[Ie,de,fe],e.attic),n.emit("heat",{at:[0,de+.1,0],dir:[0,1,0],len:2,spread:.1,n:t(e.attic,70),st:0,speed:.22,size:1.1,area:[9,0,7]});let i=(a,o,l,h)=>{n.heat([Ie,a,fe],[Ne,a,fe],[Ne,o,fe],[Ie,o,fe],l),n.heat([Ie,a,Ue],[Ne,a,Ue],[Ne,o,Ue],[Ie,o,Ue],l),n.heat([Ie,a,Ue],[Ie,a,fe],[Ie,o,fe],[Ie,o,Ue],l),n.heat([Ne,a,Ue],[Ne,a,fe],[Ne,o,fe],[Ne,o,Ue],l);let f=(a+o)/2,u=o-a,d=t(l,16);n.emit("heat",{at:[0,f,fe+.05],dir:[0,.3,1],len:1.3,spread:.08,n:d,st:h,speed:.2,area:[9,u,0]}),n.emit("heat",{at:[0,f,Ue-.05],dir:[0,.3,-1],len:1.3,spread:.08,n:d,st:h,speed:.2,area:[9,u,0]}),n.emit("heat",{at:[Ne+.05,f,0],dir:[1,.3,0],len:1.3,spread:.08,n:d,st:h,speed:.2,area:[0,u,7]}),n.emit("heat",{at:[Ie-.05,f,0],dir:[-1,.3,0],len:1.3,spread:.08,n:d,st:h,speed:.2,area:[0,u,7]})};i(I,z,e.walls,1),i(z,de,e.walls,1),vh.forEach(a=>{let o=a[3]<I,l=ku(a,.03);n.heat(l[0],l[1],l[2],l[3],e.windows,{gain:1.25});let[h,f,u,d]=a,m=Math.sign(f);n.emit("heat",{at:h==="z"?[u,d,f+m*.08]:[f+m*.08,d,u],dir:h==="z"?[0,.35,m]:[m,.35,0],len:1.7,spread:.1,n:t(e.windows,o?6:12),st:2,speed:.26,size:1.2,area:h==="z"?[a[4]*1.6,a[5]*1.6,0]:[0,a[5]*1.6,a[4]*1.6]})}),n.heat([1.15,I,fe+.03],[2.05,I,fe+.03],[2.05,I+2.1,fe+.03],[1.15,I+2.1,fe+.03],e.door,{gain:1.2});let s=(a,o,l,h)=>n.heat([a[0],a[1],a[2]],[o[0],a[1],o[2]],[o[0],o[1],o[2]],[a[0],o[1],a[2]],l,{gain:h});[[[Ie,J,fe],[Ne,I-.3,fe]],[[Ie,J,Ue],[Ne,I-.3,Ue]],[[Ie,J,Ue],[Ie,I-.3,fe]],[[Ne,J,Ue],[Ne,I-.3,fe]]].forEach(([a,o])=>s(a,o,e.basement,1)),[[[Ie,I-.3,fe+.02],[Ne,I,fe+.02]],[[Ie,I-.3,Ue-.02],[Ne,I,Ue-.02]],[[Ie-.02,I-.3,Ue],[Ie-.02,I,fe]],[[Ne+.02,I-.3,Ue],[Ne+.02,I,fe]]].forEach(([a,o])=>s(a,o,e.rim,1.2)),n.heat([Ie,J,Ue],[Ne,J,Ue],[Ne,J,fe],[Ie,J,fe],e.slab),n.emit("heat",{at:[0,.3,fe+.05],dir:[0,.2,1],len:1.2,spread:.06,n:t(e.rim,22),st:3,speed:.22,area:[9.6,.3,0]}),n.emit("heat",{at:[Ne+.05,.3,0],dir:[1,.2,0],len:1.2,spread:.06,n:t(e.rim,18),st:3,speed:.22,area:[0,.3,7.6]}),n.emit("heat",{at:[0,-1.2,fe+.05],dir:[0,0,1],len:.8,spread:.05,n:t(e.basement,20),st:3,speed:.14,size:.9,area:[9.6,2,0]});let r=e.leak;[[-2.5,de,1.5],[2.4,de,-1.8],[0,de,.9],[-3.2,de,-2.2],[3,de,2.4]].forEach(a=>n.emit("leak",{at:a,dir:[0,1,0],len:1.8,spread:.18,n:t(r,9),st:4,speed:.4,size:1.3})),[[-3,I-.15,5.4,0,0,-1],[3,I-.15,5.4,0,0,-1],[6.4,I-.15,0,-1,0,0],[-6.4,I-.15,-1,1,0,0],[3.4,-.15,5.3,0,0,-1]].forEach(([a,o,l,h,f,u])=>n.emit("fresh",{at:[a,o,l],dir:[h,f,u],len:1.4,spread:.1,n:t(r,9),st:4,speed:.35,size:1.1,area:[h?0:2.5,.1,u?0:2.5]})),n.emit("leak",{at:[0,I+.3,.5],dir:[0,1,0],len:5.4,spread:.5,n:t(r,16),st:4,speed:.12,size:1,area:[1.2,0,2.5],legend:!1})}var Th=n=>[{t:"The ceiling under the attic",d:"Warm air collects at the top of the house and pushes on the ceiling all winter. Attic insulation is the cheapest to add, because it is simply laid or blown on top of what is there.",at:[0,de,0],dist:19,az:.62,el:.5},{t:"The walls",d:"Walls are the largest surface. Heat passes most easily through the wood studs, which insulate far less than the insulation between them. Adding more usually means working from the outside when the siding is replaced.",at:[0,3.4,1],dist:23,az:.4,el:.25},{t:"Windows and doors",d:"Even a good window insulates a small fraction as well as the wall around it, so glass shows up as the hottest patches. A second or third pane, a coating that reflects heat back in, and a tight frame each make a real difference.",at:[-1,3.2,4],dist:16,az:.25,el:.2},{t:"The basement and the rim joist",d:"Bare concrete conducts heat readily. The band where the wood floor frame sits on the foundation is thin and leaky and is one of the worst spots in an older house.",at:[0,-.6,4],dist:15,az:.3,el:.15},{t:"Air leaks and the stack effect",d:"Warm air is buoyant. It escapes through gaps at the top of the house, and that pulls cold air in through gaps at the bottom. In many older houses this moving air carries off as much heat as all the surfaces combined.",at:[0,3,0],dist:25,az:.62,el:.3},n],td={id:"envelope",name:"Heat loss",group:"Shell",pick:"House",icon:"M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",summary:"Every heating system is only replacing heat the house is losing. This is a heat map of where it goes: blue surfaces hold heat in, red ones let it out.",variants:[{id:"original",name:"1970s, as built",shell:.55,blurb:"A typical house of its time: thin attic insulation, two-by-four walls, early double-pane windows, a bare concrete basement and a great many small air leaks.",facts:[["Attic","R-12 to R-20"],["Walls","R-8 to R-12"],["Windows","Double-pane, metal or wood frames"],["Basement","Bare concrete"],["Air leakage","6\u201310 air changes per hour at test pressure"]],steps:Th({t:"Where to start",d:"In a house like this, sealing the air leaks and topping up the attic come first because they cost the least for what they save. The rim joist and basement walls come next. Windows usually come last: they are the most expensive way to save a unit of heat.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["Rooms that are cold near the floor and warm at the ceiling","Frost or condensation on windows in winter","Icicles and bare patches on the roof after snow","A furnace that runs constantly in a cold snap"],build(n){Mh(n,{attic:.8,walls:.68,windows:1,door:.86,basement:.88,rim:1,slab:.5,leak:1}),Eh(n)}},{id:"upgraded",name:"Upgraded",shell:.55,blurb:"The same house after the usual retrofits: air sealing, a deep layer of attic insulation, insulated basement walls and rim joist, and new triple-pane windows.",facts:[["Attic","R-50 or more"],["Walls","R-12, or R-20 with exterior insulation"],["Windows","Triple-pane, coated, insulated frames"],["Basement","R-12 to R-20 walls"],["Air leakage","About 3 air changes per hour at test pressure"]],steps:Th({t:"What changed, and what did not",d:"The attic, basement and air leaks improved the most. The walls barely changed, because adding to them means re-siding. A tighter house also holds moisture in, so it needs a ventilator running to stay healthy.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["Condensation on windows after air sealing: the house now needs planned ventilation","Attic insulation blocking the soffit vents","Basement insulation installed against a wall that still gets wet"],build(n){Mh(n,{attic:.26,walls:.52,windows:.7,door:.55,basement:.36,rim:.4,slab:.38,leak:.4}),Eh(n)}},{id:"high-performance",name:"High-performance new build",shell:.55,blurb:"A house designed around its shell: thick, continuous insulation on every side including under the slab, triple-pane windows and an airtight layer that is tested before the drywall goes on.",facts:[["Attic","R-60 to R-80"],["Walls","R-30 to R-40"],["Windows","Triple-pane, coated, insulated frames"],["Basement","Insulated walls and under the slab"],["Air leakage","1 air change per hour or less at test pressure"]],steps:Th({t:"A small heater is enough",d:"With this little heat escaping, the house needs a fraction of the heating equipment. The windows are now the weakest part of the shell, and a heat recovery ventilator is essential because almost no air gets in by accident.",at:[0,2.7,.2],dist:25,az:.62,el:.32,st:4}),watch:["A ventilator that is switched off: this house depends on it","Holes cut through the air barrier for later wiring or plumbing","Overheating in summer from large unshaded windows"],build(n){Mh(n,{attic:.1,walls:.16,windows:.44,door:.3,basement:.14,rim:.14,slab:.1,leak:.12}),Eh(n)}}]};function Eh(n){n.label("Ceiling",[0,de,0],0),n.label("Wall",[3,I+1.6,fe],1),n.label("Stud lines conduct heat",[-1,z+1.4,fe],1),n.label("Window",[-3,I+1.55,fe],2),n.label("Front door",[1.6,I+1.4,fe],2),n.label("Rim joist",[0,I-.15,fe],3),n.label("Basement wall",[-2,-1.2,fe],3),n.label("Warm air leaks out high",[0,de+1.2,.9],4),n.label("Cold air is pulled in low",[3,I-.15,4.6],4),n.label("Windows",[-3,z+1.5,fe],0,{key:!0}),n.label("Attic",[0,de+.3,0],0,{key:!0}),n.label("Rim joist",[3.5,I-.15,fe],0,{key:!0})}var D_=[[-4.8,J,3.8],[4.8,J,-3.8],[4.4,J,.6],[-2.9,J,-1.8],[1.8,J,3.4],[.5,J,-.5],[-4.8,J,-1.5]];function Qu(n,{st:e=0,enter:t=1,room:i=2,drawn:s=!1}){n.emit("radon",{at:[0,-5.2,0],dir:[0,1,0],len:2.6,spread:.2,n:260,st:e,speed:.16,size:1.9,area:[13,1.2,11]}),n.line([[.5,J+.01,-.5],[1.2,J+.01,.3],[.9,J+.01,1.1],[1.7,J+.01,1.9]],14257407),n.line([[-1.5,J+.01,1],[-2.3,J+.01,1.6],[-2.1,J+.01,2.6]],14257407),n.cyl([4.4,J-.3,.6],.3,.6,2568762,{seg:16}),n.cyl([-2.9,J+.01,-1.8],.1,.02,5858158),s||(D_.forEach(r=>n.emit("radon",{at:[r[0],r[1]-.3,r[2]],dir:[0,1,0],len:1.5,spread:.2,n:12,st:t,speed:.3,size:2})),n.emit("radon",{at:[0,J+1.4,0],dir:[.3,.15,.2],len:1.2,spread:.5,n:130,st:i,speed:.07,size:2,area:[9.4,2.4,7.4]}),n.emit("radon",{at:[0,I+.2,2],dir:[0,1,0],len:2.2,spread:.4,n:12,st:i,speed:.08,size:1,area:[1,0,2.5],legend:!1}))}var nd={id:"radon",name:"Radon",group:"Shell",pick:"Basement",icon:"M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M4.2 16.5l3.5-2M16.3 9.5l3.5-2",summary:"Radon is a radioactive gas that seeps out of the ground everywhere. Outdoors it blows away. A house can draw it in and hold it, and you cannot see or smell it.",variants:[{id:"unmitigated",name:"Without mitigation",blurb:"Any house in contact with the ground can have high radon: new or old, with or without a basement. The level depends on the soil under that one house and how the house breathes, so the house next door tells you nothing.",facts:[["Canadian guideline","200 Bq/m\xB3: act if a long-term test is above it"],["Test","At least 91 days, in the heating season"],["Where","The lowest level someone spends time on"],["Health","The leading cause of lung cancer in people who have never smoked"]],steps:[{t:"Radon comes from the ground",d:"Uranium is present in small amounts in ordinary soil and rock. As it decays it produces radon, a gas that moves up through the spaces between soil grains.",at:[0,-3.4,2],dist:18,az:.5,el:.12},{t:"It gets in through gaps",d:"The gas enters wherever the house is open to the soil: the joint where the floor meets the wall, cracks in the slab, the sump pit, floor drains, and the holes where pipes pass through.",at:[1,-2.2,1],dist:14,az:.7,el:.45},{t:"The house pulls it in and holds it",d:"In winter, warm air rising and leaking out of the top of the house leaves the basement at slightly lower pressure than the soil. That steady suction draws soil gas in, and closed windows keep it there.",at:[0,.5,0],dist:24,az:.62,el:.25},{t:"Only a test tells you",d:"A small detector left on the lowest lived-in level for three months or more gives a reliable average, because levels swing from day to day. Short tests of a few days can mislead in either direction.",at:[.3,-1.4,-1],dist:8,az:.4}],watch:["A house that has never had a long-term test","A finished basement used as a bedroom or playroom","An open sump pit or an untrapped floor drain","A result above 200 Bq/m\xB3: Health Canada advises fixing it within two years, sooner if it is much higher"],build(n){Qu(n,{st:0,enter:1,room:2}),n.box([.3,J+.95,-1],[.4,.04,.3],4870749),n.cyl([.3,J+1.02,-1],.07,.1,14277846),n.label("Soil gas",[3,-4,3],0),n.label("Slab crack",[1.2,J,.3],1),n.label("Floor-wall joint",[-4.8,J,3.8],1),n.label("Sump pit",[4.4,J,.6],1),n.label("Floor drain",[-2.9,J,-1.8],1),n.label("Radon collects in the basement",[2,-1,2],2),n.label("Warm air leaving the top pulls on the bottom",[0,de,0],2),n.label("Long-term detector",[.3,J+1.02,-1],3),n.label("Soil gas",[3,-4,3],0,{key:!0}),n.label("Entry points in the slab",[1.2,J,.3],0,{key:!0})}},{id:"mitigated",name:"With a mitigation system",blurb:"The standard fix is sub-slab depressurisation: a pipe through the basement floor and a small fan that runs all the time. It lowers the pressure under the slab so soil gas is drawn into the pipe instead of into the house.",facts:[["Typical result","A reduction of 80% or more"],["Fan","Runs continuously on about as much power as a light bulb"],["Installed in","Usually less than a day"],["Fan life","About 10 years"],["Afterwards","Re-test to confirm, then every few years"]],steps:[{t:"A suction point under the slab",d:"The installer cores a hole through the basement floor and hollows out a small pit in the gravel beneath it. That pit is where the system draws from.",at:[.6,-2.3,-3],dist:7,az:.5,el:.3},{t:"A fan that never stops",d:"A sealed pipe rises from the pit to a quiet inline fan. The fan keeps the gravel bed under the whole slab at lower pressure than the basement air.",at:[.6,-.6,-3.2],dist:6.5,az:.4},{t:"Soil gas is drawn to the pipe",d:"With the pressure reversed, air now leaks down through the slab's gaps rather than up, and soil gas from under the whole floor moves sideways to the suction point.",at:[0,-2.8,0],dist:17,az:.7,el:.35},{t:"It is released outdoors",d:"The pipe carries the gas outside and releases it away from windows and doors, where it thins out in the open air within a few metres.",at:[.6,.6,-4.6],dist:8,az:2.7},{t:"Sealing helps the fan",d:"A sealed lid on the sump pit, sealant in the larger cracks and a trap in the floor drain close the easy paths, so the fan can hold suction under the slab with less effort.",at:[3,-2.2,.5],dist:10,az:.9,el:.4},{t:"A gauge, then a new test",d:"A simple liquid gauge on the pipe shows at a glance that the fan is pulling. The proof is a second long-term test after the system has run through part of a winter.",at:[.6,-1.3,-3.2],dist:5,az:.4}],watch:["A gauge reading level on both sides: the fan has stopped","A fan unplugged because it hums","No follow-up test after installation","A discharge point under a window or beside a door"],build(n){Qu(n,{st:2,drawn:!0}),n.cyl([.6,J-.22,-3.2],.26,.4,2761776,{seg:14}),n.pipe("radon",[[.6,-2.5,-3.2],[.6,-.75,-3.2]],{r:.06,st:1,speed:.6}),n.box([.6,-.55,-3.2],[.34,.4,.34],14277846),n.fan([.6,-.33,-3.2],.13,"y",14),n.pipe("radon",[[.6,-.35,-3.2],[.6,.42,-3.2],[.6,.42,-4.35]],{r:.06,st:3,speed:.6}),n.box([.6,.42,-4.25],[.22,.22,.2],5858158),n.emit("radon",{at:[.6,.45,-4.4],dir:[0,.45,-1],len:2.6,spread:.6,n:26,st:3,speed:.3,size:1.3}),[[-4,2.5],[4,2.5],[-4,-1],[4,-2],[0,3],[-2,-3.4],[3,-3.4],[.6,0]].forEach(([e,t])=>{let i=.6-e,s=-3.2-t,r=Math.hypot(i,s);n.emit("radon",{at:[e,J-.25,t],dir:[i,0,s],len:r*.85,spread:.12,n:Math.round(8+r*1.5),st:2,speed:.22,size:1.8})}),n.box([4.4,J+.03,.6],[.7,.05,.7],13038158,{glow:!0}),n.line([[.5,J+.02,-.5],[1.2,J+.02,.3],[.9,J+.02,1.1],[1.7,J+.02,1.9]],13038158),n.line([[-1.5,J+.02,1],[-2.3,J+.02,1.6],[-2.1,J+.02,2.6]],13038158),n.glow([.6,-1.3,-3.12],[.1,.24,.02],16734780),n.box([.6,-1.3,-3.13],[.16,.32,.02],14277846,{edge:!1}),n.label("Suction pit",[.6,J,-3.2],0),n.label("Fan",[.6,-.55,-3.2],1),n.label("Sealed pipe",[.6,-1.8,-3.2],1),n.label("Gas moves to the pit",[-2,J-.25,0],2),n.label("Released outdoors",[.6,.42,-4.35],3),n.label("Sealed sump lid",[4.4,J,.6],4),n.label("Sealed cracks",[1.2,J,.3],4),n.label("Pressure gauge",[.6,-1.3,-3.12],5),n.label("Radon fan",[.6,-.55,-3.2],0,{key:!0}),n.label("Vent to outdoors",[.6,.42,-4.35],0,{key:!0})}}]},Ho=Math.atan(.6);function ed(n,e){n.box([0,de+.2,0],[9.8,.36,7.4],6969900,{edge:14267498}),n.line([[Ie,de+.01,Ue],[Ne,de+.01,Ue],[Ne,de+.01,fe],[Ie,de+.01,fe],[Ie,de+.01,Ue]],8255936)}var id={id:"roof",name:"Roof and attic",group:"Shell",pick:"Condition",icon:"M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",summary:"The attic is not part of the heated house. It is a cold, ventilated space whose job is to keep the roof dry from underneath, and it only works if the ceiling below it is sealed.",variants:[{id:"vented",name:"Working as designed",blurb:"Heat stays in the house because of the insulation and the air barrier at the ceiling. Outdoor air washes through the attic from the eaves to the peak, carrying off any moisture that does get in.",facts:[["Insulation","About R-50 to R-60 in new homes"],["Venting","Roughly 1 unit of vent area per 300 of ceiling, split low and high"],["Asphalt shingles","15\u201325 years; less after hail"],["Hail","Class 4 impact-rated shingles resist it best"]],steps:[{t:"Insulation lies on the attic floor",d:"A deep layer of loose or batt insulation covers the ceiling of the rooms below. Its depth should be even all the way to the outside walls, which is the hardest place to reach.",at:[0,de+.4,0],dist:17,az:.62,el:.42},{t:"An air barrier underneath it",d:"Insulation slows heat but air passes straight through it. A sealed layer at the ceiling stops warm, damp house air from getting into the attic. Every light fixture, fan, pipe and hatch that goes through it is a possible leak.",at:[0,de-.3,0],dist:15,az:.5,el:.25},{t:"Cold air comes in at the eaves",d:"Vents in the soffit under the roof overhang let outdoor air in. Baffles hold the insulation back so the air has a clear channel up the underside of the roof.",at:[0,de+.2,4.2],dist:11,az:.4,el:.2},{t:"And leaves at the top",d:"The air rises along the roof deck and leaves through vents near the peak. That steady flow keeps the deck close to the outdoor temperature and dries off any moisture.",at:[0,Ft-.4,0],dist:14,az:.62,el:.4},{t:"Fans vent outside, never into the attic",d:"A bathroom fan moves litres of water vapour in a single shower. Its duct should be insulated and run all the way to a hood on the roof or wall. One that ends in the attic rains on the insulation.",at:[3,de+.7,-2.6],dist:9,az:.9,el:.3}],watch:["Insulation pushed into the eaves, blocking the soffit vents","A bath fan duct that ends in the attic or lies disconnected","Dark stains on the underside of the roof deck","Curling, cracked or bald shingles, and granules in the eavestroughs","Dents on vents and flashing after hail: the shingles took the same hits"],build(n){ed(n),[1,-1].forEach(e=>{for(let t=-4.2;t<=4.3;t+=1.4)n.pipe("fresh",[[t,_e(4.5)-.12,4.5*e],[t,_e(3.9)-.1,3.9*e],[t,Ft-.22,.12*e]],{r:.03,st:2,speed:.7,to:"stale"}),n.emit("fresh",{at:[t,_e(4.5)-.9,4.75*e],dir:[0,1,-.25*e],len:.8,spread:.08,n:4,st:2,speed:.4,size:.9}),n.box([t,_e(3.75)-.2,3.75*e],[.5,.02,.9],4876943,{rot:[Ho*e,0,0],edge:8038655});n.glow([0,_e(4.52)-.08,4.52*e],[10.4,.02,.12],8255936)}),n.box([0,Ft+.04,0],[9.6,.08,.36],3752525),n.emit("stale",{at:[0,Ft+.1,0],dir:[.15,1,0],len:1.3,spread:.12,n:26,st:3,speed:.35,size:1,area:[9.4,0,.2]}),n.box([3,de-.12,-2.6],[.34,.2,.34],4870749),n.pipe("leak",[[3,de,-2.6],[3,de+.6,-2.6],[3,_e(-2.2)-.1,-2.2],[3,_e(-2.2)+.12,-2.2]],{r:.07,st:4,speed:.8}),n.box([3,_e(-2.2)+.14,-2.2],[.3,.14,.3],5858158),n.emit("leak",{at:[3,_e(-2.2)+.22,-2.2],dir:[.2,1,0],len:1,spread:.2,n:9,st:4,speed:.4}),n.label("Insulation",[-2,de+.4,1],0),n.label("Air barrier at the ceiling",[2,de,2],1),n.label("Soffit vent",[0,_e(4.52),4.52],2),n.label("Baffle",[1.4,_e(3.75)-.2,3.75],2),n.label("Ridge vent",[-2,Ft+.1,0],3),n.label("Air path under the roof deck",[-1.4,_e(2),2],3),n.label("Bath fan duct to a roof hood",[3,_e(-2.2)+.14,-2.2],4),n.label("Ridge vent",[-2,Ft+.1,0],0,{key:!0}),n.label("Soffit vents",[0,_e(4.52),4.52],0,{key:!0}),n.label("Insulation",[-2,de+.4,1],0,{key:!0})}},{id:"ice-dam",name:"Ice dams and attic frost",blurb:"The two classic winter roof problems have the same cause: warm, damp house air getting into the attic. One shows up outside as ice at the eaves, the other inside as frost under the roof deck.",facts:[["Cause","Air leaks through the ceiling, more than thin insulation"],["Shows as","Icicles, bare roof patches, ceiling stains in spring"],["Fix order","Seal the leaks, then insulate, then check the vents"],["Backstop","Waterproof membrane under the shingles at the eaves"]],steps:[{t:"Warm air leaks into the attic",d:"House air rises through gaps around ceiling lights, the attic hatch, plumbing stacks and the tops of interior walls. It brings heat and a great deal of water vapour with it.",at:[0,de+.3,0],dist:16,az:.62,el:.4},{t:"Snow melts from underneath",d:"The leaked heat warms the roof deck above freezing even on a cold day. The bottom of the snow pack melts and water runs down the shingles under the snow.",at:[0,_e(1.5),2],dist:14,az:.4,el:.45},{t:"It refreezes at the cold eave",d:"The overhang has no warm attic beneath it. When the meltwater reaches it, it freezes. Layer by layer it builds a ridge of ice with icicles hanging from it.",at:[0,_e(4.4),4.6],dist:10,az:.35,el:.15},{t:"Water backs up under the shingles",d:"More meltwater pools behind the ice ridge. Shingles shed running water but they are not sealed against standing water, so it works its way under them and into the wall and ceiling below.",at:[-1,de,3.8],dist:9,az:.3,el:.2},{t:"Frost under the roof deck",d:"Meanwhile the water vapour in the leaked air freezes onto the cold underside of the roof. It can build up for weeks. When a warm spell arrives it melts all at once and drips through the ceiling, which gets mistaken for a roof leak.",at:[0,_e(1.5)-.4,-1.5],dist:12,az:2.4,el:.1},{t:"The fix is below the roof",d:"Chipping ice and heating cables treat the symptom. The cure is to seal the ceiling so warm air stays in the house, then bring the insulation up to depth and confirm the vents are clear.",at:[0,de,0],dist:20,az:.62,el:.35}],watch:["Large icicles along the eaves, especially over one area","Patches of bare roof while the neighbours' are still white","Brown ceiling stains near outside walls in late winter","Frost on nail tips when you look into the attic in a cold snap","Dripping from ceiling fixtures during a chinook"],build(n){ed(n),[[-2.5,1.5],[2.4,-1.8],[0,.9],[-3.2,-2.2],[3,2.4]].forEach(([e,t])=>{n.glow([e,de+.02,t],[.3,.02,.3],16757642),n.emit("leak",{at:[e,de-.5,t],dir:[0,1,0],len:2,spread:.2,n:12,st:0,speed:.35,size:1.2})}),[1,-1].forEach(e=>{n.box([0,_e(1.3)+.14,1.3*e],[10.4,.1,2.9],10465471,{rot:[Ho*e,0,0],edge:14674418}),n.box([0,_e(3.7)+.2,3.7*e],[10.4,.24,1.9],13030108,{rot:[Ho*e,0,0],edge:14674418}),n.heat([-5.3,_e(.2)+.03,.2*e],[5.3,_e(.2)+.03,.2*e],[5.3,_e(2.8)+.03,2.8*e],[-5.3,_e(2.8)+.03,2.8*e],.86,{gain:.9});for(let t=-4.5;t<=4.6;t+=1)n.pipe("melt",[[t,_e(.5)+.05,.5*e],[t,_e(4.3)+.05,4.3*e]],{r:.016,st:1,speed:.6});n.box([0,_e(4.45)+.14,4.45*e],[10.5,.26,.5],9425151,{rot:[Ho*e,0,0],glow:!0,edge:!1});for(let t=-5;t<=5;t+=.55)n.cyl([t,_e(4.7)-.22-Math.abs(t*7)%3*.05,4.72*e],0,.34+Math.abs(t*7)%3*.1,9425151,{r2:.04,glow:!0,edge:!1,seg:6});n.pipe("melt",[[-1,_e(4.2),4.2*e],[-1,_e(3.95)-.05,3.95*e],[-1,de+.4,3.96*e],[-1,z+1.6,3.96*e]],{r:.022,st:3,speed:.4}),n.glow([-1,de-.03,3.6*e],[1.3,.02,.6],9071162),n.heat([-5,_e(.6)-.06,.6*e],[5,_e(.6)-.06,.6*e],[5,_e(3.4)-.06,3.4*e],[-5,_e(3.4)-.06,3.4*e],0,{color:14674418,gain:.5}),n.emit("melt",{at:[0,_e(2)-.15,2*e],dir:[0,-1,0],len:1.2,spread:.05,n:26,st:4,speed:.3,size:.9,area:[9,0,2.6]})}),n.label("Leak at a ceiling light",[-2.5,de,1.5],0),n.label("Attic hatch",[0,de,.9],0),n.label("Warm roof deck",[2,_e(1.5),1.5],1),n.label("Meltwater under the snow",[-3.5,_e(2.5),2.5],1),n.label("Ice dam",[2,_e(4.45)+.2,4.45],2),n.label("Icicles",[-3,_e(4.7)-.4,4.72],2),n.label("Water under the shingles",[-1,_e(4),4],3),n.label("Stain at the ceiling edge",[-1,de,3.6],3),n.label("Frost on the deck",[2,_e(2)-.1,-2],4),n.label("Seal here first",[2.4,de,-1.8],5),n.label("Ice dam",[2,_e(4.45)+.2,4.45],0,{key:!0}),n.label("Air leaks in the ceiling",[-2.5,de,1.5],0,{key:!0})}}]};var dn=14267498,N_=9082016,Ns=4869973,Kt=I-.43;function Go(n,e={}){let t=e.light?.8:.4,i=e.opening;n.box([0,J-.13,fe],[10.7,.26,.6],Ns,{wire:!0,edge:8358033}),n.box([0,J-.13,Ue],[10.7,.26,.6],Ns,{wire:!0,edge:8358033}),n.box([Ie,J-.13,0],[.6,.26,8],Ns,{wire:!0,edge:8358033}),n.box([Ne,J-.13,0],[.6,.26,8],Ns,{wire:!0,edge:8358033}),[-2.6,2.6].forEach(s=>{n.box([s,J-.1,-.2],[.75,.2,.75],Ns),n.cyl([s,(J+Kt-.13)/2,-.2],.07,Kt-.13-J,N_,{seg:10})}),n.box([0,Kt,-.2],[10,.26,.16],5858158,{edge:13226198});for(let s=Ie+.2;s<Ne;s+=t)n.line([[s,I-.16,Ue],[s,I-.16,fe]],dn),n.line([[s,z-.16,Ue],[s,z-.16,fe]],dn);[[I,z-.3],[z,de]].forEach(([s,r])=>{for(let a=Ie+.2;a<Ne;a+=t)n.line([[a,s,fe],[a,r,fe]],dn),n.line([[a,s,Ue],[a,r,Ue]],dn);for(let a=Ue+.2;a<fe;a+=t)n.line([[Ie,s,a],[Ie,r,a]],dn),n.line([[Ne,s,a],[Ne,r,a]],dn)});for(let s=Ie+.2;s<Ne;s+=t)i&&s>i[0]&&s<i[1]||n.line([[s,I,-.2],[s,z-.3,-.2]],16757575);n.line([[Ie,z-.3,-.2],[Ne,z-.3,-.2]],16757575);for(let s=Ie;s<=Ne+.01;s+=e.light?1.2:.6)n.line([[s,de,Ue],[s,de,fe]],dn),n.line([[s,de,Ue],[s,Ft,0]],dn),n.line([[s,de,fe],[s,Ft,0]],dn),e.light||(n.line([[s,de,0],[s,Ft,0]],dn),n.line([[s,de,0],[s,_e(2),2]],dn),n.line([[s,de,0],[s,_e(2),-2]],dn))}var Xt=(n,e,t,i=.035)=>n.pipe("load",e,{r:i,st:t,speed:.45}),sd={id:"structure",name:"Structure",group:"Shell",pick:"View",icon:"M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M5 13h14",summary:"Everything a house weighs, plus the snow on its roof and the people in it, has to reach the ground. The frame is the route that weight takes.",care:["Look at the basement posts and beam once a year: nothing should be rusting through, leaning or sitting on a crumbling pad","Watch cracks instead of worrying about them: mark the ends with a pencil and a date, and see whether they grow","Keep soil and water away from the foundation, since most structural repairs start as drainage problems","Never cut or notch a joist, stud or truss for a pipe or duct without checking the allowed size and place"],ask:["Is this wall load-bearing, and how do you know?","Does this change need an engineer's stamp and a permit?","Where does the new load end up, and what is under that point in the basement?","Is this crack from settling, from frost, or from something still moving?"],variants:[{id:"load-path",name:"How it stands up",shell:.5,blurb:"A wood-frame house is a stack. The roof sits on the outside walls, the floors sit on the walls and on a beam down the middle, and everything ends up on the concrete footings. Follow the weight from the top.",facts:[["Frame","Wood studs and joists, spaced about 400 mm apart"],["Roof","Engineered trusses, about 600 mm apart"],["Middle support","A steel or wood beam on posts"],["Footings","Below the frost line, on undisturbed soil"]],steps:[{t:"Trusses carry the roof to the outside walls",d:"Each truss is a rigid triangle that spans the whole house. Snow and shingles push down on the sloped top, and the truss delivers that weight to its two ends. Trusses need no support in the middle, which is why cutting one is so serious.",at:[0,de+1,0],dist:20,az:.62,el:.4},{t:"The outside walls carry it down",d:"Studs act as closely spaced columns. Over every window and door a header picks up the load from the studs that are missing and passes it to the studs on either side.",at:[0,3.4,3],dist:22,az:.4,el:.25},{t:"Floor joists span from wall to beam",d:"Joists run front to back. They rest on the outside walls at one end and on a line of support down the middle of the house at the other, so they only have to span half the depth of the house.",at:[0,I,0],dist:20,az:.62,el:.6},{t:"The beam and posts hold up the middle",d:"In the basement, a beam runs the length of the house under the joists. Steel posts carry it, usually two or three of them, and its ends sit in pockets in the foundation wall. On the main floor a bearing wall stands directly above it and carries the floor above.",at:[0,-.8,-.2],dist:14,az:.5,el:.25},{t:"Footings spread it into the ground",d:"A wall concentrates load on a narrow line, more than soil can take. A footing is a wider strip of concrete that spreads it out. Posts get their own square pads. Footings sit below the depth frost reaches, so freezing ground cannot lift them.",at:[0,J,2],dist:17,az:.5,el:.15},{t:"Which walls are holding something up",d:"Outside walls always are. Inside, look for a wall that runs across the joists, sits over the basement beam, or has another wall directly above it. A wall that runs the same direction as the joists is usually just dividing rooms. If you are not sure, treat it as bearing until someone qualified says otherwise.",at:[0,I+1.3,-.2],dist:13,az:.3,el:.3,st:3}],watch:["Doors that start to stick, or new diagonal cracks at the corners of openings","A basement post that is rusted at the base or has been moved or removed","Sagging or bouncy floors, especially after a renovation above","Horizontal cracks or bowing in a foundation wall","Trusses or joists cut for ducts, pot lights or an attic hatch"],build(n){Go(n),[-3.2,.4,3.4].forEach(e=>{[1,-1].forEach(t=>{Xt(n,[[e,Ft,0],[e,de,4*t]],0),Xt(n,[[e,de,4*t],[e,J,4*t]],1)})}),[-4,-1.2,1.6,4].forEach(e=>{[I,z].forEach(t=>{Xt(n,[[e,t-.16,1.9],[e,t-.16,4]],2,.028),Xt(n,[[e,t-.16,1.9],[e,t-.16,-.2]],2,.028),Xt(n,[[e,t-.16,-2.1],[e,t-.16,-4]],2,.028),Xt(n,[[e,t-.16,-2.1],[e,t-.16,-.2]],2,.028)}),Xt(n,[[e,z-.3,-.2],[e,Kt+.13,-.2]],3,.03)}),[[0,-2.6],[0,2.6],[-3.8,-2.6],[3.8,2.6]].forEach(([e,t])=>Xt(n,[[e,Kt,-.2],[t,Kt,-.2]],3,.045)),[-3.8,3.8].forEach(e=>Xt(n,[[e,Kt,-.2],[e<0?Ie:Ne,Kt,-.2],[e<0?Ie:Ne,J,-.2]],3,.04)),[-2.6,2.6].forEach(e=>{Xt(n,[[e,Kt,-.2],[e,J,-.2]],3,.05),n.emit("load",{at:[e,J-.2,-.2],dir:[0,-1,0],len:.9,spread:.35,n:12,st:4,speed:.3})}),[fe,Ue].forEach(e=>n.emit("load",{at:[0,J-.26,e],dir:[0,-1,0],len:.9,spread:.2,n:40,st:4,speed:.3,area:[10,0,.5]})),[Ie,Ne].forEach(e=>n.emit("load",{at:[e,J-.26,0],dir:[0,-1,0],len:.9,spread:.2,n:30,st:4,speed:.3,area:[.5,0,7.5]})),n.label("Roof truss",[.4,_e(2),2],0),n.label("Snow and roof load",[-3.2,Ft,0],0),n.label("Wall studs",[3.4,z+1.4,fe],1),n.label("Header over the window",[-3,I+2.3,fe],1),n.label("Floor joists",[1.6,I-.16,2],2),n.label("Joists rest on the middle support",[1.6,z-.16,-.2],2),n.label("Main beam",[1,Kt,-.2],3),n.label("Steel post",[2.6,-1.2,-.2],3),n.label("Bearing wall",[-4,I+1.4,-.2],3),n.label("Strip footing",[2,J-.13,fe],4),n.label("Post pad",[-2.6,J-.1,-.2],4),n.label("Roof trusses",[.4,_e(2),2],0,{key:!0}),n.label("Bearing wall",[-4,I+1.4,-.2],0,{key:!0}),n.label("Beam and posts",[1,Kt,-.2],0,{key:!0}),n.label("Footings",[2,J-.13,fe],0,{key:!0})}},{id:"open-wall",name:"Opening up a wall",shell:.5,blurb:"Taking out a bearing wall is routine work when it is planned. The wall's job is handed to a beam, the beam hands it to two posts, and those two points have to be supported all the way down to the footings.",facts:[["Needs","An engineer's design and a building permit"],["New beam","Engineered wood or steel, sized for the span and the load"],["Hidden in the wall","Often ducts, pipes and wiring that must be rerouted"],["Order","Support, cut, beam, posts, then finishes"]],steps:[{t:"Find out what the wall is carrying",d:"This wall holds up the upper floor, and through it the bedroom walls and part of the ceiling above. An engineer adds up that load and works out the beam and posts that can replace the wall.",at:[-2.8,I+1.6,-.2],dist:12,az:.3,el:.3},{t:"Hold the floor up while you work",d:"Before a single stud comes out, temporary walls go up on both sides of the wall to carry the joists. They stay until the new beam is in and loaded.",at:[-2.8,I+1.3,-.2],dist:11,az:.9,el:.25},{t:"A beam takes over from the studs",d:"The new beam goes in tight under the joists, either below the ceiling or recessed into the floor above so the ceiling stays flat. It now collects everything the studs used to carry along its whole length.",at:[-2.8,z-.5,-.2],dist:9,az:.4,el:.2},{t:"All of it lands on two points",d:"The studs spread the load along the whole wall. The beam delivers the same load to just its two ends. Each end needs a built-up post, and solid blocking through the floor so the load is not resting on subfloor.",at:[-2.8,I+.8,-.2],dist:10,az:.4,el:.25},{t:"Follow it all the way down",d:"Under each post, something has to be there in the basement. One end here lands near the foundation wall. The other lands in the middle of the main beam's span, so it gets a new steel post and a new concrete pad beneath it.",at:[-2.2,-1,-.2],dist:11,az:.5,el:.2},{t:"Check what else is in the wall",d:"Central walls are where the ducts, drain stacks and wiring run between floors. Finding a duct riser or a plumbing stack inside the wall is common, and moving it is often the larger part of the job. Open a small inspection hole first.",at:[0,I+1.4,-.2],dist:12,az:.3,el:.3,st:4}],watch:["A contractor who says no permit or engineer is needed for a bearing wall","Posts that end on the subfloor with nothing solid beneath them","No new support in the basement under a new point load","Cracks in the ceiling above the opening in the first year (the beam is deflecting more than planned)"],build(n){let i=z-.46;Go(n,{opening:[-4.2,-1.4]}),[-3.8,-3,-2.2,-1.6].forEach(s=>{Xt(n,[[s,z-.16,1.9],[s,z-.16,-.2]],0,.028),Xt(n,[[s,z-.16,-2.1],[s,z-.16,-.2]],0,.028)}),[.5,-.9].forEach(s=>{for(let r=-4.2;r<=-1.4+.01;r+=.56)n.line([[r,I,s],[r,z-.3,s]],16769162);n.line([[-4.2,z-.3,s],[-1.4,z-.3,s]],16769162),n.line([[-4.2,I,s],[-1.4,I,s]],16769162),[-3.6,-2.2].forEach(r=>Xt(n,[[r,z-.3,s],[r,I,s]],1,.028))}),n.box([(-4.2+-1.4)/2,i,-.2],[-1.4- -4.2+.3,.3,.13],10123336,{edge:16757575}),Xt(n,[[(-4.2+-1.4)/2,i,-.2],[-4.2,i,-.2]],2,.045),Xt(n,[[(-4.2+-1.4)/2,i,-.2],[-1.4,i,-.2]],2,.045),[-4.2,-1.4].forEach(s=>{n.box([s,(I+i-.15)/2,-.2],[.13,i-.15-I,.13],10123336,{edge:16757575}),n.box([s,I-.16,-.2],[.16,.3,.16],10123336,{edge:16757575}),Xt(n,[[s,i,-.2],[s,Kt+.13,-.2]],3,.05)}),Xt(n,[[-4.2,Kt,-.2],[Ie,Kt,-.2],[Ie,J,-.2]],4,.045),n.box([-1.4,J-.1,-.2],[.75,.2,.75],Ns,{edge:13038158}),n.cyl([-1.4,(J+Kt-.13)/2,-.2],.07,Kt-.13-J,13038158,{seg:10}),Xt(n,[[-1.4,Kt,-.2],[-1.4,J,-.2]],4,.05),n.emit("load",{at:[-1.4,J-.2,-.2],dir:[0,-1,0],len:.9,spread:.35,n:12,st:4,speed:.3}),n.duct("supply",[[.5,.22,-.2],[.5,z-.36,-.2]],{w:.34,h:.16,st:4,speed:.6,legend:!1}),n.label("Joists resting on the wall",[-3,z-.16,-.2],0),n.label("Temporary wall",[-2.8,I+1.4,.5],1),n.label("New beam",[-2.8,i,-.2],2),n.label("Post",[-4.2,I+1.2,-.2],3),n.label("Blocking through the floor",[-1.4,I-.16,-.2],3),n.label("New post and pad",[-1.4,-1.2,-.2],4),n.label("This end lands near the foundation wall",[Ie,-.6,-.2],4),n.label("Duct riser in the same wall",[.5,I+1.4,-.2],4),n.label("New beam",[-2.8,i,-.2],0,{key:!0}),n.label("New post and pad",[-1.4,-1.2,-.2],0,{key:!0})}},{id:"wall-layers",name:"Inside a wall",shell:.5,blurb:"An outside wall is six layers, each with one job: shed rain, stop wind, hold the frame square, slow heat, stop indoor moisture, and give you something to paint. Here one section of the front wall is pulled apart.",facts:[["Order, outside in","Siding, weather barrier, sheathing, studs and insulation, vapour barrier, drywall"],["Insulation","About R-20 to R-24 in a new 2\xD76 wall"],["Weak points","Studs, and every window, outlet and pipe that passes through"],["Rule of thumb","Water out, air stopped, vapour slowed on the warm side"]],steps:[{t:"Siding sheds the rain",d:"Siding, stucco or brick takes the weather and throws most of the water off. It is not waterproof and is not meant to be. Some water always gets behind it, which is why a gap and a drainage layer sit behind the siding.",at:[-.5,I+1.3,4.6],dist:8,az:1.05,el:.2},{t:"The weather barrier stops wind and water",d:"House wrap or building paper covers the whole wall behind the siding. It stops liquid water and wind, but lets water vapour escape outward so the wall can dry. Its seams and the flashing around windows matter more than the sheet itself.",at:[-.5,I+1.3,4.5],dist:8,az:1.05,el:.2},{t:"Sheathing holds the frame square",d:"Panels of plywood or strand board are nailed across the studs. They stop the wall from folding sideways in the wind, and give the siding something to fasten to.",at:[-.5,I+1.3,4.3],dist:8,az:1.05,el:.2},{t:"Studs carry the load, insulation fills between",d:"The studs hold the house up. The spaces between them are packed with insulation. Wood insulates far less than the batts beside it, so each stud is a small cold stripe through the wall. That is what shows as lines on a thermal camera.",at:[-.5,I+1.3,4],dist:8,az:1.05,el:.2},{t:"The vapour barrier keeps indoor moisture out of the wall",d:"Warm indoor air holds a lot of water vapour. If it reaches the cold sheathing it condenses there and the wall rots from inside. In a cold climate a plastic sheet on the warm side, sealed at every outlet and seam, stops it.",at:[-.5,I+1.3,3.7],dist:8,az:1.05,el:.2},{t:"Drywall finishes it",d:"Gypsum board gives the room its surface, and slows a fire for long enough to matter. Every hole cut in it for an outlet, a pot light or a pipe is also a hole in the air and vapour layer behind it.",at:[-.5,I+1.3,3.4],dist:8,az:1.05,el:.2}],watch:["Stains or soft drywall under a window (water getting past the flashing)","Frost or dampness inside a closet on an outside wall","Cold drafts from outlets on outside walls","Siding or stucco carried right down to the soil, with no gap to dry"],build(n){let r=z-.3-I,a=I+r/2;for(let o=0;o<8;o++)n.box([-.5,I+.16+o*(r/8),5],[2.2,r/8-.02,.04],5923952,{rot:[.12,0,0],edge:10134961});n.box([-.5,a,4.72],[2.2,r,.015],14673128,{edge:16777215}),n.box([-.5,a,4.44],[2.2,r,.04],9071162,{edge:14267498});for(let o=-1.6;o<=.6+.01;o+=.44)n.box([o,a,4],[.05,r,.16],10123336,{edge:dn});for(let o=-1.6+.22;o<.6;o+=.44)n.box([o,a,4],[.36,r-.04,.13],10113128,{edge:14256806});n.box([-.5,I+.02,4],[2.2+.05,.05,.16],10123336,{edge:dn}),n.box([-.5,z-.32,4],[2.2+.05,.05,.16],10123336,{edge:dn}),n.box([-.5,a,3.66],[2.2,r,.012],5218256,{edge:10475775}),n.box([-.5,a,3.38],[2.2,r,.035],13225416,{edge:16777215}),n.emit("storm",{at:[-.5,z+.6,6.2],dir:[0,-1,-.42],len:3.2,spread:.05,n:40,st:0,speed:.7,size:.8,area:[2.2,.2,.6]}),n.emit("fresh",{at:[-.5,a,6.4],dir:[0,0,-1],len:1.55,spread:.05,n:22,st:1,speed:.5,area:[2.2,r*.8,0]}),n.emit("leak",{at:[-.5,a+.3,4.73],dir:[0,.2,1],len:.9,spread:.05,n:10,st:1,speed:.2,size:.8,area:[2.2,r*.6,0],legend:!1});for(let o=-1.6;o<=.6+.01;o+=.44)n.emit("heat",{at:[o,a,3.9],dir:[0,0,1],len:.5,spread:.02,n:7,st:3,speed:.3,size:.9,area:[0,r*.8,0]});n.emit("leak",{at:[-.5,a,2.6],dir:[0,0,1],len:1,spread:.05,n:30,st:4,speed:.3,area:[2.2,r*.8,0]}),n.glow([-.3,I+.4,3.36],[.12,.18,.02],16763210),n.label("Siding",[.6,I+2,5],0),n.label("Rain",[-.5,z+.3,5.9],0),n.label("Weather barrier (house wrap)",[.6,I+1.7,4.72],1),n.label("Wind",[-.5,a,5.9],1),n.label("Sheathing",[.6,I+1.4,4.44],2),n.label("Stud",[-1.6,I+1.1,4],3),n.label("Insulation",[-1.6+.22,I+1.8,4],3),n.label("Heat follows the studs",[-1.6+.88,I+.7,4.2],3),n.label("Vapour barrier",[.6,I+.8,3.66],4),n.label("Indoor moisture",[-.5,a,3],4),n.label("Drywall",[.6,I+.5,3.38],5),n.label("Outlet: a hole in the barrier",[-.3,I+.4,3.36],5),n.label("Outside",[-.5,z-.1,5.3],0,{key:!0}),n.label("Inside",[-.5,z-.1,3.1],0,{key:!0}),n.label("Six layers of one wall",[.6,a,4.2],0,{key:!0})}}]},In=[[-3.6,de-.05,2.1],[2.8,de-.05,2.2],[-3.6,de-.05,-2.3],[.1,de-.05,.9],[.1,z-.05,.9],[.1,I-.35,.9]],Ah=[[.9,de-.05,.4],[.9,z-.05,.4],[-2.2,I-.35,-1.2]],rd={id:"fire-safety",name:"Fire and CO safety",group:"Shell",icon:"M12 3c1.5 3 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.3 2-4.5.4 1.7 1 2.5 2 2.5 0-2.5.3-4.8 1-7.5zM4 21h16",summary:"In a house fire, smoke does the harm, and it moves faster than most people expect. The house's defences are early warning, a way out, and doors that are shut.",care:["Press the test button on every alarm once a month","Replace smoke alarms at 10 years and carbon monoxide alarms at the date printed on them, usually 7 to 10 years","Change batteries once a year unless the alarm has a sealed 10-year battery","Vacuum dust from alarm vents once a year","Walk the escape plan with everyone who lives in the house, including the second way out"],ask:["Are these alarms interconnected, so that all of them sound together?","Is there a smoke alarm in every bedroom, not just in the hall?","Is this basement bedroom window big enough and low enough to climb out of?","Where should carbon monoxide alarms go for the appliances this house has?"],variants:[{id:"alarms",name:"Warning and a way out",blurb:"Alarms buy the minutes it takes to get out, and they only work if there are enough of them, they are linked, and they are not expired. Every bedroom then needs two ways out: the door, and a window you can actually fit through.",facts:[["Smoke alarms","Every level, every bedroom, and the hall outside bedrooms"],["Carbon monoxide alarms","Near bedrooms, on any level with a fuel-burning appliance"],["Replace","Smoke alarms at 10 years; CO alarms at 7\u201310"],["Test","Monthly"]],steps:[{t:"Smoke rises, then spreads along the ceiling",d:"A kitchen fire fills the ceiling of that room with hot smoke within a minute or two. The smoke then spills through doorways and up the stairs, which act as a chimney. The top floor, where people sleep, fills first.",at:[1.5,z-.3,-.8],dist:16,az:.9,el:.3},{t:"An alarm on every level and in every bedroom",d:"Smoke alarms go on the ceiling, where the smoke arrives first: one on each storey including the basement, one in each bedroom, and one in the hall outside the bedrooms. A closed bedroom door blocks the sound of a hall alarm as well as the smoke.",at:[0,z+1.5,.5],dist:20,az:.62,el:.4},{t:"Linked, so one sounds them all",d:"Interconnected alarms are wired or paired by radio. When the basement alarm detects smoke, the one beside your bed sounds too. In a fire that starts two floors away, that link is most of your warning time.",at:[.1,2.8,.9],dist:17,az:.9,el:.3},{t:"Carbon monoxide alarms near where people sleep",d:"Carbon monoxide comes from a furnace, water heater, fireplace or attached garage that is not venting properly. It has no smell and it makes people drowsy, so the alarm belongs near the bedrooms and on each level that has a fuel-burning appliance.",at:[.6,z+1.4,.2],dist:15,az:.4,el:.35},{t:"Two ways out of every bedroom",d:"The first way out is the door and the stairs. If the hall is full of smoke, the second is the window, so it has to open fully, without tools, and be large enough for an adult. A basement bedroom needs the same, with a window well you can climb out of.",at:[-2,z+.8,2.6],dist:14,az:.3,el:.35},{t:"Close the door, and agree where to meet",d:"A closed bedroom door holds back smoke and heat for many minutes. Sleep with doors shut. Keep an extinguisher near the kitchen exit, pick one spot outside where everyone gathers, and never go back in.",at:[0,2.6,2],dist:23,az:.5,el:.34,st:4}],watch:["An alarm with a manufacture date more than 10 years old","Alarms taken down or unplugged because they chirped or went off while cooking","Bedroom windows that are painted shut, barred, or blocked by furniture","A basement bedroom with only a small, high window","No carbon monoxide alarm in a house with gas appliances"],build(n){n.glow([3.2,I+1.05,-3.6],[.3,.16,.3],16738858),n.emit("smoke",{at:[3.2,I+1.1,-3.6],dir:[0,1,0],len:1.7,spread:.3,n:18,st:0,speed:.4,size:1.6}),n.emit("smoke",{at:[3,z-.22,-3.2],dir:[-1,0,1.25],len:4.6,spread:.5,n:60,st:0,speed:.16,size:2,area:[2.5,.1,1.2]}),n.emit("smoke",{at:[0,I+1.6,1.8],dir:[0,1,.5],len:3.4,spread:.3,n:34,st:0,speed:.2,size:1.8,area:[.8,0,1.6]}),n.emit("smoke",{at:[0,de-.25,1.2],dir:[0,0,-1],len:.2,spread:2.6,n:60,st:0,speed:.1,size:1.9,area:[7,.15,5]}),In.forEach(t=>{n.cyl(t,.16,.06,15922416,{glow:!0,edge:!1,seg:14}),n.cyl([t[0],t[1]-.04,t[2]],.04,.02,16730682,{glow:!0,edge:!1,seg:8})}),n.wire("ctrl",[In[5],[-.62,I-.35,.9],[-.62,z-.05,.9],In[4]],{st:2,speed:2.2}),n.wire("ctrl",[In[4],[-.62,z-.05,.9],[-.62,de-.05,.9],In[3]],{st:2,speed:2.2}),[0,1,2].forEach(t=>n.wire("ctrl",[In[3],[In[t][0],de-.05,.9],In[t]],{st:2,speed:2.2})),Ah.forEach(t=>n.box(t,[.22,.05,.16],8255936,{glow:!0,edge:!1})),n.emit("flue",{at:[-3.5,-.6,-1.9],dir:[1,.5,.6],len:1.6,spread:.3,n:12,st:3,speed:.2,size:1.3,legend:!1});let e={r:.04,st:4,speed:.9};n.pipe("exit",[[-3.6,z+.25,2.1],[-.9,z+.25,3.7],[-.05,z+.25,3.5],[-.05,I+.25,.4],[1.6,I+.25,.4],[1.6,I+.25,4.6]],e),n.pipe("exit",[[2.8,z+.25,2.2],[1.2,z+.25,3.7],[.3,z+.25,3.5]],e),[[-3,z+1.5,fe,.8,.65],[3,z+1.5,fe,.8,.65],[-3,z+1.5,Ue,.8,.65]].forEach(([t,i,s,r,a])=>{let o=Math.sign(s);n.line([[t-r,i-a,s],[t+r,i-a,s],[t+r,i+a,s],[t-r,i+a,s],[t-r,i-a,s]],6283386),n.pipe("exit",[[t,z+.5,s-o*1.6],[t,i,s-o*.2],[t,i,s+o*.7]],{r:.03,st:4,speed:.9})}),n.box([.35,I+1.1,-.05],[.12,.4,.12],14236202,{edge:16747130}),[[-.62,z+1,2.6],[-2.4,z+1,-.2]].forEach((t,i)=>n.box(t,i?[.8,2,.04]:[.04,2,.8],4870749,{edge:13038158})),n.glow([1.6,.05,6.2],[.5,.02,.5],6283386),n.label("Pan fire",[3.2,I+1.1,-3.6],0),n.label("Smoke along the ceiling",[1.4,z-.2,-1.4],0),n.label("The stairs act as a chimney",[0,z+.4,2.4],0),n.label("Bedroom alarm",In[0],1),n.label("Hall alarm",In[3],1),n.label("Basement alarm",In[5],1),n.label("Interconnect",[-.62,z+1.4,.9],2),n.label("CO alarm near the bedrooms",Ah[0],3),n.label("CO alarm near the furnace",Ah[2],3),n.label("Way out 1: stairs and front door",[-.05,I+1.6,1.6],4),n.label("Way out 2: the window",[-3,z+1.5,fe],4),n.label("Closed door",[-.62,z+1.6,2.6],4),n.label("Extinguisher",[.35,I+1.3,-.05],4),n.label("Meeting place",[1.6,.05,6.2],4),n.label("Smoke alarms",In[3],0,{key:!0}),n.label("Escape window",[-3,z+1.5,fe],0,{key:!0}),n.label("Front door",[1.6,I+1.2,fe],0,{key:!0})}}]};Bo.variants.push({id:"well",name:"Private well",blurb:"On an acreage there is no city main. A pump at the bottom of a drilled well pushes groundwater up to a pressure tank in the house, and the tank, not a water tower, is what keeps the taps running at steady pressure.",facts:[["Source","Groundwater, from a drilled well on the property"],["Pressure","Set by a switch, usually 275\u2013415 kPa (40\u201360 psi)"],["Needs","Electricity: no power means no water"],["Testing","Bacteria every year; a full chemical test every few years"]],steps:[{t:"Water comes from an aquifer",d:"Rain and snowmelt soak down until they fill the gaps in a layer of sand, gravel or fractured rock. A drilled well is a steel-lined hole into that layer. Real wells are often 30 to 100 metres deep; this one is shortened.",at:[-7.2,-5,-5.5],dist:18,az:-2.3,el:.15},{t:"A pump at the bottom pushes it up",d:"A submersible pump hangs near the bottom of the well, under water. Pushing water up is far more effective than sucking it from the top, which only works for a few metres.",at:[-7.2,-8,-5.5],dist:9,az:-2.3,el:.1},{t:"It leaves the well below the frost line",d:"A fitting called a pitless adapter takes the pipe out through the side of the casing underground. From there a buried line runs to the house, deep enough that it cannot freeze.",at:[-6,-2.4,-4.6],dist:10,az:-2.4,el:.2},{t:"The pressure tank stores it under pressure",d:"Inside the tank a rubber bladder separates the water from a cushion of compressed air. The pump fills the tank until a switch shuts it off at the high setting. As taps run, the air pushes water out, and the pump only starts again at the low setting. Without the tank the pump would start every time a tap opened.",at:[-.6,-1.5,-3.2],dist:6.5,az:.4},{t:"Treatment, then on to the house",d:"Well water is used as it comes, so most systems add a sediment filter, and often a softener for hardness or an ultraviolet lamp for bacteria. After that the piping is the same as in any other house.",at:[.6,-1.3,-3.2],dist:7,az:.4},{t:"You are the water utility",d:"Nobody tests a private well but its owner. Test for bacteria every year and after any flooding. Keep the well cap sealed and the ground sloping away from it, and keep fuel, fertiliser and the septic field well away.",at:[-7.2,.4,-5.5],dist:9,az:-2.3,el:.3,st:0}],watch:["A pump that switches on and off every few seconds (the tank's air cushion has failed)","Sputtering taps or sand in the water","A change in taste, smell or colour, or anyone in the house with an upset stomach","A well cap that is cracked, loose or below ground level","No water in a power cut: plan for it"],build(n){n.heat([-11,-8.2,-9.5],[0,-8.2,-9.5],[0,-8.2,-1.5],[-11,-8.2,-1.5],0,{color:2846623,gain:.7}),n.heat([-11,-9.6,-9.5],[0,-9.6,-9.5],[0,-9.6,-1.5],[-11,-9.6,-1.5],0,{color:2846623,gain:.5}),n.emit("cold",{at:[-7.2,-8.9,-5.5],dir:[1,0,0],len:.01,spread:2.6,n:90,st:0,speed:.1,size:1.2,area:[8,1.2,6]}),n.cyl([-7.2,(.5+-9.4)/2,-5.5],.16,.5- -9.4,3818060,{wire:!0,edge:9411238,seg:12}),n.cyl([-7.2,.52,-5.5],.2,.08,Dt.steel,{seg:12}),n.cyl([-7.2,-8.6,-5.5],.1,.9,4165466,{seg:10}),n.pipe("cold",[[-7.2,-8.2,-5.5],[-7.2,-2.5,-5.5]],{r:.04,st:1,speed:.7}),n.wire("wire",[[-7.2+.1,.4,-5.5],[-7.2+.1,-8.2,-5.5]],{st:1}),n.glow([-7.2+.18,-2.5,-5.5],[.16,.16,.16],14263361),n.pipe("cold",[[-7.2,-2.5,-5.5],[-.6,-2.5,-5.5],[-.6,-2.5,-4],[-.6,-2,-3.6]],{r:.04,st:2,speed:.7}),n.cyl([-.6,-1.5,-3.2],.32,1.3,3108776,{seg:18}),n.glow([-.6,-1,-2.87],[.3,.02,.02],10475775),n.pipe("cold",[[-.6,-2,-3.6],[-.6,-2.1,-3.2],[.1,-2.1,-3.2]],{r:.035,st:3,speed:.6}),n.box([-.2,-1.9,-3.2],[.14,.16,.14],3752525),n.wire("ctrl",[[-.2,-1.82,-3.2],[-.2,.42,-3.2],[-7.2+.1,.42,-3.6],[-7.2+.1,.4,-5.5]],{st:3}),n.cyl([.35,-1.75,-3.2],.09,.5,5211816,{seg:10}),n.box([.95,-1.5,-3.3],[.4,1.2,.4],3752525),n.cyl([1.5,-1.7,-3.2],.06,.7,8018575,{axis:"x",glow:!0,edge:!1,seg:8}),n.pipe("cold",[[.1,-2.1,-3.2],[1.9,-2.1,-3.2],[1.9,-2.1,-3],[1.9,.32,-3]],{r:.035,st:4,speed:.6}),yn(n),Sn(n,{cold:4,hot:4,street:!1,hose:!1,entry:!1}),n.pipe("cold",[[1.9,.32,-3],[-.8,.32,-3]],{r:.032,st:4,speed:.6}),n.label("Aquifer",[-4,-8.9,-5.5],0),n.label("Well casing",[-7.2,-4.5,-5.5],0),n.label("Well cap, above ground",[-7.2,.56,-5.5],0),n.label("Submersible pump",[-7.2,-8.6,-5.5],1),n.label("Pitless adapter",[-7.2+.18,-2.5,-5.5],2),n.label("Buried line, below frost",[-3.5,-2.5,-5.5],2),n.label("Pressure tank",[-.6,-.85,-3.2],3),n.label("Pressure switch",[-.2,-1.9,-3.2],3),n.label("Sediment filter",[.35,-1.5,-3.2],4),n.label("Softener",[.95,-.9,-3.3],4),n.label("UV lamp",[1.5,-1.7,-3.2],4),n.label("Well",[-7.2,.56,-5.5],0,{key:!0}),n.label("Pressure tank",[-.6,-.85,-3.2],0,{key:!0}),n.label("Aquifer",[-4,-8.9,-5.5],0,{key:!0})}});zo.variants.push({id:"septic",name:"Septic system",blurb:"Where there is no city sewer, the house treats its own waste. A buried tank separates solids from liquid, and a field of perforated pipes lets the liquid soak into the soil, which does the final cleaning.",facts:[["Parts","A tank, a distribution box and a drain field"],["Pump-out","Every 3 to 5 years"],["Treats by","Settling in the tank, then bacteria in the soil"],["Field life","20 to 30 years or more, if it is looked after"]],steps:[{t:"Everything drains to one tank",d:"Inside the house the plumbing is the same: traps, branches, a stack and vents. The difference is where the main drain ends, which is a buried concrete or plastic tank in the yard. A basement bathroom often needs a small pump to lift its waste up to the level of the tank.",at:[2.3,.5,-4.5],dist:15,az:2.6,el:.25},{t:"Solids sink, grease floats",d:"Waste slows down in the tank. Heavy solids settle to the bottom as sludge, fats float to the top as scum, and bacteria that live without air digest part of both. A baffle keeps the two layers from leaving with the liquid.",at:[2.3,-1.4,-5.9],dist:7,az:2.4,el:.2},{t:"Clear liquid moves on",d:"The middle layer, fairly clear liquid, flows through a second compartment and out to a distribution box, which splits it evenly between the lines of the drain field.",at:[2.3,-1.2,-7.2],dist:8,az:2.4,el:.3},{t:"The soil finishes the job",d:"Each field line is a perforated pipe in a gravel trench. The liquid trickles out and soaks down through the soil, where bacteria and the soil itself remove what is left before the water rejoins the groundwater.",at:[1,-1.2,-8.3],dist:13,az:2.7,el:.35},{t:"Pump the tank before it is full",d:"Sludge that bacteria cannot digest builds up. If it reaches the outlet it washes into the field and clogs the soil, and a clogged field has to be dug up and replaced. Pumping every three to five years costs a small fraction of that.",at:[2.3,-.6,-5.9],dist:7,az:2.4,el:.4,st:1},{t:"Protect the field",d:"Keep vehicles, sheds and deep-rooted trees off the field. Spread laundry over the week instead of doing it in one day, and keep wipes, grease, paint and harsh chemicals out of the drains. They kill the bacteria or block the soil.",at:[1,-.4,-8.3],dist:13,az:2.7,el:.5,st:3}],watch:["Wet, spongy or unusually green ground over the field","Sewage smell outdoors, or slow drains throughout the house","No record of the last pump-out","Vehicles parked or driven over the tank or field","A water softener or sump pump discharging into the septic tank"],build(n){let e={r:.035,st:0,speed:.5},t=z-.2;[[4.2,z-.12,-3.5],[2.88,z+.1,-3.6],[1.6,z+.5,-3.8],[1.3,I+.55,-3.8]].forEach(i=>n.glow(i,[.13,.1,.1],ot.cold.c)),n.pipe("drain",[[4.2,z-.05,-3.5],[4.2,t,-3.5],[4.2,t,-3.8],[2.3,t-.06,-3.8]],e),n.pipe("drain",[[2.88,z,-3.6],[2.88,t-.02,-3.6],[2.88,t-.03,-3.8]],{...e,r:.05}),n.pipe("drain",[[1.6,z+.5,-3.8],[1.6,t,-3.8],[2.3,t-.04,-3.8]],e),n.pipe("drain",[[1.3,I+.55,-3.8],[1.3,I+.28,-3.8],[2.3,I+.2,-3.8]],e),n.pipe("drain",[[2.3,t,-3.8],[2.3,-.8,-3.8],[2.3,-.95,-5.2]],{r:.055,st:0,speed:.6}),n.pipe("vent",[[2.3,_e(-3.8)+.5,-3.8],[2.3,t,-3.8]],{r:.045,st:0,speed:.4}),n.box([2.3,-1.5,-5.9],[1.5,1.3,1.5],3752525,{wire:!0,edge:12172986}),n.line([[1.55,-.85,-6.25],[3.05,-.85,-6.25],[3.05,-2.15,-6.25],[1.55,-2.15,-6.25],[1.55,-.85,-6.25]],12172986),n.heat([1.6,-1.95,-5.2],[3,-1.95,-5.2],[3,-1.95,-6.2],[1.6,-1.95,-6.2],0,{color:6969914,gain:1.2}),n.heat([1.6,-1.08,-5.2],[3,-1.08,-5.2],[3,-1.08,-6.2],[1.6,-1.08,-6.2],0,{color:12165738,gain:.9}),n.emit("drain",{at:[2.3,-1.2,-5.7],dir:[0,-1,0],len:.7,spread:.3,n:16,st:1,speed:.12,size:1,area:[1.1,0,.8]}),[-5.55,-6.35].forEach(i=>{n.cyl([2.3,-.4,i],.22,.9,3752525,{wire:!0,edge:12172986,seg:10}),n.cyl([2.3,.07,i],.26,.05,4165466,{seg:10})}),n.pipe("drain",[[2.3,-1.25,-6.6],[2.3,-1.3,-7.2]],{r:.045,st:2,speed:.4}),n.box([2.3,-1.3,-7.35],[.6,.4,.4],4870749),[-7.75,-8.4,-9.05].forEach(i=>{n.pipe("drain",[[2.3,-1.3,-7.35],[2.3,-1.32,i],[-5.5,-1.36,i]],{r:.035,st:3,speed:.3}),n.pipe("drain",[[2.3,-1.32,i],[9.5,-1.36,i]],{r:.035,st:3,speed:.3}),n.emit("drain",{at:[2,-1.4,i],dir:[0,-1,0],len:1.3,spread:.1,n:40,st:3,speed:.18,size:.9,area:[14.5,0,.3]})}),n.label("Main drain leaves the house",[2.3,-.9,-4.6],0),n.label("Vent through the roof",[2.3,_e(-3.8)+.5,-3.8],0),n.label("Scum floats",[3,-1.08,-5.7],1),n.label("Sludge settles",[3,-1.95,-5.7],1),n.label("Baffle wall",[3.05,-1.5,-6.25],1),n.label("Distribution box",[2.3,-1.1,-7.35],2),n.label("Field line in a gravel trench",[-2,-1.36,-8.4],3),n.label("Soaking into the soil",[6,-2.2,-8.4],3),n.label("Access lids for pumping",[2.3,.1,-5.55],1),n.label("Septic tank",[2.3,.1,-5.9],0,{key:!0}),n.label("Drain field",[-2,-1.36,-8.4],0,{key:!0})}});Vo.variants.push({id:"generator",name:"Backup generator",blurb:"A standby generator sits outside like an air conditioner and runs on the house's natural gas. When the grid fails, a transfer switch disconnects the house from the street and connects it to the generator instead, without anyone touching anything.",facts:[["Fuel","Natural gas or propane"],["Starts","By itself, within about 10 to 30 seconds"],["Runs","As long as the fuel supply lasts"],["Key part","The transfer switch, which keeps generator power off the grid"],["Upkeep","A weekly self-test run, an oil change each year"]],steps:[{t:"The grid goes down",d:"The service cable from the street goes dead. Everything in the house stops, including the furnace fan and the sump pump.",at:[7,.2,5],dist:14,az:1,el:.25},{t:"The transfer switch notices and starts the engine",d:"A controller watches the incoming voltage. After a few seconds without it, it signals the generator to start and waits for the engine to come up to speed.",at:[5.4,.2,1.6],dist:9,az:1.4,el:.25},{t:"The house is disconnected from the street first",d:"The switch can connect the panel to the grid or to the generator, never both. That matters for two reasons: generator power must not flow out onto lines that crews think are dead, and grid power must not hit the generator when it returns.",at:[4.9,-.2,3],dist:5.5,az:1.2},{t:"The generator carries the essentials",d:"Burning gas from the house line, the engine turns an alternator that makes ordinary 240 volt power. Most home units are sized for the important circuits rather than everything at once, and the switch sheds the heaviest loads if they would overload it.",at:[1,1.5,.5],dist:22,az:1,el:.34},{t:"When the grid returns",d:"The switch waits to be sure the grid is steady, moves the house back onto it, and lets the engine cool down before stopping. A portable generator must never be plugged into a wall or dryer outlet to do this job: that is how line workers are electrocuted. Run portables outdoors, well away from windows, because their exhaust is carbon monoxide.",at:[6.4,.6,.8],dist:9,az:1.5,el:.25,st:3}],watch:["A generator that has not run its weekly test in months","Exhaust pointed at a window, door or air intake","A portable generator connected to house wiring without a transfer switch or interlock","A unit too small for a well pump or sump pump's start-up surge","Snow drifted over the unit's air openings"],build(n){Di(n,{st:0,meter:0}),un(n),Ni(n,{st:3}),n.box([6.4,.03,.8],[1.5,.06,1.1],3817285,{edge:!1}),n.box([6.4,.52,.8],[1.25,.9,.8],3099194),n.cyl([6.2,.45,.8],.22,.5,1382686,{axis:"x",seg:12}),n.cyl([6.75,.45,.8],.2,.3,12088115,{axis:"x",seg:12}),n.fan([5.82,.5,.8],.2,"x",20),n.emit("flue",{at:[7.05,.7,.8],dir:[1,.5,0],len:1.4,spread:.2,n:14,st:1,speed:.4,size:1.2}),n.box([-5.3,.6,-3.7],[.3,.36,.34],Dt.steel),n.pipe("gas",[[-5.15,.45,-3.7],[4.6,.45,-3.7],[4.6,.45,.2],[5.4,.3,.5],[5.8,.3,.6]],{r:.035,st:1,speed:.5}),n.box([4.9,-.1,3],[.14,.5,.4],3752525),n.glow([4.82,-.02,3],[.012,.1,.12],13038158),n.wire("ctrl",[[4.9,.15,3],[4.9,.42,3],[5.6,.42,1.2],[5.8,.42,1]],{st:1}),n.wire("wire",[[5.8,.25,1.1],[5.3,.25,1.6],[5,.25,2.8],[4.9,.1,3]],{st:2,r:.03}),n.wire("wire",[[4.9,-.35,3],[4.9,-.45,2.7],Hn],{st:2,r:.03}),n.glow([5.14,.9,2.5],[.3,.04,.04],16730682),n.glow([5.14,.9,2.5],[.04,.3,.04],16730682),n.label("No power from the street",[8.6,-.9,4.8],0),n.label("Meter",ye.meter,0),n.label("Transfer switch",[4.9,.15,3],1),n.label("Start signal",[5.6,.42,1.2],1),n.label("Gas supply",[4.6,.45,-1.5],1),n.label("Grid side: disconnected",[5.14,.9,2.5],2),n.label("Generator feeds the panel",[5.3,.25,1.6],2),n.label("Essential circuits",[2.4,z-.06,.6],3),n.label("Engine and alternator",[6.4,1,.8],3),n.label("Generator",[6.4,1,.8],0,{key:!0}),n.label("Transfer switch",[4.9,.15,3],0,{key:!0}),n.label("Main panel",ye.panel,0,{key:!0})}});var ad={heating:{care:["Check the furnace filter monthly in winter and change it at least every three months","Have fuel-burning equipment serviced every year, before the heating season","Keep side-wall vent pipes and outdoor units clear of snow, leaves and shrubs","Keep registers and return grilles uncovered by furniture and rugs","Bleed radiators and check boiler pressure at the start of each winter"],ask:["How old is this equipment, and how long do units like it usually last here?","Was the size worked out from a heat-loss calculation for this house, or matched to the old unit?","If I switch type, what happens to my ducts, my panel and my hot water?","What will it cost to run for a year at current gas and electricity rates?","What maintenance does the warranty require, and who has to do it?"]},cooling:{care:["Change the furnace filter before the cooling season: the air conditioner uses the same one","Rinse the outdoor coil gently with a hose each spring, from the inside out if you can","Keep a clear half metre around the outdoor unit","Pour a cup of water down the condensate drain to check it flows","Rinse the filters in ductless heads every few weeks while they are in use"],ask:["Is my existing furnace blower and ductwork big enough for this size of air conditioner?","Would a heat pump cost much more, given it also heats?","Where will the condensate drain to?","What is the outdoor unit's sound rating, and where will it sit relative to bedrooms and neighbours?"]},ventilation:{care:["Rinse the ventilator's filters every two to three months","Wash or vacuum the core once a year, following the maker's instructions","Check the outdoor hoods each season for lint, nests, snow and frost","Run bathroom fans for twenty minutes after a shower","Clean the dryer vent and its outside flap every year"],ask:["Is the ventilator balanced, with the same airflow in as out?","Should this house have an HRV or an ERV, given how dry it gets in winter?","Do my bathroom fans vent outdoors, or into the attic?","After air sealing or new windows, does this house now need mechanical ventilation?"]},"hot-water":{care:["Know the tank's age: the date is in the serial number on the rating plate","Drain a few litres from the tank's bottom valve once a year to clear sediment","Lift the relief valve lever briefly once a year to check that it moves and reseals","Have the anode rod checked at about five years","Flush a tankless unit with descaler yearly, more often with hard water"],ask:["How old is the tank, and is it showing rust at the fittings or base?","What size do we need for this household, and what limits a tankless unit in winter?","Can this heater be vented where it is, or does the venting have to change?","Does my panel have room for an electric or heat pump model?"]},"water-supply":{care:["Find the main shut-off and turn it fully closed and open once a year so it does not seize","Label the shut-off, and show everyone in the house where it is","Disconnect garden hoses before the first frost","Look under sinks and behind the washer for slow drips twice a year","Replace rubber washing machine hoses with braided ones, and at ten years old regardless"],ask:["What are my pipes made of, and is any of it polybutylene or galvanised steel?","Is the house pressure within the normal range, or do I need a pressure-reducing valve?","Is the service line from the street the original?","Where are the shut-offs for each fixture and for the outdoor taps?"]},drains:{care:["Pour a litre of water into rarely used floor drains every couple of months to keep their traps full","Keep grease, wipes and coffee grounds out of the drains","Clean a backwater valve's flap once a year","Have the sewer line inspected by camera when you buy a house, and every few years if there are trees over it","Know where the cleanout is, and keep it accessible"],ask:["What is my sewer line made of, and what condition is it in on camera?","Is the problem in my line, or in the city's main?","Do I have a backwater valve, and does my insurer require one?","Can this be repaired from inside the pipe, or does it need digging?"]},drainage:{care:["Clean eavestroughs in late autumn and again in spring","Check every downspout has an extension, and that it is still attached","Top up soil beside the foundation where it has settled, so it slopes away","Test the sump pump each spring by filling the pit with a bucket","Check the sump discharge line before winter and again before the melt"],ask:["Where is this water coming from: the surface, the weeping tile, or a crack?","Does my weeping tile drain to a sump or to the sewer?","Should I have a battery backup and a high-water alarm on the sump?","Will regrading fix this, or does it need work at the foundation?"]},electrical:{care:["Press the test button on every GFCI outlet and breaker once a month","Know where the main breaker is, and keep a clear metre in front of the panel","Label every breaker","Stop using any outlet or switch that is warm, discoloured, buzzing or loose","Use extension cords for hours, not years"],ask:["What size is my service, and how much capacity is left on it?","Do I have aluminum wiring, knob-and-tube or a fuse panel anywhere?","Can my panel take an EV charger or a heat pump, or do I need load management or an upgrade?","Will this work be done under a permit, and inspected?","For solar: what will it produce on this roof, and what happens in a power cut?"]},gas:{care:["Know where the gas shut-off is at the meter, and how it turns","Keep the meter and its regulator clear of snow, ice and shrubs","Test carbon monoxide alarms monthly and replace them at their expiry date","Have gas appliances serviced every year","Call for a line locate before any digging, even for a fence post"],ask:["Is my gas line big enough to add this appliance?","Is each appliance getting enough air to burn properly, and venting properly?","Where are the shut-offs for each appliance?","Is this connector or flexible line an approved type, and properly bonded?"]},envelope:{care:["Replace cracked caulking around windows and doors","Check weatherstripping each autumn by feeling for drafts on a windy day","Look in the attic once a year for even insulation and any dark stains","Keep indoor humidity around 30 to 40 percent in deep winter to limit window condensation","Seal around pipes, wires and the attic hatch where they pass through the top-floor ceiling"],ask:["Can you do a blower-door test, so we know where the leaks are before spending money?","What will each upgrade save, in order of payback?","If we tighten the house, what happens to ventilation and to the furnace and water heater's air supply?","Are there rebates for this work, and what do they require before we start?"]},radon:{care:["Glance at the gauge on the mitigation pipe monthly: the two sides should be uneven","Listen for the fan, and replace it when it gets loud or stops","Re-test every few years, and after renovations or new windows","Keep the sump lid sealed","Keep the outdoor discharge clear of snow and ice"],ask:["Are you certified under the Canadian radon proficiency program (C-NRPP)?","Where will the pipe run and where will it discharge?","What level do you expect afterwards, and is a follow-up test included?","How loud is the fan, and what does it cost to run?"]},roof:{care:["Look at the roof from the ground each spring and after any hailstorm","Keep eavestroughs clear so water does not back up under the shingles","Check the attic in a cold snap for frost on the nails or the underside of the roof","Make sure attic insulation is not blocking the soffit vents","Trim branches that touch or overhang the roof"],ask:["How many years are left in these shingles?","Is the attic ventilation balanced between the eaves and the peak?","Where is warm air leaking into the attic, and can it be sealed before adding insulation?","After hail: is this damage a repair or a replacement, and will you document it for the insurer?","Are these shingles impact-rated?"]},house:{care:["Walk the mechanical room once a season: look for drips, rust, scorch marks and anything new","Keep a single page with the age of the furnace, water heater, roof and panel","Know the four shut-offs: water, gas, the main breaker and the furnace switch","Keep manuals and service records in one place for the next owner"],ask:["What in this house is nearest the end of its life?","What should be dealt with this year, and what can wait?","What would you check first in a house of this age?"]}};var U_={id:"house",name:"The whole house",group:"Overview",icon:"M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",summary:"A house is a set of separate systems threaded through the same walls and floors. Seen together they look tangled. Taken one at a time, each is simple.",variants:[{id:"all",name:"All systems",blurb:"This is a typical two-storey house on a full basement with a gas furnace, shown as an x-ray. Step through the layers here, then pick any system on the list to see how it works and what the alternatives are.",facts:[["Air","Furnace, supply ducts and return ducts"],["Water","Supply lines in, drains and vents out"],["Power","Service, meter, panel and circuits"],["Fuel","Gas meter and a branch to each appliance"]],steps:[{t:"Air",d:"The furnace pushes warm air through a trunk duct under the main floor and up through the walls to every room. A second set of ducts brings it back. The same ducts carry cooling and fresh air.",at:[0,1.6,0],dist:22,az:.62,el:.36},{t:"Water in, water out",d:"Cold water arrives under pressure from the street, and part of it is heated. Used water leaves by gravity through sloped drains to the sewer, with vent pipes rising through the roof to let air in behind it.",at:[1,1.2,-1],dist:22,az:.9,el:.32},{t:"Power",d:"One cable from the street transformer passes the meter and the main breaker, then splits at the panel into circuits for lights, outlets and large appliances.",at:[1.5,2,1],dist:23,az:1.1,el:.32},{t:"Fuel",d:"Natural gas comes in through a regulator and meter and runs in its own pipe to the furnace, the water heater, the range and the fireplace.",at:[-1.5,.5,-1],dist:20,az:-.3,el:.34},{t:"It all meets in the mechanical room",d:"The furnace, the water heater, the main water line, the gas line and the floor drain sit within a few steps of each other. Knowing this one corner of the basement is most of knowing the house.",at:ye.mech,dist:9,az:.5,el:.3,st:3}],build(n){$t(n,{type:"gas",st:{fire:!1}}),yn(n),un(n),hn(n,{sup:0,ret:0,puffs:!1}),Sn(n,{cold:1,hot:1}),Mr(n,1),Di(n,{st:2}),Ni(n,{st:2}),cn(n,3,{all:!0,street:!0}),n.label("Supply trunk",[1.5,dt,-2.4],0),n.label("Return duct",[-.6,I+1.6,1.2],0),n.label("Water service",[-.8,-2.7,6.5],1),n.label("Main stack",[2.3,z-.6,-3.8],1),n.label("Sewer lateral",[1.8,-3,6.5],1),n.label("Meter",ye.meter,2),n.label("Main panel",ye.panel,2),n.label("Gas meter",ye.gasmeter,3),n.label("Furnace",[-3.5,-.7,-2.4],3),n.label("Water heater",[-1.8,-.7,-3.3],3),n.label("Furnace",[-3.5,-.7,-2.4],0,{key:!0}),n.label("Main panel",ye.panel,0,{key:!0}),n.label("Water heater",[-1.8,-.7,-3.3],0,{key:!0}),n.label("Main stack",[2.3,z-.6,-3.8],0,{key:!0})}}]},Wo=[U_,Gu,Yu,Zu,$u,Bo,zo,Ku,Vo,ju,td,sd,nd,id,rd];Wo.forEach(n=>{let e=ad[n.id];e&&(n.care=n.care||e.care,n.ask=n.ask||e.ask)});var Rh=[{id:"air",name:"Air ducts",color:"#ff9a4d",build(n){$t(n,{type:"gas",st:{fire:!1}}),hn(n,{puffs:!1})}},{id:"water",name:"Water lines",color:"#3fa9ff",build(n){yn(n),Sn(n,{cold:0,hot:0})}},{id:"drains",name:"Drains and vents",color:"#9fb48a",build(n){Mr(n,0)}},{id:"power",name:"Wiring",color:"#ffc94a",build(n){Di(n,{st:0}),un(n),Ni(n,{st:0})}},{id:"gas",name:"Gas lines",color:"#ffd84d",build(n){cn(n,0,{all:!0,street:!0})}},{id:"frame",name:"Framing",color:"#d9b46a",build(n){Go(n,{light:!0})}}];var Fe=(n,e,t,i)=>({sys:n,v:e,t,why:i}),Ch=[{id:"moved-in",name:"Just moved in: eight things to find",time:"8 stops",icon:"M15 7a4 4 0 1 1-3.9 4.9L4 19v2h3v-2h2v-2h2l1.1-1.1A4 4 0 0 1 15 7zM16 9h.01",blurb:"The handful of valves, switches and access points that every later repair or emergency starts from. Find each one in your own house this week, while nothing is wrong.",stops:[Fe("water-supply","branch","The main shut-off and the meter","First, because a burst pipe puts out a bathtub of water every few minutes. Turn the valve once so you know it moves."),Fe("gas","gas","The regulator and the meter","The valve on the pipe beside the meter shuts off gas to the whole house. Note which way the handle sits now: along the pipe means open."),Fe("electrical","grid","The main breaker and the panel","The main breaker turns everything off at once. Check the breakers are labelled, and fix the labels if they are not."),Fe("heating","furnace-he","Return air comes back through the filter","Find the filter slot, read the size printed on the filter's edge, and write the date on a new one."),Fe("drains","gravity","The cleanout and the lateral","The cleanout is a capped pipe in the basement floor. It is where a blocked sewer line gets cleared, so do not build or tile over it."),Fe("drainage","rain","The sump pump lifts it out","If the house has a sump pit, lift the lid, find the float, and pour in a bucket of water to see the pump start."),Fe("roof","vented","Insulation lies on the attic floor","Find the attic hatch and look once with a flashlight. You are checking for even insulation and no dark stains on the wood."),Fe("radon","unmitigated","Only a test tells you","A new house to you is an untested house. Start a long-term radon test in your first heating season.")]},{id:"emergency",name:"In an emergency: what to shut off",time:"5 stops",icon:"M12 3 2 20h20zM12 9v5M12 17h.01",blurb:"Four things can go wrong fast in a house: water, gas, electricity and sewage. For each one there is a single action that stops it getting worse while you wait for help.",stops:[Fe("water-supply","branch","The main shut-off and the meter","A burst pipe or a failed fitting: close this valve, then open a tap at the lowest point of the house to drain what is left in the lines."),Fe("gas","gas","If you smell gas","Do not look for the leak. Get everyone out, leave the door open behind you, and call from outside."),Fe("electrical","grid","The main breaker and the panel","Sparks, a burning smell or water near wiring: switch off the main breaker, but only if you can reach the panel while standing on a dry floor."),Fe("drains","backwater","Wait before you use water","Sewage coming up a floor drain: stop running water anywhere in the house. Every flush and every tap adds to it."),Fe("fire-safety","alarms","Two ways out of every bedroom","A fire: nothing in the house is worth going back for. Get out by the nearest route, close doors behind you, and call from the meeting place.")]},{id:"cold-room",name:"Why is one room always cold?",time:"6 stops",icon:"M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",blurb:"A cold room is either not getting enough heat or losing it too fast. Work through the delivery side first, because those fixes are cheap, then the losses.",stops:[Fe("heating","furnace-he","The blower sends warm air to every room","Rooms at the end of a long duct run get the least air. Hold a tissue over the register: weak flow points to the ducts, not the furnace."),Fe("heating","furnace-he","Return air comes back through the filter","Air cannot be pushed into a room unless air can leave it. A closed door with no gap under it, or a clogged filter, chokes the whole loop."),Fe("envelope","original","Windows and doors","A room with more window, or older windows, loses more. Feel around the frame on a windy day for moving air."),Fe("envelope","original","The basement and the rim joist","Rooms over a garage or at the edge of the house sit above the leakiest band in the building."),Fe("envelope","original","Air leaks and the stack effect","Cold air is pulled in low and at the windward side. That is why the cold room is so often a ground-floor corner."),Fe("roof","vented","Insulation lies on the attic floor","For an upstairs room, look above it. Thin or missing insulation over one room is common where it was disturbed for wiring or a fan.")]},{id:"before-winter",name:"Before winter: an autumn check",time:"7 stops",icon:"M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5",blurb:"An hour or two in October that prevents the most common January service calls.",stops:[Fe("heating","furnace-he","Return air comes back through the filter","Put in a fresh filter and book the annual service before the first cold snap, when everyone else calls."),Fe("heating","furnace-he","Cool exhaust leaves through the wall","Find where the furnace's plastic pipes leave the house, and make sure nothing will drift over or grow in front of them."),Fe("water-supply","branch","Outdoor taps need a frost-free valve","Disconnect every hose. A hose left on is the usual reason an outdoor tap splits inside the wall."),Fe("drainage","rain","The roof collects it, the eavestroughs catch it","Clear the eavestroughs after the leaves are down, so meltwater has somewhere to go on the first warm day."),Fe("roof","ice-dam","Warm air leaks into the attic","Sealing the attic hatch and the gaps around ceiling fixtures now is what prevents ice at the eaves later."),Fe("ventilation","hrv","The core trades heat, not air","Rinse the ventilator's filters and check the two outdoor hoods are clear. It works hardest in winter."),Fe("gas","gas","If you smell gas","Test the carbon monoxide alarms on every level. The heating season is when they matter.")]},{id:"storm",name:"Before a big storm or the spring melt",time:"6 stops",icon:"M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",blurb:"Water gets into basements by a short list of routes. Each one has a check you can do the day before.",stops:[Fe("drainage","rain","Downspouts carry it away from the wall","Walk the house and confirm every downspout has its extension attached and pointing downhill."),Fe("drainage","rain","The ground slopes away from the house","Look for low spots against the foundation where water will pond, especially under decks and beside steps."),Fe("drainage","rain","The sump pump lifts it out","Pour in a bucket and watch the pump run and the pit empty. Then go outside and check water actually comes out of the discharge."),Fe("drainage","rain","When it fails","Storms take the power out. If the pump is all that keeps the basement dry, a backup is not optional."),Fe("drains","backwater","The flap closes","If you have a backwater valve, open the lid and check the flap swings freely. If you do not have one, this is the day you will wish you did."),Fe("drains","backwater","Wait before you use water","During the worst of it, hold off on laundry, showers and the dishwasher.")]},{id:"older-home",name:"Buying an older home: what to look at",time:"9 stops",icon:"M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",blurb:"A general inspection looks at everything briefly. These are the parts of a house built before about 1990 where a closer look, sometimes by a specialist, changes what the house is worth.",stops:[Fe("electrical","grid","The main breaker and the panel","Read the number on the main breaker. A 60 or 100 amp service limits what you can add, and some insurers will not cover fuses."),Fe("electrical","grid","Three layers of protection","Ask about aluminum wiring in houses from the late 1960s and 1970s, and look for outlets with no ground pin."),Fe("drains","gravity","The cleanout and the lateral","A camera inspection of the sewer line is cheap compared with replacing it. Clay pipe and mature trees are the combination to check."),Fe("water-supply","branch","The cold trunk feeds every fixture","Look at the pipes in the basement ceiling. Grey plastic stamped PB is polybutylene, which insurers ask about."),Fe("heating","furnace-mid","One heat exchanger, hot exhaust","A furnace with a metal flue pipe is an older, mid-efficiency unit. Find its age on the rating plate and budget accordingly."),Fe("hot-water","tank-gas","Two safety parts","The tank's age is in its serial number. Past ten years it is living on borrowed time."),Fe("roof","ice-dam","Frost under the roof deck","In the attic, dark staining on the underside of the roof boards is the record of past winters' moisture."),Fe("structure","load-path","The beam and posts hold up the middle","In the basement, look along the main beam for sag, and at each post for rust, shims or signs it has been moved."),Fe("radon","unmitigated","Only a test tells you","A short test during a sale tells you little. Plan to do a long-term test as soon as you move in, and budget for mitigation in case.")]},{id:"go-electric",name:"Going electric: what changes in the house",time:"7 stops",icon:"M13 2 5 13h6l-1 9 9-12h-6z",blurb:"Replacing gas equipment with electric touches more than the equipment. Looked at as a whole, the order of work becomes clear.",stops:[Fe("envelope","upgraded","What changed, and what did not","Start with the shell. Every unit of heat the house stops losing is one the new system does not have to be sized for."),Fe("heating","heat-pump","The outdoor coil absorbs heat","The heat pump replaces the furnace's burner. It needs a place outdoors that stays clear of snow and is not under a bedroom window."),Fe("heating","heat-pump","Defrost and backup heat","In a cold climate, decide what covers the coldest nights: electric elements, or keeping a gas furnace as a hybrid."),Fe("electrical","grid","240 volt circuits: the big loads","Each new electric appliance is a new large circuit. Add them up before you start, because the panel is usually the limit."),Fe("hot-water","hpwh","A fan pulls room air across a cold coil","A heat pump water heater needs room around it and a drain nearby. It also cools the room it is in."),Fe("electrical","solar","The house uses solar first","More electric load is what makes solar pay. Size the array after you know what the house will draw."),Fe("ventilation","hrv","Fresh air is spread through the ducts","A tighter, all-electric house has no flue pulling air through it any more. Planned ventilation takes over that job.")]},{id:"water-journey",name:"Follow a drop of water through the house",time:"8 stops",icon:"M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",blurb:"From the street main to the city sewer, in the order the water travels. The clearest way to see how supply and drainage are two separate systems that only meet at the fixture.",stops:[Fe("water-supply","branch","A service line from the street","It starts under pressure, in a pipe buried below the frost."),Fe("water-supply","branch","The main shut-off and the meter","Everything the house uses passes this one valve and this one meter."),Fe("hot-water","tank-gas","Cold water enters at the bottom","Some of it turns off to be heated."),Fe("hot-water","tank-gas","Hot water leaves from the top","It is pushed to the tap by the same street pressure. Nothing in the house pumps it."),Fe("drains","gravity","Every fixture has a trap","At the drain the pressure ends. From here on it is gravity only, and the trap is the boundary."),Fe("drains","gravity","Vents let air in behind the water","As it falls, air has to follow it in from the roof."),Fe("drains","gravity","The stack and the building drain","It drops down the stack and runs under the basement floor."),Fe("drains","gravity","The cleanout and the lateral","And leaves through the lateral to the city main.")]},{id:"open-plan",name:"Thinking of removing a wall",time:"6 stops",icon:"M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M5 13h14",blurb:"Before the sledgehammer: what the wall is holding up, what is running through it, and where the weight goes once it is gone.",stops:[Fe("structure","load-path","Which walls are holding something up","Start by working out whether it is a bearing wall. In this house the wall down the middle of the main floor is."),Fe("structure","load-path","Floor joists span from wall to beam","Look at which way the joists run. A wall that crosses them is probably carrying them."),Fe("structure","open-wall","A beam takes over from the studs","A bearing wall can still come out. Its job passes to a beam that an engineer sizes."),Fe("structure","open-wall","Follow it all the way down","The step people miss: the two ends of the new beam need something solid under them all the way to the footing."),Fe("heating","furnace-he","The blower sends warm air to every room","Central walls carry the ducts between floors. Turn on the air layer and see what passes through the wall you want gone."),Fe("electrical","grid","120 volt circuits: lights and plugs","Wiring is the easy one to move, but every switch and outlet in that wall needs a new home.")]}];var Ge=(n,e,t)=>({term:n,text:e,go:t}),od=[Ge("AFCI","Arc-fault circuit interrupter. A breaker that trips when it detects the sparking of a damaged wire or loose connection, which is how many electrical fires start. Required on bedroom circuits in newer homes.","electrical"),Ge("AFUE","Annual fuel utilization efficiency. The share of the fuel's heat that ends up in the house over a whole heating season. A 96% furnace sends 4% out with the exhaust.","heating"),Ge("Air barrier","A continuous layer that stops air moving through a wall, ceiling or floor. It can be drywall, plastic sheet, house wrap or sealed sheathing. Its joints matter more than the material.","structure--wall-layers"),Ge("Air changes per hour (ACH)","How many times an hour the air in a house is replaced by leakage, measured with a fan in a doorway at a set test pressure. Lower means tighter.","envelope"),Ge("Anode rod","A metal rod inside a water heater tank that corrodes in place of the steel tank. When it is used up the tank begins to rust.","hot-water"),Ge("Backdrafting","Exhaust from a furnace or water heater being pulled back down its chimney into the house, usually because fans are sucking air out faster than it can get in.","ventilation--exhaust"),Ge("Backwater valve","A one-way flap in the main drain that closes if sewage tries to flow back in from the street.","drains--backwater"),Ge("Bearing wall","A wall that holds up part of the house above it. Removing one needs a beam, posts and an engineer.","structure"),Ge("Becquerel per cubic metre (Bq/m\xB3)","The unit radon is measured in. Health Canada's guideline is to act above 200.","radon"),Ge("Breaker","A switch that turns itself off when a circuit draws more current than its wire can safely carry.","electrical"),Ge("Cleanout","A capped opening in a drain pipe, usually in the basement floor, that gives access for clearing and inspecting the line.","drains"),Ge("Condensate","Water that forms when warm, moist air or exhaust is cooled. High-efficiency furnaces, air conditioners and heat pump water heaters all make it and need a drain for it.","heating"),Ge("Condensing furnace","A furnace with a second heat exchanger that cools the exhaust until its water vapour condenses, capturing heat that older furnaces sent up the chimney.","heating"),Ge("COP","Coefficient of performance. Units of heat a heat pump delivers for each unit of electricity it uses. A COP of 3 means three units of heat for one of power. It drops as it gets colder outside.","heating--heat-pump"),Ge("Dip tube","A pipe inside a water heater that carries incoming cold water to the bottom of the tank, so it does not mix with the hot water at the top.","hot-water"),Ge("Drain field","The set of buried perforated pipes that lets liquid from a septic tank soak into the soil. Also called a leach field or weeping bed.","drains--septic"),Ge("Eavestrough","The trough along the edge of a roof that catches rainwater. Called a gutter elsewhere.","drainage"),Ge("ERV","Energy recovery ventilator. Like an HRV, but its core also passes some moisture between the outgoing and incoming air.","ventilation--erv"),Ge("Flue","The pipe or chimney that carries exhaust from a fuel-burning appliance out of the house.","heating--furnace-mid"),Ge("Footing","The wide strip or pad of concrete under a foundation wall or post that spreads the building's weight into the soil.","structure"),Ge("GFCI","Ground-fault circuit interrupter. An outlet or breaker that cuts power in a fraction of a second if current is leaking somewhere it should not, such as through a person. Used near water and outdoors.","electrical"),Ge("Heat exchanger","A wall of metal with something hot on one side and something to be heated on the other. Heat passes through; the two fluids never mix. Furnaces, boilers, HRVs and tankless heaters are all built around one.","heating"),Ge("Heat pump","A machine that moves heat from one place to another using refrigerant and a compressor. Run one way it heats the house; run the other way it cools it.","heating--heat-pump"),Ge("HRV","Heat recovery ventilator. A box with two fans that brings fresh air in and sends stale air out, passing them through a core so the outgoing air warms the incoming air.","ventilation"),Ge("Ice dam","A ridge of ice at the edge of a roof, built up from snow melted by heat leaking from the house. Water pools behind it and gets under the shingles.","roof--ice-dam"),Ge("Joist","One of the parallel beams that hold up a floor or ceiling.","structure"),Ge("Lateral","The buried sewer pipe from a house to the city main. The part on your property is yours to maintain.","drains"),Ge("Manometer","A U-shaped tube of coloured liquid on a radon pipe. Uneven levels show the fan is creating suction.","radon--mitigated"),Ge("Plenum","The sheet-metal box on top of a furnace where heated air collects before it enters the ducts.","heating"),Ge("Polybutylene (poly-B)","Grey plastic water pipe used from the late 1970s to the mid 1990s. It becomes brittle and fails at fittings, and insurers often ask about it.","water-supply"),Ge("Pressure tank","A tank with an air cushion that stores water under pressure in a house with a well, so the pump does not start every time a tap opens.","water-supply--well"),Ge("R-value","A measure of how well a material resists heat flow. Higher is better. R-values add up through the layers of a wall or ceiling.","envelope"),Ge("Radon","A radioactive gas that seeps from the ground into buildings. It has no smell or colour and is the leading cause of lung cancer in people who have never smoked.","radon"),Ge("Refrigerant","The fluid inside a heat pump or air conditioner. It boils at a low temperature to absorb heat and is compressed to release it.","cooling"),Ge("Register","The grille where heated or cooled air enters a room. A return grille is where air leaves the room to go back to the furnace.","heating"),Ge("Rim joist","The band around the edge of a floor frame, where it sits on the foundation. Thin, hard to insulate, and a common source of drafts.","envelope"),Ge("SEER2","Seasonal energy efficiency ratio. The cooling a unit delivers over a season divided by the electricity it uses. Higher means cheaper to run.","cooling"),Ge("Septic tank","A buried tank where household waste separates into sludge, liquid and scum before the liquid goes on to a drain field.","drains--septic"),Ge("Service","The electrical supply to a house, described by how much current it can deliver: 100 amps in many older homes, 200 in most newer ones.","electrical"),Ge("Sheathing","The panels of plywood or strand board nailed to the outside of the studs and the top of the rafters. It keeps the frame square.","structure--wall-layers"),Ge("Soffit","The underside of the roof overhang. Vents in it let outdoor air into the attic.","roof"),Ge("Stack","The main vertical drain pipe in a house. Its upper part, above the highest fixture, is a vent that ends above the roof.","drains"),Ge("Stack effect","Warm air rising inside a house and leaking out near the top, which pulls outside air in near the bottom. It is strongest in cold weather and drives both drafts and radon entry.","envelope"),Ge("Stud","One of the upright pieces of lumber in a wall frame.","structure--wall-layers"),Ge("Sub-slab depressurisation","The standard radon fix: a pipe through the basement floor and a fan that keeps the ground under the slab at lower pressure than the house.","radon--mitigated"),Ge("Sump pump","A pump in a pit in the basement floor that lifts groundwater collected by the weeping tile and sends it outside.","drainage"),Ge("Transfer switch","A switch that connects a house to either the grid or a backup source, never both at once.","electrical--generator"),Ge("Trap","The U-shaped bend under a fixture that stays full of water and blocks sewer gas from rising into the room.","drains"),Ge("Truss","A factory-built triangular frame that spans from wall to wall and holds up the roof. It must not be cut.","structure"),Ge("UEF","Uniform energy factor. The efficiency rating for water heaters. About 0.6 for a basic gas tank, above 3 for a heat pump water heater.","hot-water"),Ge("Vapour barrier","A sheet, usually plastic, on the warm side of the insulation that stops indoor moisture from getting into the wall or ceiling and condensing there.","structure--wall-layers"),Ge("Weeping tile","Perforated pipe laid around the base of a foundation to collect groundwater and carry it to a sump or drain.","drainage")];var et=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),It=n=>document.getElementById(n),$i=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n}"/></svg>`,Us=n=>String(n).padStart(2,"0"),F_="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",ld="M5 4h9l5 5v11H5zM14 4v5h5M8 13h8M8 17h5";function hd({systems:n,layers:e,levels:t,guides:i,glossary:s,engine:r,reduce:a}){let o=It("mdlRail"),l=It("mdlPanel"),h=It("mdlLegend"),f=It("mdlCompare"),u={mode:"system",tab:"systems",sys:0,variant:0,step:null,guide:0,stop:null,playing:!1},d=0,m=null,_=()=>n[u.sys],b=()=>_().variants[u.variant],g=a?"auto":"smooth";i.forEach(c=>c.stops.forEach(w=>{w.si=Math.max(0,n.findIndex(T=>T.id===w.sys)),w.vi=Math.max(0,n[w.si].variants.findIndex(T=>T.id===w.v)),w.ki=Math.max(0,n[w.si].variants[w.vi].steps.findIndex(T=>T.t===w.t)),w.ok=n[w.si].id===w.sys&&n[w.si].variants[w.vi].steps[w.ki].t===w.t}));function p(){let c=`<button type="button" class="mdl-sys mdl-sys--tool" data-act="find" aria-label="Search">${$i(F_)}<span>Search</span></button>
      <button type="button" class="mdl-sys mdl-sys--tool" data-act="tab">${$i(u.tab==="systems"?ld:"M3 11 12 4l9 7M5 10v10h14V10")}<span>${u.tab==="systems"?"Guides":"Systems"}</span></button>`;o.innerHTML=c+(u.tab==="systems"?n.map((T,P)=>`<button type="button" class="mdl-sys" data-i="${P}" aria-pressed="${u.mode==="system"&&P===u.sys}">${$i(T.icon)}<span>${et(T.name)}</span><em>${T.variants.length>1?T.variants.length:""}</em></button>`).join(""):i.map((T,P)=>`<button type="button" class="mdl-sys mdl-sys--guide" data-g="${P}" aria-pressed="${u.mode==="guide"&&P===u.guide}">${$i(T.icon)}<span>${et(T.name)}</span></button>`).join("")),o.setAttribute("aria-label",u.tab==="systems"?"House systems":"Guides"),document.querySelectorAll("#mdlTabs button").forEach(T=>T.setAttribute("aria-selected",String(T.dataset.tab===u.tab)));let w=o.querySelector('.mdl-sys[aria-pressed="true"]');w&&o.scrollWidth>o.clientWidth&&o.scrollTo({left:w.offsetLeft-o.clientWidth/2+w.offsetWidth/2,behavior:g})}function R(c){u.tab=c,p()}o.addEventListener("click",c=>{let w=c.target.closest(".mdl-sys");w&&(w.dataset.act==="find"?Et():w.dataset.act==="tab"?R(u.tab==="systems"?"guides":"systems"):w.dataset.g!=null?it(+w.dataset.g):se(+w.dataset.i,0))});let N=It("mdlTabs");N&&N.addEventListener("click",c=>{let w=c.target.closest("button");w&&R(w.dataset.tab)});function S(c,w){let T=c+"/"+w;if(m===T)return;m=T;let P=[];r&&(P=r.select(n[c].variants[w]).kinds),h.innerHTML=P.map(W=>`<span><i style="background:${W.color}"></i>${et(W.name)}</span>`).join(""),h.hidden=!P.length}let A=()=>u.mode==="guide"?i[u.guide].stops.length:b().steps.length,v=()=>u.mode==="guide"?u.stop:u.step,C=(c,w,T)=>u.mode==="guide"?Re(c,w,T):ne(c,w,T);function y(){let c=l.querySelector(".mdl-play");c&&(c.setAttribute("aria-pressed",String(u.playing)),c.querySelector("span").textContent=u.playing?"Pause":"Play")}function E(){u.playing=!1,clearTimeout(d),y()}function D(){if(!A())return;u.playing=!0,y();let c=()=>{let w=v()==null?0:v()+1;if(w>=A()){E();return}C(w,!0);let T=l.querySelector(".mdl-step.is-on .mdl-step__d");d=setTimeout(c,3400+(T?T.textContent.length:120)*42)};v()!=null&&v()>=A()-1&&(u.mode==="guide"?u.stop=null:u.step=null),c()}let L=It("mdlStepper"),V=It("mdlStepN"),X=It("mdlStepT");function U(){if(!L)return;let c=A(),w=v(),T=u.mode==="guide";V.textContent=w==null?`${T?"Guide":"Tour"} \xB7 ${c} ${T?"stops":"steps"}`:`${Us(w+1)} / ${Us(c)}`,X.textContent=w==null?"":T?i[u.guide].stops[w].t:b().steps[w].t,L.querySelector('[data-d="-1"]').disabled=w==null,L.querySelector('[data-d="1"]').disabled=w!=null&&w>=c-1}L&&L.addEventListener("click",c=>{let w=c.target.closest("button");if(!w||w.disabled)return;let T=+w.dataset.d,P=v();C(T>0?P==null?0:P+1:P===0?null:P-1,!1,!0)});function q(c,w,T){l.querySelectorAll(".mdl-step").forEach((j,K)=>{let ie=K===c;j.classList.toggle("is-on",ie),j.classList.toggle("is-done",c!=null&&K<c),j.querySelector("button").setAttribute("aria-expanded",String(ie))});let P=l.querySelector(".mdl-overview");P&&(P.hidden=c==null);let W=l.querySelector(".mdl-step.is-on");if(W&&(w||T)){let j=l.scrollHeight>l.clientHeight+4;W.scrollIntoView({block:j?"nearest":"start",behavior:g})}}function ne(c,w,T){w||E(),u.step=c,U(),q(c,w,T),r&&r.step(c)}let ee=(c,w,T)=>w&&w.length?`<details class="mdl-more"><summary>${c}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ul class="${T}">${w.map(P=>`<li>${et(P)}</li>`).join("")}</ul></details>`:"",ue=`<div class="mdl-cta"><a class="btn" href="./#request">Get matched with a pro <span aria-hidden="true">\u2197</span></a>
      <p class="small">General education, drawn to explain the idea rather than to scale. Equipment, codes and layouts vary by house, so have a licensed pro confirm anything before you act on it.</p></div>`,Z=c=>`<div class="mdl-steps-head"><h3 class="mdl-h">${c}</h3>
        <button type="button" class="mdl-overview" hidden>Show everything</button>
        <button type="button" class="mdl-play" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>Play</span></button></div>`;function le(){let c=_(),w=b(),T=c.variants.length>1;l.innerHTML=`
      <p class="eyebrow"><span class="code">${Us(u.sys+1)} / ${Us(n.length)}</span> ${et(c.group||"System")}</p>
      <h2 class="mdl-title">${et(c.name)}</h2>
      <p class="mdl-sum">${et(c.summary)}</p>
      ${T?`<h3 class="mdl-h">${et(c.pick||"Type")}</h3>
      <div class="mdl-variants" role="group" aria-label="${et(c.pick||"Type")}">${c.variants.map((P,W)=>`<button type="button" class="mdl-var" data-i="${W}" aria-pressed="${W===u.variant}">${et(P.name)}</button>`).join("")}</div>`:""}
      <div class="mdl-card">
        ${T?`<h3>${et(w.name)}</h3>`:""}
        <p>${et(w.blurb)}</p>
        ${w.facts&&w.facts.length?`<dl class="mdl-facts">${w.facts.map(([P,W])=>`<div><dt>${et(P)}</dt><dd>${et(W)}</dd></div>`).join("")}</dl>`:""}
      </div>
      ${u.sys===0?`<h3 class="mdl-h">Not sure where to start? Follow a guide</h3><div class="mdl-quick">${i.slice(0,5).map((P,W)=>`<button type="button" data-g="${W}">${$i(P.icon)}<span>${et(P.name)}</span></button>`).join("")}<button type="button" data-tab="guides">${$i(ld)}<span>All ${i.length} guides</span></button></div>`:""}
      ${Z("How it works")}
      <ol class="mdl-steps">${w.steps.map((P,W)=>`<li class="mdl-step"><button type="button" data-i="${W}" aria-expanded="false"><b>${Us(W+1)}</b><span><strong>${et(P.t)}</strong><span class="mdl-step__d">${et(P.d)}${P.inside?'<i class="mdl-step__tag">Shown from the inside</i>':""}</span></span></button></li>`).join("")}</ol>
      ${w.watch&&w.watch.length?`<h3 class="mdl-h">Watch for</h3><ul class="mdl-watch">${w.watch.map(P=>`<li>${et(P)}</li>`).join("")}</ul>`:""}
      <div class="mdl-mores">${ee("Looking after it",c.care,"mdl-care")}${ee("Questions to ask a pro",c.ask,"mdl-ask")}</div>
      ${ue}`,l.scrollTop=0}function se(c,w,T){if(E(),u.mode="system",u.sys=c,u.variant=w,u.step=null,u.stop=null,u.tab!=="systems"&&(u.tab="systems"),p(),le(),m=null,S(c,w),U(),!T)try{history.replaceState(null,"","#"+_().id+(u.variant?"--"+b().id:""))}catch{}}function ze(){let c=i[u.guide];l.innerHTML=`
      <p class="eyebrow"><span class="code">Guide</span> ${et(c.time)}</p>
      <h2 class="mdl-title mdl-title--guide">${et(c.name)}</h2>
      <p class="mdl-sum">${et(c.blurb)}</p>
      ${Z("The stops")}
      <ol class="mdl-steps">${c.stops.map((w,T)=>{let P=n[w.si],W=P.variants[w.vi],j=W.steps[w.ki];return`<li class="mdl-step"><button type="button" data-i="${T}" aria-expanded="false"><b>${Us(T+1)}</b><span><strong>${et(j.t)}</strong><span class="mdl-step__from">${et(P.name)}${P.variants.length>1?" \xB7 "+et(W.name):""}</span><span class="mdl-step__d"><span class="mdl-step__why">${et(w.why)}</span>${et(j.d)}</span></span></button></li>`}).join("")}</ol>
      <div class="mdl-guide-foot"><button type="button" class="mdl-open" hidden>Open this system <span aria-hidden="true">\u2192</span></button><button type="button" data-tab="guides">All guides</button></div>
      ${ue}`,l.scrollTop=0}function Re(c,w,T){w||E(),u.stop=c;let P=i[u.guide];if(c!=null){let j=P.stops[c];u.sys=j.si,u.variant=j.vi,S(j.si,j.vi),r&&r.step(j.ki)}else r&&r.step(null);let W=l.querySelector(".mdl-open");W&&(W.hidden=c==null),U(),q(c,w,T)}function it(c,w,T){E(),u.mode="guide",u.guide=c,u.stop=null,u.step=null,u.tab="guides",p(),ze();let P=i[c].stops[0];if(u.sys=P.si,u.variant=P.vi,S(P.si,P.vi),U(),T!==!1&&Re(0),!w)try{history.replaceState(null,"","#guide-"+i[c].id)}catch{}}l.addEventListener("click",c=>{let w=c.target.closest("[data-g]");if(w){it(+w.dataset.g);return}let T=c.target.closest("[data-tab]");if(T){R(T.dataset.tab);let j=It("mdlRail");j&&l.scrollHeight<=l.clientHeight+4&&j.scrollIntoView({block:"start",behavior:g});return}let P=c.target.closest(".mdl-var");if(P){se(u.sys,+P.dataset.i);return}let W=c.target.closest(".mdl-step button");if(W){let j=+W.dataset.i;C(v()===j?null:j);return}if(c.target.closest(".mdl-play")){u.playing?E():D();return}if(c.target.closest(".mdl-overview")){C(null);return}if(c.target.closest(".mdl-open")){let j=i[u.guide].stops[u.stop],K=j.ki;se(j.si,j.vi),ne(K)}});let Ze=It("mdlTools"),We=It("mdlView"),Q=It("mdlGlass");function ae(c){r&&r.setGlass(c),Q&&(Q.checked=c);let w=Ze&&Ze.querySelector('[data-act="glass"]');w&&w.setAttribute("aria-pressed",String(c))}function be(c){if(!We)return;We.hidden=!c;let w=Ze&&Ze.querySelector('[data-act="view"]');w&&w.setAttribute("aria-expanded",String(c))}if(Ze&&r&&(Ze.addEventListener("click",c=>{let w=c.target.closest("button");if(!w)return;if(w.dataset.act==="home"){r.home();return}if(w.dataset.act==="view"){be(We.hidden);return}let T=w.getAttribute("aria-pressed")!=="true";w.setAttribute("aria-pressed",String(T)),w.dataset.act==="spin"&&r.spin(T),w.dataset.act==="labels"&&r.showLabels(T),w.dataset.act==="glass"&&ae(T)}),r.onUser(()=>{let c=Ze.querySelector('[data-act="spin"]');c&&c.setAttribute("aria-pressed","false");let w=It("mdlHint");w&&w.classList.add("is-gone")}),r.onLabel(c=>{if(u.mode!=="system")return;let w=r.stepForLabel(c);w>=0&&ne(w,!1,!0)})),We&&r){It("mdlLevels").innerHTML=t.map((T,P)=>`<button type="button" data-level="${T.id}" aria-pressed="${P===0}">${et(T.name)}</button>`).join(""),It("mdlOverlays").innerHTML=e.map(T=>`<button type="button" data-layer="${T.id}" aria-pressed="false"><i style="background:${T.color}"></i>${et(T.name)}</button>`).join("");let c=It("mdlSlice"),w=It("mdlSliceOut");We.addEventListener("click",T=>{let P=T.target.closest("[data-level]");if(P){We.querySelectorAll("[data-level]").forEach(j=>j.setAttribute("aria-pressed",String(j===P))),r.setLevel(P.dataset.level);return}let W=T.target.closest("[data-layer]");if(W){let j=W.getAttribute("aria-pressed")!=="true";W.setAttribute("aria-pressed",String(j)),r.setOverlay(W.dataset.layer,j);return}if(T.target.closest('[data-act="close"]')){be(!1);return}T.target.closest('[data-act="clear"]')&&(We.querySelectorAll("[data-level]").forEach((j,K)=>j.setAttribute("aria-pressed",String(K===0))),r.setLevel("all"),We.querySelectorAll('[data-layer][aria-pressed="true"]').forEach(j=>{j.setAttribute("aria-pressed","false"),r.setOverlay(j.dataset.layer,!1)}),c.value=0,r.setSlice(0),w.textContent="Off",ae(!1))}),c.addEventListener("input",()=>{let T=+c.value/100;r.setSlice(T),w.textContent=T<.01?"Off":Math.round(T*100)+"%"}),Q.addEventListener("change",()=>ae(Q.checked))}let Oe=It("mdlPal"),ve=It("mdlPalIn"),Ke=It("mdlPalOut"),pt=[];i.forEach((c,w)=>pt.push({kind:"Guide",title:c.name,sub:c.blurb,text:c.name+" "+c.blurb,run:()=>it(w)})),n.forEach((c,w)=>{pt.push({kind:"System",title:c.name,sub:c.summary,text:c.name+" "+c.summary,run:()=>se(w,0)}),c.variants.forEach((T,P)=>{c.variants.length>1&&pt.push({kind:"Type",title:T.name,sub:c.name,text:T.name+" "+T.blurb,run:()=>se(w,P)}),T.steps.forEach((W,j)=>pt.push({kind:"Step",title:W.t,sub:c.name+(c.variants.length>1?" \xB7 "+T.name:""),text:W.t+" "+W.d,run:()=>{se(w,P),ne(j,!1,!0)}}))})}),s.forEach(c=>pt.push({kind:"Term",title:c.term,sub:c.text,text:c.term+" "+c.text,run:()=>tt(c.go)})),pt.forEach(c=>{c.lt=c.title.toLowerCase(),c.lx=c.text.toLowerCase()});function tt(c){if(!c)return;let[w,T]=c.split("--"),P=n.findIndex(j=>j.id===w);if(P<0)return;se(P,Math.max(0,n[P].variants.findIndex(j=>j.id===T)));let W=It("mdlStage");W&&W.scrollIntoView({block:"start",behavior:g})}let Xe=[],lt=0;function je(c){let w=c.toLowerCase().split(/\s+/).filter(Boolean);if(!w.length)Xe=pt.filter(T=>T.kind==="Guide").slice(0,6).concat(pt.filter(T=>T.kind==="System").slice(1,5));else{let T={Guide:3,System:4,Type:3,Step:1,Term:2},P=new Set;Xe=pt.map(W=>{let j=0;for(let K of w)if(W.lt.startsWith(K))j+=9;else if(W.lt.includes(K))j+=6;else if(W.lx.includes(K))j+=2;else return null;return{x:W,s:j+T[W.kind]}}).filter(Boolean).sort((W,j)=>j.s-W.s).map(W=>W.x).filter(W=>{let j=W.kind+W.title;return P.has(j)?!1:(P.add(j),!0)}).slice(0,14)}lt=0,Ke.innerHTML=Xe.length?Xe.map((T,P)=>`<li role="option" id="mdlHit${P}" data-i="${P}" aria-selected="${P===0}"><b>${et(T.kind)}</b><span><strong>${et(T.title)}</strong><em>${et(T.sub.length>110?T.sub.slice(0,108)+"\u2026":T.sub)}</em></span></li>`).join(""):`<li class="mdl-pal__none">Nothing matches \u201C${et(c)}\u201D. Try a part, a symptom or a term, such as filter, sump or R-value.</li>`,ve.setAttribute("aria-activedescendant",Xe.length?"mdlHit0":"")}function mt(c){let w=Xe[c];w&&(ft(),w.run())}let bt=null;function Et(){Oe&&(bt=document.activeElement,Oe.hidden=!1,ve.value="",je(""),ve.focus())}function ft(){!Oe||Oe.hidden||(Oe.hidden=!0,bt&&bt.focus&&bt.focus())}Oe&&(ve.addEventListener("input",()=>je(ve.value)),ve.addEventListener("keydown",c=>{if(c.key==="ArrowDown"||c.key==="ArrowUp"){if(!Xe.length)return;lt=(lt+(c.key==="ArrowDown"?1:Xe.length-1))%Xe.length,Ke.querySelectorAll("li").forEach((T,P)=>T.setAttribute("aria-selected",String(P===lt))),ve.setAttribute("aria-activedescendant","mdlHit"+lt);let w=It("mdlHit"+lt);w&&w.scrollIntoView({block:"nearest"}),c.preventDefault()}else c.key==="Enter"?(mt(lt),c.preventDefault()):c.key==="Escape"?(ft(),c.preventDefault()):c.key==="Tab"&&c.preventDefault()}),Ke.addEventListener("click",c=>{let w=c.target.closest("li[data-i]");w&&mt(+w.dataset.i)}),Oe.addEventListener("click",c=>{(c.target===Oe||c.target.closest('[data-act="close"]'))&&ft()}),document.querySelectorAll("[data-find]").forEach(c=>c.addEventListener("click",Et))),document.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey){(c.ctrlKey||c.metaKey)&&c.key.toLowerCase()==="k"&&Oe&&(Et(),c.preventDefault());return}if(/^(INPUT|TEXTAREA|SELECT|CANVAS)$/.test(c.target.tagName)||Oe&&!Oe.hidden)return;if(c.key==="/"){Et(),c.preventDefault();return}if(c.key==="Escape"&&We&&!We.hidden){be(!1);return}let w=A(),T=v();c.key==="ArrowRight"?(C(T==null?0:Math.min(w-1,T+1),!1,!0),c.preventDefault()):c.key==="ArrowLeft"&&(C(T==null||T===0?null:T-1,!1,!0),c.preventDefault())});let At=()=>{let c=document.querySelector(".mdl__app");c&&c.scrollIntoView({block:"start",behavior:g})},O=It("mdlGuides");if(O&&(O.innerHTML=i.map((c,w)=>`<li><button type="button" data-g="${w}">${$i(c.icon)}<strong>${et(c.name)}</strong><span>${et(c.blurb)}</span><em>${et(c.time)} \u2192</em></button></li>`).join(""),O.addEventListener("click",c=>{let w=c.target.closest("[data-g]");w&&(it(+w.dataset.g),At())})),f){let c=n.find(w=>w.compare);if(c){let w=c.compare;f.innerHTML=`<table><caption class="sr">${et(c.name)} types compared</caption><thead><tr><th scope="col">Type</th>${w.map(T=>`<th scope="col">${et(T)}</th>`).join("")}</tr></thead><tbody>${c.variants.map((T,P)=>`<tr><th scope="row"><button type="button" data-i="${P}">${et(T.name)}</button></th>${w.map(W=>`<td>${et((T.facts.find(j=>j[0]===W)||["","\u2013"])[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`,f.addEventListener("click",T=>{let P=T.target.closest("button");P&&(se(n.indexOf(c),+P.dataset.i),At())})}}let te=It("mdlGloss"),he=It("mdlGlossIn");if(te){let c=w=>{let T=w.trim().toLowerCase(),P=s.filter(W=>!T||W.term.toLowerCase().includes(T)||W.text.toLowerCase().includes(T));te.innerHTML=P.length?P.map(W=>`<div><dt>${et(W.term)}</dt><dd>${et(W.text)}${W.go?` <button type="button" data-go="${et(W.go)}">See it in the model</button>`:""}</dd></div>`).join(""):`<p class="small">No term matches \u201C${et(w)}\u201D.</p>`};c(""),he&&he.addEventListener("input",()=>c(he.value)),te.addEventListener("click",w=>{let T=w.target.closest("[data-go]");T&&tt(T.dataset.go)})}function M(c){let w=location.hash.replace(/^#/,"");if(w.startsWith("guide-")){let j=i.findIndex(K=>K.id===w.slice(6));if(j>=0)return it(j,c),!0}let[T,P]=w.split(/--|\//),W=n.findIndex(j=>j.id===T);return W<0?!1:(se(W,Math.max(0,n[W].variants.findIndex(j=>j.id===P)),c),!0)}return M(!0)||se(0,0,!0),window.addEventListener("hashchange",()=>M(!0)),{go:se,setStep:ne,setStop:Re,openGuide:it,play:D,stop:E,state:u,openSearch:Et,setGlass:ae,guides:i}}var Ki=matchMedia("(prefers-reduced-motion: reduce)").matches,O_=matchMedia("(pointer: coarse)").matches,k_=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,B_=(n,e)=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||e,Ih=[{id:"all",name:"Whole house"},{id:"roof",name:"Roof and attic",band:[de-.06,99],look:de+.6},{id:"upper",name:"Upper floor",band:[z-.5,de-.07],look:z+.4},{id:"main",name:"Main floor",band:[I-.04,z-.5],look:I+.4},{id:"basement",name:"Basement",band:[J-.3,I-.05],look:J+.6},{id:"ground",name:"Below ground",band:[-99,.02],look:-2.2}];function z_(n,e,t){let i;try{i=new Ao({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return null}if(!i.getContext())return null;let s=Math.min(window.devicePixelRatio||1,O_?1.75:2),r=s;i.setPixelRatio(r);let a=new $s,o=new en(34,1,.1,200),l=()=>{a.background=new Qe(B_("--night","#0b0c0e"))};l(),window.addEventListener("hause:palette",()=>requestAnimationFrame(l)),a.add(new ar(15134455,2764856,1.9));let h=new lr(16777215,2.2);h.position.set(6,12,9),a.add(h);let f=Bu();a.add(f.group);let u=new Po(o,e);u.enableDamping=!0,u.dampingFactor=.09,u.enablePan=!1,u.rotateSpeed=.7,u.zoomSpeed=.7,u.minDistance=3.5,u.maxDistance=46,u.minPolarAngle=.2,u.maxPolarAngle=Math.PI*.62,u.autoRotateSpeed=.55;let d={uTime:{value:0},uReveal:{value:99},uFocus:{value:-1},uDim:{value:.3},uScale:{value:60},uGain:{value:1}},m={uTime:d.uTime,uScale:d.uScale,uReveal:{value:99},uFocus:{value:-1},uDim:{value:.3},uGain:{value:.34}},_={target:[0,2.7,.2],az:.62,el:.32,dist:27.5},b=1,g=1,p=null,R=[],N=null,S=null,A=null,v=1,C=!0,y=!1,E=()=>{},D=()=>{},L={glassUser:!1,glassStep:!1,level:"all",slice:0,step:null},V=new Map;function X(te,he,M){let c=new Do,w=new No,T=new Uo,P=new Fo,W=[],j=[],K=[],ie=(re,Y)=>{Y&&Y.legend===!1||K.includes(re)||K.push(re)},ge=0,Pe=re=>(re>ge&&(ge=re),re||0),xe={pipe(re,Y,oe={}){ie(re,oe),oe.to&&ie(oe.to,oe),w.pipe(Y,oe.r||.04,Pe(oe.st),oe.speed==null?.6:oe.speed,ot[re].c,oe.to?ot[oe.to].c:null)},duct(re,Y,oe={}){ie(re,oe),oe.to&&ie(oe.to,oe),w.duct(Y,oe.w||.4,oe.h||.24,Pe(oe.st),oe.speed==null?.8:oe.speed,ot[re].c,oe.to?ot[oe.to].c:null)},wire(re,Y,oe={}){ie(re,oe),w.pipe(Y,oe.r||.018,Pe(oe.st),oe.speed==null?1.7:oe.speed,ot[re].c,null)},emit(re,Y){M||(ie(re,Y),Pe(Y.st),T.add({...Y,color:ot[re].c}))},box(re,Y,oe,pe){c.box(re,Y,oe,pe)},cyl(re,Y,oe,pe,ce){c.cyl(re,Y,oe,pe,ce)},glow(re,Y,oe){c.box(re,Y,oe,{glow:!0,edge:!1})},line(re,Y){c.line(re,Y)},heat(re,Y,oe,pe,ce,Ae){P.quad(re,Y,oe,pe,ce,Ae)},fan(re,Y,oe="y",pe=9){M||W.push({at:re,r:Y,axis:oe,speed:pe})},label(re,Y,oe=0,pe={}){j.push({text:re,at:Y,st:oe,key:!!pe.key})},note:ie};te.build(xe);let me=new tn,ke=c.build();me.add(ke),[w.build(he),T.build(he),P.build()].forEach(re=>re&&me.add(re));let Ve=new An({color:11121856,transparent:!0,opacity:.75,side:Zt,toneMapped:!1}),Je=new $n({color:9411238,toneMapped:!1}),k=W.map(re=>{let Y=new tn,oe=new Hi(re.r*.9,re.r*.34);for(let ce=0;ce<3;ce++){let Ae=new Ut(oe,Ve);Ae.rotation.x=-Math.PI/2;let Ce=new tn;Ae.position.x=re.r*.5,Ce.add(Ae),Ce.rotation.y=ce*Math.PI*2/3,Y.add(Ce)}Y.add(new Qs(new Lt().setFromPoints(Array.from({length:28},(ce,Ae)=>new B(Math.cos(Ae/28*Math.PI*2)*re.r,0,Math.sin(Ae/28*Math.PI*2)*re.r))),Je));let pe=new tn;return pe.position.set(re.at[0],re.at[1],re.at[2]),re.axis==="x"&&(pe.rotation.z=Math.PI/2),re.axis==="z"&&(pe.rotation.x=Math.PI/2),pe.add(Y),me.add(pe),{g:Y,speed:re.speed}});return{group:me,body:ke.userData.body||null,labels:j,kinds:K,maxSt:ge,spinners:k}}function U(te){te.traverse(he=>{he.geometry&&he.geometry.dispose(),he.material&&he.material.dispose()}),a.remove(te)}function q(){let te=L.glassUser||L.glassStep,he=p&&p.body&&p.body.material;!he||he.userData.glass===te||(he.userData.glass=te,he.transparent=te,he.opacity=te?.13:1,he.depthWrite=!te,he.needsUpdate=!0,p.body.renderOrder=te?2:0)}let ne=new qt(new B(0,1,0),0),ee=new qt(new B(0,-1,0),0),ue=new qt(new B(0,0,-1),0),Z={lo:-99,hi:99,z:99};function le(){let te=Ih.find(M=>M.id===L.level),he=[];Z={lo:-99,hi:99,z:99},te&&te.band&&(Z.lo=te.band[0],Z.hi=te.band[1],Z.lo>-90&&(ne.constant=-Z.lo,he.push(ne)),Z.hi<90&&(ee.constant=Z.hi,he.push(ee))),L.slice>.001&&(Z.z=4.7-L.slice*8.9,ue.constant=Z.z,he.push(ue)),i.clippingPlanes=he}let se=new B;function ze(te,he){se.set(he[0],he[1],he[2]).project(o);let M=se.z<1&&se.x>-1.1&&se.x<1.1&&se.y>-1.1&&se.y<1.1&&he[1]>=Z.lo-.4&&he[1]<=Z.hi+.4&&he[2]<=Z.z+.3;te.style.opacity=M?"":"0",te.style.pointerEvents=M?"":"none",M&&(te.style.transform=`translate3d(${((se.x+1)/2*b).toFixed(1)}px, ${((1-se.y)/2*g).toFixed(1)}px, 0)`)}function Re(te){if(t.textContent="",R=[],N=null,!!p&&(p.labels.filter(he=>te==null?he.key:he.st===te).forEach(he=>{let M=document.createElement(te==null?"button":"span");M.className="mdl-label"+(te==null?" is-link":""),M.textContent=he.text,te==null&&(M.type="button",M.tabIndex=-1,M.addEventListener("click",()=>D(he))),t.appendChild(M),R.push({el:M,at:he.at})}),te!=null&&p.steps[te]&&p.steps[te].at)){let he=document.createElement("i");he.className="mdl-marker",t.appendChild(he),N={el:he,at:p.steps[te].at}}}let it=new Mi,Ze=new B;function We(){return Ze.subVectors(o.position,u.target),it.setFromVector3(Ze),{target:u.target.toArray(),az:it.theta,el:Math.PI/2-it.phi,dist:it.radius}}function Q(te){u.target.set(te.target[0],te.target[1],te.target[2]),it.set(te.dist,Math.PI/2-te.el,te.az),Ze.setFromSpherical(it),o.position.copy(u.target).add(Ze),o.lookAt(u.target)}function ae(te,he=1100){let M=We(),c=te.az-M.az;c=((c+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;let w={target:te.target,az:M.az+c,el:te.el,dist:Math.min(u.maxDistance,Math.max(u.minDistance,te.dist))};if(Ki||he===0){Q(w),S=null;return}S={from:M,to:w,t0:performance.now(),ms:he}}let be=()=>{let te=Ih.find(he=>he.id===L.level);return te&&te.band?{target:[0,te.look,0],az:_.az,el:.95,dist:25*v}:{target:_.target,az:_.az,el:_.el,dist:_.dist*v}};function Oe(te){if(!te||!te.at){let w=be();ae({...w,az:We().az});return}let he=We(),M=te.dist||9,c=M>=16;ae({target:te.at,az:te.az==null?he.az:te.az,el:te.el==null?Math.max(.16,Math.min(.5,he.el)):te.el,dist:c?M*1.2*v:M*1.35*Math.max(1,v*.85)*(g<420?1.3:1)})}function ve(te){return p&&U(p.group),p=X(te,d,!1),p.steps=te.steps||[],a.add(p.group),f.setStrength(te.shell==null?1:te.shell),d.uFocus.value=-1,L.step=null,L.glassStep=!1,q(),Ki?(d.uReveal.value=99,A=null):(d.uReveal.value=0,A={from:0,to:p.maxSt+1,t0:performance.now(),ms:Math.min(3200,900+(p.maxSt+1)*420),done:99}),Re(null),Oe(null),{kinds:p.kinds.map(he=>({id:he,name:ot[he].n,color:"#"+ot[he].c.toString(16).padStart(6,"0")}))}}function Ke(te){if(!p)return;if(L.step=te,te==null){d.uFocus.value=-1,d.uReveal.value=99,A=null,L.glassStep=!1,q(),Re(null),Oe(null);return}let he=p.steps[te];if(!he)return;let M=he.st==null?te:he.st;d.uFocus.value=M;let c=d.uReveal.value>98?M:Math.min(d.uReveal.value,M);Ki?(d.uReveal.value=M+1,A=null):(d.uReveal.value=c,A={from:c,to:M+1,t0:performance.now(),ms:1300,done:M+1}),L.glassStep=!!he.inside,q(),Re(te),Oe(he)}function pt(te){if(!p)return-1;let he=(T,P)=>T.st==null?P:T.st,M=p.labels.find(T=>!T.key&&T.text===te.text);if(M){let T=p.steps.findIndex((P,W)=>he(P,W)===M.st);if(T>=0)return T}let c=-1,w=1e9;return p.steps.forEach((T,P)=>{if(!T.at||(T.dist||9)>=16)return;let W=Math.hypot(T.at[0]-te.at[0],T.at[1]-te.at[1],T.at[2]-te.at[2]);W<w&&(w=W,c=P)}),c}function tt(te,he){let M=V.get(te);M&&(U(M.group),V.delete(te));let c=Rh.find(w=>w.id===te);if(he&&c){let w=X(c,m,!0);w.group.renderOrder=-1,a.add(w.group),V.set(te,w)}}function Xe(){let te=n.getBoundingClientRect();b=Math.max(1,Math.round(te.width)),g=Math.max(1,Math.round(te.height)),i.setPixelRatio(r),i.setSize(b,g,!1),o.aspect=b/g,o.updateProjectionMatrix();let he=Math.max(1,1.18/o.aspect)*(g<420?1.06:1);if(Math.abs(he-v)>.01){let M=We();v=he,S||Q({...M,dist:Math.min(u.maxDistance,M.dist)})}d.uScale.value=g*r*.13}let lt=0;new ResizeObserver(()=>{clearTimeout(lt),lt=setTimeout(Xe,60)}).observe(n),Xe(),Q(be()),u.addEventListener("start",()=>{S=null,u.autoRotate=!1,E()}),new IntersectionObserver(te=>{C=te[0].isIntersecting},{threshold:0}).observe(n),e.addEventListener("webglcontextlost",te=>{te.preventDefault(),y=!0}),e.addEventListener("webglcontextrestored",()=>{y=!1,Xe()}),e.addEventListener("keydown",te=>{let he=We(),M=te.key,c=!0;if(M==="ArrowLeft")he.az-=.14;else if(M==="ArrowRight")he.az+=.14;else if(M==="ArrowUp")he.el=Math.min(1.3,he.el+.08);else if(M==="ArrowDown")he.el=Math.max(-.3,he.el-.08);else if(M==="+"||M==="=")he.dist=Math.max(u.minDistance,he.dist*.88);else if(M==="-"||M==="_")he.dist=Math.min(u.maxDistance,he.dist/.88);else if(M==="Home"){ae(be()),te.preventDefault(),te.stopPropagation();return}else c=!1;c&&(S=null,u.autoRotate=!1,Q(he),te.preventDefault(),te.stopPropagation(),E())});let je=0,mt=performance.now(),bt=0,Et=0,ft=0;function At(te){if(te>.25||(bt+=te,Et++,Et<45))return;let he=bt/Et;bt=0,Et=0,he>.03&&r>.76?(r=Math.max(.75,r-.25),ft=0,Xe()):he<.0135&&r<s?++ft>=4&&(r=Math.min(s,r+.25),ft=0,Xe()):ft=0}function O(){requestAnimationFrame(O);let te=performance.now(),he=(te-mt)/1e3,M=Math.min(.05,he);if(mt=te,!(!C||document.hidden||y)){if(At(he),je=(je+M*(Ki?.25:1))%3600,d.uTime.value=je,A){let c=Math.min(1,(te-A.t0)/A.ms);d.uReveal.value=A.from+(A.to-A.from)*c,c>=1&&(d.uReveal.value=A.done,A=null)}if(S){let c=Math.min(1,(te-S.t0)/S.ms),w=k_(c),T=S.from,P=S.to;Q({target:[T.target[0]+(P.target[0]-T.target[0])*w,T.target[1]+(P.target[1]-T.target[1])*w,T.target[2]+(P.target[2]-T.target[2])*w],az:T.az+(P.az-T.az)*w,el:T.el+(P.el-T.el)*w,dist:T.dist+(P.dist-T.dist)*w}),c>=1&&(S=null)}else u.update();p&&p.spinners.forEach(c=>{c.g.rotation.y+=M*c.speed*(Ki?.2:1)}),i.render(a,o),R.forEach(c=>ze(c.el,c.at)),N&&ze(N.el,N.at)}}return requestAnimationFrame(O),{select:ve,step:Ke,stepForLabel:pt,setOverlay:tt,home(){ae(be())},spin(te){u.autoRotate=!!te&&!Ki},showLabels(te){t.hidden=!te},setGlass(te){L.glassUser=!!te,q()},setLevel(te){L.level=te,le();let he=be();ae({...he,az:We().az})},setSlice(te){L.slice=Math.max(0,Math.min(1,te)),le()},onUser(te){E=te},onLabel(te){D=te},debug:{camera:o,controls:u,uniforms:d,scene:a,pose:We,renderer:i,state:L,ratio:()=>r,overlays:V}}}function cd(){let n=document.getElementById("mdlStage"),e=document.getElementById("mdlCanvas"),t=document.getElementById("mdlLabels");if(!n)return;let i=null;try{i=z_(n,e,t)}catch(s){console.error(s),i=null}document.documentElement.classList.add(i?"has-model":"no-model"),window.HAUSE_MODEL={engine:i,systems:Wo,guides:Ch,ui:hd({systems:Wo,layers:Rh,levels:Ih,guides:Ch,glossary:od,engine:i,reduce:Ki})}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",cd):cd();})();
