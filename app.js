var am=0,Yh=1,cm=2;var Js=1,lm=2,Jr=3,Ls=0,En=1,ei=2,js=0,Ds=1,jr=2,Kh=3,Zh=4,um=5;var Qs=100,hm=101,dm=102,fm=103,pm=104,mm=200,gm=201,ym=202,vm=203,Jh=204,jh=205,xm=206,bm=207,_m=208,Sm=209,Mm=210,wm=211,Em=212,Tm=213,Am=214,Ic=0,Lc=1,Dc=2,kr=3,Nc=4,Uc=5,kc=6,Bc=7,Qh=0,Rm=1,Cm=2,ki=0,ed=1,td=2,nd=3,pa=4,id=5,sd=6,rd=7;var od=300,er=301,Qr=302,al=303,cl=304,Br=1e3,Di=1001,Fc=1002,bn=1003,Pm=1004;var ma=1005;var zn=1006,ll=1007;var as=1008;var qn=1009,ad=1010,cd=1011,eo=1012,ul=1013,Mi=1014,ui=1015,wi=1016,hl=1017,dl=1018,tr=1020,ld=35902,ud=35899,hd=1021,dd=1022,Ei=1023,is=1026,cs=1027,fl=1028,pl=1029,Ns=1030,ml=1031;var gl=1033,ga=33776,ya=33777,va=33778,xa=33779,yl=35840,vl=35841,xl=35842,bl=35843,_l=36196,Sl=37492,Ml=37496,wl=37488,El=37489,ba=37490,Tl=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,kl=37817,Bl=37818,Fl=37819,Ol=37820,zl=37821,Hl=36492,Gl=36494,Vl=36495,Wl=36283,Xl=36284,_a=36285,ql=36286;var qo=2300,Oc=2301,Rc=2302,Hh=2303,Gh=2400,Vh=2401,Wh=2402;var Im=3200;var $l=0,Lm=1,ls="",Cn="srgb",$o="srgb-linear",Yo="linear",Yt="srgb";var Cc=7680;var Dm=519,Nm=512,Um=513,km=514,fd=515,Bm=516,Fm=517,pd=518,md=519,Om=35044;var gd="300 es",ai=2e3,Fr=2001;function cx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=Or("canvas");return i.style.display="block",i}var Np={},zr=null;function yd(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function Hm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function St(...i){i=Hm(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=Hm(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Vo(...i){let e=i.join(" ");e in Np||(Np[e]=!0,St(...i))}function Gm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vm={[Ic]:Ic,[Dc]:kc,[Nc]:Nc,[kr]:Uc,[Lc]:Lc,[kc]:Dc,[Bc]:Bc,[Uc]:kr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Up=1234567,Wo=Math.PI/180,Hr=180/Math.PI;function to(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function vd(i,e){return(i%e+e)%e}function ux(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hx(i,e,t){return i!==e?(t-i)/(e-i):0}function Xo(i,e,t){return(1-t)*i+t*e}function dx(i,e,t,n){return Xo(i,e,1-Math.exp(-t*n))}function fx(i,e=1){return e-Math.abs(vd(i,e*2)-e)}function px(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yx(i,e){return i+Math.random()*(e-i)}function vx(i){return i*(.5-Math.random())}function xx(i){i!==void 0&&(Up=i);let e=Up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bx(i){return i*Wo}function _x(i){return i*Hr}function Sx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*u,a*c);break;default:St("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(i,e){if(e.constructor===Float32Array)return i;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xm(i,e){if(e.constructor===Float32Array)return i;let t=bd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nr={DEG2RAD:Wo,RAD2DEG:Hr,generateUUID:to,clamp:zt,euclideanModulo:vd,mapLinear:ux,inverseLerp:hx,lerp:Xo,damp:dx,pingpong:fx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:yx,randFloatSpread:vx,seededRandom:xx,degToRad:bx,radToDeg:_x,isPowerOfTwo:Sx,ceilPowerOfTwo:Mx,floorPowerOfTwo:xd,setQuaternionFromProperEuler:wx,normalize:Xm,denormalize:Wm},Ed=class Ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ed.prototype.isVector2=!0;var Ut=Ed,Xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==h||c!==f||u!==p){let y=l*h+c*f+u*p+d*_;y<0&&(h=-h,f=-f,p=-p,_=-_,y=-y);let g=1-a;if(y<.9995){let x=Math.acos(y),T=Math.sin(x);g=Math.sin(g*x)/T,a=Math.sin(a*x)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:St("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var ne=Td,_h=new ne,kp=new Xn,Ad=class Ad{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=s[0],y=s[3],g=s[6],x=s[1],T=s[4],M=s[7],R=s[2],w=s[5],m=s[8];return r[0]=o*_+a*x+l*R,r[3]=o*y+a*T+l*w,r[6]=o*g+a*M+l*m,r[1]=c*_+u*x+d*R,r[4]=c*y+u*T+d*w,r[7]=c*g+u*M+d*m,r[2]=h*_+f*x+p*R,r[5]=h*y+f*T+p*w,r[8]=h*g+f*M+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return Vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return Vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ad.prototype.isMatrix3=!0;var Rt=Ad,Sh=new Rt,Bp=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Yt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Yt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:e,whitePoint:n,transfer:Yo,toXYZ:Bp,fromXYZ:Fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:n,transfer:Yt,toXYZ:Bp,fromXYZ:Fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}var Ot=Ex();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Or("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return St("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tx=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(St("Texture: Unable to serialize Texture."),{})}var Ax=0,wh=new ne,Hn=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=zn,o=as,a=Ei,l=qn,c=i.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=to(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){St(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){St(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Br:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Br:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=od;Hn.DEFAULT_ANISOTROPY=1;var Rd=class Rd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],y=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-y)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+y)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,R=(g+1)/2,w=(u+h)/4,m=(d+_)/4,v=(p+y)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=m/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=v/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=m/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((y-p)*(y-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(y-p)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rd.prototype.isVector4=!0;var tn=Rd,Hc=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ol=class ol{constructor(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,y)}set(e,t,n,s,r,o,a,l,c,u,d,h,f,p,_,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rx,e,Cx)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),xs.crossVectors(n,Zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),xs.crossVectors(n,Zn)),xs.normalize(),ac.crossVectors(Zn,xs),s[0]=xs.x,s[4]=ac.x,s[8]=Zn.x,s[1]=xs.y,s[5]=ac.y,s[9]=Zn.y,s[2]=xs.z,s[6]=ac.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],y=n[10],g=n[14],x=n[3],T=n[7],M=n[11],R=n[15],w=s[0],m=s[4],v=s[8],A=s[12],E=s[1],I=s[5],N=s[9],U=s[13],D=s[2],O=s[6],B=s[10],z=s[14],Y=s[3],H=s[7],K=s[11],he=s[15];return r[0]=o*w+a*E+l*D+c*Y,r[4]=o*m+a*I+l*O+c*H,r[8]=o*v+a*N+l*B+c*K,r[12]=o*A+a*U+l*z+c*he,r[1]=u*w+d*E+h*D+f*Y,r[5]=u*m+d*I+h*O+f*H,r[9]=u*v+d*N+h*B+f*K,r[13]=u*A+d*U+h*z+f*he,r[2]=p*w+_*E+y*D+g*Y,r[6]=p*m+_*I+y*O+g*H,r[10]=p*v+_*N+y*B+g*K,r[14]=p*A+_*U+y*z+g*he,r[3]=x*w+T*E+M*D+R*Y,r[7]=x*m+T*I+M*O+R*H,r[11]=x*v+T*N+M*B+R*K,r[15]=x*A+T*U+M*z+R*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],y=e[11],g=e[15],x=l*f-c*h,T=a*f-c*d,M=a*h-l*d,R=o*f-c*u,w=o*h-l*u,m=o*d-a*u;return t*(_*x-y*T+g*M)-n*(p*x-y*R+g*w)+s*(p*T-_*R+g*m)-r*(p*M-_*w+y*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],y=e[14],g=e[15],x=t*a-n*o,T=t*l-s*o,M=t*c-r*o,R=n*l-s*a,w=n*c-r*a,m=s*c-r*l,v=u*_-d*p,A=u*y-h*p,E=u*g-f*p,I=d*y-h*_,N=d*g-f*_,U=h*g-f*y,D=x*U-T*N+M*I+R*E-w*A+m*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return e[0]=(a*U-l*N+c*I)*O,e[1]=(s*N-n*U-r*I)*O,e[2]=(_*m-y*w+g*R)*O,e[3]=(h*w-d*m-f*R)*O,e[4]=(l*E-o*U-c*A)*O,e[5]=(t*U-s*E+r*A)*O,e[6]=(y*M-p*m-g*T)*O,e[7]=(u*m-h*M+f*T)*O,e[8]=(o*N-a*E+c*v)*O,e[9]=(n*E-t*N-r*v)*O,e[10]=(p*w-_*M+g*x)*O,e[11]=(d*M-u*w-f*x)*O,e[12]=(a*A-o*I-l*v)*O,e[13]=(t*I-n*A+s*v)*O,e[14]=(_*T-p*R-y*x)*O,e[15]=(u*R-d*T+h*x)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,_=o*u,y=o*d,g=a*d,x=l*c,T=l*u,M=l*d,R=n.x,w=n.y,m=n.z;return s[0]=(1-(_+g))*R,s[1]=(f+M)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(h+g))*w,s[6]=(y+x)*w,s[7]=0,s[8]=(p+T)*m,s[9]=(y-x)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ol.prototype.isMatrix4=!0;var Ht=ol,_r=new ne,xi=new Ht,Rx=new ne(0,0,0),Cx=new ne(1,1,1),xs=new ne,ac=new ne,Zn=new ne,Op=new Ht,zp=new Xn,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:St("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zp.setFromEuler(this),this.setFromQuaternion(zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Px=0,Hp=new ne,Sr=new Xn,Ji=new Ht,cc=new ne,Bo=new ne,Ix=new ne,Lx=new Xn,Gp=new ne(1,0,0),Vp=new ne(0,1,0),Wp=new ne(0,0,1),Xp={type:"added"},Dx={type:"removed"},Mr={type:"childadded",child:null},Eh={type:"childremoved",child:null},In=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new ci,n=new Xn,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Rt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Gp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cc.copy(e):cc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Bo,cc,this.up):Ji.lookAt(cc,Bo,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dx),Eh.child=e,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,Lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new ne(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let y=t.getJointPose(_,n),g=this._getHandJoint(c,_);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},lc={h:0,s:0,l:0};function Th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ot.workingColorSpace){if(e=vd(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&St("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:St("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);St("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=qm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):St("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Ot.workingToColorSpace(Rn.copy(this),e),Math.round(zt(Rn.r*255,0,255))*65536+Math.round(zt(Rn.g*255,0,255))*256+Math.round(zt(Rn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Cn){Ot.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(lc);let n=Xo(bs.h,lc.h,t),s=Xo(bs.s,lc.s,t),r=Xo(bs.l,lc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Ct;Ct.NAMES=qm;var Jo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new ne,ji=new ne,Ah=new ne,Qi=new ne,wr=new ne,Er=new ne,qp=new ne,Rh=new ne,Ch=new ne,Ph=new ne,Ih=new tn,Lh=new tn,Dh=new tn,ws=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),ji.subVectors(n,t),Ah.subVectors(e,t);let o=bi.dot(bi),a=bi.dot(ji),l=bi.dot(Ah),c=ji.dot(ji),u=ji.dot(Ah),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ih.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),ji.subVectors(e,t),bi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),bi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Er.subVectors(r,n),Rh.subVectors(e,n);let l=wr.dot(Rh),c=Er.dot(Rh);if(l<=0&&c<=0)return t.copy(n);Ch.subVectors(e,s);let u=wr.dot(Ch),d=Er.dot(Ch);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(wr,o);Ph.subVectors(e,r);let f=wr.dot(Ph),p=Er.dot(Ph);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Er,a);let y=u*p-f*d;if(y<=0&&d-u>=0&&f-p>=0)return qp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(qp,a);let g=1/(y+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(wr,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),hc.subVectors(this.max,Fo),Tr.subVectors(e.a,Fo),Ar.subVectors(e.b,Fo),Rr.subVectors(e.c,Fo),_s.subVectors(Ar,Tr),Ss.subVectors(Rr,Ar),qs.subVectors(Tr,Rr);let t=[0,-_s.z,_s.y,0,-Ss.z,Ss.y,0,-qs.z,qs.y,_s.z,0,-_s.x,Ss.z,0,-Ss.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-Ss.y,Ss.x,0,-qs.y,qs.x,0];return!Nh(t,Tr,Ar,Rr,hc)||(t=[1,0,0,0,1,0,0,0,1],!Nh(t,Tr,Ar,Rr,hc))?!1:(dc.crossVectors(_s,Ss),t=[dc.x,dc.y,dc.z],Nh(t,Tr,Ar,Rr,hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],_i=new ne,uc=new Ui,Tr=new ne,Ar=new ne,Rr=new ne,_s=new ne,Ss=new ne,qs=new ne,Fo=new ne,hc=new ne,dc=new ne,$s=new ne;function Nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var cn=new ne,fc=new Ut,Ux=0,Pn=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Om,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?bd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xm(e,this.array)}};var jo=class extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qo=class extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=new Ui,Oo=new ne,Uh=new ne,Es=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(Uh)),this.expandByPoint(Oo.copy(e.center).sub(Uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bx=0,oi=new Ht,kh=new In,Cr=new ne,Jn=new Ui,zo=new Ui,xn=new ne,wn=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cx(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return kh.lookAt(e),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&St("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Jn.min,zo.min),Jn.expandByPoint(xn),xn.addVectors(Jn.max,zo.max),Jn.expandByPoint(xn)):(Jn.expandByPoint(zo.min),Jn.expandByPoint(zo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),xn.add(Cr)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new ne,l[A]=new ne;let u=new ne,d=new ne,h=new ne,f=new Ut,p=new Ut,_=new Ut,y=new ne,g=new ne;function x(A,E,I){c[A]=c[E]=c[I]=1,u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(y.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(N),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),a[A].add(y),a[E].add(y),a[I].add(y),l[A].add(g),l[E].add(g),l[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,E=T.length;A<E;++A){let I=T[A],N=I.start,U=I.count;for(let D=N,O=N+U;D<O;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new ne,R=new ne,w=new ne,m=new ne;function v(A){w.fromBufferAttribute(s,A),m.copy(w);let E=a[A];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),R.crossVectors(m,E);let N=R.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,E=n.count;A<E;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new ne,r=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,d=new ne;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),y=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,y),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,y=l.length;_<y;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Pn(h,u,d)}if(this.index===null)return St("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bh=new ne,Fx=new ne,Ox=new Rt,Si=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bh.subVectors(n,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ox.getNormalMatrix(e),s=this.coplanarPoint(Bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zx=0,Ts=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=to(),this.name="",this.type="Material",this.blending=Ds,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=jh,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){St(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){St(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new ne,Fh=new ne,pc=new ne,mc=new ne,Vc=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fh.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=mc.dot(this.direction),l=-mc.dot(pc),c=mc.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fh).addScaledVector(pc,h),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,y=t.z-o.z,g=n.x-o.x,x=n.y-o.y,T=n.z-o.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(u),m,v,A,E,I,N,U,D,O,B,z,Y;if(M>=R&&M>=w?(A=l,N=d,O=p,Y=g,l>=0?(m=c,v=u,E=h,I=f,U=_,D=y,B=x,z=T):(m=u,v=c,E=f,I=h,U=y,D=_,B=T,z=x)):R>=w?(A=c,N=h,O=_,Y=x,c>=0?(m=u,v=l,E=f,I=d,U=y,D=p,B=T,z=g):(m=l,v=u,E=d,I=f,U=p,D=y,B=g,z=T)):(A=u,N=f,O=y,Y=T,u>=0?(m=l,v=c,E=d,I=h,U=p,D=_,B=g,z=x):(m=c,v=l,E=h,I=d,U=_,D=p,B=x,z=g)),A===0)return null;let H=m/A,K=v/A,he=1/A,Me=E-H*N,Xe=I-K*N,de=U-H*O,Ne=D-K*O,ze=B-H*Y,Be=z-K*Y,De=ze*Ne-Be*de,Je=Me*Be-Xe*ze,se=de*Xe-Ne*Me;if(s){if(De<0||Je<0||se<0)return null}else if((De<0||Je<0||se<0)&&(De>0||Je>0||se>0))return null;let ve=De+Je+se;if(ve===0)return null;let _e=he*(De*N+Je*O+se*Y);return(ve>0?_e<0:_e>0)?null:this.at(_e/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$p=new Ht,Ys=new Vc,gc=new Es,Yp=new ne,yc=new ne,vc=new ne,xc=new ne,Oh=new ne,bc=new ne,Kp=new ne,_c=new ne,It=class extends In{constructor(e=new wn,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Oh.fromBufferAttribute(d,e),o?bc.addScaledVector(Oh,u):bc.addScaledVector(Oh.sub(t),u))}t.add(bc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(gc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(gc,Yp)===null||Ys.origin.distanceToSquared(Yp)>(e.far-e.near)**2))&&($p.copy(r).invert(),Ys.copy(e.ray).applyMatrix4($p),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let y=h[p],g=o[y.materialIndex],x=Math.max(y.start,f.start),T=Math.min(a.count,Math.min(y.start+y.count,f.start+f.count));for(let M=x,R=T;M<R;M+=3){let w=a.getX(M),m=a.getX(M+1),v=a.getX(M+2);s=Sc(this,g,e,n,c,u,d,w,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let y=p,g=_;y<g;y+=3){let x=a.getX(y),T=a.getX(y+1),M=a.getX(y+2);s=Sc(this,o,e,n,c,u,d,x,T,M),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let y=h[p],g=o[y.materialIndex],x=Math.max(y.start,f.start),T=Math.min(l.count,Math.min(y.start+y.count,f.start+f.count));for(let M=x,R=T;M<R;M+=3){let w=M,m=M+1,v=M+2;s=Sc(this,g,e,n,c,u,d,w,m,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let y=p,g=_;y<g;y+=3){let x=y,T=y+1,M=y+2;s=Sc(this,o,e,n,c,u,d,x,T,M),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Hx(i,e,t,n,s,r,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ls,a),l===null)return null;_c.copy(a),_c.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_c);return c<t.near||c>t.far?null:{distance:c,point:_c.clone(),object:i}}function Sc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,yc),i.getVertexPosition(l,vc),i.getVertexPosition(c,xc);let u=Hx(i,e,t,n,yc,vc,xc,Kp);if(u){let d=new ne;ws.getBarycoord(Kp,yc,vc,xc,d),s&&(u.uv=ws.getInterpolatedAttribute(s,a,l,c,d,new Ut)),r&&(u.uv1=ws.getInterpolatedAttribute(r,a,l,c,d,new Ut)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,l,c,d,new ne),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new ne,materialIndex:0};ws.getNormal(yc,vc,xc,h.normal),u.face=h,u.barycoord=d}return u}var ea=class extends Hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=bn,u=bn,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Ht,Zp=new Ht,Mc=[],Jp=new Ui,Gx=new Ht,Ho=new It,Go=new Es,Zs=class extends It{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Jp.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Go.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),e.ray.intersectsSphere(Go)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Zp.multiplyMatrices(n,Pr),Ho.matrixWorld=Zp,Ho.raycast(e,Mc);for(let o=0,a=Mc.length;o<a;o++){let l=Mc[o];l.instanceId=r,l.object=this,t.push(l)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,fl,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new Es,Vx=new Ut(.5,.5),wc=new ne,As=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],_=r[9],y=r[10],g=r[11],x=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,f-u,g-p,R-x).normalize(),s[1].setComponents(c+o,f+u,g+p,R+x).normalize(),s[2].setComponents(c+a,f+d,g+_,R+T).normalize(),s[3].setComponents(c-a,f-d,g-_,R-T).normalize(),n)s[4].setComponents(l,h,y,M).normalize(),s[5].setComponents(c-l,f-h,g-y,R-M).normalize();else if(s[4].setComponents(c-l,f-h,g-y,R-M).normalize(),t===ai)s[5].setComponents(c+l,f+h,g+y,R+M).normalize();else if(t===Fr)s[5].setComponents(l,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Vx.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wc.x=s.normal.x>0?e.max.x:e.min.x,wc.y=s.normal.y>0?e.max.y:e.min.y,wc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jp=new Ht,Wc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(jp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ta=class extends Hn{constructor(e=[],t=er,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ss=class extends Hn{constructor(e,t,n=Mi,s,r,o,a=bn,l=bn,c,u=is,d=1){if(u!==is&&u!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},na=class extends ss{constructor(e,t=Mi,n=er,s,r,o=bn,a=bn,l,c=is){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends wn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function p(_,y,g,x,T,M,R,w,m,v,A){let E=M/m,I=R/v,N=M/2,U=R/2,D=w/2,O=m+1,B=v+1,z=0,Y=0,H=new ne;for(let K=0;K<B;K++){let he=K*I-U;for(let Me=0;Me<O;Me++){let Xe=Me*E-N;H[_]=Xe*x,H[y]=he*T,H[g]=D,c.push(H.x,H.y,H.z),H[_]=0,H[y]=0,H[g]=w>0?1:-1,u.push(H.x,H.y,H.z),d.push(Me/m),d.push(1-K/v),z+=1}}for(let K=0;K<v;K++)for(let he=0;he<m;he++){let Me=h+he+O*K,Xe=h+he+O*(K+1),de=h+(he+1)+O*(K+1),Ne=h+(he+1)+O*K;l.push(Me,Xe,Ne),l.push(Xe,de,Ne),Y+=6}a.addGroup(f,Y,A),f+=Y,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var li=class i extends wn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,_=[],y=n/2,g=0;x(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function x(){let M=new ne,R=new ne,w=0,m=(t-e)/n;for(let v=0;v<=r;v++){let A=[],E=v/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,D=U*l+a,O=Math.sin(D),B=Math.cos(D);R.x=I*O,R.y=-E*n+y,R.z=I*B,d.push(R.x,R.y,R.z),M.set(O,m,B).normalize(),h.push(M.x,M.y,M.z),f.push(U,1-E),A.push(p++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let E=_[A][v],I=_[A+1][v],N=_[A+1][v+1],U=_[A][v+1];(e>0||A!==0)&&(u.push(E,I,U),w+=3),(t>0||A!==r-1)&&(u.push(I,N,U),w+=3)}c.addGroup(g,w,0),g+=w}function T(M){let R=p,w=new Ut,m=new ne,v=0,A=M===!0?e:t,E=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,y*E,0),h.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=s;N++){let D=N/s*l+a,O=Math.cos(D),B=Math.sin(D);m.x=A*B,m.y=y*E,m.z=A*O,d.push(m.x,m.y,m.z),h.push(0,E,0),w.x=O*.5+.5,w.y=B*.5*E+.5,f.push(w.x,w.y),p++}for(let N=0;N<s;N++){let U=R+N,D=I+N;M===!0?u.push(D,D+1,U):u.push(D+1,D,U),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rs=class i extends li{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends wn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let T=new ne,M=new ne,R=new ne;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],M),f(t[w+2],R),l(T,M,R,x)}function l(x,T,M,R){let w=R+1,m=[];for(let v=0;v<=w;v++){m[v]=[];let A=x.clone().lerp(M,v/w),E=T.clone().lerp(M,v/w),I=w-v;for(let N=0;N<=I;N++)N===0&&v===w?m[v][N]=A:m[v][N]=A.clone().lerp(E,N/I)}for(let v=0;v<w;v++)for(let A=0;A<2*(w-v)-1;A++){let E=Math.floor(A/2);A%2===0?(h(m[v][E+1]),h(m[v+1][E]),h(m[v][E])):(h(m[v][E+1]),h(m[v+1][E+1]),h(m[v+1][E]))}}function c(x){let T=new ne;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(x),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let x=new ne;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let M=y(x)/2/Math.PI+.5,R=g(x)/Math.PI+.5;o.push(M,1-R)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let T=o[x+0],M=o[x+2],R=o[x+4],w=Math.max(T,M,R),m=Math.min(T,M,R);w>.9&&m<.1&&(T<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,T){let M=x*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function p(){let x=new ne,T=new ne,M=new ne,R=new ne,w=new Ut,m=new Ut,v=new Ut;for(let A=0,E=0;A<r.length;A+=9,E+=6){x.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),w.set(o[E+0],o[E+1]),m.set(o[E+2],o[E+3]),v.set(o[E+4],o[E+5]),R.copy(x).add(T).add(M).divideScalar(3);let I=y(R);_(w,E+0,x,I),_(m,E+2,T,I),_(v,E+4,M,I)}}function _(x,T,M,R){R<0&&x.x===1&&(o[T]=x.x-1),M.x===0&&M.z===0&&(o[T]=R/2/Math.PI+.5)}function y(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},sa=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var rs=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ra=class i extends qr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},os=class i extends wn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],y=[];for(let g=0;g<u;g++){let x=g*h-o;for(let T=0;T<c;T++){let M=T*d-r;p.push(M,-x,0),_.push(0,0,1),y.push(T/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let T=x+c*g,M=x+c*(g+1),R=x+1+c*(g+1),w=x+1+c*g;f.push(T,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$r=class i extends wn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new ne,p=new Ut;for(let _=0;_<=s;_++){for(let y=0;y<=n;y++){let g=r+y/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let _=0;_<s;_++){let y=_*(n+1);for(let g=0;g<n;g++){let x=g+y,T=x,M=x+n+1,R=x+n+2,w=x+1;a.push(T,M,w),a.push(M,R,w)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Yr=class i extends wn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new ne,h=new ne,f=[],p=[],_=[],y=[];for(let g=0;g<=n;g++){let x=[],T=g/n,M=o+T*a,R=e*Math.cos(M),w=Math.sqrt(e*e-R*R),m=0;g===0&&o===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let A=v/t,E=s+A*r;d.x=-w*Math.cos(E),d.y=R,d.z=w*Math.sin(E),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),y.push(A+m,1-T),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let T=u[g][x+1],M=u[g][x],R=u[g+1][x],w=u[g+1][x+1];(g!==0||o>0)&&f.push(T,M,w),(g!==n-1||l<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oa=class i extends wn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new ne,f=new ne,p=new ne;for(let _=0;_<=n;_++){let y=o+_/n*a;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(e+t*Math.cos(y))*Math.cos(x),f.y=(e+t*Math.cos(y))*Math.sin(x),f.z=t*Math.sin(y),c.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let y=1;y<=s;y++){let g=(s+1)*_+y-1,x=(s+1)*(_-1)+y-1,T=(s+1)*(_-1)+y,M=(s+1)*_+y;l.push(g,x,M),l.push(x,T,M)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qp(s))s.isRenderTargetTexture?(St("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var no={clone:ir,merge:Ln},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xc=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qc=class extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,a=2*t-n;break;case Wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=e,l=2*n-t;break;case Wh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,y=_*p,g=-h*y+2*h*_-h*p,x=(1+h)*y+(-1.5-2*h)*_+(-.5+h)*p+1,T=(-1-f)*y+(1.5+f)*_+.5*p,M=f*y-f*_;for(let R=0;R!==a;++R)r[R]=g*o[u+R]+x*o[c+R]+T*o[l+R]+M*o[d+R];return r}},Kc=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},Zc=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jc=class extends Cs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let y=0;y!==a;++y)r[y]=o[c+y]*_+o[l+y]*p;return r}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],y=o[l+p],g=f*h+p*2,x=d[g],T=d[g+1],M=e*h+p*2,R=u[M],w=u[M+1],m=Yx(n,t,x,R,s);r[p]=$m(m,_,T,w,y)}return r}};function $m(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $x(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=$m(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$x(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ec(e.settings)&&(n.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case Oc:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return St("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Oc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ec(this.settings)&&(em(this.settings.inTangents,e),em(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ec(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Et("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Et("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&lx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Et("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function em(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Oc;var Ps=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=qo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};jc.prototype.ValueTypeName="color";var Qc=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Qc.prototype.ValueTypeName="number";var el=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},aa=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Qn{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=qo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="vector";var Pc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(nm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!nm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ym=new nl,Kr=class{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new WeakMap,il=class extends Kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Lr.get(o);d===void 0&&(d=[],Lr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Or("img");function l(){u(),t&&t(this);let d=Lr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Pc.remove(`image:${e}`);let h=Lr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ca=class extends Kr{constructor(e){super(e)}load(e,t,n,s){let r=new Hn,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},la=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ua=class extends la{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zh=new Ht,im=new ne,sm=new ne,sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;im.setFromMatrixPosition(e.matrixWorld),t.position.copy(im),sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new ne,Ac=new Xn,Li=new ne,ha=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,Ac,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Tc,Ac,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new ne,rm=new Ut,om=new Ut,On=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,rm,om),t.subVectors(om,rm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var da=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends sl{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Dr=-90,Nr=1,Zr=class extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Dr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new On(Dr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new On(Dr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new On(Dr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new On(Dr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new On(Dr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sd="\\[\\]\\.:\\/",Kx=new RegExp("["+Sd+"]","g"),Md="[^"+Sd+"]",Zx="[^"+Sd.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",Md),jx=/(WCOD+)?/.source.replace("WCOD",Zx),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),eb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),tb=new RegExp("^"+Jx+jx+Qx+eb+"$"),nb=["material","materials","bones","map"],qh=class{constructor(e,t,n){let s=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(e){let t=tb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){St("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=qh;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yA=new Float32Array(1);var Cd=class Cd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Cd.prototype.isMatrix2=!0;var $h=Cd;function wd(i,e,t,n){let s=ib(n);switch(t){case hd:return i*e;case fl:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case dd:return i*e*3/s.components*s.byteLength;case Ei:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case ga:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case Sl:case wl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:case ba:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ib(i){switch(i){case qn:case ad:return{byteLength:1,components:1};case eo:case cd:case wi:return{byteLength:2,components:1};case hl:case dl:return{byteLength:2,components:4};case Mi:case ul:case ui:return{byteLength:4,components:1};case ld:case ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?St("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ub(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,db=`#ifdef USE_ALPHAHASH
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
#endif`,fb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xb=`#ifdef USE_BATCHING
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
#endif`,bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nb=`#define PI 3.141592653589793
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
} // validated`,Ub=`vec3 transformedNormal = objectNormal;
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
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,c_=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,l_=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,eS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,lS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hS=`uniform sampler2D t2D;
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
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gS=`#include <common>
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
}`,yS=`#if DEPTH_PACKING == 3200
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
}`,vS=`#define DISTANCE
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
}`,xS=`#define DISTANCE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_S=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,MS=`uniform vec3 diffuse;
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
}`,wS=`#include <common>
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
}`,ES=`uniform vec3 diffuse;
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
}`,TS=`#define LAMBERT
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
}`,AS=`#define LAMBERT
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
}`,RS=`#define MATCAP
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
}`,CS=`#define MATCAP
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
}`,PS=`#define NORMAL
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
}`,IS=`#define NORMAL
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
}`,LS=`#define PHONG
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
}`,DS=`#define PHONG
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
}`,NS=`#define STANDARD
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
}`,US=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,kS=`#define TOON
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
}`,BS=`#define TOON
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
}`,FS=`uniform float size;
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
}`,OS=`uniform vec3 diffuse;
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
}`,zS=`#include <common>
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
}`,HS=`uniform vec3 color;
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
}`,GS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:hb,alphahash_pars_fragment:db,alphamap_fragment:fb,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:yb,aomap_pars_fragment:vb,batching_pars_vertex:xb,batching_vertex:bb,begin_vertex:_b,beginnormal_vertex:Sb,bsdfs:Mb,iridescence_fragment:wb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Rb,clipping_planes_vertex:Cb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:Lb,color_vertex:Db,common:Nb,defaultnormal_vertex:Ub,displacementmap_pars_vertex:kb,displacementmap_vertex:Bb,emissivemap_fragment:Fb,emissivemap_pars_fragment:Ob,colorspace_fragment:zb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:Wb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:n_,envmap_vertex:qb,fog_vertex:$b,fog_pars_vertex:Yb,fog_fragment:Kb,fog_pars_fragment:Zb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:jb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:e_,lights_pars_begin:t_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:a_,lights_physical_pars_fragment:c_,lights_fragment_begin:l_,lights_fragment_maps:u_,lights_fragment_end:h_,lightprobes_pars_fragment:d_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:y_,map_pars_fragment:v_,map_particle_fragment:x_,map_particle_pars_fragment:b_,metalnessmap_fragment:__,metalnessmap_pars_fragment:S_,morphinstance_vertex:M_,morphcolor_vertex:w_,morphnormal_vertex:E_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:P_,normal_pars_vertex:I_,normal_vertex:L_,normalmap_pars_fragment:D_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:B_,opaque_fragment:F_,packing:O_,premultiplied_alpha_fragment:z_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:V_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:q_,shadowmap_pars_vertex:$_,shadowmap_vertex:Y_,shadowmask_pars_fragment:K_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:j_,skinnormal_vertex:Q_,specularmap_fragment:eS,specularmap_pars_fragment:tS,tonemapping_fragment:nS,tonemapping_pars_fragment:iS,transmission_fragment:sS,transmission_pars_fragment:rS,uv_pars_fragment:oS,uv_pars_vertex:aS,uv_vertex:cS,worldpos_vertex:lS,background_vert:uS,background_frag:hS,backgroundCube_vert:dS,backgroundCube_frag:fS,cube_vert:pS,cube_frag:mS,depth_vert:gS,depth_frag:yS,distance_vert:vS,distance_frag:xS,equirect_vert:bS,equirect_frag:_S,linedashed_vert:SS,linedashed_frag:MS,meshbasic_vert:wS,meshbasic_frag:ES,meshlambert_vert:TS,meshlambert_frag:AS,meshmatcap_vert:RS,meshmatcap_frag:CS,meshnormal_vert:PS,meshnormal_frag:IS,meshphong_vert:LS,meshphong_frag:DS,meshphysical_vert:NS,meshphysical_frag:US,meshtoon_vert:kS,meshtoon_frag:BS,points_vert:FS,points_frag:OS,shadow_vert:zS,shadow_frag:HS,sprite_vert:GS,sprite_frag:VS},it={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Fi={basic:{uniforms:Ln([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ln([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ln([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ln([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ln([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ct(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ln([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ln([it.points,it.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ln([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ln([it.common,it.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ln([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ln([it.sprite,it.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Ln([it.common,it.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Ln([it.lights,it.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Fi.physical={uniforms:Ln([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Yl={r:0,b:0,g:0},WS=new Ht,yg=new Rt;yg.set(-1,0,0,0,1,0,0,0,1);function XS(i,e,t,n,s,r){let o=new Ct(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let M=x.backgroundBlurriness>0;T=e.get(T,M)}return T}function p(x){let T=!1,M=f(x);M===null?y(o,a):M&&M.isColor&&(y(M,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,T){let M=f(T);M&&M.isCubeTexture?(c===void 0&&(c=new It(new rn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ir(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WS.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Yt,(u!==M||d!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new It(new os(2,2),new Gn({name:"BackgroundMaterial",uniforms:ir(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function y(x,T){x.getRGB(Yl,_d(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),a=T,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,y(o,a)},render:p,addToRenderList:_,dispose:g}}function qS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(I,N,U,D,O){let B=!1,z=d(I,D,U,N);r!==z&&(r=z,c(r.object)),B=f(I,D,U,O),B&&p(I,D,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(I,N,U,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,N,U,D){let O=D.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let z=I.isInstancedMesh===!0?I.id:0,Y=B[z];Y===void 0&&(Y={},B[z]=Y);let H=Y[U.id];H===void 0&&(H={},Y[U.id]=H);let K=H[O];return K===void 0&&(K=h(l()),H[O]=K),K}function h(I){let N=[],U=[],D=[];for(let O=0;O<t;O++)N[O]=0,U[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,N,U,D){let O=r.attributes,B=N.attributes,z=0,Y=U.getAttributes();for(let H in Y)if(Y[H].location>=0){let he=O[H],Me=B[H];if(Me===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Me=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Me=I.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(I,N,U,D){let O={},B=N.attributes,z=0,Y=U.getAttributes();for(let H in Y)if(Y[H].location>=0){let he=B[H];he===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(he=I.instanceColor));let Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),O[H]=Me,z++}r.attributes=O,r.attributesNum=z,r.index=D}function _(){let I=r.newAttributes;for(let N=0,U=I.length;N<U;N++)I[N]=0}function y(I){g(I,0)}function g(I,N){let U=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;U[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),O[I]!==N&&(i.vertexAttribDivisor(I,N),O[I]=N)}function x(){let I=r.newAttributes,N=r.enabledAttributes;for(let U=0,D=N.length;U<D;U++)N[U]!==I[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function T(I,N,U,D,O,B,z){z===!0?i.vertexAttribIPointer(I,N,U,O,B):i.vertexAttribPointer(I,N,U,D,O,B)}function M(I,N,U,D){_();let O=D.attributes,B=U.getAttributes(),z=N.defaultAttributeValues;for(let Y in B){let H=B[Y];if(H.location>=0){let K=O[Y];if(K===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let he=K.normalized,Me=K.itemSize,Xe=e.get(K);if(Xe===void 0)continue;let de=Xe.buffer,Ne=Xe.type,ze=Xe.bytesPerElement,Be=Ne===i.INT||Ne===i.UNSIGNED_INT||K.gpuType===ul;if(K.isInterleavedBufferAttribute){let De=K.data,Je=De.isInterleavedBuffer===!0?De.stride:De.itemSize,se=K.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)g(H.location+ve,De.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let ve=0;ve<H.locationSize;ve++)y(H.location+ve);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ve=0;ve<H.locationSize;ve++)T(H.location+ve,Me/H.locationSize,Ne,he,Je*ze,(se+Me/H.locationSize*ve)*ze,Be)}else{if(K.isInstancedBufferAttribute){for(let De=0;De<H.locationSize;De++)g(H.location+De,K.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let De=0;De<H.locationSize;De++)y(H.location+De);i.bindBuffer(i.ARRAY_BUFFER,de);for(let De=0;De<H.locationSize;De++)T(H.location+De,Me/H.locationSize,Ne,he,Me*ze,Me/H.locationSize*De*ze,Be)}}else if(z!==void 0){let he=z[Y];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(H.location,he);break;case 3:i.vertexAttrib3fv(H.location,he);break;case 4:i.vertexAttrib4fv(H.location,he);break;default:i.vertexAttrib1fv(H.location,he)}}}}x()}function R(){A();for(let I in n){let N=n[I];for(let U in N){let D=N[U];for(let O in D){let B=D[O];for(let z in B)u(B[z].object),delete B[z];delete D[O]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let U in N){let D=N[U];for(let O in D){let B=D[O];for(let z in B)u(B[z].object),delete B[z];delete D[O]}}delete n[I.id]}function m(I){for(let N in n){let U=n[N];for(let D in U){let O=U[D];if(O[I.id]===void 0)continue;let B=O[I.id];for(let z in B)u(B[z].object),delete B[z];delete O[I.id]}}}function v(I){for(let N in n){let U=n[N],D=I.isInstancedMesh===!0?I.id:0,O=U[D];if(O!==void 0){for(let B in O){let z=O[B];for(let Y in z)u(z[Y].object),delete z[Y];delete O[B]}delete U[D],Object.keys(U).length===0&&delete n[N]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:y,disableUnusedAttributes:x}}function $S(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function YS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ei&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==qn&&m!==ui&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(St("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&St("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&St("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:w}}function KS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,a=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,y=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!y)r?u(null):c();else{let x=r?0:n,T=x*4,M=g.clippingState||null;l.value=M,M=u(p,h,T,f);for(let R=0;R!==T;++R)M[R]=t[R];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,y=null;if(_!==0){if(y=l.value,p!==!0||y===null){let g=f+_*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(y===null||y.length<g)&&(y=new Float32Array(g));for(let T=0,M=f;T!==_;++T,M+=4)o.copy(d[T]).applyMatrix4(x,a),o.normal.toArray(y,M),y[M+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,y}}var wa=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:js});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=zn),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Km=256,ZS=3,JS=20,vg=256,xg=16,jS=3,QS=new ne,eM=new Ct,so=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new It(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=QS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(eM));let y=new Zr(n,s,u);return y.position.copy(a),y.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Km,xd(e))}_fromTexture(e,t){e.mapping===er||e.mapping===Qr?this._setSize(e.image.length===0?Km:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zm(e,!1,!1),n=Math.log2(e)-ZS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===er||e.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=nM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jS)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(vg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Zm(i,e,t){return new wa(i,{minFilter:as,generateMipmaps:e,type:wi,colorSpace:$o,depthBuffer:t})}function Ea(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:kt.cube_vert,fragmentShader:t,side:En,blending:js,depthTest:!1,depthWrite:!1})}function tM(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nM(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iM(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jm(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jm(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===al||f===cl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new wa(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===al||f===cl,_=f===er||f===Qr;if(p||_){let y=t.get(h),g=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new so(i)),y=p?n.fromEquirectangular(h,y):n.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),y.texture;if(y!==void 0)return y.texture;{let x=h.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new so(i)),y=p?n.fromEquirectangular(h):n.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,t.set(h,y),h.addEventListener("dispose",u),y.texture):null}}}return h}function a(h,f){return f===al?h.mapping=er:f===cl&&(h.mapping=Qr),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function rM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Vo("WebGLRenderer: "+n+" extension not supported."),s}}}function oM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let y in _)e.update(_[y],i.ARRAY_BUFFER)}function d(p){let _=p.index,y=p.attributes.position,g=0;if(y===void 0)return;let x=_!==null?_.array.length:y.array.length/3-1,T=y.count>=65535?Qo:jo,M=new T(Math.ceil(x/3)*6,1),R=M.array;if(_!==null){let m=_.array;g=_.version;for(let v=0,A=0;v<x;v+=3){let E=m[v+0],I=m[v+1],N=m[v+2];R[A++]=E,R[A++]=I,R[A++]=I,R[A++]=N,R[A++]=N,R[A++]=E}}else{g=y.version;for(let m=0,v=0;m<x;m+=3){let A=m+0,E=m+1,I=m+2;R[v++]=A,R[v++]=E,R[v++]=E,R[v++]=I,R[v++]=I,R[v++]=A}}M.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,M)}function h(p){let _=r.get(p);if(_){let y=p.index;y!==null&&_.version<y.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function aM(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let y=0;y<f;y++)_+=h[y];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lM(i,e,t){let n=new WeakMap,s=new tn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let A=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*R*4*d),m=new Ko(w,M,R,d);m.type=ui,m.needsUpdate=!0;let v=T*4;for(let E=0;E<d;E++){let I=y[E],N=g[E],U=x[E],D=M*R*4*E;for(let O=0;O<I.count;O++){let B=O*v;f===!0&&(s.fromBufferAttribute(I,O),w[D+B+0]=s.x,w[D+B+1]=s.y,w[D+B+2]=s.z,w[D+B+3]=0),p===!0&&(s.fromBufferAttribute(N,O),w[D+B+4]=s.x,w[D+B+5]=s.y,w[D+B+6]=s.z,w[D+B+7]=0),_===!0&&(s.fromBufferAttribute(U,O),w[D+B+8]=s.x,w[D+B+9]=s.y,w[D+B+10]=s.z,w[D+B+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:m,size:new Ut(M,R)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function uM(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var hM={[ed]:"LINEAR_TONE_MAPPING",[td]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[sd]:"AGX_TONE_MAPPING",[rd]:"NEUTRAL_TONE_MAPPING",[id]:"CUSTOM_TONE_MAPPING"};function dM(i,e,t,n,s,r){let o=new jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new wn;u.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new Xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new It(u,d),f=new da(-1,1,1,-1,0,1),p=null,_=null,y=!1,g,x=null,T=[],M=!1;this.setSize=function(R,w){o.setSize(R,w),a!==null&&a.setSize(R,w),l!==null&&l.setSize(R,w);for(let m=0;m<T.length;m++){let v=T[m];v.setSize&&v.setSize(R,w)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let w=o.width,m=o.height;T.length>0&&a===null&&(a=new jn(w,m,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(w,m,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(A=>A.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new ss(w,m),r===!0&&(c.format=cs,c.type=tr)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let A=0;A<T.length;A++){let E=T[A];E.setSize&&E.setSize(w,m),v&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(R,w){if(y||R.toneMapping===ki&&T.length===0)return!1;if(x=w,w!==null){let m=w.width,v=w.height;(o.width!==m||o.height!==v)&&this.setSize(m,v)}return M===!1&&R.setRenderTarget(o),g=R.toneMapping,R.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(R,w){R.toneMapping=g,y=!0;let m=o,v=a;for(let A=0;A<T.length;A++){let E=T[A];E.enabled!==!1&&(E.render(R,v,m,w),E.needsSwap!==!1&&(m=v,v=v===a?l:a))}if(p!==R.outputColorSpace||_!==R.toneMapping){p=R.outputColorSpace,_=R.toneMapping,d.defines={},Ot.getTransfer(p)===Yt&&(d.defines.SRGB_TRANSFER="");let A=hM[_];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=m.texture,R.setRenderTarget(x),R.render(h,f),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bg=new Hn,_g=new ss(1,1),Sg=new na(1),Mg=new Ko,wg=new Gc,Eg=new ta,Qm=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qm[s];if(r===void 0&&(r=new Float32Array(s),Qm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function yM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;ig.set(n),i.uniformMatrix2fv(this.addr,!1,ig),gn(t,n)}}function vM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;ng.set(n),i.uniformMatrix3fv(this.addr,!1,ng),gn(t,n)}}function xM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;tg.set(n),i.uniformMatrix4fv(this.addr,!1,tg),gn(t,n)}}function bM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function wM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function EM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function jl(i){return i.version===0&&(i.compareFunction=md,i.needsUpdate=!0),i}function RM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(_g):r=bg,t.setTexture2D(e||r,s)}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wg,s)}function PM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Sg):r=Eg,t.setTextureCube(e||r,s)}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mg,s)}function LM(i){switch(i){case 5126:return fM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return yM;case 35675:return vM;case 35676:return xM;case 5124:case 35670:return bM;case 35667:case 35671:return _M;case 35668:case 35672:return SM;case 35669:case 35673:return MM;case 5125:return wM;case 36294:return EM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return IM}}function DM(i,e){i.uniform1fv(this.addr,e)}function NM(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function UM(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function kM(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function BM(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function FM(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function OM(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zM(i,e){i.uniform1iv(this.addr,e)}function HM(i,e){i.uniform2iv(this.addr,e)}function GM(i,e){i.uniform3iv(this.addr,e)}function VM(i,e){i.uniform4iv(this.addr,e)}function WM(i,e){i.uniform1uiv(this.addr,e)}function XM(i,e){i.uniform2uiv(this.addr,e)}function qM(i,e){i.uniform3uiv(this.addr,e)}function $M(i,e){i.uniform4uiv(this.addr,e)}function YM(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(_g):o=bg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function KM(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wg,r[o])}function ZM(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(Sg):o=Eg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function JM(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mg,r[o])}function jM(i){switch(i){case 5126:return DM;case 35664:return NM;case 35665:return UM;case 35666:return kM;case 35674:return BM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return zM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}var Ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=LM(t.type)}},Dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jM(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function sg(i,e){i.seq.push(e),i.map[e.id]=e}function QM(i,e,t){let n=i.name,s=n.length;for(Pd.lastIndex=0;;){let r=Pd.exec(n),o=Pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sg(t,c===void 0?new Ld(a,i,e):new Dd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Nd(a),sg(t,d)),t=d}}}var io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);QM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ew=37297,tw=0;function nw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var og=new Rt;function iw(i){Ot._getMatrix(og,Ot.workingColorSpace,i);let e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(i)){case Yo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return St("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ag(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nw(i.getShaderSource(e),a)}else return r}function sw(i,e){let t=iw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rw={[ed]:"Linear",[td]:"Reinhard",[nd]:"Cineon",[pa]:"ACESFilmic",[sd]:"AgX",[rd]:"Neutral",[id]:"Custom"};function ow(i,e){let t=rw[e];return t===void 0?(St("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new ne;function aw(){Ot.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function lw(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ma(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(i){return i.replace(hw,dw)}function dw(i,e){let t=kt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}var fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(i){return i.replace(fw,pw)}function pw(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mw={[Js]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function gw(i){return mw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yw={[Qr]:"ENVMAP_MODE_REFRACTION"};function vw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xw={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[Rm]:"ENVMAP_BLENDING_MIX",[Cm]:"ENVMAP_BLENDING_ADD"};function bw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xw[i.combine]||"ENVMAP_BLENDING_NONE"}function _w(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vw(t),d=bw(t),h=cw(t),f=lw(r),p=s.createProgram(),_,y,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),_.length>0&&(_+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ma).join(`
`),y.length>0&&(y+=`
`)):(_=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),y=[hg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?kt.tonemapping_pars_fragment:"",t.toneMapping!==ki?ow("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,sw("linearToOutputTexel",t.outputColorSpace),aw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Ud(o),o=cg(o,t),o=lg(o,t),a=Ud(a),a=cg(a,t),a=lg(a,t),o=ug(o),a=ug(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,y=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=g+_+o,T=g+y+a,M=rg(s,s.VERTEX_SHADER,x),R=rg(s,s.FRAGMENT_SHADER,T);s.attachShader(p,M),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(R)||"",D=I.trim(),O=N.trim(),B=U.trim(),z=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let H=ag(s,M,"vertex"),K=ag(s,R,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+H+`
`+K)}else D!==""?St("WebGLProgram: Program Info Log:",D):(O===""||B==="")&&(Y=!1);Y&&(E.diagnostics={runnable:z,programLog:D,vertexShader:{log:O,prefix:_},fragmentShader:{log:B,prefix:y}})}s.deleteShader(M),s.deleteShader(R),m=new io(s,p),v=uw(s,p)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,ew)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var Sw=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bd(e),t.set(e,n)),n}},Bd=class{constructor(e){this.id=Sw++,this.code=e,this.usedTimes=0}};function Mw(i){return i===Ns||i===ba||i===_a}function ww(i,e,t,n,s,r){let o=new Zo,a=new kd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,v,A,E,I,N){let U=E.fog,D=I.geometry,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||O,B),Y=h[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&St("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=K!==void 0?K.length:0,Me=0;D.morphAttributes.position!==void 0&&(Me=1),D.morphAttributes.normal!==void 0&&(Me=2),D.morphAttributes.color!==void 0&&(Me=3);let Xe,de,Ne,ze;if(Y){let J=Fi[Y];Xe=J.vertexShader,de=J.fragmentShader}else{Xe=m.vertexShader,de=m.fragmentShader;let J=a.getVertexShaderStage(m),ye=a.getFragmentShaderStage(m);a.update(m,J,ye),Ne=J.id,ze=ye.id}let Be=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,se=I.isBatchedMesh===!0,ve=!!m.map,_e=!!m.matcap,te=!!z,re=te&&z.isPMREMTexture===!0,Fe=!!m.aoMap,q=!!m.lightMap,me=!!m.bumpMap&&m.wireframe===!1,le=!!m.normalMap,Ee=!!m.displacementMap,at=!!m.emissiveMap,Ue=!!m.metalnessMap,pt=!!m.roughnessMap,ft=m.anisotropy>0,W=m.clearcoat>0,wt=m.diffuseRoughness>0,ge=m.dispersion>0,Ie=m.retroreflectivity>0,Se=m.iridescence>0,F=m.sheen>0,j=m.transmission>0,ie=ft&&!!m.anisotropyMap,P=W&&!!m.clearcoatMap,S=W&&!!m.clearcoatNormalMap,V=W&&!!m.clearcoatRoughnessMap,ae=wt&&!!m.diffuseRoughnessMap,ce=Se&&!!m.iridescenceMap,we=Se&&!!m.iridescenceThicknessMap,ke=F&&!!m.sheenColorMap,fe=F&&!!m.sheenRoughnessMap,xe=!!m.specularMap,Ce=!!m.specularColorMap,G=!!m.specularIntensityMap,ue=j&&!!m.transmissionMap,oe=j&&!!m.thicknessMap,Pe=!!m.gradientMap,Te=!!m.alphaMap,Re=m.alphaTest>0,qe=!!m.alphaHash,ut=!!m.extensions,b=ki;m.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(b=i.toneMapping);let X=re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:Xe,fragmentShader:de,defines:m.defines,customVertexShaderID:Ne,customFragmentShaderID:ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:se,batchingColor:se&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ve,matcap:_e,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:re,envMapMaxLod:re?X.length-1:null,envMapSize:re?X[0].width:null,aoMap:Fe,lightMap:q,bumpMap:me,normalMap:le,displacementMap:Ee,emissiveMap:at,normalMapObjectSpace:le&&m.normalMapType===Lm,normalMapTangentSpace:le&&m.normalMapType===$l,packedNormalMap:le&&m.normalMapType===$l&&Mw(m.normalMap.format),metalnessMap:Ue,roughnessMap:pt,anisotropy:ft,anisotropyMap:ie,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:wt,diffuseRoughnessMap:ae,dispersion:ge,retroreflection:Ie,iridescence:Se,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:F,sheenColorMap:ke,sheenRoughnessMap:fe,specularMap:xe,specularColorMap:Ce,specularIntensityMap:G,transmission:j,transmissionMap:ue,thicknessMap:oe,gradientMap:Pe,opaque:m.transparent===!1&&m.blending===Ds&&m.alphaToCoverage===!1,alphaMap:Te,alphaTest:Re,alphaHash:qe,combine:m.combine,mapUv:ve&&f(m.map.channel),aoMapUv:Fe&&f(m.aoMap.channel),lightMapUv:q&&f(m.lightMap.channel),bumpMapUv:me&&f(m.bumpMap.channel),normalMapUv:le&&f(m.normalMap.channel),displacementMapUv:Ee&&f(m.displacementMap.channel),emissiveMapUv:at&&f(m.emissiveMap.channel),metalnessMapUv:Ue&&f(m.metalnessMap.channel),roughnessMapUv:pt&&f(m.roughnessMap.channel),anisotropyMapUv:ie&&f(m.anisotropyMap.channel),clearcoatMapUv:P&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(m.sheenRoughnessMap.channel),specularMapUv:xe&&f(m.specularMap.channel),specularColorMapUv:Ce&&f(m.specularColorMap.channel),specularIntensityMapUv:G&&f(m.specularIntensityMap.channel),transmissionMapUv:ue&&f(m.transmissionMap.channel),thicknessMapUv:oe&&f(m.thicknessMap.channel),alphaMapUv:Te&&f(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(le||ft),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(ve||Te),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:De,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Me,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:N.filter(J=>J.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:b,decodeVideoTexture:ve&&m.map.isVideoTexture===!0&&Ot.getTransfer(m.map.colorSpace)===Yt,decodeVideoTextureEmissive:at&&m.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(m.emissiveMap.colorSpace)===Yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ei,flipSided:m.side===En,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ut&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&m.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function _(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)v.push(A),v.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(y(v,m),g(v,m),v.push(i.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()}function y(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbes),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let v=h[m.type],A;if(v){let E=Fi[v];A=no.clone(E.uniforms)}else A=m.uniforms;return A}function T(m,v){let A=u.get(v);return A!==void 0?++A.usedTimes:(A=new _w(i,v,m,s),c.push(A),u.set(v,A)),A}function M(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function R(m){a.remove(m)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function Ew(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,y,g){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:y,group:g},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=p,x.materialVariant=o(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=y,x.group=g),e++,x}function l(h,f,p,_,y,g,x){x.reversedDepth===!0&&(y=-y);let T=a(h,f,p,_,y,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function c(h,f,p,_,y,g){let x=a(h,f,p,_,y,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||Tw),n.length>1&&n.sort(f||dg),s.length>1&&s.sort(f||dg)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Aw(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fg,i.set(n,[o])):s>=r.length?(o=new fg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new Ct};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function Cw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pw=0;function Iw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lw(i){let e=new Rw,t=Cw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);let s=new ne,r=new Ht,o=new Ht;function a(c){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,_=0,y=0,g=0,x=0,T=0,M=0,R=0,w=0,m=0,v=0,A=0,E=0;c.sort(Iw);for(let N=0,U=c.length;N<U;N++){let D=c[N],O=D.color,B=D.intensity,z=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*B,d+=O.g*B,h+=O.b*B;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],B);E++}else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,he=t.get(D);he.shadowIntensity=K.intensity,he.shadowBias=K.bias,he.shadowNormalBias=K.normalBias,he.shadowRadius=K.radius,he.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=he,n.sunShadowMap[p]=Y;let Me=K.getViewportCount();for(let Xe=0;Xe<Me;Xe++)n.sunShadowMatrix[_+Xe]=K.getMatrix(Xe),n.sunShadowCascade[_+Xe]=K._cascadeData[Xe];_+=Me,p++}n.sun[f]=H,f++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let K=D.shadow,he=t.get(D);he.shadowIntensity=K.intensity,he.shadowBias=K.bias,he.shadowNormalBias=K.normalBias,he.shadowRadius=K.radius,he.shadowMapSize=K.mapSize,n.directionalShadow[y]=he,n.directionalShadowMap[y]=Y,n.directionalShadowMatrix[y]=D.shadow.matrix,R++}n.directional[y]=H,y++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(O).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[x]=H;let K=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,K.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=K.matrix,D.castShadow){let he=t.get(D);he.shadowIntensity=K.intensity,he.shadowBias=K.bias,he.shadowNormalBias=K.normalBias,he.shadowRadius=K.radius,he.shadowMapSize=K.mapSize,n.spotShadow[x]=he,n.spotShadowMap[x]=Y,m++}x++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(O).multiplyScalar(B),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=H,T++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let K=D.shadow,he=t.get(D);he.shadowIntensity=K.intensity,he.shadowBias=K.bias,he.shadowNormalBias=K.normalBias,he.shadowRadius=K.radius,he.shadowMapSize=K.mapSize,he.shadowCameraNear=K.camera.near,he.shadowCameraFar=K.camera.far,n.pointShadow[g]=he,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=H,g++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(B),H.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=H,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==y||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==T||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==R||I.numPointShadows!==w||I.numSpotShadows!==m||I.numSpotMaps!==v||I.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=y,n.spot.length=x,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.sunLength=f,I.directionalLength=y,I.pointLength=g,I.spotLength=x,I.rectAreaLength=T,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=R,I.numPointShadows=w,I.numSpotShadows=m,I.numSpotMaps=v,I.numLightProbes=E,n.version=Pw++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,y=0,g=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let M=c[x];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),h++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let R=n.hemi[y];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function pg(i){let e=new Lw(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dw(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pg(i),e.set(s,[a])):r>=o.length?(a=new pg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uw=`uniform sampler2D shadow_pass;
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
}`,kw=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],Bw=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],mg=new Ht,Sa=new ne,Id=new ne;function Fw(i,e,t){let n=new As,s=new Ut,r=new Ut,o=new tn,a=new qc,l=new $c,c={},u=t.maxTextureSize,d={[Ls]:En,[En]:Ls,[ei]:ei},h=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Nw,fragmentShader:Uw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new wn;p.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(p,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;this.render=function(w,m,v){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||w.length===0)return;this.type===lm&&(St("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=g!==this.type;U&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=w.length;D<O;D++){let B=w[D],z=B.shadow;if(z===void 0){St("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Jr){if(B.isPointLight){St("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new jn(s.x,s.y,{format:Ns,type:wi,minFilter:zn,magFilter:zn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ss(s.x,s.y,ui),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=is,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn}else B.isPointLight?(z.map=new wa(s.x),z.map.depthTexture=new na(s.x,Mi)):(z.map=new jn(s.x,s.y),z.map.depthTexture=new ss(s.x,s.y,Mi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=is,this.type===Js?(z.map.depthTexture.compareFunction=H?pd:fd,z.map.depthTexture.minFilter=zn,z.map.depthTexture.magFilter=zn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,v);let he=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let Me=0;Me<K;Me++){let Xe=z.getCamera(Me);if(B.isPointLight){let de=z.camera,Ne=z.matrix,ze=B.distance||de.far;ze!==de.far&&(de.far=ze,de.updateProjectionMatrix()),Sa.setFromMatrixPosition(B.matrixWorld),de.position.copy(Sa),Id.copy(de.position),Id.add(kw[Me]),de.up.copy(Bw[Me]),de.lookAt(Id),de.updateMatrixWorld(),Ne.makeTranslation(-Sa.x,-Sa.y,-Sa.z),mg.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),z._frustum.setFromProjectionMatrix(mg,de.coordinateSystem,de.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(z.map),i.clear());let de=z.getViewport(Me);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),N.viewport(o)}n=z.getFrustum(Me),M(m,v,Xe,B,he,this.type)}z.isPointLightShadow!==!0&&this.type===Jr&&x(z,v),z.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(A,E,I)};function x(w,m){let v=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new jn(s.x,s.y,{format:Ns,type:wi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,v,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,v,f,_,null)}function T(w,m,v,A){let E=null,I=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)E=I;else if(E=v.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=E.uuid,U=m.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let O=D[U];O===void 0&&(O=E.clone(),D[U]=O,m.addEventListener("dispose",R)),E=O}if(E.visible=m.visible,E.wireframe=m.wireframe,A===Jr?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=v}return E}function M(w,m,v,A,E,I){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let D=e.update(w),O=w.material;if(Array.isArray(O)){let B=D.groups;for(let z=0,Y=B.length;z<Y;z++){let H=B[z],K=O[H.materialIndex];if(K&&K.visible){let he=T(w,K,A,I);w.onBeforeShadow(i,w,m,v,D,he,H),i.renderBufferDirect(v,null,D,he,w,H),w.onAfterShadow(i,w,m,v,D,he,H)}}}else if(O.visible){let B=T(w,O,A,I);w.onBeforeShadow(i,w,m,v,D,B,null),i.renderBufferDirect(v,null,D,B,w,null),w.onAfterShadow(i,w,m,v,D,B,null)}}let U=w.children;for(let D=0,O=U.length;D<O;D++)M(U[D],m,v,A,E,I)}function R(w){w.target.removeEventListener("dispose",R);for(let v in c){let A=c[v],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Ow(i,e){function t(){let G=!1,ue=new tn,oe=null,Pe=new tn(0,0,0,0);return{setMask:function(Te){oe!==Te&&!G&&(i.colorMask(Te,Te,Te,Te),oe=Te)},setLocked:function(Te){G=Te},setClear:function(Te,Re,qe,ut,b){b===!0&&(Te*=ut,Re*=ut,qe*=ut),ue.set(Te,Re,qe,ut),Pe.equals(ue)===!1&&(i.clearColor(Te,Re,qe,ut),Pe.copy(ue))},reset:function(){G=!1,oe=null,Pe.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,oe=null,Pe=null,Te=null;return{setReversed:function(Re){if(ue!==Re){let qe=e.get("EXT_clip_control");Re?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ue=Re;let ut=Te;Te=null,this.setClear(ut)}},getReversed:function(){return ue},setTest:function(Re){Re?De(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!G&&(i.depthMask(Re),oe=Re)},setFunc:function(Re){if(ue&&(Re=Vm[Re]),Pe!==Re){switch(Re){case Ic:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Dc:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Re}},setLocked:function(Re){G=Re},setClear:function(Re){Te!==Re&&(Te=Re,ue&&(Re=1-Re),i.clearDepth(Re))},reset:function(){G=!1,oe=null,Pe=null,Te=null,ue=!1}}}function s(){let G=!1,ue=null,oe=null,Pe=null,Te=null,Re=null,qe=null,ut=null,b=null;return{setTest:function(X){G||(X?De(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(X){ue!==X&&!G&&(i.stencilMask(X),ue=X)},setFunc:function(X,$,J){(oe!==X||Pe!==$||Te!==J)&&(i.stencilFunc(X,$,J),oe=X,Pe=$,Te=J)},setOp:function(X,$,J){(Re!==X||qe!==$||ut!==J)&&(i.stencilOp(X,$,J),Re=X,qe=$,ut=J)},setLocked:function(X){G=X},setClear:function(X){b!==X&&(i.clearStencil(X),b=X)},reset:function(){G=!1,ue=null,oe=null,Pe=null,Te=null,Re=null,qe=null,ut=null,b=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,y=!1,g=null,x=null,T=null,M=null,R=null,w=null,m=null,v=new Ct(0,0,0),A=0,E=!1,I=null,N=null,U=null,D=null,O=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Y>=2);let K=null,he={},Me=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),de=new tn().fromArray(Me),Ne=new tn().fromArray(Xe);function ze(G,ue,oe,Pe){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(G,Re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<oe;qe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ue+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let Be={};Be[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),De(i.DEPTH_TEST),o.setFunc(kr),me(!1),le(Yh),De(i.CULL_FACE),Fe(js);function De(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Je(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function se(G,ue){return h[G]!==ue?(i.bindFramebuffer(G,ue),h[G]=ue,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ve(G,ue){let oe=p,Pe=!1;if(G){oe=f.get(ue),oe===void 0&&(oe=[],f.set(ue,oe));let Te=G.textures;if(oe.length!==Te.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,qe=Te.length;Re<qe;Re++)oe[Re]=i.COLOR_ATTACHMENT0+Re;oe.length=Te.length,Pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(oe)}function _e(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let te={[Qs]:i.FUNC_ADD,[hm]:i.FUNC_SUBTRACT,[dm]:i.FUNC_REVERSE_SUBTRACT};te[fm]=i.MIN,te[pm]=i.MAX;let re={[mm]:i.ZERO,[gm]:i.ONE,[ym]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[Mm]:i.SRC_ALPHA_SATURATE,[_m]:i.DST_COLOR,[xm]:i.DST_ALPHA,[vm]:i.ONE_MINUS_SRC_COLOR,[jh]:i.ONE_MINUS_SRC_ALPHA,[Sm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[wm]:i.CONSTANT_COLOR,[Em]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[Am]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(G,ue,oe,Pe,Te,Re,qe,ut,b,X){if(G===js){y===!0&&(Je(i.BLEND),y=!1);return}if(y===!1&&(De(i.BLEND),y=!0),G!==um){if(G!==g||X!==E){if((x!==Qs||R!==Qs)&&(i.blendEquation(i.FUNC_ADD),x=Qs,R=Qs),X)switch(G){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",G);break}else switch(G){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",G);break}T=null,M=null,w=null,m=null,v.set(0,0,0),A=0,g=G,E=X}return}Te=Te||ue,Re=Re||oe,qe=qe||Pe,(ue!==x||Te!==R)&&(i.blendEquationSeparate(te[ue],te[Te]),x=ue,R=Te),(oe!==T||Pe!==M||Re!==w||qe!==m)&&(i.blendFuncSeparate(re[oe],re[Pe],re[Re],re[qe]),T=oe,M=Pe,w=Re,m=qe),(ut.equals(v)===!1||b!==A)&&(i.blendColor(ut.r,ut.g,ut.b,b),v.copy(ut),A=b),g=G,E=!1}function q(G,ue){G.side===ei?Je(i.CULL_FACE):De(i.CULL_FACE);let oe=G.side===En;ue&&(oe=!oe),me(oe),G.blending===Ds&&G.transparent===!1?Fe(js):Fe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Pe=G.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),at(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function le(G){G!==am?(De(i.CULL_FACE),G!==N&&(G===Yh?i.cullFace(i.BACK):G===cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),N=G}function Ee(G){G!==U&&(z&&i.lineWidth(G),U=G)}function at(G,ue,oe){G?(De(i.POLYGON_OFFSET_FILL),(D!==ue||O!==oe)&&(D=ue,O=oe,o.getReversed()&&(ue=-ue,oe=-oe),i.polygonOffset(ue,oe))):Je(i.POLYGON_OFFSET_FILL)}function Ue(G){G?De(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function pt(G){G===void 0&&(G=i.TEXTURE0+B-1),K!==G&&(i.activeTexture(G),K=G)}function ft(G,ue,oe){oe===void 0&&(K===null?oe=i.TEXTURE0+B-1:oe=K);let Pe=he[oe];Pe===void 0&&(Pe={type:void 0,texture:void 0},he[oe]=Pe),(Pe.type!==G||Pe.texture!==ue)&&(K!==oe&&(i.activeTexture(oe),K=oe),i.bindTexture(G,ue||Be[G]),Pe.type=G,Pe.texture=ue)}function W(){let G=he[K];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function Se(){try{i.texSubImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function ie(){try{i.texStorage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function P(){try{i.texStorage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function S(){try{i.texImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function V(){try{i.texImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function ae(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function ce(G,ue){d[G]!==ue&&(i.pixelStorei(G,ue),d[G]=ue)}function we(G){de.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function ke(G){Ne.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Ne.copy(G))}function fe(G,ue){let oe=c.get(ue);oe===void 0&&(oe=new WeakMap,c.set(ue,oe));let Pe=oe.get(G);Pe===void 0&&(Pe=i.getUniformBlockIndex(ue,G.name),i.uniformBlockBinding(ue,Pe,Pe),oe.set(G,Pe))}function xe(G,ue,oe){let Te=c.get(ue).get(G);l[Te]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,oe),l[Te]=oe)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,he={},h={},l={},f=new WeakMap,p=[],_=null,y=!1,g=null,x=null,T=null,M=null,R=null,w=null,m=null,v=new Ct(0,0,0),A=0,E=!1,I=null,N=null,U=null,D=null,O=null,de.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:De,disable:Je,bindFramebuffer:se,drawBuffers:ve,useProgram:_e,setBlending:Fe,setMaterial:q,setFlipSided:me,setCullFace:le,setLineWidth:Ee,setPolygonOffset:at,setScissorTest:Ue,activeTexture:pt,bindTexture:ft,unbindTexture:W,compressedTexImage2D:wt,compressedTexImage3D:ge,texImage2D:S,texImage3D:V,pixelStorei:ce,getParameter:ae,updateUBOMapping:fe,uniformBlockBinding:xe,texStorage2D:ie,texStorage3D:P,texSubImage2D:Ie,texSubImage3D:Se,compressedTexSubImage2D:F,compressedTexSubImage3D:j,scissor:we,viewport:ke,reset:Ce}}function zw(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return y?new OffscreenCanvas(P,S):Or("canvas")}function x(P,S,V){let ae=1,ce=ie(P);if((ce.width>V||ce.height>V)&&(ae=V/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let we=Math.floor(ae*ce.width),ke=Math.floor(ae*ce.height);h===void 0&&(h=g(we,ke));let fe=S?g(we,ke):h;return fe.width=we,fe.height=ke,fe.getContext("2d").drawImage(P,0,0,we,ke),St("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+ke+")."),fe}else return"data"in P&&St("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function T(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,S,V,ae,ce,we=!1){if(P!==null){if(i[P]!==void 0)return i[P];St("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ke;ae&&(ke=e.get("EXT_texture_norm16"),ke||St("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=S;if(S===i.RED&&(V===i.FLOAT&&(fe=i.R32F),V===i.HALF_FLOAT&&(fe=i.R16F),V===i.UNSIGNED_BYTE&&(fe=i.R8),V===i.UNSIGNED_SHORT&&ke&&(fe=ke.R16_EXT),V===i.SHORT&&ke&&(fe=ke.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(fe=i.R8UI),V===i.UNSIGNED_SHORT&&(fe=i.R16UI),V===i.UNSIGNED_INT&&(fe=i.R32UI),V===i.BYTE&&(fe=i.R8I),V===i.SHORT&&(fe=i.R16I),V===i.INT&&(fe=i.R32I)),S===i.RG&&(V===i.FLOAT&&(fe=i.RG32F),V===i.HALF_FLOAT&&(fe=i.RG16F),V===i.UNSIGNED_BYTE&&(fe=i.RG8),V===i.UNSIGNED_SHORT&&ke&&(fe=ke.RG16_EXT),V===i.SHORT&&ke&&(fe=ke.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(fe=i.RG8UI),V===i.UNSIGNED_SHORT&&(fe=i.RG16UI),V===i.UNSIGNED_INT&&(fe=i.RG32UI),V===i.BYTE&&(fe=i.RG8I),V===i.SHORT&&(fe=i.RG16I),V===i.INT&&(fe=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),V===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),V===i.UNSIGNED_INT&&(fe=i.RGB32UI),V===i.BYTE&&(fe=i.RGB8I),V===i.SHORT&&(fe=i.RGB16I),V===i.INT&&(fe=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),V===i.UNSIGNED_INT&&(fe=i.RGBA32UI),V===i.BYTE&&(fe=i.RGBA8I),V===i.SHORT&&(fe=i.RGBA16I),V===i.INT&&(fe=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ke&&(fe=ke.RGB16_EXT),V===i.SHORT&&ke&&(fe=ke.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),S===i.RGBA){let xe=we?Yo:Ot.getTransfer(ce);V===i.FLOAT&&(fe=i.RGBA32F),V===i.HALF_FLOAT&&(fe=i.RGBA16F),V===i.UNSIGNED_BYTE&&(fe=xe===Yt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ke&&(fe=ke.RGBA16_EXT),V===i.SHORT&&ke&&(fe=ke.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function m(P,S){let V;return P?S===null||S===Mi||S===tr?V=i.DEPTH24_STENCIL8:S===ui?V=i.DEPTH32F_STENCIL8:S===eo&&(V=i.DEPTH24_STENCIL8,St("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===tr?V=i.DEPTH_COMPONENT24:S===ui?V=i.DEPTH_COMPONENT32F:S===eo&&(V=i.DEPTH_COMPONENT16),V}function v(P,S){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==zn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){let S=new WeakRef(P);n.get(P).__ref=S,p.add(S),_.register(P,S,S)}function E(P){let S=n.get(P).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function I(P){U(P.target)}function N(P){D(P.target)}function U(P){P.removeEventListener("dispose",I),E(P),B(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",N),E(P),Y(P)}function O(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):U(S))}p.clear(),d.clear()}function B(P){let S=n.get(P);if(S.__webglInit===void 0)return;let V=P.source,ae=f.get(V);if(ae){let ce=ae[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(P),Object.keys(ae).length===0&&f.delete(V)}n.remove(P)}function z(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let V=P.source,ae=f.get(V);delete ae[S.__cacheKey],o.memory.textures--}function Y(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&U(V),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let we=0;we<S.__webglFramebuffer[ce].length;we++)i.deleteFramebuffer(S.__webglFramebuffer[ce][we]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=P.textures;for(let ce=0,we=ae.length;ce<we;ce++){let ke=n.get(ae[ce]);ke.__webglTexture&&(i.deleteTexture(ke.__webglTexture),o.memory.textures--),n.remove(ae[ce])}n.remove(P)}let H=0;function K(){H=0}function he(){return H}function Me(P){H=P}function Xe(){let P=H;return P>=s.maxTextures&&St("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function de(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ne(P,S){let V=n.get(P);if(P.isVideoTexture&&F(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let ae=P.image;if(ae===null)St("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)St("WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,P,S);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function ze(P,S){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,S);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function Be(P,S){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){q(V,P,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function De(P,S){let V=n.get(P);if(P.version>0&&V.__version!==P.version){me(V,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let Je={[Br]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},se={[bn]:i.NEAREST,[Pm]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},ve={[Nm]:i.NEVER,[md]:i.ALWAYS,[Um]:i.LESS,[fd]:i.LEQUAL,[km]:i.EQUAL,[pd]:i.GEQUAL,[Bm]:i.GREATER,[Fm]:i.NOTEQUAL};function _e(P,S){if(S.type===ui&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===zn||S.magFilter===ll||S.magFilter===ma||S.magFilter===as||S.minFilter===zn||S.minFilter===ll||S.minFilter===ma||S.minFilter===as)&&St("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Je[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Je[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Je[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,se[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bn||S.minFilter!==ma&&S.minFilter!==as||S.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(P,S){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",I),A(S));let ae=S.source,ce=f.get(ae);ce===void 0&&(ce={},f.set(ae,ce));let we=de(S);if(we!==P.__cacheKey){ce[we]===void 0&&(ce[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ce[we].usedTimes++;let ke=ce[P.__cacheKey];ke!==void 0&&(ce[P.__cacheKey].usedTimes--,ke.usedTimes===0&&z(S)),P.__cacheKey=we,P.__webglTexture=ce[we].texture}return V}function re(P,S,V){return Math.floor(Math.floor(P/V)/S)}function Fe(P,S,V,ae){let we=P.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,ae,S.data);else{we.sort((G,ue)=>G.start-ue.start);let ke=0;for(let G=1;G<we.length;G++){let ue=we[ke],oe=we[G],Pe=ue.start+ue.count,Te=re(oe.start,S.width,4),Re=re(ue.start,S.width,4);oe.start<=Pe+1&&Te===Re&&re(oe.start+oe.count-1,S.width,4)===Te?ue.count=Math.max(ue.count,oe.start+oe.count-ue.start):(++ke,we[ke]=oe)}we.length=ke+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,ue=we.length;G<ue;G++){let oe=we[G],Pe=Math.floor(oe.start/4),Te=Math.ceil(oe.count/4),Re=Pe%S.width,qe=Math.floor(Pe/S.width),ut=Te,b=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Re,qe,ut,b,V,ae,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function q(P,S,V){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=te(P,S),we=S.source;t.bindTexture(ae,P.__webglTexture,i.TEXTURE0+V);let ke=n.get(we);if(we.version!==ke.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let b=Ot.getPrimaries(Ot.workingColorSpace),X=S.colorSpace===ls?null:Ot.getPrimaries(S.colorSpace),$=S.colorSpace===ls||b===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let xe=x(S.image,!1,s.maxTextureSize);xe=j(S,xe);let Ce=r.convert(S.format,S.colorSpace),G=r.convert(S.type),ue=w(S.internalFormat,Ce,G,S.normalized,S.colorSpace,S.isVideoTexture);_e(ae,S);let oe,Pe=S.mipmaps,Te=S.isVideoTexture!==!0,Re=ke.__version===void 0||ce===!0,qe=we.dataReady,ut=v(S,xe);if(S.isDepthTexture)ue=m(S.format===cs,S.type),Re&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ue,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ue,xe.width,xe.height,0,Ce,G,null));else if(S.isDataTexture)if(Pe.length>0){Te&&Re&&t.texStorage2D(i.TEXTURE_2D,ut,ue,Pe[0].width,Pe[0].height);for(let b=0,X=Pe.length;b<X;b++)oe=Pe[b],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,oe.width,oe.height,Ce,G,oe.data):t.texImage2D(i.TEXTURE_2D,b,ue,oe.width,oe.height,0,Ce,G,oe.data);S.generateMipmaps=!1}else Te?(Re&&t.texStorage2D(i.TEXTURE_2D,ut,ue,xe.width,xe.height),qe&&Fe(S,xe,Ce,G)):t.texImage2D(i.TEXTURE_2D,0,ue,xe.width,xe.height,0,Ce,G,xe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Te&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ue,Pe[0].width,Pe[0].height,xe.depth);for(let b=0,X=Pe.length;b<X;b++)if(oe=Pe[b],S.format!==Ei)if(Ce!==null)if(Te){if(qe)if(S.layerUpdates.size>0){let $=wd(oe.width,oe.height,S.format,S.type);for(let J of S.layerUpdates){let ye=oe.data.subarray(J*$/oe.data.BYTES_PER_ELEMENT,(J+1)*$/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,J,oe.width,oe.height,1,Ce,ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,0,oe.width,oe.height,xe.depth,Ce,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,b,ue,oe.width,oe.height,xe.depth,0,oe.data,0,0);else St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,b,0,0,0,oe.width,oe.height,xe.depth,Ce,G,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,b,ue,oe.width,oe.height,xe.depth,0,Ce,G,oe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Te&&Re&&t.texStorage2D(i.TEXTURE_2D,ut,ue,Pe[0].width,Pe[0].height);for(let b=0,X=Pe.length;b<X;b++)oe=Pe[b],S.format!==Ei?Ce!==null?Te?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,b,0,0,oe.width,oe.height,Ce,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,b,ue,oe.width,oe.height,0,oe.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?qe&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,oe.width,oe.height,Ce,G,oe.data):t.texImage2D(i.TEXTURE_2D,b,ue,oe.width,oe.height,0,Ce,G,oe.data)}else if(S.isDataArrayTexture)if(Te){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ue,xe.width,xe.height,xe.depth),qe)if(S.layerUpdates.size>0){let b=wd(xe.width,xe.height,S.format,S.type);for(let X of S.layerUpdates){let $=xe.data.subarray(X*b/xe.data.BYTES_PER_ELEMENT,(X+1)*b/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,xe.width,xe.height,1,Ce,G,$)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,G,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,xe.width,xe.height,xe.depth,0,Ce,G,xe.data);else if(S.isData3DTexture)Te?(Re&&t.texStorage3D(i.TEXTURE_3D,ut,ue,xe.width,xe.height,xe.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,G,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ue,xe.width,xe.height,xe.depth,0,Ce,G,xe.data);else if(S.isFramebufferTexture){if(Re)if(Te)t.texStorage2D(i.TEXTURE_2D,ut,ue,xe.width,xe.height);else{let b=xe.width,X=xe.height;for(let $=0;$<ut;$++)t.texImage2D(i.TEXTURE_2D,$,ue,b,X,0,Ce,G,null),b>>=1,X>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let b=i.canvas;if(b.hasAttribute("layoutsubtree")||b.setAttribute("layoutsubtree","true"),xe.parentNode!==b){b.appendChild(xe),d.add(S),b.onpaint=X=>{let $=X.changedElements;for(let J of d)$.includes(J.image)&&(J.needsUpdate=!0)},b.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xe);else{let $=i.RGBA,J=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$,J,ye,xe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Te&&Re){let b=ie(Pe[0]);t.texStorage2D(i.TEXTURE_2D,ut,ue,b.width,b.height)}for(let b=0,X=Pe.length;b<X;b++)oe=Pe[b],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,b,0,0,Ce,G,oe):t.texImage2D(i.TEXTURE_2D,b,ue,Ce,G,oe);S.generateMipmaps=!1}else if(Te){if(Re){let b=ie(xe);t.texStorage2D(i.TEXTURE_2D,ut,ue,b.width,b.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,G,xe)}else t.texImage2D(i.TEXTURE_2D,0,ue,Ce,G,xe);T(S)&&S.mipmapsAutoUpdate===!0&&M(ae),ke.__version=we.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function me(P,S,V){if(S.image.length!==6)return;let ae=te(P,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let we=n.get(ce);if(ce.version!==we.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);let ke=Ot.getPrimaries(Ot.workingColorSpace),fe=S.colorSpace===ls?null:Ot.getPrimaries(S.colorSpace),xe=S.colorSpace===ls||ke===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ce=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,ue=[];for(let J=0;J<6;J++)!Ce&&!G?ue[J]=x(S.image[J],!0,s.maxCubemapSize):ue[J]=G?S.image[J].image:S.image[J],ue[J]=j(S,ue[J]);let oe=ue[0],Pe=r.convert(S.format,S.colorSpace),Te=r.convert(S.type),Re=w(S.internalFormat,Pe,Te,S.normalized,S.colorSpace),qe=S.isVideoTexture!==!0,ut=we.__version===void 0||ae===!0,b=ce.dataReady,X=v(S,oe);_e(i.TEXTURE_CUBE_MAP,S);let $;if(S.isDepthTexture){if(Re=m(S.format===cs,S.type),ut)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,oe.width,oe.height);else for(let J=0;J<6;J++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Re,oe.width,oe.height,0,Pe,Te,null)}else if(Ce){qe&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,X,Re,oe.width,oe.height);for(let J=0;J<6;J++){$=ue[J].mipmaps;for(let ye=0;ye<$.length;ye++){let Le=$[ye];S.format!==Ei?Pe!==null?qe?b&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Le.width,Le.height,Pe,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,Re,Le.width,Le.height,0,Le.data):St("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?b&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,0,0,Le.width,Le.height,Pe,Te,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye,Re,Le.width,Le.height,0,Pe,Te,Le.data)}}}else{if($=S.mipmaps,qe&&ut){$.length>0&&X++;let J=ie(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,X,Re,J.width,J.height)}for(let J=0;J<6;J++)if(G){qe?b&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ue[J].width,ue[J].height,Pe,Te,ue[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Re,ue[J].width,ue[J].height,0,Pe,Te,ue[J].data);for(let ye=0;ye<$.length;ye++){let Ge=$[ye].image[J].image;qe?b&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,Ge.width,Ge.height,Pe,Te,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,Re,Ge.width,Ge.height,0,Pe,Te,Ge.data)}}else{qe?b&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pe,Te,ue[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Re,Pe,Te,ue[J]);for(let ye=0;ye<$.length;ye++){let Le=$[ye];qe?b&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,0,0,Pe,Te,Le.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye+1,Re,Pe,Te,Le.image[J])}}}T(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),we.__version=ce.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function le(P,S,V,ae,ce,we){let ke=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),xe=w(V.internalFormat,ke,fe,V.normalized,V.colorSpace),Ce=n.get(S),G=n.get(V);if(G.__renderTarget=S,!Ce.__hasExternalTextures){let ue=Math.max(1,S.width>>we),oe=Math.max(1,S.height>>we);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,xe,ue,oe,S.depth,0,ke,fe,null):t.texImage2D(ce,we,xe,ue,oe,0,ke,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,G.__webglTexture,0,Ie(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,G.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(P,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ae=S.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,we=m(S.stencilBuffer,ce),ke=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(S),we,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(S),we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,P)}else{let ae=S.textures;for(let ce=0;ce<ae.length;ce++){let we=ae[ce],ke=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),xe=w(we.internalFormat,ke,fe,we.normalized,we.colorSpace);Se(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(S),xe,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(S),xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(P,S,V){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(S.depthTexture);ce.__renderTarget=S;let we=ae?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||we.width!==S.width||we.height!==S.height)&&(we.width=S.width,we.height=S.height,S.depthTexture.needsUpdate=!0),ae?De(S.depthTexture,0):Ne(S.depthTexture,0);let ke=ce.__webglTexture,fe=Ie(S),xe=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Ce=S.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===is)Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,xe,ke,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,xe,ke,0);else if(S.depthTexture.format===cs)Se(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,xe,ke,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,xe,ke,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(P){let S=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ae}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)at(S.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?at(S.__webglFramebuffer[0],P,0):at(S.__webglFramebuffer,P,0);else if(V){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ee(S.__webglDepthbuffer[ae],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ee(S.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,S,V){let ae=n.get(P);S!==void 0&&le(ae.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ue(P)}function ft(P){let S=P.texture,V=n.get(P),ae=n.get(S);P.addEventListener("dispose",N),A(P);let ce=P.textures,we=P.isWebGLCubeRenderTarget===!0,ke=ce.length>1;if(ke||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,o.memory.textures++),we){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let xe=0;xe<S.mipmaps.length;xe++)V.__webglFramebuffer[fe][xe]=i.createFramebuffer()}else V.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)V.__webglFramebuffer[fe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ke)for(let fe=0,xe=ce.length;fe<xe;fe++){let Ce=n.get(ce[fe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Se(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ce.length;fe++){let xe=ce[fe];V.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let Ce=r.convert(xe.format,xe.colorSpace),G=r.convert(xe.type),ue=w(xe.internalFormat,Ce,G,xe.normalized,xe.colorSpace,P.isXRRenderTarget===!0),oe=Ie(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),_e(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)le(V.__webglFramebuffer[fe][xe],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else le(V.__webglFramebuffer[fe],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);T(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ke){for(let fe=0,xe=ce.length;fe<xe;fe++){let Ce=ce[fe],G=n.get(Ce),ue=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,G.__webglTexture),_e(ue,Ce),le(V.__webglFramebuffer,P,Ce,i.COLOR_ATTACHMENT0+fe,ue,0),T(Ce)&&M(ue)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ae.__webglTexture),_e(fe,S),S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)le(V.__webglFramebuffer[xe],P,S,i.COLOR_ATTACHMENT0,fe,xe);else le(V.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,fe,0);T(S)?M(fe):S.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ue(P)}function W(P){let S=P.textures;for(let V=0,ae=S.length;V<ae;V++){let ce=S[V];if(T(ce)&&ce.mipmapsAutoUpdate===!0){let we=R(P),ke=n.get(ce).__webglTexture;t.bindTexture(we,ke),M(we),t.unbindTexture()}}}let wt=[];function ge(P){if(P.samples>0){if(Se(P)===!1){let S=P.textures,V=P.width,ae=P.height,ce=i.COLOR_BUFFER_BIT,we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(P),fe=S.length>1;if(fe)for(let Ce=0;Ce<S.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ce=0;Ce<S.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ce]);let G=n.get(S[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,V,ae,0,0,V,ae,ce,i.NEAREST),l===!0&&(wt.length=0,wt.push(i.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&wt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ce=0;Ce<S.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Ce]);let G=n.get(S[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ie(P){return Math.min(s.maxSamples,P.samples)}function Se(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function j(P,S){let V=P.colorSpace,ae=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==$o&&V!==ls&&(Ot.getTransfer(V)===Yt?(ae!==Ei||ce!==qn)&&St("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",V)),S}function ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=K,this.getTextureUnits=he,this.setTextureUnits=Me,this.setTexture2D=Ne,this.setTexture2DArray=ze,this.setTexture3D=Be,this.setTextureCube=De,this.rebindTextures=pt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Se,this.dispose=O}function Hw(i,e){function t(n,s=ls){let r,o=Ot.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ad)return i.BYTE;if(n===cd)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===dd)return i.RGB;if(n===Ei)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===ga||n===ya||n===va||n===xa)if(o===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===xl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===Sl||n===Ml||n===wl||n===El||n===ba||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===Sl)return o===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===kl||n===Bl||n===Fl||n===Ol||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Gl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===_a||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:Gw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",y=new Fd,g={},x=t.getContextAttributes(),T=null,M=null,R=[],w=[],m=new Ut,v=null,A=null,E=new On;E.viewport=new tn;let I=new On;I.viewport=new tn;let N=[E,I],U=new rl,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ne=R[de];return Ne===void 0&&(Ne=new Vr,R[de]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(de){let Ne=R[de];return Ne===void 0&&(Ne=new Vr,R[de]=Ne),Ne.getGripSpace()},this.getHand=function(de){let Ne=R[de];return Ne===void 0&&(Ne=new Vr,R[de]=Ne),Ne.getHandSpace()};function B(de){let Ne=w.indexOf(de.inputSource);if(Ne===-1)return;let ze=R[Ne];ze!==void 0&&(ze.update(de.inputSource,de.frame,c||o),ze.dispatchEvent({type:de.type,data:de.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let de=0;de<R.length;de++){let Ne=w[de];Ne!==null&&(w[de]=null,R[de].disconnect(Ne))}D=null,O=null,y.reset();for(let de in g)delete g[de];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,M=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),A!==null){let de=A.camera;de.fov=A.fov,de.zoom=A.zoom,de.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,n.isPresenting===!0&&St("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){a=de,n.isPresenting===!0&&St("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(de){c=de},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Be=null,De=null;x.depth&&(De=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=x.stencil?cs:is,Be=x.stencil?tr:Mi);let Je={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new jn(h.textureWidth,h.textureHeight,{format:Ei,type:qn,depthTexture:new ss(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ze={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(de){for(let Ne=0;Ne<de.removed.length;Ne++){let ze=de.removed[Ne],Be=w.indexOf(ze);Be>=0&&(w[Be]=null,R[Be].disconnect(ze))}for(let Ne=0;Ne<de.added.length;Ne++){let ze=de.added[Ne],Be=w.indexOf(ze);if(Be===-1){for(let Je=0;Je<R.length;Je++)if(Je>=w.length){w.push(ze),Be=Je;break}else if(w[Je]===null){w[Je]=ze,Be=Je;break}if(Be===-1)break}let De=R[Be];De&&De.connect(ze)}}function H(de,Ne){Ne===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ne.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Ne=de.near,ze=de.far;y.texture!==null&&(y.depthNear>0&&(Ne=y.depthNear),y.depthFar>0&&(ze=y.depthFar)),U.near=I.near=E.near=Ne,U.far=I.far=E.far=ze,(D!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,O=U.far),U.layers.mask=de.layers.mask|6,E.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let Be=de.parent,De=U.cameras;H(U,Be);for(let Je=0;Je<De.length;Je++)H(De[Je],Be);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&de.isPerspectiveCamera&&(A={camera:de,fov:de.fov,zoom:de.zoom}),K(de,U,Be)};function K(de,Ne,ze){ze===null?de.matrix.copy(Ne.matrixWorld):(de.matrix.copy(ze.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ne.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ne.projectionMatrix),de.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Hr*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(de){l=de,h!==null&&(h.fixedFoveation=de),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=de)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(de){return g[de]};let he=null;function Me(de,Ne){if(u=Ne.getViewerPose(c||o),p=Ne,u!==null){let ze=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Be=!1;ze.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let ve=0;ve<ze.length;ve++){let _e=ze[ve],te=null;if(f!==null)te=f.getViewport(_e);else{let Fe=d.getViewSubImage(h,_e);te=Fe.viewport,ve===0&&(e.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(M))}let re=N[ve];re===void 0&&(re=new On,re.layers.enable(ve),re.viewport=new tn,N[ve]=re),re.matrix.fromArray(_e.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(_e.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(te.x,te.y,te.width,te.height),ve===0&&(U.matrix.copy(re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(re)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let ve=d.getDepthInformation(ze[0]);ve&&ve.isValid&&ve.texture&&y.init(ve,s.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let ve=0;ve<ze.length;ve++){let _e=ze[ve].camera;if(_e){let te=g[_e];te||(te=new ia,g[_e]=te);let re=d.getCameraImage(_e);te.sourceTexture=re}}}}for(let ze=0;ze<R.length;ze++){let Be=w[ze],De=R[ze];Be!==null&&De!==void 0&&De.update(Be,Ne,c||o)}he&&he(de,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),p=null}let Xe=new gg;Xe.setAnimationLoop(Me),this.setAnimationLoop=function(de){he=de},this.dispose=function(){}}},Ww=new Ht,Tg=new Rt;Tg.set(-1,0,0,0,1,0,0,0,1);function Xw(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,_d(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,x,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(y,g):g.isMeshLambertMaterial?(r(y,g),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(y,g),d(y,g)):g.isMeshPhongMaterial?(r(y,g),u(y,g),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(y,g),h(y,g),g.isMeshPhysicalMaterial&&f(y,g,M)):g.isMeshMatcapMaterial?(r(y,g),p(y,g)):g.isMeshDepthMaterial?r(y,g):g.isMeshDistanceMaterial?(r(y,g),_(y,g)):g.isMeshNormalMaterial?r(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,x,T):g.isSpriteMaterial?c(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===En&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===En&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let x=e.get(g),T=x.envMap,M=x.envMapRotation;T&&(y.envMap.value=T,y.envMapRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Tg),y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,x,T){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*x,y.scale.value=T*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function c(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function u(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function h(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function f(y,g,x){y.ior.value=g.ior,g.diffuseRoughness>0&&(y.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.retroreflectivity>0&&(y.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=x.texture,y.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function p(y,g){g.matcap&&(y.matcap.value=g.matcap)}function _(y,g){let x=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(x.matrixWorld),y.nearDistance.value=x.shadow.camera.near,y.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qw(i,e,t,n){let s={},r={};function o(x,T){let M=T.program;n.uniformBlockBinding(x,M,s[x.id])}function a(x,T){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",y));let R=T.program;n.updateUBOMapping(x,R);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let T=i.createBuffer(),M=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],M=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,m=M.length;w<m;w++){let v=M[w];if(Array.isArray(v))for(let A=0,E=v.length;A<E;A++)u(v[A],w,A,R);else u(v,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,M,R){if(h(x,T,M,R)===!0){let w=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let A=0;A<m.length;A++){let E=m[A],I=_(E,!0);d(E,x.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,T,M){typeof x=="number"||typeof x=="boolean"?T[M]=x:x.isMatrix3?(T[M]=x.elements[0],T[M+1]=x.elements[1],T[M+2]=x.elements[2],T[M+3]=0,T[M+4]=x.elements[3],T[M+5]=x.elements[4],T[M+6]=x.elements[5],T[M+7]=0,T[M+8]=x.elements[6],T[M+9]=x.elements[7],T[M+10]=x.elements[8],T[M+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-M),M):x.toArray(T,M)}function h(x,T,M,R){let w=x.value,m=T+"_"+M;if(Array.isArray(w)){R[m]===void 0&&(R[m]=[]);let v=R[m],A=!1;for(let E=0;E<w.length;E++)f(w[E],v,E)===!0&&(A=!0);return A}return f(w,R,m)}function f(x,T,M){if(T[M]===void 0)return typeof x=="number"||typeof x=="boolean"?T[M]=x:ArrayBuffer.isView(x)?T[M]=x.slice():T[M]=x.clone(),!0;{let R=T[M];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return T[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let T=x.uniforms,M=0,R=16;for(let m=0,v=T.length;m<v;m++){let A=Array.isArray(T[m])?T[m]:[T[m]];for(let E=0,I=A.length;E<I;E++){let N=A[E],U=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(T[m])||Array.isArray(N.value),O=M;for(let z=0,Y=U.length;z<Y;z++){let H=U[z],K=_(H,D),he=M%R,Me=he%K.boundary,Xe=he+Me;M+=Me,Xe!==0&&R-Xe<K.storage&&(M+=R-Xe),z===0&&(O=M),M+=K.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let w=M%R;return w>0&&(M+=R-w),x.__size=M,x.__cache={},this}function _(x,T){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?St("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):St("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(x){let T=x.target;T.removeEventListener("dispose",y),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var $w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Yw(){return Bi===null&&(Bi=new ea($w,16,16,Ns,wi),Bi.name="DFG_LUT",Bi.minFilter=zn,Bi.magFilter=zn,Bi.wrapS=Di,Bi.wrapT=Di,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Zl=class{constructor(e={}){let{canvas:t=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,y=new Set([gl,ml,pl]),g=new Set([qn,Mi,eo,tr,hl,dl]),x=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,w=null,m=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,U=null,D=null,O=null;this._outputColorSpace=Cn;let B=0,z=0,Y=null,H=-1,K=null,he=new tn,Me=new tn,Xe=null,de=new Ct(0),Ne=0,ze=t.width,Be=t.height,De=1,Je=null,se=null,ve=new tn(0,0,ze,Be),_e=new tn(0,0,ze,Be),te=!1,re=new As,Fe=new Wc,q=!1,me=!1,le=new Ht,Ee=new ne,at=new tn,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function ft(){return Y===null?De:1}let W=n;function wt(L,Z){return t.getContext(L,Z)}let ge,Ie,Se,F,j,ie,P,S,V,ae,ce,we,ke,fe,xe,Ce,G,ue,oe,Pe,Te,Re,qe;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",J,!1),W===null){let Z="webgl2";if(W=wt(Z,L),W===null)throw wt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(L){throw t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Et("WebGLRenderer: "+L.message),L}function ut(){ge=new rM(W),ge.init(),Te=new Hw(W,ge),Ie=new YS(W,ge,e,Te),Se=new Ow(W,ge),Ie.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),U=W.createFramebuffer(),D=W.createFramebuffer(),O=W.createFramebuffer(),F=new cM(W),j=new Ew,ie=new zw(W,ge,Se,j,Ie,Te,F),P=new sM(E),S=new ub(W),Re=new qS(W,S),V=new oM(W,S,F,Re),ae=new uM(W,V,S,Re,F),ue=new lM(W,Ie,ie),xe=new KS(j),ce=new ww(E,P,ge,Ie,Re,xe),we=new Xw(E,j),ke=new Aw,fe=new Dw(ge),G=new XS(E,P,Se,ae,p,l),Ce=new Fw(E,ae,Ie),qe=new qw(W,F,Ie,Se),oe=new $S(W,ge,F),Pe=new aM(W,ge,F),F.programs=ce.programs,E.capabilities=Ie,E.extensions=ge,E.properties=j,E.renderLists=ke,E.shadowMap=Ce,E.state=Se,E.info=F}_!==qn&&(A=new dM(_,t.width,t.height,a,s,r));let b=new Od(E,W);this.xr=b,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=ge.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ge.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(L){L!==void 0&&(De=L,this.setSize(ze,Be,!1))},this.getSize=function(L){return L.set(ze,Be)},this.setSize=function(L,Z,be=!0){if(b.isPresenting){St("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=L,Be=Z,t.width=Math.floor(L*De),t.height=Math.floor(Z*De),be===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(ze*De,Be*De).floor()},this.setDrawingBufferSize=function(L,Z,be){ze=L,Be=Z,De=be,t.width=Math.floor(L*be),t.height=Math.floor(Z*be),this.setViewport(0,0,L,Z)},this.setEffects=function(L){if(_===qn){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let Z=0;Z<L.length;Z++)if(L[Z].isOutputPass===!0){St("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(he)},this.getViewport=function(L){return L.copy(ve)},this.setViewport=function(L,Z,be,ee){L.isVector4?ve.set(L.x,L.y,L.z,L.w):ve.set(L,Z,be,ee),Se.viewport(he.copy(ve).multiplyScalar(ft()).round())},this.getScissor=function(L){return L.copy(_e)},this.setScissor=function(L,Z,be,ee){L.isVector4?_e.set(L.x,L.y,L.z,L.w):_e.set(L,Z,be,ee),Se.scissor(Me.copy(_e).multiplyScalar(ft()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(L){Se.setScissorTest(te=L)},this.setOpaqueSort=function(L){Je=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(L=!0,Z=!0,be=!0){let ee=0;if(L){let pe=!1;if(Y!==null){let Ve=Y.texture.format;pe=y.has(Ve)}if(pe){let Ve=Y.texture.type,rt=g.has(Ve),We=G.getClearColor(),et=G.getClearAlpha(),dt=We.r,bt=We.g,Dt=We.b;rt?(x[0]=dt,x[1]=bt,x[2]=Dt,x[3]=et,W.clearBufferuiv(W.COLOR,0,x)):(T[0]=dt,T[1]=bt,T[2]=Dt,T[3]=et,W.clearBufferiv(W.COLOR,0,T))}else ee|=W.COLOR_BUFFER_BIT}Z&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),be&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",J,!1),G.dispose(),ke.dispose(),fe.dispose(),ie.dispose(),j.dispose(),P.dispose(),ae.dispose(),V.dispose(),Re.dispose(),qe.dispose(),ce.dispose(),b.dispose(),b.removeEventListener("sessionstart",$e),b.removeEventListener("sessionend",ct),He.stop()};function X(L){L.preventDefault(),yd("WebGLRenderer: Context Lost."),I=!0}function $(){yd("WebGLRenderer: Context Restored."),I=!1;let L=F.autoReset,Z=Ce.enabled,be=Ce.autoUpdate,ee=Ce.needsUpdate,pe=Ce.type;ut(),F.autoReset=L,Ce.enabled=Z,Ce.autoUpdate=be,Ce.needsUpdate=ee,Ce.type=pe}function J(L){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ye(L){let Z=L.target;Z.removeEventListener("dispose",ye),Le(Z)}function Le(L){Ge(L),j.remove(L)}function Ge(L){let Z=j.get(L).programs;Z!==void 0&&(Z.forEach(function(be){ce.releaseProgram(be)}),L.isShaderMaterial&&ce.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,be,ee,pe,Ve){Z===null&&(Z=Ue);let rt=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,We=xr(L,Z,be,ee,pe);Se.setMaterial(ee,rt);let et=be.index,dt=1;if(ee.wireframe===!0){if(et=V.getWireframeAttribute(be),et===void 0)return;dt=2}let bt=be.drawRange,Dt=be.attributes.position,Qe=bt.start*dt,Nt=(bt.start+bt.count)*dt;Ve!==null&&(Qe=Math.max(Qe,Ve.start*dt),Nt=Math.min(Nt,(Ve.start+Ve.count)*dt)),et!==null?(Qe=Math.max(Qe,0),Nt=Math.min(Nt,et.count)):Dt!=null&&(Qe=Math.max(Qe,0),Nt=Math.min(Nt,Dt.count));let nn=Nt-Qe;if(nn<0||nn===1/0)return;Re.setup(pe,ee,We,be,et);let Vt,qt=oe;if(et!==null&&(Vt=S.get(et),qt=Pe,qt.setIndex(Vt)),pe.isMesh)ee.wireframe===!0?(Se.setLineWidth(ee.wireframeLinewidth*ft()),qt.setMode(W.LINES)):qt.setMode(W.TRIANGLES);else if(pe.isLine){let an=ee.linewidth;an===void 0&&(an=1),Se.setLineWidth(an*ft()),pe.isLineSegments?qt.setMode(W.LINES):pe.isLineLoop?qt.setMode(W.LINE_LOOP):qt.setMode(W.LINE_STRIP)}else pe.isPoints?qt.setMode(W.POINTS):pe.isSprite&&qt.setMode(W.TRIANGLES);if(pe.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))qt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let an=pe._multiDrawStarts,ht=pe._multiDrawCounts,C=pe._multiDrawCount,k=et?S.get(et).bytesPerElement:1,Q=j.get(ee).currentProgram.getUniforms();for(let Ae=0;Ae<C;Ae++)Q.setValue(W,"_gl_DrawID",Ae),qt.render(an[Ae]/k,ht[Ae])}else if(pe.isInstancedMesh)qt.renderInstances(Qe,nn,pe.count);else if(be.isInstancedBufferGeometry){let an=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,ht=Math.min(be.instanceCount,an);qt.renderInstances(Qe,nn,ht)}else qt.render(Qe,nn)};function Ke(L,Z,be,ee){N!==null&&L.isNodeMaterial&&N.setObject(ee,L),q===!0&&xe.setState(L,be,!1),L.transparent===!0&&L.side===ei&&L.forceSinglePass===!1?(L.side=En,L.needsUpdate=!0,Xt(L,Z,ee),L.side=Ls,L.needsUpdate=!0,Xt(L,Z,ee),L.side=ei):Xt(L,Z,ee)}this.compile=function(L,Z,be=null){be===null&&(be=L),N!==null&&N.renderStart(L,Z,be),w=fe.get(be),w.init(Z),v.push(w),be.traverseVisible(function(pe){pe.isLight&&pe.layers.test(Z.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),L!==be&&L.traverseVisible(function(pe){pe.isLight&&pe.layers.test(Z.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),me=this.localClippingEnabled,q=xe.init(this.clippingPlanes,me),q===!0&&xe.setGlobalState(this.clippingPlanes,Z),N!==null&&Ce.render(w.state.shadowsArray,be,Z);let ee=new Set;return L.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ve=pe.material;if(Ve)if(Array.isArray(Ve))for(let rt=0;rt<Ve.length;rt++){let We=Ve[rt];Ke(We,be,Z,pe),ee.add(We)}else Ke(Ve,be,Z,pe),ee.add(Ve)}),w=v.pop(),N!==null&&N.renderEnd(),ee},this.compileAsync=function(L,Z,be=null){let ee=this.compile(L,Z,be);return new Promise(pe=>{function Ve(){if(ee.forEach(function(rt){let et=j.get(rt).currentProgram;(et===void 0||et.isReady())&&ee.delete(rt)}),ee.size===0){pe(L);return}setTimeout(Ve,10)}ge.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Ye=null;function Ze(L){Ye&&Ye(L)}function $e(){He.stop()}function ct(){He.start()}let He=new gg;He.setAnimationLoop(Ze),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(L){Ye=L,b.setAnimationLoop(L),L===null?He.stop():He.start()},b.addEventListener("sessionstart",$e),b.addEventListener("sessionend",ct),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(L,Z);let be=b.enabled===!0&&b.isPresenting===!0,ee=A!==null&&(Y===null||be)&&A.begin(E,Y);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),b.enabled===!0&&b.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(b.cameraAutoUpdate===!0&&b.updateCamera(Z),Z=b.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,Z,Y),w=fe.get(L,v.length),w.init(Z),w.state.textureUnits=ie.getTextureUnits(),v.push(w),le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Fe.setFromArrayCamera(Z):re.setFromProjectionMatrix(le,ai,Z.reversedDepth),me=this.localClippingEnabled,q=xe.init(this.clippingPlanes,me),R=ke.get(L,m.length),R.init(),m.push(R),this.info.render.frame++,b.enabled===!0&&b.isPresenting===!0){let rt=E.xr.getDepthSensingMesh();rt!==null&&Pt(rt,Z,-1/0,E.sortObjects)}Pt(L,Z,0,E.sortObjects),R.finish(),N!==null&&N.updateLights(w.state.lightsArray),E.sortObjects===!0&&R.sort(Je,se),pt=b.enabled===!1||b.isPresenting===!1||b.hasDepthSensing()===!1,pt&&G.addToRenderList(R,L),this.info.autoReset===!0&&this.info.reset(),q===!0&&xe.beginShadows();let pe=w.state.shadowsArray;if(Ce.render(pe,L,Z),q===!0&&xe.endShadows(),(ee&&A.hasRenderPass())===!1){let rt=R.opaque,We=R.transmissive;if(w.setupLights(),Z.isArrayCamera){let et=Z.cameras;if(We.length>0)for(let dt=0,bt=et.length;dt<bt;dt++){let Dt=et[dt];yt(rt,We,L,Dt)}pt&&G.render(L);for(let dt=0,bt=et.length;dt<bt;dt++){let Dt=et[dt];vt(R,L,Dt,Dt.viewport)}}else We.length>0&&yt(rt,We,L,Z),pt&&G.render(L),vt(R,L,Z)}Y!==null&&z===0&&(ie.updateMultisampleRenderTarget(Y),ie.updateRenderTargetMipmap(Y)),ee&&A.end(E),L.isScene===!0&&L.onAfterRender(E,L,Z),Re.resetDefaultState(),H=-1,K=null,v.pop(),v.length>0?(w=v[v.length-1],ie.setTextureUnits(w.state.textureUnits),q===!0&&xe.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,N!==null&&N.renderEnd()};function Pt(L,Z,be,ee){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)be=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){let rt=Z.isArrayCamera?Fe:re;if(!L.frustumCulled||L.intersectsFrustum(rt)){ee&&at.setFromMatrixPosition(L.matrixWorld).applyMatrix4(le);let We=ae.update(L),et=L.material;et.visible&&R.push(L,We,et,be,at.z,null,Z)}}else if(L.isMesh||L.isLine||L.isPoints){let rt=Z.isArrayCamera?Fe:re;if(!L.frustumCulled||L.intersectsFrustum(rt)){let We=ae.update(L),et=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),at.copy(L.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),at.copy(We.boundingSphere.center)),at.applyMatrix4(L.matrixWorld).applyMatrix4(le)),Array.isArray(et)){let dt=We.groups;for(let bt=0,Dt=dt.length;bt<Dt;bt++){let Qe=dt[bt],Nt=et[Qe.materialIndex];Nt&&Nt.visible&&R.push(L,We,Nt,be,at.z,Qe,Z)}}else et.visible&&R.push(L,We,et,be,at.z,null,Z)}}}let Ve=L.children;for(let rt=0,We=Ve.length;rt<We;rt++)Pt(Ve[rt],Z,be,ee)}function vt(L,Z,be,ee){let{opaque:pe,transmissive:Ve,transparent:rt}=L;w.setupLightsView(be),q===!0&&xe.setGlobalState(E.clippingPlanes,be),ee&&Se.viewport(he.copy(ee)),pe.length>0&&Mt(pe,Z,be),Ve.length>0&&Mt(Ve,Z,be),rt.length>0&&Mt(rt,Z,be),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function yt(L,Z,be,ee){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let Qe=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new jn(1,1,{generateMipmaps:!0,type:Qe?wi:qn,minFilter:as,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let Ve=w.state.transmissionRenderTarget[ee.id],rt=ee.viewport||he;Ve.setSize(rt.z*E.transmissionResolutionScale,rt.w*E.transmissionResolutionScale);let We=E.getRenderTarget(),et=E.getActiveCubeFace(),dt=E.getActiveMipmapLevel();E.setRenderTarget(Ve),E.getClearColor(de),Ne=E.getClearAlpha(),Ne<1&&E.setClearColor(16777215,.5),E.clear(),pt&&G.render(be);let bt=E.toneMapping;E.toneMapping=ki;let Dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),q===!0&&xe.setGlobalState(E.clippingPlanes,ee),Mt(L,be,ee),ie.updateMultisampleRenderTarget(Ve),ie.updateRenderTargetMipmap(Ve),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Nt=0,nn=Z.length;Nt<nn;Nt++){let Vt=Z[Nt],{object:qt,geometry:an,material:ht,group:C}=Vt;if(ht.side===ei&&qt.layers.test(ee.layers)){let k=ht.side;ht.side=En,ht.needsUpdate=!0,mt(qt,be,ee,an,ht,C),ht.side=k,ht.needsUpdate=!0,Qe=!0}}Qe===!0&&(ie.updateMultisampleRenderTarget(Ve),ie.updateRenderTargetMipmap(Ve))}E.setRenderTarget(We,et,dt),E.setClearColor(de,Ne),Dt!==void 0&&(ee.viewport=Dt),E.toneMapping=bt}function Mt(L,Z,be){let ee=Z.isScene===!0?Z.overrideMaterial:null;for(let pe=0,Ve=L.length;pe<Ve;pe++){let rt=L[pe],{object:We,geometry:et,group:dt}=rt,bt=rt.material;bt.allowOverride===!0&&ee!==null&&(bt=ee),We.layers.test(be.layers)&&mt(We,Z,be,et,bt,dt)}}function mt(L,Z,be,ee,pe,Ve){N!==null&&pe.isNodeMaterial&&N.setObject(L,pe),L.onBeforeRender(E,Z,be,ee,pe,Ve),L.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),pe.onBeforeRender(E,Z,be,ee,L,Ve),pe.transparent===!0&&pe.side===ei&&pe.forceSinglePass===!1?(pe.side=En,pe.needsUpdate=!0,E.renderBufferDirect(be,Z,ee,pe,L,Ve),pe.side=Ls,pe.needsUpdate=!0,E.renderBufferDirect(be,Z,ee,pe,L,Ve),pe.side=ei):E.renderBufferDirect(be,Z,ee,pe,L,Ve),L.onAfterRender(E,Z,be,ee,pe,Ve)}function Lt(L){let Z=0;for(let be of L)be.texture!==null&&Z++;return Z}function Xt(L,Z,be){Z.isScene!==!0&&(Z=Ue);let ee=j.get(L),pe=w.state.lights,Ve=w.state.shadowsArray,rt=pe.state.version,We=ce.getParameters(L,pe.state,Ve,Z,be,w.state.lightProbeGridArray),et=ce.getProgramCacheKey(We),dt=ee.programs;ee.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?Z.environment:null,ee.fog=Z.fog;let bt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ee.envMap=P.get(L.envMap||ee.environment,bt),ee.envMapRotation=ee.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,dt===void 0&&(L.addEventListener("dispose",ye),dt=new Map,ee.programs=dt,ee.programVariants=new Map);let Dt=dt.get(et);if(Dt!==void 0){if(ee.currentProgram===Dt&&ee.lightsStateVersion===rt)return vi(L,We),Dt}else We.uniforms=ce.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,be,We),L.onBeforeCompile(We,E),Dt=ce.acquireProgram(We,et),dt.set(et,Dt),ee.uniforms=We.uniforms;let Qe=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Qe.clippingPlanes=xe.uniform),vi(L,We),ee.needsLights=Pi(L),ee.lightsStateVersion=rt,ee.needsLights&&(Qe.ambientLightColor.value=pe.state.ambient,Qe.lightProbe.value=pe.state.probe,Qe.sunLights.value=pe.state.sun,Qe.sunLightShadows.value=pe.state.sunShadow,Qe.directionalLights.value=pe.state.directional,Qe.directionalLightShadows.value=pe.state.directionalShadow,Qe.spotLights.value=pe.state.spot,Qe.spotLightShadows.value=pe.state.spotShadow,Qe.rectAreaLights.value=pe.state.rectArea,Qe.ltc_1.value=pe.state.rectAreaLTC1,Qe.ltc_2.value=pe.state.rectAreaLTC2,Qe.pointLights.value=pe.state.point,Qe.pointLightShadows.value=pe.state.pointShadow,Qe.hemisphereLights.value=pe.state.hemi,Qe.sunShadowMatrix.value=pe.state.sunShadowMatrix,Qe.sunShadowCascade.value=pe.state.sunShadowCascade,Qe.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Qe.spotLightMatrix.value=pe.state.spotLightMatrix,Qe.spotLightMap.value=pe.state.spotLightMap,Qe.pointShadowMatrix.value=pe.state.pointShadowMatrix),ee.numLightProbeGrids=Lt(w.state.lightProbeGridArray),ee.currentProgram=Dt,ee.uniformsList=null,Dt}function fn(L,Z,be,ee,pe){let Ve=j.get(L),rt=Ve.currentProgram.id+","+ee+","+pe,We=Ve.programVariants.get(rt);return We===void 0?(We=Xt(L,Z,be),Ve.programVariants.set(rt,We)):(Ve.currentProgram=We,Ve.uniformsList=null,Ve.outputColorSpace=ee,Ve.toneMapping=pe),We}function jt(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=io.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function vi(L,Z){let be=j.get(L);be.outputColorSpace=Z.outputColorSpace,be.batching=Z.batching,be.batchingColor=Z.batchingColor,be.instancing=Z.instancing,be.instancingColor=Z.instancingColor,be.instancingMorph=Z.instancingMorph,be.skinning=Z.skinning,be.morphTargets=Z.morphTargets,be.morphNormals=Z.morphNormals,be.morphColors=Z.morphColors,be.morphTargetsCount=Z.morphTargetsCount,be.numClippingPlanes=Z.numClippingPlanes,be.numIntersection=Z.numClipIntersection,be.vertexAlphas=Z.vertexAlphas,be.vertexTangents=Z.vertexTangents,be.toneMapping=Z.toneMapping}function xr(L,Z,be,ee,pe){Z.isScene!==!0&&(Z=Ue),ie.resetTextureUnits();let Ve=Z.fog,rt=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?Z.environment:null,We=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ot.workingColorSpace,et=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,dt=P.get(ee.envMap||rt,et),bt=ee.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,Dt=!!be.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Qe=!!be.morphAttributes.position,Nt=!!be.morphAttributes.normal,nn=!!be.morphAttributes.color,Vt=ki;ee.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Vt=E.toneMapping);let qt=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,an=qt!==void 0?qt.length:0,ht=j.get(ee),C=w.state.lights;if(q===!0&&(me===!0||L!==K)){let $t=L===K&&ee.id===H;xe.setState(ee,L,$t)}let k=!1,Q=!1;ee.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==C.state.version||pe.isBatchedMesh&&ht.batching===!1||!pe.isBatchedMesh&&ht.batching===!0||pe.isBatchedMesh&&ht.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&ht.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&ht.instancing===!1||!pe.isInstancedMesh&&ht.instancing===!0||pe.isSkinnedMesh&&ht.skinning===!1||!pe.isSkinnedMesh&&ht.skinning===!0||pe.isInstancedMesh&&ht.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&ht.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&ht.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&ht.instancingMorph===!1&&pe.morphTexture!==null||ht.envMap!==dt||ee.fog===!0&&ht.fog!==Ve||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==xe.numPlanes||ht.numIntersection!==xe.numIntersection)||ht.vertexAlphas!==bt||ht.vertexTangents!==Dt||ht.morphTargets!==Qe||ht.morphNormals!==Nt||ht.morphColors!==nn||ht.morphTargetsCount!==an||ht.numLightProbeGrids!==Lt(w.state.lightProbeGridArray)?k=!0:(ht.outputColorSpace!==We||ht.toneMapping!==Vt)&&(Q=!0):(k=!0,ht.__version=ee.version);let Ae=ht.currentProgram;(k===!0||Q===!0)&&(Ae=Q===!0?fn(ee,Z,pe,We,Vt):Xt(ee,Z,pe),N&&ee.isNodeMaterial&&N.onUpdateProgram(ee,Ae,ht));let nt=!1,lt=!1,At=!1,xt=Ae.getUniforms(),Zt=ht.uniforms;if(Se.useProgram(Ae.program)&&(nt=!0,lt=!0,At=!0),ee.id!==H&&(H=ee.id,lt=!0),nt||K!==L){Se.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xt.setValue(W,"projectionMatrix",L.projectionMatrix),xt.setValue(W,"viewMatrix",L.matrixWorldInverse);let vn=xt.map.cameraPosition;vn!==void 0&&vn.setValue(W,Ee.setFromMatrixPosition(L.matrixWorld)),Ie.logarithmicDepthBuffer&&xt.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),K!==L&&(K=L,lt=!0,At=!0)}if(ht.needsLights&&(C.state.sunShadowMap.length>0&&xt.setValue(W,"sunShadowMap",C.state.sunShadowMap,ie),C.state.directionalShadowMap.length>0&&xt.setValue(W,"directionalShadowMap",C.state.directionalShadowMap,ie),C.state.spotShadowMap.length>0&&xt.setValue(W,"spotShadowMap",C.state.spotShadowMap,ie),C.state.pointShadowMap.length>0&&xt.setValue(W,"pointShadowMap",C.state.pointShadowMap,ie)),pe.isSkinnedMesh){xt.setOptional(W,pe,"bindMatrix"),xt.setOptional(W,pe,"bindMatrixInverse");let $t=pe.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),xt.setValue(W,"boneTexture",$t.boneTexture,ie))}pe.isBatchedMesh&&(xt.setOptional(W,pe,"batchingTexture"),xt.setValue(W,"batchingTexture",pe._matricesTexture,ie),xt.setOptional(W,pe,"batchingIdTexture"),xt.setValue(W,"batchingIdTexture",pe._indirectTexture,ie),xt.setOptional(W,pe,"batchingColorTexture"),pe._colorsTexture!==null&&xt.setValue(W,"batchingColorTexture",pe._colorsTexture,ie));let Mn=be.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ue.update(pe,be,Ae),(lt||ht.receiveShadow!==pe.receiveShadow)&&(ht.receiveShadow=pe.receiveShadow,xt.setValue(W,"receiveShadow",pe.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&Z.environment!==null&&(Zt.envMapIntensity.value=Z.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Yw()),lt){if(xt.setValue(W,"toneMappingExposure",E.toneMappingExposure),ht.needsLights&&Xs(Zt,At),Ve&&ee.fog===!0&&we.refreshFogUniforms(Zt,Ve),we.refreshMaterialUniforms(Zt,ee,De,Be,w.state.transmissionRenderTarget[L.id]),ht.needsLights&&ht.numLightProbeGrids>0){let $t=M,vn=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&($t.textures[vn]=Zi.texture,$t.min[vn]=Zi.boundingBox.min,$t.max[vn]=Zi.boundingBox.max,$t.resolution[vn]=Zi.resolution,vn++);for(let Zi in $t)$t[Zi].length=vn;Zt.probesSH.value=$t.textures,Zt.probesMin.value=$t.min,Zt.probesMax.value=$t.max,Zt.probesResolution.value=$t.resolution}io.upload(W,jt(ht),Zt,ie)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(io.upload(W,jt(ht),Zt,ie),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(W,"center",pe.center),xt.setValue(W,"modelViewMatrix",pe.modelViewMatrix),xt.setValue(W,"normalMatrix",pe.normalMatrix),xt.setValue(W,"modelMatrix",pe.matrixWorld),ee.uniformsGroups!==void 0){let $t=ee.uniformsGroups;for(let vn=0,Zi=$t.length;vn<Zi;vn++){let Dp=$t[vn];qe.update(Dp,Ae),qe.bind(Dp,Ae)}}return Ae}function Xs(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.sunLights.needsUpdate=Z,L.sunLightShadows.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Pi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(L,Z,be){let ee=j.get(L);ee.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),j.get(L.texture).__webglTexture=Z,j.get(L.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:be,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Z){let be=j.get(L);be.__webglFramebuffer=Z,be.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,be=0){Y=L,B=Z,z=be;let ee=null,pe=!1,Ve=!1;if(L){let We=j.get(L);if(We.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(W.FRAMEBUFFER,We.__webglFramebuffer),he.copy(L.viewport),Me.copy(L.scissor),Xe=L.scissorTest,Se.viewport(he),Se.scissor(Me),Se.setScissorTest(Xe),H=-1;return}else if(We.__webglFramebuffer===void 0)ie.setupRenderTarget(L);else if(We.__hasExternalTextures)ie.rebindTextures(L,j.get(L.texture).__webglTexture,j.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let bt=L.depthTexture;if(We.__boundDepthTexture!==bt){if(bt!==null&&j.has(bt)&&(L.width!==bt.image.width||L.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(L)}}let et=L.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ve=!0);let dt=j.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dt[Z])?ee=dt[Z][be]:ee=dt[Z],pe=!0):L.samples>0&&ie.useMultisampledRTT(L)===!1?ee=j.get(L).__webglMultisampledFramebuffer:Array.isArray(dt)?ee=dt[be]:ee=dt,he.copy(L.viewport),Me.copy(L.scissor),Xe=L.scissorTest}else he.copy(ve).multiplyScalar(De).floor(),Me.copy(_e).multiplyScalar(De).floor(),Xe=te;if(be!==0&&(ee=U),Se.bindFramebuffer(W.FRAMEBUFFER,ee)&&Se.drawBuffers(L,ee),Se.viewport(he),Se.scissor(Me),Se.setScissorTest(Xe),pe){let We=j.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,We.__webglTexture,be)}else if(Ve){let We=Z;for(let et=0;et<L.textures.length;et++){let dt=j.get(L.textures[et]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+et,dt.__webglTexture,be,We)}}else if(L!==null&&be!==0){let We=j.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,We.__webglTexture,be)}H=-1};function Ii(L){let Z=j.get(L);return(Z.__readFormat!==L.format||Z.__readType!==L.type)&&(Z.__readFormat=L.format,Z.__readType=L.type,Z.__formatReadable=Ie.textureFormatReadable(L.format),Z.__typeReadable=Ie.textureTypeReadable(L.type)),Z}this.readRenderTargetPixels=function(L,Z,be,ee,pe,Ve,rt,We=0){if(!(L&&L.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=j.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&rt!==void 0&&(et=et[rt],Array.isArray(et)&&(et=et[0])),et){Se.bindFramebuffer(W.FRAMEBUFFER,et);try{let dt=L.textures[We],bt=dt.format,Dt=dt.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+We);let Qe=Ii(dt);if(Qe.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ee&&be>=0&&be<=L.height-pe&&W.readPixels(Z,be,ee,pe,Te.convert(bt),Te.convert(Dt),Ve)}finally{let dt=Y!==null?j.get(Y).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,be,ee,pe,Ve,rt,We=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=j.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&rt!==void 0&&(et=et[rt],Array.isArray(et)&&(et=et[0])),et)if(Z>=0&&Z<=L.width-ee&&be>=0&&be<=L.height-pe){Se.bindFramebuffer(W.FRAMEBUFFER,et);let dt=L.textures[We],bt=dt.format,Dt=dt.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+We);let Qe=Ii(dt);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.bufferData(W.PIXEL_PACK_BUFFER,Ve.byteLength,W.STREAM_READ),W.readPixels(Z,be,ee,pe,Te.convert(bt),Te.convert(Dt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let nn=Y!==null?j.get(Y).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,nn);let Vt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Gm(W,Vt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ve),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Nt),W.deleteSync(Vt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Z=null,be=0){let ee=Math.pow(2,-be),pe=Math.floor(L.image.width*ee),Ve=Math.floor(L.image.height*ee),rt=Z!==null?Z.x:0,We=Z!==null?Z.y:0;ie.setTexture2D(L,0),W.copyTexSubImage2D(W.TEXTURE_2D,be,0,0,rt,We,pe,Ve),Se.unbindTexture()},this.copyTextureToTexture=function(L,Z,be=null,ee=null,pe=0,Ve=0){let rt,We,et,dt,bt,Dt,Qe,Nt,nn,Vt=L.isCompressedTexture?L.mipmaps[Ve]:L.image;if(be!==null)rt=be.max.x-be.min.x,We=be.max.y-be.min.y,et=be.isBox3?be.max.z-be.min.z:1,dt=be.min.x,bt=be.min.y,Dt=be.isBox3?be.min.z:0;else{let xt=Math.pow(2,-pe);rt=Math.floor(Vt.width*xt),We=Math.floor(Vt.height*xt),L.isDataArrayTexture?et=Vt.depth:L.isData3DTexture?et=Math.floor(Vt.depth*xt):et=1,dt=0,bt=0,Dt=0}ee!==null?(Qe=ee.x,Nt=ee.y,nn=ee.z):(Qe=0,Nt=0,nn=0);let qt=Te.convert(Z.format),an=Te.convert(Z.type),ht;Z.isData3DTexture?(ie.setTexture3D(Z,0),ht=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ie.setTexture2DArray(Z,0),ht=W.TEXTURE_2D_ARRAY):(ie.setTexture2D(Z,0),ht=W.TEXTURE_2D),Se.activeTexture(W.TEXTURE0),Se.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),Se.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Se.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let C=Se.getParameter(W.UNPACK_ROW_LENGTH),k=Se.getParameter(W.UNPACK_IMAGE_HEIGHT),Q=Se.getParameter(W.UNPACK_SKIP_PIXELS),Ae=Se.getParameter(W.UNPACK_SKIP_ROWS),nt=Se.getParameter(W.UNPACK_SKIP_IMAGES);Se.pixelStorei(W.UNPACK_ROW_LENGTH,Vt.width),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Vt.height),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,dt),Se.pixelStorei(W.UNPACK_SKIP_ROWS,bt),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,Dt);let lt=L.isDataArrayTexture||L.isData3DTexture,At=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){let xt=j.get(L),Zt=j.get(Z),Mn=j.get(xt.__renderTarget),$t=j.get(Zt.__renderTarget);Se.bindFramebuffer(W.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let vn=0;vn<et;vn++)lt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,j.get(L).__webglTexture,pe,Dt+vn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,j.get(Z).__webglTexture,Ve,nn+vn)),W.blitFramebuffer(dt,bt,dt+rt,bt+We,Qe,Nt,Qe+rt,Nt+We,W.DEPTH_BUFFER_BIT,W.NEAREST);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(pe!==0||L.isRenderTargetTexture||j.has(L)){let xt=j.get(L),Zt=j.get(Z);Se.bindFramebuffer(W.READ_FRAMEBUFFER,D),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let Mn=0;Mn<et;Mn++)lt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xt.__webglTexture,pe,Dt+Mn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,pe),At?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.__webglTexture,Ve,nn+Mn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Zt.__webglTexture,Ve),pe!==0?W.blitFramebuffer(dt,bt,dt+rt,bt+We,Qe,Nt,Qe+rt,Nt+We,W.COLOR_BUFFER_BIT,W.NEAREST):At?W.copyTexSubImage3D(ht,Ve,Qe,Nt,nn+Mn,dt,bt,rt,We):W.copyTexSubImage2D(ht,Ve,Qe,Nt,dt,bt,rt,We);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else At?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(ht,Ve,Qe,Nt,nn,rt,We,et,qt,an,Vt.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(ht,Ve,Qe,Nt,nn,rt,We,et,qt,Vt.data):W.texSubImage3D(ht,Ve,Qe,Nt,nn,rt,We,et,qt,an,Vt):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ve,Qe,Nt,rt,We,qt,an,Vt.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ve,Qe,Nt,Vt.width,Vt.height,qt,Vt.data):W.texSubImage2D(W.TEXTURE_2D,Ve,Qe,Nt,rt,We,qt,an,Vt);Se.pixelStorei(W.UNPACK_ROW_LENGTH,C),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,k),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,Q),Se.pixelStorei(W.UNPACK_SKIP_ROWS,Ae),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,nt),Ve===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&W.generateMipmap(ht),Se.unbindTexture()},this.initRenderTarget=function(L){j.get(L).__webglFramebuffer===void 0&&ie.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ie.setTextureCube(L,0):L.isData3DTexture?ie.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ie.setTexture2DArray(L,0):ie.setTexture2D(L,0),Se.unbindTexture()},this.resetState=function(){B=0,z=0,Y=null,Se.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var oo=class i extends It{constructor(){let e=i.SkyShader,t=new Gn({name:e.name,uniforms:no.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:En,depthWrite:!1});super(new rn(1,1,1),t),this.isSky=!0}};oo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new ne},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ao={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sprint:"ShiftLeft",crouch:"ControlLeft",slot1:"Digit1",slot2:"Digit2",slot3:"Digit3",slot4:"Digit4",slot5:"Digit5",pickaxe:"KeyF",wall:"KeyQ",floor:"KeyX",ramp:"KeyC",roof:"KeyV",edit:"KeyG",matCycle:"KeyT",use:"KeyE",reload:"KeyR",map:"KeyM",scoreboard:"Tab",camera:"KeyP",emote:"KeyJ",chat:"Enter",ptt:"KeyK",drop:"KeyZ",rushCombo:"KeyB",boxCombo:"KeyN"},Rg={forward:"Move forward",back:"Move back",left:"Strafe left",right:"Strafe right",jump:"Jump / deploy",sprint:"Walk (hold) \xB7 Boost in Surf Ball",crouch:"Crouch",slot1:"Slot 1",slot2:"Slot 2",slot3:"Slot 3",slot4:"Slot 4",slot5:"Slot 5",pickaxe:"Harvest tool",wall:"Build: wall",floor:"Build: floor",ramp:"Build: ramp",roof:"Build: cone roof",edit:"Edit",matCycle:"Cycle material",use:"Interact / pick up",reload:"Reload",map:"Map",scoreboard:"Scoreboard",camera:"First/third person",emote:"Emote",chat:"Chat",ptt:"Push to talk",drop:"Drop item",rushCombo:"Simple Build: rush (ramp+wall)",boxCombo:"Simple Build: shell box"},Cg={low:{resScale:.75,viewDist:600,shadows:0,textures:0,effects:0,aa:!1,water:0,foliage:0},medium:{resScale:1,viewDist:1100,shadows:1,textures:1,effects:1,aa:!1,water:1,foliage:1},high:{resScale:1,viewDist:1600,shadows:2,textures:1,effects:2,aa:!0,water:1,foliage:2},ultra:{resScale:1.25,viewDist:2400,shadows:3,textures:1,effects:2,aa:!0,water:1,foliage:2}},Ag={preset:"medium",...Cg.medium,fpsCap:0,showFps:!1,fov:80,sens:1,adsSens:.7,invertY:!1,camera:"third",toggleSprint:!1,toggleAds:!1,master:.8,sfx:.9,music:.4,voiceVol:1,voice:"off",simpleBuild:!0,simpleEdit:!1,editOnRelease:!1,showDamage:!0,keys:{...ao}},ot=Kw();function Kw(){try{let i=JSON.parse(localStorage.getItem("rt_settings")||"{}");return{...Ag,...i,keys:{...ao,...i.keys||{}}}}catch{return{...Ag,keys:{...ao}}}}var Zw=[];function Oi(){localStorage.setItem("rt_settings",JSON.stringify(ot));for(let i of Zw)i()}function zd(i){ot.preset=i,i!=="custom"&&Object.assign(ot,Cg[i]),Oi()}function Pg(){if(localStorage.getItem("rt_settings"))return;let i=navigator.deviceMemory||4,e=navigator.hardwareConcurrency||4;zd(i<=4||e<=4?"low":"medium")}function yn(i){return i?i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):{ShiftLeft:"L-Shift",ControlLeft:"L-Ctrl",Space:"Space",Tab:"Tab",Enter:"Enter",Mouse3:"Mouse 4",Mouse4:"Mouse 5",Backquote:"`"}[i]||i:"\u2014"}var Ig=["Biofiber","Basalt","Alloy"],Hd=[150,300,450],Ta=10,Lg=9,Dg=["Common","Uncommon","Rare","Epic","Legendary"],us=["#b9c3cc","#4fd18b","#3aa0ff","#b46cff","#ffb33a"];var Tn={pistol:{id:"pistol",cls:"pistol",name:"Pulse Pistol",kind:"gun",dmg:24,head:2,rate:6.5,mag:16,reload:1.3,ammo:"light",spread:.025,adsSpread:.012,pellets:1,range:120,falloff:.6,structMul:1,auto:!1,zoom:1.2},revolver:{id:"revolver",cls:"pistol",name:"Ion Hand Cannon",kind:"gun",dmg:52,head:2,rate:1.4,mag:6,reload:2.2,ammo:"heavy",spread:.02,adsSpread:.006,pellets:1,range:160,falloff:.7,structMul:1,auto:!1,zoom:1.3},smg:{id:"smg",cls:"smg",name:"Flux SMG",kind:"gun",dmg:16,head:1.75,rate:13,mag:30,reload:2,ammo:"light",spread:.04,adsSpread:.028,pellets:1,range:90,falloff:.5,structMul:1,auto:!0,zoom:1.2},swarm:{id:"swarm",cls:"smg",name:"Swarm Needler",kind:"gun",dmg:12,head:1.5,rate:18,mag:40,reload:2.4,ammo:"light",spread:.05,adsSpread:.035,pellets:1,range:70,falloff:.5,structMul:1,auto:!0,zoom:1.15},ar:{id:"ar",cls:"ar",name:"Tidal Pulse Rifle",kind:"gun",dmg:31,head:1.6,rate:5.5,mag:30,reload:2.3,ammo:"medium",spread:.03,adsSpread:.006,pellets:1,range:220,falloff:.75,structMul:1,auto:!0,zoom:1.6},burst:{id:"burst",cls:"ar",name:"Riptide Burst Rifle",kind:"gun",dmg:29,head:1.6,rate:3.2,mag:24,reload:2.4,ammo:"medium",spread:.028,adsSpread:.006,pellets:1,range:220,falloff:.75,structMul:1,auto:!1,zoom:1.6,burst:3},heavyar:{id:"heavyar",cls:"ar",name:"Anchor Plasma Rifle",kind:"gun",dmg:42,head:1.5,rate:3.6,mag:20,reload:2.8,ammo:"medium",spread:.04,adsSpread:.01,pellets:1,range:240,falloff:.8,structMul:1.1,auto:!0,zoom:1.7},shotgun:{id:"shotgun",cls:"shotgun",name:"Breaker Scattergun",kind:"gun",dmg:9,head:1.8,rate:1.1,mag:5,reload:4.4,ammo:"shells",spread:.09,adsSpread:.075,pellets:10,range:40,falloff:.3,structMul:1,auto:!1,zoom:1.15},tacshot:{id:"tacshot",cls:"shotgun",name:"Squall Auto Scatter",kind:"gun",dmg:7,head:1.6,rate:2.2,mag:8,reload:5,ammo:"shells",spread:.1,adsSpread:.085,pellets:9,range:35,falloff:.3,structMul:1,auto:!0,zoom:1.15},sniper:{id:"sniper",cls:"sniper",name:"Longline Rail Sniper",kind:"gun",dmg:105,head:2.5,rate:.35,mag:1,reload:2.6,ammo:"heavy",spread:.08,adsSpread:0,pellets:1,range:700,falloff:1,structMul:1.2,auto:!1,zoom:4},marksman:{id:"marksman",cls:"sniper",name:"Harpoon Marksman DMR",kind:"gun",dmg:62,head:2,rate:1.6,mag:8,reload:2.3,ammo:"heavy",spread:.05,adsSpread:.002,pellets:1,range:450,falloff:.9,structMul:1,auto:!1,zoom:2.6},launcher:{id:"launcher",cls:"explosive",name:"Depth Charge Launcher",kind:"launcher",dmg:105,head:1,rate:.8,mag:1,reload:3,ammo:"charges",spread:.01,adsSpread:0,pellets:1,range:400,falloff:1,structMul:4,auto:!1,zoom:1.3,radius:5,speed:60},mortar:{id:"mortar",cls:"explosive",name:"Arc Mortar",kind:"launcher",dmg:70,head:1,rate:1.3,mag:4,reload:3,ammo:"charges",spread:.015,adsSpread:0,pellets:1,range:300,falloff:1,structMul:3,auto:!1,zoom:1.2,radius:4,speed:38,fuse:0},grenade:{id:"grenade",cls:"throwable",name:"Plasma Grenade",kind:"throw",dmg:95,head:1,rate:1.2,mag:1,reload:0,ammo:null,spread:0,adsSpread:0,pellets:1,range:0,falloff:1,structMul:3,auto:!1,zoom:1,radius:5,fuse:2.2,speed:24,stack:6},sticky:{id:"sticky",cls:"throwable",name:"Barnacle Sticky Mine",kind:"throw",dmg:80,head:1,rate:1.2,mag:1,reload:0,ammo:null,spread:0,adsSpread:0,pellets:1,range:0,falloff:1,structMul:4,auto:!1,zoom:1,radius:4,fuse:3,sticky:!0,speed:26,stack:6},geyser:{id:"geyser",cls:"throwable",name:"Gravity Geyser",kind:"throw",dmg:0,head:1,rate:1.5,mag:1,reload:0,ammo:null,spread:0,adsSpread:0,pellets:1,range:0,falloff:1,structMul:0,auto:!1,zoom:1,radius:6,fuse:.9,knock:26,speed:22,stack:4},inkcloud:{id:"inkcloud",cls:"throwable",name:"Ink Smoke Drone",kind:"throw",dmg:0,head:1,rate:1.2,mag:1,reload:0,ammo:null,spread:0,adsSpread:0,pellets:1,range:0,falloff:1,structMul:0,auto:!1,zoom:1,radius:7,fuse:1.2,speed:22,stack:4}},FP=Object.keys(Tn),sr={kelp:{id:"kelp",name:"Nano Bandage",heal:15,healCap:75,shield:0,shieldCap:0,use:3,stack:15},coral:{id:"coral",name:"Med Core",heal:100,healCap:100,shield:0,shieldCap:0,use:8,stack:3},shell:{id:"shell",name:"Shield Cell",heal:0,healCap:0,shield:25,shieldCap:50,use:2,stack:6},pearl:{id:"pearl",name:"Shield Battery",heal:0,healCap:0,shield:50,shieldCap:100,use:5,stack:3},fizz:{id:"fizz",name:"Seafoam Stim",heal:15,healCap:100,shield:15,shieldCap:100,use:1.5,stack:4},urchin:{id:"urchin",name:"Urchin Ration",heal:5,healCap:100,shield:0,shieldCap:0,use:.2,stack:10}};var Ng=[{wait:60,shrink:50,radius:420,dps:1},{wait:50,shrink:45,radius:250,dps:2},{wait:45,shrink:40,radius:140,dps:5},{wait:35,shrink:35,radius:70,dps:8},{wait:30,shrink:30,radius:30,dps:10},{wait:20,shrink:30,radius:0,dps:12}];var Gd=[{id:"br_solo",name:"Battle Royale Solo",desc:"50 drop, 1 survives. Bots fill empty spots.",map:"br",max:50,team:1,respawn:!1,seconds:0,buildToggle:!0},{id:"br_duos",name:"Battle Royale Duos",desc:"Teams of 2. Last team standing.",map:"br",max:50,team:2,respawn:!1,seconds:0,buildToggle:!0},{id:"br_squads",name:"Battle Royale Squads",desc:"Teams of 4. Last team standing.",map:"br",max:48,team:4,respawn:!1,seconds:0,buildToggle:!0},{id:"ffa",name:"Free-for-All",desc:"Respawns on the PvP arena. Most eliminations in 8 minutes wins.",map:"arena",max:16,team:1,respawn:!0,seconds:480,buildToggle:!0},{id:"tdm",name:"Team Deathmatch",desc:"Reefs vs Tides. First team to 40.",map:"arena",max:16,team:8,respawn:!0,seconds:600,buildToggle:!0},{id:"boxfight",name:"Box Fights",desc:"2 teams start boxed in. Round-based, building on.",map:"box",max:8,team:4,respawn:!1,seconds:0,buildToggle:!0},{id:"gungame",name:"Gun Game",desc:"Every elimination upgrades your weapon. First through the list wins.",map:"arena",max:12,team:1,respawn:!0,seconds:600,buildToggle:!0},{id:"creative",name:"Sandbox",desc:"Infinite materials, every item, practise builds and edits.",map:"arena",max:8,team:1,respawn:!0,seconds:3600,buildToggle:!1},{id:"soccer",name:"Surf Ball",desc:"Rocket-boosted buggies, a giant ball, two goals.",map:"pitch",max:8,team:4,respawn:!0,seconds:300,buildToggle:!1}],rr=Object.fromEntries(Gd.map(i=>[i.id,i])),Ug=["launcher","heavyar","ar","burst","tacshot","shotgun","smg","swarm","marksman","sniper","revolver","pistol"],eu=1e3;function zi(i){return 1+Math.floor(i/eu)}var Us=[{id:"deckhand",name:"Deckhand",level:1,desc:"Standard issue for every new crew member.",style:"cap",variants:[["#2f6fb3","#e8e2d0","#ffb33a","#d9a27a"],["#b33a3a","#e8e2d0","#2f6fb3","#8d5a3b"],["#3a8f5c","#1d2b33","#f2d15a","#f1c9a5"]]},{id:"tidecaller",name:"Tidecaller",level:2,desc:"Hears the currents before they turn.",style:"hood",variants:[["#1b4f72","#4fd1c5","#e0fbff","#c48f6a"],["#3d1b72","#a26bff","#f5e6ff","#e9c3a3"],["#0f3b2e","#6fe39f","#eaffef","#7a4b2f"]]},{id:"reefranger",name:"Reef Ranger",level:3,desc:"Patrols the coral walls at dawn.",style:"ranger",variants:[["#ff7a59","#2c3e50","#ffd166","#e0ac85"],["#ef476f","#073b4c","#06d6a0","#a86f4c"],["#f4a259","#264653","#e9c46a","#f3d2b3"]]},{id:"abyssdiver",name:"Abyss Diver",level:4,desc:"Brass helmet, nerves of steel.",style:"diver",variants:[["#b8860b","#3b4a54","#9fe7ff","#2a2a2a"],["#8a9ba8","#1f2a30","#ff6b6b","#2a2a2a"],["#3c6e71","#d9d9d9","#ffe066","#2a2a2a"]]},{id:"lantern",name:"Lantern Angler",level:5,desc:"Lights the way through the deep dark.",style:"angler",variants:[["#1a1d3b","#5b5fc7","#fff59d","#3f4370"],["#2b0f2f","#c0397b","#ffe0f0","#4f1d52"],["#0d2b26","#1fbf8f","#d5fff2","#1f4a42"]]},{id:"coralknight",name:"Coral Knight",level:6,desc:"Armour grown, not forged.",style:"knight",variants:[["#e76f51","#f4e1d2","#2a9d8f","#e2b48f"],["#f72585","#fde2f3","#4cc9f0","#b57a56"],["#ff9f1c","#fff3e0","#2ec4b6","#6e4630"]]},{id:"stormpetrel",name:"Storm Petrel",level:8,desc:"Rides the front edge of the Surge.",style:"wings",variants:[["#2d3142","#bfc0c0","#ef8354","#d6a07e"],["#14213d","#e5e5e5","#fca311","#8b5a3c"],["#3c096c","#e0aaff","#ff9e00","#f0c8a8"]]},{id:"kraken",name:"Kraken Kid",level:10,desc:"Eight arms, zero chill.",style:"tentacle",variants:[["#7b2cbf","#ff6d00","#fefae0","#9d4edd"],["#2b9348","#ffba08","#fefae0","#55a630"],["#d00000","#ffba08","#fefae0","#e85d04"]]},{id:"lighthouse",name:"Keeper",level:12,desc:"The lighthouse never sleeps, and neither do they.",style:"keeper",variants:[["#f1faee","#e63946","#ffd60a","#d4a373"],["#1d3557","#f1faee","#ffd60a","#a26a42"],["#333533","#f5cb5c","#e8eddf","#e0b18d"]]},{id:"undertow",name:"Undertow",level:15,desc:"The pull beneath the waves. Legendary.",style:"undertow",variants:[["#0a2a4a","#1e90ff","#7fdbff","#0e1b2a"],["#000000","#00e5ff","#ffffff","#081018"],["#08245c","#5ad1ff","#ffd700","#0e1b2a"]]}],kg=[{id:"wave",name:"Ahoy",level:1},{id:"dance",name:"Tide Shuffle",level:2},{id:"flex",name:"Anchor Flex",level:5},{id:"spin",name:"Whirlpool",level:9}],co=["none","pick","build",...Object.keys(Tn),...Object.keys(sr)],OP=Object.fromEntries(co.map((i,e)=>[i,e]));function Aa(i){return Tn[i]?.name||sr[i]?.name||i}var Bg=1;var Fg=4;var Og=16;function Hg(i){let e=i>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function tu(i,e,t){let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,2246822519)|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var zg=i=>i*i*(3-2*i);function Jw(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=zg(i-n),o=zg(e-s),a=tu(n,s,t),l=tu(n+1,s,t),c=tu(n,s+1,t),u=tu(n+1,s+1,t),d=a+(l-a)*r,h=c+(u-c)*r;return d+(h-d)*o}function nu(i,e,t,n){let s=.5,r=1,o=0,a=0;for(let l=0;l<n;l++)o+=Jw(i*r,e*r,t+l*101)*s,a+=s,s*=.5,r*=2;return o/a}function Vd(i,e,t){let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}var or=0,Xd=1,qd=2,$d=3,Yd=4,su=5,ar=6,ru=7,Kd=8,lo=9,ti=10,jw=[["Lighthouse Point",820,-720,80],["Coral Cove",-620,-640,90],["Kelp Hollow",-100,60,110],["Barnacle Bay",720,470,90],["Driftwood Docks",-840,480,80],["Saltmarsh",120,760,85],["Anchor Heights",260,-340,90],["Siren Ridge",-760,-80,80],["Shipwreck Shoals",820,-60,70],["Pearl Market",-300,-300,90],["Gull Rock",-360,620,70],["Tidepool Terrace",380,260,80],["Brine Works",-60,-760,90],["Seastack Spires",560,-980,60],["Mangrove Maze",-960,-420,70],["Foghorn Fields",420,1e3,70],["Sunken Steps",-520,200,70],["Conch Corner",100,-40,60]];function Qw(i,e,t,n,s){if(i==="box"||i==="pitch")return .02;let r=i==="br"?300:60,o=t/r,a=n/r,l=nu(o*.7+13,a*.7-7,s+7,3),c=Math.sqrt(t*t+n*n)/(e*.86),u=1-Vd(.62,1,c+(l-.5)*.38),d=nu(o,a,s,5),h=1-Math.abs(nu(o*.6+3,a*.6+9,s+3,3)*2-1),f=i==="br"?1:.35,p=u*(3+(d*30+h*h*26)*f)-(1-u)*14;return p>0&&p<2.2&&(p=p*.7+.4),p}function Gg(i="br",e=4884){let t=i==="br"?2560:i==="arena"?320:160,n=i==="br"?513:i==="arena"?81:33,s=t/2,r=new Float32Array(n*n),o=t/(n-1);for(let w=0;w<n;w++)for(let m=0;m<n;m++)r[w*n+m]=Qw(i,s,-s+m*o,-s+w*o,e);let a=i==="br"?jw.map(([w,m,v,A])=>({name:w,x:m,z:v,r:A})):i==="arena"?[{name:"The Ring",x:0,z:0,r:40},{name:"North Ruins",x:0,z:-80,r:25},{name:"South Ruins",x:0,z:80,r:25},{name:"East Pier",x:80,z:0,r:22},{name:"West Pier",x:-80,z:0,r:22}]:[{name:i==="box"?"Box Yard":"Surf Pitch",x:0,z:0,r:50}],l={kind:i,seed:e,size:t,half:s,grid:n,heights:r,pois:a,props:[],lootSpots:[],chestIds:[],spawns:[]},c=(w,m)=>Hi(l,w,m);if(i==="br"||i==="arena")for(let w of a){let m=Math.max(3.5,c(w.x,w.z));for(let v=0;v<n;v++)for(let A=0;A<n;A++){let E=-s+A*o,I=-s+v*o,N=Math.sqrt((E-w.x)**2+(I-w.z)**2);if(N<w.r*1.4){let U=1-Vd(w.r*.75,w.r*1.4,N),D=v*n+A;r[D]=r[D]+(m-r[D])*U*.9}}}let u=Hg(e^24301^i.length*7919),d=l.props,h=(w,m,v,A,E,I,N,U,D,O=!0)=>{let B={id:d.length,kind:w,mat:m,hp:v,minX:A,minY:E,minZ:I,maxX:N,maxY:U,maxZ:D,solid:O,vis:u()};return d.push(B),B},f=[],p=(w,m,v)=>f.every(([A,E,I])=>(A-w)**2+(E-m)**2>(v+I)**2),_=[150,300,450];if(i==="box"||i==="pitch"){let w=i==="box"?60:64,m=i==="box"?60:40,v=i==="box"?12:8;if(h(ti,-1,0,-w-1,0,-m-1,w+1,v,-m),h(ti,-1,0,-w-1,0,m,w+1,v,m+1),i==="box")h(ti,-1,0,-w-1,0,-m,-w,v,m),h(ti,-1,0,w,0,-m,w+1,v,m),l.spawns=[[-14,2,-2],[-14,2,2],[-18,2,-2],[-18,2,2],[14,2,-2],[14,2,2],[18,2,-2],[18,2,2]];else{for(let A of[-1,1]){let E=A*w,I=E+A*8,N=(D,O)=>Math.min(D,O),U=(D,O)=>Math.max(D,O);h(ti,-1,0,N(E,E+A),0,-m,U(E,E+A),v,-8),h(ti,-1,0,N(E,E+A),0,8,U(E,E+A),v,m),h(ti,-1,0,N(E,E+A),7,-8,U(E,E+A),v,8),h(ti,-1,0,N(I,I+A),0,-9,U(I,I+A),8,9),h(ti,-1,0,N(E,I),0,-9,U(E,I),8,-8),h(ti,-1,0,N(E,I),0,8,U(E,I),8,9),h(ti,-1,0,N(E,I),7,-8,U(E,I),8,8)}l.spawns=[[-40,2,-10],[-40,2,10],[-50,2,0],[-30,2,0],[40,2,-10],[40,2,10],[50,2,0],[30,2,0]]}return l}let y=(w,m,v)=>{let A=v?12:u()<.5?8:12,E=v?12:u()<.6?8:12,I=Math.round((w-A/2)/4)*4,N=Math.round((m-E/2)/4)*4;if(!p(I+A/2,N+E/2,Math.max(A,E)*.75+3))return!1;let U=[c(I,N),c(I+A,N),c(I,N+E),c(I+A,N+E),c(I+A/2,N+E/2)],D=Math.min(...U),O=Math.max(...U);if(O-D>2.2||D<1.2)return!1;f.push([I+A/2,N+E/2,Math.max(A,E)*.75]);let B=Math.ceil((O+.15)*10)/10,z=u(),Y=z<.55?0:z<.88?1:2;h(qd,-1,0,I,D-2,N,I+A,B,N+E);let H=v||u()<.25?2:1,K=.3;for(let he=0;he<H;he++){let Me=B+he*4,Xe=Me+4,de=Math.floor(u()*4),Ne=Math.floor(u()*(Math.min(A,E)/4));for(let Be=0;Be<4;Be++){let De=Be<2?A:E;for(let Je=0;Je<De/4;Je++){let se=he===0&&Be===de&&Je===Ne,ve=!se&&u()<.3,_e=Je*4,te=_e+4,re=(Fe,q,me,le)=>{Be===0?h(or,Y,_[Y],I+me,Fe,N-K/2,I+le,q,N+K/2):Be===1?h(or,Y,_[Y],I+me,Fe,N+E-K/2,I+le,q,N+E+K/2):Be===2?h(or,Y,_[Y],I-K/2,Fe,N+me,I+K/2,q,N+le):h(or,Y,_[Y],I+A-K/2,Fe,N+me,I+A+K/2,q,N+le)};se?(re(Me,Xe,_e,_e+1.2),re(Me,Xe,te-1.2,te),re(Me+2.8,Xe,_e+1.2,te-1.2)):ve?(re(Me,Me+1.2,_e,te),re(Me+2.6,Xe,_e,te),re(Me+1.2,Me+2.6,_e,_e+1.3),re(Me+1.2,Me+2.6,te-1.3,te)):re(Me,Xe,_e,te)}}for(let Be=0;Be<A;Be+=4)for(let De=0;De<E;De+=4)he<H-1&&Be===0&&De===0||h(Xd,Y,_[Y],I+Be,Xe,N+De,I+Be+4,Xe+.3,N+De+4);let ze=Me+(he?.3:0);if(u()<.6){let Be=h(ar,-1,1,I+A-2,ze,N+E/2-.5,I+A-1,ze+.8,N+E/2+.5,!1);l.chestIds.push(Be.id)}u()<.35&&h(lo,-1,1,I+1.2,ze,N+1.2,I+2,ze+.6,N+1.8,!1),l.lootSpots.push([I+A/2,ze+.1,N+E/2])}return!0};for(let w of a){let m=i==="br"?6+Math.floor(u()*5):3,v=0;for(let A=0;A<80&&v<m;A++){let E=u()*6.283185307179586,I=u()*w.r*.85;y(w.x+I*Wd(E),w.z+I*iu(E),i==="br"&&v===0)&&v++}}if(i==="br"){let w=a[0],m=c(w.x+30,w.z+30);for(let I=0;I<6;I++){let N=7-I*.6;h(ru,-1,0,w.x+30-N/2,m-1+I*5,w.z+30-N/2,w.x+30+N/2,m+4+I*5,w.z+30+N/2)}f.push([w.x+30,w.z+30,8]);let v=a[4];for(let I=0;I<3;I++){let N=v.z-24+I*24;h(Kd,0,800,v.x-200,.2,N-2,v.x-60,1.4,N+2)}let A=a[8];for(let I=0;I<8;I++){let N=A.x+40+I*7,U=A.z+I%2*3-10,D=c(N,U);h(su,2,600,N-3,D-1,U-5,N+3,D+4+I%3,U+5)}let E=a[13];for(let I=0;I<6;I++){let N=E.x+(u()-.5)*100,U=E.z+(u()-.5)*100,D=c(N,U);h(ru,-1,0,N-4,D-2,U-4,N+4,D+18+u()*20,U+4),f.push([N,U,6])}}else for(let w=0;w<12;w++){let m=w/12*6.283185307179586,v=30*Wd(m),A=30*iu(m),E=c(v,A);h(or,1,300,v-2,E-.5,A-2,v+2,E+2.5,A+2),f.push([v,A,3])}let g=l.size*.92,x=(w,m,v)=>a.some(A=>(A.x-w)**2+(A.z-m)**2<(A.r+v)**2),T=i==="br"?1:.05,M={trees:Math.floor(4200*T),rocks:Math.floor(1100*T),crates:Math.floor(420*T),chests:Math.floor(170*T),loot:Math.floor(520*T),ammo:Math.floor(140*T)},R=0;for(let w=0;w<M.trees*6&&R<M.trees;w++){let m=(u()-.5)*g,v=(u()-.5)*g,A=c(m,v);if(A<2.5||x(m,v,-10)||!p(m,v,1.5)||Math.abs(c(m+3,v)-A)+Math.abs(c(m,v+3)-A)>4)continue;let E=.8+u()*.6;h($d,0,150,m-.45*E,A-.5,v-.45*E,m+.45*E,A+7*E,v+.45*E),R++}R=0;for(let w=0;w<M.rocks*8&&R<M.rocks;w++){let m=(u()-.5)*g,v=(u()-.5)*g,A=c(m,v);if(A<.5||x(m,v,0)||!p(m,v,3))continue;let E=1.2+u()*2.4;h(Yd,1,120+Math.floor(E*90),m-E,A-E*.5,v-E*.8,m+E,A+E*.9,v+E*.8),R++}R=0;for(let w=0;w<M.crates*10&&R<M.crates;w++){let m=(u()-.5)*g,v=(u()-.5)*g,A=c(m,v);A<.4||A>3.5||!p(m,v,2)||(h(su,2,300,m-1,A-.2,v-1,m+1,A+1.8,v+1),R++)}R=0;for(let w=0;w<M.chests*20&&R<M.chests;w++){let m=(u()-.5)*g*.95,v=(u()-.5)*g*.95,A=c(m,v);if(A<1.5||!p(m,v,2))continue;let E=h(ar,-1,1,m-.5,A,v-.4,m+.5,A+.8,v+.4,!1);l.chestIds.push(E.id),R++}R=0;for(let w=0;w<M.ammo*20&&R<M.ammo;w++){let m=(u()-.5)*g*.95,v=(u()-.5)*g*.95,A=c(m,v);A<1.5||!p(m,v,2)||(h(lo,-1,1,m-.4,A,v-.3,m+.4,A+.6,v+.3,!1),R++)}R=0;for(let w=0;w<M.loot*20&&R<M.loot;w++){let m=(u()-.5)*g*.95,v=(u()-.5)*g*.95,A=c(m,v);A<1||!p(m,v,1)||(l.lootSpots.push([m,A+.1,v]),R++)}if(i==="arena")for(let w=0;w<16;w++){let m=w/16*6.283185307179586,v=100*Wd(m),A=100*iu(m);l.spawns.push([v,c(v,A)+.5,A])}return l}function e1(i){let e=6.283185307179586;return i=i-Math.floor(i/e)*e,i>3.141592653589793?i-e:i}function iu(i){i=e1(i);let e=i,t=i,n=i*i;for(let s=1;s<10;s++)e=-e*n/(2*s*(2*s+1)),t+=e;return t}function Wd(i){return iu(i+1.5707963267948966)}function Hi(i,e,t){let{grid:n,half:s,heights:r}=i,o=i.size/(n-1),a=(e+s)/o,l=(t+s)/o;a<0&&(a=0),l<0&&(l=0),a>n-1.001&&(a=n-1.001),l>n-1.001&&(l=n-1.001);let c=Math.floor(a),u=Math.floor(l),d=a-c,h=l-u,f=r[u*n+c],p=r[u*n+c+1],_=r[(u+1)*n+c],y=r[(u+1)*n+c+1];return d+h<=1?f+(p-f)*d+(_-f)*h:y+(_-y)*(1-d)+(p-y)*(1-h)}var lu=(i,e,t,n,s)=>`${i}${e},${t},${n},${s}`;function Jd(i){let e=i[0],[t,n,s,r]=i.slice(1).split(",").map(Number);return{t:e,ix:t,iy:n,iz:s,d:r}}var uu={window:{w:16,f:16},door:{w:18,f:18},arch:{w:23,f:56},half:{w:504,f:63}};function Ca(i){let e=i.ix*4,t=i.iy*4,n=i.iz*4,s=.15,r=[],o=4/3,a=4/3;if(i.t==="w")if(!i.edit)i.d===0?r.push({minX:e,minY:t,minZ:n-s,maxX:e+4,maxY:t+4,maxZ:n+s,src:1,id:i.key}):r.push({minX:e-s,minY:t,minZ:n,maxX:e+s,maxY:t+4,maxZ:n+4,src:1,id:i.key});else for(let l=0;l<3;l++)for(let c=0;c<3;c++)i.edit&1<<l*3+c||(i.d===0?r.push({minX:e+c*o,minY:t+l*a,minZ:n-s,maxX:e+(c+1)*o,maxY:t+(l+1)*a,maxZ:n+s,src:1,id:i.key}):r.push({minX:e-s,minY:t+l*a,minZ:n+c*o,maxX:e+s,maxY:t+(l+1)*a,maxZ:n+(c+1)*o,src:1,id:i.key}));else if(i.t==="f")if(!i.edit)r.push({minX:e,minY:t-s,minZ:n,maxX:e+4,maxY:t+s,maxZ:n+4,src:1,id:i.key});else for(let l=0;l<3;l++)for(let c=0;c<3;c++)i.edit&1<<l*3+c||r.push({minX:e+c*o,minY:t-s,minZ:n+l*o,maxX:e+(c+1)*o,maxY:t+s,maxZ:n+(l+1)*o,src:1,id:i.key});else r.push({minX:e,minY:t,minZ:n,maxX:e+4,maxY:t+(i.t==="r"?4:1.6),maxZ:n+4,src:2,id:i.key});return r}function Vg(i,e,t){let n=i.ix*4,s=i.iz*4,r=i.iy*4,o=(e-n)/4,a=(t-s)/4;if(o<0||o>1||a<0||a>1)return-1/0;if(i.t==="r"){if(i.edit)return-1/0;let l=i.d===0?o:i.d===1?a:i.d===2?1-o:1-a;return r+l*4+.12}return i.t==="c"?r+1.6*(1-2*Math.max(Math.abs(o-.5),Math.abs(a-.5)))+.1:-1/0}function ou(i){let{ix:e,iy:t,iz:n,d:s,t:r}=i,o=(c,u)=>{let d=c.join(","),h=u.join(",");return d<h?d+"|"+h:h+"|"+d};if(r==="w")return s===0?[o([e,t,n],[e+1,t,n]),o([e,t+1,n],[e+1,t+1,n]),o([e,t,n],[e,t+1,n]),o([e+1,t,n],[e+1,t+1,n])]:[o([e,t,n],[e,t,n+1]),o([e,t+1,n],[e,t+1,n+1]),o([e,t,n],[e,t+1,n]),o([e,t,n+1],[e,t+1,n+1])];let a=c=>[o([e,c,n],[e+1,c,n]),o([e,c,n+1],[e+1,c,n+1]),o([e,c,n],[e,c,n+1]),o([e+1,c,n],[e+1,c,n+1])];if(r==="f"||r==="c")return a(t);let l=s===0?o([e+1,t+1,n],[e+1,t+1,n+1]):s===1?o([e,t+1,n+1],[e+1,t+1,n+1]):s===2?o([e,t+1,n],[e,t+1,n+1]):o([e,t+1,n],[e+1,t+1,n]);return[...a(t),l]}var ln=8,au=(i,e)=>(i+4096)*8192+(e+4096),jd=1,Qd=2,ef=4,cu=class{map;cells=new Map;pieces=new Map;pieceBoxMap=new Map;edges=new Map;propBoxes=[];stamp=1;constructor(e){this.map=e;for(let t of e.props){if(!t.solid){this.propBoxes.push(null);continue}let n={minX:t.minX,minY:t.minY,minZ:t.minZ,maxX:t.maxX,maxY:t.maxY,maxZ:t.maxZ,src:0,id:t.id};this.propBoxes.push(n),this.insert(n)}}insert(e){for(let t=Math.floor(e.minX/ln);t<=Math.floor(e.maxX/ln);t++)for(let n=Math.floor(e.minZ/ln);n<=Math.floor(e.maxZ/ln);n++){let s=au(t,n),r=this.cells.get(s);r||(r=[],this.cells.set(s,r)),r.push(e)}}remove(e){e.dead=!0;for(let t=Math.floor(e.minX/ln);t<=Math.floor(e.maxX/ln);t++)for(let n=Math.floor(e.minZ/ln);n<=Math.floor(e.maxZ/ln);n++){let s=this.cells.get(au(t,n));if(!s)continue;let r=s.indexOf(e);r>=0&&(s[r]=s[s.length-1],s.pop())}}removeProp(e){let t=this.propBoxes[e];t&&!t.dead&&this.remove(t)}query(e,t,n,s,r){r.length=0;let o=++this.stamp;for(let a=Math.floor(e/ln);a<=Math.floor(n/ln);a++)for(let l=Math.floor(t/ln);l<=Math.floor(s/ln);l++){let c=this.cells.get(au(a,l));if(c)for(let u of c)u.stamp!==o&&(u.stamp=o,r.push(u))}return r}addPiece(e){this.pieces.has(e.key)&&this.removePiece(e.key),this.pieces.set(e.key,e);let t=Ca(e);this.pieceBoxMap.set(e.key,t);for(let n of t)this.insert(n);for(let n of ou(e)){let s=this.edges.get(n);s||(s=new Set,this.edges.set(n,s)),s.add(e.key)}}removePiece(e){let t=this.pieces.get(e);if(t){this.pieces.delete(e);for(let n of this.pieceBoxMap.get(e)||[])this.remove(n);this.pieceBoxMap.delete(e);for(let n of ou(t)){let s=this.edges.get(n);s&&(s.delete(e),s.size||this.edges.delete(n))}}}setEdit(e,t){let n=this.pieces.get(e);if(!n)return;for(let r of this.pieceBoxMap.get(e)||[])this.remove(r);n.edit=t;let s=Ca(n);this.pieceBoxMap.set(e,s);for(let r of s)this.insert(r)}neighbors(e){let t=this.pieces.get(e),n=new Set;if(!t)return n;for(let s of ou(t))for(let r of this.edges.get(s)||[])r!==e&&n.add(r);return n}grounded(e){let t=e.ix*4,n=e.iz*4,s=e.iy*4,r;e.t==="w"?r=e.d===0?[[t+.3,n],[t+2,n],[t+3.7,n]]:[[t,n+.3],[t,n+2],[t,n+3.7]]:r=[[t+.3,n+.3],[t+3.7,n+.3],[t+.3,n+3.7],[t+3.7,n+3.7],[t+2,n+2]];let o=[];for(let[a,l]of r){if(Hi(this.map,a,l)>=s-.6)return!0;this.query(a-.2,l-.2,a+.2,l+.2,o);for(let c of o)if(c.src===0&&!c.dead&&a>=c.minX-.2&&a<=c.maxX+.2&&l>=c.minZ-.2&&l<=c.maxZ+.2&&c.maxY>=s-.6&&c.minY<=s+.5)return!0}return!1}unsupported(e){let t=[],n=new Set;for(let s of e){if(n.has(s)||!this.pieces.has(s))continue;let r=[s],o=new Set([s]),a=!1;for(;r.length;){let l=r.pop();if(this.grounded(this.pieces.get(l))){a=!0;break}if(o.size>800){a=!0;break}for(let c of this.neighbors(l))o.has(c)||(o.add(c),r.push(c))}if(a)for(let l of o)n.add(l);else for(let l of o)n.add(l),t.push(l)}return t}canSupport(e){if(this.grounded(e))return!0;for(let t of ou(e))if((this.edges.get(t)?.size||0)>0)return!0;return!1}tmp=[];groundAt(e,t,n,s=.4*.7){let r=Hi(this.map,e,t),o=this.query(e-s,t-s,e+s,t+s,this.tmp);for(let a of o)if(!a.dead&&!(e+s<=a.minX||e-s>=a.maxX||t+s<=a.minZ||t-s>=a.maxZ))if(a.src===2){let l=this.pieces.get(a.id);if(!l)continue;let c=-1/0;for(let[u,d]of[[0,0],[s,0],[-s,0],[0,s],[0,-s]])c=Math.max(c,Vg(l,e+u,t+d));c<=n&&c>r&&(r=c)}else a.maxY<=n&&a.maxY>r&&(r=a.maxY);return r}blocked(e,t,n,s=.4,r=1.8,o=t+.65){let a=this.query(e-s,n-s,e+s,n+s,this.tmp);for(let l of a)if(!(l.dead||l.src===2)&&!(e+s<=l.minX||e-s>=l.maxX||n+s<=l.minZ||n-s>=l.maxZ)&&!(t+r<=l.minY||l.maxY<=o))return l;return null}move(e,t,n,s=1){if(e.m>=3)return;let r=this.map.half-2,o=Math.sin(t.yaw),a=Math.cos(t.yaw),l=t.mx*a+t.mz*o,c=-t.mx*o+t.mz*a,u=Math.hypot(l,c);u>1&&(l/=u,c/=u);let d=this.groundAt(e.x,e.z,e.y+.65),h=d<-1&&e.y<0-.6;if(e.m===0){let y=(t.b&Qd&&t.mz<0?8.4:6.2)*s;t.b&ef&&(y*=.55),h&&(y*=.6);let g=l*y,x=c*y,T=e.g?60:10;e.vx+=Ra(g-e.vx,-T*n,T*n),e.vz+=Ra(x-e.vz,-T*n,T*n),e.g&&t.b&jd&&(e.vy=8.2,e.g=0),e.vy-=24*n,e.vy<-60&&(e.vy=-60)}else{let y=e.m===1?26:18;e.vx+=Ra(l*y-e.vx,-30*n,30*n),e.vz+=Ra(c*y-e.vz,-30*n,30*n);let g=e.m===1?-55*(.55+.45*Math.max(0,-Math.sin(t.pitch))):-9;e.vy+=Ra(g-e.vy,-40*n,40*n),e.m===1&&e.y-d<70&&(e.m=2)}let f=Math.max(Math.abs(e.vx),Math.abs(e.vy),Math.abs(e.vz))*n,p=Math.min(60,Math.max(1,Math.ceil(f/.2))),_=n/p;for(let y=0;y<p;y++)this.substep(e,_);e.x<-r&&(e.x=-r),e.x>r&&(e.x=r),e.z<-r&&(e.z=-r),e.z>r&&(e.z=r),e.y<-20&&(e.y=this.groundAt(e.x,e.z,1e9),e.vy=0)}substep(e,t){let n=.4,s=e.x+e.vx*t,r=this.blocked(s,e.y+.01,e.z,n,1.8,e.g?e.y+.65:e.y+.05);r&&(s=e.vx>0?Math.min(s,r.minX-n-.001):Math.max(s,r.maxX+n+.001),this.blocked(s,e.y+.01,e.z,n,1.8,e.y+.65)&&(s=e.x),e.vx=0),e.x=s;let o=e.z+e.vz*t;r=this.blocked(e.x,e.y+.01,o,n,1.8,e.g?e.y+.65:e.y+.05),r&&(o=e.vz>0?Math.min(o,r.minZ-n-.001):Math.max(o,r.maxZ+n+.001),this.blocked(e.x,e.y+.01,o,n,1.8,e.y+.65)&&(o=e.z),e.vz=0),e.z=o;let a=e.y+e.vy*t;if(e.vy>0){let d=this.query(e.x-n,e.z-n,e.x+n,e.z+n,this.tmp);for(let h of d)h.dead||h.src===2||e.x+n<=h.minX||e.x-n>=h.maxX||e.z+n<=h.minZ||e.z-n>=h.maxZ||h.minY>=e.y+1.8-.05&&h.minY<a+1.8&&(a=h.minY-1.8-.001,e.vy=0)}let l=this.groundAt(e.x,e.z,Math.max(e.y,a)+(e.g?.65:.05)),c=0-1.25;l<c&&(l=c),e.vy<=0&&a<=l?(a=l,e.vy=0,e.g=1,(e.m===1||e.m===2)&&(e.m=0)):e.g&&e.vy<=0&&e.y-l<.55&&e.m===0?(a=l,e.vy=0):e.g=0,e.y=a;let u=this.blocked(e.x,e.y+.05,e.z,n-.02,1.8-.1,e.y+.65);if(u){let d=[[u.minX-n-.01-e.x,0],[u.maxX+n+.01-e.x,0],[0,u.minZ-n-.01-e.z],[0,u.maxZ+n+.01-e.z]];d.sort((f,p)=>Math.abs(f[0])+Math.abs(f[1])-Math.abs(p[0])-Math.abs(p[1]));let h=d.find(f=>!this.blocked(e.x+f[0],e.y+.05,e.z+f[1],n-.02,1.8-.1,e.y+.65));h&&Math.abs(h[0])+Math.abs(h[1])<1.6?(e.x+=h[0],e.z+=h[1]):u.maxY-e.y<2.2&&(e.y=u.maxY+.01,e.vy=0,e.g=1)}}raycast(e,t,n,s,r,o,a){let l=a,c=-1,u=-1,d=Math.floor(e/ln),h=Math.floor(n/ln),f=s>0?1:-1,p=o>0?1:-1,_=s!==0?Math.abs(ln/s):1/0,y=o!==0?Math.abs(ln/o):1/0,g=s!==0?(f>0?(d+1)*ln-e:e-d*ln)/Math.abs(s):1/0,x=o!==0?(p>0?(h+1)*ln-n:n-h*ln)/Math.abs(o):1/0,T=++this.stamp,M=0;for(let m=0;m<600&&M<=l;m++){let v=this.cells.get(au(d,h));if(v)for(let A of v){if(A.stamp===T||A.dead)continue;A.stamp=T;let E=A.src===2?this.raySurface(A.id,e,t,n,s,r,o,l):Wg(e,t,n,s,r,o,A);E>=0&&E<l&&(l=E,c=A.src,u=A.id)}g<x?(M=g,g+=_,d+=f):(M=x,x+=y,h+=p)}let R=1.5,w=0;for(let m=R;;m+=R){let v=Math.min(m,l);if(t+r*v<Hi(this.map,e+s*v,n+o*v)){let A=w,E=v;for(let I=0;I<10;I++){let N=(A+E)/2;t+r*N<Hi(this.map,e+s*N,n+o*N)?E=N:A=N}E<l&&(l=E,c=3,u=-1);break}if(w=v,v>=l)break}return{t:l,src:c,id:u}}raySurface(e,t,n,s,r,o,a,l){let c=this.pieces.get(e);if(!c)return-1;let u={minX:c.ix*4,minY:c.iy*4,minZ:c.iz*4,maxX:c.ix*4+4,maxY:c.iy*4+4,maxZ:c.iz*4+4},d=Wg(t,n,s,r,o,a,u);if(d<0||d>l)return-1;let h=NaN;for(let f=d;f<d+9;f+=.08){let p=Vg(c,t+r*f,s+a*f);if(p===-1/0){if(f>d+.3)return-1;continue}let _=n+o*f-p;if(Math.abs(_)<.15||h===h&&Math.sign(_)!==Math.sign(h))return f;h=_}return-1}};function Wg(i,e,t,n,s,r,o){let a=0,l=1/0,c=[i,e,t],u=[n,s,r],d=[o.minX,o.minY,o.minZ],h=[o.maxX,o.maxY,o.maxZ];for(let f=0;f<3;f++){if(Math.abs(u[f])<1e-9){if(c[f]<d[f]||c[f]>h[f])return-1;continue}let p=(d[f]-c[f])/u[f],_=(h[f]-c[f])/u[f];if(p>_){let y=p;p=_,_=y}if(p>a&&(a=p),_<l&&(l=_),a>l)return-1}return a}function Ra(i,e,t){return i<e?e:i>t?t:i}function qg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new wn;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Xg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][h]);let p=Xg(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Pn(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+d,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function sf(i,e,t=0){i=i.index?i.toNonIndexed():i;let n=new Ct(e),s=i.getAttribute("position").count,r=new Float32Array(s*3);for(let a=0;a<s;a++)r[a*3]=n.r,r[a*3+1]=n.g,r[a*3+2]=n.b;i.setAttribute("color",new Pn(r,3));let o=new Float32Array(s).fill(t);return i.setAttribute("glow",new Pn(o,1)),i.getAttribute("uv")&&i.deleteAttribute("uv"),i}function je(i,e,t,n,s,r,o,a=0,l=0,c=0,u=0){let d=new rn(i,e,t);return(l||c||u)&&d.applyMatrix4(new Ht().makeRotationFromEuler(new ci(l,c,u))),d.translate(n,s,r),sf(d,o,a)}function un(i,e,t,n,s,r,o,a=8,l=0,c=0,u=0){let d=new li(i,e,t,a);return(c||u)&&d.applyMatrix4(new Ht().makeRotationFromEuler(new ci(c,0,u))),d.translate(n,s,r),sf(d,o,l)}function hi(i,e,t,n,s,r=0,o=1,a=1,l=1,c=1){let u=new rs(i,c);return u.scale(o,a,l),u.translate(e,t,n),sf(u,s,r)}var ho=i=>{let e=qg(i,!1);return e.computeVertexNormals(),e},tf=null;function cr(){if(tf)return tf;let i=new pn({vertexColors:!0,roughness:.55,metalness:.25,flatShading:!0});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;
varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = glow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 1.6;`)},tf=i,i}function hu(i,e){let t=Us.find(v=>v.id===i)||Us[0],[n,s,r,o]=t.variants[e]||t.variants[0],a=t.style,l=cr(),c=new sn,u=new sn;c.add(u);let d=[je(.56,.62,.32,0,.35,0,n),je(.6,.18,.34,0,.05,0,s),je(.42,.26,.06,0,.42,.17,s),je(.12,.06,.07,0,.42,.21,r,1),je(.36,.44,.2,0,.36,-.26,s),un(.06,.08,.2,-.1,.1,-.3,r,6,.8),un(.06,.08,.2,.1,.1,-.3,r,6,.8),je(.16,.1,.16,0,.71,0,o)],h=.92,f=(v=n)=>[hi(.2,0,h,0,v,0,1,1.05,1.05),je(.3,.12,.08,0,h+.01,.17,r,.9)];switch(a){case"cap":d.push(...f(s),je(.32,.05,.2,0,h+.17,.08,n));break;case"hood":d.push(hi(.22,0,h+.02,-.02,n,0,1,1.15,1.1),je(.26,.1,.06,0,h-.01,.17,r,1.2),je(.5,.5,.06,0,.35,-.38,s));break;case"ranger":d.push(...f(n),je(.04,.22,.04,.16,h+.2,0,r,1),je(.66,.12,.36,0,.58,0,s));break;case"diver":d.push(hi(.26,0,h+.02,0,n,0,1,1,1,2),hi(.13,0,h+.02,.17,r,.6,1,1,.5),un(.04,.04,.3,0,h+.3,-.05,s));break;case"angler":d.push(...f(n),un(.015,.015,.45,0,h+.34,.12,s,4,0,.5),hi(.07,0,h+.5,.3,r,2));break;case"knight":d.push(...f(s),je(.05,.22,.42,0,h+.22,-.02,r,.4),je(.28,.14,.4,-.38,.6,0,n),je(.28,.14,.4,.38,.6,0,n));break;case"wings":d.push(...f(n),je(.05,.7,.4,-.3,.5,-.36,s,0,0,0,.5),je(.05,.7,.4,.3,.5,-.36,s,0,0,0,-.5),je(.04,.6,.06,-.33,.5,-.52,r,1,0,0,.5),je(.04,.6,.06,.33,.5,-.52,r,1,0,0,-.5));break;case"tentacle":d.push(hi(.23,0,h,0,o,0,1,1.1,1),je(.3,.1,.08,0,h+.02,.18,r,1));for(let v=0;v<6;v++)d.push(un(.035,.015,.42,Math.cos(v)*.16,h-.2,-.12+Math.sin(v)*.08,s,5));break;case"keeper":d.push(...f(n),un(.13,.18,.18,0,h+.24,0,s,8),hi(.08,0,h+.38,0,r,2));break;case"undertow":d.push(hi(.21,0,h,0,n,0,1,1.1,1.15),je(.34,.05,.1,0,h+.02,.17,r,2),je(.02,.5,.02,.2,.35,.17,r,2),je(.02,.5,.02,-.2,.35,.17,r,2),je(.6,.9,.04,0,.1,-.4,s,0,-.1));break;default:d.push(...f())}let p=new It(ho(d),l);p.castShadow=!0,u.add(p),u.position.y=.95;let _=(v,A,E)=>{let I=new sn,N=new It(ho(v),l);return N.castShadow=!0,I.add(N),I.position.set(A,E,0),I},y=_([je(.16,.34,.16,0,-.15,0,n),je(.2,.12,.2,0,.02,0,s),je(.14,.32,.14,0,-.45,0,s),je(.12,.1,.12,0,-.64,0,o)],-.36,.62),g=_([je(.16,.34,.16,0,-.15,0,n),je(.2,.12,.2,0,.02,0,s),je(.14,.32,.14,0,-.45,0,s),je(.12,.1,.12,0,-.64,0,o)],.36,.62),x=new sn;x.position.set(0,-.62,.05),g.add(x),u.add(y,g);let T=_([je(.2,.44,.22,0,-.2,0,s),je(.18,.42,.2,0,-.62,0,n),je(.22,.12,.3,0,-.88,.04,s),je(.1,.08,.04,0,-.5,.11,r,.8)],-.15,.95),M=_([je(.2,.44,.22,0,-.2,0,s),je(.18,.42,.2,0,-.62,0,n),je(.22,.12,.3,0,-.88,.04,s),je(.1,.08,.04,0,-.5,.11,r,.8)],.15,.95);c.add(T,M);let R=ho([je(2.6,.06,.8,0,0,0,s),je(2.4,.04,.1,0,.03,.36,r,1.5),je(.1,.5,.1,-.4,-.25,0,n),je(.1,.5,.1,.4,-.25,0,n)]),w=new It(R,l);w.position.y=2.5,w.visible=!1,c.add(w),c.traverse(v=>v.frustumCulled=!0),c.rotation.order="YXZ";let m=new sn;return m.add(c),c.rotation.y=Math.PI,{root:m,body:u,torso:p,armL:y,armR:g,legL:T,legR:M,hand:x,glider:w,skin:i,variant:e}}var nf=new Map;function du(i,e=1){let t=i+":"+e;if(nf.has(t))return nf.get(t);let n=us[e]||us[1],r=Tn[i]?.cls||i,o="#2b3440",a="#5b6b7c",l="#c9d6e2",c=[];switch(r){case"pistol":c=[je(.08,.14,.32,0,.06,.08,a),je(.07,.16,.09,0,-.06,-.03,o,0,-.2),je(.03,.03,.22,0,.1,.1,n,1.4)];break;case"smg":c=[je(.09,.14,.5,0,.06,.12,a),je(.07,.2,.08,0,-.08,.02,o),je(.06,.18,.08,0,-.06,.22,o),un(.03,.03,.16,0,.06,.44,o,6,0,Math.PI/2),je(.03,.03,.36,.05,.1,.12,n,1.4)];break;case"ar":c=[je(.09,.16,.75,0,.06,.2,a),je(.08,.14,.24,0,.04,-.28,o),je(.07,.2,.08,0,-.08,0,o),je(.06,.2,.1,0,-.08,.2,o,0,.3),un(.03,.03,.2,0,.07,.66,o,6,0,Math.PI/2),je(.06,.06,.14,0,.17,.12,o),je(.03,.03,.5,.05,.1,.2,n,1.4)];break;case"shotgun":c=[je(.1,.16,.8,0,.06,.24,a),un(.05,.05,.5,0,0,.42,o,8,0,Math.PI/2),je(.08,.14,.26,0,.02,-.26,o),je(.07,.2,.08,0,-.08,0,o),je(.03,.03,.6,.06,.12,.2,n,1.4)];break;case"sniper":c=[je(.08,.14,1.1,0,.06,.3,a),un(.025,.025,.4,0,.07,.98,o,6,0,Math.PI/2),un(.05,.05,.34,0,.19,.12,o,8,0,Math.PI/2),je(.08,.16,.3,0,0,-.36,o),je(.07,.2,.08,0,-.08,0,o),je(.03,.03,.8,.05,.1,.3,n,1.4)];break;case"explosive":c=[un(.11,.11,1,0,.14,.2,a,10,0,Math.PI/2),un(.13,.11,.12,0,.14,.72,o,10,0,Math.PI/2),je(.07,.2,.08,0,-.04,0,o),je(.03,.03,.7,.12,.2,.2,n,1.4)];break;case"throwable":c=[hi(.09,0,.05,.05,i==="sticky"?"#7a5c3a":i==="geyser"?"#3ac8ff":i==="inkcloud"?"#222":a,0),je(.05,.05,.05,0,.14,.05,n,1.6)];break;case"pick":c=[un(.025,.025,.9,0,.3,0,o,6),je(.06,.12,.46,0,.72,.1,l),je(.02,.06,.4,.035,.72,.1,"#33e1ff",1.8)];break;case"build":c=[je(.3,.2,.02,0,.05,.1,"#33e1ff",1.2,-.6)];break;default:c=[un(.06,.06,.18,0,.05,.05,l,8),je(.07,.02,.07,0,.15,.05,n,1.6)]}let u=ho(c);return nf.set(t,u),u}function $g(){let i=cr(),e=ho([hi(4,0,0,0,"#2a3f5a",0,1.2,.55,3.2,1),je(22,.5,5,0,-.2,1,"#34506e",0,0,0,0),je(18,.3,.6,0,.1,3.5,"#33e1ff",1.8),un(1.3,1.6,4,-8,-.4,0,"#1b2735",10,0,Math.PI/2,0),un(1.3,1.6,4,8,-.4,0,"#1b2735",10,0,Math.PI/2,0),hi(1.1,-8,-.4,-2.2,"#7cffb0",2,1,1,.4),hi(1.1,8,-.4,-2.2,"#7cffb0",2,1,1,.4),je(.4,3.5,3,0,2,-9,"#34506e"),je(4,1.2,2,0,1.1,8,"#9fe7ff",.6)]),t=new It(e,i);return t.castShadow=!0,t}function Yg(i,e){let t=cr(),n=ho([je(2.2,.55,3.6,0,.55,0,i),je(1.8,.5,1.6,0,1.05,.2,"#1a2633"),je(1.7,.3,1.2,0,1,-.8,"#9fe7ff",.4),je(2.4,.12,.6,0,.9,1.9,e,.8),je(.3,.6,.3,-.7,1.4,1.6,"#2b3440"),je(.3,.6,.3,.7,1.4,1.6,"#2b3440"),je(2.2,.08,.5,0,1.75,1.6,e),un(.25,.3,.5,-.5,.7,2,"#2b3440",8,0,Math.PI/2),un(.25,.3,.5,.5,.7,2,"#2b3440",8,0,Math.PI/2),...[[-1.1,-1.2],[1.1,-1.2],[-1.1,1.2],[1.1,1.2]].map(([a,l])=>un(.45,.45,.4,a,.45,l,"#111",10,0,0,Math.PI/2))]),s=new It(n,t);s.castShadow=!0;let r=new sn;r.add(s);let o=new It(new Rs(.25,1.4,8),new _n({color:"#ffb33a",transparent:!0,opacity:.85}));return o.rotation.x=-Math.PI/2,o.position.set(0,.7,2.7),o.visible=!1,r.add(o),r.flame=o,r}var u1=new ca,Kg=new Map;function fu(i){let e=Kg.get(i);return e||(e=u1.load("tex/"+i+".jpg"),e.wrapS=e.wrapT=Br,e.colorSpace=Cn,e.anisotropy=4,Kg.set(i,e)),e}function lr(i,e,t=.25,n={}){let s=new pn({color:e,roughness:.8,metalness:.1,...n});if(!i||!ot.textures)return s;let r=fu(i);return s.onBeforeCompile=o=>{o.uniforms.tpMap={value:r},o.uniforms.tpScale={value:t},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTpPos; varying vec3 vTpNrm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 tpw = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          tpw = instanceMatrix * tpw;
        #endif
        tpw = modelMatrix * tpw; vTpPos = tpw.xyz;
        vec3 tn = objectNormal;
        #ifdef USE_INSTANCING
          tn = mat3(instanceMatrix) * tn;
        #endif
        vTpNrm = normalize(mat3(modelMatrix) * tn);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tpMap; uniform float tpScale; varying vec3 vTpPos; varying vec3 vTpNrm;`).replace("#include <map_fragment>",`
        vec3 bw = abs(vTpNrm); bw = pow(bw, vec3(4.0)); bw /= (bw.x + bw.y + bw.z + 1e-4);
        vec3 tx = texture2D(tpMap, vTpPos.zy * tpScale).rgb, ty = texture2D(tpMap, vTpPos.xz * tpScale).rgb, tz = texture2D(tpMap, vTpPos.xy * tpScale).rgb;
        diffuseColor.rgb *= (tx * bw.x + ty * bw.y + tz * bw.z) * 1.6;`)},s.customProgramCacheKey=()=>"tp"+i,s}var pu=class{renderer;scene=new Wr;camera;sun=new fa(16773590,2.4);hemi=new ua(12576511,3820090,.55);sky;water;waterMat;map=null;world=new sn;terrain=[];terrainMat;propInst=[];pieceMeshes=null;piecesDirty=!0;loot=new Map;lootMesh=null;lootDirty=!0;chars=new Map;charWeapons=new Map;tracers=[];booms=[];storm=null;dropship=null;ghost;ghostMats;editTiles=[];projMeshes=new Map;ball=null;cars=new Map;time=0;lastT=performance.now();fpModel;fpWeapon=null;fpWeaponId="";planet;constructor(e){this.renderer=new Zl({canvas:e,antialias:ot.aa,powerPreference:"high-performance",stencil:!1}),this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=.62,this.renderer.outputColorSpace=Cn,this.renderer.shadowMap.type=Js,this.camera=new On(ot.fov,innerWidth/innerHeight,.1,3e3),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.scene.add(this.hemi,this.sun,this.sun.target,this.world),this.sun.position.set(300,420,160),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.buildSky(),this.buildWater(),this.ghostMats={ok:new _n({color:3400191,transparent:!0,opacity:.35,depthWrite:!1}),bad:new _n({color:16732013,transparent:!0,opacity:.35,depthWrite:!1})},this.ghost=new It(new rn(1,1,1),this.ghostMats.ok),this.ghost.visible=!1,this.scene.add(this.ghost);for(let t=0;t<9;t++){let n=new It(new rn(1,1,1),new _n({color:3400191,transparent:!0,opacity:.3,depthWrite:!1}));n.visible=!1,this.scene.add(n),this.editTiles.push(n)}this.fpModel=new sn,this.camera.add(this.fpModel),this.planet=this.buildPlanet(),this.scene.add(this.planet),this.applySettings(),addEventListener("resize",()=>this.resize()),this.resize()}applySettings(){let e=ot;this.renderer.setPixelRatio(Math.min(2,devicePixelRatio)*e.resScale),this.renderer.shadowMap.enabled=e.shadows>0,this.sun.castShadow=e.shadows>0;let t=[0,1024,2048,4096][e.shadows];t&&this.sun.shadow.mapSize.width!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);let n=[0,45,70,110][e.shadows],s=this.sun.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=10,s.far=900,s.updateProjectionMatrix(),this.camera.far=Math.max(600,e.viewDist+400),this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.scene.fog=new Jo(11127006,e.viewDist*.25,e.viewDist),this.resize()}resize(){this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}buildSky(){let e=new oo;e.scale.setScalar(2e4);let t=e.material.uniforms;t.turbidity.value=4,t.rayleigh.value=1.6,t.mieCoefficient.value=.004,t.mieDirectionalG.value=.8;let n=new ne().setFromSphericalCoords(1,nr.degToRad(52),nr.degToRad(120));t.sunPosition.value.copy(n),this.sun.position.copy(n).multiplyScalar(500),this.sky=e,this.scene.add(e);let s=new so(this.renderer),r=new Wr,o=new oo;o.scale.setScalar(1e3),Object.assign(o.material.uniforms.sunPosition.value,n);for(let a of["turbidity","rayleigh","mieCoefficient","mieDirectionalG"])o.material.uniforms[a].value=t[a].value;r.add(o),this.scene.environment=s.fromScene(r,0,.1,2e3).texture,this.scene.environmentIntensity=.18,s.dispose()}buildPlanet(){let e=new sn,t=new It(new Yr(900,32,16),new _n({color:13215743,fog:!1,transparent:!0,opacity:.55})),n=new It(new $r(1150,1700,64),new _n({color:16769208,side:ei,fog:!1,transparent:!0,opacity:.28}));n.rotation.x=Math.PI/2.4;let s=new It(new Yr(160,16,12),new _n({color:15267583,fog:!1,transparent:!0,opacity:.7}));return s.position.set(-3800,600,900),e.add(t,n,s),e.position.set(-6e3,3800,-9e3),e.renderOrder=-1,e}buildWater(){let e=new os(12e3,12e3,1,1);e.rotateX(-Math.PI/2),this.waterMat=new Gn({transparent:!0,fog:!0,uniforms:no.merge([it.fog,{uTime:{value:0},uSun:{value:new ne},uDeep:{value:new Ct(342095)},uShallow:{value:new Ct(2077640)},uQual:{value:1}}]),vertexShader:`varying vec3 vW; #include <fog_pars_vertex>
        void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition; #include <fog_vertex> }`.replace(/#include <fog_pars_vertex>/,`
#include <fog_pars_vertex>
`).replace("#include <fog_vertex>",`
#include <fog_vertex>
`),fragmentShader:`uniform float uTime; uniform vec3 uSun; uniform vec3 uDeep; uniform vec3 uShallow; uniform float uQual; varying vec3 vW;
        #include <fog_pars_fragment>
        vec2 wv(vec2 p, vec2 d, float f, float s){ float ph = dot(p, d) * f + uTime * s; return d * cos(ph) * f; }
        void main(){
          vec2 g = vec2(0.0);
          if (uQual > 0.5) { g += wv(vW.xz, normalize(vec2(1.0,0.3)), 0.08, 1.1) * 0.5; g += wv(vW.xz, normalize(vec2(-0.4,1.0)), 0.13, 1.7) * 0.35; g += wv(vW.xz, normalize(vec2(0.7,-0.8)), 0.31, 2.3) * 0.15; g += wv(vW.xz, normalize(vec2(-0.9,-0.2)), 0.73, 3.1) * 0.06; }
          vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 v = normalize(cameraPosition - vW);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 4.0);
          vec3 col = mix(uShallow, uDeep, clamp(length(cameraPosition.xz - vW.xz) / 600.0, 0.0, 1.0) * 0.6 + 0.3);
          vec3 sky = vec3(0.62, 0.8, 0.92);
          col = mix(col, sky, fres * 0.8);
          vec3 h = normalize(normalize(uSun) + v);
          col += vec3(1.0, 0.95, 0.85) * pow(max(dot(n, h), 0.0), 220.0) * 2.5;
          gl_FragColor = vec4(col, 0.92);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`}),this.waterMat.uniforms.uSun.value.copy(this.sun.position).normalize(),this.water=new It(e,this.waterMat),this.water.position.y=0,this.water.renderOrder=1,this.scene.add(this.water)}clearWorld(){this.world.traverse(e=>{e.geometry&&!e.isSharedGeo&&e.geometry.dispose?.()}),this.scene.remove(this.world),this.world=new sn,this.scene.add(this.world),this.terrain=[],this.propInst=[],this.pieceMeshes=null,this.loot.clear(),this.lootMesh=null;for(let e of this.chars.values())e.root.removeFromParent();this.chars.clear(),this.charWeapons.clear(),this.storm=null,this.dropship=null,this.ball=null,this.cars.clear(),this.projMeshes.clear(),this.tracers=[],this.booms=[]}loadMap(e){if(this.clearWorld(),this.map=e,this.water.visible=e.kind==="br"||e.kind==="arena",this.buildTerrain(e),this.buildProps(e),this.buildPieceMeshes(),e.kind==="br"){let t=new It(new li(1,1,1,96,1,!0),new Gn({transparent:!0,side:ei,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying vec3 vW; void main(){ float b = 0.5 + 0.5 * sin(vW.y * 0.15 - uTime * 2.0 + vUv.x * 60.0); float e = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.85, 1.0, vUv.y)); gl_FragColor = vec4(mix(vec3(0.45,0.15,0.85), vec3(0.2,0.9,1.0), b * 0.35), (0.28 + b * 0.18) * e); }"}));t.scale.set(2e3,800,2e3),t.position.y=300,t.frustumCulled=!1,t.renderOrder=2,this.storm=t,this.world.add(t),this.dropship=$g(),this.dropship.visible=!1,this.world.add(this.dropship)}if(e.kind==="pitch"&&this.buildPitch(),e.kind==="box"||e.kind==="pitch"){let t=new It(new os(e.size,e.size).rotateX(-Math.PI/2),lr(e.kind==="pitch"?null:"basalt",e.kind==="pitch"?"#2f8f5c":"#8a96a3",.1));t.receiveShadow=!0,t.position.y=.021,this.world.add(t)}}buildTerrain(e){let t=!!ot.textures,n=new pn({vertexColors:!0,roughness:.92,metalness:0});if(t){let o=fu("grass"),a=fu("sand"),l=fu("rock");n.onBeforeCompile=c=>{c.uniforms.tG={value:o},c.uniforms.tS={value:a},c.uniforms.tR={value:l},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vTW = (modelMatrix * vec4(transformed,1.0)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG, tS, tR; varying vec3 vTW;`).replace("#include <color_fragment>",`
            vec2 uv1 = vTW.xz * 0.06, uv2 = vTW.xz * 0.013;
            vec3 cg = mix(texture2D(tG, uv1).rgb, texture2D(tG, uv2).rgb, 0.5);
            vec3 cs = texture2D(tS, uv1 * 0.7).rgb; vec3 cr = texture2D(tR, uv1 * 1.3).rgb;
            vec3 w = vColor.rgb; // r sand, g grass, b rock
            diffuseColor.rgb = (cs * w.r * vec3(1.05,0.98,0.9) + cg * w.g * vec3(0.75,1.0,0.95) + cr * w.b) * 1.35 / max(w.r + w.g + w.b, 1e-3);`)}}else n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>","vec3 w = vColor.rgb; diffuseColor.rgb = (vec3(0.82,0.74,0.55) * w.r + vec3(0.28,0.5,0.36) * w.g + vec3(0.45,0.44,0.46) * w.b) / max(w.r + w.g + w.b, 1e-3);")};n.customProgramCacheKey=()=>"terrain"+(t?1:0),this.terrainMat=n;let s=e.kind==="br"?32:16,r=Math.ceil((e.grid-1)/s);for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=new It(void 0,n);l.receiveShadow=!0,l.matrixAutoUpdate=!1,this.world.add(l),this.terrain.push({cx:a,cz:o,mesh:l,lod:-1,geos:[null,null,null,null]})}this.terrain.cells=s}chunkGeo(e,t,n,s,r){let{grid:o,half:a,heights:l}=e,c=e.size/(o-1),u=t*r,d=n*r,h=Math.min(r,o-1-u)/s|0,f=Math.min(r,o-1-d)/s|0,p=[],_=[],y=[],g=[],x=(I,N)=>l[Math.min(o-1,Math.max(0,N))*o+Math.min(o-1,Math.max(0,I))],T=(I,N,U=0)=>{let D=x(I,N);p.push(-a+I*c,D+U,-a+N*c);let O=x(I-1,N)-x(I+1,N),B=x(I,N-1)-x(I,N+1),z=Math.hypot(O,2*c,B);_.push(O/z,2*c/z,B/z);let Y=1-2*c/z,H=nr.smoothstep(Y,.18,.32),K=(1-nr.smoothstep(D,1.6,3.2))*(1-H);return y.push(K,Math.max(0,1-H-K),H),p.length/3-1};for(let I=0;I<=f;I++)for(let N=0;N<=h;N++)T(u+N*s,d+I*s);let M=h+1;for(let I=0;I<f;I++)for(let N=0;N<h;N++){let U=I*M+N,D=U+1,O=U+M,B=O+1;g.push(U,O,D,D,O,B)}let R=I=>{for(let N=0;N<I.length-1;N++){let[U,D]=I[N],[O,B]=I[N+1],z=(D-d)/s*M+(U-u)/s,Y=(B-d)/s*M+(O-u)/s,H=T(U,D,-6),K=T(O,B,-6);g.push(z,Y,H,Y,K,H,z,H,Y,Y,H,K)}},w=[],m=[],v=[],A=[];for(let I=0;I<=h;I++)w.push([u+I*s,d]),m.push([u+I*s,d+f*s]);for(let I=0;I<=f;I++)v.push([u,d+I*s]),A.push([u+h*s,d+I*s]);R(w),R(m),R(v),R(A);let E=new wn;return E.setAttribute("position",new Wt(p,3)),E.setAttribute("normal",new Wt(_,3)),E.setAttribute("color",new Wt(y,3)),E.setIndex(g),E.computeBoundingSphere(),E}updateTerrainLod(e,t){let n=this.map;if(!n)return;let s=this.terrain.cells,r=n.size/(n.grid-1),o=s*r;for(let a of this.terrain){let l=-n.half+(a.cx+.5)*o,c=-n.half+(a.cz+.5)*o,u=Math.hypot(l-e,c-t)-o*.7,d=n.kind!=="br"||u<220?0:u<520?1:u<1e3?2:3,h=u<ot.viewDist+o;a.mesh.visible=h,!(!h||d===a.lod)&&(a.geos[d]||(a.geos[d]=this.chunkGeo(n,a.cx,a.cz,1<<d,s)),a.mesh.geometry=a.geos[d],a.lod=d)}}buildProps(e){let t=new Map,n=new rn(1,1,1),s=["biofiber","basalt","alloy"],r=["#7fb6a4","#b9bfc7","#9fb4d6"],o=s.map((E,I)=>lr(E,r[I],.3)),a=new li(.22,.42,1,6).translate(0,.5,0),l=new rs(1,0),c=new sa(1,0),u=new li(.45,.5,1,8).translate(0,.5,0),d=(E,I,N,U,D=!0)=>{let O=t.get(E);O||(O={geo:I,mat:N,items:[],shadow:D},t.set(E,O)),O.items.push(U)},h=lr("basalt","#8d949c",.25),f=lr("crate","#8fa3b8",.4,{metalness:.5,roughness:.5}),p=lr("rock","#c8ccd2",.15),_=new pn({color:"#5a4660",roughness:.9,flatShading:!0}),y=new pn({color:"#ffffff",roughness:.8,flatShading:!0}),g=lr("rock","#9aa0a8",.35,{flatShading:!0}),x=new pn({color:"#ffd166",emissive:"#ff9a1f",emissiveIntensity:.6,metalness:.6,roughness:.3}),T=new pn({color:"#6fe39f",emissive:"#1f8f4f",emissiveIntensity:.4,metalness:.5,roughness:.4}),M=new pn({color:"#33e1ff",transparent:!0,opacity:.25,emissive:"#0b5a6a"});for(let E of e.props)switch(E.kind){case or:case Xd:d("wall"+Math.max(0,E.mat),n,o[Math.max(0,E.mat)],E.id);break;case qd:d("floor",n,h,E.id);break;case $d:d("trunk",a,_,E.id),d("canopy",l,y,E.id);break;case Yd:d("rock",c,g,E.id);break;case su:d("crate",n,f,E.id);break;case ar:d("pod",u,x,E.id,!1);break;case lo:d("ammo",n,T,E.id,!1);break;case ru:d("tower",n,p,E.id);break;case Kd:d("wall0",n,o[0],E.id);break;case ti:d("barrier",n,M,E.id,!1);break}let R=new Ht,w=new Xn,m=new ne,v=new ne,A=new Ct;this.propInst=new Array(e.props.length).fill(null);for(let[E,I]of t){let N=new Zs(I.geo,I.mat,I.items.length);N.castShadow=I.shadow&&E!=="floor",N.receiveShadow=!0,I.items.forEach((U,D)=>{let O=e.props[U],B=O.maxX-O.minX,z=O.maxY-O.minY,Y=O.maxZ-O.minZ;w.identity(),E==="trunk"?(v.set((O.minX+O.maxX)/2,O.minY,(O.minZ+O.maxZ)/2),m.set(B*1.2,z*.75,Y*1.2)):E==="canopy"?(v.set((O.minX+O.maxX)/2,O.minY+z*.75,(O.minZ+O.maxZ)/2),m.set(z*.38,z*.3,z*.38),w.setFromAxisAngle(new ne(0,1,0),O.vis*6),A.setHSL(.45+O.vis*.35,.55,.42),N.setColorAt(D,A)):E==="rock"?(v.set((O.minX+O.maxX)/2,O.minY+z*.45,(O.minZ+O.maxZ)/2),m.set(B/2,z/2,Y/2),w.setFromAxisAngle(new ne(0,1,0),O.vis*6)):E==="pod"?(v.set((O.minX+O.maxX)/2,O.minY,(O.minZ+O.maxZ)/2),m.set(1,z,1)):(v.set((O.minX+O.maxX)/2,(O.minY+O.maxY)/2,(O.minZ+O.maxZ)/2),m.set(B,z,Y)),R.compose(v,w,m),N.setMatrixAt(D,R),E!=="canopy"?this.propInst[U]={mesh:N,i:D}:this.propInst["c"+U]={mesh:N,i:D}}),N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),N.computeBoundingSphere(),this.world.add(N)}}hideProp(e){let t=new Ht().makeScale(0,0,0);for(let n of[this.propInst[e],this.propInst["c"+e]])n&&(n.mesh.setMatrixAt(n.i,t),n.mesh.instanceMatrix.needsUpdate=!0)}buildPitch(){let e=new sn,t=new _n({color:16777215,transparent:!0,opacity:.6}),n=(r,o,a,l)=>{let c=new It(new os(r,o).rotateX(-Math.PI/2),t);c.position.set(a,.04,l),e.add(c)};n(.4,80,0,0),n(128,.4,0,-40),n(128,.4,0,40);let s=new It(new $r(9.6,10,48).rotateX(-Math.PI/2),t);s.position.y=.04,e.add(s);for(let r of[-1,1]){let o=new It(new rn(8,7,16),new pn({color:r<0?3400191:16752412,transparent:!0,opacity:.25,emissive:r<0?744042:6961675}));o.position.set(r*68,3.5,0),e.add(o)}this.world.add(e),this.ball=new It(new rs(2.2,2),new pn({color:15922943,roughness:.4,metalness:.2,flatShading:!0,emissive:1122867})),this.ball.castShadow=!0,this.world.add(this.ball)}buildPieceMeshes(){let e=["biofiber","basalt","alloy"].map((r,o)=>lr(r,["#8fd0bc","#c4c9cf","#a9c3ea"][o],.3,{roughness:.7})),t=new rn(4*Math.SQRT2,.22,4);t.rotateZ(Math.PI/4);let n=new Rs(4/Math.SQRT2,1.6,4,1);n.rotateY(Math.PI/4),n.translate(0,.8,0);let s=(r,o,a)=>{let l=new Zs(r,a,o);return l.count=0,l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,this.world.add(l),l};this.pieceMeshes={box:e.map(r=>s(new rn(1,1,1),9e3,r)),ramp:e.map(r=>s(t,2500,r)),roof:e.map(r=>s(n,2500,r))}}updatePieces(e){if(!this.pieceMeshes||!this.piecesDirty)return;this.piecesDirty=!1;let t=this.pieceMeshes,n={box:[0,0,0],ramp:[0,0,0],roof:[0,0,0]},s=new Ht,r=new Xn,o=new ne,a=new ne,l=new Ct,c=new ne(0,1,0);for(let u of e.values()){let d=u.mat,h=.55+.45*Math.max(0,u.hp/u.max);if(l.setRGB(h,h,h),u.t==="w"||u.t==="f")for(let f of Ca(u)){let p=n.box[d]++;p>=9e3||(a.set((f.minX+f.maxX)/2,(f.minY+f.maxY)/2,(f.minZ+f.maxZ)/2),o.set(f.maxX-f.minX,f.maxY-f.minY,f.maxZ-f.minZ),r.identity(),s.compose(a,r,o),t.box[d].setMatrixAt(p,s),t.box[d].setColorAt(p,l))}else if(u.t==="r"){if(u.edit)continue;let f=n.ramp[d]++;if(f>=2500)continue;a.set(u.ix*4+4/2,u.iy*4+4/2,u.iz*4+4/2),r.setFromAxisAngle(c,[0,-Math.PI/2,Math.PI,Math.PI/2][u.d]),o.set(1,1,1),s.compose(a,r,o),t.ramp[d].setMatrixAt(f,s),t.ramp[d].setColorAt(f,l)}else{let f=n.roof[d]++;if(f>=2500)continue;a.set(u.ix*4+4/2,u.iy*4,u.iz*4+4/2),r.identity(),o.set(1,u.edit?.3:1,1),s.compose(a,r,o),t.roof[d].setMatrixAt(f,s),t.roof[d].setColorAt(f,l)}}for(let u of["box","ramp","roof"])for(let d=0;d<3;d++){let h=t[u][d];h.count=Math.min(n[u][d],h.instanceMatrix.count),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)}}showGhost(e,t){let n=this.ghost;if(!e){n.visible=!1;return}n.visible=!0,n.material=t?this.ghostMats.ok:this.ghostMats.bad;let s=e.t==="r"?"ramp":e.t==="c"?"roof":"box";if(n.kind!==s&&(n.kind=s,n.geometry=s==="ramp"?new rn(4*Math.SQRT2,.22,4).rotateZ(Math.PI/4):s==="roof"?new Rs(4/Math.SQRT2,1.6,4,1).rotateY(Math.PI/4).translate(0,.8,0):new rn(1,1,1)),n.rotation.set(0,0,0),n.scale.set(1,1,1),e.t==="w"||e.t==="f"){let r=Ca({...e,edit:0})[0];n.position.set((r.minX+r.maxX)/2,(r.minY+r.maxY)/2,(r.minZ+r.maxZ)/2),n.scale.set(r.maxX-r.minX,r.maxY-r.minY,r.maxZ-r.minZ)}else e.t==="r"?(n.position.set(e.ix*4+4/2,e.iy*4+4/2,e.iz*4+4/2),n.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][e.d]):n.position.set(e.ix*4+4/2,e.iy*4,e.iz*4+4/2)}showEditGrid(e,t){for(let r of this.editTiles)r.visible=!1;if(!e||e.t!=="w"&&e.t!=="f")return;let n=4/3,s=4/3;for(let r=0;r<3;r++)for(let o=0;o<3;o++){let a=this.editTiles[r*3+o];a.visible=!0;let l=!!(t&1<<r*3+o);a.material.color.set(l?16732013:3400191),a.material.opacity=l?.55:.22;let c=e.ix*4,u=e.iy*4,d=e.iz*4;e.t==="w"?e.d===0?(a.position.set(c+(o+.5)*n,u+(r+.5)*s,d),a.scale.set(n*.94,s*.94,.4)):(a.position.set(c,u+(r+.5)*s,d+(o+.5)*n),a.scale.set(.4,s*.94,n*.94)):(a.position.set(c+(o+.5)*n,u,d+(r+.5)*n),a.scale.set(n*.94,.4,n*.94))}}setLoot(e,t,n,s,r,o){this.loot.set(e,{item:t,r:n,x:s,y:r,z:o}),this.lootDirty=!0}removeLoot(e){this.loot.delete(e),this.lootDirty=!0}updateLoot(e,t){if(!this.lootMesh){let u=new ra(.28,0);u.scale(1,1.5,1),this.lootMesh=new Zs(u,new pn({color:16777215,emissive:16777215,emissiveIntensity:.35,roughness:.3,metalness:.4}),3e3),this.lootMesh.frustumCulled=!1,this.world.add(this.lootMesh)}let n=new Ht,s=new Xn,r=new ne,o=new ne(1,1,1),a=new Ct,l=0,c=this.time;for(let[u,d]of this.loot){if(Math.abs(d.x-e)>140||Math.abs(d.z-t)>140)continue;if(l>=3e3)break;s.setFromAxisAngle(new ne(0,1,0),c*1.5+u),r.set(d.x,d.y+.45+Math.sin(c*2+u)*.08,d.z);let h=d.item.startsWith("ammo_")?.6:d.item.startsWith("mat_")?.7:1;o.setScalar(h),n.compose(r,s,o),this.lootMesh.setMatrixAt(l,n),a.set(d.item.startsWith("ammo_")?"#9ad0a0":d.item.startsWith("mat_")?["#8fd0bc","#c4c9cf","#a9c3ea"][+d.item[4]]:us[d.r]||"#fff"),this.lootMesh.setColorAt(l,a),l++}this.lootMesh.count=l,this.lootMesh.instanceMatrix.needsUpdate=!0,this.lootMesh.instanceColor&&(this.lootMesh.instanceColor.needsUpdate=!0)}getChar(e,t,n){let s=this.chars.get(e);return(!s||s.skin!==t||s.variant!==n)&&(s&&s.root.removeFromParent(),s=hu(t,n),this.world.add(s.root),this.chars.set(e,s),this.charWeapons.delete(e)),s}removeChar(e){let t=this.chars.get(e);t&&(t.root.removeFromParent(),this.chars.delete(e))}setCharWeapon(e,t){let n=this.chars.get(e);if(!(!n||this.charWeapons.get(e)===t)&&(this.charWeapons.set(e,t),n.hand.clear(),t&&t!=="none")){let s=new It(du(t),cr());s.castShadow=!0,s.rotation.x=-Math.PI/2,s.position.set(0,0,0),n.hand.add(s)}}animate(e,t,n,s,r,o,a,l){let c=Math.sin(t*Math.min(14,4+n*1.4))*Math.min(1,n/6)*.8;if(e.glider.visible=s===2,e.body.position.y=r?.7:.95,e.legL.position.y=e.legR.position.y=r?.75:.95,s===1){e.body.rotation.x=1.2,e.legL.rotation.set(1.1,0,.3),e.legR.rotation.set(1.1,0,-.3),e.armL.rotation.set(0,0,1.4),e.armR.rotation.set(0,0,-1.4);return}if(s===2){e.body.rotation.x=.1,e.legL.rotation.set(.2,0,0),e.legR.rotation.set(-.1,0,0),e.armL.rotation.set(-2.9,0,.2),e.armR.rotation.set(-2.9,0,-.2);return}if(e.body.rotation.x=r?-.25:0,e.legL.rotation.set(c+(r?-.9:0),0,0),e.legR.rotation.set(-c+(r?-.9:0),0,0),a){e.armL.rotation.set(-2.6+Math.sin(t*8)*.4,0,.3),e.armR.rotation.set(-2.6-Math.sin(t*8)*.4,0,-.3),e.body.rotation.y=Math.sin(t*4)*.4;return}e.body.rotation.y=0;let u=-Math.PI/2-o;e.armR.rotation.set(u,0,-.05),e.armL.rotation.set(u+.15,.5,.2),l&&e.armL.rotation.set(-.9,0,.1)}tracer(e,t,n,s,r,o,a=16771232){let l=Math.hypot(s-e,r-t,o-n);if(l<.5)return;let c=new It(new rn(.035,.035,l),new _n({color:a,transparent:!0,opacity:.9,depthWrite:!1,blending:jr}));c.position.set((e+s)/2,(t+r)/2,(n+o)/2),c.lookAt(s,r,o),this.world.add(c),this.tracers.push({mesh:c,life:.09})}boom(e,t,n,s,r){let o=r==="inkcloud",a=o?1711915:r==="geyser"?6742271:16752704,l=new It(new rs(1,2),new _n({color:a,transparent:!0,opacity:o?.9:.85,depthWrite:!1,blending:o?Ds:jr}));l.position.set(e,t,n),this.world.add(l),this.booms.push({mesh:l,life:o?10:.55,max:o?10:.55,r:s,smoke:o})}hitSpark(e,t,n){this.boom(e,t,n,.4,"spark")}updateEffects(e){this.tracers=this.tracers.filter(t=>(t.life-=e,t.mesh.material.opacity=Math.max(0,t.life/.09),t.life<=0?(t.mesh.removeFromParent(),t.mesh.geometry.dispose(),!1):!0)),this.booms=this.booms.filter(t=>{t.life-=e;let n=1-t.life/t.max,s=t.smoke?t.r*Math.min(1,n*6):t.r*(.3+n*1);return t.mesh.scale.setScalar(s),t.mesh.material.opacity=t.smoke?Math.min(.92,t.life):.85*(1-n),t.life<=0?(t.mesh.removeFromParent(),t.mesh.geometry.dispose(),!1):!0})}setProjectile(e,t,n,s,r){let o=this.projMeshes.get(e);o||(o=new It(du(t),cr()),this.world.add(o),this.projMeshes.set(e,o)),o.position.set(n,s,r),o.seen=this.time}pruneProjectiles(){for(let[e,t]of this.projMeshes)t.seen<this.time-.2&&(t.removeFromParent(),this.projMeshes.delete(e))}getCar(e,t){let n=this.cars.get(e);return n||(n=Yg(t===1?"#1e90ff":"#ff8c1a",t===1?"#7fdbff":"#ffd166"),this.world.add(n),this.cars.set(e,n)),n}setFirstPerson(e,t){if(this.fpModel.visible=t,!!t&&this.fpWeaponId!==e&&(this.fpModel.clear(),this.fpWeaponId=e,e&&e!=="none")){let n=new It(du(e),cr());n.rotation.y=Math.PI,n.position.set(.28,-.26,-.55),n.scale.setScalar(1.1),this.fpModel.add(n),this.fpWeapon=n}}frame(e){let t=performance.now(),n=Math.min(.1,(t-this.lastT)/1e3);this.lastT=t,this.time+=n,this.waterMat.uniforms.uTime.value=this.time,this.waterMat.uniforms.uQual.value=ot.water,this.storm&&(this.storm.material.uniforms.uTime.value=this.time);let s=this.sun.position.clone().normalize();return this.sun.target.position.copy(e),this.sun.position.copy(e).addScaledVector(s,400),this.water.position.x=Math.round(this.camera.position.x/100)*100,this.water.position.z=Math.round(this.camera.position.z/100)*100,this.sky.position.copy(this.camera.position),this.planet.position.set(this.camera.position.x-6e3,3800,this.camera.position.z-9e3),this.updateEffects(n),this.renderer.render(this.scene,this.camera),n}heightAt(e,t){return this.map?Hi(this.map,e,t):0}};var rf=new URLSearchParams(location.search).get("backend"),h1=rf==="p2p"||rf==="server"?rf:location.hostname.endsWith("github.io")||location.protocol==="file:"||window.RT_BACKEND==="p2p"?"p2p":"server",Dn=h1==="p2p";var jg=new TextEncoder,d1=new TextDecoder,di="Trystero",fi="trystero",Nn=(i,e)=>`${fi}:${i}:v${e}`,ur=Symbol.for(`${fi}.socketInitialFailure`),Qg=Symbol.for(`${fi}.slot`),Oe=i=>new Error(`${di}: ${i}`),_t=i=>{throw Oe(i)},Ft=JSON.stringify,Vn=i=>{try{return JSON.parse(i)}catch{throw Oe(`failed to parse JSON (${i.length} bytes)`)}},Jt=i=>jg.encode(i),of=(i,e)=>jg.encodeInto(i,e),Pa=i=>{let e=0;for(let t=0;t<i.length;t++){let n=i.charCodeAt(t);n<128?e+=1:n<2048?e+=2:n>=55296&&n<=56319&&t+1<i.length&&(i.charCodeAt(t+1)&64512)===56320?(e+=4,t++):e+=3}return e},Vi=i=>d1.decode(i),f1={alphabet:"base64url",omitPadding:!0},p1={alphabet:"base64url"},Zg=Uint8Array.prototype.toBase64,Jg=Uint8Array.fromBase64,Wn=typeof Zg=="function"?i=>Zg.call(i,f1):i=>{let e="";for(let t=0;t<i.byteLength;t++)e+=String.fromCharCode(i[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")},Ti=typeof Jg=="function"?i=>Jg(i,p1):i=>{let e=i.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n},mu="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",af=/^[A-Za-z0-9_-]+$/,fo=i=>{let e=0n;for(let t of i)e=e<<8n|BigInt(t);return e},gu=(i,e)=>{if(i.byteLength!==e.byteLength)return!1;for(let t=0;t<i.byteLength;t++)if(i[t]!==e[t])return!1;return!0},e0=i=>{let e=Jt(i),t=2166136261;for(let n=0;n<e.byteLength;n++)t=Math.imul(t^e[n],16777619);return t^=t>>>16,t=Math.imul(t,2246822507),t^=t>>>13,t=Math.imul(t,3266489909),(t^t>>>16)>>>0},hn=(i=4096)=>{let e=new Map;return{get size(){return e.size},get:t=>{if(!e.has(t))return;let n=e.get(t);return e.delete(t),e.set(t,n),n},has:t=>e.has(t),set:(t,n)=>{if(e.has(t))e.delete(t);else if(e.size>=i){let s=e.keys().next().value;s!==void 0&&e.delete(s)}e.set(t,n)},delete:t=>e.delete(t),clear:()=>e.clear(),keys:()=>[...e.keys()],entries:()=>[...e.entries()]}};var n0=()=>{},t0=(i,e)=>console.error(`${di} ${i} error:`,e),pi=(i,e)=>{let t=new Set,n=0,s=(r,o)=>{try{let a=r(...o);a&&typeof a.then=="function"&&Promise.resolve(a).catch(l=>t0(i,l))}catch(a){t0(i,a)}};return[(r,o,a)=>{if(typeof r!="function")throw Oe(`${i.endsWith("handler")?i:`${i} handler`} must be a function`);let l=o?.signal;if(l?.aborted)return n0;let c=!!o?.once,u=l?new AbortController:null,d,h=()=>{switch(d.phase){case"closed":return;case"replaying":{let _=d.abortCleanup;d={phase:"closed"},_?.abort();return}case"live":{let{entry:_,abortCleanup:y}=d;d={phase:"closed"},y?.abort(),t.delete(_)&&t.size===0&&e?.(!1);return}default:_t(d)}},f=[(..._)=>{d.phase==="live"&&(c&&h(),s(r,_))},h],p=()=>{switch(d.phase){case"replaying":{if(d.epoch!==n){h();return}let _=t.size===0;d={phase:"live",entry:f,abortCleanup:d.abortCleanup},t.add(f),_&&e?.(!0);return}case"live":case"closed":return;default:_t(d)}};if(d={phase:"replaying",epoch:n,abortCleanup:u},u&&l&&l.addEventListener("abort",h,{once:!0,signal:u.signal}),o?.replay&&a){let _=()=>d;for(let y of a()){let g=_();if(g.phase!=="replaying"||g.epoch!==n){h();break}c&&h(),s(r,y)}}return p(),h},(...r)=>{for(let o of Array.from(t))o[0](...r)},()=>{n++;for(let r of Array.from(t))r[1]()},()=>t.size>0]},yu=(i,e)=>{let t=null;return[(n,s)=>{if(typeof n!="function")throw Oe(`${i} handler must be a function`);let r=s?.signal;if(r?.aborted)return n0;if(t)throw Oe(`${i} handler already registered; unsubscribe first`);let o=!!s?.once,a=r?new AbortController:null,l=!0,c=()=>{l&&(l=!1,a?.abort(),t?.[1]===c&&(t=null,e?.(null)))},u=((...d)=>{if(l)return o&&c(),n(...d)});return t=[u,c],a&&r&&r.addEventListener("abort",c,{once:!0,signal:a.signal}),e?.(u),c},()=>t?.[0]??null,()=>t?.[1]()]};var ds=(i,e)=>{for(let t of e){let n=i[t];Object.defineProperty(i,t,{get:()=>n,set:()=>{throw new TypeError(`${di}: ${t} is a method; call ${t}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return i},vu=`__${fi}Auth`,Ri=(i,e)=>i<e?-1:i>e?1:0,ni=i=>console.warn(`${di}: ${i}`),i0=i=>ni(`no peer with id ${i} found`),s0=()=>ni("roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity"),mi=(i,e)=>console.error(`${di} ${i} error:`,e),r0=i=>mi("action handler",i),Wi="peer disconnected",po=Oe(Wi),ks="peer banned",ii=Oe(ks),o0=(i,e)=>({code:"banned",message:i?`${ks}: ${i}`:ks,...i!==void 0?{reason:i}:{},...e?{peerId:e}:{}}),a0=Oe("peer left room"),cf=Oe("room left"),mo="room full",go=Oe(mo),Ia="operation aborted",fs="insufficient authority",lf=Oe("invalid ECDSA P-256 public key"),hr=i=>Oe(`${i} must be a positive safe integer`),La=i=>Oe(`${i} requires roles() in joinRoom config`),c0=La("self-certifying room ID"),xu=i=>Oe(`action type "${i}" cannot be redefined`),ps=i=>`invalid action ${i}`,Da=i=>`no active peer with id ${i}`,bu=i=>Oe(`${i} is required`),{floor:m1}=Math,_u=(i,e)=>Array(i).fill(void 0).map(e),g1=248,Bs=i=>{if(i<=0)return"";let e=new Uint8Array(Math.ceil(i*1.15)+4),t="";for(;t.length<i;){crypto.getRandomValues(e);for(let n=0;n<e.byteLength&&t.length<i;n++){let s=e[n];s<g1&&(t+=mu[s%62])}}return t},en=Promise.all.bind(Promise),l0=typeof window<"u",yo=Object.entries,Su=Object.fromEntries,Mu=Object.keys,u0=Object.values,st=()=>{},wu="candidate",Bt=i=>(i!=null&&clearTimeout(i),null),Gt=i=>{i?.unref?.()},kn=(i,e)=>i instanceof Error&&i.message?i.message:typeof i=="string"&&i?i:Ft(i??e),$n=(i,e)=>i instanceof Error?i:Oe(kn(i,e)),Na=(...i)=>Ft(i),h0=(i,e)=>{let t=[...i],n=(Math.trunc(e)||1)>>>0,s=()=>{n=n+1831565813>>>0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},r=t.length;for(;r;){let o=m1(s()*r--),a=t[r];t[r]=t[o],t[o]=a}return t},d0=(i,e=Number.MAX_SAFE_INTEGER)=>e0(i)%e,y1=new WeakSet,v1=i=>(y1.add(i),i);var Eu=i=>v1(Oe(i)),f0=new RegExp("^[0-9A-Za-z]{22}$"),Tu=new RegExp("^(.+)~([0-9A-Za-z]{22})$"),x1=i=>{let e=Tu.exec(i);return e?.[1]&&e[2]?[e[1],e[2]]:[i,null]},p0=(i,e)=>`${x1(i)[0]}~${e}`,m0=i=>{if(typeof Blob<"u"&&i instanceof Blob)return[2,i];if(i instanceof ArrayBuffer||ArrayBuffer.isView(i))return[2,i instanceof ArrayBuffer?new Uint8Array(i):new Uint8Array(i.buffer,i.byteOffset,i.byteLength)];let e=typeof i=="string";return[e?0:1,Jt(e?i:Ft(i))]},Ua=(i,e)=>i.some(({urls:t})=>[t].flat().some(n=>e.test(n))),Sn=i=>!!(i&&typeof i=="object"&&!Array.isArray(i)),Un=i=>typeof i=="string"&&i.length>0,Ai=i=>typeof i=="number"&&Number.isSafeInteger(i)&&i>0,uf=i=>typeof i=="string"&&i.length>=64&&i.length<=128,Au=i=>Sn(i)&&i.v===1&&Un(i.certId)&&Un(i.issuerPubKey)&&Un(i.subUserId)&&Un(i.appId)&&Un(i.roomId)&&Array.isArray(i.roles)&&i.roles.length>0&&i.roles.every(Un)&&Ai(i.seq)&&Ai(i.iat)&&uf(i.sig),ka=(i,e,t=3e4)=>{let n=hn(i);return[s=>{let r=Date.now(),o=n.get(s);return(!o||r-o[1]>t)&&(o=[0,r],n.set(s,o)),++o[0]>=e},s=>{n.delete(s)},s=>{let r=n.get(s);return!!(r&&Date.now()-r[1]<=t&&r[0]>=e)}]};var b1=2,_1=1500,S1=15e3,M1=32,w1=1e4,hf=i=>i===void 0||typeof i=="string"&&i.length<=512,E1=(i,e)=>{let t=(2166136261^e)>>>0;for(let n=0;n<i.length;n++)t^=i.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t},T1=i=>i.phase==="in-flight"||i.phase==="completed",g0=({fanout:i=b1,pullTimeoutMs:e=_1,periodicIntervalMs:t=S1,maxPages:n=M1,canSync:s=()=>!0,getDirectPeers:r,isPeerSendable:o,sendPull:a})=>{let l=crypto.getRandomValues(new Uint32Array(1))[0],c=new Map,u="active",d=0,h=()=>{let U=0;for(let D of c.values())D.phase==="completed"&&U++;return U},f=()=>{let U=0;for(let D of c.values())T1(D)&&U++;return U},p=()=>{for(let U of c.values())if(U.phase==="in-flight")return!0;return!1},_=U=>{let D=c.get(U);if(D)switch(D.phase){case"in-flight":Bt(D.timer),c.delete(U);return;case"completed":case"cooldown":c.delete(U);return;default:_t(D)}},y=(U,D)=>{let O=c.get(U);return O?.phase!=="cooldown"?!1:D>=O.until?(c.delete(U),!1):!0},g=(U=!0)=>{let D=Date.now();return r().filter(O=>o(O)&&(!U||!y(O,D))).map(O=>[O,E1(O,l)]).sort((O,B)=>O[1]-B[1]||Ri(O[0],B[0])).map(([O])=>O)},x=(U,D)=>{let O=c.get(U);u==="closed"||O?.phase!=="in-flight"||O.pullId!==D||(Bt(O.timer),o(U)?c.set(U,{phase:"cooldown",until:Date.now()+w1}):c.delete(U),h()<i&&R())},T=(U,D)=>{let O=setTimeout(()=>x(U,D),e);return Gt(O),O},M=(U,D,O=0,B=!1)=>{if(u==="closed"||!s()||O>=n||!o(U))return _(U),!1;let z=c.get(U);z?.phase==="in-flight"&&Bt(z.timer);let Y=Symbol(),H=T(U,Y);return c.set(U,{phase:"in-flight",pullId:Y,timer:H,pages:O+1,staleDigest:B}),Promise.resolve().then(()=>a(U,D)).catch(()=>x(U,Y)),!0},R=()=>{if(u==="closed"||!s())return;let U=f();for(let D of g()){if(U>=i)break;!c.has(D)&&M(D)&&U++}},w=(U,D=!1)=>{if(u==="closed"||!s())return;let O=c.get(U);if(!O){M(U);return}switch(O.phase){case"in-flight":D&&!O.staleDigest&&c.set(U,{...O,staleDigest:!0});return;case"completed":D&&M(U);return;case"cooldown":M(U);return;default:_t(O)}},m=(U,D)=>{let O=c.get(U);if(!(u==="closed"||O?.phase!=="in-flight")){if(D&&O.pages<n){M(U,D,O.pages,O.staleDigest);return}if(Bt(O.timer),O.staleDigest){c.delete(U),M(U);return}c.set(U,{phase:"completed"})}},v=(U,D=!1)=>{if(u==="closed")return;let O=c.get(U);O?.phase==="in-flight"?O.staleDigest||c.set(U,{...O,staleDigest:!0}):c.delete(U),D&&w(U,!0),R()},A=U=>{_(U),u!=="closed"&&h()<i&&R()},E=()=>{u!=="active"||r().length===0||(u="repull-queued",queueMicrotask(()=>{if(u==="repull-queued"&&(u="active",!!s())){for(let[U,D]of c)switch(D.phase){case"completed":c.delete(U);break;case"in-flight":D.staleDigest||c.set(U,{...D,staleDigest:!0});break;case"cooldown":break;default:_t(D)}R()}}))},I=t>0?setInterval(()=>{if(u==="closed"||!s()||p())return;let U=g();if(U.length===0&&(U=g(!1)),U.length===0)return;let D=U[d++%U.length];M(D)},t):void 0;return Gt(I),{pullPeer:w,onSyncPage:m,onPeerJoined:v,onPeerDisconnected:A,scheduleRepull:E,isPullInFlight:U=>c.get(U)?.phase==="in-flight",destroy:()=>{u="closed",I!==void 0&&clearInterval(I);for(let U of c.values())U.phase==="in-flight"&&Bt(U.timer);c.clear()}}};var ff={name:"ECDSA",namedCurve:"P-256"};var x0={name:"ECDSA",hash:"SHA-256"},Ru="AES-GCM",Ba=12,A1="HMAC",R1=6e5,y0=new Uint8Array(32),C1=Jt(Nn("room-aes",3)),P1=Jt(Nn("room-hmac",3)),v0=hn(4096),df=hn(64),pf=115792089210356248762697446949407573529996955224135760342422259061068512044369n,b0=pf>>1n;var vo=i=>{if(i.byteLength!==64)return i;let e=fo(i.subarray(32,64));if(e<=b0)return i;let t=i.slice(),n=pf-e;for(let s=63;s>=32;s--)t[s]=Number(n&255n),n>>=8n;return t},mf=i=>{if(i.byteLength!==64)return!1;let e=fo(i.subarray(0,32)),t=fo(i.subarray(32,64));return e>0n&&e<pf&&t>0n&&t<=b0},xo=async i=>new Uint8Array(await crypto.subtle.digest("SHA-256",typeof i=="string"?Jt(i):i)),dr=async(i,e)=>vo(new Uint8Array(await crypto.subtle.sign(x0,i,e))),Cu=(i,e,t)=>crypto.subtle.verify(x0,i,e,t),Fa=async i=>{let e=v0.get(i);if(e!==void 0)return e;let t=Wn(await xo(i));return v0.set(i,t),t},I1=(i,e,t)=>{let n=Ft([i,e,t]),s=df.get(n);if(s)return s;let r=(async()=>{let[o,a]=await Promise.all([crypto.subtle.importKey("raw",Jt(i),"PBKDF2",!1,["deriveBits"]),xo(Ft([Nn("pbkdf2-master",3),e,t]))]),l=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:a,iterations:R1,hash:"SHA-256"},o,256));try{let c=await crypto.subtle.importKey("raw",l,"HKDF",!1,["deriveKey"]),[u,d]=await Promise.all([crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:y0,info:C1},c,{name:Ru,length:256},!1,["encrypt","decrypt"]),crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:y0,info:P1},c,{name:A1,hash:"SHA-256",length:256},!1,["sign","verify"])]);return{aesKey:u,hmacKey:d}}finally{l.fill(0)}})();return r.catch(()=>{df.delete(n)}),df.set(n,r),r},_0=async(i,e,t)=>{if(!i){let n=await xo(Ft([Nn("room-aes",3),e,t]));return crypto.subtle.importKey("raw",n,{name:Ru},!1,["encrypt","decrypt"])}return(await I1(i,e,t)).aesKey};var S0=(i,e)=>e===void 0?{name:Ru,iv:i}:{name:Ru,iv:i,additionalData:Jt(e)},M0=async(i,e,t)=>{let n=crypto.getRandomValues(new Uint8Array(Ba)),s=new Uint8Array(await crypto.subtle.encrypt(S0(n,t),await i,Jt(e))),r=new Uint8Array(Ba+s.byteLength);return r.set(n,0),r.set(s,Ba),Wn(r)},w0=async(i,e,t)=>{if(typeof e!="string"||!af.test(e))throw Oe("invalid ciphertext");let n=Ti(e);if(n.byteLength<28||Wn(n)!==e)throw Oe("invalid ciphertext");return Vi(await crypto.subtle.decrypt(S0(n.subarray(0,Ba),t),await i,n.subarray(Ba)))};var L1=`${fi}:user_identity:v1:`,D1=`${fi}_identity_v1`,bo="identities",Pu=i=>Oe(`IndexedDB ${i} failed`),E0=Jt(Nn("idb-key-probe",1)),Iu=i=>({userId:i.userId,signPubJwk:i.signPubJwk,sign:e=>dr(i.privateKey,e)}),N1=()=>new Promise((i,e)=>{let t=indexedDB.open(D1,1);t.onupgradeneeded=()=>{let n=t.result;n.objectStoreNames.contains(bo)||n.createObjectStore(bo)},t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error??Pu("open"))}),U1=(i,e)=>new Promise((t,n)=>{let s=i.transaction(bo,"readonly").objectStore(bo).get(e);s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error??Pu("get"))}),T0=(i,e,t)=>new Promise((n,s)=>{let r=i.transaction(bo,"readwrite"),o,a=c=>{switch(o.phase){case"pending":case"staged":o={phase:"staged",value:c};return;case"done":return;default:_t(o)}},l=c=>{switch(o.phase){case"pending":case"staged":o={phase:"done"},s(c instanceof Error?c:r.error??Pu(t));return;case"done":return;default:_t(o)}};o={phase:"pending"},r.oncomplete=()=>{switch(o.phase){case"staged":{let{value:c}=o;o={phase:"done"},n(c);return}case"pending":o={phase:"done"},s(Pu(t));return;case"done":return;default:_t(o)}},r.onabort=()=>l(r.error),r.onerror=c=>l(c?.target?.error??r.error);try{e(r.objectStore(bo),a)}catch(c){l(c)}}),k1=(i,e,t)=>T0(i,(n,s)=>{s(t),n.put(t,e)},"put"),B1=(i,e,t)=>T0(i,(n,s)=>{let r=n.get(e);r.onsuccess=()=>{let o=r.result;if(o!==void 0){s([o,!0]);return}s([t,!1]),n.add(t,e)}},"add"),F1=async(i,e,t)=>{if(!i||typeof i!="object"||!i.userId||!i.signPubJwk||!i.privateKey||!await e(i.userId,i.signPubJwk))return!1;try{return await t(await dr(i.privateKey,E0),E0,i.signPubJwk)}catch{return!1}},O1=async(i,e)=>{let t=`${L1}${i}`,n=async()=>{let r=await N1();try{return await e(r)}finally{r.close()}},s=typeof navigator<"u"?navigator.locks:void 0;return typeof s?.request=="function"?s.request(t,n):n()},A0=(i,e,t,n)=>O1(i,async s=>{let r=async u=>await F1(u,t,n)?u:k1(s,i,await e()),o=await U1(s,i);if(o!==void 0)return Iu(await r(o));let a=await e(),[l,c]=await B1(s,i,a);return Iu(c?await r(l):l)});var gf=62n,N2=`${fi}_uk_`,D0=4096,z1=2097152,H1=8192,R0=Jt(Nn("identity-self-test",1));var N0=Oe("invalid custom user identity; userId does not match signPubJwk"),U0=Oe('invalid custom user identity; use "local", "none", loader, or importUserIdentity()'),G1=Oe("invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature"),C0=(i,e)=>{let t=gf**BigInt(e),n=fo(i)%t,s="";for(let r=0;r<e;r++)s=mu[Number(n%gf)]+s,n/=gf;return s},ku=i=>{let e,t;if(typeof i=="string"){if(i.length!==87||i[43]!==".")return null;e=i.slice(0,43),t=i.slice(44)}else{if(!i||typeof i!="object"||i.d!==void 0||i.kty&&i.kty!=="EC"||i.crv&&i.crv!=="P-256"||typeof i.x!="string"||typeof i.y!="string"||!i.x||!i.y)return null;e=i.x,t=i.y}try{let n=Ti(e),s=Ti(t);if(n.byteLength!==32||s.byteLength!==32||Wn(n)!==e||Wn(s)!==t)return null;let r=new Uint8Array(65);return r[0]=4,r.set(n,1),r.set(s,33),r}catch{return null}},_f=(i="",e="",t="P-256",n="EC")=>({crv:t,kty:n,x:i,y:e}),k0=i=>{if(typeof i=="object"&&i!==null){let e=Uu.get(i);if(e)return e.compactPub}return ku(i)?typeof i=="string"?i:`${i.x}.${i.y}`:null},_o=i=>{let e=k0(i);if(!e)throw lf;return e},za=i=>typeof i=="string"&&ku(i)?_f(i.slice(0,43),i.slice(44)):null,vf=hn(),Uu=new WeakMap,yf=new Map,Sf=i=>{if(typeof i=="object"&&i!==null){let t=Uu.get(i);if(t)return t}let e=k0(i);return e?vf.get(e):void 0},So=(i,e)=>{if(typeof i=="object"&&i!==null){let c=Uu.get(i);if(c)return Promise.resolve(c)}let t=ku(i);if(!t)return Promise.resolve(null);let n=typeof i=="string"?i.slice(0,43):i.x,s=typeof i=="string"?i.slice(44):i.y,r=`${n}.${s}`,o=vf.get(r);if(o)return Promise.resolve(o);let a=yf.get(r);if(a)return a;let l=(async()=>{try{let[c,u,d]=await Promise.all([e?Promise.resolve(e):crypto.subtle.importKey("raw",t,ff,!1,["verify"]),xo(`${Nn("pid",1)}:${r}`),xo(`${Nn("uid",1)}:${r}`)]),h=Object.freeze(_f(n,s)),f={compactPub:r,cleanJwk:h,verifyKey:c,peerId:C0(u,20),userId:C0(d,22)};return Uu.set(h,f),vf.set(r,f),f}catch{return null}finally{yf.delete(r)}})();return yf.set(r,l),l},Bu=i=>typeof i=="string"&&f0.test(i),V1=()=>{let i=new Map,e=0;return{get:t=>{let n=i.get(t);return n!==void 0&&(i.delete(t),i.set(t,n)),n},set:(t,n)=>{let s=i.get(t);for(s!==void 0&&(e-=s.byteLength,i.delete(t));i.size>=H1||i.size>0&&e+n.byteLength>z1;){let r=i.keys().next().value;if(r===void 0)break;let o=i.get(r);o&&(e-=o.byteLength),i.delete(r)}i.set(t,n),e+=n.byteLength}}},xf=V1(),Fs=new Map,Mo=(i,e,t)=>{if(!i||i.byteLength!==64)return!1;let n=Sf(t);if(n&&e.byteLength<=D0){let s=xf.get(`${n.compactPub}:${Wn(i)}`);if(s)return gu(s,e)}return W1(i,e,t,n)},W1=async(i,e,t,n)=>{let s=n??await So(t);if(!s)return!1;if(e.byteLength>D0){if(!mf(i))return!1;try{return await Cu(s.verifyKey,i,e)}catch{return!1}}let r=`${s.compactPub}:${Wn(i)}`,o=xf.get(r);if(o)return gu(o,e);if(!mf(i))return!1;let a=Fs.get(r);if(a&&gu(a[0],e))return a[1];let l=e.slice(),c=Cu(s.verifyKey,i,l).then(u=>u?(xf.set(r,l),Fs.get(r)?.[1]===c&&Fs.delete(r),!0):(Fs.get(r)?.[1]===c&&Fs.delete(r),!1),()=>(Fs.get(r)?.[1]===c&&Fs.delete(r),!1));return Fs.set(r,[l,c]),c},B0=(i,e,t)=>{let n=Sf(e);return n?n[t]===i:So(e).then(s=>!!(s&&s[t]===i))},F0=(i,e)=>!!(i&&typeof i=="string")&&B0(i,e,"peerId"),Mf=(i,e)=>Bu(i)&&B0(i,e,"userId"),O0=async i=>{let e=await crypto.subtle.generateKey(ff,i,["sign","verify"]),t=await crypto.subtle.exportKey("jwk",i?e.privateKey:e.publicKey),n=await So(_f(t.x,t.y),e.publicKey);if(!n)throw lf;return[e,t,n]},X1="__default__",q1=8,z0=i=>i||X1,P0=new Map,Lu=hn(),Du=hn(),wf=i=>{let e=P0.get(i);return e||(e={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},P0.set(i,e)),e},$1=(i,e)=>{let t=i.opTail.catch(st).then(e);return i.opTail=t.catch(st),t},Y1=0,Fu=()=>`c${++Y1}`,H0=(i,e="",t=wf(i).epoch)=>`${e}\0${t}\0${i}`,K1=()=>O0(!1).then(([i,,e])=>({peerId:e.peerId,signPrivateKey:i.privateKey,signPublicKey:i.publicKey,signPubJwk:e.cleanJwk,sign:t=>dr(i.privateKey,t)})),G0=(i,e)=>{let t=z0(i),n=H0(t,e),s=Lu.get(n);if(s)return s;let r=K1();return r.catch(()=>{Lu.get(n)===r&&Lu.delete(n)}),Lu.set(n,r),r},I0=new WeakMap,Oa=new WeakSet;var V0=async()=>{let[i,,e]=await O0(!1);return{userId:e.userId,signPubJwk:e.cleanJwk,privateKey:i.privateKey}},Z1=()=>V0().then(i=>{let e=Iu(i);return Oa.add(e),e});var W0=i=>!!(i&&typeof i=="object"&&typeof i.userId=="string"&&Bu(i.userId)&&i.signPubJwk&&ku(i.signPubJwk)&&typeof i.sign=="function"),Ef=(i,e,t=i.signPubJwk)=>{let n=Oa.has(i),s={userId:i.userId,signPubJwk:t,sign:n?i.sign:async o=>vo(new Uint8Array(await i.sign(o))),persistence:e},r=I0.get(i);return r!==void 0&&I0.set(s,r),n&&Oa.add(s),s},L0=async i=>{if(!W0(i))throw U0;let e=await So(i.signPubJwk);if(!e||e.userId!==i.userId)throw N0;if(!Oa.has(i)){let t;try{t=new Uint8Array(await i.sign(R0.slice()))}catch(s){throw Oe(`custom user identity sign() failed startup check: ${s instanceof Error?s.message:String(s)}`)}let n=vo(t);if(n.byteLength!==64||!await Cu(e.verifyKey,n,R0))throw G1}return Ef(i,i.persistence??"custom",e.cleanJwk)},bf=()=>{try{return typeof globalThis<"u"&&"indexedDB"in globalThis&&!!globalThis.indexedDB}catch{return!1}},X0=i=>i==="none"||(i===void 0||i==="local")&&!bf(),Ou=i=>{let e=i?.identity;if(!(e===void 0||e==="none"||e==="local"||typeof e=="function")){if(W0(e)){let t=Sf(e.signPubJwk);if(t&&t.userId!==e.userId)throw N0;return}throw U0}},Nu=(i,e="",t=wf(i).epoch)=>{let n=H0(i,e,t),s=Du.get(n);if(s)return s;let r=Z1().then(o=>Ef(o,"none"));return r.catch(()=>{Du.get(n)===r&&Du.delete(n)}),Du.set(n,r),r},J1=Oe("identity epoch superseded by clearUserIdentity"),j1=(i,e,t)=>{let n=$1(e,async()=>{if(e.epoch!==t)throw J1;let s=await A0(i,V0,Mf,Mo);return Oa.add(s),Ef(s,"local")}).finally(()=>{e.inFlightLoad?.promise===n&&(e.inFlightLoad=null)});return e.inFlightLoad={epoch:t,promise:n},n};var q0=async(i,e,t,n)=>{let s=t?.identity;if(typeof s=="function")return L0(await s({appId:i,roomId:e}));if(s!==void 0&&s!=="none"&&s!=="local")return L0(s);let r=z0(i),o=wf(r);if((s==="none"||s==="local"?s:bf()?"local":"none")==="none")return Nu(r,n,o.epoch);if(!bf())return ni("IndexedDB unavailable; falling back to identity: 'none'"),Nu(r,n,o.epoch);for(let a=0;a<q1;a++){let l=o.epoch,c=o.inFlightLoad?.epoch===l?o.inFlightLoad.promise:j1(r,o,l);try{let u=await c;if(o.epoch===l)return u}catch{if(o.epoch!==l)continue;return ni("IndexedDB unavailable; falling back to identity: 'none'"),Nu(r,n,l)}}return Nu(r,n,o.epoch)};var Af=[0,0],Rf=6e4,Ha=1e4,Tf=5e3,Q1=64,$0=(i,e,t=1)=>Ft([Nn(i,t),...e]),Cf=i=>Array.isArray(i)&&i.length===2&&Ai(i[0])&&typeof i[1]=="number"&&Number.isSafeInteger(i[1])&&i[1]>=0,Ga=(i,e)=>i[0]-e[0]||i[1]-e[1],Y0=async(i,e)=>{let t=Jt(e),n=typeof i=="function"?vo(await i(t)):await dr(i,t);return Wn(n)},K0=(i,e,t)=>{try{let n=Mo(Ti(t),Jt(e),i);return typeof n=="boolean"?n:n.catch(()=>!1)}catch{return!1}},fr=(i,e=Number.POSITIVE_INFINITY)=>{let t=new Set,n=(o,a)=>{if(a>Q1)return null;if(o===null||typeof o=="boolean")return String(o);if(typeof o=="number")return Number.isFinite(o)?Ft(o):null;if(typeof o=="string")return Ft(o);if(typeof o!="object")return null;let l=o;if(t.has(l))return null;let c=Array.isArray(l);if(!c){let u=Object.getPrototypeOf(l);if(u!==Object.prototype&&u!==null)return null}t.add(l);try{if(c){let f=[];for(let p=0;p<l.length;p++){let _=n(l[p],a+1);if(_===null)return null;f.push(_)}return`[${f.join(",")}]`}let u=l,d=Mu(u).sort(),h=[];for(let f=0;f<d.length;f++){let p=d[f],_=u[p];if(_===void 0)continue;let y=n(_,a+1);if(y===null)return null;h.push(`${Ft(p)}:${y}`)}return`{${h.join(",")}}`}finally{t.delete(l)}},s=n(i,0);if(s===null)return 0;let r=Pa(s);return r>e?1:[s,r]},Z0=i=>{let e=fr(i);if(!Array.isArray(e))throw Oe("value must be valid finite JSON");return e[0]},J0=(i=0)=>{let e=i,t=0;return{peek:()=>e,observe:(n,s=Tf)=>{let r=Math.min(n,Date.now()+s);r>e&&(e=r,t=0)},next:(n=0)=>{let s=Date.now(),r=Math.max(s,e+1,n),o=s+Tf;return r<=o?e=r:o>e&&(e=o),t=0,r},nextHlc:(n,s=Af,r=Ha)=>{let o=Date.now(),a=Math.max(o,e,s[0]);if(a>o+r)throw Oe(`state clock skew exceeded for "${n}"`);let l=a>e&&a>s[0]?0:Math.max(a===e?t:-1,a===s[0]?s[1]:-1)+1,c=o+Tf;return a<=c?(e=a,t=l):c>e&&(e=c,t=0),[a,l]}}};var j0=(i,e,t=512)=>{let n=hn(t);return{consume:(s,r=1)=>{let o=Date.now(),a=n.get(s);if(!a)return e<r?!1:(n.set(s,[e-r,o]),!0);let l=Math.max(0,o-a[1])/1e3;return l>0&&(a[0]=Math.min(e,a[0]+l*i),a[1]=o),a[0]<r?!1:(a[0]-=r,!0)},delete:s=>{n.delete(s)},clear:()=>{n.clear()}}};var{min:eE}=Math,Pf=3333,tE=6e4,nE=Oe("relay socket closed"),pr=hn(256),iE=i=>i.phase==="connecting"||i.phase==="open",Q0=i=>i.phase==="backoff-wait"||i.phase==="parked-offline",zu=new Set,Hu=new WeakMap,sE=i=>!!i.isClosed,rE="auto",ms=!1,ey=null,Lf=(i,e,t,n=!1)=>i.relayConfig?.urls||(n?h0(e,d0(i.appId)):e).slice(0,i.relayConfig?.redundancy??t),oE=()=>{ms=!0,zu.forEach(i=>i[0]())},ty=()=>{ms=!1,pr.clear(),zu.forEach(i=>i[1]())},aE=()=>{if(ey||typeof addEventListener!="function")return;let i=new AbortController,{signal:e}=i;addEventListener("online",ty,{signal:e}),addEventListener("offline",oE,{signal:e}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",()=>{!ms&&document.visibilityState==="visible"&&ty()},{signal:e}),ey=()=>i.abort()};var ny=i=>{i.onopen=i.onclose=i.onmessage=null,i.close()},Df=(i,e,t)=>{let n={url:i,isClosed:!1,send:st},s=new Set,r={phase:"parked-offline",didOpen:!1},o=f=>{s.forEach(p=>p(f)),s.clear()},a=()=>{let{promise:f,resolve:p,reject:_}=Promise.withResolvers();return f.catch(st),Object.defineProperty(f,ur,{value:()=>r.phase==="open"||r.phase==="closed"||ms?Promise.resolve(null):r.phase==="backoff-wait"&&r.attemptFailure?Promise.resolve(r.attemptFailure):new Promise(y=>{s.add(y)}),enumerable:!1,configurable:!0}),{promise:f,resolve:p,reject:_}},l=a();n.ready=l.promise;let c=()=>{l=a(),n.ready=l.promise};rE==="auto"&&aE();let u=f=>f.phase==="open"?!0:f.didOpen,d=()=>{switch(r.phase){case"closed":case"connecting":case"open":return;case"backoff-wait":if(clearTimeout(r.timer),ms){r={phase:"parked-offline",didOpen:r.didOpen};return}break;case"parked-offline":if(ms)return;break;default:_t(r)}let f=r.didOpen,p=new WebSocket(i);n.socket=p,n.url=p.url??i,r={phase:"connecting",socket:p,didOpen:f},p.onclose=()=>{if(!iE(r)||r.socket!==p)return;let _=r.phase==="open",y=u(r);if(n.send=st,_&&c(),ms){r={phase:"parked-offline",didOpen:y},_||o(null);return}let g=_?null:Oe(`failed to connect to relay ${n.url}`);g&&o(g);let x=pr.get(i)??Pf;pr.set(i,x);let T=setTimeout(d,Math.random()*x);pr.set(i,eE(x*2,tE)),r={phase:"backoff-wait",didOpen:y,timer:T,attemptFailure:g}},p.onmessage=_=>{try{e(String(_.data))}catch{}},p.onopen=()=>{if(r.phase!=="connecting"||r.socket!==p)return;let _=r.didOpen;r={phase:"open",socket:p},o(null),l.resolve(n),pr.set(i,Pf),_&&t?.()},n.send=_=>{p.readyState===1&&p.send(_)}},h=[()=>{switch(r.phase){case"closed":case"parked-offline":return;case"backoff-wait":clearTimeout(r.timer),r={phase:"parked-offline",didOpen:r.didOpen},o(null);return;case"connecting":case"open":{let f=r.phase==="open",p=u(r),_=r.socket;n.send=st,r={phase:"parked-offline",didOpen:p},f&&c(),o(null),ny(_);return}default:_t(r)}},()=>{r.phase!=="closed"&&(pr.set(i,Pf),Q0(r)&&d())}];return zu.add(h),Hu.set(n,()=>{!ms&&Q0(r)&&h[1]()}),n.close=()=>{if(r.phase==="closed")return;let f=r;switch(n.isClosed=!0,n.send=st,r={phase:"closed"},o(null),l.reject(nE),zu.delete(h),Hu.delete(n),pr.delete(i),f.phase){case"parked-offline":break;case"backoff-wait":clearTimeout(f.timer);break;case"connecting":case"open":ny(f.socket);break;default:_t(f)}},ms||d(),n},Nf=()=>{let i=new WeakMap;return{forRelay:e=>{let t=i.get(e);return t||(t=Object.create(null),i.set(e,t)),t}}},If=new WeakMap,iy=i=>{if(i&&typeof i=="object"){let e=If.get(i);e&&(If.delete(i),e())}},Uf=(i,e,t)=>{let n=new Map,s=new WeakMap,r=new WeakMap,o=new WeakSet,a=t??sE,l=c=>{let u=s.get(c);u!==void 0&&n.get(u)===c&&n.delete(u)};return{register:(c,u)=>{let d=n.get(c);return d&&a(d)&&(l(d),r.delete(d),d=void 0),d?Hu.get(d)?.():(d=u(),n.set(c,d),s.set(d,c)),d},lease:(c,u)=>{Hu.get(c)?.(),r.set(c,(r.get(c)??0)+1);let d=Promise.resolve(u).then(p=>p);d.catch(st);let h=u[ur];typeof h=="function"&&Object.defineProperty(d,ur,{value:h,enumerable:!1,configurable:!0});let f=!1;return If.set(d,()=>{if(f)return;f=!0;let p=r.get(c);if(!(!p||p<=0)){if(p>1){r.set(c,p-1);return}r.delete(c),l(c),!o.has(c)&&!a(c)&&(o.add(c),e?.(c))}}),d},evict:l,getSockets:()=>Su([...n.entries()].flatMap(([c,u])=>{let d=a(u)?void 0:i(u);return d?[[c,d]]:[]}))}};var Gu=0,Va=1,kf=2,Bf=3,Wa=4,Vu=5,uE=64,Ff=36,Of=48,Os=6,wo=14,sy=16384-wo,ry=65536-wo,hE=256*1024**2,oy=1024**2,dE=1024,fE=64,pE=128,mE=8,gE=32,zf="payload exceeds receiver size limit",Hf=ps("payload"),yE=0,vE=1,uy=2,Wu={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},xE=i=>i.phase==="failed"||i.phase==="done",Bn=(i,e)=>{let t=Object.assign(Oe(e),{kind:i});return i==="aborted"&&(t.name="AbortError"),t},Xa=i=>{if(i?.aborted)throw Bn("aborted",Ia)},Xu=i=>new DataView(i.buffer,i.byteOffset,i.byteLength),ay=(i,e,t=Os)=>{let n=new Uint8Array(t);return n[0]=3,n[1]=i,Xu(n).setUint32(2,e),n},cy=(i,e,t)=>{let n=()=>{let r=12e4-(Date.now()-i());if(r>0){let o=setTimeout(n,r);Gt(o),t(o)}else e()},s=setTimeout(n,12e4);return Gt(s),s},bE=i=>Vi(i.subarray(2,34)).replaceAll("\0",""),_E=(i,e)=>{let t;try{t=i()}catch{return e(!1)}return typeof t=="boolean"?e(t):Promise.resolve(t).then(n=>e(n===!0),()=>e(!1))},Gf=(i,e,t)=>e===uy?t?i.slice():i:e===vE?Vn(Vi(i)):Vi(i),hy=(i,e,t,n)=>{try{i.onProgress(e,t,n)}catch(s){mi("progress handler",s)}},Vf=(i,e,t,n)=>{hy(i,1,t,n);try{i.receiver?.(e,t,n)}catch(s){r0(s)}},dy=({resolveTransport:i,getPeerIds:e,canReceiveFromPeer:t,onPeerError:n,broadcastInline:s,checkAborted:r=Xa,onUnknownType:o,maxReceiveBytes:a=hE})=>{if(!Number.isSafeInteger(a)||a<=0)throw hr("maxReceiveBytes");let l=new Map,c=new Map,u=new Map,d=new Map,h=new Map,f=new Map,p=new Set,_=new Map,y=new WeakSet,g=null,x=0,T=0,M=0,R=0,w=!1,m=!1,v=()=>Bn("disconnected",Wi),A=ps("frame"),E=F=>F.state.phase!=="closed",I=F=>Math.min(a,F?.maxPayloadBytes??a),N=()=>{w&&(m=!0)},U=(F,j,ie=!0)=>{let P=i(F,!0);P&&!y.has(P)&&(y.add(P),ni(`${j}; disconnecting peer ${F}`),n(F,ie?Eu(j):Oe(j)))},D=(F,j,ie,P,S="")=>{if(!j||!j.isOpen)return;let V=Jt(S).subarray(0,200),ae=ay(P,ie,Os+V.length);ae.set(V,Os);try{if(j.bufferedAmount>oy)throw Oe("control send buffer is full");j.sendFrame(ae,ie)}catch{U(F,"unable to send action control",!1)}},O=(F,j,ie,P="")=>{D(F,i(F,!0),j,ie,P)},B=(F,j,ie,P)=>{ie?.[3](j),c.get(F.type)?.onReject?.(F.peerId,F.metadata,j),P!==void 0&&O(F.peerId,P,Wa,j)},z=F=>{for(let j of Array.from(p))j.message.peerId===F&&(p.delete(j),p.add(j))},Y=F=>{M--;let j=(_.get(F)??1)-1;j>0?_.set(F,j):_.delete(F)},H=(F,j)=>{let ie=Wu[F.state.phase],P=Wu[j.phase],{peerId:S,size:V}=F.message,ae=h.get(S);ie.reserved!==P.reserved&&(R+=P.reserved?V:-V,P.reserved||N()),ie.waiting!==P.waiting&&(P.waiting?p.add(F):p.delete(F)),ie.active!==P.active&&ae&&(P.active?ae.activeBulk=F:ae.activeBulk===F&&(ae.activeBulk=null,z(S))),F.state=j,j.phase==="buffered"&&N()},K=F=>{if(F.state.phase==="closed")return!1;let{peerId:j}=F.message,ie=h.get(j);F.unbindScopeAbort?.(),F.unbindScopeAbort=null,F.timer=Bt(F.timer);let P=F.controller;if(F.controller=null,F.kind==="inline"){F.state={phase:"closed"};let S=ie?.inlineQueues.get(F.queueKey);if(S){let V=S.indexOf(F);V>=0&&S.splice(V,1),S.length||ie.inlineQueues.delete(F.queueKey)}}else ie?.bulkTransfers.delete(F.transferId),H(F,{phase:"closed"});return ie&&(ie.pendingCount--,T--,ie.pendingCount||h.delete(j)),P?.abort(),!0},he=(F,j)=>{K(F)&&B(F.message,j,F.scope,F.kind==="bulk"?F.transferId:void 0)},Me=F=>{if(F.state.phase!=="pending")return null;let{peerId:j}=F.message;if(M>=pE||(_.get(j)??0)>=mE)return he(F,"too many pending receive decisions"),null;let ie=new AbortController;return F.controller=ie,M++,_.set(j,(_.get(j)??0)+1),F.kind==="inline"?F.state={phase:"deciding",data:F.state.data}:H(F,{phase:"deciding"}),ie},Xe=F=>{if(F.kind==="inline")switch(F.state.phase){case"pending":case"deciding":return F.state={phase:"ready",data:F.state.data},!0;case"ready":return!0;case"closed":return!1;default:return _t(F.state)}switch(F.state.phase){case"pending":case"deciding":return H(F,{phase:"queued"}),!0;case"queued":case"accepted":case"receiving":case"buffered":return!0;case"closed":return!1;default:return _t(F.state)}},de=F=>{if(F.state.phase!=="queued")return;let j=h.get(F.message.peerId);!j||j.activeBulk!==null||R+F.message.size>a||(F.lastSeenAt=Date.now(),H(F,{phase:"accepted"}),O(F.message.peerId,F.transferId,Bf))},Ne=F=>{switch(F.state.phase){case"receiving":return F.state;case"accepted":{let j=F.message.size;try{let ie={phase:"receiving",data:new Uint8Array(j),seenChunks:new Uint8Array(Math.ceil(Math.ceil(j/F.chunkSize)/8)),offset:0};return H(F,ie),ie}catch{return he(F,"unable to allocate receive buffer"),te(),null}}case"pending":case"deciding":case"queued":case"buffered":case"closed":return null;default:return _t(F.state)}},ze=F=>{if(F.state.phase!=="receiving")return;let{data:j}=F.state;H(F,{phase:"buffered",data:j})},Be=F=>F.kind==="inline"?F.state.phase==="ready":Wu[F.state.phase].admitted,De=(F,j)=>{if(F.state.phase!=="pending")return Be(F);if(F.message.size>I(j))return he(F,zf),!1;let ie=F.scope?F.scope[2]:j.receiveGate;if(!ie)return j.receiver?Xe(F):!1;let P=Me(F);if(!P)return!1;let{peerId:S}=F.message,V=!1,ae=_E(()=>ie({byteLength:F.message.size,peerId:S,signal:P.signal,...F.message.metadata===void 0?{}:{metadata:F.message.metadata}}),ce=>(V||(V=!0,Y(S)),F.state.phase!=="deciding"?!1:ce?Xe(F):(he(F,"payload rejected by receiver"),!1)));return typeof ae=="boolean"?ae:(ae.then(()=>te()),!1)},Je=(F,j,ie,P)=>{let S;try{S=Gf(ie,F.message.format,P)}catch{K(F),U(F.message.peerId,Hf);return}K(F),Vf(j,S,F.message.peerId,F.message.metadata)},se=F=>{let j=c.get(F.message.type);if(j&&!(F.state.phase==="pending"&&!De(F,j))&&F.state.phase==="ready"){if(j.receiver)Je(F,j,F.state.data,!0);else if(!F.scope){let{data:ie}=F.state,{lastSeenAt:P,message:S}=F;K(F),q(S,ie,!0,!0,P)}}},ve=F=>{let j=c.get(F.message.type);if(j)switch(F.state.phase){case"pending":De(F,j)&&j.receiver&&de(F);return;case"queued":j.receiver&&de(F);return;case"buffered":j.receiver&&Je(F,j,F.state.data,!1);return;case"deciding":case"accepted":case"receiving":case"closed":return;default:_t(F.state)}},_e=(F,j)=>{let ie=h.get(F)?.inlineQueues.get(j);for(;ie?.[0];){let P=ie[0];if(se(P),E(P))break}},te=()=>{if(w){m=!0;return}w=!0;try{do{m=!1;for(let F of p)ve(F);for(let[F,j]of h){for(let ie of j.bulkTransfers.values())ie.state.phase==="buffered"&&ve(ie);for(let ie of j.inlineQueues.keys())_e(F,ie)}}while(m)}finally{w=!1,m=!1}},re=()=>{g||(g=setTimeout(Fe,1e4),Gt(g))},Fe=()=>{g=Bt(g);let F=Date.now(),j=!1;for(let[ie,P]of f){for(let[S,V]of P){for(;V.length>0&&F-V[0].receivedAt>1e4;)V.shift();V.length===0?P.delete(S):j=!0}P.size===0&&f.delete(ie)}j&&re()},q=(F,j,ie=!1,P=!1,S=Date.now())=>{let V=Date.now(),ae=f.get(F.peerId);ae||(ae=new Map,f.set(F.peerId,ae));let ce=ae.get(F.type);for(ce||(ce=[],ae.set(F.type,ce));ce.length>0&&V-ce[0].receivedAt>1e4;)ce.shift();ce.length>=gE&&ce.shift(),ce.push({admitted:ie,message:F,data:P?j:j.slice(),receivedAt:S}),re()},me=(F,j)=>({message:F,scope:j,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),le=F=>{!E(F)||F.timer||(F.timer=cy(()=>F.lastSeenAt,()=>{he(F,"action transfer timed out"),te()},j=>{E(F)?F.timer=j:clearTimeout(j)}))},Ee=(F,j=!1)=>{let{peerId:ie}=F.message,P=h.get(ie);if(T>=dE||(P?.pendingCount??0)>=fE)return B(F.message,"too many pending transfers",F.scope,F.kind==="bulk"?F.transferId:void 0),!1;if(P||(P={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},h.set(ie,P)),P.pendingCount++,T++,F.kind==="inline"){let S=P.inlineQueues.get(F.queueKey)??[];S.push(F),P.inlineQueues.set(F.queueKey,S)}else P.bulkTransfers.set(F.transferId,F),H(F,{phase:"pending"});if(j||le(F),F.scope){let S=F.scope[1],V=()=>{he(F,"receive cancelled"),te()};if(S.aborted)return V(),!1;let ae=new AbortController;S.addEventListener("abort",V,{once:!0,signal:ae.signal}),F.unbindScopeAbort=()=>ae.abort()}return!0},at=(F,j)=>{let ie=()=>!!(j.receiver||j.receiveGate);if(!ie())return;let P=Date.now();for(let S of Array.from(f.keys())){if(!ie())break;for(;ie();){let V=f.get(S),ae=V?.get(F);if(!ae||ae.length===0){V&&(V.delete(F),V.size===0&&f.delete(S));break}if(P-ae[0].receivedAt>1e4){ae.shift();continue}if(ae[0].admitted&&!j.receiver)break;let ce=ae.shift();if(ae.length===0&&(V.delete(F),V.size===0&&f.delete(S)),ce.message.size>I(j)){B(ce.message,zf);continue}if(ce.admitted||j.receiver&&!j.receiveGate&&!h.get(S)?.inlineQueues.has(F)){let we;try{we=Gf(ce.data,ce.message.format,!1)}catch{V&&(V.delete(F),V.size===0&&f.delete(S)),U(S,Hf);break}Vf(j,we,S,ce.message.metadata)}else{let we={...me(ce.message),kind:"inline",queueKey:F,state:{phase:"pending",data:ce.data}};Ee(we,!0)&&(_e(S,F),le(we))}}}},Ue=(F,j)=>{let ie=c.get(F.type);if(!ie)return j!==void 0&&O(F.peerId,j,Wa,"unregistered action"),null;let P=ie.receiveScope?.(F.peerId,F.metadata);return P===null||P?.[1].aborted?(j!==void 0&&O(F.peerId,j,Wa,"unexpected response"),null):F.size>I(ie)?(B(F,zf,P,j),null):[ie,P]},pt=F=>{for(let ie of u.get(F)?.values()??[])ie.fail(v());u.delete(F),d.delete(F),f.delete(F);let j=h.get(F);if(j){for(let ie of Array.from(j.bulkTransfers.values()))K(ie);for(let ie of Array.from(j.inlineQueues.values()))ie.slice().forEach(P=>{K(P)})}te()},ft=(F,j)=>new Promise((ie,P)=>{let S=()=>{try{r(j)}catch(ae){P(ae)}};if(j.aborted){S();return}let V=new AbortController;j.addEventListener("abort",S,{once:!0,signal:V.signal}),F.then(ie,P).finally(()=>{V.abort()})}),W=async(F,j,ie,P,S,V,ae,ce,we)=>{ie();let ke=ae??F.waitForDrain(P);if(ke!==!0){if(!await ke)throw r(P),Bn("disconnected","data channel stopped draining");ie()}ce?.();try{F.sendFrame(j,S,V)}catch{let fe=v();throw we?.(fe),fe}},wt=async(F,j,ie,P,S,V,ae,ce,we)=>{let{promise:ke,resolve:fe,reject:xe}=Promise.withResolvers();ke.catch(st);let Ce=u.get(F)??new Map;if(Ce.has(P))throw Oe("action transfer id in use");u.set(F,Ce);let G=(Re,qe=!1,ut)=>{if(xE(ue))return;let b=!0;if(ue.phase==="offering"){b=ue.sent,clearTimeout(ue.timer),ue={phase:"failed",error:Re,fromReceiver:qe,didSendOffer:ut??b},xe(Re);return}ue={phase:"failed",error:Re,fromReceiver:qe,didSendOffer:ut??b}},ue={phase:"offering",sent:!1,timer:cy(()=>ue.phase==="offering"?ue.lastSeen:0,()=>G(Bn("timeout","action offer timed out")),Re=>{ue.phase==="offering"?ue.timer=Re:clearTimeout(Re)}),lastSeen:Date.now()},oe=()=>ue,Pe=()=>{if(ue.phase==="failed")throw ue.error;try{if(r(we),!j.isOpen)throw v()}catch(Re){throw G(Re),Re}};Ce.set(P,{accept:()=>ue.phase==="offering"&&ue.sent?(clearTimeout(ue.timer),ue={phase:"streaming"},fe(),!0):!1,fail:(Re,qe=!1)=>{G(Re,qe)},touch:()=>{ue.phase==="offering"&&(ue.lastSeen=Date.now())}});let Te=we?new AbortController:null;Te&&we&&we.addEventListener("abort",()=>{try{r(we)}catch(Re){G(Re)}},{once:!0,signal:Te.signal});try{let Re=(j.maxBulkFrameBytes??16384)>=65536,qe=Re?ry:sy,ut=ie;Re&&(ut=ie.slice(),ut[1]=ut[1]|uE),await W(j,ut,Pe,we,P,!0,void 0,()=>{ue.phase==="offering"&&(ue.sent=!0)},b=>{G(b,!1,!1)}),await ke;for(let b=0;b<V;b+=qe){Pe();let X=Math.min(qe,V-b),$=ay(kf,P,wo+X);Xu($).setFloat64(Os,b),$.set(S instanceof Uint8Array?S.subarray(b,b+X):new Uint8Array(await S.slice(b,b+X).arrayBuffer()),wo),await W(j,$,Pe,we,P),Ce.forEach(J=>J.touch()),ce?.((b+X)/V,F,ae)}Pe(),oe().phase==="streaming"&&(ue={phase:"done"})}catch(Re){G(Re);let qe=oe();throw qe.phase==="failed"&&qe.didSendOffer&&!qe.fromReceiver&&j.isOpen&&j.bufferedAmount<=oy&&D(F,j,P,Vu),qe.phase==="failed"?qe.error:Re}finally{let Re=oe();Re.phase==="offering"&&clearTimeout(Re.timer),Te?.abort(),Ce.delete(P),!Ce.size&&u.get(F)===Ce&&u.delete(F)}},ge=(F,j,ie,P)=>{if(j.length<Os||(ie===Bf||ie===Vu)&&j.length!==Os||ie===Wa&&j.length>206){U(F,ps("control"));return}let S=P.getUint32(2);if(ie===Bf){let oe=u.get(F);oe?.get(S)?.accept()&&oe.forEach(Pe=>Pe.touch());return}if(ie===Wa){u.get(F)?.get(S)?.fail(Bn("rejected",Vi(j.subarray(Os))),!0);return}if(ie===Vu){let oe=h.get(F)?.bulkTransfers.get(S);oe&&(K(oe),oe.scope?.[3]("response cancelled by sender")),te();return}let V=j.length>=wo?P.getFloat64(Os):NaN,ae=j.subarray(wo),ce=h.get(F)?.bulkTransfers.get(S);if(!ce)return;let we=ce.message.size,ke=ce.chunkSize;if(!Wu[ce.state.phase].active||!Number.isSafeInteger(V)||V<0||V>=we||V%ke!==0||!ae.length||ae.length!==Math.min(ke,we-V)){U(F,ps("chunk"));return}let fe=Ne(ce);if(!fe)return;let xe=V/ke,Ce=xe>>>3,G=1<<(xe&7);if((fe.seenChunks[Ce]&G)!==0){U(F,ps("chunk"));return}fe.seenChunks[Ce]|=G,fe.data.set(ae,V),fe.offset+=ae.length;let ue=Date.now();ce.lastSeenAt=ue;for(let oe of p)oe.state.phase==="queued"&&c.get(oe.message.type)?.receiver&&(oe.lastSeenAt=ue);if(fe.offset===we){let oe=c.get(ce.message.type);oe?.receiver?Je(ce,oe,fe.data,!1):ze(ce),te()}else{let oe=c.get(ce.message.type);oe&&hy(oe,fe.offset/we,F,ce.message.metadata)}};return{makeWireAction:(F,j={})=>{let ie=!!j.sendToPending,P=!!j.receiveWhilePending,{maxPayloadBytes:S,receiveScope:V}=j,ae=l.get(F);if(ae){if(ae.sendToPending!==ie||ae.receiveWhilePending!==P||ae.maxPayloadBytes!==S||ae.receiveScope!==V)throw xu(F);return ae.action}let ce=Jt(F);if(!F||F.includes("\0")||ce.length>32)throw Oe("action type must be 1\u201332 non-null UTF-8 bytes");let we={...S===void 0?{}:{maxPayloadBytes:S},...V?{receiveScope:V}:{},receiver:null,receiveGate:null,onReject:null,onProgress:st};c.set(F,we);let ke={onMessage:fe=>{we.receiver=fe,at(F,we),te()},onReceive:fe=>{we.receiveGate=fe,fe&&at(F,we),te()},onReject:fe=>{we.onReject=fe},onProgress:fe=>{we.onProgress=fe},send:async(fe,xe,Ce,G,ue)=>{if(r(ue),fe===void 0)throw Oe("action data cannot be undefined");let[oe,Pe]=m0(fe),Te=Pe instanceof Uint8Array?Pe.byteLength:Pe.size,Re=Ce===void 0?"":Ft(Ce),qe=Ce===void 0?0:Pa(Re);if(qe>16384-Of)throw Oe("action metadata is too large");let ut=Ff+qe+Te<=16384,b=ut?0:x++>>>0,X=ut?Ff:Of,$=new Uint8Array(X+qe+(ut?Te:0));$[0]=3,$[1]=(ut?Gu:Va)|oe<<4,$.set(ce,2);let J=Xu($);J.setUint16(34,qe),ut||(J.setUint32(36,b),J.setFloat64(40,Te)),qe>0&&of(Re,$.subarray(X,X+qe)),ut&&$.set(Pe instanceof Uint8Array?Pe:new Uint8Array(await Pe.arrayBuffer()),X+qe);let ye=xe!=null;if(!ye&&ut&&!ie&&s){let $e=s($,ct=>G?.(1,ct,Ce),ue);if(typeof $e=="boolean"?$e:await $e)return}let Le=ye?[xe].flat():e(ie),Ge=[...new Set(Le)];if(ye&&Ge.length===0)throw Bn("disconnected","target peer list must not be empty");let Ke=[];for(let $e of Ge){let ct=i($e,ie);if(!ct||!ct.isOpen){if(ye)throw Bn("disconnected",Da($e));continue}Ke.push([$e,ct])}let Ye=[],Ze=$e=>{$e.catch(st),Ye.push($e)};for(let[$e,ct]of Ke)if(ut){r(ue);let He=d.get($e),Pt=He?void 0:ct.waitForDrain(ue);if(Pt===!0){try{ct.sendFrame($)}catch{throw v()}G?.(1,$e,Ce);continue}let vt=(async()=>{await He,await W(ct,$,()=>{if(r(ue),!ct.isOpen)throw v()},ue,void 0,void 0,Pt),G?.(1,$e,Ce)})(),yt=vt.catch(st).finally(()=>{d.get($e)===yt&&d.delete($e)});d.set($e,yt),Ze(He&&ue?ft(vt,ue):vt)}else Ze(wt($e,ct,$,b,Pe,Te,Ce,G,ue));Ye.length>0&&await en(Ye)}};return l.set(F,{sendToPending:ie,receiveWhilePending:P,maxPayloadBytes:S,receiveScope:V,action:ke}),ke},handleData:(F,j)=>{if(j.byteLength<2||j.byteLength>65536){U(F,A);return}let ie=new Uint8Array(j);if(ie[0]!==3){U(F,"incompatible action protocol version");return}let P=ie[1]&15,S=ie[1]>>>4&3,V=ie[1]>>>6,ae=Xu(ie);if(P>Vu||S>uy||V>(P===Va?1:0)||P>Va&&S!==yE||P!==kf&&ie.length>16384){U(F,A);return}if(P>=kf){ge(F,ie,P,ae);return}let ce=P===Gu?Ff:Of;if(ie.length<ce){U(F,ps("header"));return}let we=bE(ie),ke=l.get(we);if(!ke&&o&&(o(we),ke=l.get(we)),!t(F,!!ke?.receiveWhilePending))return;let fe=ae.getUint16(34),xe=ce+fe,Ce=P===Gu?ie.length-xe:ae.getFloat64(40),G=P===Va?ae.getUint32(36):0;if(!we||xe>ie.length||!Number.isSafeInteger(Ce)||Ce<0||P===Va&&(Ce===0||xe!==ie.length)){U(F,ps("proposal"));return}let ue;try{fe&&(ue=Vn(Vi(ie.subarray(ce,xe))))}catch{U(F,ps("metadata"));return}let oe={peerId:F,type:we,format:S,size:Ce,metadata:ue};if(P===Gu){let Re=ie.subarray(xe),qe=Ue(oe);if(!qe)return;let[ut,b]=qe,X=b?`${we}\0${b[0]}`:we,$=!!(b?b[2]:ut.receiveGate);if(ut.receiver&&!$&&!h.get(F)?.inlineQueues.has(X)){let ye;try{ye=Gf(Re,S,!0)}catch{U(F,Hf);return}Vf(ut,ye,F,ue);return}if(!ut.receiver&&!$&&!h.get(F)?.inlineQueues.has(X)){q(oe,Re);return}let J={...me(oe,b),kind:"inline",queueKey:X,state:{phase:"pending",data:Re.slice()}};Ee(J,!0)&&(_e(F,X),le(J));return}if(h.get(F)?.bulkTransfers.has(G)){U(F,"duplicate action offer");return}let Pe=Ue(oe,G);if(!Pe)return;let Te={...me(oe,Pe[1]),kind:"bulk",transferId:G,chunkSize:V===1?ry:sy,state:{phase:"closed"}};Ee(Te)&&te()},clearPeer:pt}};var SE=1e4,ME=(i,e,t=SE)=>e?.aborted?!1:i.readyState!=="open"||i.bufferedAmount<=(i.bufferedAmountLowThreshold??0)?i.readyState==="open":new Promise(n=>{let s=!1,r=null,o=new AbortController,a=()=>u(!0),l=()=>u(!1),c=d=>{i[d]("bufferedamountlow",a),i[d]("close",l),i[d]("error",l)},u=d=>{s||(s=!0,c("removeEventListener"),o.abort(),r=Bt(r),n(d))};if(r=setTimeout(()=>u(!1),t),Gt(r),c("addEventListener"),e?.addEventListener("abort",l,{once:!0,signal:o.signal}),i.readyState!=="open"||e?.aborted){u(!1);return}i.bufferedAmount<=(i.bufferedAmountLowThreshold??0)&&u(!0)}),fy=(i,e=40,t=150,n)=>{if(i.isDead)return n?.(),st;i.setHandlers({connect:st,data:st,stream:st,close:st,error:st});let s=i.channel;if(!s||s.readyState!=="open")return i.destroy(),n?.(),st;let r=typeof s.addEventListener=="function",o,a=()=>{switch(o.phase){case"done":return;case"grace-hold":Bt(o.graceTimer),Bt(o.capTimer);break;case"draining":Bt(o.capTimer);break;default:_t(o)}o={phase:"done"},r&&(s.removeEventListener("bufferedamountlow",c),s.removeEventListener("close",a),s.removeEventListener("error",a)),i.destroy(),n?.()},l=()=>s.readyState!=="open"||typeof s.bufferedAmount!="number"||s.bufferedAmount<=0,c=()=>{o.phase==="draining"&&l()&&a()},u=setTimeout(a,Math.max(e,t));if(Gt(u),e>0){let d=setTimeout(()=>{o.phase==="grace-hold"&&(o={phase:"draining",capTimer:o.capTimer},c())},e);Gt(d),o={phase:"grace-hold",graceTimer:d,capTimer:u}}else o={phase:"draining",capTimer:u};if(r){try{s.bufferedAmountLowThreshold=0}catch{}s.addEventListener("bufferedamountlow",c),s.addEventListener("close",a),s.addEventListener("error",a)}return e<=0&&c(),a},py=(i,e)=>({get isOpen(){let t=i.channel?.readyState;return(!e||e())&&!i.isDead&&t!=="closing"&&t!=="closed"},get bufferedAmount(){return typeof i.channel?.bufferedAmount=="number"?i.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=i.connection?.sctp?.maxMessageSize;return typeof t=="number"&&Number.isFinite(t)&&t>=65536?65536:16384},sendFrame:t=>{i.sendData(t)},waitForDrain:t=>t?.aborted||e&&!e()||i.isDead?!1:i.channel?ME(i.channel,t):!0,close:()=>i.destroy()});var my=["offer","answer","candidate"],wE=131072,EE=64,TE=65536,AE=4096,RE=256;var CE=6e4,PE=/^[0-9A-Za-z]{20}$/,IE=/^[\w.~:!-]{1,64}$/,by=(i,e,t)=>`${i}|${e}|${t}`,LE=(i,e)=>typeof i=="string"&&i.length>0&&i.length<=e&&IE.test(i),Ku=i=>typeof i=="string"&&PE.test(i),DE=i=>LE(i,EE),NE=i=>{if(typeof i=="string"){if(i.length>wE)return null;try{let e=Vn(i);return Sn(e)?e:null}catch{return null}}return Sn(i)?i:null},qa=(i,e)=>typeof i[e]=="string"&&i[e]?i[e]:void 0,gy=i=>!!(i&&typeof i=="object"&&typeof i.signal=="function"&&typeof i.destroy=="function"&&typeof i.setHandlers=="function"),UE=i=>{let e=NE(i);if(!e)return null;let t=typeof i=="string",n=my.some(s=>s in e);return"peerId"in e&&!Ku(e.peerId)||(n||e.offerId!==void 0)&&!DE(e.offerId)||my.some(s=>{if(!(s in e))return!1;let r=e[s];return typeof r!="string"||r===""||r.length>(s==="candidate"?AE:TE)})||"peer"in e&&(t||e.peer!==void 0&&!gy(e.peer))?null:[qa(e,"peerId")??"",qa(e,"offer"),qa(e,"answer"),qa(e,"candidate"),qa(e,"offerId"),gy(e.peer)?e.peer:void 0]},kE=i=>Ua([...i.turnConfig??[],...i.rtcConfig?.iceServers??[]],/^turns?:/i),yy=i=>i==="closed"||i==="failed",$f=i=>{let{connection:e,channel:t}=i;return i.isDead||yy(e.connectionState)||yy(e.iceConnectionState)||t?.readyState==="closing"||t?.readyState==="closed"?"stale":!t||t.readyState!=="open"?"transient":"live"},BE=23333,FE=57333,vy=12,OE=7533,zE=23333,xy=i=>!i||i.phase==="exhausted",HE=i=>i?.phase==="retrying"||i?.phase==="exhausted",Xf=i=>{for(let e=0;e<i.length;e++){let t=i[e];t?.phase==="retrying"&&Bt(t.retryTimer),i[e]=void 0}i.length=0},GE=i=>{for(let e=0;e<i.length;e++){let t=i[e];if(t)switch(t.phase){case"reserved":i[e]=void 0;break;case"retrying":Bt(t.retryTimer),i[e]={phase:"exhausted",sendCandidate:t.sendCandidate};break;case"exhausted":break;default:_t(t)}}},VE=(i,e)=>{let t=i.relaySlots[e];t&&(t.phase==="retrying"&&Bt(t.retryTimer),i.relaySlots[e]=void 0)},qu=(i,e)=>{i?.relaySlots[e]?.phase==="reserved"&&(i.relaySlots[e]=void 0)},Xi=(i,e,t)=>(i.outbound.phase==="advertising"||i.outbound.phase==="answered")&&(!e||i.outbound.peer===e)&&(t===void 0||i.outbound.offerId===t),qf=i=>{switch(i.outbound.phase){case"idle":return i.relaySlots.some(Boolean);case"allocating":case"advertising":case"answered":return!0;default:return _t(i.outbound)}},WE=(i,e)=>{let t=0;for(let[n,s]of i)n===e||s.connection.phase==="connected"||((s.outbound.phase==="allocating"||Xi(s)&&!s.outbound.peer.isDead)&&t++,s.inbound.phase==="answering"&&!s.inbound.peer.isDead&&t++);return t},_y=i=>i.connection.phase==="disconnected"&&i.inbound.phase==="idle"&&!qf(i),gi=i=>{for(let[e,t]of i)_y(t)&&i.delete(e)},Yu=new WeakMap,gs=i=>{i&&!i.isDead&&i.destroy()},Ya=i=>{Yu.delete(i),i.inbound.phase==="answering"&&Bt(i.inbound.expiryTimer),i.inbound={phase:"idle"}},$u=(i,e)=>{i.inbound.phase==="answering"&&i.inbound.peer===e&&(Ya(i),i.connectedPeer!==e&&gs(e))},Sy=(i,e)=>{i.inbound.phase==="answering"&&i.inbound.peer!==e&&gs(i.inbound.peer),Ya(i),i.connection={phase:"connected",peer:e,unhealthySince:null}},Yf=(i,e)=>{i?.connection.phase==="connected"&&i.connection.peer===e&&(i.connection={phase:"disconnected"})},$a=i=>{if(i.connection.phase!=="connected")return;let{peer:e}=i.connection;i.connection={phase:"disconnected"},gs(e)},qi=i=>{switch(Yu.delete(i),Xf(i.relaySlots),i.outbound.phase){case"idle":case"allocating":break;case"advertising":case"answered":Bt(i.outbound.expiryTimer),i.outbound.peer!==i.connectedPeer&&gs(i.outbound.peer);break;default:_t(i.outbound)}i.outbound={phase:"idle"},i.didReportFailure=!1},XE=()=>({outbound:{phase:"idle"},inbound:{phase:"idle"},connection:{phase:"disconnected"},relaySlots:[],didReportFailure:!1,get offerPeer(){return Xi(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase==="answering"?this.inbound.peer:null},get connectedPeer(){return this.connection.phase==="connected"?this.connection.peer:null}}),Eo=(i,e)=>{let t=i.get(e);if(t)return t;if(i.size>=RE){let s,r;for(let[a,l]of i){if(_y(l)){s=a;break}r===void 0&&l.connection.phase==="disconnected"&&(r=a)}let o=s??r;if(o!==void 0){let a=i.get(o);a&&(gs(a.answeringPeer),qi(a),Ya(a)),i.delete(o)}}let n=XE();return i.set(e,n),n},My=i=>{let{appId:e,getRoomId:t,config:n,peerStates:s,getRootTopicPlaintext:r,rootTopicP:o,selfTopicP:a,toPlain:l,toCipher:c,isLeaving:u,onError:d,checkoutOffers:h,claimLeasedOffer:f,reclaimLeasedOffer:p,encryptOffer:_,initPeer:y,connectPeer:g,disconnectPeer:x,announceIntervals:T,announceIntervalMs:M,getSelfIdNow:R,selfIdP:w,onPeerDiscovered:m,shouldConnectPeer:v}=i,A=[],E=hn(512),I=hn(512),N=new Map,U=()=>w,D=se=>Fa(Na(r(),se)),O=se=>WE(s,se)>=64,B=(se,ve)=>{if(u()||se.connection.phase==="connected"||se.didReportFailure)return;se.didReportFailure=!0;let _e=kE(n);d?.({code:"peer-connect-failed",peerId:ve,turnConfigured:_e,message:`could not connect to peer ${ve} after exchanging SDP; ${_e?"verify TURN server URLs and credentials":"configure TURN via turnConfig or rtcConfig.iceServers"}`,appId:e,roomId:t()})},z=(se,ve,_e)=>{let te=`${se}:${ve}`,re=Date.now(),Fe=E.get(te);Fe!==void 0&&re-Fe<CE||(E.set(te,re),d?.({code:"decrypt-failed",peerId:se,stage:ve,message:`failed to decrypt ${ve} (incorrect password or corrupted signal)`,appId:e,roomId:t(),cause:_e}))},Y=(se,ve)=>{let _e=setTimeout(()=>{let te=s.get(se);!te||te.connection.phase==="connected"||te.inbound.phase!=="answering"||te.inbound.peer!==ve||(te.inbound.didSendAnswer&&B(te,se),$u(te,ve),gi(s))},zE);return Gt(_e),_e},H=(se,ve,_e=FE)=>{let te=setTimeout(()=>{let re=s.get(se);!re||re.connection.phase==="connected"||!Xi(re,void 0,ve)||(re.outbound.phase==="answered"&&B(re,se),qi(re),gi(s))},_e);return Gt(te),te},K=(se,ve,_e,te)=>{let re=()=>{se.offerPeer===_e&&se.connection.phase!=="connected"&&(se.outbound.phase==="answered"&&B(se,ve),qi(se)),x(_e,ve),gi(s)};_e.setHandlers({connect:()=>{I.delete(ve),g(_e,ve)},...te?{signal:te}:{},close:re,error:re})},he=(se,ve)=>{switch(se.outbound.phase){case"advertising":return Promise.resolve([se.outbound.peer,se.outbound.offerSdp,se.outbound.offerId]);case"allocating":return se.outbound.promise;case"answered":return Promise.resolve(null);case"idle":break;default:return _t(se.outbound)}if(O(ve))return Promise.resolve(null);let _e=()=>u()||se.outbound.phase!=="allocating"||se.outbound.promise!==re,re=(async()=>{let Fe=R()??await U(),q;try{q=(await h(1,!1,(pt,ft)=>_(pt,Fe,ft),vy))[0]}catch(pt){if(_e())return null;throw pt}if(!q){if(_e())return null;throw Oe("failed to allocate offer peer")}let{peer:me,offer:le}=q,Ee=q.offerId||Bs(vy);if(_e())return me.destroy(),null;let at=[],Ue=H(ve,Ee);return se.didReportFailure=!1,se.outbound={phase:"advertising",peer:me,offerId:Ee,offerSdp:le,expiryTimer:Ue,bufferedCandidates:at},K(se,ve,me,pt=>{if(se.connection.phase!=="connected"&&Xi(se,me,Ee)){se.outbound.bufferedCandidates.push(pt);for(let ft of se.relaySlots)HE(ft)&&ft.sendCandidate(pt)}}),[me,le,Ee]})().finally(()=>{se.outbound.phase==="allocating"&&se.outbound.promise===re&&(se.outbound={phase:"idle"})});return se.outbound={phase:"allocating",promise:re},re},Me=(se,ve,_e,te)=>{let re=[];Xi(se)?(Bt(se.outbound.expiryTimer),se.outbound.peer===_e&&se.outbound.offerId===te?(re=se.outbound.bufferedCandidates,GE(se.relaySlots)):(Xf(se.relaySlots),se.connectedPeer!==se.outbound.peer&&gs(se.outbound.peer))):Xf(se.relaySlots),se.outbound={phase:"answered",peer:_e,offerId:te,expiryTimer:H(ve,te,BE),bufferedCandidates:re}},Xe=async(se,ve,_e,te=0)=>{let re=s.get(ve);if(!re||re.connection.phase==="connected"||re.inbound.phase!=="idle"||re.outbound.phase==="answered"){qu(re,se);return}if(re.relaySlots[se]?.phase!=="reserved")return;let Fe,q,me;try{[Fe,q,me]=await en([D(ve),he(re,ve),U()])}catch(W){throw qu(re,se),gi(s),W}if(!q){qu(re,se);return}if(u()){qi(re);return}if((W=>W.connection.phase==="connected")(re)||re.inbound.phase!=="idle"||re.outbound.phase!=="advertising"||re.relaySlots[se]?.phase!=="reserved"){qu(re,se);return}let[Ee,at,Ue]=q,pt=W=>{u()||re.connection.phase==="connected"||!Xi(re,Ee,Ue)||W.type!=="candidate"||c(W,me,Ue).then(wt=>{!u()&&re.connection.phase!=="connected"&&Xi(re,Ee,Ue)&&_e(Fe,Ft({peerId:me,offerId:Ue,candidate:wt.sdp}))}).catch(st)},ft=setTimeout(()=>{if(te>=2||u()||re.connection.phase==="connected"||re.inbound.phase!=="idle"||re.outbound.phase!=="advertising"||re.outbound.peer!==Ee||re.outbound.offerId!==Ue){let W=s.get(ve);W&&W.connection.phase!=="connected"&&(te>=2&&Xi(W,Ee,Ue)?W.relaySlots[se]={phase:"exhausted",sendCandidate:pt}:VE(W,se),gi(s));return}re.relaySlots[se]={phase:"reserved"},Xe(se,ve,_e,te+1).catch(W=>{u()||mi("signal",W)})},te===0&&T[se]===void 0?2e3:(T[se]??M)*.9);Gt(ft),_e(Fe,Ft({peerId:me,offerId:Ue,offer:at})),re.relaySlots[se]={phase:"retrying",retryTimer:ft,sendCandidate:pt},re.outbound.bufferedCandidates.forEach(pt)},de=async(se,ve,_e,te,re,Fe)=>{if(se.inbound.phase!=="answering"||se.inbound.peer.isDead||se.inbound.replay.offer!==te||se.inbound.replay.offerId!==re)return;let{replay:q}=se.inbound,me=q.lastSentAt[ve];if(me!==void 0&&Date.now()-me<1e3)return;q.lastSentAt[ve]=Date.now();let le=await D(_e);if(!u()&&se.connection.phase!=="connected"&&se.inbound.phase==="answering"&&se.inbound.replay===q){let Ee=at=>{Fe(le,at)};q.relays[ve]=Ee,q.messages.forEach(Ee)}},Ne=(se,ve,_e)=>{let te=`${se}|${_e}|${ve}`,re=N.get(te);if(re)return re;let Fe=l({type:"offer",sdp:ve},se,_e).catch(q=>(z(se,"offer",q),null)).finally(()=>{N.delete(te)});return N.set(te,Fe),Fe},ze=async(se,ve,_e,te,re)=>{if(!te)return;let Fe=R()??await U();if(v&&!v(ve,"inbound"))return;let q=s.get(ve);if(q&&(q.inbound.phase==="answering"||q.outbound.phase==="answered"))return de(q,se,ve,_e,te,re);if(q&&qf(q)&&Fe<ve||O(ve))return;let me=await Ne(ve,_e,te);if(!me||u())return;let le=Eo(s,ve);if(le.connection.phase==="connected")return;if(le.inbound.phase==="answering"||le.outbound.phase==="answered")return de(le,se,ve,_e,te,re);if(qf(le)){if(Fe<ve)return;qi(le)}if(O(ve)){gi(s);return}let Ee=y(!1,n),at={offer:_e,offerId:te,messages:[],lastSentAt:[],relays:[]};at.lastSentAt[se]=Date.now();let Ue=Y(ve,Ee),pt=[];le.didReportFailure=!1,le.inbound={phase:"answering",peer:Ee,offerId:te,expiryTimer:Ue,didSendAnswer:!1,replay:at};let ft=Se=>!u()&&Se.inbound.phase==="answering"&&Se.inbound.peer===Ee&&!Ee.isDead,W=()=>{le.inbound.phase==="answering"&&le.inbound.peer===Ee&&le.connection.phase!=="connected"&&le.inbound.didSendAnswer&&B(le,ve),$u(le,Ee),x(Ee,ve),gi(s)};if(Ee.setHandlers({connect:()=>{I.delete(ve),g(Ee,ve)},close:W,error:W}),Ee.isDead){$u(le,Ee),gi(s);return}let wt=await D(ve);if(!ft(le)||le.inbound.replay!==at)return;at.relays[se]=Se=>{re(wt,Se)};let ge=Promise.resolve(),Ie=Se=>{ge=ge.then(async()=>{let F=await c(Se,Fe,te);if(!ft(le))return;let j=Se.type==="answer",ie=Ft({peerId:Fe,offerId:te,...j?{answer:F.sdp}:{candidate:F.sdp}}),P=Date.now();if(at.messages.push(ie),at.relays.forEach((S,V)=>{S&&(at.lastSentAt[V]=P,S(ie))}),j&&pt){le.inbound.didSendAnswer=!0;let S=pt;pt=null,S.forEach(Ie)}}).catch(st)};Ee.setHandlers({signal:Se=>{!ft(le)||Se.type!=="answer"&&Se.type!=="candidate"||(Se.type==="candidate"&&pt?pt.push(Se):Ie(Se))}}),await Ee.signal(me)},Be=async(se,ve,_e,te)=>{if(!_e)return;let re=s.get(se);if(!te&&!re?.offerPeer&&!re?.answeringPeer)return;let Fe;try{Fe=await l({type:wu,sdp:ve},se,_e)}catch{return}let q=s.get(se),me=te&&!te.isDead?te:q&&Xi(q,void 0,_e)?q.outbound.peer:q?.inbound.phase==="answering"&&q.inbound.offerId===_e?q.inbound.peer:null;me&&!me.isDead&&me.signal(Fe)},De=async(se,ve,_e,te)=>{if(!_e)return;if(v&&!v(se,te?"outbound":"inbound")){if(te)p(te),gs(te);else{let le=s.get(se);le&&Xi(le,void 0,_e)&&qi(le)}return}let re=R()??await U(),Fe;try{Fe=await l({type:"answer",sdp:ve},se,_e)}catch(le){te&&(p(te),gs(te)),z(se,"answer",le);return}if(te){if(!f(te)||te.isDead){gs(te);return}let le=Eo(s,se);if(le.connection.phase==="connected"||le.outbound.phase==="answered"||le.inbound.phase==="answering"&&!le.inbound.peer.isDead&&re>se){te.destroy();return}le.inbound.phase==="answering"&&$u(le,le.inbound.peer),qi(le),Me(le,se,te,_e),K(le,se,te),te.signal(Fe);return}let q=s.get(se);if(!q||q.outbound.phase!=="advertising"||q.outbound.offerId!==_e||q.outbound.peer.isDead)return;let me=q.outbound.peer;Me(q,se,me,_e),me.signal(Fe)},Je=(se,ve,_e,te)=>D(se).then(re=>{!u()&&_e.connection.phase!=="connected"&&_e.inbound.phase==="idle"&&_e.outbound.phase!=="answered"&&te(re,Ft({peerId:ve}))});return{handleMessage:se=>async(ve,_e,te)=>{try{if(u())return;A[se]=te;let re=UE(_e);if(!re)return;let[Fe,q,me,le,Ee,at]=re,Ue=R();if(!Fe||Ue&&Fe===Ue)return;let[pt,ft,W]=await en([o,a,U()]);if(Fe===W||u()||ve!==pt&&ve!==ft)return;m?.(Fe,se,te);let wt=s.get(Fe);if(wt?.connection.phase==="connected"){let ge=$f(wt.connection.peer);if(ge==="live"){wt.connection.unhealthySince=null;return}if(ge==="stale")$a(wt);else{let Ie=Date.now();if(Ie-(wt.connection.unhealthySince??=Ie)<OE)return;$a(wt)}}if(!q&&!me&&!le){if(v&&!v(Fe,"outbound")||!s.has(Fe)&&O(Fe))return;let ge=Eo(s,Fe);if(ge.inbound.phase!=="idle"||ge.connection.phase==="connected"||ge.outbound.phase==="answered")return;if(W>=Fe&&!ge.offerPeer){let Ie=Yu.get(ge);Ie||(Ie=[],Yu.set(ge,Ie));let Se=Ie[se];if(Se!==void 0&&Date.now()-Se<1e3)return;Ie[se]=Date.now(),await Je(Fe,W,ge,te);return}xy(ge.relaySlots[se])&&(ge.relaySlots[se]={phase:"reserved"},await Xe(se,Fe,te));return}if(q){await ze(se,Fe,q,Ee,te);return}if(le){await Be(Fe,le,Ee,at);return}me&&await De(Fe,me,Ee,at)}catch(re){u()||mi("signal",re)}},dialPeer:se=>{Ku(se)&&U().then(ve=>{if(u()||!se||se===ve||v&&!v(se,"outbound")||!s.has(se)&&O(se))return;let _e=Eo(s,se);if(_e.connection.phase==="connected"||_e.inbound.phase!=="idle"||_e.outbound.phase!=="idle"||!A.some(Boolean))return;let te=Date.now(),re=I.get(se);if(re&&te<re[1])return;let Fe=(re?.[0]??0)+1;I.set(se,[Fe,te+Math.min(6e4,2e3*2**(Fe-1))]),A.forEach((q,me)=>{q&&(ve<se?_e.outbound.phase!=="answered"&&xy(_e.relaySlots[me])&&(_e.relaySlots[me]={phase:"reserved"},Xe(me,se,q).catch(le=>{u()||mi("signal",le)})):Je(se,ve,_e,q).catch(st))})}).catch(ve=>{u()||mi("signal",ve)})}}};var qE=18e4,$E=20,wy=Oe("room left while preparing offer"),Ey=i=>{let e=new WeakMap,t=new Set,n=!1,s=l=>{let c=e.get(l);c?.phase==="leased"&&Bt(c.timer),t.delete(l),e.set(l,{phase:"closed"}),l.destroy()},r=l=>{if(n||l.isDead)return!1;let c=e.get(l);if(!c)return!0;switch(c.phase){case"leased":return Bt(c.timer),t.delete(l),e.set(l,{phase:"claimed"}),!0;case"claimed":return!0;case"closed":return!1;default:return _t(c)}},o=l=>{e.get(l)?.phase==="leased"&&s(l)},a=(l,c,u,d=$E)=>{let h=async(f=!1)=>{if(n)throw wy;let p=i(),_=Bs(d);try{let y=await u(p,_);if(n)throw wy;if(c){let g=setTimeout(()=>{e.get(p)?.phase==="leased"&&s(p)},qE);return Gt(g),e.set(p,{phase:"leased",timer:g}),t.add(p),{peer:p,offer:y,offerId:_,claim:()=>{r(p)},reclaim:()=>o(p)}}return{peer:p,offer:y,offerId:_}}catch(y){if(p.destroy(),!f&&!n)return h(!0);throw y}};return en(_u(l,()=>h()))};return{checkout:a,getOffers:(l,c)=>a(l,!0,c),claimLeased:r,reclaimLeased:o,destroy:()=>{if(!n){n=!0;for(let l of Array.from(t))s(l)}}}};var YE=15e3,KE=150,ZE=5e3,Ty="icecandidate",Ay="icegatheringstatechange",JE="iceconnectionstatechange",Zu="offer",jE="answer",QE=/out of range/i,eT=128,tT=8192,Kf=(i,e)=>{let{trickleIce:t,rtcConfig:n,rtcPolyfill:s,turnConfig:r}=e,o=[...n?.iceServers??nT,...r??[]],a=new(s??RTCPeerConnection)({...n,iceServers:o}),l,c,u,d=new Set,h=t!==!1,f=[],p=null,_=new WeakMap,y=(q,me)=>{let le=_.get(q);le||(le=new Set,_.set(q,le)),le.add(me)},g={phase:"open"},x={phase:"idle"},T=0,M={phase:"unbound-idle"},R,w=[],m,v=[],A=null,E,I=null,N=i?new Promise(q=>{I=q}):void 0,U=q=>{if(I){let me=I;I=null,E=q,me(q)}},D=()=>{g.phase==="disconnected-grace"&&(Bt(g.timer),g={phase:"open"})},O=()=>{g.phase!=="closed"&&(g.phase==="disconnected-grace"&&Bt(g.timer),g={phase:"closed"},T+=1,x={phase:"idle"},U(),M.phase==="unbound-buffering"&&(Bt(M.deadlineTimer),M.queue.length=0),M={phase:"closed"},R=void 0,w.length=0,m=void 0,v.length=0,f.length=0,d.forEach(q=>q()),c?.())},B=()=>(g.phase!=="closed"&&a.connectionState==="closed"&&O(),g.phase==="closed"),z=q=>{if(!B()){if(q.type===Zu){let me=I!==null;if(U(q),me&&!R&&!a.remoteDescription)return}R?R(q):w.push(q)}},Y=q=>{if(!B()){if(R){let me=R;R=le=>{me(le),q(le)};return}R=q;for(let me of w.splice(0)){if(B()||!R)break;R(me)}}},H=q=>({type:q.localDescription?.type??Zu,sdp:q.localDescription?.sdp??""}),K=()=>a.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,he=q=>{if(!a.remoteDescription)return!1;let me=(a.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof q.sdpMLineIndex=="number"&&me>0&&q.sdpMLineIndex>=me)return!1;let le=K();return!(le&&q.usernameFragment&&q.usernameFragment!==le)},Me=async q=>{try{return await a.addIceCandidate(q),!0}catch(me){if(me instanceof Error&&QE.test(me.message)&&typeof q.sdpMLineIndex=="number")return!1;throw me}},Xe=q=>{B()||(f.length>=eT&&f.shift(),f.push(q))},de=async()=>{if(B()||!a.remoteDescription||p&&(await p,B()||!a.remoteDescription)||!f.length)return;let q=(async()=>{let me=[];try{for(;!B()&&a.remoteDescription&&f.length>0;){let le=K();for(let Ee of f.splice(0)){if(B())return;le&&Ee.usernameFragment&&Ee.usernameFragment!==le||(!he(Ee)||!await Me(Ee))&&me.push(Ee)}}}finally{if(!B()&&me.length>0){let le=f.splice(0);for(let Ee of[...me,...le])Xe(Ee)}p=null}})();p=q,await q},Ne=async q=>{if(p||!he(q)){Xe(q);return}await Me(q)||Xe(q)},ze=q=>{q.binaryType="arraybuffer",q.bufferedAmountLowThreshold=65535;let me=()=>{ni("excessive pre-handler data; disconnecting peer"),q.close(),a.close(),O()};q.onmessage=le=>{if(A!==q||M.phase==="closed")return;let Ee=le.data,at=M.phase==="bound"?65536:17408;if(!(Ee instanceof ArrayBuffer)&&!ArrayBuffer.isView(Ee)||Ee.byteLength>at){me();return}switch(M.phase){case"bound":M.handler(Ee);break;case"unbound-idle":{let Ue=setTimeout(me,1e4);Gt(Ue),M={phase:"unbound-buffering",queue:[Ee],deadlineTimer:Ue};break}case"unbound-buffering":if(M.queue.length>=64){me();return}M.queue.push(Ee);break;default:_t(M)}},q.onopen=()=>{A===q&&!B()&&l?.()},q.onclose=()=>{A===q&&O()},q.onerror=({error:le})=>{A!==q||B()||le?.errorDetail==="sctp-failure"&&(le.sctpCauseCode===12||/^User-Initiated Abort\b/.test(le.message))||u?.($n(le,"data channel error"))}},Be=Ua(o,/^turns?:/i),De=!Be&&Ua(o,/^stuns?:/i),Je=Be?/\btyp relay\b/:De?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,se=async q=>(await new Promise(me=>{let le=!1,Ee=null,at=()=>{le||(le=!0,Bt(W),Bt(Ee),q.removeEventListener(Ay,pt),q.removeEventListener(Ty,ft),d.delete(at),me())},Ue=(wt="")=>{if(le)return;let ge=`${q.localDescription?.sdp??""}
${wt}`;Je.test(ge)&&(Bt(Ee),Ee=setTimeout(at,KE),Gt(Ee))},pt=()=>{q.iceGatheringState==="complete"||B()?at():Ue()},ft=wt=>{let{candidate:ge}=wt;ge?Ue(ge.candidate):at()},W=setTimeout(at,YE);Gt(W),d.add(at),q.addEventListener(Ay,pt),q.addEventListener(Ty,ft),pt()}),H(q)),ve=()=>h?H(a):se(a),_e=async q=>{let me=await ve();if(!(B()||q!==void 0&&T!==q))return z(me),me};i?(A=a.createDataChannel("data"),ze(A)):a.ondatachannel=({channel:q})=>{A&&A!==q&&(A.onopen=A.onclose=A.onmessage=A.onerror=null,A.close()),A=q,ze(q)};let te=async()=>{if(B()||x.phase!=="idle"||a.signalingState!=="stable"){B()&&U();return}let q=++T;x={phase:"making-offer",gen:q};try{return await a.setLocalDescription(),B()||T!==q?void 0:await _e(q)}catch(me){if(T!==q)return;U(),u?.($n(me,"failed to create local offer"))}finally{x.phase==="making-offer"&&x.gen===q&&(x={phase:"idle"})}};a.onnegotiationneeded=()=>{te()},a.onicecandidate=({candidate:q})=>{if(!h||!q||B())return;let me=typeof q.toJSON=="function"?q.toJSON():{candidate:q.candidate,sdpMid:q.sdpMid,sdpMLineIndex:q.sdpMLineIndex,usernameFragment:q.usernameFragment};z({type:wu,sdp:JSON.stringify(me)})};let re=()=>a.connectionState==="disconnected"||a.iceConnectionState==="disconnected",Fe=()=>{if(g.phase==="closed")return;let q=a.connectionState,me=a.iceConnectionState;if(q==="failed"||q==="closed"||me==="failed"||me==="closed"){O();return}if(q==="connected"||q==="connecting"||me==="connected"||me==="completed"||me==="checking"){D();return}if(re()&&g.phase==="open"){let le=setTimeout(()=>{g.phase==="disconnected-grace"&&(g={phase:"open"},re()&&O())},ZE);Gt(le),g={phase:"disconnected-grace",timer:le}}};return a.onconnectionstatechange=Fe,a.addEventListener(JE,Fe),a.ontrack=q=>{let me=q.streams[0];me&&!B()&&(m?m(me):v.push(me))},i&&queueMicrotask(()=>{!B()&&x.phase==="idle"&&a.signalingState==="stable"&&!a.localDescription&&a.onnegotiationneeded?.(new Event("negotiationneeded"))}),{connection:a,get channel(){return A},get isDead(){return B()},getOffer:async()=>{if(i)return I!==null?N:E&&!a.remoteDescription?E:a.localDescription?.type===Zu?ve():E},async signal(q){if(!B()){if(q.type==="candidate"){if(q.sdp.length>tT)return;try{let me=JSON.parse(q.sdp);me&&typeof me=="object"&&await Ne(me)}catch(me){u?.($n(me,"failed to parse remote candidate"))}return}if(!(A?.readyState==="open"&&!q.sdp?.includes("a=rtpmap")))try{let me={...q};if(q.type===Zu){let le=x.phase==="making-offer"||a.signalingState!=="stable"&&x.phase!=="applying-remote-answer";return le&&i?void 0:(T+=1,x.phase==="making-offer"&&(x={phase:"idle"}),le&&a.signalingState!=="stable"?await en([a.setLocalDescription({type:"rollback"}),a.setRemoteDescription(me)]):await a.setRemoteDescription(me),await de(),await a.setLocalDescription(),await _e())}if(q.type===jE){x={phase:"applying-remote-answer"};try{await a.setRemoteDescription(me),await de()}finally{x.phase==="applying-remote-answer"&&(x={phase:"idle"})}}}catch(me){B()||u?.($n(me,"failed to apply remote signal"))}}},sendData:q=>{if(B()||!A||A.readyState==="closing"||A.readyState==="closed")throw Oe(Wi);A.send(q)},destroy:()=>{D(),U(),A?.close(),a.connectionState!=="closed"&&a.close(),O()},setHandlers:q=>{if("connect"in q&&(l=q.connect),"close"in q&&(c=q.close),"error"in q&&(u=q.error),"data"in q&&M.phase!=="closed"){let me=q.data;if(me){let le=[];M.phase==="unbound-buffering"&&(Bt(M.deadlineTimer),le=M.queue.splice(0)),M={phase:"bound",handler:me};for(let Ee of le){if(M.phase!=="bound")break;M.handler(Ee)}}else M.phase==="unbound-buffering"&&Bt(M.deadlineTimer),M={phase:"unbound-idle"}}if(q.signal&&Y(q.signal),"stream"in q&&!B()&&(m=q.stream,m))for(let me of v.splice(0)){if(B()||!m)break;m(me)}},addStream:q=>{q.getTracks().forEach(me=>{let le=a.addTrack(me,q);le&&y(q,le)})},removeStream:q=>{let me=_.get(q);if(me){_.delete(q),me.forEach(Ee=>a.removeTrack(Ee));return}let le=q.getTracks();a.getSenders().forEach(Ee=>{Ee.track&&le.includes(Ee.track)&&a.removeTrack(Ee)})},addTrack:(q,me)=>{let le=a.addTrack(q,me);le&&me&&y(me,le)},removeTrack:(q,me)=>{let le=a.getSenders().find(Ee=>Ee.track===q);le&&(me&&_.get(me)?.delete(le),a.removeTrack(le))},replaceTrack:(q,me)=>{let le=a.getSenders().find(Ee=>Ee.track===q);if(le)return le.replaceTrack(me)}}},nT=[..._u(3,(i,e)=>`stun:stun${e||""}.l.google.com:19302`),"stun:stun.cloudflare.com:3478"].map(i=>({urls:i}));var iT=64,Ju="request failed",Ry=i=>Sn(i)&&typeof i.r=="string"?i:null,Zf=i=>{let e=Ry(i);return e?[e.r,Object.hasOwn(e,"m")?e.m:void 0]:null},sT=i=>{let e=Ry(i);return e?[e.r,typeof e.e=="string"?e.e:void 0]:null},To=(i,e)=>e===void 0?i:{...i,metadata:e},rT=(i,e)=>i?{[vu]:i,...e===void 0?{}:{m:e}}:e,Jf=i=>{if(Sn(i)&&vu in i){let e=i[vu];return[Au(e)?e:void 0,Object.hasOwn(i,"m")?i.m:void 0]}return[void 0,i]},oT=i=>{if(i===void 0)return[];let e=[i].flat().filter(Boolean);if(e.length===0)throw Oe("action roles must contain at least one non-empty role name");return[...new Set(e)].sort()},aT=(i,e)=>i.length===e.length&&i.every((t,n)=>t===e[n]),Cy=i=>{let e=i.getTransport,t=R=>i.getPeerUserId?i.getPeerUserId(R):R,n=R=>i.getPeerRoles?[...i.getPeerRoles(R)]:[],s=R=>!!e(R,!1)?.isOpen,r=Object.create(null),o=new Map,a=new Map,l=new Map,{makeWireAction:c,handleData:u,clearPeer:d}=dy({resolveTransport:e,getPeerIds:i.getPeerIds,canReceiveFromPeer:i.canReceiveFromPeer,onPeerError:i.onPeerError,...i.broadcastInline?{broadcastInline:i.broadcastInline}:{},...i.onUnknownType?{onUnknownType:i.onUnknownType}:{},...i.maxReceiveBytes===void 0?{}:{maxReceiveBytes:i.maxReceiveBytes}}),h=(R,w)=>R?(m,v)=>{let A=R(m,To({peerId:v,userId:t(v)},w));A&&typeof A.then=="function"&&Promise.resolve(A).catch(E=>mi("progress handler",E))}:void 0,f=(R,w={})=>{let m=R.startsWith("@_")?R:`@_${R}`,v=!!w.sendToPending,A=c(m,w),E=o.get(m);if(E)return E;let[I,N,,U]=pi("progress handler"),[D,O]=pi("internal action handler",H=>{A.onMessage(H?(K,he,Me)=>{O(K,To({peerId:he,userId:t(he)},Me))}:null)}),[B,z]=yu("onReceive",H=>{A.onReceive(H?K=>H(To({peerId:K.peerId,userId:t(K.peerId),byteLength:K.byteLength,signal:K.signal},K.metadata)):null)});A.onProgress((H,K,he)=>{U()&&N(H,To({peerId:K,userId:t(K)},he))});let Y=ds({send:(H,K={})=>A.send(H,i.resolveSendTarget?i.resolveSendTarget(K.target,v):K.target,K.metadata,h(K.onProgress,K.metadata),K.signal),onMessage:(H,K)=>D(H,K),onReceiveProgress:(H,K)=>I(H,K),onReceive:(H,K)=>B(H??z(),K)},["onMessage","onReceive","onReceiveProgress"]);return o.set(m,Y),Y},p=R=>{let w=R.state;switch(w.phase){case"done":return!1;case"preparing":return R.state={phase:"done"},a.delete(R.requestId),w.controller.abort(),!0;case"active":return R.state={phase:"done"},Bt(w.timer),a.delete(R.requestId),w.controller.abort(),!0;default:return _t(w)}},_=R=>R.state.phase==="done",y=(R,w)=>{if(R.state.phase!=="preparing")return!1;let m=null;return w!==void 0&&(m=setTimeout(()=>{R.state.phase==="active"&&R.reject(Bn("timeout","request timed out"))},w),Gt(m)),R.state={phase:"active",controller:R.state.controller,timer:m},!0},g=(R,w)=>{d(R);let m=l.get(R);m&&(l.delete(R),m.forEach(A=>A.abort()));let v=Bn("disconnected",kn(w,Wi));for(let A of Array.from(a.values()))if(A.peerId===R)switch(A.state.phase){case"preparing":case"active":A.reject(v);break;case"done":break;default:_t(A.state)}},x=(R,w)=>{let m=sT(w),v=m?a.get(m[0]):void 0;return m&&v&&v.state.phase==="active"&&v.peerId===R?[m,v]:null},T=c("@_response",{receiveScope:(R,w)=>{let m=x(R,w);if(!m)return null;let[v,A]=m;if(A.state.phase!=="active")return null;let E=v[1]===void 0?A.getReceive():null;return[v[0],A.state.controller.signal,E?I=>E({byteLength:I.byteLength,peerId:I.peerId,userId:t(I.peerId),kind:"response",signal:I.signal,roles:n(I.peerId)}):null,I=>{A.reject(Bn("rejected",I))}]}});T.onProgress((R,w,m)=>{let v=x(w,m);v&&v[0][1]===void 0&&v[1].emitReceiveProgress(R,{peerId:w,userId:t(w)})}),T.onMessage((R,w,m)=>{let v=x(w,m);if(!v)return;let[A,E]=v;A[1]!==void 0?E.reject(Bn("rejected",A[1])):E.resolve(R)});let M=(R,w,m)=>{if(!m&&R.startsWith("@_"))throw Oe(`action namespace "${R}" is reserved for internal protocol use`);if(w&&("onMessage"in w||"onRequest"in w||"onReceive"in w||"onReceiveProgress"in w))throw Oe("makeAction config does not accept event handlers; subscribe via action.on*(fn)");let v=w?.kind??"message",A=oT(w?.roles),E=A.length>0,I=r[R];if(I){if(I.kind!==v||I.internal!==m||!aT(I.requiredRoles,A))throw xu(R);return I.action}E&&i.registerActionAuthority?.(R,A);let N=c(R),[U,D,O,B]=pi("progress handler"),z=te=>Jf(v==="request"?Zf(te)?.[1]:te),Y=te=>(i.resolveRequestTarget?i.resolveRequestTarget(te,!1):te)??te,H=(te,re)=>To({peerId:te,userId:t(te),roles:n(te)},re),K=(te,re)=>({...H(te.peerId,re),byteLength:te.byteLength,signal:te.signal,kind:v}),he=()=>{if(!Xe()&&!E){N.onReceive(null);return}N.onReceive(te=>{let[re,Fe]=z(te.metadata);if(!E){let le=Xe();return le?le(K(te,Fe)):!0}if(!i.authorizePeerAction)return!1;let q=i.authorizePeerAction(te.peerId,A,re),me=le=>{if(!le)return!1;let Ee=Xe();return Ee?Ee(K(te,Fe)):!0};return typeof q=="boolean"?me(q):q.then(me,()=>!1)})},[Me,Xe,de]=yu("onReceive",()=>he());he(),N.onProgress((te,re,Fe)=>{if(B()){let[,q]=z(Fe);D(te,To({peerId:re,userId:t(re)},q))}});let Ne=async te=>{if(!E)return te;if(!i.getLocalActionCert)throw Oe(`${fs} for action "${R}": requires [${A.join(", ")}]`);let re=await i.getLocalActionCert(A,R);return rT(re,te)};if(v==="message"){let te=(le,Ee,at)=>{if(E&&(!i.authorizePeerAction||i.authorizePeerAction(Ee,A)!==!0))return;let[,Ue]=Jf(at);Fe(le,H(Ee,Ue))},[re,Fe,q]=pi("action handler",le=>N.onMessage(le?te:null)),me=ds({send:async(le,Ee={})=>{Xa(Ee.signal);let at=E?await Ne(Ee.metadata):Ee.metadata;await N.send(le,i.resolveSendTarget?i.resolveSendTarget(Ee.target,!1):Ee.target,at,h(Ee.onProgress,Ee.metadata),Ee.signal)},onMessage:(le,Ee)=>re(le,Ee),onReceive:(le,Ee)=>Me(le,Ee),onReceiveProgress:(le,Ee)=>U(le,Ee)},["onMessage","onReceive","onReceiveProgress"]);return r[R]={kind:v,requiredRoles:A,action:me,internal:m,clear:()=>{q(),de(),O()}},me}N.onReject((te,re,Fe)=>{let q=Zf(re);q&&T.send(null,te,{r:q[0],e:Fe}).catch(st)});let ze=(te,re,Fe)=>{let q=Zf(Fe);if(!q)return;let me=q[0],le=l.get(re);if((le?.size??0)>=iT){T.send(null,re,{r:me,e:"too many concurrent requests"}).catch(st);return}let Ee=new AbortController;le||(le=new Set,l.set(re,le)),le.add(Ee),(async()=>{if(E&&(!i.authorizePeerAction||await i.authorizePeerAction(re,A)!==!0))throw Oe(`${fs} for request`);let Ue=De();if(!Ue)throw Oe("no active request handler");let[,pt]=Jf(q[1]),ft=await Ue(te,{...H(re,pt),signal:Ee.signal});if(ft===void 0)throw Oe("request handler returned undefined");return ft})().then(Ue=>Ee.signal.aborted?void 0:T.send(Ue,re,{r:me},void 0,Ee.signal),Ue=>Ee.signal.aborted?void 0:T.send(null,re,{r:me,e:kn(Ue,Ju).slice(0,512)},void 0,Ee.signal)).catch(st).finally(()=>{let Ue=l.get(re);Ue?.delete(Ee),Ue&&!Ue.size&&l.delete(re),Ee.abort()})},[Be,De,Je]=yu("onRequest",te=>N.onMessage(te?ze:null)),se=async(te,re,Fe,q)=>{let{metadata:me,onProgress:le,signal:Ee,timeoutMs:at}=q;if(Xa(Ee),!s(re))throw Bn("disconnected",Da(Fe));let Ue=crypto.randomUUID(),pt=new AbortController,{promise:ft,resolve:W,reject:wt}=Promise.withResolvers();ft.catch(st);let ge={requestId:Ue,peerId:re,state:{phase:"preparing",controller:pt},getReceive:Xe,emitReceiveProgress:D,resolve:Se=>{p(ge)&&W(Se)},reject:Se=>{p(ge)&&wt(Se)}};if(a.set(Ue,ge),Ee){let Se=()=>{ge.reject(Bn("aborted",Ia))};Ee.aborted?Se():Ee.addEventListener("abort",Se,{once:!0,signal:pt.signal})}if(_(ge))return await ft;let Ie=me;if(E){try{Ie=await Ne(me)}catch(Se){return ge.reject($n(Se,Ju)),await ft}if(_(ge))return await ft;if(!s(re))return ge.reject(Bn("disconnected",Da(Fe))),await ft}if(!y(ge,at))return await ft;try{let Se=Ee?AbortSignal.any([pt.signal,Ee]):pt.signal;return N.send(te,re,Ie===void 0?{r:Ue}:{r:Ue,m:Ie},h(le,me),Se).catch(F=>{ge.reject($n(F,Ju))}),await ft}finally{ge.reject(Bn("aborted",Ia))}},_e=ds({request:(te,re)=>{let{target:Fe,...q}=re;return se(te,Y(Fe),Fe,q)},requestMany:async(te,re)=>{let{targets:Fe,onResult:q,...me}=re;return Xa(me.signal),en(Fe.map(async le=>{let Ee=Y(le),at={peerId:Ee,userId:t(Ee)||le},Ue;try{Ue={...at,status:"fulfilled",value:await se(te,Ee,le,me)}}catch(pt){let ft=$n(pt,Ju);if(ft.kind==="aborted"||!ft.kind)throw ft;Ue=ft.kind==="timeout"||ft.kind==="disconnected"?{...at,status:ft.kind}:{...at,status:"rejected",error:ft}}return q?.(Ue),Ue}))},onRequest:(te,re)=>Be(te,re),onReceive:(te,re)=>Me(te,re),onReceiveProgress:(te,re)=>U(te,re)},["onRequest","onReceive","onReceiveProgress"]);return r[R]={kind:v,requiredRoles:A,action:_e,internal:m,clear:()=>{Je(),de(),O()}},_e};return{makeAction:((R,w)=>M(R,w,!1)),makeInternalAction:f,makeInternalRequestAction:R=>{let w=R.startsWith("@_")?R:`@_${R}`;return M(w,{kind:"request"},!0)},handleData:u,clearPeer:g,clearListeners:()=>{u0(r).forEach(R=>{R.internal||R.clear()})}}};var mr=Oe("peer identity verification failed"),ju=Oe("peer disconnected during handshake"),Py=1e4,cT=16,eh=`__${fi}_id`,lT=Nn("id-hs",2),Iy=i=>{if(!i||typeof i!="string")return[];let e=i.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),t=new Set;for(let n of e){let s=n[1]?.trim().toLowerCase();s&&t.add(s)}return[...t].sort()},uT=async(i,e,t,n,s=[])=>{if(!i||typeof i!="object")throw mr;let r=i;if(r[eh]!==e||typeof r.n!="string"||r.n.length<16||!Array.isArray(r.dtls)||!Un(r.uid)||typeof r.pk!="string"||typeof r.uk!="string"||e===2&&(typeof r.ps!="string"||typeof r.us!="string"))throw mr;let o=r.dtls.filter(d=>typeof d=="string");if(n.length>0&&n.join(",")!==o.join(",")||s.length>0&&o.length===0)throw Oe("DTLS fingerprint mismatch");let a=za(r.pk),l=za(r.uk);if(!a||!l)throw mr;let[c,u]=await en([F0(t,a),Mf(r.uid,l)]);if(!c||!u)throw mr;return[r.n,o,r.uid,a,l,typeof r.ps=="string"?r.ps:void 0,typeof r.us=="string"?r.us:void 0]},Ly=async(i,e,t,n,s)=>{let[r,o]=await en([Mo(Ti(e),i,n),Mo(Ti(t),i,s)]);if(!r||!o)throw mr},Ny=i=>{let{endpointIdentityP:e,appId:t,roomId:n,getUserIdentity:s,onVerified:r}=i,o=async(c,u)=>{let d=await e,[h,f]=await en([d.sign(c),u.sign(c)]);return{ps:Wn(h),us:Wn(new Uint8Array(f))}},a=(c,u,d,h,f,p,_,y,g)=>Jt(Ft([lT,t,c,u,d,h,f,p,_,y,g]));return{run:async(c,u,d,h,f)=>{let[p,_,y]=await en([n,s(),e]),g=y.peerId,x=f??i.getPeerHandle?.(c),T=Iy(x?.connection?.localDescription?.sdp),M=Iy(x?.connection?.remoteDescription?.sdp);if(x?.connection&&(!T.length||!M.length))throw Oe("DTLS fingerprint missing");let R=(K,he,Me)=>u({[eh]:K,n:he,dtls:T,uid:_.userId,pk:_o(y.signPubJwk),uk:_o(_.signPubJwk),...Me}),w=(K,he)=>uT(K,he,c,M,T),m=K=>M.length>0?M:K,v=(K,he,Me)=>({userId:K,peerPubKey:he,userPubKey:Me});if(h){let K=crypto.randomUUID();await R(1,K);let{data:he}=await d(),[Me,Xe,de,Ne,ze,Be,De]=await w(he,2),Je=a(p,g,c,K,Me,T,m(Xe),_.userId,de);await Ly(Je,Be,De,Ne,ze);let se=await o(Je,_),ve=()=>u({[eh]:3,...se}),_e=v(de,Ne,ze);try{r?.(c,_e,x)}catch(te){throw te===ii&&await ve(),te}return await ve(),_e}let{data:A}=await d(),[E,I,N,U,D]=await w(A,1),O=crypto.randomUUID(),B=a(p,c,g,E,O,m(I),T,N,_.userId);await R(2,O,await o(B,_));let{data:z}=await d();if(!z||typeof z!="object")throw mr;let Y=z;if(Y[eh]!==3||typeof Y.ps!="string"||typeof Y.us!="string")throw mr;await Ly(B,Y.ps,Y.us,U,D);let H=v(N,U,D);return r?.(c,H,x),H}}},Dy=(i,e)=>{i.messages.length=0;for(let[,t]of i.waiters.splice(0))t(e)},Qu=i=>{"timer"in i&&Bt(i.timer)},Uy=i=>{let{selfIdP:e,onPeerHandshake:t,onHandshakeError:n,deferResponderReady:s,sendHandshakeData:r,sendHandshakeReady:o,onLocalHandshakePassed:a,acquireAdmissionSlot:l,beforeSendHandshakeReady:c,onActivate:u,onFailure:d}=i,h=new Map,f=(x,T)=>{let M=h.get(x);if(!(!M||M.phase==="active"||T&&M.peer!==T))return M},p=(x,T)=>{Qu(T),h.set(x,{phase:"active",peer:T.peer}),u(x,T.peer)},_=(x,T,M)=>{let R=h.get(x);!R||R.peer!==T||(Qu(R),n?.(x,M),d(x,T,M))},y=(x,T,M,R)=>{if(!l(x,T))return;let w=f(x,T);if(!w)return;let m=R||w.phase==="awaiting-remote-ready"||"remoteReady"in w&&w.remoteReady;h.set(x,{phase:"preparing-ready",peer:T,timer:M,remoteReady:m});let v=E=>{let I=h.get(x);if(!I||I.phase!=="preparing-ready"||I.peer!==T)return;let N=I.remoteReady;N?(Qu(I),h.set(x,{phase:"active",peer:T})):h.set(x,{phase:"awaiting-peer-ready",peer:T,timer:I.timer}),o(E||"",x).catch(U=>_(x,T,Oe(`handshake ready send failed: ${kn(U,"send failed")}`))),N&&u(x,T)},A;try{A=c(x,T)}catch{A=void 0}if(A){A.then(v,()=>v());return}v()},g=(x,T)=>{let M=h.get(x);M&&(Qu(M),"queue"in M&&Dy(M.queue,T),h.delete(x))};return{addPeer:(x,T)=>{h.has(x)&&g(x,ju),h.set(x,{phase:"added",peer:T,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:g,canReceiveFromPeer:(x,T)=>{let M=h.get(x);return!!(M&&(M.phase==="active"||T))},start:(x,T)=>{let M=h.get(x);if(!M||M.phase!=="added"||M.peer!==T)return;let R=setTimeout(()=>_(x,T,Oe(`handshake timed out after ${Py}ms`)),Py);Gt(R),h.set(x,{phase:"running-steps",peer:T,timer:R,role:"resolving",queue:M.queue,remoteReady:M.remoteReady});let w=async(v,A)=>{if(h.get(x)?.peer!==T)throw ju;await r(v,x,A)},m=()=>new Promise((v,A)=>{let E=h.get(x);if(!E||E.peer!==T||E.phase!=="running-steps"){A(ju);return}let I=E.queue.messages.shift();if(I){v(I);return}E.queue.waiters.push([v,A])});e.then(v=>{let A=v<x,E=h.get(x);return E?.phase==="running-steps"&&E.peer===T&&h.set(x,{...E,role:A?"initiator":"responder"}),t(x,w,m,A,T)}).then(()=>{let v=h.get(x);if(!v||v.phase!=="running-steps"||v.peer!==T||(Dy(v.queue,ju),!a(x,T)))return;let A=h.get(x);if(!(!A||A.phase!=="running-steps"||A.peer!==T)){if(s&&A.role==="responder"&&!A.remoteReady){h.set(x,{phase:"awaiting-remote-ready",peer:T,timer:A.timer});return}y(x,T,A.timer,A.remoteReady)}}).catch(v=>_(x,T,$n(v,"handshake failed")))},receiveData:(x,T,M)=>{let R=h.get(T);if(!R||!("queue"in R))return;let w=M===void 0?{data:x}:{data:x,metadata:M},m=R.queue.waiters.shift();if(m){m[0](w);return}if(R.queue.messages.length>=cT){_(T,R.peer,Oe("too many pending handshake messages"));return}R.queue.messages.push(w)},receiveReady:x=>{let T=h.get(x);if(!(!T||T.phase==="active"))switch(T.phase){case"added":case"running-steps":case"preparing-ready":h.set(x,{...T,remoteReady:!0});return;case"awaiting-remote-ready":y(x,T.peer,T.timer,!0);return;case"awaiting-peer-ready":p(x,T);return;default:_t(T)}},getPeer:x=>h.get(x)?.peer}};var ky=i=>i?.phase==="waiting"||i?.phase==="active",hT=i=>{if(!Sn(i)||typeof i.k!="string")return null;let e=i.t,t=Object.hasOwn(i,"m");return{key:i.k,streamId:typeof i.s=="string"?i.s:void 0,expectedTrackCount:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:void 0,hasMetadata:t,metadata:t?i.m:void 0}},zs=i=>i?.getTracks?.()??[],By=i=>typeof i.id=="string"?i.id:void 0,jf=(i,e)=>i!==void 0&&i>0&&e.length<i,Ka=(i,e,t,n)=>{typeof i.addEventListener=="function"&&typeof i.removeEventListener=="function"&&(i.addEventListener(e,t),n.push(()=>{i.removeEventListener?.(e,t)}))},Fy=()=>{let i=new WeakMap;return e=>{let t=i.get(e);return t||(t=crypto.randomUUID(),i.set(e,t)),t}},dT=()=>{let i=new Map,e=new Map,t=new WeakMap;return{getStreamKey:Fy(),rememberRemoteStream:(n,s,r)=>{let o=t.get(s);o!==void 0&&i.get(o)===s&&i.delete(o),t.set(s,n),i.set(n,s),r&&e.set(r,s)},getRemoteStream:(n,s)=>i.get(n)??(s?e.get(s):void 0),hasRemoteMedia:()=>i.size>0,clearRemote:()=>{i.clear(),e.clear()}}},fT=(i,e)=>{for(let[t,n]of i.streams)if(n.phase==="waiting"&&(!e||t.id===e))return t},pT=i=>{let e=0;for(let t of i.streams.values())t.phase==="waiting"&&e++;return e},Oy=({iterate:i,isActive:e,preparePeer:t,getPeerUserId:n,onPeerError:s,onPeerMediaPinChange:r})=>{let o=new Map,a=new Map,[l,c,u]=pi("peer stream handler"),d=Fy(),h=new WeakMap,f=new WeakMap,p=new WeakMap,_=0,y=B=>{let z=o.get(B);return z||(z={identityCache:dT(),metaQueue:[],streams:new Map},o.set(B,z)),z},g=B=>{let z=a.get(B);return z||(z={streams:new Map},a.set(B,z)),z},x=B=>{let z=o.get(B);if(!z)return!1;for(let Y of z.streams.values())if(Y.phase==="active")return!0;return!1},T=B=>!!a.get(B)?.streams.size,M=B=>{r?.(B,x(B)||T(B))},R=async(B,z)=>{let Y=z??(t?await t(B):void 0);if(!Y)throw po;return Y},w=B=>{let z=B,Y=new Set;for(;!Y.has(z);){let H=p.get(z);if(!H)break;Y.add(z),z=H}return z},m=B=>{let z=zs(B),Y=f.get(B);if(Y)for(let H of z)Y.has(H)||p.delete(H);return f.set(B,new Set(z)),z.map(w)},v=(B,z)=>{if("active"in B&&B.active===!1)return!1;let Y=B.getTracks?.();return Y?z&&Y.length===0?!1:Y.length===0||!Y.every(H=>H?.readyState==="ended"):!0},A=(B,z,Y,H)=>{z.streams.get(Y)===H&&(H.cleanup(),z.streams.set(Y,{phase:"inactive",key:H.key}),M(B))},E=B=>{for(let[z,Y]of Array.from(B.streams.entries()))switch(Y.phase){case"waiting":Y.cleanup(),B.streams.delete(z);break;case"active":Y.cleanup(),B.streams.set(z,{phase:"inactive",key:Y.key});break;case"inactive":break;default:_t(Y)}},I=(B,z,Y)=>{let H=n?n(B):B;return z&&Y!==void 0?{peerId:B,userId:H,metadata:Y}:{peerId:B,userId:H}},N=(B,z)=>{if(!B.metaQueue.length)return null;let Y=By(z),H=Y?B.metaQueue.findIndex(he=>!he.streamId||he.streamId===Y):0;if(H<0)return null;let K=B.metaQueue[H];return jf(K.expectedTrackCount,zs(z))?null:(B.metaQueue.splice(H,1),K)},U=(B,z)=>{if(!e(B))return!1;let Y=o.get(B);if(!Y)return!1;let H=N(Y,z);return H?(O(B,Y,H.key,z,H.hasMetadata,H.metadata),!0):!1},D=(B,z,Y)=>{let H=z.streams.get(Y);if(ky(H)||pT(z)>=64)return;let K=[];Ka(Y,"addtrack",()=>{U(B,Y)},K),z.streams.set(Y,{phase:"waiting",cleanup:()=>{for(;K.length>0;)K.pop()()}})},O=(B,z,Y,H,K,he)=>{if(!e(B))return;z.identityCache.rememberRemoteStream(Y,H,By(H));let Me=z.streams.get(H);ky(Me)&&Me.cleanup();let Xe=zs(H),de=!!(Me?.phase==="active"&&Me.hadTracks||Xe.length>0);if(!v(H,de)){z.streams.set(H,{phase:"inactive",key:Y}),Me?.phase==="active"&&M(B);return}let Ne=K&&he!==void 0?`m:${Ft(he)}`:"",ze=Me?.phase==="active"?Me.emittedSig:void 0,Be=[],De=new Set,se={phase:"active",key:Y,hasMetadata:K,metadata:he,emittedSig:Ne,hadTracks:de,cleanup:()=>{for(;Be.length>0;)Be.pop()()}},ve=()=>{v(H,de)||A(B,z,H,se)},_e=re=>{!re||De.has(re)||(De.add(re),de||(de=!0,z.streams.get(H)===se&&(se={...se,hadTracks:!0},z.streams.set(H,se))),Ka(re,"ended",ve,Be))},te=()=>{if(z.streams.get(H)===se){for(let re of zs(H))_e(re);U(B,H)||ve()}};Ka(H,"removetrack",ve,Be),Ka(H,"inactive",ve,Be),Ka(H,"addtrack",te,Be);for(let re of Xe)_e(re);se={...se,hadTracks:de},z.streams.set(H,se),M(B),ze!==Ne&&c(H,I(B,K,he))};return{addStream:async(B,z,Y)=>{let H=d(B),K=Object.hasOwn(z,"metadata")?(h.set(B,z.metadata),z.metadata):h.get(B),he=m(B);await en(i(z.target,async(Me,Xe)=>{let de=++_,Ne=g(Me),ze=Ne.streams.get(B);Ne.streams.set(B,ze?.phase==="synced"?{phase:"synced",syncGen:de,appliedTracks:ze.appliedTracks}:{phase:"syncing-initial",syncGen:de}),M(Me);let Be=()=>{let _e=a.get(Me),te=_e?.streams.get(B);te?.syncGen===de&&te.phase==="syncing-initial"&&(_e.streams.delete(B),_e.streams.size||a.delete(Me),M(Me))},De;try{De=await R(Me,Xe)}catch(_e){throw Be(),_e}if(a.get(Me)?.streams.get(B)?.syncGen!==de)return;try{await Y({k:H,s:B.id,...he.length>0?{t:he.length}:{},...K===void 0?{}:{m:K}},{target:Me})}catch(_e){throw Be(),_e}let Je=a.get(Me)?.streams.get(B);if(!Je||Je.syncGen!==de)return;let se=zs(B),ve=se.map(w);switch(Je.phase){case"syncing-initial":a.get(Me)?.streams.set(B,{phase:"synced",syncGen:de,appliedTracks:new Set(ve)}),ve.length!==se.length||ve.some((_e,te)=>_e!==se[te])?ve.forEach(_e=>De.addTrack(_e,B)):De.addStream(B);return;case"synced":{let _e=new Set(ve);for(let te of Je.appliedTracks.difference(_e))De.removeTrack(te,B),Je.appliedTracks.delete(te);for(let te of _e.difference(Je.appliedTracks))De.addTrack(te,B),Je.appliedTracks.add(te);return}default:_t(Je)}}))},removeStream:(B,z)=>{z||(h.delete(B),f.delete(B)),i(z,(Y,H)=>{let K=a.get(Y),he=K?.streams.get(B);if(K&&(K.streams.delete(B),K.streams.size||a.delete(Y)),M(Y),!(!H||he?.phase==="syncing-initial")&&(H.removeStream(B),he?.phase==="synced"))for(let Me of he.appliedTracks.difference(new Set(zs(B))))H.removeTrack(Me,B)})},replaceTrack:async(B,z,Y)=>{p.set(B,z),p.delete(z),await en(i(Y,async(H,K)=>{let he=a.get(H),Me=!1;if(he)for(let[Xe,de]of he.streams.entries())de.phase==="synced"&&de.appliedTracks.has(B)?(de.appliedTracks.delete(B),de.appliedTracks.add(z),Me=!0):de.phase==="syncing-initial"&&zs(Xe).some(Ne=>Ne===B||w(Ne)===z)&&(Me=!0);!Me&&!K||await(await R(H,K)).replaceTrack(B,z)}))},receiveStreamMeta:(B,z)=>{if(!e(z))return;let Y=hT(B);if(!Y)return;let H=y(z),K=fT(H,Y.streamId),he=K??H.identityCache.getRemoteStream(Y.key,Y.streamId),Me=zs(he);if(he&&(K!==void 0||Me.length>0)&&!jf(Y.expectedTrackCount,Me)){let de=H.metaQueue.findIndex(Ne=>Ne.key===Y.key);de>=0&&H.metaQueue.splice(de,1),O(z,H,Y.key,he,Y.hasMetadata,Y.metadata);return}he&&jf(Y.expectedTrackCount,Me)&&D(z,H,he);let Xe=H.metaQueue.findIndex(de=>de.key===Y.key);if(Xe>=0){H.metaQueue[Xe]=Y;return}if(H.metaQueue.length>=64){ni("too many pending stream metadata messages"),s(z,Oe("too many pending media metadata messages"));return}H.metaQueue.push(Y)},receiveRemoteStream:(B,z)=>{if(!e(B))return;let Y=y(B),H=N(Y,z);if(H){O(B,Y,H.key,z,H.hasMetadata,H.metadata);return}D(B,Y,z)},clearPeer:B=>{let z=o.get(B);z&&(E(z),o.delete(B)),a.delete(B),r?.(B,!1)},clearListeners:()=>{u();for(let[B,z]of o)E(z),M(B)},onPeerStream:(B,z)=>l(B,z,()=>{let Y=[];for(let[H,K]of o){if(!e(H)){E(K),M(H);continue}for(let[he,Me]of Array.from(K.streams.entries()))if(Me.phase==="active"){if(!v(he,Me.hadTracks)){A(H,K,he,Me);continue}Y.push([he,I(H,Me.hasMetadata,Me.metadata)])}}return Y})}};var mT=16384,sh=65536;var Qf=65536,zy=40,gT=60,yT=120,Za=1024,vT=16,xT=184320,bT=61440,_T=400,Hy=5e3,ST=8,gr=32,MT=new Set(["v","k","appId","roomId","ns","hlc","peerId","userId","pub","val","del","cert","sig"]),Xy=(i,e)=>$0("state",[i.v,i.k,i.appId,i.roomId,i.ns,i.hlc,i.peerId,i.userId,i.pub,i.del===!0?null:e??Z0(i.val),i.del===!0?1:0,i.cert?.sig??""]),Gy=(i,e=Number.POSITIVE_INFINITY)=>{if(!Sn(i)||Mu(i).some(n=>!MT.has(n))||i.v!==1||i.k!=="s"&&i.k!=="u"||!Un(i.appId)||!Un(i.roomId)||!Un(i.ns)||i.ns.length>256||!Cf(i.hlc)||!Ku(i.peerId)||!Bu(i.userId)||typeof i.pub!="string"||!za(i.pub)||!uf(i.sig)||i.cert!==void 0&&!Au(i.cert))return null;if(i.del!==void 0)return i.del===!0&&i.k==="u"&&i.val===void 0?{rec:i,bytes:gr,canonVal:void 0}:null;if(!("val"in i)||i.val===void 0)return null;let t=fr(i.val,e);return Array.isArray(t)?{rec:i,bytes:t[1],canonVal:t[0]}:null},wT=async(i,e,t,n)=>{let s=typeof t.hlc=="number"?[t.hlc,0]:t.hlc??[Date.now(),0],r={v:1,appId:t.appId,roomId:t.roomId,ns:t.ns,hlc:s,peerId:t.peerId,userId:t.userId,pub:_o(e),...t.cert?{cert:t.cert}:{}},o=t.del===!0?{...r,k:"u",del:!0}:{...r,k:t.kind??"s",val:t.val},a=await Y0(i,Xy(o,n));return{...o,sig:a}},th=(i,e)=>Ga(i.hlc,e.hlc)||Ri(i.userId,e.userId)||Ri(i.peerId,e.peerId)||Ri(i.sig,e.sig),ET=(i,e)=>Ga(i,e)>=0?i:e,nh=(i,e)=>({v:i.v,k:i.k,ns:i.ns,hlc:i.hlc,peerId:i.peerId,userId:i.userId,...e?{pub:i.pub}:{},...i.del===!0?{del:!0}:{val:i.val},...i.cert!==void 0?{cert:i.cert}:{},sig:i.sig}),ep=(i,e,t,n)=>{if(!Sn(i)||"appId"in i||"roomId"in i)return null;let s=i.userId,r=i.pub===void 0&&Un(s)?n?.[s]:i.pub;return{...i,appId:e,roomId:t,pub:r}},Vy=(i,e,t,n,s,r,o,a)=>{if(!Un(i)||i.length>256)throw Oe(`${o} requires a non-empty namespace string`);let l=fr(e===void 0?null:e);if(!Array.isArray(l))throw Oe(`state "${i}" initialValue must be valid JSON`);let c=Vn(l[0]);if(t!==void 0&&(!Ai(t)||t>sh))throw Oe(`state "${i}" maxBytes must be a positive integer <= ${sh}`);if(n!==void 0&&!s)throw La(a);let u=null;if(s)if(n===void 0)u=r?["admin"]:null;else{let d=[n].flat();if(!d.includes("*")){let h=d.filter(Boolean);if(!h.length)throw Oe(`${a} roles must not be empty; use "*" for open`);u=h}}return[c,t??mT,u]},ys=(i,e)=>{let t=i.entries.get(e);return t&&!t.rec.del?t:void 0},Wy=i=>Jt(Ft(i)).byteLength+120,tp=i=>i.sig.slice(0,8),ih=i=>Oe(`state "${i}" exceeds user quota`),qy=({appId:i,getRoomId:e,getSelfId:t,getLocalUserId:n,ensureReady:s,hasRolesPlugin:r,getRolesProvider:o,getScaleProvider:a,isPeerActive:l,isPeerPendingHandshake:c,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:h,getKnownPeerUserId:f,isPeerBanned:p,getPeerRoles:_,makeInternalAction:y,onInvalidRecord:g})=>{let x=new Map,T=j0(gT,yT,512),[M]=ka(512,96),[R]=ka(512,96),w=new Map,m=new Map,v=hn(128),A=new Map,E=new Set,I=new Map,N=J0(),U=!1,D=()=>U,O=b=>l(b)||!!c?.(b),B=b=>A.get(b)??0,z=b=>{if(!b)return;let X=B(b)+1;if(!A.has(b)&&A.size>=4096){for(let $ of A.keys())if(!E.has($)&&!h($)){A.delete($);break}}A.set(b,X)},Y=(b,X)=>{D()||!b||(X?E.has(b)||(E.add(b),z(b)):E.delete(b)&&z(b))},H=(b,X)=>{b.optimistic=X,b.snapshot=null},K=b=>{b.optimistic!==null&&(b.optimistic=null,b.snapshot=null)},he=(b,X)=>{let{promise:$,resolve:J,reject:ye}=Promise.withResolvers();return b.ops.push({...X,promise:$,resolve:J,reject:ye}),P(b),$},Me=()=>!!a?.(),Xe=(b,X)=>{let $=I.get(b);$&&(I.delete(b),$.resolve(X))},de=b=>{if(!c?.(b))return l(b)?null:!1;let X=I.get(b);if(!X){let{promise:$,resolve:J}=Promise.withResolvers();X={promise:$,resolve:J,count:0},I.set(b,X)}return X.count>=8?!1:(X.count++,X.promise)},Ne=async(b,X)=>{if(X&&!await X)return null;let $;try{({roomId:$}=await s())}catch{return null}return D()||!l(b)||p(b)?null:$},ze=(b,X,$)=>{let J=0,ye=$;for(let Le of x.values()){if(Le.kind!=="u"||Le===X)continue;if(Le.optimistic&&b===n()){J++,ye+=Le.optimistic.bytes;continue}let Ge=b?Le.entries.get(b):void 0;Ge&&(J++,ye+=Ge.bytes)}return J<32&&ye<=Qf},Be=(b,X,$,J,ye)=>({prev:b,peerId:X,userId:$,roles:[...J],timestamp:ye}),De=(b,X,$)=>Be(X,b.peerId,b.userId,$,b.hlc[0]),Je=(b,X,$,J,ye=b.hlc[0],Le=h(b.userId))=>{let Ge=n();return{...Be(X,b.peerId,b.userId,$,ye),self:!!(Ge&&b.userId===Ge),online:Le,removed:J}},se=(b,X)=>{if(p(b.userId))return!1;if(!X)return!0;let $=o();if(!$)return!1;let J=$.getPeerRoles(b.userId);return b.cert?X.some(ye=>b.cert.roles.includes(ye)&&J.includes(ye)):X.some(ye=>J.includes(ye))},ve=(b,X,$,J,ye)=>{b.entries.delete(X),b.snapshot=null,b.kind==="s"?b.emit(b.initialValue,Be($.value,t(),$.rec.userId,ye,J)):$.rec.del||b.emit(void 0,Je($.rec,$.value,ye,!0,J,!1))},_e=y?y("state",{receiveWhilePending:!0,maxPayloadBytes:262144}):null,te=(b,X)=>{_e&&_e.send(b,X===void 0?void 0:{target:X}).catch(st)},re=b=>{te({t:"rec",r:nh(b,!0)})},Fe=async({rec:b,bytes:X,canonVal:$},J,ye)=>{let Le=e();if(b.appId!==i||b.roomId!==Le||b.cert&&b.cert.subUserId!==b.userId)return"invalid";let Ge=await So(b.pub);if(!Ge||Ge.userId!==b.userId||!await K0(b.pub,Xy(b,$),b.sig))return"invalid";let Ke=Date.now(),Ye=x.get(`${b.k}:${b.ns}`)?.entries.get(b.k==="s"?"":b.userId)?.rec.hlc[0]??0,Ze=Math.min(Ke+Rf,Math.max(Ke+Ha,b.cert?b.cert.iat+Ha:0,Ye));if(b.hlc[0]>Ze||b.cert&&b.hlc[0]<b.cert.iat||p(b.userId))return"drop";let $e=o();if($e){let ct=await $e.verifyStateRecordRoles(b,J,ye);return ct.valid?(N.observe(b.hlc[0]),{rec:b,roles:ct.roles,bytes:X}):"drop"}return J&&J.length>0?"drop":(N.observe(b.hlc[0]),{rec:b,roles:[],bytes:X})},q=(b,X,$,J)=>{if(J>b.maxBytes)return;let ye=Date.now(),Le=v.get(X.userId);if(!Le)Le=new Map,v.set(X.userId,Le);else if(!Le.has(b.namespace)&&Le.size>=32)return;let Ge=Le.get(b.namespace);if(Ge&&ye-Ge.seenAt<Hy&&th(X,Ge.rec)<=0)return;let Ke=J;for(let[Ye,Ze]of Le)Ye!==b.namespace&&(Ke+=Ze.bytes);Ke>Qf||Le.set(b.namespace,{slot:b,rec:X,roles:[...$],bytes:J,seenAt:ye})},me=(b,X,$,J,ye=!1,Le=!1,Ge=!1)=>{if(D())return null;let Ke=b.kind==="s"?"":X.userId;if(b.kind==="u"&&!h(Ke))return Le&&q(b,X,$,J),null;let Ye=b.entries.get(Ke);if(Ye&&th(X,Ye.rec)<=0)return null;let Ze=Ye&&!Ye.rec.del?Ye:void 0,$e=Ze?Ze.value:b.initialValue,ct=b.kind==="s"||n()!==""&&X.userId===n(),He=!ye&&ct&&b.optimistic!==null&&(b.ops.length>0||b.flushState.phase==="stepping"&&Ga(X.hlc,b.flushState.signingHlc??[b.optimistic.timestamp,0])<=0)&&X.hlc[0]<=Date.now()+1e4;if(X.del){if(b.kind!=="u"||!ze(Ke,b,J))return null;let mt={rec:X,value:b.initialValue,prev:$e,roles:[...$],bytes:J};return b.entries.set(Ke,mt),He?(b.optimistic.prev=b.initialValue,mt):(!ye&&ct&&K(b),b.snapshot=null,!Ge&&Ze&&b.emit(void 0,Je(X,$e,$,!0)),mt)}if(J>b.maxBytes||b.kind==="u"&&!ze(Ke,b,J))return null;let Pt=X.val,vt={rec:X,value:Pt,prev:$e,roles:[...$],bytes:J};if(b.kind==="s"){let mt=!ye&&b.optimistic!==null&&!He?b.optimistic.value:$e,Lt=De(X,$e,$);if(!ye&&b.validate){let Xt=!1;try{Xt=b.validate(Pt,Lt)}catch{Xt=!1}if(!Xt)return null}return b.entries.set(Ke,vt),He?(b.optimistic.prev=Pt,vt):(ye||K(b),b.snapshot=null,Ge||b.emit(Pt,mt===$e?Lt:De(X,mt,$)),vt)}let yt=!ye&&ct&&b.optimistic!==null&&!He?b.optimistic.value:$e,Mt=Je(X,$e,$,!1);if(!ye&&b.validate){let mt=!1;try{mt=b.validate(Pt,Mt)}catch{mt=!1}if(!mt)return null}return b.entries.set(Ke,vt),He?(b.optimistic.prev=Pt,vt):(!ye&&ct&&K(b),b.snapshot=null,Ge||b.emit(Pt,yt===$e?Mt:Je(X,yt,$,!1)),vt)},le=b=>({startedOnline:h(b),startEpoch:B(b)}),Ee=async(b,X,$=!1,J)=>{if(D())return null;let ye=Gy(b,sh);if(!ye)return g?.(X),null;if(p(ye.rec.userId))return null;let Le=x.get(`${ye.rec.k}:${ye.rec.ns}`);if(!Le||!ye.rec.del&&ye.bytes>Le.maxBytes)return null;let Ge=Le.kind==="s"?"":ye.rec.userId,{startedOnline:Ke,startEpoch:Ye}=Le.kind==="u"?J??le(Ge):{startedOnline:!0,startEpoch:0};if(Le.kind==="s"||Ke){let $e=Le.entries.get(Ge);if($e&&th(ye.rec,$e.rec)<=0||!ze(Ge,Le,ye.bytes)&&Le.kind==="u")return null}let Ze=await Fe(ye,Le.requiredRoles,X);if(D())return null;if(Ze==="invalid")return g?.(X),null;if(Ze==="drop"||p(Ze.rec.userId))return null;if(Le.kind==="u"){let $e=B(Ge);if(Ke){if($e!==Ye)return null}else{let ct=h(Ge)&&$e===Ye+1;if($e!==Ye&&!ct)return null}}return me(Le,Ze.rec,Ze.roles,Ze.bytes,!1,$&&!Ke&&B(Ge)===Ye)},at=()=>{let b=[];for(let X of x.values())for(let[$,J]of X.entries)X.kind==="u"&&!h($)||se(J.rec,X.requiredRoles)&&b.push([X.kind==="s"?`s:${X.namespace}`:`u:${X.namespace}\0${$}`,J]);return b.sort((X,$)=>Ri(X[0],$[0])),b},Ue=b=>{let X={},$=0;for(let[J,ye]of at())if(!(b!==void 0&&Ri(J,b)<=0)){if($>=Za)break;X[J]=[ye.rec.hlc,tp(ye.rec)],$++}return X},pt=(b,X,$,J=!1)=>{if(!_e||D()||!l(b))return;let ye=(Ze,$e,ct)=>te({t:"sync",p:Ze,r:$e,...ct&&$?{n:$}:{},...J?{f:1}:{}},b);if(!X.length){J||ye({},[],!0);return}let Le=[],Ge={},Ke=[],Ye=0;for(let Ze of X){let $e=nh(Ze,!1),ct=Wy($e);Ke.length>0&&Ye+ct>xT&&(Le.push([Ge,Ke]),Ge={},Ke=[],Ye=0),Ge[Ze.userId]=Ze.pub,Ke.push($e),Ye+=ct}Ke.length>0&&Le.push([Ge,Ke]),Le.forEach(([Ze,$e],ct)=>{ye(Ze,$e,ct===Le.length-1)})},ft=(b,X)=>{if(!(!_e||!b.length||!Me()))for(let $ of d())$!==X&&!p($)&&pt($,b,void 0,!0)},W=b=>u(b)&&!p(b),wt=g0({maxPages:vT,canSync:()=>!!_e&&x.size>0,getDirectPeers:d,isPeerSendable:W,sendPull:async(b,X)=>{if(!_e||D()||!W(b))return;let $={t:"pull",d:Ue(X),...X!==void 0?{c:X}:{}};await _e.send($,{target:b})}});if(_e){let b=(X,$)=>{let J=de(X);J!==!1&&Ne(X,J).then(ye=>ye!==null?$(ye):void 0).catch(st)};_e.onMessage((X,{peerId:$})=>{if(D()||p($)||!Sn(X))return;let J=X;if(J.t==="rec"){if(!T.consume($))return;let ye=Sn(J.r)&&Un(J.r.userId)?J.r.userId:void 0,Le=ye?le(ye):void 0;b($,async Ge=>{let Ke=ep(J.r,i,Ge);if(!Ke){g?.($);return}if(u($)&&Ke.peerId===$){let Ye=f($);if(Ye&&Ye!==Ke.userId){g?.($);return}}await Ee(Ke,$,!0,Le)});return}if(J.t==="pull"){if(M($)||!Sn(J.d))return;if(!hf(J.c)){g?.($);return}let ye=yo(J.d);if(ye.length>Za){g?.($);return}let Le=new Map;for(let[Ke,Ye]of ye){if(!Array.isArray(Ye)||Ye.length!==2||!Cf(Ye[0])||typeof Ye[1]!="string"||Ye[1].length>16){g?.($);return}Le.set(Ke,[Ye[0],Ye[1]])}let Ge=J.c;b($,()=>{let Ke=at().filter(([He])=>Ge===void 0||Ri(He,Ge)>0),Ye=Ke.slice(0,Za),Ze=Ke.length>Za?Ye[Ye.length-1][0]:void 0,$e=(He,Pt,vt,yt)=>{let Mt=Ga(He,vt);return Mt>0||Mt===0&&Pt!==yt},ct=[];for(let[He,Pt]of Ye){let vt=Pt.rec,yt=Le.get(He);(!yt||$e(vt.hlc,tp(vt),yt[0],yt[1]))&&ct.push(vt)}if(pt($,ct,Ze),Ge===void 0&&!wt.isPullInFlight($))for(let[He,Pt]of Le){let vt,yt="";if(He.startsWith("s:")){let Lt=x.get(He);Lt?.kind==="s"&&(vt=Lt)}else if(He.startsWith("u:")){let Lt=He.indexOf("\0");if(Lt>2){let Xt=He.slice(Lt+1),fn=x.get(He.slice(0,Lt));fn?.kind==="u"&&h(Xt)&&(vt=fn,yt=Xt)}}if(!vt)continue;let Mt=vt.entries.get(yt),mt=Mt&&se(Mt.rec,vt.requiredRoles)?Mt.rec:void 0;if(!mt||$e(Pt[0],Pt[1],mt.hlc,tp(mt))){wt.pullPeer($,!0);break}}});return}if(J.t==="sync"){if(J.f&&!Me()||(J.f?R:M)($)||!Sn(J.p)||!Array.isArray(J.r))return;if(J.r.length>Za||!hf(J.n)){g?.($);return}J.f||wt.onSyncPage($,J.n);let ye=J.p,Le=new Map;for(let Ge of J.r)if(Sn(Ge)&&Ge.k==="u"&&Un(Ge.userId)){let Ke=Ge.userId;Le.has(Ke)||Le.set(Ke,le(Ke))}b($,async Ge=>{let Ke=[];for(let Ye of J.r){if(D()||p($))return;let Ze=ep(Ye,i,Ge,ye);if(!Ze){g?.($);return}let $e=await Ee(Ze,$,!0,Ze.k==="u"?Le.get(Ze.userId):void 0);$e&&Ke.push($e.rec)}ft(Ke,$)})}})}let ge=async(b,X,$)=>{let J=o();if(J){let ye=await J.getStateWriteCert(b,X);return[ye.cert,ye.roles]}if(b&&b.length>0)throw Oe(`${fs} to update state "${X}": requires [${b.join(", ")}]`);return[null,[..._($)]]},Ie=b=>{for(let X of b)X.resolve()},Se=(b,X)=>{for(let $ of b)$.reject(X)},F=(b,X)=>{if(!b.optimistic||b.ops.length>0)return;let $=b.optimistic;K(b);let J=Date.now(),ye=t(),Le=X?[..._(X)]:[];if(b.kind==="s"){let Ge=b.entries.get("")?.value??b.initialValue;Ge!==$.value&&b.emit(Ge,Be($.value,ye,X,Le,J))}else{let Ge=X?ys(b,X):void 0;Ge?($.del||Ge.value!==$.value)&&b.emit(Ge.value,{...Be($.del?b.initialValue:$.value,ye,X,Le,J),self:!0,online:!0,removed:!1}):$.del||b.emit(void 0,{...Be($.value,ye,X,Le,J),self:!0,online:!0,removed:!0})}},j=(b,X,$,J)=>{if(D()){Ie(X);return}F(b,J),Se(X,$)},ie=(b,X,$)=>$===1&&Array.isArray(fr(X))?Oe(`state "${b.namespace}" exceeds maxBytes (${b.maxBytes})`):Oe(`state "${b.namespace}" value must contain only finite JSON numbers`),P=b=>{switch(b.flushState.phase){case"pacing":case"stepping":return b.flushState.flushPromise;case"idle":break;default:return _t(b.flushState)}let{promise:X,resolve:$}=Promise.withResolvers();return(async()=>{try{for(;!D()&&b.ops.length>0;){if(!(b.ops.some(Ge=>!!Ge.urgent)||!Number.isFinite(b.lastBroadcastAt)||D())){let Ge=Math.min(zy,zy-(performance.now()-b.lastBroadcastAt));Ge>0&&await new Promise(Ke=>{let Ye=!1,Ze=()=>{Ye||(Ye=!0,clearTimeout($e),Ke())},$e=setTimeout(Ze,Ge);Gt($e),b.flushState={phase:"pacing",flushPromise:X,wake:Ze}})}if(D()||b.ops.length===0)break;let{promise:J,resolve:ye}=Promise.withResolvers(),Le={phase:"stepping",flushPromise:X,stepPromise:J,signingHlc:null,activeOps:[]};b.flushState=Le;try{let Ge,Ke,Ye,Ze,$e;try{if({selfId:Ge,user:Ke,roomId:Ye}=await s(),D()){Ie(b.ops.splice(0));break}[Ze,$e]=await ge(b.requiredRoles,b.namespace,Ke.userId)}catch(vt){j(b,b.ops.splice(0),vt,n());continue}if(D()){Ie(b.ops.splice(0));break}Ze&&N.observe(Ze.iat);let ct=b.ops.splice(0);if(!ct.length)continue;Le.activeOps.push(...ct);let He=Ke.userId,Pt=b.kind==="s"?"":He;for(let vt=0;vt<ST&&ct.length>0;vt++){if(D()){Ie(ct),ct=[];break}let yt=b.entries.get(Pt),Mt=yt&&!yt.rec.del?yt:void 0,mt=Mt?Mt.value:b.initialValue,Lt=null,Xt=0,fn,jt=[],vi=ET(yt?.rec.hlc??Af,[Ze?.iat??0,0]),xr=Math.max(Date.now(),N.peek(),vi[0]);for(let ee of ct){let pe=yt?.rec.sig===ee.baseSig;if(ee.optimisticGen!==void 0&&(pe||!ee.updater)){ee.del?(mt=b.initialValue,Lt="del",Xt=ee.prevalidatedBytes??gr,fn=void 0):(mt=ee.next,Lt="set",Xt=ee.prevalidatedBytes??0,fn=ee.prevalidatedJson),jt.push(ee);continue}if(ee.del){if(!ze(He,b,gr)){ee.reject(ih(b.namespace));continue}mt=b.initialValue,Lt="del",Xt=gr,fn=void 0,jt.push(ee);continue}let Ve=ee.updater??ee.next,rt;try{rt=typeof Ve=="function"?Ve(mt):Ve}catch(bt){ee.reject(bt);continue}let We=fr(rt,b.maxBytes);if(typeof We=="number"){ee.reject(ie(b,rt,We));continue}let[et,dt]=We;if(rt=Vn(et),b.kind==="u"&&!ze(He,b,dt)){ee.reject(ih(b.namespace));continue}if(b.validate){let bt=Be(mt,Ge,He,$e,xr),Dt=!1;try{Dt=b.kind==="s"?b.validate(rt,bt):b.validate(rt,{...bt,self:!0,online:!0,removed:!1})}catch(Qe){ee.reject(Qe);continue}if(!Dt){ee.reject(Oe(`state validation failed for "${b.namespace}"`));continue}}mt=rt,Lt="set",Xt=dt,fn=et,jt.push(ee)}if(!jt.length||!Lt){ct=[];break}let Xs=Math.min(Rf,Math.max(Ha,Ze?Ze.iat-Date.now()+1e3:0,yt?yt.rec.hlc[0]-Date.now()+1e3:0)),Pi;try{let ee=N.nextHlc(b.namespace,vi,Xs);Le.signingHlc=ee,Pi=await wT(Ke.sign,Ke.signPubJwk,{kind:b.kind,appId:i,roomId:Ye,ns:b.namespace,hlc:ee,peerId:Ge,userId:He,...Lt==="del"?{del:!0}:{val:mt},cert:Ze},fn)}catch(ee){j(b,jt,ee,He),ct=[];break}finally{Le.signingHlc=null}if(D()){K(b),Ie(jt),ct=[];break}if(!se(Pi,b.requiredRoles)){F(b,He),Se(jt,Oe(`${fs} to update state "${b.namespace}"`)),ct=[];break}let Ii=b.entries.get(Pt);if(Ii&&th(Pi,Ii.rec)<=0){if(N.observe(Ii.rec.hlc[0]),jt.some(ee=>!!ee.updater)){ct=jt;continue}F(b,He),Ie(jt),ct=[];break}let L=jt[jt.length-1]?.optimisticGen,Z=L!==void 0&&b.optimistic?.gen===L,be=L!==void 0&&b.optimistic!==null&&b.optimistic.gen>L;Z&&K(b),me(b,Pi,$e,Xt,!0,!1,Z||be)&&(b.lastBroadcastAt=performance.now(),re(Pi)),Ie(jt),ct=[];break}ct.length>0&&j(b,ct,Oe(`concurrent state contention exceeded for "${b.namespace}"`),He)}finally{Le.activeOps.length=0,ye()}}}finally{b.flushState={phase:"idle"},$()}})(),X},S=b=>{if(b.optimistic)return b.optimistic.del?b.initialValue:b.optimistic.value;if(b.kind==="s")return b.entries.get("")?.value??b.initialValue;let X=n();return X?ys(b,X)?.value??b.initialValue:b.initialValue},V=b=>{if(D())return"noop";let X=n();if(!X)return"defer";if(p(X))return Oe(`${fs} to update state "${b.namespace}"`);if(b.requiredRoles===null||b.requiredRoles.length===0)return"sync";let $=o();if(!$)return r()?"defer":Oe(`${fs} to update state "${b.namespace}": requires [${b.requiredRoles.join(", ")}]`);if(!$.isAuthorityResolved())return"defer";let J=$.getPeerRoles(X);return b.requiredRoles.some(ye=>J.includes(ye))?"sync":Oe(`${fs} to update state "${b.namespace}": requires [${b.requiredRoles.join(", ")}]`)},ae=(b,X,$)=>{let J=V(b);if(J==="noop")return Promise.resolve();if(J instanceof Error)return Promise.reject(J);if(J==="defer")return he(b,{del:X,next:$});let ye=n(),Le=t(),Ge=ye?[..._(ye)]:[],Ke=S(b),Ye=Math.max(Date.now(),N.peek());if(X){if(!ze(ye,b,gr))return Promise.reject(ih(b.namespace));let mt=b.optimistic?!b.optimistic.del:!!(ye&&ys(b,ye)),Lt=++b.optGen;return H(b,{gen:Lt,del:!0,value:b.initialValue,prev:Ke,bytes:gr,timestamp:Ye}),mt&&b.kind==="u"&&b.emit(void 0,{...Be(Ke,Le,ye,Ge,Ye),self:!0,online:!0,removed:!0}),he(b,{del:!0,next:void 0,optimisticGen:Lt,prevalidatedBytes:gr})}let Ze;try{Ze=typeof $=="function"?$(Ke):$}catch(mt){return Promise.reject(mt)}let $e=fr(Ze,b.maxBytes);if(typeof $e=="number")return Promise.reject(ie(b,Ze,$e));let[ct,He]=$e;if(Ze=Vn(ct),b.kind==="u"&&!ze(ye,b,He))return Promise.reject(ih(b.namespace));let Pt=Be(Ke,Le,ye,Ge,Ye);if(b.validate){let mt=!1;try{mt=b.kind==="s"?b.validate(Ze,Pt):b.validate(Ze,{...Pt,self:!0,online:!0,removed:!1})}catch(Lt){return Promise.reject(Lt)}if(!mt)return Promise.reject(Oe(`state validation failed for "${b.namespace}"`))}let vt=++b.optGen;H(b,{gen:vt,del:!1,value:Ze,prev:Ke,bytes:He,timestamp:Ye}),b.kind==="s"?b.emit(Ze,Pt):b.emit(Ze,{...Pt,self:!0,online:!0,removed:!1});let yt=b.kind==="s"?"":ye,Mt=b.entries.get(yt)?.rec.sig;return he(b,{del:!1,next:Ze,...typeof $=="function"?{updater:$}:{},...Mt!==void 0?{baseSig:Mt}:{},optimisticGen:vt,prevalidatedJson:ct,prevalidatedBytes:He})},ce=(b,X,$,J,ye)=>({namespace:b,initialValue:X,requiredRoles:$,maxBytes:J,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:ye,api:null,ops:[],flushState:{phase:"idle"},lastBroadcastAt:-1/0}),we=(b,X,$)=>(X.api=$,D()||(x.set(b,X),wt.scheduleRepull()),$),ke=((b,X,$)=>{let J=`s:${b}`,ye=x.get(J);if(ye)return ye.api;let[Le,Ge,Ke]=Vy(b,X,$?.maxBytes,$?.roles,r()||!!o(),!0,"makeState","state role gating"),[Ye,Ze,$e]=pi("state handler"),ct=$?.validate,He={...ce(b,Le,Ke,Ge,$e),kind:"s",...ct?{validate:ct}:{},emit:Ze},Pt=()=>{if(He.optimistic){let yt=n();return Be(He.optimistic.prev,t(),yt,yt?[..._(yt)]:[],He.optimistic.timestamp)}let vt=He.entries.get("");return vt?De(vt.rec,vt.prev,vt.roles):null};return we(J,He,ds({get:()=>S(He),set:vt=>ae(He,!1,vt),getMeta:Pt,onChange:(vt,yt)=>Ye(vt,yt,()=>{let Mt=Pt();return Mt?[[S(He),Mt]]:[]})},["onChange"]))}),fe=((b,X,$)=>{let J=`u:${b}`,ye=x.get(J);if(ye)return ye.api;let[Le,Ge,Ke]=Vy(b,X,$?.maxBytes,$?.roles,r()||!!o(),!1,"makeUserState","user state role gating"),[Ye,Ze,$e]=pi("user state handler"),ct=$?.validate,He={...ce(b,Le,Ke,Ge,$e),kind:"u",...ct?{validate:ct}:{},emit:Ze},Pt=yt=>{let Mt=n();if(yt.length===0)return[!0,Mt||void 0];let mt=yt[0];if(!mt)return[!1,void 0];let Lt=t();if(Lt!==""&&mt===Lt||Mt!==""&&mt===Mt)return[!0,Mt||void 0];let Xt=ys(He,mt)?mt:f(mt)??mt;return[Mt!==""&&Xt===Mt,Xt]},vt=()=>{if(!He.optimistic||He.optimistic.del)return null;let yt=n();return{...Be(He.optimistic.prev,t(),yt,yt?[..._(yt)]:[],He.optimistic.timestamp),self:!0,online:!0,removed:!1}};return we(J,He,ds({get:(...yt)=>{let[Mt,mt]=Pt(yt);return Mt&&He.optimistic?He.optimistic.del?He.initialValue:He.optimistic.value:mt!==void 0?ys(He,mt)?.value??He.initialValue:He.initialValue},getAll:()=>{if(!He.snapshot){let yt={};for(let[mt,Lt]of He.entries)Lt.rec.del||(yt[mt]=Lt.value);let Mt=n();He.optimistic&&Mt&&(He.optimistic.del?delete yt[Mt]:yt[Mt]=He.optimistic.value),He.snapshot=Object.freeze(yt)}return He.snapshot},has:(...yt)=>{let[Mt,mt]=Pt(yt);return Mt&&He.optimistic?!He.optimistic.del:!!(mt!==void 0&&ys(He,mt))},set:yt=>ae(He,!1,yt),clear:()=>ae(He,!0),getMeta:(...yt)=>{let[Mt,mt]=Pt(yt);if(Mt&&He.optimistic)return vt();let Lt=mt?ys(He,mt):void 0;return Lt?Je(Lt.rec,Lt.prev,Lt.roles,!1):null},onChange:(yt,Mt)=>Ye(yt,Mt,()=>{let mt=[],Lt=n(),Xt=!1;for(let[fn,jt]of He.entries){if(He.optimistic&&Lt&&fn===Lt){Xt=!0;let vi=vt();vi&&mt.push([He.optimistic.value,vi]);continue}jt.rec.del||mt.push([jt.value,Je(jt.rec,jt.prev,jt.roles,!1)])}if(He.optimistic&&!Xt){let fn=vt();fn&&mt.push([He.optimistic.value,fn])}return mt})},["onChange"]))}),xe=b=>{if(D()||!O(b)||p(b))return;let X=n(),$=!1;for(let J of x.values())if(J.kind==="u"&&(J.flushState.phase!=="idle"||J.ops.length>0||X&&ys(J,X))){$=!0;break}if($)return(async()=>{try{let J=[];for(let Ze of x.values()){if(Ze.kind!=="u")continue;let $e=Ze.ops.length>0;if($e)for(let ct of Ze.ops)ct.urgent=!0,J.push(ct.promise.then(st,st));switch(Ze.flushState.phase){case"pacing":$e&&Ze.flushState.wake();break;case"idle":$e&&P(Ze);break;case"stepping":$e||J.push(Ze.flushState.stepPromise);break;default:_t(Ze.flushState)}}if(J.length>0){let Ze;await Promise.race([Promise.allSettled(J),new Promise($e=>{Ze=setTimeout($e,_T),Gt(Ze)})]),Ze!==void 0&&clearTimeout(Ze)}let ye=n();if(!ye||D()||!O(b)||p(b))return;let Le={},Ge=[],Ke=new Set,Ye=0;for(let Ze of x.values()){if(Ze.kind!=="u")continue;let $e=ys(Ze,ye);if(!$e)continue;let ct=nh($e.rec,!1),He=Wy(ct);Ye+He>bT||(Le[$e.rec.userId]=$e.rec.pub,Ge.push(ct),Ke.add($e.rec.sig),Ye+=He)}return Ke.size>0&&m.set(b,Ke),Ge.length>0?{ok:!0,p:Le,r:Ge}:void 0}catch{return}})()},Ce=b=>D()||!O(b)||p(b),G=async(b,X,$)=>{try{let J=!Sn(X.p)||!Array.isArray(X.r)||X.r.length>32;if(Ce(b)||J){!D()&&J&&g?.(b);return}let ye;try{({roomId:ye}=await s())}catch{return}if(Ce(b))return;let Le=X.p,Ge=f(b),Ke=[],Ye=0,Ze=Date.now();for(let $e of X.r){if(Ce(b))return;let ct=ep($e,i,ye,Le),He=ct&&ct.k==="u"?Gy(ct,sh):null;if(!He||Ge&&He.rec.userId!==Ge){g?.(b);return}let Pt=x.get(`u:${He.rec.ns}`);if(!Pt||Pt.kind!=="u"||He.bytes>Pt.maxBytes)continue;let vt=await Fe(He,Pt.requiredRoles,b);if(Ce(b))return;if(vt==="invalid"){g?.(b);return}if(vt!=="drop"){if(Ye+=vt.bytes,Ye>Qf)return;Ke.push({slot:Pt,rec:vt.rec,roles:vt.roles,bytes:vt.bytes,seenAt:Ze})}}!Ce(b)&&Ke.length>0&&w.set(b,Ke)}finally{$?.()}},ue=(b,X)=>{let $=n();if(!$||!_e||D())return;let J=[];for(let ye of x.values()){let Le=ye.entries.get(ye.kind==="s"?"":$);Le&&Le.rec.userId===$&&!X?.has(Le.rec.sig)&&se(Le.rec,ye.requiredRoles)&&J.push(Le.rec)}if(J.length!==0)if(Me())pt(b,J,void 0,!0);else for(let ye of J)te({t:"rec",r:nh(ye,!0)},b)},oe=(b,X,$)=>{if(D())return;let J=m.get(b);m.delete(b);let ye=w.get(b);if(ye){w.delete(b);let Ge=[];for(let Ke of ye)if(Ke.rec.userId===X){let Ye=me(Ke.slot,Ke.rec,Ke.roles,Ke.bytes);Ye&&Ge.push(Ye.rec)}else g?.(b);ft(Ge,b)}let Le=v.get(X);if(Le){v.delete(X);let Ge=Date.now(),Ke=[];for(let Ye of Le.values())if(Ge-Ye.seenAt<Hy&&x.get(`u:${Ye.slot.namespace}`)===Ye.slot&&se(Ye.rec,Ye.slot.requiredRoles)){let Ze=me(Ye.slot,Ye.rec,Ye.roles,Ye.bytes);Ze&&Ke.push(Ze.rec)}ft(Ke,b)}Xe(b,!0),$&&_e&&x.size>0&&(ue(b,J),wt.onPeerJoined(b,Me()))},Pe=b=>{w.delete(b),m.delete(b),T.delete(b),Xe(b,!1),wt.onPeerDisconnected(b)};return{makeState:ke,makeUserState:fe,verifyAndApplyStateRecord:async(b,X)=>!!await Ee(b,X),prepareHandshakeReady:xe,stageHandshakeUserState:G,setUserPresence:Y,onPeerJoined:oe,onPeerDisconnected:b=>{Pe(b)},onUserLeft:b=>{if(D()||h(b))return;v.delete(b);let X=Date.now();for(let $ of x.values())if($.kind==="u"){let J=$.entries.get(b);J&&ve($,b,J,X,[...J.roles])}},purgeBannedUser:b=>{if(D())return;Y(b,!1),v.delete(b);let X=n(),$=Date.now(),J=!1;for(let ye of x.values()){X&&b===X&&K(ye);let Le=ye.kind==="s"?"":b,Ge=ye.entries.get(Le);Ge&&(ye.kind==="u"||Ge.rec.userId===b)&&(ve(ye,Le,Ge,$,[]),ye.kind==="s"&&(J=!0))}J&&wt.scheduleRepull()},clearPeer:Pe,destroy:()=>{U||(U=!0,wt.destroy(),w.clear(),m.clear(),v.clear(),E.clear(),A.clear(),T.clear(),I.forEach(b=>b.resolve(!1)),I.clear(),x.forEach(b=>{K(b);let X=b.ops.splice(0),$=[];switch(b.flushState.phase){case"pacing":b.flushState.wake(),b.flushState={phase:"idle"};break;case"stepping":$=b.flushState.activeOps.splice(0);break;case"idle":break;default:_t(b.flushState)}Ie($),Ie(X),b.clearListeners()}))}}};var TT=50,$y="beforeunload",Ja=new Set,AT=Object.freeze([]),Yy=()=>Ja.forEach(i=>i()),RT=i=>(Ja.add(i),Ja.size===1&&addEventListener($y,Yy),()=>{Ja.delete(i),Ja.size||removeEventListener($y,Yy)}),CT=i=>!!(i&&typeof i=="object"&&typeof i.then=="function"),PT=(i,e,t)=>{if(i!==void 0&&!Array.isArray(i))throw Oe("use must be an array of room plugins");let n=null,s=null;for(let r of i??[]){let o=r&&typeof r=="object"?r[Qg]:void 0;if(!o)throw Oe("invalid plugin in use[]; expected roles() or scale()");if(o.kind==="roles"){if(n)throw Oe('duplicate plugin "roles" in use[]');n=o}else{if(s)throw Oe('duplicate plugin "scale" in use[]');s=o}}if(!n&&Tu.test(e))throw c0;return n?.selfAsAdmin&&X0(t)&&s0(),[n,s]},Ky=i=>i.phase==="leaving"||i.phase==="left",rh=i=>i.phase==="direct-pending"||i.phase==="virtual-upgrading",np=i=>i.phase==="virtual-only"||i.phase==="virtual-upgrading",Zy=(i,e,t,n={})=>{let{endpointIdentity:s,clientId:r,appId:o="",roomId:a="",password:l="",maxUsers:c,identity:u,maxReceiveBytes:d,onBeforeLeave:h}=n;if(c!==void 0&&!Ai(c))throw hr("maxUsers");u!==void 0&&Ou({identity:u});let[f,p]=PT(n.use,a,u),_=!!f,y=s&&!CT(s)?s:void 0,g=r??(y?y.peerId:Fu()),x=y?y.peerId:"",T="",M={phase:"active"},R=!1,w=a,m=null,v=null,A=null,E=()=>x,I=()=>T,N=()=>Ky(M),U=()=>M.phase==="active",D=()=>{A=null},O=new Set,B=[],z=C=>{let[k,Q,Ae]=pi(C);return B.push(Ae),[k,Q]},[Y,H]=z("onPeerActivated"),[K,he]=z("onPeerDeactivated"),[Me,Xe]=z("onRoomIdChanged"),[de,Ne]=z("onLeave"),[ze,Be]=z("onPeerJoin"),[De,Je]=z("onPeerLeave"),[se,ve]=z("onUserJoin"),[_e,te]=z("onUserLeave"),[re,Fe]=z("onError"),q=C=>{N()||Fe({...C,appId:o,roomId:w})},me=C=>{R||M.phase!=="active"||(R=!0,M={phase:"setup-failed"},queueMicrotask(()=>{q(C),fn()}))},le=(s?Promise.resolve(s):G0(o,g)).then(C=>(x=C.peerId,C),C=>{throw me({code:"identity-failed",message:kn(C,"endpoint identity resolution failed"),cause:C}),C});le.catch(st);let Ee=x?Promise.resolve(x):le.then(C=>C.peerId);Ee.catch(st);let at=C=>{C&&C!==w&&(w=C,Xe(C))},Ue=new Map,pt=q0(o,a,u===void 0?void 0:{identity:u},g).then(C=>(T=C.userId,N()||Te?.setUserPresence(T,!0),D(),C),C=>{throw me({code:"identity-failed",message:kn(C,"identity resolution failed"),cause:C}),C});pt.catch(st);let ft=f?.selfAsAdmin&&!Tu.test(a)?pt.then(C=>{let k=p0(a,C.userId);return N()||at(k),k}):void 0;ft?.catch(st);let W=C=>!!(C&&C.session.phase!=="direct-pending"),wt=(C,k)=>k?!!C:W(C),ge=C=>C.session.phase==="direct-active"||rh(C.session)&&C.session.verified,Ie=C=>{let k=E();return k&&C===k?I():Ue.get(C)?.userId??v?.getPeerUserId(C)??C},Se=C=>{let k=E();return k&&C===k?I()||void 0:Ue.get(C)?.userId??v?.getPeerUserId(C)},F=(C,k)=>{let Q=0;for(let[Ae,nt]of Ue)Ae!==k&&W(nt)&&Ie(Ae)===C&&Q++;return Q},j=(C,k,Q)=>{let Ae=k.emittedUserId;if(!Ae||Ae===Q){k.emittedUserId=Q,!Ae&&!N()&&Te?.setUserPresence(Q,!0);return}let nt=I(),lt=F(Ae,C)===0,At=F(Q,C)===0;k.emittedUserId=Q,N()||(lt&&(!nt||Ae!==nt)&&(te({userId:Ae,peerId:C}),Te?.setUserPresence(Ae,!1),Te?.onUserLeft(Ae)),At&&(!nt||Q!==nt)&&(Te?.setUserPresence(Q,!0),Te?.onPeerJoined(C,Q,P(C)),ve({userId:Q,peerId:C,roles:Pe(C)})))},ie=(C,k)=>{if(!k)return;let Q=Ue.get(C);!Q||ge(Q)||Q.userId!==k&&(Q.userId=k,D(),W(Q)&&j(C,Q,k))},P=C=>Ue.get(C)?.session.phase==="direct-active",S=C=>W(Ue.get(C)),V=C=>Ue.has(C),ae=(C,k=!1)=>{let Q=Ue.get(C)?.session;if(!(!Q||Q.phase==="virtual-only"))return Q.phase==="direct-active"||k?Q.peer:void 0},ce=(C=!1)=>{let k=[];for(let[Q,Ae]of Ue)wt(Ae,C)&&k.push(Q);return k},we=(C=!0)=>{let k=[];for(let Q of Ue.keys()){let Ae=ae(Q,!C);Ae&&k.push([Q,Ae])}return k},ke=(C=!0)=>we(C).map(k=>k[0]),fe=(C,k)=>{switch(delete k.deferredReady,k.session.phase){case"virtual-upgrading":k.session={phase:"virtual-only",virtual:k.session.virtual},D();return;case"direct-pending":case"direct-active":Ue.delete(C),D();return;case"virtual-only":return;default:_t(k.session)}},xe=(C,k)=>{let Q=[];for(let[Ae,nt]of Ue)wt(nt,k)&&Ie(Ae)===C&&Q.push(Ae);return Q},Ce=C=>{let k=xe(C,!1);return k.length?k:xe(C,!0)},G=(C,k=!1)=>{if(!C)return;let Q=[],Ae=new Set,nt=lt=>{Ae.has(lt)||(Ae.add(lt),Q.push(lt))};for(let lt of Array.isArray(C)?C:[C])if(wt(Ue.get(lt),k))nt(lt);else{let At=xe(lt,k);At.length?At.forEach(nt):nt(lt)}return Q},ue=(C,k=!1)=>wt(Ue.get(C),k)?C:xe(C,k).sort((Q,Ae)=>{let nt=P(Q);return nt!==P(Ae)?nt?-1:1:Ri(Q,Ae)})[0],oe=C=>!!(C&&m?.isPeerBanned(C)),Pe=(C=E())=>m?.getPeerRoles(C)??AT,Te=null,Re=(C,k,Q)=>{if(N())return;let Ae=I();Q&&(!Ae||k!==Ae)&&Te?.setUserPresence(k,!0),Te?.onPeerJoined(C,k,P(C));let nt=Pe(C);Be({peerId:C,userId:k,roles:nt}),Q&&(!Ae||k!==Ae)&&ve({userId:k,peerId:C,roles:nt})},qe=(C,k,Q,Ae)=>{if(!k)return;let nt=I();Te?.onPeerDisconnected(C),he(C),N()||(Je({peerId:C,userId:Ae}),Q&&(!nt||Ae!==nt)&&(te({userId:Ae,peerId:C}),Te?.setUserPresence(Ae,!1),Te?.onUserLeft(Ae)))},ut=st,b=(C,k)=>{let Q=G(C);return(Q?Array.isArray(Q)?Q:[Q]:ce(!1)).flatMap(Ae=>S(Ae)?[Promise.resolve(k(Ae,ae(Ae,!1)))]:(i0(Ae),[]))},X=C=>{let k=!1,Q=()=>{Ae()},Ae=fy(C,40,150,()=>{k=!0,O.delete(Q)});k||O.add(Q)},$=(C,k,Q)=>{let Ae=ae(C,!0);Ae&&(!k||Ae===k||Q===ii)&&Xs.send("",{target:C}).catch(st),Xt(C,k,Q)},J=(C,k)=>{k!==ii&&q({code:"peer-error",peerId:C,message:kn(k,"peer error"),cause:k})},ye=(C,k)=>{V(C)&&J(C,k),$(C,void 0,k)},Le=Oy({iterate:b,isActive:S,onPeerError:ye,preparePeer:C=>{let k=ae(C,!1);return k?Promise.resolve(k):v?v.prepareMediaPeer(C):Promise.reject(po)},getPeerUserId:Ie,onPeerMediaPinChange:(C,k)=>{v?.setPeerMediaPinned(C,k)}}),Ge=(C,k)=>{let Q=Ue.get(C)?.session;if(Q)switch(Q.phase){case"direct-active":return Q.transport;case"direct-pending":return k?Q.transport:void 0;case"virtual-upgrading":return k?Q.transport:Q.virtual;case"virtual-only":return Q.virtual;default:return _t(Q)}},{makeAction:Ke,makeInternalAction:Ye,makeInternalRequestAction:Ze,handleData:$e,clearPeer:ct,clearListeners:He}=Cy({getPeerIds:ce,canReceiveFromPeer:(C,k)=>!oe(C)&&(S(C)||Qe.canReceiveFromPeer(C,k)),onPeerError:ye,getTransport:Ge,broadcastInline:(C,k,Q)=>v?v.broadcastInline(C,k,Q):!1,registerActionAuthority:(C,k)=>{if(!m)throw La("action role gating");v?.registerActionAuthority(C,k)},getLocalActionCert:(C,k)=>m?m.getLocalActionCert(C,k):Promise.resolve(null),authorizePeerAction:(C,k,Q)=>m?m.authorizePeerAction(C,k,Q):!1,getPeerRoles:C=>Pe(C),getPeerUserId:Ie,resolveSendTarget:G,resolveRequestTarget:ue,onUnknownType:C=>{C==="@_state"&&!N()&&Mt()},...d===void 0?{}:{maxReceiveBytes:d}}),Pt=async()=>(await qt,[await pt,await m?.getAuthorityInfo()]),[vt,yt]=ka(512,8),Mt=()=>{if(!Te){let C=qy({appId:o,getRoomId:()=>w,getSelfId:E,getLocalUserId:I,ensureReady:async()=>{let[k,Q]=await Pt();return{selfId:E(),user:k,roomId:Q?.roomId??w}},hasRolesPlugin:()=>_,getRolesProvider:()=>m,getScaleProvider:()=>v,isPeerActive:S,isPeerPendingHandshake:k=>!!(Qe.getPeer(k)&&!P(k)),isDirectPeer:P,getDirectPeerIds:()=>ke(!0),isUserOnline:k=>{let Q=I();return!!(Q&&k===Q||F(k)>0)},getKnownPeerUserId:Se,isPeerBanned:k=>!!(k&&oe(k)),getPeerRoles:k=>Pe(k),makeInternalAction:Ye,onInvalidRecord:k=>{let Q=E();!k||k===Q||vt(k)&&(yt(k),ye(k,Eu("excessive invalid state records")))}});if(N())C.destroy();else{T&&C.setUserPresence(T,!0);for(let[k,Q]of Ue)W(Q)&&C.setUserPresence(Ie(k),!0)}Te=C}return Te},mt=C=>{let k=Ue.get(C);if(!k)return[!1,!1,Ie(C),void 0];let Q=W(k),Ae=k.emittedUserId??k.userId??v?.getPeerUserId(C)??C,nt=k.session.phase==="virtual-only"?void 0:k.session.peer,lt=np(k.session)?k.session.virtual:null;Ue.delete(C),lt?.close?.();let At=Q&&F(Ae,C)===0;return Q&&D(),[Q,At,Ae,nt]},Lt=(C,k)=>{Te?.clearPeer(C),ct(C,k),Le.clearPeer(C)},Xt=(C,k,Q)=>{let Ae=Q===void 0?po:$n(Q,Wi),nt=Ae===ii,lt=ae(C,!0);if(k){if(lt!==k)if(nt){if(v?.markPeerBanned(C),!V(C))return}else return}else if(!V(C)){nt&&v?.markPeerBanned(C);return}let At=Ue.get(C);if(!nt&&lt&&At?.session.phase==="virtual-upgrading"){We(C,Ae),Te?.clearPeer(C),fe(C,At),lt.destroy(),v?.removeDirectPeer(C,lt,Ae),e(C,!1);return}nt&&v?.markPeerBanned(C),We(C,Ae),Lt(C,Ae);let[xt,Zt,Mn,$t]=mt(C);qe(C,xt,Zt,Mn),$t?((nt||Q===go)&&!N()?X($t):$t.destroy(),v?.removeDirectPeer(C,$t,Ae),e(C,!nt&&Q!==go)):xt&&v?.removeDirectPeer(C,void 0,Ae)},fn=()=>{if(Ky(M))return M.promise;let{promise:C,resolve:k,reject:Q}=Promise.withResolvers();return M={phase:"leaving",promise:C},(async()=>{h?.(),L.clear();for(let At of ce(!0))Qe.clearPeer(At,cf);Ne();let Ae=v?ke(!1).filter(At=>{let xt=Ue.get(At)?.session;return xt&&xt.phase!=="virtual-only"&&xt.transport.isOpen}):void 0,nt=Ue.size>0&&(!Ae||Ae.length>0),lt=new AbortController;nt&&Xs.send("",{...Ae?{target:Ae}:{},signal:lt.signal}).catch(st),v&&await v.announceLeave(),nt&&await new Promise(At=>{setTimeout(At,TT)}),lt.abort();try{v?.destroy();for(let xt of O)xt();O.clear();let At=ce(!0);for(let xt of At){let Zt=Ue.get(xt);if(!Zt)continue;let Mn=Zt.session.phase==="virtual-only"?null:Zt.session.peer,$t=np(Zt.session)?Zt.session.virtual:null;Ue.delete(xt),Mn?.destroy(),$t?.close?.()}Ue.clear(),D();for(let xt of At)Lt(xt,cf)}finally{M={phase:"left",promise:C};for(let At of[...B,Le.clearListeners,He,()=>Te?.destroy()])At();try{ut()}finally{t()}}})().then(k,Q),C},jt=Ze("ping");jt.onRequest(()=>"");let vi=Ye("signal"),xr=Ye("stream",{maxPayloadBytes:65536}),Xs=Ye("leave",{sendToPending:!0,receiveWhilePending:!0}),Pi=Ye("hsdata",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),Ii=Ye("hsready",{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),L=new Map,Z=hn(256),be=(C=!1,k)=>{let Q=new Set([I()]);for(let[Ae,nt]of Ue)W(nt)&&Q.add(Ie(Ae));if(C)for(let[Ae,nt]of L)Ae!==k&&Q.add(nt);return Q},ee=(C,k=!1)=>{if(c===void 0||S(C))return!1;let Q=be(k,C),Ae=Ue.get(C)?.userId??v?.getPeerUserId(C)??Z.get(C)??C;return!Q.has(Ae)&&Q.size>=c},pe=C=>{let k=Ue.get(C)?.userId??v?.getPeerUserId(C)??Z.get(C);return!oe(E())&&!oe(C)&&!(k!==void 0&&ee(C,!0))},Ve=(C,k,Q)=>{if(ae(C,!0)!==k)return;let Ae=Q===ks,nt=Ae?ii:go;if(Ae)v?.markPeerBanned(C);else{let At=Ue.get(C)?.userId??v?.getPeerUserId(C);At&&Z.set(C,At)}let lt=Ae?m?.getBanReason(Ie(C))??m?.getBanReason(C):void 0;Qe.clearPeer(C,nt),Te?.clearPeer(C),L.delete(C),Ii.send({ok:!1,err:Q,...lt!==void 0?{reason:lt}:{}},{target:C}).catch(st).finally(()=>{ae(C,!0)===k&&Xt(C,k,nt)})},rt=(C,k)=>oe(C)?(Ve(C,k,ks),!1):c===void 0||S(C)?!0:ee(C,!0)?(Ve(C,k,mo),!1):(L.set(C,Ie(C)),!0),We=(C,k)=>{Qe.clearPeer(C,k),L.delete(C)},et=(C,k)=>{if(C&&typeof C=="object"&&C.ok===!0){if(Qe.getPeer(k)&&!P(k)&&!oe(k)&&!ee(k)){Mt().stageHandshakeUserState(k,C,()=>{!N()&&Qe.getPeer(k)&&an("",k)});return}an("",k);return}an(C,k)},dt=(C,k,Q)=>{if(Q&&ae(C,!0)!==Q)return;let Ae=Ue.get(C);if(!Ae||!rh(Ae.session))return;if(Ae.userId=k.userId,D(),oe(C)||oe(k.userId))throw v?.markPeerBanned(C),ii;let nt=Ae.deferredReady;delete Ae.deferredReady,Ae.session={...Ae.session,verified:!0},v?.setPeerSignPublicKey(C,k.peerPubKey),nt!==void 0&&queueMicrotask(()=>{let lt=Ue.get(C);lt&&ge(lt)&&(!Q||ae(C,!0)===Q)&&et(nt,C)})},bt={get selfId(){return E()},appId:o,initialRoomId:a,password:l,...c===void 0?{}:{maxUsers:c},getRoomId:()=>w,setEffectiveRoomId:at,getLocalEndpointIdentity:()=>le,getLocalUserIdentity:()=>pt,getPeerUserId:Ie,getKnownPeerUserId:Se,getUserPeerIds:Ce,setPeerUserId:ie,getActivePeerIds:()=>ce(!1),getDirectActivePeerIds:()=>ke(!0),getAllPeerIds:()=>ce(!0),isPeerActive:S,getPeerHandle:ae,kickPeer:(C,k)=>$(C,void 0,k),emitError:q,makeInternalAction:Ye,deliverRawData:(C,k)=>{oe(C)||$e(C,k)},getRolesProvider:()=>m,getScaleProvider:()=>v,activateVirtualPeer:(C,k)=>{if(!U()||oe(C)||ee(C,!0))return k.close?.(),!1;if(P(C))return k.close?.(),!0;let Q=Ue.get(C),Ae=W(Q),nt=Q?.userId??v?.getPeerUserId(C)??C,lt=!Ae&&F(nt,C)===0;if(!Q)Ue.set(C,{session:{phase:"virtual-only",virtual:k},userId:nt,emittedUserId:nt});else switch(Q.userId=nt,Q.session.phase){case"virtual-only":Q.session.virtual!==k&&Q.session.virtual.close?.(),Q.session={phase:"virtual-only",virtual:k};break;case"virtual-upgrading":Q.session.virtual!==k&&Q.session.virtual.close?.(),Q.session={...Q.session,virtual:k};break;case"direct-pending":Q.session={phase:"virtual-upgrading",virtual:k,peer:Q.session.peer,transport:Q.session.transport,verified:Q.session.verified},Q.emittedUserId=nt;break;case"direct-active":break;default:_t(Q.session)}return D(),Ae||Re(C,nt,lt),!0},deactivateVirtualPeer:(C,k)=>{if(P(C))return;let Q=Ue.get(C);if(!Q||!np(Q.session))return;let Ae=$n(k,Wi),nt=Q.emittedUserId??Q.userId??v?.getPeerUserId(C)??C,lt=Q.session.virtual;Q.session.phase==="virtual-upgrading"?(Q.session={phase:"direct-pending",peer:Q.session.peer,transport:Q.session.transport,verified:Q.session.verified},delete Q.emittedUserId):Ue.delete(C),lt.close?.();let At=F(nt,C)===0;D(),V(C)||Lt(C,Ae),qe(C,!0,At,nt)},purgeBannedUserState:C=>{Te?.purgeBannedUser(C)},onRolesChanged:D,onPeerActivated:(C,k)=>Y(C,k,()=>we(!0)),onPeerDeactivated:K,onRoomIdChanged:Me,onLeave:de},Dt=Ny({endpointIdentityP:le,appId:o,roomId:ft??a,getUserIdentity:()=>pt,onVerified:dt}),Qe=Uy({selfIdP:Ee,onPeerHandshake:Dt.run,onHandshakeError:(C,k)=>{k===ii||oe(C)||q({code:"handshake-failed",peerId:C,message:kn(k,"handshake failed"),cause:k})},deferResponderReady:c!==void 0,sendHandshakeData:(C,k,Q)=>Pi.send(C,{target:k,...Q===void 0?{}:{metadata:Q}}),sendHandshakeReady:(C,k)=>Ii.send(C,{target:k}),onLocalHandshakePassed:(C,k)=>oe(C)?(Ve(C,k,ks),!1):ee(C)?(Ve(C,k,mo),!1):!0,acquireAdmissionSlot:(C,k)=>ae(C,!0)!==k||N()?!1:rt(C,k),beforeSendHandshakeReady:(C,k)=>ae(C,!0)===k&&!oe(C)&&Te?Te.prepareHandshakeReady(C):void 0,onActivate:(C,k)=>{if(oe(C)){L.delete(C),$(C,k,ii);return}if(ee(C)){Ve(C,k,mo);return}let Q=Ue.get(C);if(L.delete(C),!Q||!rh(Q.session)||Q.session.peer!==k)return;let Ae=Q.session.phase==="virtual-upgrading",nt=Q.session.phase==="virtual-upgrading"?Q.session.virtual:null,lt=Q.userId??C;Q.userId=lt,delete Q.deferredReady;let At=!Ae&&F(lt,C)===0;Q.session={phase:"direct-active",peer:k,transport:Q.session.transport},nt?.close?.(),D(),v?.addDirectPeer(C,k),H(C,k),k.setHandlers({signal:xt=>{ae(C,!1)===k&&vi.send(xt,{target:C}).catch(st)}}),Ae?(j(C,Q,lt),Te?.onPeerJoined(C,lt,!0)):(Q.emittedUserId=lt,Re(C,lt,At))},onFailure:(C,k,Q)=>{if(L.delete(C),Q===ii){Ve(C,k,ks);return}$(C,k,Q)}}),Nt,nn,Vt=null;if(f)try{let C=f.setup(bt,ft);m=C.provider,Nt=C.api}catch(C){Vt={error:C},me({code:"plugin-failed",plugin:"roles",message:kn(C,"roles setup failed"),cause:C})}if(p&&!Vt)try{let C=p.setup(bt);v=C.provider,nn=C.api}catch(C){Vt={error:C},me({code:"plugin-failed",plugin:"scale",message:kn(C,"scale setup failed"),cause:C})}let qt=Vt?Promise.reject(Vt.error):en([le,pt,...ft?[ft]:[]]).then(st);qt.catch(st),v&&!Vt&&Mt();let an=(C,k)=>{if(!N()){if(C&&typeof C=="object"&&C.ok===!1){if(!Qe.getPeer(k)||P(k))return;if(C.err==="room full"){Qe.clearPeer(k,go),q({code:"room-full",peerId:k,message:mo}),Xt(k,ae(k,!0),go);return}if(C.err==="peer banned"){let Q=typeof C.reason=="string"&&C.reason.length<=512?C.reason:void 0;Qe.clearPeer(k,ii),q(o0(Q,k)),$(k,ae(k,!0),ii);return}}Qe.receiveReady(k)}};vi.onMessage((C,{peerId:k})=>{ae(k,!1)?.signal(C)}),xr.onMessage((C,{peerId:k})=>{Le.receiveStreamMeta(C,k)}),Xs.onMessage((C,{peerId:k})=>Xt(k,void 0,a0)),Pi.onMessage((C,{peerId:k,metadata:Q})=>{N()||Qe.receiveData(C,k,Q)}),Ii.onMessage((C,{peerId:k})=>{if(N())return;let Q=Ue.get(k);if(!Q||!ge(Q)){Q&&rh(Q.session)&&!Q.session.verified&&Qe.getPeer(k)&&(Q.deferredReady=C);return}et(C,k)}),i((C,k)=>{if(!U()){C.destroy();return}if(!pe(k)){C.destroy();return}let Q=Ue.get(k);if(Q)switch(Q.session.phase){case"virtual-only":Te?.clearPeer(k);break;case"direct-pending":case"virtual-upgrading":{let lt=Q.session.peer;if(lt===C)return;let At=Oe("peer replaced");lt.destroy(),We(k,At),Te?.clearPeer(k);let xt=Ue.get(k);xt&&ae(k,!0)===lt&&fe(k,xt);break}case"direct-active":{let lt=Q.session.peer;if(lt===C)return;let At=Oe("peer replaced");lt.destroy(),We(k,At);let[xt,Zt,Mn]=mt(k);Lt(k,At),qe(k,xt,Zt,Mn),v?.removeDirectPeer(k,lt,At);break}default:_t(Q.session)}let Ae=py(C,()=>{let lt=Ue.get(k)?.session;return!!(lt&&lt.phase!=="virtual-only"&&lt.transport===Ae)}),nt=Ue.get(k);nt?.session.phase==="virtual-only"?(delete nt.deferredReady,nt.session={phase:"virtual-upgrading",virtual:nt.session.virtual,peer:C,transport:Ae,verified:!1}):Ue.set(k,{session:{phase:"direct-pending",peer:C,transport:Ae,verified:!1}}),Qe.addPeer(k,C),C.setHandlers({data:lt=>{ae(k,!0)===C&&!oe(k)&&(v?.handleFrame(k,lt)||$e(k,lt))},stream:lt=>{oe(k)||Le.receiveRemoteStream(k,lt)},close:()=>Xt(k,C,po),error:lt=>{mi("peer",lt),ae(k,!0)===C&&J(k,lt),Xt(k,C,lt)}}),Qe.start(k,C)}),l0&&(ut=RT(()=>{fn().catch(st)}));let ht={ready:qt,makeAction:Ke,makeState:((C,k,Q)=>Mt().makeState(C,k,Q)),makeUserState:((C,k,Q)=>Mt().makeUserState(C,k,Q)),leave:fn,ping:async C=>{let k=Date.now();return await jt.request("",{target:C}),Date.now()-k},getSelf:async()=>{let[C,k]=await Pt();return{peerId:E(),userId:C.userId,identityPersistence:C.persistence??"none",roomId:k?.roomId??w,baseRoomId:k?.baseRoomId??a,isAdmin:k?.isAdmin??!1,roles:k?.roles??[]}},getPeers:()=>Su(ce(!1).map(C=>{let k=ae(C,!1),Q=!!k;return[C,{userId:Ie(C),connection:k?k.connection:null,direct:Q,hops:Q?1:v?.getRoute(C)?.hops??2,roles:[...Pe(C)]}]})),getUsers:()=>{if(A)return A;let C=I(),k={};for(let Ae of ce(!1)){let nt=Ie(Ae);C&&nt===C||(k[nt]??={peerIds:[],roles:Pe(nt)}).peerIds.push(Ae)}let Q={};for(let[Ae,nt]of yo(k))Q[Ae]=Object.freeze({peerIds:Object.freeze(nt.peerIds),roles:Object.isFrozen(nt.roles)?nt.roles:Object.freeze([...nt.roles])});return A=Object.freeze(Q),A},addStream:(C,k={})=>Le.addStream(C,k,xr.send),removeStream:(C,k={})=>{Le.removeStream(C,k.target)},replaceTrack:(C,k,Q={})=>Le.replaceTrack(C,k,Q.target),...Nt,...nn,onPeerJoin:(C,k)=>ze(C,k,()=>ce(!1).map(Q=>[{peerId:Q,userId:Ie(Q),roles:[...Pe(Q)]}])),onPeerLeave:De,onUserJoin:(C,k)=>se(C,k,()=>{let Q=I(),Ae=[],nt=new Set;for(let lt of ce(!1)){let At=Ie(lt);(!Q||At!==Q)&&!nt.has(At)&&(nt.add(At),Ae.push([{userId:At,peerId:lt,roles:[...Pe(lt)]}]))}return Ae}),onUserLeave:_e,onPeerStream:Le.onPeerStream,onError:re};return ds(ht,["onPeerJoin","onPeerLeave","onUserJoin","onUserLeave","onPeerStream","onError",...Nt?["onRoleChange"]:[]]),[ht,{localEndpointP:le,effectiveRoomIdP:ft,hasSetupFailed:()=>R,getScaleProvider:()=>v,setOnScaleTargetsChanged:C=>{v?.setOnTargetsChanged(C)},canConnectPeer:pe,emitError:C=>{N()||Fe(C)}}]};var ip=5333,IT=[233,533,1333],LT=(i,e)=>{let t={...i};for(let[n,s]of yo(e))s!==void 0&&(t[n]=s);return t},sp=(i,e)=>{let t=i.get(e);return t||(t=new Map,i.set(e,t)),t},Jy=({defaultConfig:i,init:e,subscribe:t,announce:n})=>{let s=Fu(),r=new Map;return((o,a,...l)=>{if(!o)throw Oe("config map required");if(l.length>0&&l[0]!==void 0)throw Oe("joinRoom takes 2 arguments; register error listeners via room.onError(fn)");let c=i?LT(i,o):o,{appId:u}=c;if(!u)throw bu("appId");if(!a)throw bu("roomId");if(c.maxReceiveBytes!==void 0&&!Ai(c.maxReceiveBytes))throw hr("maxReceiveBytes");if(c.maxUsers!==void 0&&!Ai(c.maxUsers))throw hr("maxUsers");Ou(c);let d=r.get(u)?.get(a);if(d?.phase==="occupied")throw Oe(`already joined room "${a}" for appId "${u}"`);d?.phase==="leaving"&&d.finalizeCleanup();let h={phase:"active"},f="unconfirmed",p=a,_,y=st,g=st,x=st,T=()=>h.phase!=="active",M=new Map,R=[],w=U=>Na(di,u,U),m=U=>{let D=r.get(u);if(!D)return;let O=D.get(a);if(O&&U(O)&&D.delete(a),p!==a){let B=D.get(p);B&&U(B)&&D.delete(p)}D.size===0&&r.delete(u)},v=()=>{if(h.phase!=="left"){h={phase:"left",relaysStopped:!1},y=st,m(U=>U.phase==="occupied"&&U.room===I||U.phase==="leaving"&&U.finalizeCleanup===v);for(let U of M.values())U.connectedPeer&&!U.connectedPeer.isDead&&U.connectedPeer.destroy(),U.answeringPeer&&!U.answeringPeer.isDead&&U.answeringPeer.destroy(),qi(U),Ya(U),U.connection={phase:"disconnected"};M.clear(),x()}},A=U=>{for(let D of U)D.announce.phase==="active"&&(D.announce.timer=Bt(D.announce.timer))},E=[],[I,N]=Zy(U=>{y=U},(U,D=!0)=>{if(h.phase==="left")return;let O=M.get(U);O?.connectedPeer&&Yf(O,O.connectedPeer),gi(M),D&&g()},v,{clientId:s,appId:u,roomId:a,...c.password===void 0?{}:{password:c.password},...c.maxUsers===void 0?{}:{maxUsers:c.maxUsers},...c.use===void 0?{}:{use:c.use},...c.identity===void 0?{}:{identity:c.identity},...c.maxReceiveBytes===void 0?{}:{maxReceiveBytes:c.maxReceiveBytes},onBeforeLeave:()=>{h.phase==="active"&&(h={phase:"leaving-flush"}),A(E);let U=sp(r,u),D={phase:"leaving",finalizeCleanup:v},O=U.get(a);if((!O||O.phase!=="occupied"||O.room===I)&&U.set(a,D),p!==a){let B=U.get(p);(!B||B.phase!=="occupied"||B.room===I)&&U.set(p,D)}}});try{let U=N.localEndpointP.then(ge=>ge.peerId);U.catch(st);let D=ge=>{h.phase!=="left"&&N.emitError(ge)},O={config:c,appId:u,roomId:a,peerId:""},B=N.effectiveRoomIdP?.then(ge=>{if(p=ge,O.roomId=ge,ge!==a&&h.phase==="active"){let Ie=sp(r,u),Se=Ie.get(ge);Se?.phase==="leaving"&&Se.finalizeCleanup(),Ie.has(ge)||Ie.set(ge,{phase:"occupied",room:I})}return ge});B?.catch(st);let z=ge=>{let Ie=B?B.then(ge):ge(a);return Ie.catch(st),Ie},Y=z(ge=>Fa(w(ge))),H=en([B??Promise.resolve(a),U]).then(([ge,Ie])=>(_=Ie,O.peerId=Ie,Fa(Na(w(ge),Ie))));H.catch(st);let K=z(ge=>_0(c.password??"",u,ge)),he=ge=>async(Ie,Se,F)=>({type:Ie.type,sdp:await ge(K,Ie.sdp,by(Ie.type,Se,F))}),Me=he(w0),Xe=he(M0),de=!1,Ne=!1,{checkout:ze,getOffers:Be,claimLeased:De,reclaimLeased:Je,destroy:se}=Ey(()=>Kf(!0,c)),ve=async(ge,Ie,Se)=>{let F=await ge.getOffer();if(!F||F.type!=="offer")throw Oe("failed to get offer for peer");return(await Xe(F,Ie,Se)).sdp},_e=(ge,Ie)=>{if(T()){ge.destroy();return}let Se=Eo(M,Ie);if(Se.connectedPeer&&Se.connectedPeer!==ge){if($f(Se.connectedPeer)!=="stale"){ge.destroy();return}$a(Se)}Sy(Se,ge),y(ge,Ie),qi(Se),ge.isDead&&Se.connectedPeer===ge&&(Yf(Se,ge),gi(M))},te=!!c.passive,re=st,Fe=st;g=()=>{re(),!(te||!de||Ne)&&(Ne=!0,queueMicrotask(()=>{Ne=!1,h.phase==="active"&&Fe()}))};let q=(ge,Ie)=>{if(h.phase==="left")return;let Se=M.get(Ie);Se?.connectedPeer===ge&&($a(Se),gi(M),g())},{handleMessage:me,dialPeer:le}=My({appId:u,getRoomId:()=>p,config:c,peerStates:M,getRootTopicPlaintext:()=>w(p),rootTopicP:Y,selfTopicP:H,toPlain:Me,toCipher:Xe,isLeaving:T,onError:D,checkoutOffers:ze,claimLeasedOffer:De,reclaimLeasedOffer:Je,encryptOffer:ve,initPeer:Kf,connectPeer:_e,disconnectPeer:q,announceIntervals:R,announceIntervalMs:ip,getSelfIdNow:()=>_,selfIdP:U,onPeerDiscovered:ge=>{N.canConnectPeer(ge)&&N.getScaleProvider()?.notePeerDiscovered(ge)&&re()},shouldConnectPeer:(ge,Ie)=>N.canConnectPeer(ge)&&(N.getScaleProvider()?.shouldConnectPeer(ge,Ie)??!0)});re=()=>{let ge=N.getScaleProvider();if(!(T()||te||!ge))for(let Ie of ge.getTargetNeighbors())le(Ie)};let Ee=e(c);E=(Array.isArray(Ee)?Ee:[Ee]).map(ge=>{let Ie=Promise.resolve(ge);return Ie.catch(st),{rawItem:ge,relayP:Ie,leaseReleased:!1,subscription:{phase:"booting"},announce:{phase:"waiting"},gen:0,intervalMs:ip,attempts:0,errors:0,initial:"pending"}});let at=ge=>{ge.leaseReleased||(ge.leaseReleased=!0,iy(ge.rawItem))};x=()=>{if(!(h.phase==="left"&&h.relaysStopped)){h={phase:"left",relaysStopped:!0},A(E);for(let ge of E){let Ie=ge.subscription;ge.subscription={phase:"closed"},ge.gen+=1,ge.announce={phase:"closed"},Ie.phase==="subscribed"&&Ie.unsub(),Ie.phase!=="subscribing"&&at(ge)}se()}};let Ue=E.length,pt=ge=>{f==="error-reported"||N.hasSetupFailed()||T()||(f="error-reported",queueMicrotask(()=>{!T()&&!N.hasSetupFailed()&&D({code:"relay-failed",message:kn(ge,"all signaling relays failed"),appId:u,roomId:p,...ge!==void 0?{cause:ge}:{}})}))},ft=ge=>{f==="unconfirmed"&&Ue>0&&E.every(Ie=>Ie.subscription.phase==="boot-failed")&&pt(ge)},W=(ge,Ie)=>{switch(ge.subscription.phase){case"booting":case"subscribing":ge.subscription={phase:"boot-failed"},ft(Ie);return;case"subscribed":case"closed":case"boot-failed":return;default:_t(ge.subscription)}};E.forEach(ge=>{let Ie=ge.relayP[ur];typeof Ie=="function"&&Ie().then(Se=>{Se&&W(ge,Se)})});let wt=E.map(async(ge,Ie)=>{let Se,F;try{[Se,F]=await en([Y,H])}catch{return ge.subscription={phase:"closed"},at(ge),st}if(T())return ge.subscription={phase:"closed"},at(ge),st;let j;try{j=await ge.relayP}catch(ie){return W(ge,ie),at(ge),st}if(T())return ge.subscription={phase:"closed"},at(ge),st;ge.subscription={phase:"subscribing"};try{let ie=await t(j,Se,F,me(Ie),S=>U.then(V=>Be(S,(ae,ce)=>ve(ae,V,ce))),O),P=S=>S.subscription.phase==="closed";return T()||P(ge)?(ie(),ge.subscription={phase:"closed"},at(ge),st):(ge.subscription={phase:"subscribed",unsub:ie},f==="unconfirmed"&&(f="healthy"),ie)}catch(ie){return ge.subscription={phase:"boot-failed"},at(ge),ft(ie),st}});return te||en([Y,H]).then(([ge,Ie])=>{if(T())return;let Se=(j,ie)=>!T()&&j.announce.phase==="active"&&j.gen===ie,F=async(j,ie,P,S)=>{if(!Se(ie,S))return;let V,ae=ie.initial==="pending";try{V=await n(j,ge,Ie,O),ie.errors=0,ae&&(ie.initial="succeeded")}catch(xe){if(T()||ie.announce.phase==="closed")return;if(ie.errors===0&&c.relayConfig?.warnOnRelayFailure!==!1&&ni(`announce failed - ${kn(xe,"")}`),ie.errors+=1,ae){ie.initial="failed";let Ce=E.some(ue=>ue.initial==="succeeded"),G=Ue>0&&E.every(ue=>ue.subscription.phase==="boot-failed"||ue.announce.phase!=="waiting"&&ue.initial!=="pending");!Ce&&G&&pt(xe)}}if(!Se(ie,S))return;if(typeof V=="number")R[P]=V,ie.intervalMs=V;else if(typeof V=="object"&&V!==null){if("stopAnnouncing"in V){ie.announce={phase:"closed"};return}ie.intervalMs=V.nextAnnounceMs,de||=V.reannounceOnDisconnect===!0}let ce=ie.attempts++,we=IT[ce]??(ce===3&&typeof V=="object"?ip:void 0),ke=typeof we=="number"?Math.min(ie.intervalMs,we):ie.intervalMs,fe=setTimeout(()=>{ie.announce.phase==="active"&&ie.announce.timer===fe&&(ie.announce.timer=null),F(j,ie,P,S)},ke);Gt(fe),ie.announce.phase==="active"?ie.announce.timer=fe:clearTimeout(fe)};Fe=()=>{A(E),E.forEach((j,ie)=>{if(j.subscription.phase!=="subscribed"||j.announce.phase==="closed")return;let P=++j.gen;j.attempts=0,j.announce={phase:"active",timer:null},j.relayP.then(S=>{S&&Se(j,P)&&F(S,j,ie,P)},st)})},wt.forEach((j,ie)=>{let P=E[ie];P&&j.then(S=>{if(T()||S===st||P.announce.phase!=="waiting")return;let{gen:V}=P;P.announce={phase:"active",timer:null},P.relayP.then(ae=>{ae&&Se(P,V)&&F(ae,P,ie,V)},st)},st)})},st),N.setOnScaleTargetsChanged(ge=>{if(!T()&&!te)for(let Ie of ge)le(Ie)}),sp(r,u).set(a,{phase:"occupied",room:I}),I}catch(U){throw h={phase:"left",relaysStopped:!1},x(),I.leave().catch(st),U}})};var DT=6e4,oh=(i,e,t,n)=>({kind:e,appId:i.appId,roomId:i.roomId,rootTopic:t,selfTopic:n,peerId:i.peerId}),rp=({defaultConfig:i,steadyAnnounceIntervalMs:e=DT,reannounceOnDisconnect:t=!0,init:n,subscribeTopic:s,publishTopic:r})=>Jy({...i===void 0?{}:{defaultConfig:i},init:n,subscribe:async(o,a,l,c,u,d)=>{let h=!1,f=(g,x)=>{if(!h)try{Promise.resolve(r(o,g,x,oh(d,"signal",a,l))).catch(st)}catch{}},p=(g,x)=>{if(!h)return c(g,x,f)},_=await s(o,l,p,oh(d,"self",a,l)),y;try{y=await s(o,a,p,oh(d,"root",a,l))}catch(g){throw h=!0,_(),g}return()=>{h||(h=!0,_(),y())}},announce:async(o,a,l,c)=>{let u=await r(o,a,{peerId:c.peerId},oh(c,"announce",a,l));return typeof u=="number"?u:typeof u=="object"&&u!==null?"stopAnnouncing"in u?u:{nextAnnounceMs:u.nextAnnounceMs??e,reannounceOnDisconnect:u.reannounceOnDisconnect??t}:{nextAnnounceMs:e,reannounceOnDisconnect:t}}});var hp=Object.freeze,Hs=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,Qa=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,av=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,cv=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,UT=hp({p:Hs,n:Qa,h:1n,a:0n,b:7n,Gx:av,Gy:cv}),Ci=32,jy=i=>i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&i.BYTES_PER_ELEMENT===1,si=(i,e,t="")=>{if(jy(i)&&(e===void 0||i.length===e))return i;let n=jy(i),s=e!==void 0?` of length ${e}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=(t?`"${t}" `:"")+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)},Qy=(i,e)=>{if(typeof i!="boolean")throw new TypeError(`"${e}" expected boolean, got type=${typeof i}`);return i},kT=i=>Uint8Array.from(i),cp=(i,e,t)=>kT(si(i,t,e)),lv=(i,e)=>i.toString(16).padStart(e,"0"),BT=Array.from({length:256},(i,e)=>lv(e,2)),uv=i=>{let e=[],t="";for(let n of si(i))e.push(BT[n]),e.length===4096&&(t+=e.join(""),e.length=0);return t+e.join("")},hv=i=>{let e="hex invalid";if(typeof i!="string")throw new TypeError(e);if(i.length%2||!/^[\da-f]*$/i.test(i))throw new RangeError(e);let t=new Uint8Array(i.length/2);for(let n=0,s=0;n<t.length;n++,s+=2){let r=i.charCodeAt(s),o=i.charCodeAt(s+1);t[n]=((r&15)+(r>>6)*9)*16+(o&15)+(o>>6)*9}return t},ev=()=>{let i=globalThis?.crypto?.subtle;if(i)return i;throw new Error("crypto.subtle must be defined, consider polyfill")},Ro=(...i)=>{let e=0;for(let s of i)e+=si(s).length;let t=new Uint8Array(e),n=0;for(let s of i)t.set(s,n),n+=s.length;return t},dp=(i=Ci)=>{if(typeof i!="number")throw new TypeError('"len" expected number, got '+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError('"len" expected non-negative safe integer, got '+i);let e=globalThis?.crypto;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return e.getRandomValues(new Uint8Array(i))},FT=BigInt,ec=(i,e,t,n="bad number: out of range")=>{if(typeof i!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof i);if(e<=i&&i<t)return i;throw new RangeError(n)},gt=(i,e=Hs)=>(i%=e)>=0n?i:e+i,ch=i=>gt(i,Qa),OT=(i,e)=>{if(i===0n)throw new Error("invert: expected non-zero number");if(e<=1n)throw new Error("invert: expected modulus > 1, got "+e);let t=gt(i,e),n=e,s=0n,r=1n;for(;t!==0n;){let a=n/t,l=n-t*a,c=s-r*a;n=t,t=l,s=r,r=c}if(n!==1n)throw new Error("invert: does not exist");return gt(s,e)},dv=i=>{let e=VT[i];if(typeof e!="function")throw new Error("hashes."+i+" not set");return e},tv=(i,e,t)=>si(dv(i)(e,t),Ci,"digest"),nv=async(i,e,t)=>si(await dv(i)(e,t),Ci,"digest");var op=i=>{if(i instanceof Gs)return i;throw new TypeError("Point expected")},ap="bad point: not on curve",fv=i=>gt(gt(i*i)*i+7n),iv=i=>ec(i,0n,Hs),ja=i=>ec(i,1n,Hs),pv=i=>ec(i,1n,Qa),lh=i=>!(i&1n),zT=i=>Uint8Array.of(lh(i)?2:3),mv=i=>{let e=fv(ja(i)),t=1n;for(let n=e,s=(Hs+1n)/4n;s>0n;s>>=1n)s&1n&&(t=t*n%Hs),n=n*n%Hs;if(gt(t*t)!==e)throw new Error("sqrt invalid");return new Gs(i,lh(t)?t:gt(-t),1n)},Gs=class i{static BASE;static ZERO;X;Y;Z;constructor(e,t,n){this.X=iv(e),this.Y=ja(t),this.Z=iv(n),hp(this)}static CURVE(){return UT}static fromAffine(e){let{x:t,y:n}=e;return t===0n&&n===0n?Ao:new i(t,n,1n)}static fromBytes(e){si(e);let t=e.length,n=e[0],s=ah(e,1,33);try{if(t===33&&(n===2||n===3)){let r=mv(s);return n===3?r.negate():r}if(t===65&&n===4)return new i(s,ah(e,33,65),1n).assertValidity()}catch{throw new Error(ap)}throw new Error(ap)}static fromHex(e){return i.fromBytes(hv(e))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:n,Z:s}=this,{X:r,Y:o,Z:a}=op(e);return gt(t*a)===gt(r*s)&&gt(n*a)===gt(o*s)}is0(){return this.Z===0n}negate(){return new i(this.X,gt(-this.Y),this.Z)}double(){return this.add(this)}add(e){let{X:t,Y:n,Z:s}=this,{X:r,Y:o,Z:a}=op(e),l=0n,c=7n,u=0n,d=0n,h=0n,f=gt(c*3n),p=gt(t*r),_=gt(n*o),y=gt(s*a),g=gt(t+n),x=gt(r+o);g=gt(g*x),x=gt(p+_),g=gt(g-x),x=gt(t+s);let T=gt(r+a);return x=gt(x*T),T=gt(p+y),x=gt(x-T),T=gt(n+s),u=gt(o+a),T=gt(T*u),u=gt(_+y),T=gt(T-u),h=gt(l*x),u=gt(f*y),h=gt(u+h),u=gt(_-h),h=gt(_+h),d=gt(u*h),_=gt(p+p),_=gt(_+p),y=gt(l*y),x=gt(f*x),_=gt(_+y),y=gt(p-y),y=gt(l*y),x=gt(x+y),p=gt(_*x),d=gt(d+p),p=gt(T*x),u=gt(g*u),u=gt(u-p),p=gt(g*_),h=gt(T*h),h=gt(h+p),new i(u,d,h)}subtract(e){return this.add(op(e).negate())}multiply(e,t=!0){if(Qy(t,"safe"),!t&&e===0n)return Ao;if(pv(e),e===1n)return this;if(this.equals(Co))return JT(e).p;let n=Ao,s=Ao,r=this;for(let o=0;t?o<256:e>0n;o++)e&1n?n=n.add(r):t&&(s=s.add(r)),r=r.double(),e>>=1n;return n}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:e,y:t};let s=OT(n,Hs);if(gt(n*s)!==1n)throw new Error("inverse invalid");return{x:gt(e*s),y:gt(t*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:e,y:t}=this.toAffine();if(ja(e),ja(t),gt(t*t)!==fv(e))throw new RangeError(ap);return this}toBytes(e=!0){Qy(e,"isCompressed");let{x:t,y:n}=this.assertValidity().toAffine(),s=vs(t);return e?Ro(zT(n),s):Ro(Uint8Array.of(4),s,vs(n))}toHex(e){return uv(this.toBytes(e))}},Co=new Gs(av,cv,1n),Ao=new Gs(0n,1n,0n);Gs.BASE=Co;Gs.ZERO=Ao;var HT=(i,e,t)=>Co.multiply(e,!1).add(i.multiply(t,!1)).assertValidity(),yr=i=>FT("0x"+(uv(i)||"0")),ah=(i,e,t)=>yr(i.subarray(e,t)),vs=i=>hv(lv(ec(i,0n,2n**256n),Ci*2)),GT=i=>{let e=yr(si(i,Ci,"secret key"));return ec(e,1n,Qa,"invalid secret key: outside of range")};var sv="SHA-256",VT={hmacSha256Async:async(i,e)=>{si(i,void 0,"key");let t=ev(),n=cp(e,"message");try{let s={name:"HMAC",hash:sv,length:i.length*8},r=await t.importKey("raw",i,s,!1,["sign"]);return new Uint8Array(await t.sign("HMAC",r,n))}finally{n.fill(0)}},hmacSha256:void 0,sha256Async:async i=>new Uint8Array(await ev().digest(sv,si(i,void 0,"message"))),sha256:void 0};var WT=i=>{if(i=i===void 0?dp(48):i,si(i),i.length<48||i.length>1024)throw new RangeError("expected 48-1024b");let e=gt(yr(i),Qa-1n);return vs(e+1n)},XT=i=>e=>{let t=WT(e);return{secretKey:t,publicKey:i(t)}};var gv=i=>Uint8Array.from("BIP0340/"+i,e=>e.charCodeAt(0)),lp=(i,...e)=>{let t=tv("sha256",gv(i));return tv("sha256",Ro(t,t,...e))},up=(i,...e)=>nv("sha256Async",gv(i)).then(t=>nv("sha256Async",Ro(t,t,...e))),fp=i=>{let e=GT(i),t=Co.multiply(e),{x:n,y:s}=t.assertValidity().toAffine(),r=lh(s)?e:ch(-e),o=vs(n);return{d:r,px:o}},pp=i=>ch(yr(i)),yv=(...i)=>pp(lp("challenge",...i)),vv=async(...i)=>pp(await up("challenge",...i)),xv=i=>fp(i).px,qT=XT(xv),bv=(i,e,t)=>{let n=cp(i,"message"),{px:s,d:r}=fp(e);return{m:n,px:s,d:r,a:cp(t,"auxRand",Ci)}},_v=i=>{let e=pp(i);if(e===0n)throw new Error("sign failed: k is zero");let{px:t,d:n}=fp(vs(e));return{rx:t,k:n}},Sv=(i,e,t,n)=>Ro(e,vs(ch(i+t*n))),Mv="invalid signature produced",$T=(i,e,t=dp(Ci))=>{let{m:n,px:s,d:r,a:o}=bv(i,e,t),a=vs(r^yr(lp("aux",o))),{rx:l,k:c}=_v(lp("nonce",a,s,n)),u=Sv(c,l,yv(l,s,n),r);if(!Ev(u,n,s))throw new Error(Mv);return u},YT=async(i,e,t=dp(Ci))=>{let{m:n,px:s,d:r,a:o}=bv(i,e,t),a=vs(r^yr(await up("aux",o))),{rx:l,k:c}=_v(await up("nonce",a,s,n)),u=Sv(c,l,await vv(l,s,n),r);if(!await Tv(u,n,s))throw new Error(Mv);return u},KT=(i,e)=>i instanceof Promise?i.then(e):e(i),wv=(i,e,t,n)=>{let s=si(i,64,"signature"),r=si(e,void 0,"message"),o=si(t,Ci,"publicKey"),a,l,c,u;try{let d=yr(o);a=mv(d),l=ja(ah(s,0,Ci)),c=pv(ah(s,Ci,64)),u=Ro(vs(l),o,r)}catch{return!1}return KT(n(u),d=>{try{let{x:h,y:f}=HT(a,c,ch(-d)).toAffine();return!(!lh(f)||h!==l)}catch{return!1}})},Ev=(i,e,t)=>wv(i,e,t,yv),Tv=async(i,e,t)=>wv(i,e,t,vv),mp=hp({keygen:qT,getPublicKey:xv,sign:$T,verify:Ev,signAsync:YT,verifyAsync:Tv}),ZT=()=>{let i=[],e=Co,t=e;for(let n=0;n<33;n++){t=e,i.push(t);for(let s=1;s<128;s++)t=t.add(e),i.push(t);e=t.double()}return i},rv,ov=(i,e)=>{let t=e.negate();return i?t:e},JT=i=>{let e=rv||(rv=ZT()),t=Ao,n=Co;for(let s=0;s<33;s++){let r=Number(i&255n);i>>=8n,r>128&&(r-=256,i+=1n);let o=s*128,a=o+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?n=n.add(ov(l,e[o])):t=t.add(ov(c,e[a]))}if(i!==0n)throw new Error("invalid wnaf");return{p:t,f:n}};var jT="EVENT",QT=60,Av=Uint8Array.prototype.toHex,gp=typeof Av=="function"?i=>Av.call(i):i=>Array.from(i,e=>e.toString(16).padStart(2,"0")).join(""),Rv=()=>Math.floor(Date.now()/1e3),Cv=()=>Math.max(0,Rv()-QT),yp=()=>{let{secretKey:i,publicKey:e}=mp.keygen();return{secretKey:i,pubkey:gp(e)}},vp=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0)%1e4+2e4},Pv=async(i,e,t)=>{let n={kind:vp(i),tags:[["x",i]],created_at:Rv(),content:e,pubkey:t.pubkey},s=new Uint8Array(await crypto.subtle.digest("SHA-256",Jt(Ft([0,n.pubkey,n.created_at,n.kind,n.tags,n.content]))));return Ft([jT,{...n,id:gp(s),sig:gp(await mp.signAsync(s,t.secretKey))}])};var eA=i=>{throw Oe(`unreachable: ${String(i)}`)},Po=i=>(i!==null&&clearTimeout(i),null),xp=Uf(i=>i.socket,i=>{wp(i),i.close?.()}),tA=5,Iv=250,Io=6e4,Lv=9e5,_p=5333,tc=new Map,Lo=new WeakMap,Sp=Nf(),Yn=new WeakMap,Dv=(i,e)=>`${i}\0${e}`,nA=i=>{let e=tc.get(i);return e?e.signer??=yp():yp()},nc=i=>{let e=Lo.get(i);if(!e)return{phase:"healthy"};if(e.phase==="cooldown"&&Date.now()>=e.untilMs){let t={phase:"probation",lastDelayMs:e.delayMs};return Lo.set(i,t),t}return e},iA=i=>{let e=nc(i);switch(e.phase){case"retired":return Lv;case"healthy":{let t=Io;return Lo.set(i,{phase:"cooldown",delayMs:t,untilMs:Date.now()+t}),t}case"cooldown":case"probation":{let t=e.phase==="cooldown"?e.delayMs:e.lastDelayMs,n=Math.min(Math.max(Io,t*2),Lv);return Lo.set(i,{phase:"cooldown",delayMs:n,untilMs:Date.now()+n}),n}default:return eA(e)}},sA=i=>{nc(i).phase==="probation"&&Lo.set(i,{phase:"healthy"})},Uv=i=>{let e=nc(i);return e.phase==="cooldown"?Math.max(0,e.untilMs-Date.now()):0},bp=i=>({nextAnnounceMs:i}),rA={stopAnnouncing:!0},oA=i=>nc(i).phase==="retired"?!1:(Lo.set(i,{phase:"retired"}),xp.evict(i),wp(i),i.close?.(),!0),Mp=i=>{i.flushWaiters.forEach(e=>e()),i.flushWaiters.clear()},wp=i=>{let e=Yn.get(i);e&&(e.flushTimer=Po(e.flushTimer),e.retryTimer=Po(e.retryTimer),e.sync={phase:"unsynced"},Mp(e),Yn.delete(i))},aA=(i,e,t)=>{let n=Yn.get(i);n||(n={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:"unsynced"},retryTimer:null,retryMs:_p},Yn.set(i,n));let s=n.topics.get(e),r=!s;s||(s=new Set,n.topics.set(e,s)),s.add(t),(r||n.sync.phase==="unsynced")&&kv(i,n)},cA=(i,e,t)=>{let n=Yn.get(i);if(!n)return!1;let s=n.topics.get(e);return!s||!s.delete(t)?!1:s.size>0?!0:(n.topics.delete(e),delete Sp.forRelay(i)[e],n.topics.size===0?(n.subIds.forEach(r=>i.send(Ft(["CLOSE",r]))),wp(i),!0):(kv(i,n),!0))},kv=(i,e)=>{e.flushTimer===null&&(e.flushTimer=setTimeout(()=>{e.flushTimer=null;try{Bv(i)}finally{Mp(e)}},0))},lA=i=>{let e=Yn.get(i);return!e||e.flushTimer===null?Promise.resolve():new Promise(t=>{e.flushWaiters.add(t)})},Bv=i=>{let e=Yn.get(i);if(!e||e.topics.size===0)return;e.flushTimer=Po(e.flushTimer),e.retryTimer=Po(e.retryTimer);let t=[...e.topics.keys()],n=[],s=Cv();for(let a=0;a<t.length;a+=Iv)n.push(t.slice(a,a+Iv));for(;e.subIds.length>n.length;){let a=e.subIds.pop();a&&i.send(Ft(["CLOSE",a]))}let r=new Set,o=Date.now();n.forEach((a,l)=>{let c=e.subIds[l]??=Bs(64);r.add(c),i.send(Ft(["REQ",c,{kinds:[...new Set(a.map(vp))],since:s,"#x":a}]))}),e.sync={phase:"awaiting-eose",pendingSubIds:r,requestedAt:o},Mp(e)},Fv=i=>{let e=Yn.get(i);if(e&&e.topics.size>0&&!i.isClosed){if(Uv(i)>0){Hv(i,!0);return}Bv(i),Ov(i)}},Ov=i=>{Object.entries(Sp.forRelay(i)).forEach(([e,{payload:t,getSigner:n}])=>{zv(i,e,t,!0,n)})},Nv=(i,e)=>{let t=nc(i);if(t.phase==="retired"||i.isClosed)return e?rA:void 0;let n=t.phase==="cooldown"?Math.max(0,t.untilMs-Date.now()):0;return n>0||i.socket?.readyState!==1?e?bp(Math.max(Io,n)):void 0:null},zv=async(i,e,t,n,s)=>{let r=Nv(i,n);if(r!==null)return r;let o=await Pv(e,n?Ft({...Vn(t),nonce:Bs(8)}):t,s()),a=Nv(i,n);return a!==null?a:n&&!Yn.get(i)?.topics.has(e)?bp(Io):(i.send(o),n?bp(Io):void 0)},Hv=(i,e)=>{let t=Yn.get(i);if(!t||t.topics.size===0||i.isClosed||t.retryTimer!==null&&!e)return;let n=e?Uv(i):t.retryMs;t.retryMs=Math.min(t.retryMs*2,Io),t.sync.phase==="synced"&&(t.sync={phase:"unsynced"}),t.retryTimer=Po(t.retryTimer),t.retryTimer=setTimeout(()=>{t.retryTimer=null,Fv(i)},Math.max(n,_p)),Gt(t.retryTimer)},Gv=rp({init:i=>Lf(i,uA,tA,!0).map(e=>{let t=xp.register(e,()=>{let n=Df(e,s=>{let r=Vn(s);if(!Array.isArray(r))return;let[o,a,l,c]=r;if(o!=="EVENT"){if(o==="CLOSED"&&!Yn.get(n)?.subIds.includes(a))return;let u=`${di}: relay failure from ${n.url} - `,d=o==="CLOSED"&&typeof l=="string"?l:c,h=o==="OK"&&l===!1,f=(h||o==="CLOSED")&&d?.startsWith("rate-limited:"),p=h&&d?.startsWith("duplicate:"),_=d&&/^(blocked|restricted|auth-required|pow):/.test(d);if(o==="OK"&&l===!0&&sA(n),(h||o==="CLOSED")&&_&&!oA(n))return;if(f)iA(n);else if(o==="EOSE"){let y=Yn.get(n);if(y&&y.sync.phase==="awaiting-eose"&&y.sync.pendingSubIds.delete(a)&&y.sync.pendingSubIds.size===0){let{requestedAt:g}=y.sync;y.retryTimer=Po(y.retryTimer),y.retryMs=_p,y.sync={phase:"synced"},Date.now()-g>=1e3&&Ov(n)}}o==="CLOSED"&&!_&&Hv(n,!!f),!p&&i.relayConfig?.warnOnRelayFailure!==!1&&(o==="NOTICE"?console.warn(u+a):(h||o==="CLOSED")&&console.warn(u+d));return}if(l&&typeof l=="object"&&"content"in l){let u=Yn.get(n);if(u?.subIds.includes(a)&&l.tags){let d=l.tags.find(h=>Array.isArray(h)&&h[0]==="x");if(d?.[1]){let h=d[1];u.topics.get(h)?.forEach(f=>{f(h,l.content)})}}}},()=>Fv(n));return n});return xp.lease(t,t.ready)}),subscribeTopic:(i,e,t,n)=>{let s=Dv(n.rootTopic,n.selfTopic),r=tc.get(s);r?r.refs+=1:tc.set(s,{refs:1,signer:null});let o=!1,a=(c,u)=>{t(c,u)};aA(i,e,a);let l=()=>{if(o)return;o=!0;let c=tc.get(s);c&&(c.refs<=1?tc.delete(s):c.refs-=1),cA(i,e,a)};return n.kind==="root"?lA(i).then(()=>l):l},publishTopic:(i,e,t,{kind:n,rootTopic:s,selfTopic:r})=>{let o=typeof t=="string"?t:Ft(t),a=Dv(s,r),l=()=>nA(a);return n==="announce"&&Yn.get(i)?.topics.has(e)&&(Sp.forRelay(i)[e]={payload:o,getSigner:l}),zv(i,e,o,n==="announce",l)}});var uA=["wss://bucket.coracle.social","wss://fanfares.nostr1.com","wss://no.str.cr","wss://nostr-01.yakihonne.com","wss://nostr-pub.wellorder.net","wss://nostr.azzamo.net","wss://nostr.chaima.info","wss://nostr.data.haus","wss://nostr.hifish.org","wss://nostr.liberty.fans","wss://nostr.overmind.lol","wss://nostr.sathoarder.com","wss://nostrelay.circum.space","wss://relay.angor.io","wss://relay.ditto.pub","wss://relay.dwadziesciajeden.pl","wss://relay.fundstr.me","wss://relay.guggero.org","wss://relay.masize.com","wss://relay.minibolt.info","wss://relay.mostro.network","wss://relay.nostr.com","wss://relay.nostr.net","wss://relay.nostrhub.fr","wss://relay.notoshi.win","wss://relay.primal.net","wss://relay.snort.social","wss://relay.wavlake.com","wss://soloco.nl","wss://yabu.me"];var Vv=i=>new WebSocket(uh(`/ws/match/${i}?token=${encodeURIComponent($i.get())}`));function Wv(i){Vv=i}function Xv(i){return Vv(i)}var hA="undertow-riptide-royale-p2p-v1",qv=["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://nostr.mom","wss://relay.nostr.net"],$v=/^[A-Za-z0-9_]{3,16}$/,Yv="rt_local_profiles",Uo="rt_local_user",fh=()=>{try{return JSON.parse(localStorage.getItem(Yv)||"{}")}catch{return{}}},Cp=i=>localStorage.setItem(Yv,JSON.stringify(i)),No=i=>({name:i.name,xp:i.xp,skin:i.skin,variant:i.variant,emote:i.emote,wins:i.wins,kills:i.kills,matches:i.matches,level:zi(i.xp)});function ic(){let i=localStorage.getItem(Uo);return i&&fh()[i.toLowerCase()]||null}function Kv(i){let e=fh(),t=(localStorage.getItem(Uo)||"").toLowerCase();return e[t]?(i(e[t]),Cp(e),e[t]):null}var Do=(i,e=400)=>Object.assign(new Error(i),{status:e});async function Zv(i,e){let t=fh();switch(i){case"/api/register":{let n=String(e.name||"").trim();if(!$v.test(n))throw Do("Username must be 3\u201316 letters, numbers or _");if(t[n.toLowerCase()])throw Do("That profile already exists on this device \u2014 sign in instead");return t[n.toLowerCase()]={name:n,ph:e.ph,xp:0,skin:"deckhand",variant:0,emote:"wave",wins:0,kills:0,matches:0},Cp(t),localStorage.setItem(Uo,n.toLowerCase()),{token:"local",user:No(t[n.toLowerCase()])}}case"/api/login":{let n=t[String(e.name||"").trim().toLowerCase()];if(!n||n.ph!==e.ph)throw Do("Wrong username or password (profiles are saved on this device only)",401);return localStorage.setItem(Uo,n.name.toLowerCase()),{token:"local",user:No(n)}}case"/api/me":{let n=ic();if(!n)throw Do("Not signed in",401);return No(n)}case"/api/logout":return localStorage.removeItem(Uo),{ok:!0};case"/api/locker":{let n=Kv(s=>{e.skin&&(s.skin=e.skin),e.variant!=null&&(s.variant=e.variant|0),e.emote&&(s.emote=e.emote)});if(!n)throw Do("Not signed in",401);return Yi?.refreshSelf(),No(n)}case"/api/leaderboard":return Object.values(t).sort((n,s)=>s.xp-n.xp).slice(0,20).map(n=>({name:n.name,xp:n.xp,wins:n.wins}))}throw Do("Not available offline")}function Jv(){let i=ic();return i?"RTP1."+btoa(unescape(encodeURIComponent(JSON.stringify(i)))):""}function jv(i){let e=i.trim();if(!e.startsWith("RTP1."))throw new Error("That is not a Riptide profile code");let t=JSON.parse(decodeURIComponent(escape(atob(e.slice(5)))));if(!$v.test(t.name)||typeof t.ph!="string")throw new Error("Profile code is damaged");let n=fh();return n[t.name.toLowerCase()]=Object.assign({xp:0,skin:"deckhand",variant:0,emote:"wave",wins:0,kills:0,matches:0},t),Cp(n),localStorage.setItem(Uo,t.name.toLowerCase()),No(n[t.name.toLowerCase()])}function Qv(i,e,t){let n=Kv(s=>{s.xp+=i,s.matches++,e&&s.wins++,s.kills+=t});n&&(Yi?.refreshSelf(),Yi?.emit({t:"profile",user:No(n)}))}var hh=()=>{let i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e="",t=crypto.getRandomValues(new Uint8Array(6));for(let n of t)e+=i[n%i.length];return e},dA=i=>[...crypto.getRandomValues(new Uint8Array(i/2))].map(e=>e.toString(16).padStart(2,"0")).join(""),Ep=class{constructor(e,t,n){this.matchId=e;this.toPeer=t;this.onEnded=n;this.worker=new Worker(new URL("host.js",location.href).href),this.worker.onmessage=s=>{let r=s.data;if(r.t==="msg"||r.t==="close"){let o=this.local.get(r.c);o?o(r):this.toPeer(r.c,r.t==="msg"?{d:r.d}:{x:r.reason||"closed"})}else r.t==="ended"?(this.ended=!0,this.onEnded()):r.t==="stats"&&(window.__hostStats=r.stats)},this.worker.onerror=s=>console.error("host worker",s),this.statT=setInterval(()=>this.worker.postMessage({t:"stats"}),2e3)}matchId;toPeer;onEnded;statT;worker;local=new Map;ended=!1;open(e,t){this.worker.postMessage({t:"open",c:e,info:t})}msg(e,t){this.worker.postMessage({t:"msg",c:e,d:t})}close(e){this.worker.postMessage({t:"close",c:e})}stop(){clearInterval(this.statT),this.worker.terminate()}},Tp=class{room=null;code="";peers=new Map;self;selfPeer="";sendProf;sendLob;sendM;seen=new Set;host=null;lobbySock=null;leaving=!1;init(){let e=ic();this.self={name:e.name,skin:e.skin,variant:e.variant,level:zi(e.xp),ready:!1,joinedAt:Date.now(),mode:"br_solo",build:!0,bots:1,match:null},this.join(localStorage.getItem("rt_last_code")&&sessionStorage.getItem("rt_keep_code")?localStorage.getItem("rt_last_code"):hh()),Wv(t=>this.openMatch(t)),addEventListener("pagehide",()=>{try{this.room?.leave()}catch{}})}refreshSelf(){let e=ic();!e||!this.self||(Object.assign(this.self,{skin:e.skin,variant:e.variant,level:zi(e.xp)}),this.broadcastProf())}join(e){if(this.room)try{this.room.leave()}catch{}this.peers.clear(),this.code=e.toUpperCase(),localStorage.setItem("rt_last_code",this.code),sessionStorage.setItem("rt_keep_code","1"),this.self.joinedAt=Date.now(),this.self.ready=!1;let t={appId:hA,relayConfig:{urls:qv,redundancy:qv.length,warnOnRelayFailure:!1}};new URLSearchParams(location.search).has("testid")&&(t.identity="none");let n=Gv(t,"party-"+this.code);this.room=n;let[s,r]=(()=>{let l=n.makeAction("prof");return[l.send.bind(l),l.onMessage.bind(l)]})(),o=n.makeAction("lob"),a=n.makeAction("m");this.sendProf=s,this.sendLob=(l,c)=>o.send(l,c),this.sendM=(l,c)=>a.send(l,c),r((l,c)=>{let u=l;if(n===this.room&&!(!u||typeof u.name!="string")){if(this.peers.set(c.peerId,u),u.name.toLowerCase()===this.self.name.toLowerCase()&&u.joinedAt<this.self.joinedAt){this.emit({t:"err",text:`Someone named ${u.name} is already in that party. Use a different profile name.`}),setTimeout(()=>this.join(hh()),50);return}this.checkMatch(),this.pushParty()}}),o.onMessage((l,c)=>{n===this.room&&this.onLob(l,c.peerId)}),a.onMessage((l,c)=>{n===this.room&&this.onM(l,c.peerId)}),n.onPeerJoin(({peerId:l})=>{n===this.room&&this.sendProf(this.self,{target:l})}),n.onPeerLeave(({peerId:l})=>{if(n!==this.room)return;let c=this.peers.get(l);this.peers.delete(l),this.host?.close(l);let u=this.remote.get(l);u&&(this.remote.delete(l),u.closeLocal("The host left the match")),c&&this.emit({t:"toast",text:c.name+" left the party"}),this.pushParty()}),this.broadcastProf(),this.pushParty()}broadcastProf(){try{this.sendProf?.(this.self)}catch{}this.pushParty()}members(){return[["self",this.self],...this.peers].sort((t,n)=>t[1].joinedAt-n[1].joinedAt||t[1].name.localeCompare(n[1].name))}leaderEntry(){return this.members()[0]}isLeader(){return this.leaderEntry()[0]==="self"}party(){let[,e]=this.leaderEntry();return{id:this.code,code:this.code,leader:e.name,mode:e.mode,build:e.build,bots:e.bots,queued:!1,p2p:!0,members:this.members().map(([,t])=>({name:t.name,ready:t.ready,skin:t.skin,variant:t.variant,level:t.level,online:!0}))}}pushParty(){this.emit({t:"party",party:this.party()})}emit(e){this.lobbySock?.deliver(e)}fromLobby(e){switch(e.t){case"mode":this.isLeader()&&rr[e.mode]&&(Object.assign(this.self,{mode:e.mode,build:!!e.build,bots:Math.max(0,Math.min(2,e.bots|0))}),this.broadcastProf());break;case"ready":this.self.ready=!!e.v,this.broadcastProf();break;case"queue":this.isLeader()&&this.startMatch();break;case"chat":{let t=String(e.text||"").slice(0,200);if(!t.trim())return;this.sendLob({t:"chat",text:t}),this.emit({t:"chat",from:this.self.name,text:t});break}case"join":{let t=String(e.code||"").trim().toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(t))return this.emit({t:"err",text:"Party codes are 6 letters/numbers"});this.join(t),this.emit({t:"toast",text:"Joining party "+t+"\u2026 (can take a few seconds)"});break}case"leave":this.join(hh());break;case"kick":if(this.isLeader()){let t=[...this.peers].find(([,n])=>n.name===e.name)?.[0];t&&this.sendLob({t:"kick"},{target:t})}break;case"promote":this.emit({t:"toast",text:"In peer-to-peer parties the first player in the party is the leader"});break;case"invite":this.emit({t:"toast",text:"Invites by name need online accounts (coming soon). Share your party code instead."});break;case"rtc":{let t=[...this.peers].find(([,n])=>n.name===e.to)?.[0];t&&this.sendLob({t:"rtc",data:e.data},{target:t});break}}}onLob(e,t){let n=this.peers.get(t);n&&(e.t==="chat"?this.emit({t:"chat",from:n.name,text:String(e.text).slice(0,200)}):e.t==="rtc"?this.emit({t:"rtc",from:n.name,data:e.data}):e.t==="kick"&&this.leaderEntry()[0]===t&&(this.emit({t:"toast",text:"You were removed from the party"}),this.join(hh())))}startMatch(){let e=rr[this.self.mode]?this.self.mode:"br_solo";this.host?.stop();let t=dA(16);this.host=new Ep(t,(n,s)=>this.sendM(s,{target:n}),()=>{this.self.match?.id===t&&(this.self.match=null,this.broadcastProf())}),this.self.match={id:t,mode:e,build:this.self.build,bots:this.self.bots,at:Date.now()},this.broadcastProf(),this.checkMatch()}checkMatch(){for(let[,e]of this.members()){let t=e.match;!t||this.seen.has(t.id)||Date.now()-t.at>30*6e4||e!==this.leaderEntry()[1]&&e!==this.self||(this.seen.add(t.id),this.emit({t:"match",id:t.id,mode:t.mode,build:t.build,bots:t.bots}))}}info(e,t){let n=ic();return{matchId:e,name:this.self.name,mode:t.mode,build:t.build,bots:t.bots,party:this.code,skin:n.skin,variant:n.variant,level:zi(n.xp)}}remote=new Map;onM(e,t){if(e.o){if(!this.host||this.host.ended||this.host.matchId!==e.o.matchId)return this.sendM({x:"That match has ended"},{target:t});let n=this.peers.get(t);if(!n)return;let s=this.self.match;this.host.open(t,{...e.o,name:n.name,mode:s.mode,build:s.build,bots:s.bots,party:this.code})}else if(e.d!=null)this.host&&typeof e.d=="string"?this.remote.has(t)?this.remote.get(t).deliver(e.d):this.host.msg(t,e.d):this.remote.get(t)?.deliver(e.d);else if(e.x!=null){let n=this.remote.get(t);n?(this.remote.delete(t),n.closeLocal(e.x)):this.host?.close(t)}else e.bye&&this.host?.close(t)}openMatch(e){if(this.host&&this.host.matchId===e){let s=new Ap(this.host);return this.host.open("local",this.info(e,this.self.match)),s}let t=this.members().find(([,s])=>s.match?.id===e),n=new Rp(this,t?t[0]:"");return!t||t[0]==="self"?(setTimeout(()=>n.closeLocal("Match host not found"),50),n):(this.remote.set(t[0],n),this.sendM({o:this.info(e,t[1].match)},{target:t[0]}),n)}},Ap=class{constructor(e){this.host=e;e.local.set("local",t=>{t.t==="msg"?this.onmessage?.({data:t.d}):(this.readyState=3,this.onclose?.({reason:t.reason}))})}host;readyState=1;onmessage=null;onclose=null;onerror=null;send(e){this.readyState===1&&this.host.msg("local",e)}close(){this.readyState===1&&(this.readyState=3,this.host.close("local"),this.host.local.delete("local"))}},Rp=class{constructor(e,t){this.net=e;this.peer=t}net;peer;readyState=1;onmessage=null;onclose=null;onerror=null;deliver(e){this.readyState===1&&this.onmessage?.({data:e})}send(e){this.readyState===1&&this.net.sendM({d:e},{target:this.peer})}closeLocal(e){this.readyState===1&&(this.readyState=3,this.onclose?.({reason:e}))}close(){if(this.readyState===1){this.readyState=3;try{this.net.sendM({bye:1},{target:this.peer})}catch{}this.net.remote.get(this.peer)===this&&this.net.remote.delete(this.peer)}}},dh=class{readyState=1;onopen=null;onmessage=null;onclose=null;constructor(){Yi?Yi.lobbySock=this:(Yi=new Tp,Yi.lobbySock=this,Yi.init()),setTimeout(()=>{this.onopen?.(),Yi.pushParty()},0)}deliver(e){setTimeout(()=>this.onmessage?.({data:JSON.stringify(e)}),0)}send(e){Yi.fromLobby(JSON.parse(e))}close(){}},Yi=null;var $i={get:()=>localStorage.getItem("rt_token")||"",set:i=>i?localStorage.setItem("rt_token",i):localStorage.removeItem("rt_token")};async function Vs(i,e){if(Dn)return Zv(i,e);let t=await fetch(i,{method:e?"POST":"GET",headers:{"content-type":"application/json",authorization:"Bearer "+$i.get()},body:e?JSON.stringify(e):void 0}),n=await t.json().catch(()=>({error:"Network error"}));if(!t.ok)throw Object.assign(new Error(n.error||"Request failed"),{status:t.status});return n}async function ex(i,e){let t=new TextEncoder,n=await crypto.subtle.importKey("raw",t.encode(e),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t.encode("riptide:"+i.toLowerCase()),iterations:1e5},n,256);return[...new Uint8Array(s)].map(r=>r.toString(16).padStart(2,"0")).join("")}function uh(i){return(location.protocol==="https:"?"wss://":"ws://")+location.host+i}var Ki=null,ph,Pp;function vr(){if(!Ki){Ki=new AudioContext,ph=Ki.createGain(),ph.connect(Ki.destination),Pp=Ki.createBuffer(1,Ki.sampleRate*1,Ki.sampleRate);let i=Pp.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}return ph.gain.value=ot.master*ot.sfx,Ki.state==="suspended"&&Ki.resume(),Ki}function nx(i,e){let t=vr(),n=t.createGain();n.gain.value=i;let s=t.createStereoPanner();return s.pan.value=Math.max(-1,Math.min(1,e)),n.connect(s),s.connect(ph),n}function Ws(i,e,t,n,s=1,r="lowpass"){let o=vr(),a=o.createBufferSource();a.buffer=Pp;let l=o.createBiquadFilter();l.type=r,l.frequency.value=n,l.Q.value=s;let c=nx(e,t),u=o.currentTime;c.gain.setValueAtTime(e,u),c.gain.exponentialRampToValueAtTime(.001,u+i),a.connect(l),l.connect(c),a.start(u),a.stop(u+i+.05)}function ri(i,e,t,n,s="sine",r=0){let o=vr(),a=o.createOscillator();a.type=s,a.frequency.value=i;let l=nx(t,n),c=o.currentTime;r&&a.frequency.exponentialRampToValueAtTime(Math.max(20,i*r),c+e),l.gain.setValueAtTime(t,c),l.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(l),a.start(c),a.stop(c+e+.05)}var tx={pistol:[.12,2200,520],smg:[.08,2600,700],ar:[.12,1800,420],shotgun:[.3,900,160],sniper:[.5,1400,140],explosive:[.4,500,90]},on={shot(i,e=0,t=0){let n=Math.max(0,1-e/260)*.5;if(n<=.01)return;let[s,r,o]=tx[i]||tx.ar;Ws(s,n,t,r,.8),ri(o,s*.6,n*.5,t,"sawtooth",.4)},boom(i=0,e=0){let t=Math.max(0,1-i/400)*.9;t>.01&&(Ws(.9,t,e,380,.7),ri(70,.6,t*.8,e,"sine",.3))},hit(i=!1){ri(i?1400:950,.06,.25,0,"square")},pick(i=0,e=0){let t=Math.max(0,1-i/60)*.4;t>.01&&(Ws(.12,t,e,1200,2,"bandpass"),ri(260,.08,t*.5,e,"triangle"))},build(i=0,e=0){let t=Math.max(0,1-i/60)*.35;t>.01&&(ri(520,.07,t,e,"square",1.6),Ws(.08,t*.5,e,2400))},pickup(){ri(880,.07,.2,0,"sine",1.5)},reload(){Ws(.05,.2,0,3e3,3,"bandpass"),setTimeout(()=>Ws(.05,.2,0,2200,3,"bandpass"),180)},chest(){ri(660,.25,.2,0,"triangle",2),ri(990,.4,.15,0,"sine",1.5)},step(i=0,e=0){let t=Math.max(0,1-i/30)*.08;t>.005&&Ws(.05,t,e,600)},hurt(){ri(160,.2,.3,0,"sawtooth",.6)},elim(){ri(523,.12,.25,0,"square"),setTimeout(()=>ri(784,.2,.25,0,"square"),110)},click(){ri(1200,.03,.12,0,"square")},goal(){for(let i=0;i<4;i++)setTimeout(()=>ri(400+i*150,.3,.25,0,"triangle"),i*120)},storm(){Ws(1.5,.2,0,200,.5)}};var fA=[{urls:["stun:stun.cloudflare.com:3478","stun:stun.l.google.com:19302"]}],mh=class{constructor(e){this.sendSignal=e}sendSignal;me="";peers=new Map;stream=null;members=[];muted=new Set(JSON.parse(localStorage.getItem("rt_muted")||"[]"));pttDown=!1;ctx=null;myLevel=0;myAnalyser;async enable(){if(ot.voice==="off"){this.disable();return}if(!this.stream){try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{throw ot.voice="off",new Error("Microphone permission was denied")}this.ctx=this.ctx||new AudioContext;let e=this.ctx.createMediaStreamSource(this.stream);this.myAnalyser=this.ctx.createAnalyser(),this.myAnalyser.fftSize=256,e.connect(this.myAnalyser)}this.applyMic(),this.setMembers(this.members)}disable(){for(let e of[...this.peers.keys()])this.drop(e);this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null}applyMic(){let e=ot.voice==="open"||ot.voice==="ptt"&&this.pttDown;this.stream?.getAudioTracks().forEach(t=>t.enabled=e)}ptt(e){this.pttDown=e,this.applyMic()}setMembers(e){if(this.members=e,!!this.stream){for(let t of e)t.toLowerCase()!==this.me.toLowerCase()&&!this.peers.has(t)&&this.me.toLowerCase()<t.toLowerCase()&&this.connect(t,!0);for(let t of[...this.peers.keys()])e.includes(t)||this.drop(t)}}connect(e,t){let n=new RTCPeerConnection({iceServers:fA}),s=new Audio;s.autoplay=!0;let r={pc:n,audio:s,level:0,makingOffer:!1};return this.peers.set(e,r),this.stream?.getTracks().forEach(o=>n.addTrack(o,this.stream)),n.onicecandidate=o=>{o.candidate&&this.sendSignal(e,{ice:o.candidate})},n.ontrack=o=>{s.srcObject=o.streams[0],s.volume=ot.voiceVol*ot.master,s.muted=this.muted.has(e);try{this.ctx=this.ctx||new AudioContext;let a=this.ctx.createMediaStreamSource(o.streams[0]);r.analyser=this.ctx.createAnalyser(),r.analyser.fftSize=256,a.connect(r.analyser)}catch{}},n.onconnectionstatechange=()=>{n.connectionState==="failed"&&this.drop(e)},t&&(n.onnegotiationneeded=async()=>{try{r.makingOffer=!0,await n.setLocalDescription(),this.sendSignal(e,{sdp:n.localDescription})}finally{r.makingOffer=!1}}),r}async signal(e,t){if(!this.stream)return;let n=this.peers.get(e);n||(n=this.connect(e,!1));let s=n.pc;try{if(t.sdp){let r=this.me.toLowerCase()>e.toLowerCase();if(t.sdp.type==="offer"&&(n.makingOffer||s.signalingState!=="stable")&&!r)return;await s.setRemoteDescription(t.sdp),t.sdp.type==="offer"&&(await s.setLocalDescription(),this.sendSignal(e,{sdp:s.localDescription}))}else t.ice&&await s.addIceCandidate(t.ice).catch(()=>{})}catch(r){console.warn("voice",r)}}drop(e){let t=this.peers.get(e);t&&(t.pc.close(),t.audio.srcObject=null,this.peers.delete(e))}toggleMute(e){this.muted.has(e)?this.muted.delete(e):this.muted.add(e),localStorage.setItem("rt_muted",JSON.stringify([...this.muted]));let t=this.peers.get(e);t&&(t.audio.muted=this.muted.has(e))}level(e){if(!e)return 0;let t=new Uint8Array(e.fftSize);e.getByteTimeDomainData(t);let n=0;for(let s of t)n=Math.max(n,Math.abs(s-128));return n/128}status(){let e=[];this.stream&&e.push({name:this.me+(ot.voice==="ptt"?" (PTT)":""),talking:this.stream.getAudioTracks()[0]?.enabled&&this.level(this.myAnalyser)>.08});for(let[t,n]of this.peers)e.push({name:t+(this.muted.has(t)?" (muted)":""),talking:this.level(n.analyser)>.08});return e}};var dn=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Kn(i){let e=document.getElementById("toast"),t=document.createElement("div");t.textContent=i,e.appendChild(t),setTimeout(()=>t.remove(),3600)}var yi=()=>document.getElementById("ui");function ix(i){let e=localStorage.getItem("rt_known")?"in":"up",t=()=>{yi().innerHTML=`<div class="auth"><form class="card panel" autocomplete="on">
      <div class="title-logo"><span class="a">Riptide</span><span class="b">Royale</span></div>
      <div class="credit">Made by <b>Brayden</b> \xB7 Undertow Studio</div>
      <div class="tabs"><button type="button" class="${e==="up"?"on":""}" data-m="up">Create account</button><button type="button" class="${e==="in"?"on":""}" data-m="in">Sign in</button></div>
      <input type="text" name="username" placeholder="Username" autocomplete="username" maxlength="16" required>
      <input type="password" name="password" placeholder="Password" autocomplete="${e==="up"?"new-password":"current-password"}" required minlength="6">
      ${e==="up"?'<input type="password" name="password2" placeholder="Confirm password" autocomplete="new-password" required minlength="6">':""}
      <div class="err"></div>
      <button class="btn big go" type="submit">${e==="up"?"Create & play":"Sign in"}</button>
      <small>${Dn?e==="up"?"Pick any name (3\u201316 letters, numbers, _). Your profile is saved in this browser; the password is stored only as a hash.":"Profiles are saved in this browser.":e==="up"?"Pick any username (3\u201316 letters, numbers, _). No email needed. Your password is hashed on your device before it is sent.":"Welcome back."}</small>
      ${Dn?'<div class="soon">Online accounts coming soon. For now your profile lives on this device \u2014 use <b>Export</b> in the Career tab to move it.</div><button type="button" class="btn ghost" id="impBtn">Import a profile code</button>':""}
    </form></div>`,yi().querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{e=r.dataset.m,t()});let n=yi().querySelector("#impBtn");n&&(n.onclick=()=>{let r=prompt("Paste your Riptide profile code");if(r)try{let o=jv(r);localStorage.setItem("rt_known","1"),i(o)}catch(o){Kn(o.message)}});let s=yi().querySelector("form");s.onsubmit=async r=>{r.preventDefault();let o=new FormData(s),a=String(o.get("username")).trim(),l=String(o.get("password")),c=s.querySelector(".err");if(e==="up"&&l!==o.get("password2")){c.textContent="Passwords do not match";return}if(l.length<6){c.textContent="Password must be at least 6 characters";return}c.textContent="Working\u2026",s.querySelector("button[type=submit]").disabled=!0;try{let u=await Vs(e==="up"?"/api/register":"/api/login",{name:a,ph:await ex(a,l)});$i.set(u.token),localStorage.setItem("rt_known","1"),i(u.user)}catch(u){c.textContent=u.message,s.querySelector("button[type=submit]").disabled=!1}}};t()}var Ip=class{r;group=new sn;chars=[];t=0;raf=0;running=!0;key="";constructor(e){this.r=e,e.clearWorld(),e.map=null,e.water.visible=!0;let t=new It(new li(7,7.6,.8,6),new pn({color:1914192,metalness:.6,roughness:.35}));t.position.y=1.6,t.receiveShadow=!0,this.group.add(t);let n=new It(new oa(6.9,.07,6,6),new _n({color:3400191}));n.rotation.x=Math.PI/2,n.position.y=2.02,n.rotation.z=Math.PI/6,this.group.add(n);for(let r=0;r<5;r++){let o=new It(new rn(.4,10+r*3,.4),new pn({color:2770790,emissive:735818}));o.position.set(-14+r*7,4+r*1.5,-16-r*2),this.group.add(o)}e.world.add(this.group),e.camera.position.set(-2.9,3.5,6.6),e.camera.rotation.set(-.05,0,0),e.camera.fov=50,e.camera.updateProjectionMatrix();let s=()=>{this.running&&(this.raf=requestAnimationFrame(s),this.frame())};s()}setParty(e,t){let n=JSON.stringify(e);if(n===this.key)return;this.key=n;for(let o of this.chars)o.removeFromParent();this.chars=[];let s=[...e].sort((o,a)=>o.name===t?-1:a.name===t?1:0),r=[[0,0],[-2.4,-1],[2.4,-1],[-4.6,-2]];s.slice(0,4).forEach((o,a)=>{let l=hu(o.skin,o.variant);l.root.position.set(r[a][0],2,r[a][1]),l.root.rotation.y=Math.PI+(a===0?0:a%2?.35:-.35),l.armR.rotation.set(-.2,0,-.15),l.armL.rotation.set(-.2,0,.15),l.root.parts=l,this.group.add(l.root),this.chars.push(l.root)})}frame(){this.t+=1/60;for(let e=0;e<this.chars.length;e++){let t=this.chars[e].parts,n=this.t+e;t.body.rotation.y=Math.sin(n*.7)*.15,t.armL.rotation.z=.15+Math.sin(n*1.3)*.05,t.armR.rotation.z=-.15-Math.sin(n*1.1)*.05,t.body.position.y=.95+Math.sin(n*2)*.012}this.group.rotation.y=Math.sin(this.t*.1)*.12,this.r.frame(new ne)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.group.removeFromParent(),this.r.camera.fov=ot.fov,this.r.camera.updateProjectionMatrix()}},gh=class{user;r;ws=null;party=null;invites=[];chatLog=[];tab="play";scene=null;onMatch;closed=!1;selMode="br_solo";build=!0;bots=1;priv=!1;voice;retry=0;pingT=null;constructor(e,t,n){this.user=e,this.r=t,this.onMatch=n,this.voice=new mh((s,r)=>this.send({t:"rtc",to:s,data:r})),this.voice.me=e.name,window.__voice=this.voice,this.connect()}connect(){let e=Dn?new dh:new WebSocket(uh("/ws/lobby?token="+encodeURIComponent($i.get())));this.ws=e,e.onopen=()=>{this.retry=0,clearInterval(this.pingT),this.pingT=setInterval(()=>this.send({t:"ping"}),25e3)},e.onmessage=t=>{let n=JSON.parse(t.data);this.onMsg(n)},e.onclose=()=>{clearInterval(this.pingT),!this.closed&&(this.retry++,setTimeout(()=>this.connect(),Math.min(1e4,800*this.retry)))}}send(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}onMsg(e){switch(e.t){case"party":{let t=this.party?.queued;this.party=e.party,this.party.leader===this.user.name&&(this.selMode=this.party.mode,this.build=this.party.build,this.bots=this.party.bots),this.voice.setMembers(this.party.members.filter(n=>n.online).map(n=>n.name)),this.scene?.setParty(this.party.members,this.user.name),!t||!this.party.queued?this.render():this.renderBottom();break}case"invites":this.invites=e.list,this.renderInvites();break;case"chat":this.chatLog.push(e),this.chatLog.length>60&&this.chatLog.shift(),this.renderChat(),e.from!==this.user.name&&on.click();break;case"toast":Kn(e.text);break;case"err":Kn(e.text);break;case"match":this.onMatch(e);break;case"profile":this.user=e.user,this.renderTop();break;case"rtc":this.voice.signal(e.from,e.data);break}}show(){this.closed=!1,document.getElementById("hud").classList.add("hidden"),this.scene=new Ip(this.r),this.party?this.scene.setParty(this.party.members,this.user.name):this.scene.setParty([{name:this.user.name,skin:this.user.skin,variant:this.user.variant}],this.user.name),this.render(),Vs("/api/me").then(e=>{this.user=e,this.renderTop()}).catch(()=>{})}hide(){this.scene?.stop(),this.scene=null,yi().innerHTML=""}isLeader(){return!this.party||this.party.leader===this.user.name}render(){this.scene&&(yi().innerHTML=`<div class="lobby"><div class="topbar"><div class="logo">RIPTIDE ROYALE</div><nav>${["play","locker","party","career","settings"].map(e=>`<button data-tab="${e}" class="${this.tab===e?"on":""}">${e}</button>`).join("")}</nav><div class="me"></div></div>
      <div class="page"></div><div class="bottombar"></div></div><div class="invites"></div>`,yi().querySelectorAll("[data-tab]").forEach(e=>e.onclick=()=>{this.tab=e.dataset.tab,on.click(),this.render()}),this.renderTop(),this.renderPage(),this.renderBottom(),this.renderInvites())}renderTop(){let e=yi().querySelector(".topbar .me");if(!e)return;let t=this.user,n=zi(t.xp||0),s=(t.xp||0)%eu/eu*100;e.innerHTML=`<div class="lvl"><span class="num">${n}</span><div><div>${dn(t.name)}</div><div class="xpbar"><i style="width:${s}%"></i></div></div></div><button class="btn ghost" id="signout">Sign out</button>`,e.querySelector("#signout").onclick=async()=>{try{await Vs("/api/logout",{})}catch{}$i.set(""),location.reload()}}renderBottom(){let e=yi().querySelector(".bottombar");if(!e)return;let t=this.party,n=rr[t?.mode||this.selMode],s=(t?.members||[]).map(c=>`<div class="pm panel ${c.name===t.leader?"lead":""}"><div class="nm">${dn(c.name)}</div><div class="st">Lv ${c.level} \xB7 ${c.online?c.ready?"Ready":"In lobby":"Offline"}</div></div>`).join(""),r=this.isLeader();e.innerHTML=`<div><div class="credit">Made by <b>Brayden</b> \xB7 Undertow Studio</div>${Dn&&t?.code?`<div class="codechip panel">Party code <b>${dn(t.code)}</b> <small>friends enter it in the Party tab</small></div>`:""}<div class="party-strip" style="margin-top:8px">${s}</div></div>
      <div class="playbox">${t?.queued?'<div class="queue-banner panel">Joining match\u2026</div>':""}
        <div class="modechip panel" id="modeChip"><div class="n">${dn(n.name)} ${n.buildToggle?t?.build??this.build?"\xB7 Build":"\xB7 Zero Build":""}</div><div class="d">${r?"Click to change mode":"Party leader picks the mode"}</div></div>
        ${r?`<button class="btn big go" id="playBtn">${t?.queued?"Cancel":"Play"}</button>`:`<button class="btn big" id="readyBtn">${t?.members?.find(c=>c.name===this.user.name)?.ready?"Not ready":"Ready up"}</button>`}
      </div>`;let o=e.querySelector("#modeChip");o.onclick=()=>{this.tab="play",this.render()};let a=e.querySelector("#playBtn");a&&(a.onclick=()=>{on.click(),t?.queued?this.send({t:"unqueue"}):(this.send({t:"mode",mode:this.selMode,build:this.build,bots:this.bots}),setTimeout(()=>this.send({t:"queue",private:this.priv}),120))});let l=e.querySelector("#readyBtn");l&&(l.onclick=()=>this.send({t:"ready",v:!t?.members?.find(c=>c.name===this.user.name)?.ready}))}renderInvites(){let e=yi().querySelector(".invites");e&&(e.innerHTML=this.invites.map(t=>`<div class="invite panel"><div><b>${dn(t.from_name)}</b> invited you to their party</div><button class="btn go" data-acc="${dn(t.party)}">Join</button><button class="btn ghost" data-dec="${dn(t.party)}">\u2715</button></div>`).join(""),e.querySelectorAll("[data-acc]").forEach(t=>t.onclick=()=>this.send({t:"accept",party:t.dataset.acc})),e.querySelectorAll("[data-dec]").forEach(t=>t.onclick=()=>this.send({t:"decline",party:t.dataset.dec})))}renderChat(){let e=yi().querySelector(".chatlog");e&&(e.innerHTML=this.chatLog.map(t=>`<div><b>${dn(t.from)}:</b> ${dn(t.text)}</div>`).join(""),e.scrollTop=1e9)}renderPage(){let e=yi().querySelector(".page");if(!e)return;let t=this.isLeader();if(this.tab==="play")e.innerHTML=`<h2 style="margin:6px 0 12px;letter-spacing:.1em">SELECT MODE</h2><div class="grid modes">${Gd.map(n=>`<div class="mode panel ${this.selMode===n.id?"on":""}" data-mode="${n.id}"><span class="tag">${n.max} players</span><h3>${dn(n.name)}</h3><p>${dn(n.desc)}</p></div>`).join("")}</div>
        <div class="opts"><span>Rules</span><div class="seg" id="buildSeg"><button data-b="1" class="${this.build?"on":""}">Build</button><button data-b="0" class="${this.build?"":"on"}">Zero Build</button></div>
        <span>Bots</span><div class="seg" id="botSeg">${["Easy","Normal","Hard"].map((n,s)=>`<button data-d="${s}" class="${this.bots===s?"on":""}">${n}</button>`).join("")}</div>
        ${Dn?'<span>Lobby</span><span class="credit">Your party + bots (the leader hosts)</span>':`<span>Lobby</span><div class="seg" id="privSeg"><button data-p="0" class="${this.priv?"":"on"}">Public (fill)</button><button data-p="1" class="${this.priv?"on":""}">Private (party only + bots)</button></div>`}</div>
        ${t?"":'<p class="credit">Only the party leader can change the mode.</p>'}`,t&&(e.querySelectorAll("[data-mode]").forEach(n=>n.onclick=()=>{this.selMode=n.dataset.mode,this.send({t:"mode",mode:this.selMode,build:this.build,bots:this.bots}),on.click(),this.renderPage(),this.renderBottom()}),e.querySelectorAll("[data-b]").forEach(n=>n.onclick=()=>{this.build=n.dataset.b==="1",this.send({t:"mode",mode:this.selMode,build:this.build,bots:this.bots}),this.renderPage(),this.renderBottom()}),e.querySelectorAll("[data-d]").forEach(n=>n.onclick=()=>{this.bots=+n.dataset.d,this.send({t:"mode",mode:this.selMode,build:this.build,bots:this.bots}),this.renderPage()}),e.querySelectorAll("[data-p]").forEach(n=>n.onclick=()=>{this.priv=n.dataset.p==="1",this.renderPage()}));else if(this.tab==="locker"){let n=zi(this.user.xp||0);e.innerHTML=`<div class="cols"><div><h2 style="margin:6px 0 12px;letter-spacing:.1em">LOCKER</h2><div class="grid skins">${Us.map(o=>`<div class="skin panel ${o.level>n?"locked":""} ${this.user.skin===o.id?"on":""}" data-skin="${o.id}"><div class="sw">${o.variants[this.user.skin===o.id?this.user.variant:0].map(a=>`<i style="background:${a}"></i>`).join("")}</div><b>${dn(o.name)}</b><small>${o.level>n?"Unlocks at level "+o.level:dn(o.desc)}</small></div>`).join("")}</div></div>
        <div class="box panel"><h3>Style</h3><div id="variants" class="row"></div><h3 style="margin-top:18px">Emote</h3><div class="row" id="emotes">${kg.map(o=>`<button class="btn ${this.user.emote===o.id?"":"ghost"}" data-em="${o.id}" ${o.level>n?"disabled":""}>${dn(o.name)}${o.level>n?" (Lv "+o.level+")":""}</button>`).join("")}</div><p class="credit">Earn XP by playing: eliminations, damage, placement and wins.</p></div></div>`;let s=Us.find(o=>o.id===this.user.skin)||Us[0];e.querySelector("#variants").innerHTML=s.variants.map((o,a)=>`<button class="btn ${this.user.variant===a?"":"ghost"}" data-var="${a}" style="display:flex;gap:2px">${o.slice(0,3).map(l=>`<i style="width:14px;height:14px;background:${l};display:inline-block"></i>`).join("")}</button>`).join("");let r=async o=>{try{this.user=await Vs("/api/locker",{skin:this.user.skin,variant:this.user.variant,emote:this.user.emote,...o}),on.click(),this.renderPage(),this.scene?.setParty(this.party?.members?.map(a=>a.name===this.user.name?{...a,skin:this.user.skin,variant:this.user.variant}:a)||[{name:this.user.name,skin:this.user.skin,variant:this.user.variant}],this.user.name)}catch(a){Kn(a.message)}};e.querySelectorAll("[data-skin]").forEach(o=>o.onclick=()=>{let a=Us.find(l=>l.id===o.dataset.skin);if(a.level>n)return Kn("Unlocks at level "+a.level);r({skin:a.id,variant:0})}),e.querySelectorAll("[data-var]").forEach(o=>o.onclick=()=>r({variant:+o.dataset.var})),e.querySelectorAll("[data-em]").forEach(o=>o.onclick=()=>r({emote:o.dataset.em}))}else if(this.tab==="party"){let n=this.party,s=this.isLeader();e.innerHTML=`<div class="cols"><div class="box panel"><h3>Your party</h3><div class="row">Party code: <b style="font-size:22px;letter-spacing:.2em;color:#ffd166">${dn(n?.code||"\u2026")}</b><button class="btn ghost" id="copyCode">Copy</button></div>
        <div class="list">${(n?.members||[]).map(a=>`<div class="it"><span class="grow">${a.name===n.leader?"\u2605 ":""}${dn(a.name)} <small class="credit">Lv ${a.level} \xB7 ${a.online?"online":"offline"}</small></span>${a.name!==this.user.name?`<button class="btn ghost" data-mute="${dn(a.name)}">${this.voice.muted.has(a.name)?"Unmute":"Mute"}</button>`:""}${s&&a.name!==this.user.name?`${Dn?"":`<button class="btn ghost" data-promote="${dn(a.name)}">Make leader</button>`}<button class="btn danger" data-kick="${dn(a.name)}">Kick</button>`:""}</div>`).join("")}</div>
        ${Dn?"":'<div class="row"><input type="text" id="invName" placeholder="Invite by username" maxlength="16"><button class="btn" id="invBtn">Invite</button></div>'}
        <div class="row"><input type="text" id="joinCode" placeholder="Join with party code" maxlength="8" style="text-transform:uppercase"><button class="btn" id="joinBtn">Join</button></div>
        <div class="row"><button class="btn danger" id="leaveParty" ${(n?.members?.length||1)<2?"disabled":""}>Leave party</button></div>
        <p class="credit">${Dn?"Share the code with friends \u2014 they type it here to join. The party leader (\u2605) hosts the match on their computer, so the leader needs a decent PC and connection. Bots fill the rest of the lobby. Online accounts and matchmaking are coming soon.":"Share the code with friends \u2014 they type it here to join. Up to 4 per party. Parties play Squads / Duos together, or fill the same Solo lobby."}</p></div>
        <div class="box panel" style="min-width:380px"><h3>Party chat</h3><div class="chatlog"></div><div class="row"><input type="text" id="chatIn" placeholder="Message" maxlength="200" style="flex:1"><button class="btn" id="chatBtn">Send</button></div>
        <h3 style="margin-top:16px">Voice</h3><div class="seg" id="voiceSeg">${["off","ptt","open"].map(a=>`<button data-v="${a}" class="${ot.voice===a?"on":""}">${a==="off"?"Off":a==="ptt"?"Push to talk ("+yn(ot.keys.ptt)+")":"Open mic"}</button>`).join("")}</div>
        <p class="credit">Voice is peer-to-peer with your party (works in the lobby and in matches).</p></div></div>`,this.renderChat(),e.querySelector("#copyCode").onclick=()=>{navigator.clipboard?.writeText(n?.code||""),Kn("Party code copied")};let r=e.querySelector("#invBtn");r&&(r.onclick=()=>{let a=e.querySelector("#invName").value.trim();a&&this.send({t:"invite",to:a})}),e.querySelector("#joinBtn").onclick=()=>{let a=e.querySelector("#joinCode").value.trim();a&&this.send({t:"join",code:a})},e.querySelector("#leaveParty").onclick=()=>this.send({t:"leave"});let o=()=>{let a=e.querySelector("#chatIn");a.value.trim()&&this.send({t:"chat",text:a.value}),a.value=""};e.querySelector("#chatBtn").onclick=o,e.querySelector("#chatIn").onkeydown=a=>{a.key==="Enter"&&o()},e.querySelectorAll("[data-kick]").forEach(a=>a.onclick=()=>this.send({t:"kick",name:a.dataset.kick})),e.querySelectorAll("[data-promote]").forEach(a=>a.onclick=()=>this.send({t:"promote",name:a.dataset.promote})),e.querySelectorAll("[data-mute]").forEach(a=>a.onclick=()=>{this.voice.toggleMute(a.dataset.mute),this.renderPage()}),e.querySelectorAll("[data-v]").forEach(a=>a.onclick=async()=>{ot.voice=a.dataset.v,Oi();try{await this.voice.enable(),ot.voice!=="off"&&Kn("Voice on")}catch(l){Kn(l.message),Oi()}this.renderPage()})}else if(this.tab==="career"){let n=this.user;e.innerHTML=`<div class="cols"><div class="box panel"><h3>Career</h3><div class="row"><span class="lvl"><span class="num">${zi(n.xp||0)}</span></span> ${n.xp||0} XP</div><div class="list"><div class="it"><span class="grow">Matches</span>${n.matches||0}</div><div class="it"><span class="grow">Wins</span>${n.wins||0}</div><div class="it"><span class="grow">Eliminations</span>${n.kills||0}</div></div>${Dn?'<p class="soon">Online accounts coming soon. Your profile is stored in this browser.</p><div class="row"><button class="btn" id="expBtn">Export profile code</button></div><textarea id="expOut" readonly style="width:100%;height:70px;display:none"></textarea>':""}</div><div class="box panel"><h3>${Dn?"Profiles on this device":"Top players"}</h3><div class="list" id="lb">Loading\u2026</div></div></div>`;let s=e.querySelector("#expBtn");s&&(s.onclick=()=>{let r=e.querySelector("#expOut");r.value=Jv(),r.style.display="block",r.select(),navigator.clipboard?.writeText(r.value).then(()=>Kn("Profile code copied \u2014 keep it private, it can sign in as you")).catch(()=>{})}),Vs("/api/leaderboard").then(r=>{let o=e.querySelector("#lb");o&&(o.innerHTML=r.map((a,l)=>`<div class="it"><span class="grow">${l+1}. ${dn(a.name)}</span>Lv ${zi(a.xp)} \xB7 ${a.wins} wins</div>`).join(""))}).catch(()=>{})}else this.tab==="settings"&&(e.innerHTML="",e.appendChild(Lp(()=>this.r.applySettings())))}};function Lp(i){let e=document.createElement("div");e.className="settings box panel";let t="graphics",n=()=>{let s=ot,r=(c,u,d,h,f,p=_=>String(_))=>`<div class="set"><label>${u}</label><input type="range" data-k="${c}" min="${d}" max="${h}" step="${f}" value="${s[c]}"><span class="v">${p(s[c])}</span></div>`,o=(c,u,d)=>`<div class="set"><label>${u}</label><div class="seg">${d.map(([h,f])=>`<button data-seg="${c}" data-val="${h}" class="${String(s[c])===String(h)?"on":""}">${f}</button>`).join("")}</div><span></span></div>`,a="";t==="graphics"?a=o("preset","Quality preset",[["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"],["custom","Custom"]])+r("resScale","Resolution scale",.5,1.5,.05,c=>Math.round(c*100)+"%")+r("viewDist","View distance",300,2600,50,c=>c+" m")+o("shadows","Shadows",[[0,"Off"],[1,"Low"],[2,"Medium"],[3,"High"]])+o("textures","Textures",[[0,"Low (flat)"],[1,"High"]])+o("effects","Effects",[[0,"Low"],[1,"Medium"],[2,"High"]])+o("water","Water",[[0,"Simple"],[1,"Waves"]])+o("aa","Anti-aliasing (reload)",[[!1,"Off"],[!0,"MSAA"]])+o("fpsCap","FPS cap",[[0,"Unlimited"],[30,"30"],[60,"60"],[120,"120"],[144,"144"]])+o("showFps","FPS / ping counter",[[!1,"Off"],[!0,"On"]])+r("fov","Field of view",60,110,1,c=>c+"\xB0"):t==="controls"?a=r("sens","Mouse sensitivity",.1,5,.05,c=>c.toFixed(2))+r("adsSens","Aim (ADS) sensitivity",.1,2,.05,c=>c.toFixed(2))+o("invertY","Invert Y",[[!1,"Off"],[!0,"On"]])+o("camera","Camera",[["third","Third person"],["first","First person"]])+o("toggleSprint","Sprint mode",[[!1,"Auto-sprint (hold to walk)"],[!0,"Toggle"]])+o("toggleAds","Aim mode",[[!1,"Hold"],[!0,"Toggle"]]):t==="build"?a=o("simpleBuild","Simple Build (one-key combos)",[[!1,"Off"],[!0,"On"]])+o("simpleEdit","Simple Edit (press edit to cycle presets)",[[!1,"Off"],[!0,"On"]])+o("editOnRelease","Confirm edit on release",[[!1,"Off"],[!0,"On"]])+o("showDamage","Damage numbers",[[!1,"Off"],[!0,"On"]])+`<p class="credit">Simple Build: ${yn(s.keys.rushCombo)} places a floor + ramp + wall in front of you, ${yn(s.keys.boxCombo)} boxes you in with four walls and a cone. Simple Edit: aim at a wall/floor and press ${yn(s.keys.edit)} to cycle door \u2192 window \u2192 arch \u2192 half \u2192 reset. Normal edit: press ${yn(s.keys.edit)}, click tiles (or 1\u20134 for presets) and press ${yn(s.keys.edit)} again.</p>`:t==="keys"?a=Object.keys(ao).map(c=>`<div class="set"><label>${Rg[c]||c}</label><button class="keybtn" data-key="${c}">${yn(s.keys[c])}</button><span></span></div>`).join("")+'<div class="row"><button class="btn ghost" id="resetKeys">Reset to defaults</button></div>':t==="audio"&&(a=r("master","Master volume",0,1,.05,c=>Math.round(c*100)+"%")+r("sfx","Effects",0,1,.05,c=>Math.round(c*100)+"%")+r("voiceVol","Voice chat volume",0,1,.05,c=>Math.round(c*100)+"%")+o("voice","Voice chat",[["off","Off"],["ptt","Push to talk"],["open","Open mic"]])),e.innerHTML=`<div class="tabs2">${[["graphics","Graphics"],["controls","Controls"],["build","Build & Edit"],["keys","Keybinds"],["audio","Audio & Voice"]].map(([c,u])=>`<button data-t="${c}" class="${t===c?"on":""}">${u}</button>`).join("")}</div>${a}`,e.querySelectorAll("[data-t]").forEach(c=>c.onclick=()=>{t=c.dataset.t,n()}),e.querySelectorAll("input[type=range]").forEach(c=>c.oninput=()=>{let u=c.dataset.k;ot[u]=+c.value,["resScale","viewDist"].includes(u)&&(ot.preset="custom"),Oi(),i(),c.nextElementSibling.textContent=c.value}),e.querySelectorAll("[data-seg]").forEach(c=>c.onclick=async()=>{let u=c.dataset.seg,d=c.dataset.val,h=d==="true"?!0:d==="false"?!1:isNaN(+d)?d:+d;if(u==="preset"?zd(h):(ot[u]=h,["shadows","textures","effects","water","aa"].includes(u)&&(ot.preset="custom"),Oi()),u==="voice")try{await window.__voice?.enable()}catch(f){Kn(f.message)}u==="textures"&&Kn("Texture change applies to the next match"),u==="aa"&&Kn("Anti-aliasing applies after reloading the page"),i(),n()}),e.querySelectorAll("[data-key]").forEach(c=>c.onclick=()=>{let u=c.dataset.key;c.classList.add("wait"),c.textContent="Press a key\u2026";let d=h=>{h.preventDefault(),h.stopPropagation();let f=h instanceof KeyboardEvent?h.code==="Escape"?ot.keys[u]:h.code:"Mouse"+h.button;f==="Mouse0"||f==="Mouse2"||(ot.keys[u]=f,Oi(),removeEventListener("keydown",d,!0),removeEventListener("mousedown",d,!0),n())};addEventListener("keydown",d,!0),addEventListener("mousedown",d,!0)});let l=e.querySelector("#resetKeys");l&&(l.onclick=()=>{ot.keys={...ao},Oi(),n()})};return n(),e}var Tt=(i,e=document)=>e.querySelector(i),Fn=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),yh=class{g;el;mm;mapImg=null;textT=0;constructor(e){this.g=e,this.el=document.getElementById("hud"),this.el.innerHTML="",this.el.classList.remove("hidden")}loading(e){let t=Tt(".loading",this.el);if(!e){t?.remove();return}t||(t=document.createElement("div"),t.className="loading",this.el.appendChild(t)),t.innerHTML=`<div class="title-logo"><span class="a">Riptide</span><span class="b">Royale</span></div><div class="spinner"></div><div>${Fn(e)}</div><div class="tip">Tip: ${Fn(sx[Math.floor(Math.random()*sx.length)])}</div>`}setup(){let e=this.g;if(this.el.insertAdjacentHTML("beforeend",`
      <div class="vignette"></div><div class="storm-tint hidden"></div>
      <div class="cross"><i class="c"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i></div>
      <div class="hitm"><i style="left:0;top:0;transform:rotate(45deg)"></i><i style="right:0;top:0;transform:rotate(-45deg)"></i><i style="left:0;bottom:0;transform:rotate(-45deg)"></i><i style="right:0;bottom:0;transform:rotate(45deg)"></i></div>
      <canvas class="minimap" width="210" height="210"></canvas>
      <div class="topinfo"></div>
      <div class="feed"></div>
      <div class="storm-warn hidden"></div>
      <div class="center-msg hidden"></div>
      <div class="prompt hidden"></div>
      <div class="progress hidden"><i></i></div>
      <div class="vitals"><div class="bar sh"><i></i><span></span></div><div class="bar hp"><i></i><span></span></div></div>
      <div class="buildbar hidden"></div>
      <div class="hotbar"></div>
      <div class="ammo"></div>
      <div class="mats"></div>
      <div class="chatbox"><div class="lines"></div></div>
      <div class="voice-ind"></div>
      <div class="fps hidden"></div>
      <div class="spec hidden"></div>
      <div class="dmgs"></div>`),this.mm=Tt(".minimap",this.el),this.buildMapImage(),e.mode.id==="soccer"){for(let t of[".vitals",".hotbar",".ammo",".mats",".cross",".minimap"])Tt(t,this.el).classList.add("hidden");this.el.insertAdjacentHTML("beforeend",'<div class="soccer-score panel"><div style="color:#33e1ff" class="s1">0</div><div class="clock">5:00</div><div style="color:#ff9f1c" class="s2">0</div></div><div class="boost">0</div>')}e.build||Tt(".mats",this.el).classList.add("hidden"),this.inv()}buildMapImage(){let e=this.g.map,t=256,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d"),r=s.createImageData(t,t);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=Math.floor(a/t*(e.grid-1)),c=Math.floor(o/t*(e.grid-1)),u=e.heights[c*e.grid+l],d,h,f;if(e.kind==="pitch")d=47,h=143,f=92;else if(e.kind==="box")d=120,h=130,f=140;else if(u<0){let _=Math.min(1,-u/14);d=20-_*10,h=110-_*50,f=150-_*40}else if(u<2.4)d=214,h=196,f=150;else{let _=Math.min(1,u/50);d=70+_*80,h=130+_*40,f=90+_*70}let p=(o*t+a)*4;r.data[p]=d,r.data[p+1]=h,r.data[p+2]=f,r.data[p+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(40,40,50,.6)";for(let o of e.props)if(o.kind===0||o.kind===1){let a=(o.minX+e.half)/e.size*t,l=(o.minZ+e.half)/e.size*t;s.fillRect(a,l,Math.max(1,(o.maxX-o.minX)/e.size*t),Math.max(1,(o.maxZ-o.minZ)/e.size*t))}this.mapImg=n}drawMap(e,t){let n=this.g,s=n.map;if(!s||!this.mapImg)return;let r=e.getContext("2d"),o=e.width,a=n.renderPos(),l=t?s.size:Math.min(s.size,s.kind==="br"?420:s.size),c=t?0:Math.max(-s.half+l/2,Math.min(s.half-l/2,a.x)),u=t?0:Math.max(-s.half+l/2,Math.min(s.half-l/2,a.z)),d=_=>(_-c)/l*o+o/2,h=_=>(_-u)/l*o+o/2;r.fillStyle="#0a3550",r.fillRect(0,0,o,o);let f=this.mapImg.width/s.size;if(r.drawImage(this.mapImg,(c-l/2+s.half)*f,(u-l/2+s.half)*f,l*f,l*f,0,0,o,o),t||s.kind!=="br"){r.font=(t?13:10)+"px sans-serif",r.fillStyle="#fff",r.textAlign="center";for(let _ of s.pois)r.strokeStyle="#000",r.lineWidth=3,r.strokeText(_.name.toUpperCase(),d(_.x),h(_.z)),r.fillText(_.name.toUpperCase(),d(_.x),h(_.z))}else{r.font="10px sans-serif",r.fillStyle="#fff",r.textAlign="center";for(let _ of s.pois)Math.abs(_.x-c)<l/2&&Math.abs(_.z-u)<l/2&&r.fillText(_.name.toUpperCase(),d(_.x),h(_.z))}if(n.storm){let[_,y,g,x,T,M]=n.storm;r.save(),r.beginPath(),r.rect(0,0,o,o),r.arc(d(_),h(y),g/l*o,0,Math.PI*2,!0),r.fillStyle="rgba(120,40,200,.35)",r.fill("evenodd"),r.restore(),r.strokeStyle="#c58bff",r.lineWidth=2,r.beginPath(),r.arc(d(_),h(y),g/l*o,0,Math.PI*2),r.stroke(),r.strokeStyle="#fff",r.lineWidth=1.5,r.setLineDash([5,4]),r.beginPath(),r.arc(d(x),h(T),M/l*o,0,Math.PI*2),r.stroke(),r.setLineDash([])}n.phase==="bus"&&n.bus&&(r.strokeStyle="rgba(255,255,255,.7)",r.setLineDash([6,6]),r.beginPath(),r.moveTo(d(n.bus.x0),h(n.bus.z0)),r.lineTo(d(n.bus.x1),h(n.bus.z1)),r.stroke(),r.setLineDash([]));let p=n.myTeam();for(let _ of n.players.values()){if(_.id===n.you||!_.snaps.length||n.mode.team<=1&&n.mode.id!=="soccer"||_.team!==p||!_.alive)continue;let y=_.snaps[_.snaps.length-1];r.fillStyle="#7cffb0",r.beginPath(),r.arc(d(y.x),h(y.z),4,0,Math.PI*2),r.fill()}r.save(),r.translate(d(a.x),h(a.z)),r.rotate(-n.yaw),r.fillStyle="#ffd166",r.beginPath(),r.moveTo(0,-7),r.lineTo(5,6),r.lineTo(0,3),r.lineTo(-5,6),r.closePath(),r.fill(),r.restore()}frame(e){let t=this.g;if(!t.map||!Tt(".vitals",this.el))return;this.textT+=e;let n=t.zoom()>2,s=t.curItem(),r=s?Tn[s.id]:null,o=r?(t.ads?r.adsSpread:r.spread)*(t.st.g?1:1.8)*900+t.recoil*10+4:6,a=Tt(".cross",this.el);a.style.display=n||t.mode.id==="soccer"?"none":"";let l=a.querySelectorAll("i"),c=(v,A)=>v.style.cssText=A;if(c(l[1],`width:8px;height:2px;left:${-o-8}px;top:-1px`),c(l[2],`width:8px;height:2px;left:${o}px;top:-1px`),c(l[3],`width:2px;height:8px;left:-1px;top:${-o-8}px`),c(l[4],`width:2px;height:8px;left:-1px;top:${o}px`),n&&!Tt(".scope",this.el)&&this.el.insertAdjacentHTML("beforeend",'<div class="scope" style="position:absolute;inset:0;background:radial-gradient(circle at center, transparent 32vh, #000 32.3vh);pointer-events:none"><div style="position:absolute;left:50%;top:0;bottom:0;width:1px;background:#000"></div><div style="position:absolute;top:50%;left:0;right:0;height:1px;background:#000"></div></div>'),n||Tt(".scope",this.el)?.remove(),Tt(".vignette",this.el).classList.toggle("hurt",performance.now()-t.lastHurt<250),this.textT<.08)return;if(this.textT=0,this.drawMap(this.mm,!1),t.showMap){let v=Tt(".bigmap",this.el);v&&this.drawMap(v,!0)}let u=[];t.mode.map==="br"&&u.push(`<div class="chip"><small>ALIVE</small>${t.alive}</div>`);let d=t.mode.id==="soccer";if(d||u.push(`<div class="chip"><small>ELIMS</small>${t.inv.kills||0}</div>`),t.mode.id==="gungame"&&u.push(`<div class="chip"><small>WEAPON</small>${(t.inv.gg||0)+1}/${Ug.length}</div>`),t.mode.id==="boxfight"){let v=t.roundScore||[0,0];u.push(`<div class="chip"><small>ROUNDS</small><span style="color:#33e1ff">${v[0]}</span> \u2013 <span style="color:#ff9f1c">${v[1]}</span></div>`)}else t.mode.team>1&&t.mode.map!=="br"&&!d&&u.push(`<div class="chip" style="color:#33e1ff">${t.teamScore[1]||0}</div><div class="chip" style="color:#ff9f1c">${t.teamScore[2]||0}</div>`);if(t.storm){let[,,,,,,v,A,E]=t.storm;u.push(`<div class="chip"><small>${E?"SURGE CLOSING":"SURGE "+(v+1)+"/"+Ng.length}</small>${sc(A)}</div>`)}t.phase==="warmup"&&t.warmupEnd&&u.push(`<div class="chip"><small>DROP IN</small>${sc(Math.max(0,(t.warmupEnd-t.serverNow())/1e3))}</div>`),t.endAt&&t.mode.respawn&&!d&&u.push(`<div class="chip"><small>TIME</small>${sc(Math.max(0,(t.endAt-t.serverNow())/1e3))}</div>`),ot.showFps&&u.push(`<div class="chip"><small>PING</small>${t.pingMs}</div>`),Tt(".topinfo",this.el).innerHTML=u.join(""),Tt(".bar.hp i",this.el).style.width=t.inv.hp+"%",Tt(".bar.hp span",this.el).textContent=String(t.inv.hp),Tt(".bar.sh i",this.el).style.width=t.inv.sh+"%",Tt(".bar.sh span",this.el).textContent=String(t.inv.sh);let h=t.renderPos(),f=!!t.storm&&Math.hypot(h.x-t.storm[0],h.z-t.storm[1])>t.storm[2]&&t.inv.alive;Tt(".storm-tint",this.el).classList.toggle("hidden",!f);let p=Tt(".storm-warn",this.el);t.storm&&t.inv.alive&&Math.hypot(h.x-t.storm[3],h.z-t.storm[4])>t.storm[5]&&t.storm[8]===0&&t.storm[7]<25?(p.classList.remove("hidden"),p.textContent="Move to the safe zone \u2014 the Surge closes in "+sc(t.storm[7])):p.classList.add("hidden");let _=Tt(".prompt",this.el),y=t.st.m===3?`<kbd>${yn(ot.keys.jump)}</kbd> Jump from the dropship`:t.editing?`Click tiles \xB7 <kbd>1</kbd>-<kbd>4</kbd> presets \xB7 <kbd>${yn(ot.keys.edit)}</kbd> confirm \xB7 Right-click reset`:t.promptText();_.classList.toggle("hidden",!y),y&&(_.innerHTML=y);let g=Tt(".progress",this.el),x=t.serverNow(),T=t.inv.reloadEnd||t.inv.useEnd;if(T&&T>x){g.classList.remove("hidden");let v=t.inv.reloadEnd?(Tn[t.curItem()?.id||""]?.reload||2)*1e3:(sr[t.inv.useItem]?.use||2)*1e3;Tt("i",g).style.width=Math.max(0,Math.min(100,100-(T-x)/v*100))+"%"}else g.classList.add("hidden");let M=Tt(".buildbar",this.el);M.classList.toggle("hidden",t.slot!==-2),t.slot===-2&&(M.innerHTML=["w","f","r","c"].map((v,A)=>`<div class="${t.buildType===v?"on":""}">${yn(ot.keys[["wall","floor","ramp","roof"][A]])} ${["Wall","Floor","Ramp","Cone"][A]}</div>`).join("")+(ot.simpleBuild?`<div>${yn(ot.keys.rushCombo)} Rush</div><div>${yn(ot.keys.boxCombo)} Box</div>`:""));let R=Tt(".spec",this.el);if(!t.inv.alive&&!t.ended){R.classList.remove("hidden");let v=t.players.get(t.spectating);R.innerHTML=t.mode.respawn?`Respawning in ${Math.max(0,Math.ceil((t.inv.respawnAt-t.serverNow())/1e3))}\u2026`:`${v?"Spectating <b>"+Fn(v.name)+"</b> \xB7 ":""}<kbd>${yn(ot.keys.jump)}</kbd> next player \xB7 <button class="btn" id="leaveBtn">Return to lobby</button>`;let A=document.getElementById("leaveBtn");A&&(A.onclick=()=>t.exit("left"))}else R.classList.add("hidden");let w=Tt(".fps",this.el);if(w.classList.toggle("hidden",!ot.showFps),ot.showFps&&(w.textContent=t.fps+" fps \xB7 "+t.pingMs+" ms"),t.mode.id==="soccer"&&t.car){Tt(".s1",this.el).textContent=t.car.s[0],Tt(".s2",this.el).textContent=t.car.s[1],Tt(".clock",this.el).textContent=sc(Math.max(0,(t.endAt-t.serverNow())/1e3));let v=t.car.bo.find(A=>A[0]===t.you);Tt(".boost",this.el).textContent=String(v?v[1]:0)}let m=window.__voice?.status?.()||[];Tt(".voice-ind",this.el).innerHTML=m.map(v=>`<div class="${v.talking?"talk":""}">${v.talking?"\u{1F50A}":"\xB7"} ${Fn(v.name)}</div>`).join("")}inv(){let e=this.g;if(!Tt(".hotbar",this.el))return;let t=[];t.push(`<div class="slot ${e.slot===-1?"on":""}"><span class="k">${yn(ot.keys.pickaxe)}</span><div class="nm">Harvest Tool</div></div>`);for(let r=0;r<5;r++){let o=e.inv.inv[r];if(!o){t.push(`<div class="slot ${e.slot===r?"on":""}"><span class="k">${r+1}</span></div>`);continue}let a=Tn[o.id];t.push(`<div class="slot ${e.slot===r?"on":""}" style="border-color:${e.slot===r?"#fff":us[o.r]}"><span class="k">${r+1}</span><div class="nm">${Fn(Aa(o.id))}</div><span class="ct">${a&&a.kind!=="throw"?o.ammo??"":o.n>1||!a?o.n:""}</span><i class="rb" style="background:${us[o.r]}"></i></div>`)}Tt(".hotbar",this.el).innerHTML=t.join("");let n=e.curItem(),s=n?Tn[n.id]:null;Tt(".ammo",this.el).innerHTML=s&&s.ammo?`<div class="mag">${n.ammo??0}</div><div class="res">${e.inv.ammo?.[s.ammo]??0} ${s.ammo}</div><div class="res" style="color:${us[n.r]}">${Dg[n.r]} ${Fn(s.name)}</div>`:n&&sr[n.id]?`<div class="res">${Fn(sr[n.id].name)} \xD7${n.n} \u2014 click to use</div>`:"",Tt(".mats",this.el).innerHTML=[0,1,2].map(r=>`<div class="mat ${e.inv.matSel===r?"on":""}">${Ig[r]}<b>${e.inv.mats[r]}</b></div>`).join("")}center(e,t,n=!1){let s=Tt(".center-msg",this.el);s&&(s.textContent=e,s.classList.remove("hidden"),s.style.fontSize=n?"20px":"",clearTimeout(s._t),s._t=setTimeout(()=>s.classList.add("hidden"),t))}feed(e,t,n,s,r){let o=Tt(".feed",this.el);if(!o)return;let a=document.createElement("div");for(r&&(a.className="me"),a.innerHTML=e&&e!==t?`${Fn(e)} <span style="color:#8fb3c9">[${Fn(n||"\u2014")}${s?" \u25CE":""}]</span> ${Fn(t)}`:`${Fn(t)} ${n==="storm"||!n?"was caught by the Surge":"was eliminated"}`,o.prepend(a);o.children.length>6;)o.lastChild.remove()}damage(e){let t=Tt(".hitm",this.el);if(t.classList.add("on"),t.classList.toggle("head",!!e.h),setTimeout(()=>t.classList.remove("on"),120),!ot.showDamage)return;let n=this.g.players.get(e.id),s=n?.snaps[n.snaps.length-1];if(!s)return;let r=new this.g.r.camera.position.constructor(s.x,s.y+2.1,s.z).project(this.g.r.camera);if(r.z>1)return;let o=document.createElement("div");o.className="dmgnum"+(e.h?" hd":e.s?" sh":""),o.style.left=(r.x+1)/2*innerWidth+(Math.random()-.5)*30+"px",o.style.top=(1-r.y)/2*innerHeight+"px",o.textContent=e.d,Tt(".dmgs",this.el).appendChild(o),setTimeout(()=>o.remove(),800)}xp(e,t){this.toast(`+${e} XP${t?" \xB7 Victory bonus!":""}`)}toast(e){let t=document.getElementById("toast"),n=document.createElement("div");n.textContent=e,t.appendChild(n),setTimeout(()=>n.remove(),3600)}chat(e,t){let n=Tt(".chatbox .lines",this.el);if(!n)return;let s=document.createElement("div");for(s.innerHTML=`<b>${Fn(e)}:</b> ${Fn(t)}`,n.appendChild(s);n.children.length>8;)n.firstChild.remove();setTimeout(()=>s.remove(),12e3)}openChat(){let e=this.g,t=Tt(".chatbox",this.el);if(!t||Tt("input",t))return;e.chatOpen=!0,document.exitPointerLock?.();let n=document.createElement("input");n.type="text",n.maxLength=140,n.placeholder="Say something (Enter to send, Esc to cancel)",t.appendChild(n),n.focus();let s=()=>{n.remove(),e.chatOpen=!1,e.requestLock()};n.onkeydown=r=>{if(r.stopPropagation(),r.key==="Enter"){let o=n.value.trim();o&&e.send({t:"chat",text:o}),s()}r.key==="Escape"&&s()}}board(e){if(Tt(".scoreboard",this.el)?.remove(),!e)return;let t=this.g,n=[...t.players.values()].map(s=>`<tr><td>${Fn(s.name)}${s.bot?' <small style="color:#8fb3c9">BOT</small>':""}</td><td>${t.mode.team>1?s.team===1?"Reef":s.team===2?"Tide":s.team:""}</td><td>${s.alive?"alive":"\u2014"}</td></tr>`).join("");this.el.insertAdjacentHTML("beforeend",`<div class="scoreboard panel"><table><tr><th>Player</th><th>Team</th><th>Status</th></tr>${n}</table></div>`)}bigMap(e){Tt(".bigmap",this.el)?.remove(),e&&(this.el.insertAdjacentHTML("beforeend",'<canvas class="bigmap" width="720" height="720"></canvas>'),this.drawMap(Tt(".bigmap",this.el),!0))}end(e){let t=this.g,n=e.board.find(o=>o.id===t.you),s=e.winner===t.players.get(t.you)?.name||n&&n.place===1||t.mode.team>1&&e.winner===(t.myTeam()===1?"Team Reef":"Team Tide"),r=e.board.filter(o=>!o.bot||o.kills>0).sort((o,a)=>a.kills-o.kills||a.dmg-o.dmg).slice(0,16).map(o=>`<tr${o.id===t.you?' style="color:#7cffb0"':""}><td>${Fn(o.name)}${o.bot?" <small>BOT</small>":""}</td><td>${o.kills}</td><td>${o.dmg}</td><td>${o.place||""}</td></tr>`).join("");this.el.insertAdjacentHTML("beforeend",`<div class="endscreen"><h1 style="color:${s?"#ffd166":"#e8f6ff"}">${s?"VICTORY":"MATCH OVER"}</h1><div>${s?"You won the riptide.":"Winner: "+Fn(e.winner)}</div>
      <table><tr><th>Player</th><th>Elims</th><th>Damage</th><th>Place</th></tr>${r}</table><button class="btn big go" id="backLobby">Back to lobby</button></div>`),document.getElementById("backLobby").onclick=()=>t.exit("ended")}pause(e){let t=this.g;Tt(".pause",this.el)?.remove(),e&&(this.el.insertAdjacentHTML("beforeend",'<div class="pause"><div class="panel"><h2 style="margin:0">Paused</h2><button class="btn go big" id="pResume">Resume</button><button class="btn" id="pSettings">Settings</button><div id="pSet"></div><button class="btn danger" id="pLeave">Leave match</button></div></div>'),Tt("#pResume",this.el).onclick=()=>{t.paused=!1,this.pause(!1),t.requestLock()},Tt("#pLeave",this.el).onclick=()=>t.exit("left"),Tt("#pSettings",this.el).onclick=()=>{let n=Tt("#pSet",this.el);n.innerHTML="",n.appendChild(Lp(()=>{t.r.applySettings()}))})}destroy(){this.el.innerHTML="",this.el.classList.add("hidden")}};function sc(i){return i=Math.round(i),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")}var sx=["Build a ramp and a wall together with Simple Build (B) to push safely.","Supply pods glow orange \u2014 they always drop a weapon.","Shield Cells stack to 50 shield, Shield Batteries to 100.","The Surge hurts more every phase \u2014 rotate early.","Edit a wall (G) to cut a window, door or arch.","Gravity Geysers launch everyone nearby into the air.","Press P to switch between first and third person.","Bots fill empty spots so every match starts full."];var ox={},mA=i=>ox[i]||(ox[i]=Gg(i)),vh=class{r;hud;ws;matchId;onExit;map;world;mode;build=!0;you=0;players=new Map;st={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,m:0};prev={...this.st};pending=[];outbox=[];seq=0;acc=0;sendAcc=0;yaw=0;pitch=0;keys=new Set;mouse={l:!1,r:!1};smooth=new ne;serverOffset=NaN;phase="warmup";phaseStart=0;warmupEnd=0;bus=null;endAt=0;inv={inv:[null,null,null,null,null],slot:-1,ammo:{},mats:[0,0,0],matSel:0,hp:100,sh:0,alive:!0};slot=-1;buildType="w";lastSlot=0;editing=null;editSel=0;editDrag=-1;simpleEditIdx=0;ghost=null;ghostOk=!1;lastBuildKey="";lastBuildAt=0;optimistic=new Map;nextFire=0;burst=0;crouch=!1;ads=!1;sprintToggle=!1;storm=null;alive=0;teamScore={};car=null;carPrev=null;carT=0;destroyed=new Set;opened=new Set;running=!0;raf=0;lastFrame=0;fpsT=0;fpsN=0;fps=0;recoil=0;camShake=0;firstPerson=ot.camera==="first";showMap=!1;showBoard=!1;paused=!1;chatOpen=!1;ended=!1;spectating=0;lastHurt=0;carInput={th:0,st:0,j:!1,bo:!1,p:0};carSendAt=0;handlers=[];pingMs=0;constructor(e,t,n){this.r=e,this.matchId=t,this.onExit=n,this.hud=new yh(this),this.connect(),this.bindInput(),this.lastFrame=performance.now(),this.raf=requestAnimationFrame(s=>this.frame(s))}connect(){this.hud.loading("Connecting to match\u2026");let e=Xv(this.matchId);this.ws=e,e.onmessage=t=>{try{this.onMsg(JSON.parse(t.data))}catch(n){console.error(n)}},e.onclose=t=>{this.running&&!this.ended&&(this.hud.toast("Disconnected from match"+(t.reason?": "+t.reason:"")),setTimeout(()=>this.exit("disconnected"),1500))},e.onerror=()=>{}}send(e){this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}serverNow(){return performance.now()+(isNaN(this.serverOffset)?0:this.serverOffset)}onMsg(e){switch(e.t){case"init":this.onInit(e);break;case"s":this.onSnap(e);break;case"inv":this.onInv(e);break;case"phase":if(this.phase=e.phase,e.bus&&(this.bus=e.bus),e.start&&(this.phaseStart=e.start),e.phase==="bus"){this.hud.center("The dropship is launching \u2014 press "+yn(ot.keys.jump)+" to jump",5e3);for(let t of[...this.world.pieces.keys()])this.world.removePiece(t);this.r.piecesDirty=!0}break;case"dmg":this.hud.damage(e),on.hit(!!e.h);break;case"xp":this.hud.xp(e.xp,e.win),window.__onXp?.(e.xp,e.win,this.inv.kills||0);break;case"end":this.onEnd(e);break;case"chat":this.hud.chat(e.from,e.text);break;case"knock":this.st.vy=26,this.st.g=0;break;case"round":this.roundScore=e.score,this.hud.center(e.winner?(e.winner===this.myTeam()?"Round won!":"Round lost")+`  ${e.score[0]} \u2013 ${e.score[1]}`:"Round draw",3500);break;case"pong":this.pingMs=Math.round(performance.now()-e.c);break;case"rtc":window.__voice?.signal(e.from,e.data,"match");break}}onInit(e){this.mode=rr[e.mode],this.build=e.build,this.you=e.you,this.map=mA(e.map),this.world=new cu(this.map),this.r.loadMap(this.map),this.phase=e.phase,this.phaseStart=e.phaseStart,this.warmupEnd=e.warmupEnd,this.bus=e.bus,this.endAt=e.endAt,this.serverOffset=e.now-performance.now(),this.players.clear();for(let[t,n,s,r,o,a]of e.players)this.players.set(t,{id:t,name:n,team:s,skin:r,variant:o,bot:!!a,snaps:[],alive:!0,lastStep:0});for(let t of e.destroyed)this.destroyProp(t);for(let t of e.opened)this.openProp(t);for(let[t,n,s,r,o]of e.pieces)this.applyPiece(t,n,s,r,o);for(let[t,n,s,,r,o,a]of e.loot)this.r.setLoot(t,n,s,r,o,a);this.teamScore=e.teamScore||{},this.hud.setup(),this.hud.loading(null),this.mode.id==="soccer"?this.hud.center("Surf Ball \u2014 W/S drive, A/D steer, Space jump, Shift boost, mouse up/down to aim aerials",6e3):this.phase==="warmup"&&this.hud.center("Warm-up \u2014 practise until the dropship launches",4e3),this.requestLock()}onSnap(e){let t=e.ts-performance.now();isNaN(this.serverOffset)?this.serverOffset=t:this.serverOffset+=(t-this.serverOffset)*(t>this.serverOffset?.3:.02),this.phase=e.ph,this.alive=e.al,e.st&&(this.storm=e.st),e.sc&&(this.teamScore=e.sc),e.end&&(this.endAt=e.end);let n=new Set;for(let _ of e.p){let[y,g,x,T,M,R,w,m,v,A,E,I]=_;n.add(y);let N=this.players.get(y);N&&(N.snaps.push({t:e.ts,x:g,y:x,z:T,yaw:M,pitch:R,flags:w,item:m,m:v,hp:A,vx:E,vz:I}),N.snaps.length>30&&N.snaps.shift(),N.alive=v!==4&&v!==5)}let[s,r,o,a,l,c,u,d]=e.me,h=this.renderPos();if(this.st={x:s,y:r,z:o,vx:a,vy:l,vz:c,g:u,m:d},this.pending=this.pending.filter(_=>_.s>e.ack),d<=2&&this.inv.alive&&this.mode?.id!=="soccer")for(let _ of this.pending)this.world.move(this.st,_,1/30);this.prev={...this.st};let f=this.renderPos(),p=h.clone().sub(f);p.length()<3&&d<=2?this.smooth.add(p):this.smooth.set(0,0,0),this.smooth.length()>3&&this.smooth.set(0,0,0);for(let _ of e.ev||[])this.onEvent(_);if(e.pj)for(let[_,y,g,x,T]of e.pj)this.r.setProjectile(_,co[y],g,x,T);e.car&&(this.carPrev=this.car,this.car={...e.car,at:performance.now()})}onEvent(e){let t=this.st,n=(s,r)=>{let o=s-t.x,a=r-t.z,l=Math.hypot(o,a),c=Math.cos(this.yaw)*o-Math.sin(this.yaw)*a;return[l,l>.1?c/l:0]};switch(e[0]){case"join":this.players.set(e[1],{id:e[1],name:e[2],team:e[3],skin:e[4],variant:e[5],bot:!!e[6],snaps:[],alive:!0,lastStep:0});break;case"leave":this.players.delete(e[1]),this.r.removeChar(e[1]);break;case"pp":{this.applyPiece(e[1],e[2],e[3],e[4],e[5]);let s=Jd(e[1]),[r,o]=n(s.ix*4,s.iz*4);!this.optimistic.has(e[1])&&e[3]===e[4]&&on.build(r,o),this.optimistic.delete(e[1]);break}case"pr":this.world.removePiece(e[1]),this.r.piecesDirty=!0,this.optimistic.delete(e[1]),this.editing?.key===e[1]&&this.stopEdit(!1);break;case"xp":this.destroyProp(e[1]);break;case"co":this.openProp(e[1]);{let s=this.map.props[e[1]],[r]=n(s.minX,s.minZ);r<6&&on.chest()}break;case"ls":this.r.setLoot(e[1],e[2],e[3],e[5],e[6],e[7]);break;case"lr":this.r.removeLoot(e[1]);break;case"sh":{let[,s,r,o,a,l,c,u,d]=e;if(s!==this.you){this.r.tracer(o,a,l,c,u,d);let[h,f]=n(o,l),p=Tn[co[r]];on.shot(p?.cls||"ar",h,f)}e[9]===0&&this.r.hitSpark(c,u,d);break}case"hit":{let[s,r]=n(e[1],e[3]);on.pick(s,r),this.r.hitSpark(e[1],e[2],e[3]);break}case"ex":{this.r.boom(e[1],e[2],e[3],e[4],e[5]);let[s,r]=n(e[1],e[3]);e[5]!=="inkcloud"&&on.boom(s,r),s<25&&(this.camShake=Math.max(this.camShake,.5*(1-s/25)));break}case"k":{let s=this.players.get(e[1]),r=this.players.get(e[2]);this.hud.feed(s?.name||"",r?.name||"?",Aa(co[e[3]]||""),!!e[4],e[1]===this.you||e[2]===this.you),e[1]===this.you&&e[2]!==this.you&&(on.elim(),this.hud.center("Eliminated "+(r?.name||""),1800,!0)),e[2]===this.you&&this.hud.center(s&&e[1]!==this.you?"Eliminated by "+s.name:"You were eliminated",2500);break}case"emo":break;case"goal":on.goal(),this.hud.center((e[1]===this.myTeam()?"GOAL! ":"Goal conceded  ")+`${e[2]} \u2013 ${e[3]}`,3e3);break}}onInv(e){let t=this.inv.hp+this.inv.sh,n=this.inv.alive;this.inv=e,e.hp+e.sh<t&&n&&(this.lastHurt=performance.now(),on.hurt()),this.slot>=0&&this.slot!==e.slot&&e.slot>=0&&(this.slot=e.slot),this.slot===-1&&e.slot>=0&&e.inv[e.slot]&&Tn[e.inv[e.slot].id]&&(this.slot=e.slot),e.alive||(this.stopEdit(!1),this.ghost=null),this.spectating=e.spec,this.hud.inv()}onEnd(e){this.ended=!0,document.exitPointerLock?.(),this.hud.end(e)}myTeam(){return this.players.get(this.you)?.team||0}applyPiece(e,t,n,s,r){let o=Jd(e),a=this.world.pieces.get(e);if(a&&a.mat===t&&a.edit===r){a.hp=n,a.max=s,this.r.piecesDirty=!0;return}this.world.addPiece({key:e,t:o.t,ix:o.ix,iy:o.iy,iz:o.iz,d:o.d,mat:t,hp:n,max:s,edit:r}),this.r.piecesDirty=!0}destroyProp(e){this.destroyed.has(e)||(this.destroyed.add(e),this.world.removeProp(e),this.r.hideProp(e))}openProp(e){this.opened.add(e),this.r.hideProp(e)}on(e,t,n){e.addEventListener(t,n),this.handlers.push([e,t,n])}bindInput(){let e=ot.keys;this.on(document,"pointerlockchange",()=>{!document.pointerLockElement&&!this.ended&&!this.chatOpen&&!this.showMap&&(this.paused=!0,this.hud.pause(!0))}),this.on(document,"mousemove",t=>{if(document.pointerLockElement!==this.r.renderer.domElement)return;let n=.0022*ot.sens*(this.ads?ot.adsSens*(this.zoom()>2?.5:1):1);this.yaw-=t.movementX*n,this.pitch-=t.movementY*n*(ot.invertY?-1:1),this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch)),this.editing&&this.mouse.l&&this.editPaint()}),this.on(document,"mousedown",t=>{if(!(this.paused||this.ended)){if(document.pointerLockElement!==this.r.renderer.domElement){t.target.id==="gl"&&this.requestLock();return}vr(),t.button===0&&(this.mouse.l=!0,this.primary(!0)),t.button===2&&(this.mouse.r=!0,this.secondary(!0)),(t.button===3||t.button===4)&&this.keyDown("Mouse"+t.button)}}),this.on(document,"mouseup",t=>{t.button===0&&(this.mouse.l=!1,this.editDrag=-1),t.button===2&&(this.mouse.r=!1,this.secondary(!1))}),this.on(document,"contextmenu",t=>t.preventDefault()),this.on(document,"wheel",t=>{if(document.pointerLockElement!==this.r.renderer.domElement||this.editing)return;if(this.slot===-2){let s=["w","f","r","c"];this.buildType=s[(s.indexOf(this.buildType)+(t.deltaY>0?1:3))%4];return}let n=this.slot;for(let s=0;s<6&&(n=n+(t.deltaY>0?1:-1),n>4&&(n=-1),n<-1&&(n=4),!(n===-1||this.inv.inv[n]));s++);this.selectSlot(n)}),this.on(document,"keydown",t=>{this.chatOpen||((t.code==="Tab"||t.code==="Space"||t.code.startsWith("F")&&t.code.length<=3)&&t.preventDefault(),!t.repeat&&this.keyDown(t.code))}),this.on(document,"keyup",t=>{this.keys.delete(t.code),t.code===e.scoreboard&&(this.showBoard=!1,this.hud.board(!1)),t.code===e.edit&&this.editing&&ot.editOnRelease&&this.stopEdit(!0),t.code===e.ptt&&window.__voice?.ptt(!1)}),this.on(window,"blur",()=>{this.keys.clear(),this.mouse.l=!1})}keyDown(e){let t=ot.keys;if(!this.ended&&e!=="Escape"){if(this.keys.add(e),e===t.chat){this.hud.openChat();return}if(e===t.ptt&&window.__voice?.ptt(!0),e===t.scoreboard){this.showBoard=!0,this.hud.board(!0);return}if(e===t.map){this.showMap=!this.showMap,this.hud.bigMap(this.showMap);return}if(e===t.camera){this.firstPerson=!this.firstPerson,ot.camera=this.firstPerson?"first":"third",Oi();return}if(this.mode?.id!=="soccer"){if(!this.inv.alive){(e===t.jump||e===t.use)&&this.send({t:"spec",d:1});return}if(e===t.jump&&this.st.m===3){this.send({t:"drop"});return}if(this.editing){let n=["window","door","arch","half"];for(let s=1;s<=4;s++)if(e===t["slot"+s]){let r=this.editing,o=uu[n[s-1]];this.editSel=r.t==="w"?o.w:o.f;return}if(e===t.edit&&!ot.editOnRelease){this.stopEdit(!0);return}if(e===t.reload){this.editSel=0,this.stopEdit(!0);return}}for(let n=1;n<=5;n++)if(e===t["slot"+n]){this.selectSlot(n-1);return}if(e===t.pickaxe){this.selectSlot(-1);return}if(this.build){let n={[t.wall]:"w",[t.floor]:"f",[t.ramp]:"r",[t.roof]:"c"};if(n[e]){this.slot!==-2&&(this.lastSlot=this.slot),this.buildType=n[e],this.setSlot(-2);return}if(e===t.matCycle){this.send({t:"mat",m:(this.inv.matSel+1)%3});return}if(e===t.edit){this.startEdit();return}if(ot.simpleBuild&&e===t.rushCombo){this.comboRush();return}if(ot.simpleBuild&&e===t.boxCombo){this.comboBox();return}}if(e===t.reload){this.send({t:"reload"}),on.reload();return}if(e===t.use){this.interact();return}if(e===t.drop){this.slot>=0&&this.send({t:"dropItem",i:this.slot});return}if(e===t.crouch){this.crouch=!this.crouch,this.send({t:"crouch",v:this.crouch});return}if(e===t.emote){this.send({t:"emote",e:"wave"});return}e===t.sprint&&ot.toggleSprint&&(this.sprintToggle=!this.sprintToggle)}}}requestLock(){let e=this.r.renderer.domElement;try{e.requestPointerLock()?.catch?.(()=>{})}catch{}}selectSlot(e){e>=0&&!this.inv.inv[e]&&e!==this.slot||(this.stopEdit(!1),this.setSlot(e))}setSlot(e){this.slot=e,this.burst=0,this.send({t:"slot",i:e}),this.nextFire=Math.max(this.nextFire,performance.now()+150),this.ads&&(this.ads=!1,this.send({t:"ads",v:!1})),this.hud.inv()}zoom(){let e=this.curItem(),t=e?Tn[e.id]:null;return this.ads&&t?t.zoom:1}curItem(){return this.slot>=0?this.inv.inv[this.slot]:null}primary(e){if(e){if(this.editing){this.editDrag=-1,this.editPaint();return}if(this.slot===-2){this.placeGhost(!0);return}}}secondary(e){if(this.slot===-2&&e){this.send({t:"mat",m:(this.inv.matSel+1)%3});return}if(this.editing&&e){this.editSel=0;return}let t=this.curItem();if(!t||!Tn[t.id]||Tn[t.id].kind==="throw"){this.ads=!1;return}let n=ot.toggleAds?e?!this.ads:this.ads:e;n!==this.ads&&(this.ads=n,this.send({t:"ads",v:n}))}tryFire(e){if(this.st.m!==0||!this.inv.alive||this.editing)return;if(this.slot===-2){this.mouse.l&&this.placeGhost(!1);return}if(e<this.nextFire)return;if(this.slot===-1){this.nextFire=e+1e3/1.6,this.send({t:"fire",yaw:this.yaw,pitch:this.pitch,rt:this.serverNow()-120}),this.recoil=.6;let[o]=[0];on.pick(o,0);return}let t=this.curItem();if(!t)return;let n=Tn[t.id];if(!n){this.send({t:"fire",yaw:this.yaw,pitch:this.pitch,rt:0}),this.nextFire=e+400;return}if(this.inv.reloadEnd)return;if(n.kind!=="throw"&&(t.ammo||0)<=0){this.send({t:"reload"}),this.nextFire=e+300;return}if(!n.auto&&!n.burst&&!this.mouse.l)return;this.nextFire=e+1e3/n.rate,n.burst&&(this.burst<=0&&(this.burst=n.burst),this.burst--,this.burst>0&&(this.nextFire=e+75)),this.send({t:"fire",yaw:this.yaw,pitch:this.pitch,rt:this.serverNow()-120}),n.kind!=="throw"&&(t.ammo=(t.ammo||1)-1);let s=this.eyePos(),r=new ne(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));if(n.kind==="gun"){let o=this.world.raycast(s.x,s.y,s.z,r.x,r.y,r.z,n.range),a=s.clone().add(new ne(Math.cos(this.yaw)*.25,-.2,-Math.sin(this.yaw)*.25)).addScaledVector(r,.8),l=s.clone().addScaledVector(r,o.t);this.r.tracer(a.x,a.y,a.z,l.x,l.y,l.z,16773808)}on.shot(n.cls,0,0),this.recoil=Math.min(1.5,this.recoil+(n.cls==="sniper"?1.4:n.cls==="shotgun"?1:.35)),this.pitch+=(n.cls==="sniper"?.03:n.cls==="shotgun"?.025:.006)*(this.ads?.5:1),!n.auto&&!n.burst&&(this.mouse.l=!1),this.hud.inv()}eyePos(){let e=this.renderPos();return new ne(e.x,e.y+(this.crouch?1.15:1.6),e.z)}interact(){let e=this.st,t=null,n=3.2,s=new ne(-Math.sin(this.yaw),0,-Math.cos(this.yaw));for(let[r,o]of this.r.loot){let a=Math.hypot(o.x-e.x,o.y-e.y-.4,o.z-e.z);if(a>3.2)continue;let l=((o.x-e.x)*s.x+(o.z-e.z)*s.z)/(Math.hypot(o.x-e.x,o.z-e.z)+.01),c=a-l*1.2;c<n&&(n=c,t={kind:"loot",id:r})}if(!t)for(let r of this.map.chestIds.concat(this.nearbyAmmo())){if(this.opened.has(r))continue;let o=this.map.props[r];if(Math.hypot((o.minX+o.maxX)/2-e.x,o.minY-e.y,(o.minZ+o.maxZ)/2-e.z)<3.2){t={kind:"chest",id:r};break}}t&&(this.send({t:"use",...t}),t.kind==="loot"&&on.pickup())}ammoIds=null;nearbyAmmo(){return this.ammoIds||(this.ammoIds=this.map.props.filter(e=>e.kind===lo).map(e=>e.id)),this.ammoIds}promptText(){if(!this.inv.alive||this.st.m!==0||!this.map)return null;let e=this.st,t=yn(ot.keys.use),n=null,s=3.2;for(let[,r]of this.r.loot){let o=Math.hypot(r.x-e.x,r.y-e.y-.4,r.z-e.z);o<s&&(s=o,n=r)}if(n){let r=n.item,o=r.startsWith("ammo_")?r.slice(5)+" ammo":r.startsWith("mat_")?["Biofiber","Basalt","Alloy"][+r[4]]:Aa(r);return`<kbd>${t}</kbd> Pick up ${o}`}for(let r of this.map.chestIds.concat(this.nearbyAmmo())){if(this.opened.has(r))continue;let o=this.map.props[r];if(Math.hypot((o.minX+o.maxX)/2-e.x,o.minY-e.y,(o.minZ+o.maxZ)/2-e.z)<3.2)return`<kbd>${t}</kbd> Open ${o.kind===ar?"supply pod":"ammo crate"}`}return null}targetPiece(){let e=this.renderPos(),t=-Math.sin(this.yaw),n=-Math.cos(this.yaw),s=e.y,r=Math.floor((s+.6)/4),o=Math.floor(e.x/4),a=Math.floor(e.z/4),l=Math.abs(t)>Math.abs(n),c=this.inv.matSel,u=(p,_,y,g,x)=>({key:lu(p,_,y,g,x),t:p,ix:_,iy:y,iz:g,d:x,mat:c,hp:Hd[c],max:Hd[c],edit:0});if(this.buildType==="w"){if(this.pitch>.7&&(r+=1),l){let y=o+(t>0?1:0),g=Math.abs(y*4-e.x);return u("w",g<.5?y+Math.sign(t):y,r,a,1)}let p=a+(n>0?1:0),_=Math.abs(p*4-e.z);return u("w",o,r,_<.5?p+Math.sign(n):p,0)}let d=this.pitch<-.75?.2:2.6,h=Math.floor((e.x+t*d)/4),f=Math.floor((e.z+n*d)/4);if(this.buildType==="f")return this.pitch>.25&&(r+=1),u("f",h,r,f,0);if(this.buildType==="r"){let p=l?t>0?0:2:n>0?1:3;return this.pitch>.9&&(r+=1),u("r",h,r,f,p)}return u("c",h,r+1,f,0)}updateGhost(){if(this.slot!==-2||!this.inv.alive||this.st.m!==0||!this.build){this.ghost=null,this.r.showGhost(null,!1);return}let e=this.targetPiece();this.ghost=e;let t=!!e&&this.world.pieces.has(e.key),n=this.mode.id==="creative";this.ghostOk=!!e&&!t&&(n||this.inv.mats[this.inv.matSel]>=Ta)&&this.world.canSupport(e),this.r.showGhost(t?null:e,this.ghostOk)}placeGhost(e){let t=this.ghost;if(!t||!this.ghostOk)return;let n=performance.now();!e&&(t.key===this.lastBuildKey&&n-this.lastBuildAt<400||n-this.lastBuildAt<45)||this.placePiece(t)}placePiece(e){this.world.pieces.has(e.key)||(this.lastBuildKey=e.key,this.lastBuildAt=performance.now(),this.send({t:"build",k:e.key,m:e.mat}),this.world.addPiece({...e}),this.r.piecesDirty=!0,this.optimistic.set(e.key,performance.now()),this.mode.id!=="creative"&&(this.inv.mats[e.mat]-=Ta),on.build(0,0),this.hud.inv())}comboRush(){let e=this.buildType,t=this.renderPos(),n=-Math.sin(this.yaw),s=-Math.cos(this.yaw),o=Math.abs(n)>Math.abs(s)?n>0?0:2:s>0?1:3,a=Math.floor((t.x+n*2.6)/4),l=Math.floor((t.z+s*2.6)/4),c=Math.floor((t.y+.6)/4),u=this.pickMat();if(u<0)return;let d=(f,p,_,y,g)=>({key:lu(f,p,_,y,g),t:f,ix:p,iy:_,iz:y,d:g,mat:u,hp:1,max:1,edit:0}),h=[d("f",a,c,l,0),d("r",a,c,l,o)];o===0?h.push(d("w",a+1,c,l,1)):o===2?h.push(d("w",a,c,l,1)):o===1?h.push(d("w",a,c,l+1,0)):h.push(d("w",a,c,l,0));for(let f of h)this.world.canSupport(f)&&this.placePiece(f);this.buildType=e}comboBox(){let e=this.renderPos(),t=Math.floor(e.x/4),n=Math.floor(e.z/4),s=Math.floor((e.y+.6)/4),r=this.pickMat();if(r<0)return;let o=(a,l,c,u,d)=>({key:lu(a,l,c,u,d),t:a,ix:l,iy:c,iz:u,d,mat:r,hp:1,max:1,edit:0});for(let a of[o("w",t,s,n,0),o("w",t,s,n+1,0),o("w",t,s,n,1),o("w",t+1,s,n,1),o("c",t,s+1,n,0)])this.world.canSupport(a)&&this.placePiece(a)}pickMat(){let e=this.inv.matSel;return this.mode.id==="creative"||this.inv.mats[e]>=Ta?e:this.inv.mats.findIndex(t=>t>=Ta)}lookPiece(){let e=this.eyePos(),t=new ne(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),n=this.world.raycast(e.x,e.y,e.z,t.x,t.y,t.z,Lg);return(n.src===1||n.src===2)&&this.world.pieces.get(n.id)||null}startEdit(){if(this.editing){this.stopEdit(!0);return}let e=this.lookPiece();if(e){if(ot.simpleEdit||e.t==="r"||e.t==="c"){let t=["door","window","arch","half"];if(e.t==="r"||e.t==="c"){this.send({t:"edit",k:e.key,m:e.edit?0:1});return}e.edit?this.simpleEditIdx=(this.simpleEditIdx+1)%5:this.simpleEditIdx=0;let n=this.simpleEditIdx===4?0:e.t==="w"?uu[t[this.simpleEditIdx]].w:uu[t[this.simpleEditIdx]].f;this.send({t:"edit",k:e.key,m:n});return}this.editing=e,this.editSel=e.edit}}stopEdit(e){this.editing&&(e&&this.editSel!==this.editing.edit&&this.send({t:"edit",k:this.editing.key,m:this.editSel}),this.editing=null,this.r.showEditGrid(null,0))}editPaint(){let e=this.editing;if(!e)return;let t=this.eyePos(),n=new ne(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),s=-1,r=-1,o=e.ix*4,a=e.iy*4,l=e.iz*4;if(e.t==="w")if(e.d===0){if(Math.abs(n.z)<1e-4)return;let u=(l-t.z)/n.z;if(u<0)return;s=Math.floor((t.x+n.x*u-o)/(4/3)),r=Math.floor((t.y+n.y*u-a)/(4/3))}else{if(Math.abs(n.x)<1e-4)return;let u=(o-t.x)/n.x;if(u<0)return;s=Math.floor((t.z+n.z*u-l)/(4/3)),r=Math.floor((t.y+n.y*u-a)/(4/3))}else{if(Math.abs(n.y)<1e-4)return;let u=(a-t.y)/n.y;if(u<0)return;s=Math.floor((t.x+n.x*u-o)/(4/3)),r=Math.floor((t.z+n.z*u-l)/(4/3))}if(s<0||s>2||r<0||r>2)return;let c=1<<r*3+s;this.editDrag===-1&&(this.editDrag=this.editSel&c?0:1),this.editDrag===1?this.editSel|=c:this.editSel&=~c}renderPos(){let e=this.acc*30;return new ne(this.prev.x+(this.st.x-this.prev.x)*e,this.prev.y+(this.st.y-this.prev.y)*e,this.prev.z+(this.st.z-this.prev.z)*e).add(this.smooth)}frame(e){if(!this.running||(this.raf=requestAnimationFrame(a=>this.frame(a)),ot.fpsCap&&e-this.lastFrame<1e3/ot.fpsCap-1))return;let t=Math.min(.1,(e-this.lastFrame)/1e3);if(this.lastFrame=e,this.fpsN++,this.fpsT+=t,this.fpsT>=.5&&(this.fps=Math.round(this.fpsN/this.fpsT),this.fpsN=0,this.fpsT=0),!this.map){this.r.frame(new ne);return}let n=performance.now(),s=ot.keys,r=this.chatOpen||this.paused;for(this.acc+=t;this.acc>=1/30;){this.acc-=1/30,this.prev={...this.st};let a=r?0:(this.keys.has(s.right)?1:0)-(this.keys.has(s.left)?1:0),l=r?0:(this.keys.has(s.back)?1:0)-(this.keys.has(s.forward)?1:0),c=0;!r&&this.keys.has(s.jump)&&(c|=jd),!r&&(ot.toggleSprint?this.sprintToggle:!this.keys.has(s.sprint))&&!this.ads&&(c|=Qd),this.crouch&&(c|=ef);let u={s:++this.seq,mx:a,mz:l,yaw:this.yaw,pitch:this.pitch,b:c};this.mode.id!=="soccer"&&(this.st.m<=2&&this.inv.alive&&this.world.move(this.st,u,1/30),this.pending.push(u),this.outbox.push([u.s,a,l,+this.yaw.toFixed(3),+this.pitch.toFixed(3),c]),this.pending.length>120&&this.pending.shift())}this.smooth.multiplyScalar(Math.exp(-t*12)),this.sendAcc+=t,this.sendAcc>=1/10&&(this.sendAcc=0,this.outbox.length&&this.send({t:"in",f:this.outbox.splice(0,12)}),this.mode.id==="soccer"&&this.sendCar(r)),(n-this.lastPing>3e3||!this.lastPing)&&(this.lastPing=n,this.send({t:"ping",c:n})),(this.mouse.l||this.burst>0)&&!r&&this.tryFire(n),this.recoil*=Math.exp(-t*10);for(let[a,l]of this.optimistic)n-l>1500&&(this.optimistic.delete(a),this.world.removePiece(a),this.r.piecesDirty=!0);this.updateGhost(),this.editing&&this.r.showEditGrid(this.editing,this.editSel);let o=this.renderPos();if(this.r.updateTerrainLod(this.r.camera.position.x,this.r.camera.position.z),this.r.updatePieces(this.world.pieces),(this.r.lootDirty||(this.r.time*10|0)%2===0)&&this.r.updateLoot(o.x,o.z),this.r.pruneProjectiles(),this.updatePlayers(o),this.updateCamera(o,t),this.r.storm&&this.storm?(this.r.storm.scale.set(Math.max(1,this.storm[2]),800,Math.max(1,this.storm[2])),this.r.storm.position.set(this.storm[0],300,this.storm[1]),this.r.storm.visible=!0):this.r.storm&&(this.r.storm.visible=!1),this.r.dropship){let a=this.phase==="bus"&&this.bus;if(this.r.dropship.visible=!!a,a){let l=(this.serverNow()-this.phaseStart)/1e3,c=Math.min(1,l/this.bus.dur);this.r.dropship.position.set(this.bus.x0+(this.bus.x1-this.bus.x0)*c,this.bus.y+3,this.bus.z0+(this.bus.z1-this.bus.z0)*c),this.r.dropship.rotation.y=Math.atan2(-(this.bus.x1-this.bus.x0),-(this.bus.z1-this.bus.z0))}}this.r.ball&&this.car&&this.updateBall(),this.r.frame(o),this.hud.frame(t)}sendCar(e){let t=ot.keys,n={th:e?0:(this.keys.has(t.forward)?1:0)-(this.keys.has(t.back)?1:0),st:e?0:(this.keys.has(t.right)?1:0)-(this.keys.has(t.left)?1:0),j:!e&&this.keys.has(t.jump),bo:!e&&(this.keys.has(t.sprint)||this.mouse.l),p:+this.pitch.toFixed(2)};(JSON.stringify(n)!==JSON.stringify(this.carInput)||performance.now()-this.carSendAt>500)&&(this.carInput=n,this.carSendAt=performance.now(),this.send({t:"car",...n}))}updateBall(){let e=this.car.b,t=(performance.now()-this.car.at)/1e3;this.r.ball.position.set(e[0]+e[3]*t*.8,Math.max(2.2,e[1]+e[4]*t*.8),e[2]+e[5]*t*.8),this.r.ball.rotation.x+=e[5]*.005,this.r.ball.rotation.z-=e[3]*.005}interp(e,t){let n=e.snaps;if(!n.length)return null;if(t<=n[0].t)return n[0];for(let s=n.length-1;s>0;s--)if(n[s-1].t<=t){let r=n[s-1],o=n[s],a=Math.min(1,(t-r.t)/Math.max(1,o.t-r.t)),l=o.yaw-r.yaw;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;return Math.abs(o.x-r.x)+Math.abs(o.z-r.z)>30?o:{...o,x:r.x+(o.x-r.x)*a,y:r.y+(o.y-r.y)*a,z:r.z+(o.z-r.z)*a,yaw:r.yaw+l*a,pitch:r.pitch+(o.pitch-r.pitch)*a}}return n[n.length-1]}updatePlayers(e){let t=this.serverNow()-120,n=this.r.time,s=this.mode.id==="soccer";for(let r of this.players.values()){let o=r.id===this.you,a=this.interp(r,o&&s?t+120*.5:t);if(s){if(!a)continue;let d=this.r.getCar(r.id,r.team);d.position.set(a.x,a.y,a.z),d.rotation.set(0,a.yaw,0),d.rotateX(a.pitch*.6),d.flame.visible=Math.hypot(a.vx,a.vz)>24||a.y>2;continue}if(o){let d=this.r.getChar(r.id,r.skin,r.variant),h=this.inv.alive&&this.st.m!==3&&!this.firstPerson;if(d.root.visible=h,h){d.root.position.copy(e),d.root.rotation.y=this.yaw;let f=Math.hypot(this.st.vx,this.st.vz);this.r.animate(d,n,this.st.g?f:0,this.st.m,this.crouch,this.pitch,!1,this.slot===-2);let p=this.curItem();this.r.setCharWeapon(r.id,this.slot===-1?"pick":this.slot===-2?"build":p?p.id:"none")}continue}if(!a)continue;let l=this.r.getChar(r.id,r.skin,r.variant),c=Math.abs(a.x-e.x)+Math.abs(a.z-e.z)>ot.viewDist;if(l.root.visible=r.alive&&a.m<=2&&!c,!l.root.visible)continue;l.root.position.set(a.x,a.y,a.z),l.root.rotation.y=a.yaw;let u=Math.hypot(a.vx,a.vz);if(this.r.animate(l,n+r.id,u,a.m,!!(a.flags&Bg),a.pitch,!!(a.flags&Og),!!(a.flags&Fg)),this.r.setCharWeapon(r.id,co[a.item]||"none"),u>3&&a.m===0&&n-r.lastStep>.36){r.lastStep=n;let d=Math.hypot(a.x-e.x,a.z-e.z);d<30&&on.step(d,0)}}}updateCamera(e,t){let n=this.r.camera,s=this.zoom(),r=ot.fov/s;Math.abs(n.fov-r)>.1&&(n.fov+=(r-n.fov)*Math.min(1,t*14),n.updateProjectionMatrix());let o=this.camShake>0?(Math.random()-.5)*this.camShake*.1:0;if(this.camShake=Math.max(0,this.camShake-t),this.mode.id==="soccer"){let M=this.r.cars.get(this.you);if(M){let R=new ne(-Math.sin(M.rotation.y),0,-Math.cos(M.rotation.y)),w=M.position.clone().addScaledVector(R,-9).add(new ne(0,4,0));n.position.lerp(w,Math.min(1,t*8));let m=this.r.ball&&this.keys.has(ot.keys.camera)?this.r.ball.position:M.position.clone().addScaledVector(R,6).add(new ne(0,1.5,0));n.lookAt(m)}this.r.setFirstPerson("",!1);return}let a=e.clone(),l=this.yaw,c=this.pitch;if(!this.inv.alive&&this.spectating){let M=this.players.get(this.spectating),R=M?this.interp(M,this.serverNow()-120):null;R&&a.set(R.x,R.y,R.z)}if(this.st.m===3&&this.r.dropship?.visible&&a.copy(this.r.dropship.position),this.firstPerson&&this.inv.alive&&this.st.m<=2){n.position.set(e.x,e.y+(this.crouch?1.15:1.6),e.z),n.rotation.set(c+this.recoil*.02+o,l+o,0);let M=this.curItem();this.r.setFirstPerson(this.slot===-1?"pick":this.slot===-2?"build":M?M.id:"",this.zoom()<2.5),this.r.fpWeapon&&(this.r.fpWeapon.position.z=-.55+this.recoil*.06);return}this.r.setFirstPerson("",!1);let d=this.st.m===3?22:this.st.m===1||this.st.m===2?6:this.ads?1.6:3.2,h=this.st.m===3?0:this.ads?.55:.7,f=new ne(a.x,a.y+(this.crouch?1.3:1.65),a.z),p=new ne(-Math.sin(l)*Math.cos(c),Math.sin(c),-Math.cos(l)*Math.cos(c)),_=new ne(Math.cos(l),0,-Math.sin(l)),y=f.clone().addScaledVector(_,h),g=p.clone().negate(),x=d;if(this.st.m!==3){let M=this.world.raycast(y.x,y.y,y.z,g.x,g.y,g.z,d+.3);M.t<d+.3&&(x=Math.max(.3,M.t-.3));let R=this.world.raycast(f.x,f.y,f.z,_.x,0,_.z,h+.2);R.t<h+.2&&y.copy(f).addScaledVector(_,Math.max(0,R.t-.25))}n.position.copy(y).addScaledVector(g,x);let T=Hi(this.map,n.position.x,n.position.z)+.3;n.position.y<T&&(n.position.y=T),n.rotation.set(c+this.recoil*.02+o,l+o,0)}exit(e){if(this.running){this.running=!1,cancelAnimationFrame(this.raf);for(let[t,n,s]of this.handlers)t.removeEventListener(n,s);try{this.ws.close()}catch{}document.exitPointerLock?.(),this.r.showGhost(null,!1),this.r.showEditGrid(null,0),this.r.setFirstPerson("",!1),this.hud.destroy(),this.onExit(e)}}};var gA=document.getElementById("gl"),bh;try{Pg(),bh=new pu(gA)}catch(i){throw document.getElementById("ui").innerHTML='<div class="auth"><div class="card panel"><h2>WebGL is not available</h2><p>Riptide Royale needs a browser with WebGL 2 (Chrome, Edge or Firefox) and hardware acceleration turned on.</p></div></div>',i}var ko=null,xh=null;addEventListener("pointerdown",()=>vr(),{once:!0});function ax(i){ko=new gh(i,bh,e=>{xh||(ko.hide(),xh=new vh(bh,e.id,t=>{xh=null,t==="disconnected"&&Kn("Lost connection to the match"),ko.send({t:"unqueue"}),ko.show()}))}),ko.show(),window.__rt={lobby:ko,get game(){return xh},renderer:bh,build:"2026-12-16T18:46"}}(async()=>{if(Dn&&(window.__onXp=Qv),$i.get()||Dn)try{let i=await Vs("/api/me");ax(i);return}catch(i){i.status===401&&$i.set("")}ix(i=>ax(i))})();
