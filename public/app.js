var Me={walls:[[68.1,95,92.8,99.9],[140.4,95,207.8,99.9],[68.1,99.9,73,253.7],[202.8,99.9,207.8,278.3],[373.6,100.1,378.5,126.7],[426.1,100.1,447.6,105.1],[329.1,126.7,378.5,131.7],[329.1,131.7,334,140.6],[329.1,176.3,334,176.5],[326.7,176.5,334,181.4],[442.6,193.3,447.6,228.3],[68.1,253.7,159.3,258.7],[68.1,258.7,73,325.3],[154.3,258.7,159.3,279.3],[442.6,298.6,447.6,376],[202.8,314,207.8,325.3],[154.3,314.9,159.3,325.3],[68.1,325.3,158.7,330.3],[194.4,325.3,207.8,330.3],[68.1,330.3,73,409.7],[202.8,330.3,207.8,409.7],[253.7,403.2,299,408.2],[253.7,408.2,258.7,409.1],[294,408.2,299,446.7],[68.1,409.7,207.8,414.6],[81.2,414.6,86.1,492],[202.8,414.6,207.8,453.2],[442.6,422.6,447.6,446.7],[253.7,444.8,258.7,446.7],[253.7,446.7,447.6,451.7],[253.7,451.7,258.7,463.5],[403.6,451.7,408.6,467.1],[403.6,467.1,447.6,472],[442.6,472,447.6,479.3],[202.8,488.9,207.8,492],[81.2,492,207.8,497],[122.1,497,127,506.1],[253.7,499.2,258.7,508],[253.7,508,312.9,513],[253.7,513,258.7,542.8],[307.9,513,312.9,529.2],[442.6,526.9,447.6,585.4],[122.1,541.8,127,585.4],[172.8,542.8,177.8,585.4],[212.4,542.8,217.4,585.4],[252.1,542.8,258.7,547.7],[253.7,547.7,258.7,585.4],[307.9,564.9,312.9,585.4],[122.1,585.4,447.6,590.4]],floors:[[68.1,95,207.8,176.5],[373.6,100.1,447.6,126.7],[329.1,126.7,447.6,176.5],[68.1,176.5,447.6,414.6],[81.2,414.6,447.6,451.7],[81.2,451.7,408.6,467.1],[81.2,467.1,447.6,497],[122.1,497,447.6,590.4]],windows:[[442.6,376,447.6,422.6],[442.6,228.3,447.6,298.6],[442.6,105.1,447.6,193.3],[378.5,100.1,426.1,105.1],[329.1,140.6,334,176.3],[442.6,479.3,447.6,526.9],[92.8,95,140.4,99.9]],doors:[[253.7,463.5,258.7,499.2],[253.7,409.1,258.7,444.8],[202.8,453.2,207.8,488.9],[307.9,529.2,312.9,564.9],[217.4,542.8,252.1,547.7],[177.8,542.8,212.4,547.7],[158.7,325.3,194.4,330.3],[154.3,279.3,159.3,314.9],[202.8,278.3,207.8,314],[122,506.1,127,541.8]],slider:[207.8,176.5,326.7,181.4],fixtures:[[73.1,330.3,100.6,409.7],[86.1,414.6,113.7,492],[330,348.5,442.6,375],[359.2,425.5,395,446.6],[418.1,425.6,442.6,446.7]]};var qe={andes:[77,39,31],daybed:[75.5,30.5,28.5],dresser:[59.5,18,33],bed:[79,80,12],books:[31.5,11,79.5],desk:[47.5,21.25,29.5],tv:[60,18,22],penn:[31.5,29.5,30.75],chair:[20,22,32.1],shoe:[19.25,11,36.625],bench:[35.43,12.99,19.69],side:[18,14,20],table:[64,40,29.5],night:[17,17,23],coffee:[47.25,27.5,15],tiffany:[78.75,39.75,35.5],koala:[99,69,31.5],mattress:[76,80,11]};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Oh=0,Yl=1,Bh=2;var Br=1,zh=2,Qs=3,Zi=0,hn=1,Pn=2,fs=0,tr=1,Zl=2,$l=3,Jl=4,kh=5;var ps=100,Gh=101,Vh=102,Hh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,Kl=204,jl=205,$h=206,Jh=207,Kh=208,jh=209,Qh=210,tu=211,eu=212,nu=213,iu=214,Eo=0,Ro=1,Co=2,Hs=3,Po=4,Io=5,Lo=6,Do=7,Ql=0,su=1,ru=2,di=0,tc=1,ec=2,nc=3,ic=4,sc=5,rc=6,oc=7;var ac=300,ms=301,er=302,ca=303,ha=304,ls=1e3,ai=1001,No=1002,sn=1003,ou=1004;var zr=1005;var cn=1006,ua=1007;var Ei=1008;var Fn=1009,lc=1010,cc=1011,nr=1012,da=1013,On=1014,ii=1015,si=1016,fa=1017,pa=1018,gs=1020,hc=35902,uc=35899,dc=1021,fc=1022,ri=1023,Ai=1026,Ri=1027,pc=1028,ma=1029,$i=1030,ga=1031;var xa=1033,kr=33776,Gr=33777,Vr=33778,Hr=33779,_a=35840,va=35841,ya=35842,Ma=35843,ba=36196,Sa=37492,wa=37496,Ta=37488,Aa=37489,Wr=37490,Ea=37491,Ra=37808,Ca=37809,Pa=37810,Ia=37811,La=37812,Da=37813,Na=37814,Ua=37815,Fa=37816,Oa=37817,Ba=37818,za=37819,ka=37820,Ga=37821,Va=36492,Ha=36494,Wa=36495,Xa=36283,qa=36284,Xr=36285,Ya=36286;var _r=2300,Uo=2301,wo=2302,kl=2303,Gl=2400,Vl=2401,Hl=2402;var au=3200;var mc=0,lu=1,Ci="",Nn="srgb",vr="srgb-linear",yr="linear",Se="srgb";var To=7680;var cu=519,hu=512,uu=513,du=514,gc=515,fu=516,pu=517,xc=518,_c=519,mu=35044;var vc="300 es",Gn=2e3,Mr=2001;function Gd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gu(){let n=Ws("canvas");return n.style.display="block",n}var hh={},Xs=null;function yc(...n){let t="THREE."+n.shift();Xs?Xs("log",t,...n):console.log(t,...n)}function xu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=xu(n);let t="THREE."+n.shift();if(Xs)Xs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=xu(n);let t="THREE."+n.shift();if(Xs)Xs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function mr(...n){let t=n.join(" ");t in hh||(hh[t]=!0,qt(...n))}function _u(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var vu={[Eo]:Eo,[Co]:Lo,[Po]:Po,[Hs]:Io,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Io]:Hs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gl=Math.PI/180,Fo=180/Math.PI;function qr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Hd(n,t){return(n%t+t)%t}function xl(n,t,e){return(1-e)*n+e*t}function yu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(n,t){if(t.constructor===Float32Array)return n;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Xd(n,t){if(t.constructor===Float32Array)return n;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,l){let a=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||a!==d||c!==u||h!==g){let m=a*d+c*u+h*g+f*_;m<0&&(d=-d,u=-u,g=-g,_=-_,m=-m);let p=1-l;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,l=Math.sin(l*v)/T,a=a*p+d*l,c=c*p+u*l,h=h*p+g*l,f=f*p+_*l}else{a=a*p+d*l,c=c*p+u*l,h=h*p+g*l,f=f*p+_*l;let v=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=v,c*=v,h*=v,f*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let l=i[s],a=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=l*g+h*f+a*u-c*d,t[e+1]=a*g+h*d+c*f-l*u,t[e+2]=c*g+h*u+l*d-a*f,t[e+3]=h*g-l*f-a*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),d=a(i/2),u=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],f=e[10],d=i+l+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-a)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>l&&i>f){let u=2*Math.sqrt(1+i-l-f);this._w=(h-a)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(l>f){let u=2*Math.sqrt(1+l-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+f-i-l);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=i*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-i*c,this._z=r*h+o*c+i*a-s*l,this._w=o*h-i*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*i),h=2*(l*e-r*s),f=2*(r*i-o*e);return this.x=e+a*c+o*f-l*h,this.y=i+a*h+l*c-r*f,this.z=s+a*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new z,uh=new Vn,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,a,c)}set(t,e,i,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[3],a=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],T=s[4],b=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*_+l*v+a*A,r[3]=o*m+l*T+a*S,r[6]=o*p+l*b+a*x,r[1]=c*_+h*v+f*A,r[4]=c*m+h*T+f*S,r[7]=c*p+h*b+f*x,r[2]=d*_+u*v+g*A,r[5]=d*m+u*T+g*S,r[8]=d*p+u*b+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-i*r*h+i*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=h*o-l*c,d=l*a-h*r,u=c*r-o*a,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(l*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=u*_,t[7]=(i*a-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(i*a,i*c,-i*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(t,e)),this}rotate(t){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vl=new Kt,dh=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var de=qd();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rs===void 0&&(Rs=Ws("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Zd=0,Ml=new z,xn=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ai,s=ai,r=cn,o=Ei,l=ri,a=Fn,c=n.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=qr(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ac;xn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,a=t.elements,c=a[0],h=a[4],f=a[8],d=a[1],u=a[5],g=a[9],_=a[2],m=a[6],p=a[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(u+1)/2,A=(p+1)/2,S=(h+d)/4,x=(f+_)/4,y=(g+m)/4;return T>b&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=y/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bo=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Bo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},br=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,l,a,c,h,f,d,u,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,a,c,h,f,d,u,g,_,m)}set(t,e,i,s,r,o,l,a,c,h,f,d,u,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=l*h,_=l*f;e[0]=a*h,e[4]=-a*f,e[8]=c,e[1]=u+g*c,e[5]=d-_*c,e[9]=-l*a,e[2]=_-d*c,e[6]=g+u*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*h,u=a*f,g=c*h,_=c*f;e[0]=d+_*l,e[4]=g*l-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=u*l-g,e[6]=_+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*h,u=a*f,g=c*h,_=c*f;e[0]=d-_*l,e[4]=-o*f,e[8]=g+u*l,e[1]=u+g*l,e[5]=o*h,e[9]=_-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=l*h,_=l*f;e[0]=a*h,e[4]=g*c-u,e[8]=d*c+_,e[1]=a*f,e[5]=_*c+d,e[9]=u*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,u=o*c,g=l*a,_=l*c;e[0]=a*h,e[4]=_-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*a,u=o*c,g=l*a,_=l*c;e[0]=a*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=l*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Jd)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(i,Ln),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(i,Ln)),Fi.normalize(),io.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=io.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=io.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=io.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[4],a=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],T=i[7],b=i[11],A=i[15],S=s[0],x=s[4],y=s[8],I=s[12],E=s[1],C=s[5],B=s[9],X=s[13],P=s[2],k=s[6],J=s[10],Z=s[14],ht=s[3],D=s[7],G=s[11],H=s[15];return r[0]=o*S+l*E+a*P+c*ht,r[4]=o*x+l*C+a*k+c*D,r[8]=o*y+l*B+a*J+c*G,r[12]=o*I+l*X+a*Z+c*H,r[1]=h*S+f*E+d*P+u*ht,r[5]=h*x+f*C+d*k+u*D,r[9]=h*y+f*B+d*J+u*G,r[13]=h*I+f*X+d*Z+u*H,r[2]=g*S+_*E+m*P+p*ht,r[6]=g*x+_*C+m*k+p*D,r[10]=g*y+_*B+m*J+p*G,r[14]=g*I+_*X+m*Z+p*H,r[3]=v*S+T*E+b*P+A*ht,r[7]=v*x+T*C+b*k+A*D,r[11]=v*y+T*B+b*J+A*G,r[15]=v*I+T*X+b*Z+A*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15],v=a*u-c*d,T=l*u-c*f,b=l*d-a*f,A=o*u-c*h,S=o*d-a*h,x=o*f-l*h;return e*(_*v-m*T+p*b)-i*(g*v-m*A+p*S)+s*(g*T-_*A+p*x)-r*(g*b-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-i*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=e*l-i*o,T=e*a-s*o,b=e*c-r*o,A=i*a-s*l,S=i*c-r*l,x=s*c-r*a,y=h*_-f*g,I=h*m-d*g,E=h*p-u*g,C=f*m-d*_,B=f*p-u*_,X=d*p-u*m,P=v*X-T*B+b*C+A*E-S*I+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(l*X-a*B+c*C)*k,t[1]=(s*B-i*X-r*C)*k,t[2]=(_*x-m*S+p*A)*k,t[3]=(d*S-f*x-u*A)*k,t[4]=(a*E-o*X-c*I)*k,t[5]=(e*X-s*E+r*I)*k,t[6]=(m*b-g*x-p*T)*k,t[7]=(h*x-d*b+u*T)*k,t[8]=(o*B-l*E+c*y)*k,t[9]=(i*E-e*B-r*y)*k,t[10]=(g*S-_*b+p*v)*k,t[11]=(f*b-h*S-u*v)*k,t[12]=(l*I-o*C-a*y)*k,t[13]=(e*C-i*I+s*y)*k,t[14]=(_*T-g*A-m*v)*k,t[15]=(h*A-f*T+d*v)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+i,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+i,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,f=l+l,d=r*c,u=r*h,g=r*f,_=o*h,m=o*f,p=l*f,v=a*c,T=a*h,b=a*f,A=i.x,S=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(u+b)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(d+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+T)*x,s[9]=(m-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),l=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/l,f=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),i.x=o,i.y=l,i.z=a,this}makePerspective(t,e,i,s,r,o,l=Gn,a=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),g,_;if(a)g=r/(o-r),_=o*r/(o-r);else if(l===Gn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Mr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,l=Gn,a=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),g,_;if(a)g=1/(o-r),_=o/(o-r);else if(l===Gn)g=-2/(o-r),_=-(o+r)/(o-r);else if(l===Mr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new z,jn=new re,$d=new z(0,0,0),Jd=new z(1,1,1),Fi=new z,io=new z,Ln=new z,ph=new re,mh=new Vn,ci=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,gh=new z,Ps=new Vn,yi=new re,so=new z,ur=new z,jd=new z,Qd=new Vn,xh=new z(1,0,0),_h=new z(0,1,0),vh=new z(0,0,1),yh={type:"added"},tf={type:"removed"},Is={type:"childadded",child:null},bl={type:"childremoved",child:null},Hn=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new ci,i=new Vn,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?so.copy(t):so.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(ur,so,this.up):yi.lookAt(so,ur,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(yi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),Is.child=t,this.dispatchEvent(Is),Is.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];r(t.shapes,f)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hn.DEFAULT_UP=new z(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Sl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _e=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Hd(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sl(o,r,t+1/3),this.g=Sl(o,r,t),this.b=Sl(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Mu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return de.workingToColorSpace(mn.copy(this),t),Math.round(ae(mn.r*255,0,255))*65536+Math.round(ae(mn.g*255,0,255))*256+Math.round(ae(mn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),l=Math.min(i,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=h<=.5?f/(o+l):f/(2-o-l),o){case i:a=(s-r)/f+(s<r?6:0);break;case s:a=(r-i)/f+2;break;case r:a=(i-s)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Nn){de.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(ro);let i=xl(Oi.h,ro.h,e),s=xl(Oi.s,ro.s,e),r=xl(Oi.l,ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new _e;_e.NAMES=Mu;var cs=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new z,Mi=new z,wl=new z,bi=new z,Ls=new z,Ds=new z,Mh=new z,Tl=new z,Al=new z,El=new z,Rl=new Ne,Cl=new Ne,Pl=new Ne,Gi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Mi.subVectors(i,e),wl.subVectors(t,e);let o=Qn.dot(Qn),l=Qn.dot(Mi),a=Qn.dot(wl),c=Mi.dot(Mi),h=Mi.dot(wl),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*a-l*h)*d,g=(o*h-l*a)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,o,l,a){return this.getBarycoord(t,e,i,s,bi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bi.x),a.addScaledVector(o,bi.y),a.addScaledVector(l,bi.z),a)}static getInterpolatedAttribute(t,e,i,s,r,o){return Rl.setScalar(0),Cl.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,i),Pl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Mi.subVectors(t,e),Qn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,l;Ls.subVectors(s,i),Ds.subVectors(r,i),Tl.subVectors(t,i);let a=Ls.dot(Tl),c=Ds.dot(Tl);if(a<=0&&c<=0)return e.copy(i);Al.subVectors(t,s);let h=Ls.dot(Al),f=Ds.dot(Al);if(h>=0&&f<=h)return e.copy(s);let d=a*f-h*c;if(d<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(i).addScaledVector(Ls,o);El.subVectors(t,r);let u=Ls.dot(El),g=Ds.dot(El);if(g>=0&&u<=g)return e.copy(r);let _=u*c-a*g;if(_<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(i).addScaledVector(Ds,l);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Mh.subVectors(r,s),l=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Mh,l);let p=1/(m+_+d);return o=_*p,l=d*p,e.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),ao.subVectors(this.max,dr),Ns.subVectors(t.a,dr),Us.subVectors(t.b,dr),Fs.subVectors(t.c,dr),Bi.subVectors(Us,Ns),zi.subVectors(Fs,Us),ss.subVectors(Ns,Fs);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return!Il(e,Ns,Us,Fs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,Ns,Us,Fs,ao))?!1:(lo.crossVectors(Bi,zi),e=[lo.x,lo.y,lo.z],Il(e,Ns,Us,Fs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new z,new z,new z,new z,new z,new z,new z,new z],ti=new z,oo=new hi,Ns=new z,Us=new z,Fs=new z,Bi=new z,zi=new z,ss=new z,dr=new z,ao=new z,lo=new z,rs=new z;function Il(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rs.fromArray(n,r);let l=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),a=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var $e=new z,co=new Dt,nf=0,ei=class extends li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?Mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.array)}};var Sr=class extends ei{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var wr=class extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}},sf=new hi,fr=new z,Ll=new z,$s=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Ll)),this.expandByPoint(fr.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,kn=new re,Dl=new Hn,Os=new z,Dn=new hi,pr=new hi,nn=new z,Rn=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gd(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];pr.setFromBufferAttribute(l),this.morphTargetsRelative?(nn.addVectors(Dn.min,pr.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,pr.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(pr.min),Dn.expandByPoint(pr.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)nn.fromBufferAttribute(l,c),a&&(Os.fromBufferAttribute(t,c),nn.add(Os)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)l[I]=new z,a[I]=new z;let h=new z,f=new z,d=new z,u=new Dt,g=new Dt,_=new Dt,m=new z,p=new z;function v(I,E,C){c[I]=c[E]=c[C]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),d.sub(h),g.sub(u),_.sub(u);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(B),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(B),l[I].add(m),l[E].add(m),l[C].add(m),a[I].add(p),a[E].add(p),a[C].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,E=T.length;I<E;++I){let C=T[I],B=C.start,X=C.count;for(let P=B,k=B+X;P<k;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new z,A=new z,S=new z,x=new z;function y(I){S.fromBufferAttribute(s,I),x.copy(S);let E=l[I];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),A.crossVectors(x,E);let B=A.dot(a[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,B)}for(let I=0,E=i.count;I<E;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,l=new z,a=new z,c=new z,h=new z,f=new z;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),l.add(h),a.add(h),c.add(h),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,f=l.normalized,d=new c.constructor(a.length*h),u=0,g=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?u=a[_]*l.data.stride+l.offset:u=a[_]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new ei(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);a.push(u)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let c=i[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new z,of=new z,af=new Kt,An=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nl.subVectors(i,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||af.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,hs=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=tr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new An().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new z,Ul=new z,ho=new z,uo=new z,Ar=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ul.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ho),l=uo.dot(this.direction),a=-uo.dot(ho),c=uo.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*a-l,d=o*l-a,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*l)+d*(o*f+d+2*a)+c}else d=r,f=Math.max(0,-(o*d+l)),u=-f*f+d*(d+2*a)+c;else d=-r,f=Math.max(0,-(o*d+l)),u=-f*f+d*(d+2*a)+c;else d<=-g?(f=Math.max(0,-(-o*r+l)),d=f>0?-r:Math.min(Math.max(-r,-a),r),u=-f*f+d*(d+2*a)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-a),r),u=d*(d+2*a)+c):(f=Math.max(0,-(o*r+l)),d=f>0?r:Math.min(Math.max(-r,-a),r),u=-f*f+d*(d+2*a)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+l)),u=-f*f+d*(d+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(ho,d),u}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-d.z)*f,a=(t.max.z-d.z)*f):(l=(t.max.z-d.z)*f,a=(t.min.z-d.z)*f),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,T=i.z-o.z,b=Math.abs(a),A=Math.abs(c),S=Math.abs(h),x,y,I,E,C,B,X,P,k,J,Z,ht;if(b>=A&&b>=S?(I=a,B=f,k=g,ht=p,a>=0?(x=c,y=h,E=d,C=u,X=_,P=m,J=v,Z=T):(x=h,y=c,E=u,C=d,X=m,P=_,J=T,Z=v)):A>=S?(I=c,B=d,k=_,ht=v,c>=0?(x=h,y=a,E=u,C=f,X=m,P=g,J=T,Z=p):(x=a,y=h,E=f,C=u,X=g,P=m,J=p,Z=T)):(I=h,B=u,k=m,ht=T,h>=0?(x=a,y=c,E=f,C=d,X=g,P=_,J=p,Z=v):(x=c,y=a,E=d,C=f,X=_,P=g,J=v,Z=p)),I===0)return null;let D=x/I,G=y/I,H=1/I,st=E-D*B,tt=C-G*B,V=X-D*k,j=P-G*k,ut=J-D*ht,gt=Z-G*ht,ot=ut*j-gt*V,F=st*gt-tt*ut,ct=V*tt-j*st;if(s){if(ot<0||F<0||ct<0)return null}else if((ot<0||F<0||ct<0)&&(ot>0||F>0||ct>0))return null;let Q=ot+F+ct;if(Q===0)return null;let Tt=H*(ot*B+F*k+ct*ht);return(Q>0?Tt<0:Tt>0)?null:this.at(Tt/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bh=new re,os=new Ar,fo=new $s,Sh=new z,po=new z,mo=new z,go=new z,Fl=new z,xo=new z,wh=new z,_o=new z,je=class extends Hn{constructor(t=new Rn,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){xo.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],f=r[a];h!==0&&(Fl.fromBufferAttribute(f,t),o?xo.addScaledVector(Fl,h):xo.addScaledVector(Fl.sub(e),h))}e.add(xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(fo.containsPoint(os.origin)===!1&&(os.intersectSphere(fo,Sh)===null||os.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),os.copy(t.ray).applyMatrix4(bh),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,A=T;b<A;b+=3){let S=l.getX(b),x=l.getX(b+1),y=l.getX(b+2);s=vo(this,p,t,i,c,h,f,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let v=l.getX(m),T=l.getX(m+1),b=l.getX(m+2);s=vo(this,o,t,i,c,h,f,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=v,A=T;b<A;b+=3){let S=b,x=b+1,y=b+2;s=vo(this,p,t,i,c,h,f,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let v=m,T=m+1,b=m+2;s=vo(this,o,t,i,c,h,f,v,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cf(n,t,e,i,s,r,o,l){let a;if(t.side===hn?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,t.side===Zi,l),a===null)return null;_o.copy(l),_o.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:n}}function vo(n,t,e,i,s,r,o,l,a,c){n.getVertexPosition(l,po),n.getVertexPosition(a,mo),n.getVertexPosition(c,go);let h=cf(n,t,e,i,po,mo,go,wh);if(h){let f=new z;Gi.getBarycoord(wh,po,mo,go,f),s&&(h.uv=Gi.getInterpolatedAttribute(s,l,a,c,f,new Dt)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,l,a,c,f,new Dt)),o&&(h.normal=Gi.getInterpolatedAttribute(o,l,a,c,f,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new z,materialIndex:0};Gi.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=f}return h}var ko=class extends xn{constructor(t=null,e=1,i=1,s,r,o,l,a,c=sn,h=sn,f,d){super(null,o,l,a,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=new $s,hf=new Dt(.5,.5),yo=new z,us=class{constructor(t=new An,e=new An,i=new An,s=new An,r=new An,o=new An){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn,i=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,u-h,p-g,A-v).normalize(),s[1].setComponents(c+o,u+h,p+g,A+v).normalize(),s[2].setComponents(c+l,u+f,p+_,A+T).normalize(),s[3].setComponents(c-l,u-f,p-_,A-T).normalize(),i)s[4].setComponents(a,d,m,b).normalize(),s[5].setComponents(c-a,u-d,p-m,A-b).normalize();else if(s[4].setComponents(c-a,u-d,p-m,A-b).normalize(),e===Gn)s[5].setComponents(c+a,u+d,p+m,A+b).normalize();else if(e===Mr)s[5].setComponents(a,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=hf.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new re,Go=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Er=class extends xn{constructor(t=[],e=ms,i,s,r,o,l,a,c,h){super(t,e,i,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ni=class extends xn{constructor(t,e,i,s,r,o,l,a,c){super(t,e,i,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends xn{constructor(t,e,i=On,s,r,o,l=sn,a=sn,c,h=Ai,f=1){if(h!==Ai&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,l,a,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Wn{constructor(t,e=On,i=ms,s,r,o=sn,l=sn,a,c=Ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ui=class n extends Rn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function g(_,m,p,v,T,b,A,S,x,y,I){let E=b/x,C=A/y,B=b/2,X=A/2,P=S/2,k=x+1,J=y+1,Z=0,ht=0,D=new z;for(let G=0;G<J;G++){let H=G*C-X;for(let st=0;st<k;st++){let tt=st*E-B;D[_]=tt*v,D[m]=H*T,D[p]=P,c.push(D.x,D.y,D.z),D[_]=0,D[m]=0,D[p]=S>0?1:-1,h.push(D.x,D.y,D.z),f.push(st/x),f.push(1-G/y),Z+=1}}for(let G=0;G<y;G++)for(let H=0;H<x;H++){let st=d+H+k*G,tt=d+H+k*(G+1),V=d+(H+1)+k*(G+1),j=d+(H+1)+k*G;a.push(st,tt,j),a.push(tt,V,j),ht+=6}l.addGroup(u,ht,I),u+=ht,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class n extends Rn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,_=[],m=i/2,p=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(u,2));function v(){let b=new z,A=new z,S=0,x=(e-t)/i;for(let y=0;y<=r;y++){let I=[],E=y/r,C=E*(e-t)+t;for(let B=0;B<=s;B++){let X=B/s,P=X*a+l,k=Math.sin(P),J=Math.cos(P);A.x=C*k,A.y=-E*i+m,A.z=C*J,f.push(A.x,A.y,A.z),b.set(k,x,J).normalize(),d.push(b.x,b.y,b.z),u.push(X,1-E),I.push(g++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let E=_[I][y],C=_[I+1][y],B=_[I+1][y+1],X=_[I][y+1];(t>0||I!==0)&&(h.push(E,C,X),S+=3),(e>0||I!==r-1)&&(h.push(C,B,X),S+=3)}c.addGroup(p,S,0),p+=S}function T(b){let A=g,S=new Dt,x=new z,y=0,I=b===!0?t:e,E=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*E,0),d.push(0,E,0),u.push(.5,.5),g++;let C=g;for(let B=0;B<=s;B++){let P=B/s*a+l,k=Math.cos(P),J=Math.sin(P);x.x=I*J,x.y=m*E,x.z=I*k,f.push(x.x,x.y,x.z),d.push(0,E,0),S.x=k*.5+.5,S.y=J*.5*E+.5,u.push(S.x,S.y),g++}for(let B=0;B<s;B++){let X=A+B,P=C+B;b===!0?h.push(P,P+1,X):h.push(P+1,P,X),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=i[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Dt:new z);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],l=new z,a=new re;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(a.makeRotationAxis(l,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(a.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pr=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=a-this.aX,u=c-this.aY;a=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends Pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,t=0,e=0,i=0;function s(r,o,l,a){n=r,t=l,e=-3*r+3*o-2*l-a,i=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,f){let d=(o-r)/c-(l-r)/(c+h)+(l-o)/h,u=(l-o)/h-(a-o)/(h+f)+(a-l)/f;d*=h,u*=h,s(o,l,d,u)},calc:function(r){let o=r*r,l=o*r;return n+t*r+e*o+i*l}}}var Ah=new z,Eh=new z,Ol=new bc,Bl=new bc,zl=new bc,Hi=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Eh.subVectors(s[0],s[1]).add(s[0]),c=Eh);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Ah.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ol.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,m),Bl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,m),zl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Bl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),zl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Ol.calc(a),Bl.calc(a),zl.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,l=n*n,a=n*l;return(2*e-2*i+r+o)*a+(-3*e+3*i-2*r-o)*l+r*n+e}function uf(n,t){let e=1-n;return e*e*t}function df(n,t){return 2*(1-n)*n*t}function ff(n,t){return n*n*t}function gr(n,t,e,i){return uf(n,t)+df(n,e)+ff(n,i)}function pf(n,t){let e=1-n;return e*e*e*t}function mf(n,t){let e=1-n;return 3*e*e*n*t}function gf(n,t){return 3*(1-n)*n*n*t}function xf(n,t){return n*n*n*t}function xr(n,t,e,i,s){return pf(n,t)+mf(n,e)+gf(n,i)+xf(n,s)}var Ho=class extends Xn{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(xr(t,s.x,r.x,o.x,l.x),xr(t,s.y,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Xn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(xr(t,s.x,r.x,o.x,l.x),xr(t,s.y,r.y,o.y,l.y),xr(t,s.z,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends Xn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Xn{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Xn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y),gr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Rh(l,a.x,c.x,h.x,f.x),Rh(l,a.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},_f=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Hi,CubicBezierCurve:Ho,CubicBezierCurve3:Wo,EllipseCurve:Pr,LineCurve:Xo,LineCurve3:qo,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Ir,SplineCurve:Zo});var Lr=class n extends Rn{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,f=new z,d=new Dt,u=new z,g=new z,_=new z,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),a.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=e;v++){let T=i+v*h*s,b=Math.sin(T),A=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*A,o.push(f.x,f.y,f.z),d.x=v/e,d.y=S/(t.length-1),l.push(d.x,d.y);let x=a[3*S+0]*b,y=a[3*S+1],I=a[3*S+0]*A;c.push(x,y,I)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let b=T+v*t.length,A=b,S=b+t.length,x=b+t.length+1,y=b+1;r.push(A,S,y),r.push(x,y,S)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(l,2)),this.setAttribute("normal",new De(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Cn=class n extends Rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(i),a=Math.floor(s),c=l+1,h=a+1,f=t/l,d=e/a,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let T=0;T<c;T++){let b=T*f-r;g.push(b,-v,0),_.push(0,0,1),m.push(T/l),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let v=0;v<l;v++){let T=v+c*p,b=v+c*(p+1),A=v+1+c*(p+1),S=v+1+c*p;u.push(T,b,S),u.push(b,A,S)}this.setIndex(u),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class n extends Rn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(o+l,Math.PI),c=0,h=[],f=new z,d=new z,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,b=o+T*l,A=t*Math.cos(b),S=Math.sqrt(t*t-A*A),x=0;p===0&&o===0?x=.5/e:p===i&&a===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let I=y/e,E=s+I*r;f.x=-S*Math.cos(E),f.y=A,f.z=S*Math.sin(E),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(I+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=h[p][v+1],b=h[p][v],A=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&u.push(T,b,S),(p!==i-1||a<Math.PI)&&u.push(b,A,S)}this.setIndex(u),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(_,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class n extends Rn{constructor(t=new Ir(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new z,a=new z,c=new Dt,h=new z,f=[],d=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(u,2));function _(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),v(),p()}function m(T){h=t.getPointAt(T/e,h);let b=o.normals[T],A=o.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,y=Math.sin(x),I=-Math.cos(x);a.x=I*b.x+y*A.x,a.y=I*b.y+y*A.y,a.z=I*b.z+y*A.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=h.x+i*a.x,l.y=h.y+i*a.y,l.z=h.z+i*a.z,f.push(l.x,l.y,l.z)}}function p(){for(let T=1;T<=e;T++)for(let b=1;b<=s;b++){let A=(s+1)*(T-1)+(b-1),S=(s+1)*T+(b-1),x=(s+1)*T+b,y=(s+1)*(T-1)+b;g.push(A,S,y),g.push(S,x,y)}}function v(){for(let T=0;T<=e;T++)for(let b=0;b<=s;b++)c.x=T/e,c.y=b/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new _f[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ch(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ch(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ch(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var bu={clone:xs,merge:vn},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jo=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,l=2*e-i;break;case Hl:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Vl:o=t,a=2*i-e;break;case Hl:o=1,a=i+s[1]-s[0];break;default:o=t-1,a=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-u)*m+(1.5+u)*_+.5*g,b=u*m-u*_;for(let A=0;A!==l;++A)r[A]=p*o[h+A]+v*o[c+A]+T*o[a+A]+b*o[f+A];return r}},Qo=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*f+o[a+d]*h;return r}},ta=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ea=class extends Wi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*g;return r}let d=l*2,u=t-1;for(let g=0;g!==l;++g){let _=o[c+g],m=o[a+g],p=u*d+g*2,v=f[p],T=f[p+1],b=t*d+g*2,A=h[b],S=h[b+1],x=Sf(i,e,v,A,s);r[g]=Su(x,_,T,S,m)}return r}};function Su(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function bf(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Sf(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let l=Su(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=bf(r,t,e,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Mo(t.settings)&&(i.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Mo(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Mo(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){Jt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Jt("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Vd(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let f=l*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let _=e[f+g];if(_!==e[d+g]||_!==e[u+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let f=l*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let l=r*i,a=o*i,c=0;c!==i;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ih(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Uo;var Xi=class extends Un{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=_r;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};na.prototype.ValueTypeName="color";var ia=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};ia.prototype.ValueTypeName="number";var sa=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Nr=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Un{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=_r;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};ra.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Lh(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Lh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Lh(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oa=class{constructor(t,e,i){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new oa,Ks=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,aa=class extends Ks{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ao.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=zs.get(o);f===void 0&&(f=[],zs.set(o,f)),f.push({onLoad:e,onError:s})}return o}let l=Ws("img");function a(){h(),e&&e(this);let f=zs.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ao.remove(`image:${t}`);let d=zs.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ao.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Ur=class extends Ks{constructor(t){super(t)}load(t,e,i,s){let r=new xn,o=new aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var bo=new z,So=new Vn,oi=new z,Fr=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,So,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(bo,So,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new z,Dh=new Dt,Nh=new Dt,gn=class extends Fr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Nh),e.subVectors(Nh,Dh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*i/c,s*=o.width/a,i*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yi=class extends Fr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ks=-90,Gs=1,js=class extends Hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(ks,Gs,t,e);s.layers=this.layers,this.add(s);let r=new gn(ks,Gs,t,e);r.layers=this.layers,this.add(r);let o=new gn(ks,Gs,t,e);o.layers=this.layers,this.add(o);let l=new gn(ks,Gs,t,e);l.layers=this.layers,this.add(l);let a=new gn(ks,Gs,t,e);a.layers=this.layers,this.add(a);let c=new gn(ks,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},la=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wc="\\[\\]\\.:\\/",wf=new RegExp("["+wc+"]","g"),Tc="[^"+wc+"]",Tf="[^"+wc.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Ef=/(WCOD+)?/.source.replace("WCOD",Tf),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Pf=new RegExp("^"+Af+Ef+Rf+Cf+"$"),If=["material","materials","bones","map"],Wl=class{constructor(t,e,i){let s=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(t){let e=Pf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);If.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Wl;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Uh=new re,Or=class{constructor(t,e,i=0,s=1/0){this.ray=new Ar(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(t,e=!0,i=[]){return Xl(t,this,i,e),i.sort(Fh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,i,e);return i.sort(Fh),i}};function Fh(n,t){return n.distance-t.distance}function Xl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,l=r.length;o<l;o++)Xl(r[o],t,e,!0)}}var ql=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Ac(n,t,e,i){let s=Lf(i);switch(e){case dc:return n*t;case pc:return n*t/s.components*s.byteLength;case ma:return n*t/s.components*s.byteLength;case $i:return n*t*2/s.components*s.byteLength;case ga:return n*t*2/s.components*s.byteLength;case fc:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case xa:return n*t*4/s.components*s.byteLength;case kr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case va:case Ma:return Math.max(n,16)*Math.max(t,8)/4;case _a:case ya:return Math.max(n,8)*Math.max(t,8)/2;case ba:case Sa:case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:case Wr:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ha:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xr:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lf(n){switch(n){case Fn:case lc:return{byteLength:1,components:1};case nr:case cc:case si:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case On:case da:case ii:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nf(n){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(a,d),n.bufferData(a,c,h),l.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,a,c){let h=a.array,f=a.updateRanges;if(n.bindBuffer(c,l),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],_=f[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let _=f[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Dp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,e0=`#define NORMAL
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
}`,n0=`#define PHONG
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
}`,i0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,a0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:zf,alphatest_pars_fragment:kf,aomap_fragment:Gf,aomap_pars_fragment:Vf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:tp,color_pars_fragment:ep,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:bp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Rp,lights_phong_fragment:Cp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:kp,map_fragment:Gp,map_pars_fragment:Vp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:$p,morphtarget_pars_vertex:Jp,morphtarget_vertex:Kp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:vm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:bm,skinnormal_vertex:Sm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Em,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:zm,depth_vert:km,depth_frag:Gm,distance_vert:Vm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:t0,meshnormal_frag:e0,meshphong_vert:n0,meshphong_frag:i0,meshphysical_vert:s0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:a0,points_vert:l0,points_frag:c0,shadow_vert:h0,shadow_frag:u0,sprite_vert:d0,sprite_frag:f0},Ct={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},pi={basic:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:vn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:vn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new _e(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:vn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:vn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:vn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:vn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:vn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:vn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:vn([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:vn([Ct.lights,Ct.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};pi.physical={uniforms:vn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Za={r:0,b:0,g:0},p0=new re,Yu=new Kt;Yu.set(-1,0,0,0,1,0,0,0,1);function m0(n,t,e,i,s,r){let o=new _e(0),l=s===!0?0:1,a,c,h=null,f=0,d=null;function u(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let b=v.backgroundBlurriness>0;T=t.get(T,b)}return T}function g(v){let T=!1,b=u(v);b===null?m(o,l):b&&b.isColor&&(m(b,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,T){let b=u(T);b&&b.isCubeTexture?(c===void 0&&(c=new je(new ui(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:xs(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(T.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yu),c.material.toneMapped=de.getTransfer(b.colorSpace)!==Se,(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(a===void 0&&(a=new je(new Cn(2,2),new _n({name:"BackgroundMaterial",uniforms:xs(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=b,a.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,a.material.toneMapped=de.getTransfer(b.colorSpace)!==Se,b.matrixAutoUpdate===!0&&b.updateMatrix(),a.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))}function m(v,T){v.getRGB(Za,Sc(n)),e.buffers.color.setClear(Za.r,Za.g,Za.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:g,addToRenderList:_,dispose:p}}function g0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function l(C,B,X,P,k){let J=!1,Z=f(C,P,X,B);r!==Z&&(r=Z,c(r.object)),J=u(C,P,X,k),J&&g(C,P,X,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,b(C,B,X,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function a(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,B,X,P){let k=P.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let Z=C.isInstancedMesh===!0?C.id:0,ht=J[Z];ht===void 0&&(ht={},J[Z]=ht);let D=ht[X.id];D===void 0&&(D={},ht[X.id]=D);let G=D[k];return G===void 0&&(G=d(a()),D[k]=G),G}function d(C){let B=[],X=[],P=[];for(let k=0;k<e;k++)B[k]=0,X[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:X,attributeDivisors:P,object:C,attributes:{},index:null}}function u(C,B,X,P){let k=r.attributes,J=B.attributes,Z=0,ht=X.getAttributes();for(let D in ht)if(ht[D].location>=0){let H=k[D],st=J[D];if(st===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(st=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(st=C.instanceColor)),H===void 0||H.attribute!==st||st&&H.data!==st.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(C,B,X,P){let k={},J=B.attributes,Z=0,ht=X.getAttributes();for(let D in ht)if(ht[D].location>=0){let H=J[D];H===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let st={};st.attribute=H,H&&H.data&&(st.data=H.data),k[D]=st,Z++}r.attributes=k,r.attributesNum=Z,r.index=P}function _(){let C=r.newAttributes;for(let B=0,X=C.length;B<X;B++)C[B]=0}function m(C){p(C,0)}function p(C,B){let X=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;X[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),k[C]!==B&&(n.vertexAttribDivisor(C,B),k[C]=B)}function v(){let C=r.newAttributes,B=r.enabledAttributes;for(let X=0,P=B.length;X<P;X++)B[X]!==C[X]&&(n.disableVertexAttribArray(X),B[X]=0)}function T(C,B,X,P,k,J,Z){Z===!0?n.vertexAttribIPointer(C,B,X,k,J):n.vertexAttribPointer(C,B,X,P,k,J)}function b(C,B,X,P){_();let k=P.attributes,J=X.getAttributes(),Z=B.defaultAttributeValues;for(let ht in J){let D=J[ht];if(D.location>=0){let G=k[ht];if(G===void 0&&(ht==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),ht==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let H=G.normalized,st=G.itemSize,tt=t.get(G);if(tt===void 0)continue;let V=tt.buffer,j=tt.type,ut=tt.bytesPerElement,gt=j===n.INT||j===n.UNSIGNED_INT||G.gpuType===da;if(G.isInterleavedBufferAttribute){let ot=G.data,F=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ct=G.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)p(D.location+Q,ot.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Q=0;Q<D.locationSize;Q++)T(D.location+Q,st/D.locationSize,j,H,F*ut,(ct+st/D.locationSize*Q)*ut,gt)}else{if(G.isInstancedBufferAttribute){for(let ot=0;ot<D.locationSize;ot++)p(D.location+ot,G.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ot=0;ot<D.locationSize;ot++)m(D.location+ot);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ot=0;ot<D.locationSize;ot++)T(D.location+ot,st/D.locationSize,j,H,st*ut,st/D.locationSize*ot*ut,gt)}}else if(Z!==void 0){let H=Z[ht];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(D.location,H);break;case 3:n.vertexAttrib3fv(D.location,H);break;case 4:n.vertexAttrib4fv(D.location,H);break;default:n.vertexAttrib1fv(D.location,H)}}}}v()}function A(){I();for(let C in i){let B=i[C];for(let X in B){let P=B[X];for(let k in P){let J=P[k];for(let Z in J)h(J[Z].object),delete J[Z];delete P[k]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let X in B){let P=B[X];for(let k in P){let J=P[k];for(let Z in J)h(J[Z].object),delete J[Z];delete P[k]}}delete i[C.id]}function x(C){for(let B in i){let X=i[B];for(let P in X){let k=X[P];if(k[C.id]===void 0)continue;let J=k[C.id];for(let Z in J)h(J[Z].object),delete J[Z];delete k[C.id]}}}function y(C){for(let B in i){let X=i[B],P=C.isInstancedMesh===!0?C.id:0,k=X[P];if(k!==void 0){for(let J in k){let Z=k[J];for(let ht in Z)h(Z[ht].object),delete Z[ht];delete k[J]}delete X[P],Object.keys(X).length===0&&delete i[B]}}}function I(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function x0(n,t,e){let i;function s(a){i=a}function r(a,c){n.drawArrays(i,a,c),e.update(c,i,1)}function o(a,c,h){h!==0&&(n.drawArraysInstanced(i,a,c,h),e.update(c,i,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function _0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ri&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let y=x===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Fn&&x!==ii&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:S}}function v0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new An,l=new Kt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,T=v*4,b=p.clippingState||null;a.value=b,b=h(g,d,T,u);for(let A=0;A!==T;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=a.value,g!==!0||m===null){let p=u+_*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=u;T!==_;++T,b+=4)o.copy(f[T]).applyMatrix4(v,l),o.normal.toArray(m,b),m[b+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var $r=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:fs});r.uniforms.tEquirect.value=e;let o=new je(s,r),l=e.minFilter;return e.minFilter===Ei&&(e.minFilter=cn),new js(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Tu=256,y0=3,M0=20,Zu=256,$u=16,b0=3,S0=new z,w0=new _e,Ja=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new je(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:l=S0}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,d=a.autoClearColor,u=a.autoClearDepth,g=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(w0));let m=new js(i,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=f,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,yu(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===er?this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Au(t,!1,!1),i=Math.log2(t)-y0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Au(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$u);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-b0)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Au(n,t,e){return new $r(n,{minFilter:Ei,generateMipmaps:t,type:si,colorSpace:vr,depthBuffer:e})}function Jr(n,t,e){return new _n({name:n,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:hn,blending:fs,depthTest:!1,depthWrite:!1})}function T0(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function A0(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$u}},`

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
	`)}function E0(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function Eu(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ca||u===ha)if(t.has(d)){let g=t.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new $r(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===ca||u===ha,_=u===ms||u===er;if(g||_){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Ja(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&a(v)?(i===null&&(i=new Ja(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,u){return u===ca?d.mapping=ms:u===ha&&(d.mapping=er),d}function a(d){let u=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function C0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&mr("WebGLRenderer: "+i+" extension not supported."),s}}}function P0(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){a(g.target)}function a(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?Tr:wr,b=new T(Math.ceil(v/3)*6,1),A=b.array;if(_!==null){let x=_.array;p=_.version;for(let y=0,I=0;y<v;y+=3){let E=x[y+0],C=x[y+1],B=x[y+2];A[I++]=E,A[I++]=C,A[I++]=C,A[I++]=B,A[I++]=B,A[I++]=E}}else{p=m.version;for(let x=0,y=0;x<v;x+=3){let I=x+0,E=x+1,C=x+2;A[y++]=I,A[y++]=E,A[y++]=E,A[y++]=C,A[y++]=C,A[y++]=I}}b.version=p;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function I0(n,t,e){let i;function s(f){i=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let m=0;m<u;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function L0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,t,e){let i=new WeakMap,s=new Ne;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(l);if(d===void 0||d.count!==f){let I=function(){x.dispose(),i.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let b=l.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*f),x=new br(S,b,A,f);x.type=ii,x.needsUpdate=!0;let y=T*4;for(let E=0;E<f;E++){let C=m[E],B=p[E],X=v[E],P=b*A*4*E;for(let k=0;k<C.count;k++){let J=k*y;u===!0&&(s.fromBufferAttribute(C,k),S[P+J+0]=s.x,S[P+J+1]=s.y,S[P+J+2]=s.z,S[P+J+3]=0),g===!0&&(s.fromBufferAttribute(B,k),S[P+J+4]=s.x,S[P+J+5]=s.y,S[P+J+6]=s.z,S[P+J+7]=0),_===!0&&(s.fromBufferAttribute(X,k),S[P+J+8]=s.x,S[P+J+9]=s.y,S[P+J+10]=s.z,S[P+J+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Dt(b,A)},i.set(l,d),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=l.morphTargetsRelative?1:1-u;a.getUniforms().setValue(n,"morphTargetBaseInfluence",g),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var U0={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function F0(n,t,e,i,s,r){let o=new rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Rn;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,f),u=new Yi(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,T=[],b=!1;this.setSize=function(A,S){o.setSize(A,S),l!==null&&l.setSize(A,S),a!==null&&a.setSize(A,S);for(let x=0;x<T.length;x++){let y=T[x];y.setSize&&y.setSize(A,S)}},this.setEffects=function(A){T=A,b=T.length>0&&T[0].isRenderPass===!0;let S=o.width,x=o.height;T.length>0&&l===null&&(l=new rn(S,x,{type:si,depthBuffer:!1,stencilBuffer:!1}),a=new rn(S,x,{type:si,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&T.some(I=>I.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Wn(S,x),r===!0&&(c.format=Ri,c.type=gs)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let I=0;I<T.length;I++){let E=T[I];E.setSize&&E.setSize(S,x),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(A,S){if(m||A.toneMapping===di&&T.length===0)return!1;if(v=S,S!==null){let x=S.width,y=S.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return b===!1&&A.setRenderTarget(o),p=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return b},this.end=function(A,S){A.toneMapping=p,m=!0;let x=o,y=l;for(let I=0;I<T.length;I++){let E=T[I];E.enabled!==!1&&(E.render(A,y,x,S),E.needsSwap!==!1&&(x=y,y=y===l?a:l))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,f.defines={},de.getTransfer(g)===Se&&(f.defines.SRGB_TRANSFER="");let I=U0[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h.dispose(),f.dispose()}}var Ju=new xn,Ku=new Wn(1,1),ju=new Rr(1),Qu=new br,td=new zo,ed=new Er,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cu[s];if(r===void 0&&(r=new Float32Array(s),Cu[s]=r),t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(r,l)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ja(n,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function G0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Du.set(i),n.uniformMatrix2fv(this.addr,!1,Du),tn(e,i)}}function V0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),tn(e,i)}}function H0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),tn(e,i)}}function W0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function Z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function Qa(n){return n.version===0&&(n.compareFunction=_c,n.needsUpdate=!0),n}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qa(Ku):r=Ju,e.setTexture2D(t||r,s)}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||td,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qa(ju):r=ed,e.setTextureCube(t||r,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qu,s)}function ng(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return G0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return $0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(n,t){n.uniform1fv(this.addr,t)}function sg(n,t){let e=sr(t,this.size,2);n.uniform2fv(this.addr,e)}function rg(n,t){let e=sr(t,this.size,3);n.uniform3fv(this.addr,e)}function og(n,t){let e=sr(t,this.size,4);n.uniform4fv(this.addr,e)}function ag(n,t){let e=sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lg(n,t){let e=sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cg(n,t){let e=sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hg(n,t){n.uniform1iv(this.addr,t)}function ug(n,t){n.uniform2iv(this.addr,t)}function dg(n,t){n.uniform3iv(this.addr,t)}function fg(n,t){n.uniform4iv(this.addr,t)}function pg(n,t){n.uniform1uiv(this.addr,t)}function mg(n,t){n.uniform2uiv(this.addr,t)}function gg(n,t){n.uniform3uiv(this.addr,t)}function xg(n,t){n.uniform4uiv(this.addr,t)}function _g(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Qa(Ku):o=Ju;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function vg(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function yg(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Qa(ju):o=ed;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Mg(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qu,r[o])}function bg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},Pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Nu(n,t){n.seq.push(t),n.map[t.id]=t}function Sg(n,t,e){let i=n.name,s=i.length;for(Ec.lastIndex=0;;){let r=Ec.exec(i),o=Ec.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Nu(e,c===void 0?new Cc(l,n,t):new Pc(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Ic(l),Nu(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Sg(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wg=37297,Tg=0;function Ag(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var Fu=new Kt;function Eg(n){de._getMatrix(Fu,de.workingColorSpace,n);let t=`mat3( ${Fu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case yr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ou(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ag(n.getShaderSource(t),l)}else return r}function Rg(n,t){let e=Eg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[oc]:"Neutral",[sc]:"Custom"};function Pg(n,t){let e=Cg[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $a=new z;function Ig(){de.getLuminanceCoefficients($a);let n=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Dg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ng(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function Zr(n){return n!==""}function Bu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(Ug,Fg)}function Fg(n,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(n){return n.replace(Og,Bg)}function Bg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var zg={[Br]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function kg(n){return zg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gg={[er]:"ENVMAP_MODE_REFRACTION"};function Vg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hg={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Wg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hg[n.combine]||"ENVMAP_BLENDING_NONE"}function Xg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=kg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vg(e),f=Wg(e),d=Lg(e),u=Dg(r),g=s.createProgram(),_,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(_=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?se.tonemapping_pars_fragment:"",e.toneMapping!==di?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),o=Lc(o),o=Bu(o,e),o=zu(o,e),l=Lc(l),l=Bu(l,e),l=zu(l,e),o=ku(o),l=ku(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+o,T=p+m+l,b=Uu(s,s.VERTEX_SHADER,v),A=Uu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(A)||"",P=C.trim(),k=B.trim(),J=X.trim(),Z=!0,ht=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,A);else{let D=Ou(s,b,"vertex"),G=Ou(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+D+`
`+G)}else P!==""?qt("WebGLProgram: Program Info Log:",P):(k===""||J==="")&&(ht=!1);ht&&(E.diagnostics={runnable:Z,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(A),x=new ir(s,g),y=Ng(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,wg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var qg=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nc(t),e.set(t,i)),i}},Nc=class{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}};function Yg(n){return n===$i||n===Wr||n===Xr}function Zg(n,t,e,i,s,r){let o=new Ys,l=new Dc,a=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,y,I,E,C,B){let X=E.fog,P=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||k,J),ht=d[x.type],D=i.precision;x.precision!==null&&(D=i.getMaxPrecision(x.precision),D!==x.precision&&qt("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=G!==void 0?G.length:0,st=0;P.morphAttributes.position!==void 0&&(st=1),P.morphAttributes.normal!==void 0&&(st=2),P.morphAttributes.color!==void 0&&(st=3);let tt,V,j,ut;if(ht){let N=pi[ht];tt=N.vertexShader,V=N.fragmentShader}else{tt=x.vertexShader,V=x.fragmentShader;let N=l.getVertexShaderStage(x),$=l.getFragmentShaderStage(x);l.update(x,N,$),j=N.id,ut=$.id}let gt=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),F=C.isInstancedMesh===!0,ct=C.isBatchedMesh===!0,Q=!!x.map,Tt=!!x.matcap,xt=!!Z,dt=xt&&Z.isPMREMTexture===!0,$t=!!x.aoMap,pe=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,Yt=!!x.normalMap,fe=!!x.displacementMap,le=!!x.emissiveMap,Be=!!x.metalnessMap,Re=!!x.roughnessMap,Ge=x.anisotropy>0,O=x.clearcoat>0,ze=x.diffuseRoughness>0,ce=x.dispersion>0,me=x.retroreflectivity>0,vt=x.iridescence>0,Ce=x.sheen>0,Vt=x.transmission>0,Zt=Ge&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,M=O&&!!x.clearcoatNormalMap,q=O&&!!x.clearcoatRoughnessMap,ft=ze&&!!x.diffuseRoughnessMap,at=vt&&!!x.iridescenceMap,bt=vt&&!!x.iridescenceThicknessMap,At=Ce&&!!x.sheenColorMap,nt=Ce&&!!x.sheenRoughnessMap,it=!!x.specularMap,yt=!!x.specularColorMap,L=!!x.specularIntensityMap,rt=Vt&&!!x.transmissionMap,et=Vt&&!!x.thicknessMap,St=!!x.gradientMap,_t=!!x.alphaMap,Mt=x.alphaTest>0,Ft=!!x.alphaHash,ne=!!x.extensions,mt=di;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(mt=n.toneMapping);let kt=dt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ie={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:V,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:ct,batchingColor:ct&&C._colorsTexture!==null,instancing:F,instancingColor:F&&C.instanceColor!==null,instancingMorph:F&&C.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:Tt,envMap:xt,envMapMode:xt&&Z.mapping,envMapPMREM:dt,envMapMaxLod:dt?kt.length-1:null,envMapSize:dt?kt[0].width:null,aoMap:$t,lightMap:pe,bumpMap:Gt,normalMap:Yt,displacementMap:fe,emissiveMap:le,normalMapObjectSpace:Yt&&x.normalMapType===lu,normalMapTangentSpace:Yt&&x.normalMapType===mc,packedNormalMap:Yt&&x.normalMapType===mc&&Yg(x.normalMap.format),metalnessMap:Be,roughnessMap:Re,anisotropy:Ge,anisotropyMap:Zt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:ze,diffuseRoughnessMap:ft,dispersion:ce,retroreflection:me,iridescence:vt,iridescenceMap:at,iridescenceThicknessMap:bt,sheen:Ce,sheenColorMap:At,sheenRoughnessMap:nt,specularMap:it,specularColorMap:yt,specularIntensityMap:L,transmission:Vt,transmissionMap:rt,thicknessMap:et,gradientMap:St,opaque:x.transparent===!1&&x.blending===tr&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Ft,combine:x.combine,mapUv:Q&&u(x.map.channel),aoMapUv:$t&&u(x.aoMap.channel),lightMapUv:pe&&u(x.lightMap.channel),bumpMapUv:Gt&&u(x.bumpMap.channel),normalMapUv:Yt&&u(x.normalMap.channel),displacementMapUv:fe&&u(x.displacementMap.channel),emissiveMapUv:le&&u(x.emissiveMap.channel),metalnessMapUv:Be&&u(x.metalnessMap.channel),roughnessMapUv:Re&&u(x.roughnessMap.channel),anisotropyMapUv:Zt&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&u(x.sheenRoughnessMap.channel),specularMapUv:it&&u(x.specularMap.channel),specularColorMapUv:yt&&u(x.specularColorMap.channel),specularIntensityMapUv:L&&u(x.specularIntensityMap.channel),transmissionMapUv:rt&&u(x.transmissionMap.channel),thicknessMapUv:et&&u(x.thicknessMap.channel),alphaMapUv:_t&&u(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Yt||Ge),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Q||_t),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:st,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:B.filter(N=>N.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ie.vertexUv1s=a.has(1),ie.vertexUv2s=a.has(2),ie.vertexUv3s=a.has(3),a.clear(),ie}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(y,x),p(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=d[x.type],I;if(y){let E=pi[y];I=bu.clone(E.uniforms)}else I=x.uniforms;return I}function T(x,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new Xg(n,y,x,s),c.push(I),h.set(y,I)),I}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function $g(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Jg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function l(d,u,g,_,m,p){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},n[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=g,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function a(d,u,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let T=l(d,u,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(d,u,g,_,m,p){let v=l(d,u,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||Jg),i.length>1&&i.sort(u||Vu),s.length>1&&s.sort(u||Vu)}function f(){for(let d=t,u=n.length;d<u;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:h}}function Kg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hu,n.set(i,[o])):s>=r.length?(o=new Hu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function jg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new _e};break;case"SpotLight":e={position:new z,direction:new z,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var tx=0;function ex(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nx(n){let t=new jg,e=Qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new re,o=new re;function l(c){let h=0,f=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,v=0,T=0,b=0,A=0,S=0,x=0,y=0,I=0,E=0;c.sort(ex);for(let B=0,X=c.length;B<X;B++){let P=c[B],k=P.color,J=P.intensity,Z=P.distance,ht=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?ht=P.shadow.map.texture:ht=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*J,f+=k.g*J,d+=k.b*J;else if(P.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(P.sh.coefficients[D],J);E++}else if(P.isSunLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=H,i.sunShadowMap[g]=ht;let st=G.getViewportCount();for(let tt=0;tt<st;tt++)i.sunShadowMatrix[_+tt]=G.getMatrix(tt),i.sunShadowCascade[_+tt]=G._cascadeData[tt];_+=st,g++}i.sun[u]=D,u++}else if(P.isDirectionalLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=ht,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=D,m++}else if(P.isSpotLight){let D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(k).multiplyScalar(J),D.distance=Z,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[v]=D;let G=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,G.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=G.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=ht,x++}v++}else if(P.isRectAreaLight){let D=t.get(P);D.color.copy(k).multiplyScalar(J),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=D,T++}else if(P.isPointLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=ht,i.pointShadowMatrix[p]=P.shadow.matrix,S++}i.point[p]=D,p++}else if(P.isHemisphereLight){let D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(J),D.groundColor.copy(P.groundColor).multiplyScalar(J),i.hemi[b]=D,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==T||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==y||C.numLightProbes!==E)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=E,C.sunLength=u,C.directionalLength=m,C.pointLength=p,C.spotLength=v,C.rectAreaLength=T,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=E,i.version=tx++)}function a(c,h){let f=0,d=0,u=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:a,state:i}}function Wu(n){let t=new nx(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function a(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function ix(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Wu(n),t.set(s,[l])):r>=o.length?(l=new Wu(n),o.push(l)):l=o[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ox=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ax=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Xu=new re,Yr=new z,Rc=new z;function lx(n,t,e){let i=new us,s=new Dt,r=new Dt,o=new Ne,l=new Jo,a=new Ko,c={},h=e.maxTextureSize,f={[Zi]:hn,[hn]:Zi,[Pn]:Pn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Rn;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let p=this.type;this.render=function(S,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===zh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let I=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),B=n.state;B.setBlending(fs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let X=p!==this.type;X&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=S.length;P<k;P++){let J=S[P],Z=J.shadow;if(Z===void 0){qt("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ht=Z.getFrameExtents();s.multiply(ht),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,Z.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=D,Z.map===null||X===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Qs){if(J.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new rn(s.x,s.y,{format:$i,type:si,minFilter:cn,magFilter:cn,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new Wn(s.x,s.y,ii),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=Ai,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=sn,Z.map.depthTexture.magFilter=sn}else J.isPointLight?(Z.map=new $r(s.x),Z.map.depthTexture=new Rr(s.x,On)):(Z.map=new rn(s.x,s.y),Z.map.depthTexture=new Wn(s.x,s.y,On)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=Ai,this.type===Br?(Z.map.depthTexture.compareFunction=D?xc:gc,Z.map.depthTexture.minFilter=cn,Z.map.depthTexture.magFilter=cn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=sn,Z.map.depthTexture.magFilter=sn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let G=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,y);let H=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:y.layers;for(let st=0;st<G;st++){let tt=Z.getCamera(st);if(J.isPointLight){let V=Z.camera,j=Z.matrix,ut=J.distance||V.far;ut!==V.far&&(V.far=ut,V.updateProjectionMatrix()),Yr.setFromMatrixPosition(J.matrixWorld),V.position.copy(Yr),Rc.copy(V.position),Rc.add(ox[st]),V.up.copy(ax[st]),V.lookAt(Rc),V.updateMatrixWorld(),j.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Xu.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Xu,V.coordinateSystem,V.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,st),n.clear();else{st===0&&(n.setRenderTarget(Z.map),n.clear());let V=Z.getViewport(st);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),B.viewport(o)}i=Z.getFrustum(st),b(x,y,tt,J,H,this.type)}Z.isPointLightShadow!==!0&&this.type===Qs&&v(Z,y),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,E,C)};function v(S,x){let y=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new rn(s.x,s.y,{format:$i,type:si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,y,d,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,y,u,_,null)}function T(S,x,y,I){let E=null,C=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=y.isPointLight===!0?a:l,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=E.uuid,X=x.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let k=P[X];k===void 0&&(k=E.clone(),P[X]=k,x.addEventListener("dispose",A)),E=k}if(E.visible=x.visible,E.wireframe=x.wireframe,I===Qs?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=y}return E}function b(S,x,y,I,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Qs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let P=t.update(S),k=S.material;if(Array.isArray(k)){let J=P.groups;for(let Z=0,ht=J.length;Z<ht;Z++){let D=J[Z],G=k[D.materialIndex];if(G&&G.visible){let H=T(S,G,I,C);S.onBeforeShadow(n,S,x,y,P,H,D),n.renderBufferDirect(y,null,P,H,S,D),S.onAfterShadow(n,S,x,y,P,H,D)}}}else if(k.visible){let J=T(S,k,I,C);S.onBeforeShadow(n,S,x,y,P,J,null),n.renderBufferDirect(y,null,P,J,S,null),S.onAfterShadow(n,S,x,y,P,J,null)}}let X=S.children;for(let P=0,k=X.length;P<k;P++)b(X[P],x,y,I,E,C)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let I=c[y],E=S.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function cx(n,t){function e(){let L=!1,rt=new Ne,et=null,St=new Ne(0,0,0,0);return{setMask:function(_t){et!==_t&&!L&&(n.colorMask(_t,_t,_t,_t),et=_t)},setLocked:function(_t){L=_t},setClear:function(_t,Mt,Ft,ne,mt){mt===!0&&(_t*=ne,Mt*=ne,Ft*=ne),rt.set(_t,Mt,Ft,ne),St.equals(rt)===!1&&(n.clearColor(_t,Mt,Ft,ne),St.copy(rt))},reset:function(){L=!1,et=null,St.set(-1,0,0,0)}}}function i(){let L=!1,rt=!1,et=null,St=null,_t=null;return{setReversed:function(Mt){if(rt!==Mt){let Ft=t.get("EXT_clip_control");Mt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),rt=Mt;let ne=_t;_t=null,this.setClear(ne)}},getReversed:function(){return rt},setTest:function(Mt){Mt?ot(n.DEPTH_TEST):F(n.DEPTH_TEST)},setMask:function(Mt){et!==Mt&&!L&&(n.depthMask(Mt),et=Mt)},setFunc:function(Mt){if(rt&&(Mt=vu[Mt]),St!==Mt){switch(Mt){case Eo:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Io:n.depthFunc(n.GEQUAL);break;case Lo:n.depthFunc(n.GREATER);break;case Do:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,rt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){L=!1,et=null,St=null,_t=null,rt=!1}}}function s(){let L=!1,rt=null,et=null,St=null,_t=null,Mt=null,Ft=null,ne=null,mt=null;return{setTest:function(kt){L||(kt?ot(n.STENCIL_TEST):F(n.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!L&&(n.stencilMask(kt),rt=kt)},setFunc:function(kt,ie,N){(et!==kt||St!==ie||_t!==N)&&(n.stencilFunc(kt,ie,N),et=kt,St=ie,_t=N)},setOp:function(kt,ie,N){(Mt!==kt||Ft!==ie||ne!==N)&&(n.stencilOp(kt,ie,N),Mt=kt,Ft=ie,ne=N)},setLocked:function(kt){L=kt},setClear:function(kt){mt!==kt&&(n.clearStencil(kt),mt=kt)},reset:function(){L=!1,rt=null,et=null,St=null,_t=null,Mt=null,Ft=null,ne=null,mt=null}}}let r=new e,o=new i,l=new s,a={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,b=null,A=null,S=null,x=null,y=new _e(0,0,0),I=0,E=!1,C=null,B=null,X=null,P=null,k=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ht=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(D)[1]),Z=ht>=1):D.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Z=ht>=2);let G=null,H={},st=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),V=new Ne().fromArray(st),j=new Ne().fromArray(tt);function ut(L,rt,et,St){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(L,Mt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<et;Ft++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(rt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let gt={};gt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Hs),Gt(!1),Yt(Yl),ot(n.CULL_FACE),$t(fs);function ot(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function F(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function ct(L,rt){return d[L]!==rt?(n.bindFramebuffer(L,rt),d[L]=rt,L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=rt),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Q(L,rt){let et=g,St=!1;if(L){et=u.get(rt),et===void 0&&(et=[],u.set(rt,et));let _t=L.textures;if(et.length!==_t.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Ft=_t.length;Mt<Ft;Mt++)et[Mt]=n.COLOR_ATTACHMENT0+Mt;et.length=_t.length,St=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,St=!0);St&&n.drawBuffers(et)}function Tt(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let xt={[ps]:n.FUNC_ADD,[Gh]:n.FUNC_SUBTRACT,[Vh]:n.FUNC_REVERSE_SUBTRACT};xt[Hh]=n.MIN,xt[Wh]=n.MAX;let dt={[Xh]:n.ZERO,[qh]:n.ONE,[Yh]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Qh]:n.SRC_ALPHA_SATURATE,[Kh]:n.DST_COLOR,[$h]:n.DST_ALPHA,[Zh]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[jh]:n.ONE_MINUS_DST_COLOR,[Jh]:n.ONE_MINUS_DST_ALPHA,[tu]:n.CONSTANT_COLOR,[eu]:n.ONE_MINUS_CONSTANT_COLOR,[nu]:n.CONSTANT_ALPHA,[iu]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(L,rt,et,St,_t,Mt,Ft,ne,mt,kt){if(L===fs){m===!0&&(F(n.BLEND),m=!1);return}if(m===!1&&(ot(n.BLEND),m=!0),L!==kh){if(L!==p||kt!==E){if((v!==ps||A!==ps)&&(n.blendEquation(n.FUNC_ADD),v=ps,A=ps),kt)switch(L){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zl:n.blendFunc(n.ONE,n.ONE);break;case $l:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $l:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}T=null,b=null,S=null,x=null,y.set(0,0,0),I=0,p=L,E=kt}return}_t=_t||rt,Mt=Mt||et,Ft=Ft||St,(rt!==v||_t!==A)&&(n.blendEquationSeparate(xt[rt],xt[_t]),v=rt,A=_t),(et!==T||St!==b||Mt!==S||Ft!==x)&&(n.blendFuncSeparate(dt[et],dt[St],dt[Mt],dt[Ft]),T=et,b=St,S=Mt,x=Ft),(ne.equals(y)===!1||mt!==I)&&(n.blendColor(ne.r,ne.g,ne.b,mt),y.copy(ne),I=mt),p=L,E=!1}function pe(L,rt){L.side===Pn?F(n.CULL_FACE):ot(n.CULL_FACE);let et=L.side===hn;rt&&(et=!et),Gt(et),L.blending===tr&&L.transparent===!1?$t(fs):$t(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let St=L.stencilWrite;l.setTest(St),St&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):F(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){C!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),C=L)}function Yt(L){L!==Oh?(ot(n.CULL_FACE),L!==B&&(L===Yl?n.cullFace(n.BACK):L===Bh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):F(n.CULL_FACE),B=L}function fe(L){L!==X&&(Z&&n.lineWidth(L),X=L)}function le(L,rt,et){L?(ot(n.POLYGON_OFFSET_FILL),(P!==rt||k!==et)&&(P=rt,k=et,o.getReversed()&&(rt=-rt,et=-et),n.polygonOffset(rt,et))):F(n.POLYGON_OFFSET_FILL)}function Be(L){L?ot(n.SCISSOR_TEST):F(n.SCISSOR_TEST)}function Re(L){L===void 0&&(L=n.TEXTURE0+J-1),G!==L&&(n.activeTexture(L),G=L)}function Ge(L,rt,et){et===void 0&&(G===null?et=n.TEXTURE0+J-1:et=G);let St=H[et];St===void 0&&(St={type:void 0,texture:void 0},H[et]=St),(St.type!==L||St.texture!==rt)&&(G!==et&&(n.activeTexture(et),G=et),n.bindTexture(L,rt||gt[L]),St.type=L,St.texture=rt)}function O(){let L=H[G];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function me(){try{n.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function vt(){try{n.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Zt(){try{n.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function R(){try{n.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function M(){try{n.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function q(){try{n.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ft(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function at(L,rt){f[L]!==rt&&(n.pixelStorei(L,rt),f[L]=rt)}function bt(L){V.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function At(L){j.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function nt(L,rt){let et=c.get(rt);et===void 0&&(et=new WeakMap,c.set(rt,et));let St=et.get(L);St===void 0&&(St=n.getUniformBlockIndex(rt,L.name),n.uniformBlockBinding(rt,St,St),et.set(L,St))}function it(L,rt,et){let _t=c.get(rt).get(L);a[_t]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,et),a[_t]=et)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,H={},d={},a={},u=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,b=null,A=null,S=null,x=null,y=new _e(0,0,0),I=0,E=!1,C=null,B=null,X=null,P=null,k=null,V.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:ot,disable:F,bindFramebuffer:ct,drawBuffers:Q,useProgram:Tt,setBlending:$t,setMaterial:pe,setFlipSided:Gt,setCullFace:Yt,setLineWidth:fe,setPolygonOffset:le,setScissorTest:Be,activeTexture:Re,bindTexture:Ge,unbindTexture:O,compressedTexImage2D:ze,compressedTexImage3D:ce,texImage2D:M,texImage3D:q,pixelStorei:at,getParameter:ft,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Zt,texStorage3D:R,texSubImage2D:me,texSubImage3D:vt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Vt,scissor:bt,viewport:At,reset:yt}}function hx(n,t,e,i,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return m?new OffscreenCanvas(R,M):Ws("canvas")}function v(R,M,q){let ft=1,at=Zt(R);if((at.width>q||at.height>q)&&(ft=q/Math.max(at.width,at.height)),ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let bt=Math.floor(ft*at.width),At=Math.floor(ft*at.height);d===void 0&&(d=p(bt,At));let nt=M?p(bt,At):d;return nt.width=bt,nt.height=At,nt.getContext("2d").drawImage(R,0,0,bt,At),qt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+bt+"x"+At+")."),nt}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function T(R){return R.generateMipmaps}function b(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,M,q,ft,at,bt=!1){if(R!==null){if(n[R]!==void 0)return n[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let At;ft&&(At=t.get("EXT_texture_norm16"),At||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=M;if(M===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8),q===n.UNSIGNED_SHORT&&At&&(nt=At.R16_EXT),q===n.SHORT&&At&&(nt=At.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),M===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8),q===n.UNSIGNED_SHORT&&At&&(nt=At.RG16_EXT),q===n.SHORT&&At&&(nt=At.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&At&&(nt=At.RGB16_EXT),q===n.SHORT&&At&&(nt=At.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),M===n.RGBA){let it=bt?yr:de.getTransfer(at);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=it===Se?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&At&&(nt=At.RGBA16_EXT),q===n.SHORT&&At&&(nt=At.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(R,M){let q;return R?M===null||M===On||M===gs?q=n.DEPTH24_STENCIL8:M===ii?q=n.DEPTH32F_STENCIL8:M===nr&&(q=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===On||M===gs?q=n.DEPTH_COMPONENT24:M===ii?q=n.DEPTH_COMPONENT32F:M===nr&&(q=n.DEPTH_COMPONENT16),q}function y(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);i.get(R).__ref=M,g.add(M),_.register(R,M,M)}function E(R){let M=i.get(R).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function C(R){X(R.target)}function B(R){P(R.target)}function X(R){R.removeEventListener("dispose",C),E(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function P(R){R.removeEventListener("dispose",B),E(R),ht(R)}function k(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):X(M))}g.clear(),f.clear()}function J(R){let M=i.get(R);if(M.__webglInit===void 0)return;let q=R.source,ft=u.get(q);if(ft){let at=ft[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&Z(R),Object.keys(ft).length===0&&u.delete(q)}i.remove(R)}function Z(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let q=R.source,ft=u.get(q);delete ft[M.__cacheKey],o.memory.textures--}function ht(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&X(q),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let bt=0;bt<M.__webglFramebuffer[at].length;bt++)n.deleteFramebuffer(M.__webglFramebuffer[at][bt]);else n.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)n.deleteFramebuffer(M.__webglFramebuffer[at]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ft=R.textures;for(let at=0,bt=ft.length;at<bt;at++){let At=i.get(ft[at]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(ft[at])}i.remove(R)}let D=0;function G(){D=0}function H(){return D}function st(R){D=R}function tt(){let R=D;return R>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function V(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function j(R,M){let q=i.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ft=R.image;if(ft===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(q,R,M);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function ut(R,M){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){pe(q,R,M);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function gt(R,M){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){pe(q,R,M);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function ot(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){Gt(q,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let F={[ls]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},ct={[sn]:n.NEAREST,[ou]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[ua]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Q={[hu]:n.NEVER,[_c]:n.ALWAYS,[uu]:n.LESS,[gc]:n.LEQUAL,[du]:n.EQUAL,[xc]:n.GEQUAL,[fu]:n.GREATER,[pu]:n.NOTEQUAL};function Tt(R,M){if(M.type===ii&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===ua||M.magFilter===zr||M.magFilter===Ei||M.minFilter===cn||M.minFilter===ua||M.minFilter===zr||M.minFilter===Ei)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,F[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,F[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,F[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ct[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Q[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===sn||M.minFilter!==zr&&M.minFilter!==Ei||M.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function xt(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C),I(M));let ft=M.source,at=u.get(ft);at===void 0&&(at={},u.set(ft,at));let bt=V(M);if(bt!==R.__cacheKey){at[bt]===void 0&&(at[bt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[bt].usedTimes++;let At=at[R.__cacheKey];At!==void 0&&(at[R.__cacheKey].usedTimes--,At.usedTimes===0&&Z(M)),R.__cacheKey=bt,R.__webglTexture=at[bt].texture}return q}function dt(R,M,q){return Math.floor(Math.floor(R/q)/M)}function $t(R,M,q,ft){let bt=R.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,ft,M.data);else{bt.sort((L,rt)=>L.start-rt.start);let At=0;for(let L=1;L<bt.length;L++){let rt=bt[At],et=bt[L],St=rt.start+rt.count,_t=dt(et.start,M.width,4),Mt=dt(rt.start,M.width,4);et.start<=St+1&&_t===Mt&&dt(et.start+et.count-1,M.width,4)===_t?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++At,bt[At]=et)}bt.length=At+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let L=0,rt=bt.length;L<rt;L++){let et=bt[L],St=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Mt=St%M.width,Ft=Math.floor(St/M.width),ne=_t,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Ft,ne,mt,q,ft,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function pe(R,M,q){let ft=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ft=n.TEXTURE_3D);let at=xt(R,M),bt=M.source;e.bindTexture(ft,R.__webglTexture,n.TEXTURE0+q);let At=i.get(bt);if(bt.version!==At.__version||at===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let mt=de.getPrimaries(de.workingColorSpace),kt=M.colorSpace===Ci?null:de.getPrimaries(M.colorSpace),ie=M.colorSpace===Ci||mt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let it=v(M.image,!1,s.maxTextureSize);it=Vt(M,it);let yt=r.convert(M.format,M.colorSpace),L=r.convert(M.type),rt=S(M.internalFormat,yt,L,M.normalized,M.colorSpace,M.isVideoTexture);Tt(ft,M);let et,St=M.mipmaps,_t=M.isVideoTexture!==!0,Mt=At.__version===void 0||at===!0,Ft=bt.dataReady,ne=y(M,it);if(M.isDepthTexture)rt=x(M.format===Ri,M.type),Mt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,rt,it.width,it.height,0,yt,L,null));else if(M.isDataTexture)if(St.length>0){_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ne,rt,St[0].width,St[0].height);for(let mt=0,kt=St.length;mt<kt;mt++)et=St[mt],_t?Ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,et.width,et.height,yt,L,et.data):e.texImage2D(n.TEXTURE_2D,mt,rt,et.width,et.height,0,yt,L,et.data);M.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(n.TEXTURE_2D,ne,rt,it.width,it.height),Ft&&$t(M,it,yt,L)):e.texImage2D(n.TEXTURE_2D,0,rt,it.width,it.height,0,yt,L,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,rt,St[0].width,St[0].height,it.depth);for(let mt=0,kt=St.length;mt<kt;mt++)if(et=St[mt],M.format!==ri)if(yt!==null)if(_t){if(Ft)if(M.layerUpdates.size>0){let ie=Ac(et.width,et.height,M.format,M.type);for(let N of M.layerUpdates){let $=et.data.subarray(N*ie/et.data.BYTES_PER_ELEMENT,(N+1)*ie/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,N,et.width,et.height,1,yt,$)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,it.depth,yt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,rt,et.width,et.height,it.depth,0,et.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,it.depth,yt,L,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,rt,et.width,et.height,it.depth,0,yt,L,et.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ne,rt,St[0].width,St[0].height);for(let mt=0,kt=St.length;mt<kt;mt++)et=St[mt],M.format!==ri?yt!==null?_t?Ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,et.width,et.height,yt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,rt,et.width,et.height,0,et.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,et.width,et.height,yt,L,et.data):e.texImage2D(n.TEXTURE_2D,mt,rt,et.width,et.height,0,yt,L,et.data)}else if(M.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ne,rt,it.width,it.height,it.depth),Ft)if(M.layerUpdates.size>0){let mt=Ac(it.width,it.height,M.format,M.type);for(let kt of M.layerUpdates){let ie=it.data.subarray(kt*mt/it.data.BYTES_PER_ELEMENT,(kt+1)*mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,kt,it.width,it.height,1,yt,L,ie)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,L,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,rt,it.width,it.height,it.depth,0,yt,L,it.data);else if(M.isData3DTexture)_t?(Mt&&e.texStorage3D(n.TEXTURE_3D,ne,rt,it.width,it.height,it.depth),Ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,L,it.data)):e.texImage3D(n.TEXTURE_3D,0,rt,it.width,it.height,it.depth,0,yt,L,it.data);else if(M.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(n.TEXTURE_2D,ne,rt,it.width,it.height);else{let mt=it.width,kt=it.height;for(let ie=0;ie<ne;ie++)e.texImage2D(n.TEXTURE_2D,ie,rt,mt,kt,0,yt,L,null),mt>>=1,kt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let mt=n.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),it.parentNode!==mt){mt.appendChild(it),f.add(M),mt.onpaint=kt=>{let ie=kt.changedElements;for(let N of f)ie.includes(N.image)&&(N.needsUpdate=!0)},mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let ie=n.RGBA,N=n.RGBA,$=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,N,$,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(St.length>0){if(_t&&Mt){let mt=Zt(St[0]);e.texStorage2D(n.TEXTURE_2D,ne,rt,mt.width,mt.height)}for(let mt=0,kt=St.length;mt<kt;mt++)et=St[mt],_t?Ft&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,yt,L,et):e.texImage2D(n.TEXTURE_2D,mt,rt,yt,L,et);M.generateMipmaps=!1}else if(_t){if(Mt){let mt=Zt(it);e.texStorage2D(n.TEXTURE_2D,ne,rt,mt.width,mt.height)}Ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,L,it)}else e.texImage2D(n.TEXTURE_2D,0,rt,yt,L,it);T(M)&&M.mipmapsAutoUpdate===!0&&b(ft),At.__version=bt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Gt(R,M,q){if(M.image.length!==6)return;let ft=xt(R,M),at=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let bt=i.get(at);if(at.version!==bt.__version||ft===!0){e.activeTexture(n.TEXTURE0+q);let At=de.getPrimaries(de.workingColorSpace),nt=M.colorSpace===Ci?null:de.getPrimaries(M.colorSpace),it=M.colorSpace===Ci||At===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,rt=[];for(let N=0;N<6;N++)!yt&&!L?rt[N]=v(M.image[N],!0,s.maxCubemapSize):rt[N]=L?M.image[N].image:M.image[N],rt[N]=Vt(M,rt[N]);let et=rt[0],St=r.convert(M.format,M.colorSpace),_t=r.convert(M.type),Mt=S(M.internalFormat,St,_t,M.normalized,M.colorSpace),Ft=M.isVideoTexture!==!0,ne=bt.__version===void 0||ft===!0,mt=at.dataReady,kt=y(M,et);Tt(n.TEXTURE_CUBE_MAP,M);let ie;if(M.isDepthTexture){if(Mt=x(M.format===Ri,M.type),ne)if(Ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,et.width,et.height);else for(let N=0;N<6;N++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,Mt,et.width,et.height,0,St,_t,null)}else if(yt){Ft&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Mt,et.width,et.height);for(let N=0;N<6;N++){ie=rt[N].mipmaps;for(let $=0;$<ie.length;$++){let pt=ie[$];M.format!==ri?St!==null?Ft?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$,0,0,pt.width,pt.height,St,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$,Mt,pt.width,pt.height,0,pt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$,0,0,pt.width,pt.height,St,_t,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$,Mt,pt.width,pt.height,0,St,_t,pt.data)}}}else{if(ie=M.mipmaps,Ft&&ne){ie.length>0&&kt++;let N=Zt(rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Mt,N.width,N.height)}for(let N=0;N<6;N++)if(L){Ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,rt[N].width,rt[N].height,St,_t,rt[N].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,Mt,rt[N].width,rt[N].height,0,St,_t,rt[N].data);for(let $=0;$<ie.length;$++){let Rt=ie[$].image[N].image;Ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$+1,0,0,Rt.width,Rt.height,St,_t,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$+1,Mt,Rt.width,Rt.height,0,St,_t,Rt.data)}}else{Ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,0,0,St,_t,rt[N]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0,Mt,St,_t,rt[N]);for(let $=0;$<ie.length;$++){let pt=ie[$];Ft?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$+1,0,0,St,_t,pt.image[N]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+N,$+1,Mt,St,_t,pt.image[N])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),bt.__version=at.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Yt(R,M,q,ft,at,bt){let At=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=S(q.internalFormat,At,nt,q.normalized,q.colorSpace),yt=i.get(M),L=i.get(q);if(L.__renderTarget=M,!yt.__hasExternalTextures){let rt=Math.max(1,M.width>>bt),et=Math.max(1,M.height>>bt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,bt,it,rt,et,M.depth,0,At,nt,null):e.texImage2D(at,bt,it,rt,et,0,At,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,at,L.__webglTexture,0,me(M)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,at,L.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let ft=M.depthTexture,at=ft&&ft.isDepthTexture?ft.type:null,bt=x(M.stencilBuffer,at),At=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(M),bt,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(M),bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,bt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,R)}else{let ft=M.textures;for(let at=0;at<ft.length;at++){let bt=ft[at],At=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),it=S(bt.internalFormat,At,nt,bt.normalized,bt.colorSpace);vt(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(M),it,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(M),it,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,it,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(R,M,q){let ft=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(M.depthTexture);at.__renderTarget=M;let bt=ft?M.depthTexture.image[0]:M.depthTexture.image;(!at.__webglTexture||bt.width!==M.width||bt.height!==M.height)&&(bt.width=M.width,bt.height=M.height,M.depthTexture.needsUpdate=!0),ft?ot(M.depthTexture,0):j(M.depthTexture,0);let At=at.__webglTexture,nt=me(M),it=ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,yt=M.depthTexture.format===Ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ai)vt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else if(M.depthTexture.format===Ri)vt(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,At,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(R){let M=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ft=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ft){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ft.removeEventListener("dispose",at)};ft.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=ft}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)le(M.__webglFramebuffer[ft],R,ft);else R.texture.mipmaps.length>0?le(M.__webglFramebuffer[0],R,0):le(M.__webglFramebuffer,R,0);else if(q){M.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ft]),M.__webglDepthbuffer[ft]===void 0)M.__webglDepthbuffer[ft]=n.createRenderbuffer(),fe(M.__webglDepthbuffer[ft],R,!1);else{let at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=M.__webglDepthbuffer[ft];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,bt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),fe(M.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(R,M,q){let ft=i.get(R);M!==void 0&&Yt(ft.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Be(R)}function Ge(R){let M=R.texture,q=i.get(R),ft=i.get(M);R.addEventListener("dispose",B),I(R);let at=R.textures,bt=R.isWebGLCubeRenderTarget===!0,At=at.length>1;if(At||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=M.version,o.memory.textures++),bt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<M.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=n.createFramebuffer()}else q.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<M.mipmaps.length;nt++)q.__webglFramebuffer[nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(At)for(let nt=0,it=at.length;nt<it;nt++){let yt=i.get(at[nt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let it=at[nt];q.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let yt=r.convert(it.format,it.colorSpace),L=r.convert(it.type),rt=S(it.internalFormat,yt,L,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),et=me(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,rt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,M);for(let nt=0;nt<6;nt++)if(M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)Yt(q.__webglFramebuffer[nt][it],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Yt(q.__webglFramebuffer[nt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(At){for(let nt=0,it=at.length;nt<it;nt++){let yt=at[nt],L=i.get(yt),rt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,L.__webglTexture),Tt(rt,yt),Yt(q.__webglFramebuffer,R,yt,n.COLOR_ATTACHMENT0+nt,rt,0),T(yt)&&b(rt)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,ft.__webglTexture),Tt(nt,M),M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)Yt(q.__webglFramebuffer[it],R,M,n.COLOR_ATTACHMENT0,nt,it);else Yt(q.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,nt,0);T(M)?b(nt):M.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Be(R)}function O(R){let M=R.textures;for(let q=0,ft=M.length;q<ft;q++){let at=M[q];if(T(at)&&at.mipmapsAutoUpdate===!0){let bt=A(R),At=i.get(at).__webglTexture;e.bindTexture(bt,At),b(bt),e.unbindTexture()}}}let ze=[];function ce(R){if(R.samples>0){if(vt(R)===!1){let M=R.textures,q=R.width,ft=R.height,at=n.COLOR_BUFFER_BIT,bt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(R),nt=M.length>1;if(nt)for(let yt=0;yt<M.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<M.length;yt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let L=i.get(M[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,q,ft,0,0,q,ft,at,n.NEAREST),a===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+yt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ze.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let yt=0;yt<M.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);let L=i.get(M[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&a){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ce(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Vt(R,M){let q=R.colorSpace,ft=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==vr&&q!==Ci&&(de.getTransfer(q)===Se?(ft!==ri||at!==Fn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",q)),M}function Zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=G,this.getTextureUnits=H,this.setTextureUnits=st,this.setTexture2D=j,this.setTexture2DArray=ut,this.setTexture3D=gt,this.setTextureCube=ot,this.rebindTextures=Re,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=vt,this.dispose=k}function ux(n,t){function e(i,s=Ci){let r,o=de.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return n.BYTE;if(i===cc)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===da)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===dc)return n.ALPHA;if(i===fc)return n.RGB;if(i===ri)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Ri)return n.DEPTH_STENCIL;if(i===pc)return n.RED;if(i===ma)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===ga)return n.RG_INTEGER;if(i===xa)return n.RGBA_INTEGER;if(i===kr||i===Gr||i===Vr||i===Hr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_a||i===va||i===ya||i===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===Sa||i===wa||i===Ta||i===Aa||i===Wr||i===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ba||i===Sa)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ta)return r.COMPRESSED_R11_EAC;if(i===Aa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===Ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ra||i===Ca||i===Pa||i===Ia||i===La||i===Da||i===Na||i===Ua||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===La)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ua)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ga)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ha||i===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xa||i===qa||i===Xr||i===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new _n({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,f=null,d=null,u=null,g=null,_=typeof XRWebGLBinding<"u",m=new Uc,p={},v=e.getContextAttributes(),T=null,b=null,A=[],S=[],x=new Dt,y=null,I=null,E=new gn;E.viewport=new Ne;let C=new gn;C.viewport=new Ne;let B=[E,C],X=new la,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=A[V];return j===void 0&&(j=new Zs,A[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=A[V];return j===void 0&&(j=new Zs,A[V]=j),j.getGripSpace()},this.getHand=function(V){let j=A[V];return j===void 0&&(j=new Zs,A[V]=j),j.getHandSpace()};function J(V){let j=S.indexOf(V.inputSource);if(j===-1)return;let ut=A[j];ut!==void 0&&(ut.update(V.inputSource,V.frame,c||o),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ht);for(let V=0;V<A.length;V++){let j=S[V];j!==null&&(S[V]=null,A[V].disconnect(j))}P=null,k=null,m.reset();for(let V in p)delete p[V];if(t.setRenderTarget(T),u=null,d=null,f=null,s=null,b=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){let V=I.camera;V.fov=I.fov,V.zoom=I.zoom,V.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,gt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?Ri:Ai,gt=v.stencil?gs:On);let F={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(F),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new rn(d.textureWidth,d.textureHeight,{format:ri,type:Fn,depthTexture:new Wn(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new rn(u.framebufferWidth,u.framebufferHeight,{format:ri,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(V){for(let j=0;j<V.removed.length;j++){let ut=V.removed[j],gt=S.indexOf(ut);gt>=0&&(S[gt]=null,A[gt].disconnect(ut))}for(let j=0;j<V.added.length;j++){let ut=V.added[j],gt=S.indexOf(ut);if(gt===-1){for(let F=0;F<A.length;F++)if(F>=S.length){S.push(ut),gt=F;break}else if(S[F]===null){S[F]=ut,gt=F;break}if(gt===-1)break}let ot=A[gt];ot&&ot.connect(ut)}}function D(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,ut=V.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),X.near=C.near=E.near=j,X.far=C.far=E.far=ut,(P!==X.near||k!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),P=X.near,k=X.far),X.layers.mask=V.layers.mask|6,E.layers.mask=X.layers.mask&-5,C.layers.mask=X.layers.mask&-3;let gt=V.parent,ot=X.cameras;D(X,gt);for(let F=0;F<ot.length;F++)D(ot[F],gt);X.projectionMatrix.copy(E.projectionMatrix),X.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&V.isPerspectiveCamera&&(I={camera:V,fov:V.fov,zoom:V.zoom}),G(V,X,gt)};function G(V,j,ut){ut===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&u===null))return a},this.setFoveation=function(V){a=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(V){return p[V]};let H=null;function st(V,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let gt=!1;ut.length!==X.cameras.length&&(X.cameras.length=0,gt=!0);for(let Q=0;Q<ut.length;Q++){let Tt=ut[Q],xt=null;if(u!==null)xt=u.getViewport(Tt);else{let $t=f.getViewSubImage(d,Tt);xt=$t.viewport,Q===0&&(t.setRenderTargetTextures(b,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(b))}let dt=B[Q];dt===void 0&&(dt=new gn,dt.layers.enable(Q),dt.viewport=new Ne,B[Q]=dt),dt.matrix.fromArray(Tt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Tt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(xt.x,xt.y,xt.width,xt.height),Q===0&&(X.matrix.copy(dt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),gt===!0&&X.cameras.push(dt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Q=f.getDepthInformation(ut[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Q=0;Q<ut.length;Q++){let Tt=ut[Q].camera;if(Tt){let xt=p[Tt];xt||(xt=new Cr,p[Tt]=xt);let dt=f.getCameraImage(Tt);xt.sourceTexture=dt}}}}for(let ut=0;ut<A.length;ut++){let gt=S[ut],ot=A[ut];gt!==null&&ot!==void 0&&ot.update(gt,j,c||o)}H&&H(V,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let tt=new qu;tt.setAnimationLoop(st),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}},px=new re,nd=new Kt;nd.set(-1,0,0,0,1,0,0,0,1);function mx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Sc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?a(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gx(n,t,e,i){let s={},r={};function o(v,T){let b=T.program;i.uniformBlockBinding(v,b,s[v.id])}function l(v,T){let b=s[v.id];b===void 0&&(g(v),b=a(v),s[v.id]=b,v.addEventListener("dispose",m));let A=T.program;i.updateUBOMapping(v,A);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function a(v){let T=n.createBuffer(),b=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],b=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,x=b.length;S<x;S++){let y=b[S];if(Array.isArray(y))for(let I=0,E=y.length;I<E;I++)h(y[I],S,I,A);else h(y,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,b,A){if(d(v,T,b,A)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let E=x[I],C=_(E,!0);f(E,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function f(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function d(v,T,b,A){let S=v.value,x=T+"_"+b;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let y=A[x],I=!1;for(let E=0;E<S.length;E++)u(S[E],y,E)===!0&&(I=!0);return I}return u(S,A,x)}function u(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let A=T[b];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let T=v.uniforms,b=0,A=16;for(let x=0,y=T.length;x<y;x++){let I=Array.isArray(T[x])?T[x]:[T[x]];for(let E=0,C=I.length;E<C;E++){let B=I[E],X=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(T[x])||Array.isArray(B.value),k=b;for(let Z=0,ht=X.length;Z<ht;Z++){let D=X[Z],G=_(D,P),H=b%A,st=H%G.boundary,tt=H+st;b+=st,tt!==0&&A-tt<G.storage&&(b+=A-tt),Z===0&&(k=b),b+=G.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((b-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let S=b%A;return S>0&&(b+=A-S),v.__size=b,v.__cache={},this}function _(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:p}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function _x(){return fi===null&&(fi=new ko(xx,16,16,$i,si),fi.name="DFG_LUT",fi.minFilter=cn,fi.magFilter=cn,fi.wrapS=ai,fi.wrapT=ai,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Ka=class{constructor(t={}){let{canvas:e=gu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Fn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=u,m=new Set([xa,ga,ma]),p=new Set([Fn,On,nr,gs,fa,pa]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,S=null,x=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,B=null,X=null,P=null,k=null;this._outputColorSpace=Nn;let J=0,Z=0,ht=null,D=-1,G=null,H=new Ne,st=new Ne,tt=null,V=new _e(0),j=0,ut=e.width,gt=e.height,ot=1,F=null,ct=null,Q=new Ne(0,0,ut,gt),Tt=new Ne(0,0,ut,gt),xt=!1,dt=new us,$t=new Go,pe=!1,Gt=!1,Yt=new re,fe=new z,le=new Ne,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ge(){return ht===null?ot:1}let O=i;function ze(w,U){return e.getContext(w,U)}let ce,me,vt,Ce,Vt,Zt,R,M,q,ft,at,bt,At,nt,it,yt,L,rt,et,St,_t,Mt,Ft;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",N,!1),O===null){let U="webgl2";if(O=ze(U,w),O===null)throw ze(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(w){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",N,!1),Jt("WebGLRenderer: "+w.message),w}function ne(){ce=new C0(O),ce.init(),_t=new ux(O,ce),me=new _0(O,ce,t,_t),vt=new cx(O,ce),me.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),X=O.createFramebuffer(),P=O.createFramebuffer(),k=O.createFramebuffer(),Ce=new L0(O),Vt=new $g,Zt=new hx(O,ce,vt,Vt,me,_t,Ce),R=new R0(E),M=new Nf(O),Mt=new g0(O,M),q=new P0(O,M,Ce,Mt),ft=new N0(O,q,M,Mt,Ce),rt=new D0(O,me,Zt),it=new v0(Vt),at=new Zg(E,R,ce,me,Mt,it),bt=new mx(E,Vt),At=new Kg,nt=new ix(ce),L=new m0(E,R,vt,ft,g,a),yt=new lx(E,ft,me),Ft=new gx(O,Ce,me,vt),et=new x0(O,ce,Ce),St=new I0(O,ce,Ce),Ce.programs=at.programs,E.capabilities=me,E.extensions=ce,E.properties=Vt,E.renderLists=At,E.shadowMap=yt,E.state=vt,E.info=Ce}_!==Fn&&(I=new F0(_,e.width,e.height,l,s,r));let mt=new Fc(E,O);this.xr=mt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=ce.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ce.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w!==void 0&&(ot=w,this.setSize(ut,gt,!1))},this.getSize=function(w){return w.set(ut,gt)},this.setSize=function(w,U,K=!0){if(mt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=w,gt=U,e.width=Math.floor(w*ot),e.height=Math.floor(U*ot),K===!0&&(e.style.width=w+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(ut*ot,gt*ot).floor()},this.setDrawingBufferSize=function(w,U,K){ut=w,gt=U,ot=K,e.width=Math.floor(w*K),e.height=Math.floor(U*K),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(_===Fn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(Q)},this.setViewport=function(w,U,K,W){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,U,K,W),vt.viewport(H.copy(Q).multiplyScalar(Ge()).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,U,K,W){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,U,K,W),vt.scissor(st.copy(Tt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){vt.setScissorTest(xt=w)},this.setOpaqueSort=function(w){F=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,K=!0){let W=0;if(w){let Y=!1;if(ht!==null){let wt=ht.texture.format;Y=m.has(wt)}if(Y){let wt=ht.texture.type,It=p.has(wt),Et=L.getClearColor(),Pt=L.getClearAlpha(),Ot=Et.r,ee=Et.g,he=Et.b;It?(v[0]=Ot,v[1]=ee,v[2]=he,v[3]=Pt,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=Ot,T[1]=ee,T[2]=he,T[3]=Pt,O.clearBufferiv(O.COLOR,0,T))}else W|=O.COLOR_BUFFER_BIT}U&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",N,!1),L.dispose(),At.dispose(),nt.dispose(),Zt.dispose(),Vt.dispose(),R.dispose(),ft.dispose(),q.dispose(),Mt.dispose(),Ft.dispose(),at.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",We),mt.removeEventListener("sessionend",be),Bt.stop()};function kt(w){w.preventDefault(),yc("WebGLRenderer: Context Lost."),C=!0}function ie(){yc("WebGLRenderer: Context Restored."),C=!1;let w=Ce.autoReset,U=yt.enabled,K=yt.autoUpdate,W=yt.needsUpdate,Y=yt.type;ne(),Ce.autoReset=w,yt.enabled=U,yt.autoUpdate=K,yt.needsUpdate=W,yt.type=Y}function N(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $(w){let U=w.target;U.removeEventListener("dispose",$),pt(U)}function pt(w){Rt(w),Vt.remove(w)}function Rt(w){let U=Vt.get(w).programs;U!==void 0&&(U.forEach(function(K){at.releaseProgram(K)}),w.isShaderMaterial&&at.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,K,W,Y,wt){U===null&&(U=Be);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Et=Es(w,U,K,W,Y);vt.setMaterial(W,It);let Pt=K.index,Ot=1;if(W.wireframe===!0){if(Pt=q.getWireframeAttribute(K),Pt===void 0)return;Ot=2}let ee=K.drawRange,he=K.attributes.position,Nt=ee.start*Ot,ue=(ee.start+ee.count)*Ot;wt!==null&&(Nt=Math.max(Nt,wt.start*Ot),ue=Math.min(ue,(wt.start+wt.count)*Ot)),Pt!==null?(Nt=Math.max(Nt,0),ue=Math.min(ue,Pt.count)):he!=null&&(Nt=Math.max(Nt,0),ue=Math.min(ue,he.count));let Ze=ue-Nt;if(Ze<0||Ze===1/0)return;Mt.setup(Y,W,Et,K,Pt);let ke,Fe=et;if(Pt!==null&&(ke=M.get(Pt),Fe=St,Fe.setIndex(ke)),Y.isMesh)W.wireframe===!0?(vt.setLineWidth(W.wireframeLinewidth*Ge()),Fe.setMode(O.LINES)):Fe.setMode(O.TRIANGLES);else if(Y.isLine){let dn=W.linewidth;dn===void 0&&(dn=1),vt.setLineWidth(dn*Ge()),Y.isLineSegments?Fe.setMode(O.LINES):Y.isLineLoop?Fe.setMode(O.LINE_LOOP):Fe.setMode(O.LINE_STRIP)}else Y.isPoints?Fe.setMode(O.POINTS):Y.isSprite&&Fe.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let dn=Y._multiDrawStarts,Ut=Y._multiDrawCounts,Tn=Y._multiDrawCount,ye=Pt?M.get(Pt).bytesPerElement:1,ns=Vt.get(W).currentProgram.getUniforms();for(let fn=0;fn<Tn;fn++)ns.setValue(O,"_gl_DrawID",fn),Fe.render(dn[fn]/ye,Ut[fn])}else if(Y.isInstancedMesh)Fe.renderInstances(Nt,Ze,Y.count);else if(K.isInstancedBufferGeometry){let dn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ut=Math.min(K.instanceCount,dn);Fe.renderInstances(Nt,Ze,Ut)}else Fe.render(Nt,Ze)};function Lt(w,U,K,W){B!==null&&w.isNodeMaterial&&B.setObject(W,w),pe===!0&&it.setState(w,K,!1),w.transparent===!0&&w.side===Pn&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,wn(w,U,W),w.side=Zi,w.needsUpdate=!0,wn(w,U,W),w.side=Pn):wn(w,U,W)}this.compile=function(w,U,K=null){K===null&&(K=w),B!==null&&B.renderStart(w,U,K),S=nt.get(K),S.init(U),y.push(S),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,pe=it.init(this.clippingPlanes,Gt),pe===!0&&it.setGlobalState(this.clippingPlanes,U),B!==null&&yt.render(S.state.shadowsArray,K,U);let W=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let It=0;It<wt.length;It++){let Et=wt[It];Lt(Et,K,U,Y),W.add(Et)}else Lt(wt,K,U,Y),W.add(wt)}),S=y.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(w,U,K=null){let W=this.compile(w,U,K);return new Promise(Y=>{function wt(){if(W.forEach(function(It){let Pt=Vt.get(It).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(It)}),W.size===0){Y(w);return}setTimeout(wt,10)}ce.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Wt=null;function ge(w){Wt&&Wt(w)}function We(){Bt.stop()}function be(){Bt.start()}let Bt=new qu;Bt.setAnimationLoop(ge),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(w){Wt=w,mt.setAnimationLoop(w),w===null?Bt.stop():Bt.start()},mt.addEventListener("sessionstart",We),mt.addEventListener("sessionend",be),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;B!==null&&B.renderStart(w,U);let K=mt.enabled===!0&&mt.isPresenting===!0,W=I!==null&&(ht===null||K)&&I.begin(E,ht);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(U),U=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,U,ht),S=nt.get(w,y.length),S.init(U),S.state.textureUnits=Zt.getTextureUnits(),y.push(S),Yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?$t.setFromArrayCamera(U):dt.setFromProjectionMatrix(Yt,Gn,U.reversedDepth),Gt=this.localClippingEnabled,pe=it.init(this.clippingPlanes,Gt),A=At.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let It=E.xr.getDepthSensingMesh();It!==null&&te(It,U,-1/0,E.sortObjects)}te(w,U,0,E.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(F,ct),Re=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Re&&L.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),pe===!0&&it.beginShadows();let Y=S.state.shadowsArray;if(yt.render(Y,w,U),pe===!0&&it.endShadows(),(W&&I.hasRenderPass())===!1){let It=A.opaque,Et=A.transmissive;if(S.setupLights(),U.isArrayCamera){let Pt=U.cameras;if(Et.length>0)for(let Ot=0,ee=Pt.length;Ot<ee;Ot++){let he=Pt[Ot];un(It,Et,w,he)}Re&&L.render(w);for(let Ot=0,ee=Pt.length;Ot<ee;Ot++){let he=Pt[Ot];Ve(A,w,he,he.viewport)}}else Et.length>0&&un(It,Et,w,U),Re&&L.render(w),Ve(A,w,U)}ht!==null&&Z===0&&(Zt.updateMultisampleRenderTarget(ht),Zt.updateRenderTargetMipmap(ht)),W&&I.end(E),w.isScene===!0&&w.onAfterRender(E,w,U),Mt.resetDefaultState(),D=-1,G=null,y.pop(),y.length>0?(S=y[y.length-1],Zt.setTextureUnits(S.state.textureUnits),pe===!0&&it.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,B!==null&&B.renderEnd()};function te(w,U,K,W){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let It=U.isArrayCamera?$t:dt;if(!w.frustumCulled||w.intersectsFrustum(It)){W&&le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Yt);let Et=ft.update(w),Pt=w.material;Pt.visible&&A.push(w,Et,Pt,K,le.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let It=U.isArrayCamera?$t:dt;if(!w.frustumCulled||w.intersectsFrustum(It)){let Et=ft.update(w),Pt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),le.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),le.copy(Et.boundingSphere.center)),le.applyMatrix4(w.matrixWorld).applyMatrix4(Yt)),Array.isArray(Pt)){let Ot=Et.groups;for(let ee=0,he=Ot.length;ee<he;ee++){let Nt=Ot[ee],ue=Pt[Nt.materialIndex];ue&&ue.visible&&A.push(w,Et,ue,K,le.z,Nt,U)}}else Pt.visible&&A.push(w,Et,Pt,K,le.z,null,U)}}}let wt=w.children;for(let It=0,Et=wt.length;It<Et;It++)te(wt[It],U,K,W)}function Ve(w,U,K,W){let{opaque:Y,transmissive:wt,transparent:It}=w;S.setupLightsView(K),pe===!0&&it.setGlobalState(E.clippingPlanes,K),W&&vt.viewport(H.copy(W)),Y.length>0&&bn(Y,U,K),wt.length>0&&bn(wt,U,K),It.length>0&&bn(It,U,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function un(w,U,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Nt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:Nt?si:Fn,minFilter:Ei,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let wt=S.state.transmissionRenderTarget[W.id],It=W.viewport||H;wt.setSize(It.z*E.transmissionResolutionScale,It.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Ot=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(V),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),Re&&L.render(K);let ee=E.toneMapping;E.toneMapping=di;let he=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),pe===!0&&it.setGlobalState(E.clippingPlanes,W),bn(w,K,W),Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ue=0,Ze=U.length;ue<Ze;ue++){let ke=U[ue],{object:Fe,geometry:dn,material:Ut,group:Tn}=ke;if(Ut.side===Pn&&Fe.layers.test(W.layers)){let ye=Ut.side;Ut.side=hn,Ut.needsUpdate=!0,Ke(Fe,K,W,dn,Ut,Tn),Ut.side=ye,Ut.needsUpdate=!0,Nt=!0}}Nt===!0&&(Zt.updateMultisampleRenderTarget(wt),Zt.updateRenderTargetMipmap(wt))}E.setRenderTarget(Et,Pt,Ot),E.setClearColor(V,j),he!==void 0&&(W.viewport=he),E.toneMapping=ee}function bn(w,U,K){let W=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,wt=w.length;Y<wt;Y++){let It=w[Y],{object:Et,geometry:Pt,group:Ot}=It,ee=It.material;ee.allowOverride===!0&&W!==null&&(ee=W),Et.layers.test(K.layers)&&Ke(Et,U,K,Pt,ee,Ot)}}function Ke(w,U,K,W,Y,wt){B!==null&&Y.isNodeMaterial&&B.setObject(w,Y),w.onBeforeRender(E,U,K,W,Y,wt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(E,U,K,W,w,wt),Y.transparent===!0&&Y.side===Pn&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,E.renderBufferDirect(K,U,W,Y,w,wt),Y.side=Zi,Y.needsUpdate=!0,E.renderBufferDirect(K,U,W,Y,w,wt),Y.side=Pn):E.renderBufferDirect(K,U,W,Y,w,wt),w.onAfterRender(E,U,K,W,Y,wt)}function Sn(w){let U=0;for(let K of w)K.texture!==null&&U++;return U}function wn(w,U,K){U.isScene!==!0&&(U=Be);let W=Vt.get(w),Y=S.state.lights,wt=S.state.shadowsArray,It=Y.state.version,Et=at.getParameters(w,Y.state,wt,U,K,S.state.lightProbeGridArray),Pt=at.getProgramCacheKey(Et),Ot=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",$),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let he=Ot.get(Pt);if(he!==void 0){if(W.currentProgram===he&&W.lightsStateVersion===It)return In(w,Et),he}else Et.uniforms=at.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,K,Et),w.onBeforeCompile(Et,E),he=at.acquireProgram(Et,Pt),Ot.set(Pt,he),W.uniforms=Et.uniforms;let Nt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=it.uniform),In(w,Et),W.needsLights=ml(w),W.lightsStateVersion=It,W.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.lightProbe.value=Y.state.probe,Nt.sunLights.value=Y.state.sun,Nt.sunLightShadows.value=Y.state.sunShadow,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Nt.sunShadowCascade.value=Y.state.sunShadowCascade,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Sn(S.state.lightProbeGridArray),W.currentProgram=he,W.uniformsList=null,he}function Ye(w,U,K,W,Y){let wt=Vt.get(w),It=wt.currentProgram.id+","+W+","+Y,Et=wt.programVariants.get(It);return Et===void 0?(Et=wn(w,U,K),wt.programVariants.set(It,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=W,wt.toneMapping=Y),Et}function As(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=ir.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function In(w,U){let K=Vt.get(w);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Es(w,U,K,W,Y){U.isScene!==!0&&(U=Be),Zt.resetTextureUnits();let wt=U.fog,It=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Et=ht===null?E.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:de.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=R.get(W.envMap||It,Pt),ee=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,he=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!K.morphAttributes.position,ue=!!K.morphAttributes.normal,Ze=!!K.morphAttributes.color,ke=di;W.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ke=E.toneMapping);let Fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dn=Fe!==void 0?Fe.length:0,Ut=Vt.get(W),Tn=S.state.lights;if(pe===!0&&(Gt===!0||w!==G)){let Xe=w===G&&W.id===D;it.setState(W,w,Xe)}let ye=!1,ns=!1;W.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Tn.state.version||Y.isBatchedMesh&&Ut.batching===!1||!Y.isBatchedMesh&&Ut.batching===!0||Y.isBatchedMesh&&Ut.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ut.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ut.instancing===!1||!Y.isInstancedMesh&&Ut.instancing===!0||Y.isSkinnedMesh&&Ut.skinning===!1||!Y.isSkinnedMesh&&Ut.skinning===!0||Y.isInstancedMesh&&Ut.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ut.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ut.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ut.instancingMorph===!1&&Y.morphTexture!==null||Ut.envMap!==Ot||W.fog===!0&&Ut.fog!==wt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==ee||Ut.vertexTangents!==he||Ut.morphTargets!==Nt||Ut.morphNormals!==ue||Ut.morphColors!==Ze||Ut.morphTargetsCount!==dn||Ut.numLightProbeGrids!==Sn(S.state.lightProbeGridArray)?ye=!0:(Ut.outputColorSpace!==Et||Ut.toneMapping!==ke)&&(ns=!0):(ye=!0,Ut.__version=W.version);let fn=Ut.currentProgram;(ye===!0||ns===!0)&&(fn=ns===!0?Ye(W,U,Y,Et,ke):wn(W,U,Y),B&&W.isNodeMaterial&&B.onUpdateProgram(W,fn,Ut));let no=!1,Ui=!1,is=!1,xe=fn.getUniforms(),an=Ut.uniforms;if(vt.useProgram(fn.program)&&(no=!0,Ui=!0,is=!0),W.id!==D&&(D=W.id,Ui=!0),no||G!==w){vt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(O,"projectionMatrix",w.projectionMatrix),xe.setValue(O,"viewMatrix",w.matrixWorldInverse);let en=xe.map.cameraPosition;en!==void 0&&en.setValue(O,fe.setFromMatrixPosition(w.matrixWorld)),me.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),G!==w&&(G=w,Ui=!0,is=!0)}if(Ut.needsLights&&(Tn.state.sunShadowMap.length>0&&xe.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,Zt),Tn.state.directionalShadowMap.length>0&&xe.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,Zt),Tn.state.spotShadowMap.length>0&&xe.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,Zt),Tn.state.pointShadowMap.length>0&&xe.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,Zt)),Y.isSkinnedMesh){xe.setOptional(O,Y,"bindMatrix"),xe.setOptional(O,Y,"bindMatrixInverse");let Xe=Y.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),xe.setValue(O,"boneTexture",Xe.boneTexture,Zt))}Y.isBatchedMesh&&(xe.setOptional(O,Y,"batchingTexture"),xe.setValue(O,"batchingTexture",Y._matricesTexture,Zt),xe.setOptional(O,Y,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",Y._indirectTexture,Zt),xe.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",Y._colorsTexture,Zt));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&rt.update(Y,K,fn),(Ui||Ut.receiveShadow!==Y.receiveShadow)&&(Ut.receiveShadow=Y.receiveShadow,xe.setValue(O,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=_x()),Ui){if(xe.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&xi(an,is),wt&&W.fog===!0&&bt.refreshFogUniforms(an,wt),bt.refreshMaterialUniforms(an,W,ot,gt,S.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Xe=b,en=0;for(let vi of S.state.lightProbeGridArray)vi.texture!==null&&(Xe.textures[en]=vi.texture,Xe.min[en]=vi.boundingBox.min,Xe.max[en]=vi.boundingBox.max,Xe.resolution[en]=vi.resolution,en++);for(let vi in Xe)Xe[vi].length=en;an.probesSH.value=Xe.textures,an.probesMin.value=Xe.min,an.probesMax.value=Xe.max,an.probesResolution.value=Xe.resolution}ir.upload(O,As(Ut),an,Zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ir.upload(O,As(Ut),an,Zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(O,"center",Y.center),xe.setValue(O,"modelViewMatrix",Y.modelViewMatrix),xe.setValue(O,"normalMatrix",Y.normalMatrix),xe.setValue(O,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Xe=W.uniformsGroups;for(let en=0,vi=Xe.length;en<vi;en++){let ch=Xe[en];Ft.update(ch,fn),Ft.bind(ch,fn)}}return fn}function xi(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function ml(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(w,U,K){let W=Vt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Vt.get(w.texture).__webglTexture=U,Vt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let K=Vt.get(w);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,K=0){ht=w,J=U,Z=K;let W=null,Y=!1,wt=!1;if(w){let Et=Vt.get(w);if(Et.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(O.FRAMEBUFFER,Et.__webglFramebuffer),H.copy(w.viewport),st.copy(w.scissor),tt=w.scissorTest,vt.viewport(H),vt.scissor(st),vt.setScissorTest(tt),D=-1;return}else if(Et.__webglFramebuffer===void 0)Zt.setupRenderTarget(w);else if(Et.__hasExternalTextures)Zt.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(Et.__boundDepthTexture!==ee){if(ee!==null&&Vt.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(wt=!0);let Ot=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?W=Ot[U][K]:W=Ot[U],Y=!0):w.samples>0&&Zt.useMultisampledRTT(w)===!1?W=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[K]:W=Ot,H.copy(w.viewport),st.copy(w.scissor),tt=w.scissorTest}else H.copy(Q).multiplyScalar(ot).floor(),st.copy(Tt).multiplyScalar(ot).floor(),tt=xt;if(K!==0&&(W=X),vt.bindFramebuffer(O.FRAMEBUFFER,W)&&vt.drawBuffers(w,W),vt.viewport(H),vt.scissor(st),vt.setScissorTest(tt),Y){let Et=Vt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,K)}else if(wt){let Et=U;for(let Pt=0;Pt<w.textures.length;Pt++){let Ot=Vt.get(w.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Ot.__webglTexture,K,Et)}}else if(w!==null&&K!==0){let Et=Vt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,K)}D=-1};function _i(w){let U=Vt.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=me.textureFormatReadable(w.format),U.__typeReadable=me.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,K,W,Y,wt,It,Et=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){vt.bindFramebuffer(O.FRAMEBUFFER,Pt);try{let Ot=w.textures[Et],ee=Ot.format,he=Ot.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let Nt=_i(Ot);if(Nt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-W&&K>=0&&K<=w.height-Y&&O.readPixels(U,K,W,Y,_t.convert(ee),_t.convert(he),wt)}finally{let Ot=ht!==null?Vt.get(ht).__webglFramebuffer:null;vt.bindFramebuffer(O.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,U,K,W,Y,wt,It,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(U>=0&&U<=w.width-W&&K>=0&&K<=w.height-Y){vt.bindFramebuffer(O.FRAMEBUFFER,Pt);let Ot=w.textures[Et],ee=Ot.format,he=Ot.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Et);let Nt=_i(Ot);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.bufferData(O.PIXEL_PACK_BUFFER,wt.byteLength,O.STREAM_READ),O.readPixels(U,K,W,Y,_t.convert(ee),_t.convert(he),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ze=ht!==null?Vt.get(ht).__webglFramebuffer:null;vt.bindFramebuffer(O.FRAMEBUFFER,Ze);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _u(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,wt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ue),O.deleteSync(ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,K=0){let W=Math.pow(2,-K),Y=Math.floor(w.image.width*W),wt=Math.floor(w.image.height*W),It=U!==null?U.x:0,Et=U!==null?U.y:0;Zt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,It,Et,Y,wt),vt.unbindTexture()},this.copyTextureToTexture=function(w,U,K=null,W=null,Y=0,wt=0){let It,Et,Pt,Ot,ee,he,Nt,ue,Ze,ke=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(K!==null)It=K.max.x-K.min.x,Et=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,ee=K.min.y,he=K.isBox3?K.min.z:0;else{let xe=Math.pow(2,-Y);It=Math.floor(ke.width*xe),Et=Math.floor(ke.height*xe),w.isDataArrayTexture?Pt=ke.depth:w.isData3DTexture?Pt=Math.floor(ke.depth*xe):Pt=1,Ot=0,ee=0,he=0}W!==null?(Nt=W.x,ue=W.y,Ze=W.z):(Nt=0,ue=0,Ze=0);let Fe=_t.convert(U.format),dn=_t.convert(U.type),Ut;U.isData3DTexture?(Zt.setTexture3D(U,0),Ut=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Zt.setTexture2DArray(U,0),Ut=O.TEXTURE_2D_ARRAY):(Zt.setTexture2D(U,0),Ut=O.TEXTURE_2D),vt.activeTexture(O.TEXTURE0),vt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),vt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),vt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=vt.getParameter(O.UNPACK_ROW_LENGTH),ye=vt.getParameter(O.UNPACK_IMAGE_HEIGHT),ns=vt.getParameter(O.UNPACK_SKIP_PIXELS),fn=vt.getParameter(O.UNPACK_SKIP_ROWS),no=vt.getParameter(O.UNPACK_SKIP_IMAGES);vt.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),vt.pixelStorei(O.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,he);let Ui=w.isDataArrayTexture||w.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let xe=Vt.get(w),an=Vt.get(U),Kn=Vt.get(xe.__renderTarget),Xe=Vt.get(an.__renderTarget);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Kn.__webglFramebuffer),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let en=0;en<Pt;en++)Ui&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(w).__webglTexture,Y,he+en),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(U).__webglTexture,wt,Ze+en)),O.blitFramebuffer(Ot,ee,Ot+It,ee+Et,Nt,ue,Nt+It,ue+Et,O.DEPTH_BUFFER_BIT,O.NEAREST);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Vt.has(w)){let xe=Vt.get(w),an=Vt.get(U);vt.bindFramebuffer(O.READ_FRAMEBUFFER,P),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Kn=0;Kn<Pt;Kn++)Ui?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,Y,he+Kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y),is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,wt,Ze+Kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,wt),Y!==0?O.blitFramebuffer(Ot,ee,Ot+It,ee+Et,Nt,ue,Nt+It,ue+Et,O.COLOR_BUFFER_BIT,O.NEAREST):is?O.copyTexSubImage3D(Ut,wt,Nt,ue,Ze+Kn,Ot,ee,It,Et):O.copyTexSubImage2D(Ut,wt,Nt,ue,Ot,ee,It,Et);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else is?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ut,wt,Nt,ue,Ze,It,Et,Pt,Fe,dn,ke.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,wt,Nt,ue,Ze,It,Et,Pt,Fe,ke.data):O.texSubImage3D(Ut,wt,Nt,ue,Ze,It,Et,Pt,Fe,dn,ke):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,wt,Nt,ue,It,Et,Fe,dn,ke.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,wt,Nt,ue,ke.width,ke.height,Fe,ke.data):O.texSubImage2D(O.TEXTURE_2D,wt,Nt,ue,It,Et,Fe,dn,ke);vt.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,ns),vt.pixelStorei(O.UNPACK_SKIP_ROWS,fn),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,no),wt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),vt.unbindTexture()},this.initRenderTarget=function(w){Vt.get(w).__webglFramebuffer===void 0&&Zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Zt.setTextureCube(w,0):w.isData3DTexture?Zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Zt.setTexture2DArray(w,0):Zt.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){J=0,Z=0,ht=null,vt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};async function id(n){let t=new Ur,[e,i,s,r]=await Promise.all(["light.webp","oak.webp","grain.png","horizon.webp"].map(A=>t.loadAsync(A)));for(let A of[i,s,r])A.wrapS=ls,A!==r&&(A.wrapT=ls),A.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy());e.flipY=!1,e.generateMipmaps=!1,e.minFilter=cn;let o=document.createElement("canvas");o.width=o.height=1024;let l=new ni(o);l.flipY=!1;let a=document.createElement("canvas");a.width=2048,a.height=3584;let c=new ni(a);c.anisotropy=4;let h=document.createElement("canvas");h.width=1280,h.height=720;let f=new ni(h);f.anisotropy=4;let d=document.createElement("canvas");d.width=1024,d.height=1280;let u=new ni(d);u.anisotropy=4;let g=document.createElement("canvas");g.width=640,g.height=360;let _=new ni(g),m={lightMap3:{value:e},oak:{value:i},grain:{value:s},horizon:{value:r},contact:{value:l},prints:{value:c},tvArt:{value:f},deskArt:{value:u},bedTv:{value:_},daylight:{value:1},cutaway:{value:0},plan:{value:0},highlight:{value:0},actor:{value:new Dt(-100,-100)},lamp:{value:new Dt(-100,-100)},shadowDepth:{value:null},shadowMatrix:{value:new re},direct:{value:0},mirror:{value:null},mirrorMatrix:{value:new re},mirrorActive:{value:0},mirrorPlane:{value:new Ne}};function p(A={},S={}){return new _n({uniforms:{...m,...S},vertexShader:vx,fragmentShader:yx,...A})}let v=p(),T=p({transparent:!0,depthWrite:!1,side:Pn}),b=new je(new ds(4500,32,16),new _n({side:hn,depthWrite:!1,uniforms:m,vertexShader:"varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D horizon;uniform float daylight;varying vec3 world;
    void main(){
      vec3 dir=normalize(world-cameraPosition);
      vec2 uv=vec2(.5+atan(dir.x,-dir.z)/6.283185,.57031+asin(dir.y)*.4244);
      vec3 c=texture2D(horizon,uv).rgb;
      vec3 eve=mix(c*vec3(.68,.61,.74),vec3(1.,.69,.42),.49*exp(-abs(dir.y)*6.));
      eve+=.45*vec3(1.,.76,.49)*pow(max(0.,dot(dir,normalize(vec3(.8,.08,-.55)))),28.);
      gl_FragColor=vec4(mix(eve,c*1.034+.015,daylight),1.);
    }`}));return b.renderOrder=-5,{uniforms:m,solid:v,glass:T,sky:b,art:a,screen:h,desk:d,bed:g,shadow:o,shader:p}}var vx=`
attribute vec4 tone;
uniform float cutaway;
varying vec3 P,N,L,localNormal;
varying vec3 paint;
varying vec2 st;
flat varying int finish;
void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  if(cutaway>.5&&modelMatrix[3].x==0.0)P.y=min(P.y,36.+P.y*.002);
  N=mat3(modelMatrix)*normal;
  localNormal=normal;L=position;
  st=uv;
  finish=int(tone.a+.1);
  paint=tone.rgb/255.;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`,yx=`
uniform sampler2D lightMap3,oak,grain,contact,prints,horizon,mirror,tvArt,deskArt,bedTv;
uniform float plan,daylight,highlight,mirrorActive;
uniform vec4 mirrorPlane;
uniform vec2 actor,lamp;
uniform mat4 mirrorMatrix,shadowMatrix;
uniform sampler2D shadowDepth;
uniform float direct;
varying vec3 P,N,L,localNormal;
varying vec2 st;
varying vec3 paint;
flat varying int finish;

float visibility(vec3 pos,vec3 n){
  if(direct<.5)return 1.;
  vec3 q=(shadowMatrix*vec4(pos+n*.45,1.)).xyz*.5+.5;
  float lit=0.;
  vec2 d=vec2(.0012,0.);
  for(int j=0;j<13;j++){
    float z=texture2D(shadowDepth,q.xy+d*sqrt(float(j))).r;
    lit+=smoothstep(q.z-.001,q.z-.00015,z);
    d=mat2(-.737,-.675,.675,-.737)*d;
  }
  return lit/13.;
}
vec3 probe(float i,vec2 p){
  vec2 corner=vec2(mod(i,7.),floor(i/7.));
  return texture2D(lightMap3,(corner+p)/vec2(7.,4.)).rgb;
}
vec3 bounce(vec3 p){
  vec2 uv=clamp((p.xz-vec2(58.,86.))/vec2(400.,512.),.005,.995);
  float y=clamp((p.y-.2)/3.98,0.,26.999);
  return mix(probe(floor(y),uv),probe(floor(y)+1.,uv),fract(y));
}
float range(float a,float b,float x,float blur){
  return smoothstep(a-blur,a+blur,x)*(1.-smoothstep(b-blur,b+blur,x));
}
// East-facing and return glazing seen directly or reflected in a horizontal surface.
float east(vec3 p,vec3 ray,float blur){
  if(ray.x<=0.001||p.x<207.)return 0.;
  vec3 hit=p+ray*((444.-p.x)/ray.x);
  float z=hit.z;
  if(p.z>449.)return range(480.,526.,z,blur)*range(2.,101.,hit.y,blur);
  if(p.z<179.&&p.x<330.)return 0.;
  float frame=range(106.,135.,z,blur)+range(137.,192.,z,blur)+range(229.,251.,z,blur)+range(253.,298.,z,blur)+range(377.,422.,z,blur);
  return frame*range(2.,101.,hit.y,blur);
}
float northGlass(vec3 p,vec3 ray,float blur){
  if(ray.z>=-.001||p.z>325.)return 0.;
  vec3 hit=p+ray*((p.x<205.?98.:179.)-p.z)/ray.z;
  if(p.x<205.)return range(94.,139.,hit.x,blur)*range(2.,100.,hit.y,blur);
  return range(209.,325.,hit.x,blur)*range(1.,99.,hit.y,blur);
}
float pool(vec3 point,vec3 n){
  vec3 d=point-P;
  return max(0.,dot(normalize(d),n))*1900./(1350.+dot(d,d));
}
void main(){
  vec3 n=normalize(N),eye=normalize(cameraPosition-P);
  if(!gl_FrontFacing)n=-n;
  vec3 reflected=reflect(-eye,n);
  float edge=pow(1.-max(0.,dot(n,eye)),3.);
  vec3 color=paint;
  float spec=0.,alpha=1.;
  vec3 axis=abs(localNormal);
  vec2 uv=axis.y>max(axis.x,axis.z)?L.xz:vec2(axis.x>axis.z?L.z:L.x,L.y);
  vec3 tex=texture2D(grain,uv/42.).rgb-.502;
  if(finish==1){
    color=texture2D(oak,P.xz/112.).rgb;
    color=mix(color,vec3(dot(color,vec3(.25,.6,.15))),.30);
    color*=vec3(.87,.89,.94);spec=.56;
  }else if(finish==2||finish==12){
    float wood=finish==12?texture2D(grain,uv.yx/40.).r-.502:tex.r;
    color*=1.+wood*.68;spec=.26;
  }else if(finish==3||finish==8||finish==14){
    float weave=texture2D(grain,uv/25.).g-.502;
    color*=1.+weave*1.48;
    color*=.993+.009*sin(uv.x*5.4);
    if(finish==14){
      vec2 pattern=abs(fract(uv*vec2(.38,.56))-.5);
      float motif=smoothstep(.08,.12,abs(pattern.x+pattern.y-.45));
      color=mix(color,vec3(.28,.257,.21),.82*(1.-motif));
    }
    color+=edge*(finish==8?.115:.045);
  }else if(finish==4){
    color+=tex.b*.7;spec=.79;
  }else if(finish==5){
    float f=reflected.y;
    float bands=.52+.24*smoothstep(-.18,.08,f)+.33*range(-.3,-.23,f,.032)+.25*range(.2,.48,f,.03);
    color*=bands+.21*sin(reflected.x*13.+reflected.z*8.)+.25*edge;
    spec=1.5;
  }else if(finish==6){
    gl_FragColor=vec4(color,1.);return;
  }else if(finish==7){
    vec2 g=fract(uv/vec2(12.,24.));
    float grout=min(min(g.x,1.-g.x),min(g.y,1.-g.y)*2.);
    color+=tex.b*.38;
    color*=.73+.27*smoothstep(.001,.009,grout);
    spec=.44;
  }else if(finish==9){
    color*=.81+.23*smoothstep(.02,.12,abs(st.x-.5))+.18*st.y+tex.g;
  }else if(finish==10){
    color+=.18*edge;alpha=.13+.4*edge;spec=1.8;
  }else if(finish==11){
    vec4 screen=mirrorMatrix*vec4(P,1.);
    // Only the mirror being reflected samples the texture; any other in view keeps the plain silver.
    if(mirrorActive>.5&&plan<.5&&abs(dot(mirrorPlane.xyz,P)-mirrorPlane.w)<.3){
      gl_FragColor=vec4(texture2D(mirror,screen.xy/screen.w*.5+.5).rgb*.95+.03,1.);return;
    }
    color=vec3(.72,.76,.75)+.1*reflected.y;spec=1.;
  }else if(finish==13){
    color*=.68+.38*reflected.y;spec=.42;
    vec2 view=vec2(.5+atan(reflected.x,-reflected.z)/6.283185,.57031+asin(clamp(reflected.y,-1.,1.))*.4244);
    color+=texture2D(horizon,view,2.).rgb*.1*east(P,reflected,2.);
  }else if(finish==16){
    gl_FragColor=vec4(texture2D(bedTv,clamp(st,.002,.998)).rgb*.9+.012,1.);return;
  }else if(finish==17||finish==18){
    gl_FragColor=vec4(texture2D(deskArt,vec2(st.x,(clamp(st.y,.002,.998)+(finish==17?1.:0.))*.5)).rgb*.94,1.);return;
  }else if(finish==19){
    color=texture2D(tvArt,clamp(st,.002,.998)).rgb;
  }else if(finish>=20){
    float i=float(finish-20);
    color=texture2D(prints,(clamp(st,.002,.998)+vec2(mod(i,4.),6.-floor(i/4.)))/vec2(4.,7.)).rgb;
    color*=1.+tex.g*.5;
  }
  vec3 sh=bounce(P+n*3.);
  vec2 dir=(sh.gb-.502)*.49;
  float sky=sh.r*.69;
  float illumination=sqrt(max(.001,sky*sky+1.3*dot(n.xz,dir)));
  float up=n.y;
  float lamps=0.;
  if(P.x<205. && P.z>326. && P.z<495.){
    lamps=pool(vec3(162.,82.,P.z<412.?383.:441.),n)+pool(vec3(118.,94.,P.z<412.?360.:465.),n);
  }else if(P.z>367.&&P.x<301.){
    lamps=pool(vec3(155.,94.,526.),n)+pool(vec3(231.,94.,478.),n)+pool(vec3(231.,94.,391.),n);
  }else if(P.z>330.&&P.z<447.){
    lamps=pool(vec3(346.,94.,392.),n)+pool(vec3(419.,94.,392.),n);
  }else if(P.x<203.&&P.z>256.) lamps=pool(vec3(117.,94.,291.),n);
  else if(P.x<205.)lamps=pool(vec3(138.,106.,184.),n)*.6;
  else if(P.z>450.)lamps=pool(vec3(376.,106.,527.),n)*.6;
  vec3 ambient=vec3(.677,.659,.636)+up*.106;
  ambient+=lamps*vec3(.41,.35,.28)*(1.18-daylight*.43);
  ambient+=vec3(.69,.785,.901)*min(.64,illumination)*(.26+.74*daylight);
  ambient+=vec3(.045,.047,.053)*daylight;
  if(distance(P.xz,lamp)<105.){
    ambient+=vec3(.55,.34,.13)*pool(vec3(lamp.x,58.,lamp.y),n)*(1.-daylight)*(1.-smoothstep(20.,105.,distance(lamp,P.xz)));
  }
  ambient=mix(ambient,vec3(.905+up*.1064)+vec3(.04,.05,.06)*sky,.49*plan);
  vec3 ray=normalize(vec3(1.,.36,-.30));
  float sun=east(P,ray,2.+max(0.,444.-P.x)*.022);
  if(P.x<208. && P.z<255.){
    ray=normalize(vec3(.35,.66,-1.));
    sun=northGlass(P,ray,3.);
  }
  float shade=texture2D(contact,P.xz/600.).r;
  if(P.y<5.)shade*=1.-.57*(1.-smoothstep(2.,14.,length(actor-P.xz)));
  shade=mix(shade,1.,smoothstep(.65,7.,P.y));
  float sunVis=1.;
  if(sun>0.&&P.x>=205.)sunVis=visibility(P,n);
  float exposure=daylight*(1.-plan*.76);
  ambient+=sun*max(0.,dot(n,ray))*vec3(1.075,.9,.67)*exposure*sunVis;
  ambient*=1.-sun*(1.-sunVis)*.09*exposure;
  ambient*=1.+exposure*(.082*n.x-.07*n.z-.058);
  if(finish==3||finish==8||finish==14)ambient*=1.+.068*n.y;
  color*=ambient*shade;
  if(spec>0.){
    float glint=east(P,reflected,9.)+northGlass(P,reflected,9.);
    float fresnel=.12+.36*edge;
    color+=spec*(.012+glint*fresnel*(.32+.68*daylight))*(1.-plan*.88)*shade*(.5+.5*sunVis);
    if(finish==5) color+=.13*max(0.,reflected.y);
  }
  color+=highlight*vec3(.05,.215,.18);
  // Smooth highlight rolloff, preserving deep trim and bright window light.
  vec3 high=max(color-.84,0.);
  color=min(color,vec3(.84))+high/(1.+high*4.8);
  gl_FragColor=vec4(color,alpha);
}
`;var Kr=new z;function qn(n,t,e,i,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;Kr.copy(t),Kr[i]=0,Kr.normalize();let c=.5*o/(o+l),h=1-Kr.angleTo(n)/a;return Math.sign(Kr[e])===1?h*c:l/(o+l)+c+c*(1-h)}var tl=class n extends ui{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,_=new z,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(a.fromArray(f,p),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(a.x)+c.x*r,f[p+1]=h.y*Math.sign(a.y)+c.y*r,f[p+2]=h.z*Math.sign(a.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[v+0]=qn(_,c,"z","y",r,i),u[v+1]=1-qn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-qn(_,c,"z","y",r,i),u[v+1]=1-qn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-qn(_,c,"x","z",r,t),u[v+1]=qn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[v+0]=1-qn(_,c,"x","z",r,t),u[v+1]=1-qn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[v+0]=1-qn(_,c,"x","y",r,t),u[v+1]=1-qn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=qn(_,c,"x","y",r,t),u[v+1]=1-qn(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var sd=1,Ht=2,zt=3,Pe=4,lt=5,Pi=6,rr=7,vs=8,or=9,ar=10,zc=11,we=12,Ii=13,kc=14,Xt=11646645,Oe=2369059,Te=16250350,Yn=11963216,oe=(n,t,e)=>new z(n,t,e),Zn=n=>n*Math.PI/180,Mx=new ui,bx=new ds(.5,16,12),Oc=new Map;function Bc(n,t){return Oc.has(n)||Oc.set(n,t()),Oc.get(n)}function rd(n){return typeof n=="string"&&(n=parseInt(n.replace("#",""),16)),[n>>16&255,n>>8&255,n&255]}function Ie(n,t){let[e,i,s]=rd(n).map(r=>Math.min(255,Math.floor(r*t)));return e*65536+i*256+s}function Qr(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var jr=(n,t,e,i=0,s=0,r=0)=>new re().makeRotationFromEuler(new ci(i,s,r,"YXZ")).setPosition(n,t,e),ve=class{constructor(){this.pos=[],this.norm=[],this.index=[],this.tone=[],this.uv=[],this.frame=new re}at(t,e,i,s,r,o=0,l=0){let a=this.frame;this.frame=a.clone().multiply(jr(t,e,i,o,s,l)),r(this),this.frame=a}add(t,e,i,s=0,r){let o=this.pos.length/3,l=this.frame.clone().multiply(e),a=new Kt().getNormalMatrix(l),{position:c,normal:h,uv:f}=t.attributes,d=oe(),u=oe(),[g,_,m]=rd(i);for(let v=0;v<c.count;v++)d.fromBufferAttribute(c,v),u.fromBufferAttribute(h,v),r&&r(d,u,v),d.applyMatrix4(l),u.applyNormalMatrix(a),this.pos.push(d.x,d.y,d.z),this.norm.push(u.x,u.y,u.z),this.tone.push(g,_,m,s),this.uv.push(f.getX(v),f.getY(v));let p=t.index;for(let v=0;v<(p?p.count:c.count);v++)this.index.push(o+(p?p.getX(v):v))}box(t,e,i,s,r,o,l,a=0,c=0,h=0,f=0,d=0,u){if(s<=0||r<=0||o<=0)return;let g=jr(t,e,i,f,h,d);if(c){let _=[s,r,o,c].join(","),m=Bc(_,()=>new tl(s,r,o,c>1?2:1,c));this.add(m,g,l,a,u)}else this.add(Mx,g.scale(oe(s,r,o)),l,a,u)}rect([t,e,i,s],r,o,l,a=0,c=0){this.box((t+i)/2,(o+r)/2,(e+s)/2,i-t,o-r,s-e,l,a,c)}oval(t,e,i,s,r,o,l,a=0,c=0,h=0,f=0,d){this.add(bx,jr(t,e,i,c,h,f).scale(oe(s,r,o)),l,a,d)}cyl(t,e,i,s,r,o,l=0,a=s,c=24,h=0,f=0,d=1){let u=a/s;this.add(Bc("c"+u+"x"+c,()=>new Js(u,1,1,c)),jr(t,e,i,h,0,f).scale(oe(s,r,s*d)),o,l)}rod(t,e,i,s,r=0,o=i,l=10){let a=oe(...t),c=oe(...e),h=c.clone().sub(a),f=new Vn().setFromUnitVectors(oe(0,1,0),h.clone().normalize()),d=new re().compose(a.lerp(c,.5),f,oe(i,h.length(),i));this.add(Bc("c"+o/i+"x"+l,()=>new Js(o/i,1,1,l)),d,s,r)}tube(t,e,i,s=0){let r=new Hi(t.map(o=>oe(...o)));this.add(new Dr(r,t.length*3,e,8,!1),new re,i,s)}turn(t,e,i,s,r,o=0,l=1,a=32){this.add(new Lr(s.map(([c,h])=>new Dt(c,h)),a),jr(t,e,i).scale(oe(1,1,l)),r,o)}mesh(t){let e=new Rn;return e.setAttribute("position",new De(this.pos,3)),e.setAttribute("normal",new De(this.norm,3)),e.setAttribute("uv",new De(this.uv,2)),e.setAttribute("tone",new Sr(this.tone,4,!1)),e.setIndex(this.index),e.computeBoundingSphere(),new je(e,t)}};var od=[[73,330.3,202.8,409.7],[86.1,414.6,202.8,492]],Ji=[207.8,126.7,329.1,176.5],ad=[[299,337,442.6,446.7,96],[207.8,353,299,403.2,96],[207.8,403.2,253.7,497,96],[127,497,253.7,585.4,96],[73,330.3,202.8,409.7,96],[86.1,414.6,202.8,492,96],[159.3,253.7,202.8,325.3,96],[73,258.7,154.3,325.3,96],[312.9,556,442.6,585.4,96]],Gc=[[143,387.7,201.5,409.7],[144,414.6,202,436.6]],Vc=[[111,382,128,409.7],[119,414.6,136,442.6]],Sx=[[73,258.7,154.3,271],[73,271,85,313.3],[73,313.3,154.3,325.3],[258.7,513,270.7,585.4],[270.7,573.4,307.9,585.4],[177.8,573.4,212.4,585.4],[221,553,250,585.4],[281.5,408.2,294,446.7]];function ld(n){let[t,e,i,s,r]=n.fixtures;return[...n.walls.map(o=>[...o,108]),...n.windows.filter((o,l)=>l!==4).map(o=>[...o,108]),[...n.slider,108],[207.8,124,329.1,127,44],[122,506.1,127,541.8,94],[207.8,126.7,209.5,176.5,108],[i[0],357.5,i[2],i[3],36],[...s,36],[...r,36],[299,421,359.2,446.7,96],[395,423,418.1,446.7,36],[127,570.65,172.8,585.4,96],[...t,78],[...e,77],...Gc.map(o=>[...o,34]),...Vc.map(o=>[...o,30]),...Sx.map(o=>[...o,85])]}var Mn=2303528,Ae=16447989,lr=15657698,yn=12696497,el=3158323,Le=Math.PI/2,Hc=[3095372,15262422,9059122,7175002,2039586,13218191,5205388,12035785,14275786];function Wc(n,[t,e,i,s],r){n.at((t+i)/2,0,(e+s)/2,s-e>i-t?Le:0,()=>r(n,Math.max(i-t,s-e)))}function wx(n,t){for(let e of[-1,1]){n.box(e*(t/2-.5),94/2,0,1,94,5.1,Ae,0,.12);for(let i of[-1,1])n.box(e*(t/2+.68),94/2,i*2.8,3,94,.65,Ae,0,.12),n.box(e*(t/2-1.1),94/2,0,.35,94,1.3,Ae);n.box(0,94+.6,e*2.8,t+4.4,3,.65,Ae,0,.1)}n.box(0,94-.36,0,t,.75,5.12,Ae)}function cd(n,t,e,i=1,s=!1){n.box(0,46.4,0,t,92,1.55,e,e===Ae?0:Ht,.12);for(let r of[-1,1]){if(s){n.box(0,53,r*.8,t-7,66,.12,12499888);for(let l=0;l<20;l++)n.box(0,21.6+l*3.25,r*1,t-7,2.7,.6,e,0,0,0,-.32*r)}let o=i*(t/2-3.2);e!==Ae&&(n.box(o,41,r*.83,3.75,12,.25,Xt,lt,.12),n.cyl(0,59,r*.9,.48,.3,Xt,lt,.48,16,Le),n.cyl(0,59,r*1.08,.26,.1,Oe,0,.26,16,Le)),n.cyl(o,38,r*.93,1.35,.36,Xt,lt,1.35,24,Le),n.box(o,38,r*1.84,.65,.69,2.1,Xt,lt,.14),n.box(o-2*i,38,r*2.8,4.65,.7,.72,Xt,lt,.15)}}function Tx(n,t,e=!1,i=1){let s=i===-2;s&&(i=-1);for(let r of[-1,1])n.box(r*(t/2-.85),50.5,0,1.7,101,4.9,Mn),n.box(0,50.5+r*49.75,0,t,1.5,5,Mn),n.box(0,1.05,r*1.35,t,.2,.34,Xt,lt);if(n.box(0,100,i*2,t+1,3.6,5,Mn,0,.2),e){for(let r of[-t/2+38,-t/2+75])n.box(r,50,0,1.94,99,3.45,Mn);for(let r of[-t/2+35,-t/2+73])n.box(r,50,2,1.65,99,1.4,Mn)}else if(t>57||s){let r=t*.32;n.box(-t/2+r,50.5,0,2.35,101,3.95,Mn);for(let o of[16,81])n.box((r-t)/2,o,0,r,1.86,4,Mn);n.box(-t/2+r-1.65,44,2*i,.85,5,1.12,Mn)}}function nl(n,t,e,i=0,s=14,r=!1){n.at(t,s,e,i,()=>{if(n.box(0,0,0,2.86,4.6,.21,Ae,0,.09),n.box(0,0,.125,1.5,2.8,.16,r?14868701:15592423,0,.06),!r)for(let o of[-1,1]){for(let l of[-1,1])n.box(.28*l,o*.77,.217,.09,.29,.02,6907747);n.box(0,o*.77-.4,.217,.14,.12,.02,6907747)}})}function Ax(n,t,e,i,s){n.at(t,e,i,s<0?Math.PI:0,()=>{n.cyl(0,.35,0,1.1,.7,Xt,lt),n.tube([[0,0,0],[0,9.6,0],[0,12,.55],[0,12.8,2.3],[0,12.8,7.7],[0,12,9],[0,10.8,9]],.54,Xt,lt),n.cyl(0,10,9,.74,2,Xt,lt),n.rod([0,3,0],[1.6,3,0],.64,Xt,lt),n.rod([1.65,3,0],[1.65,6,.5],.18,Xt,lt)})}function Ex(n,t,e,i,s,r,o){n.box(t,e-5,i,s,.45,r,o,o===16777215?0:lt,.15);for(let l of[-1,1])n.box(t+l*s/2,e-2.5,i,.22,5.1,r,o,lt),n.box(t,e-2.5,i+l*r/2,s,5.1,.22,o,lt),n.box(t+l*s/2,e+.08,i,.39,.15,r+.38,o,lt),n.box(t,e+.08,i+l*r/2,s,.15,.39,o,lt);n.cyl(t,e-4.72,i,1.6,.15,5395028,lt),n.cyl(t,e-4.63,i,1.17,.1,Xt,lt)}function ud(n,[t,e,i,s],r,o,l,a,c,h){for(let f of[[t,e,l-c/2,s],[l+c/2,e,i,s],[l-c/2,e,l+c/2,a-h/2],[l-c/2,a+h/2,l+c/2,s]])n.rect(f,r-1.48,r,o,Pe,.06);Ex(n,l,r,a,c,h,o===el?8750978:16777215)}function Xc(n,t,e,i,s,r,o,l){let a=(t+e)/2,c=(r+o)/2,h=Math.abs(o-r);n.box(a,(i+s)/2,o+.5*Math.sign(r-o),e-t,s-i,1,l);for(let f of[t+.5,e-.5])n.box(f,(i+s)/2,c,1,s-i,h,l);for(let f of[i+.5,s-.5])n.box(a,f,c,e-t,1,h,l)}function Rx(n,t,e){[6265402,13777450,15305259,8106051,15911244].forEach((s,r)=>n.oval(t-15+r*3.4,29.6,e+r%2*3,3,2.6,3,s,0));for(let s=0;s<5;s++)n.rod([t+4+s*2.2,28,e-4],[t+4.6+s*2.2,28.6,e+5],.5,15235103);for(let s of[-1,1])n.box(t+s*9.6,31,e,18.6,8,19,14674406,0,.6);n.box(t-14,45.1,e,4,9.6,4,16448250,0,.4),n.cyl(t-14,50.3,e,.9,.8,2909109),n.box(t-8.5,44.4,e+2,3.6,8.2,3.6,15769648,0,.2),n.box(t-1,41.6,e,11,2.6,4.6,14209732,0,.3);for(let s=0;s<4;s++)n.cyl(t+7+s*2.6,41.6,e+3,1.1,2.4,[16645627,16173008,16645627,15327476][s]);n.box(t+14,42.5,e-2,5,4.5,6,15262418,0,.3),n.box(t-12,55,e,7,3.6,5,12572892,0,.3),n.box(t-12,55,e,6.4,2.6,4.4,12872238),n.box(t-3,54.6,e+1,6,2.6,4,15979088,0,.2),n.box(t+4,54.2,e-1,4,1.6,2.4,16774084),n.box(t+12,56,e,8,5,6,16249834,0,.3);for(let s=0;s<5;s++)n.cyl(t-15+s*3,68,e+2,1.3,5.2,[11678763,7031339,15189322,4160058,14251562][s]);n.rod([t+2,66.4,e+6],[t+14,66.4,e-2],1.4,2640428);for(let s=0;s<3;s++)n.cyl(t+6+s*2.8,67.8,e-6,1.2,4.6,12109516,5)}function Cx(n,t,e,i){n.at(t,e,i,0,()=>{n.box(0,.6,.6,14.6,1.2,13.4,15329250,0,.5),n.box(0,8.2,-3.2,14,14.4,6.4,15329250,0,1);for(let[r,o]of[[-4.8,14],[0,14.4],[4.8,14]])n.cyl(r,1+o/2,.6,2.5,o,15329250,0,2.5,32);n.box(0,11,3.2,2.6,1,.1,10474495,6),n.cyl(0,7.4,3.6,1.7,1.8,2763306,5),n.rod([0,7.2,4.4],[0,6.6,9.6],.45,1776411),n.cyl(0,1.9,4.2,3.4,.4,9277585,5),n.cyl(0,3.6,4.2,1.3,3,16118506,0,1.5),n.rod([4.8,9.6,3],[5.8,4.6,5.2],.22,11646645,5)})}function Px(n,t,e,i){let[,,s,r,o]=e.fixtures;n.rect([330,358.2,442.6,372.7],0,4,7894384,lt),n.rect([330,357.5,385,373.6],4,34.5,yn,Ht),n.rect([385,357.5,413,373.6],4,30.5,yn,Ht),n.rect([413,357.5,415,373.6],4,34.5,yn,Ht),n.rect([415,357.5,442.6,373.6],34,34.5,yn,Ht),ud(n,s,36,el,399,364.8,28,16.7);let l=i.effect(a=>a.rod([399,45.6,363],[399,31.2,363],.26,14019831,ar),!0);i.active([399,36,354],a=>Ax(a,0,0,0,1),a=>l.visible=a>.5),n.box(372.65,18.9,373.48,85.3,30,.88,5788749);for(let[a,c,h]of[[330,354,330],[354,383,383],[383,399,383],[399,415,415]]){let f=h===a?1:-1;n.box((a+c)/2,17,372.9,c-a-1,.5,.2,yn),i.active([h,0,374.5],d=>{d.box(f*(c-a)/2,19.1,-.5,c-a-.14,30.55,1,yn,Ht,.08),d.box(f*(c-a)/2,33,.12,c-a-.26,.26,.44,Xt,lt)},(d,u)=>u.rotation.y=-f*1.75*d)}Xc(n,415,442.6,4,34,373.6,358,11843768),n.rect([415,357.5,442.6,358],4,34.5,yn,Ht);for(let a of[8,22]){for(let c=0;c<9;c++)n.box(416.5+c*3.2,a,366,.12,.12,14,10133150,lt);n.box(428.8,a,366,25.5,.2,14.5,10133150,lt)}for(let a=0;a<8;a++)n.cyl(418.5+a*2.9,12.8,365,4.6,.3,Te,0,4.6,28,0,Le);for(let a=0;a<5;a++)n.cyl(419+a*4.6,25.6,362+a%2*6,1.5,3.6,a%2?12571609:Te,a%2?10:0,1.7);i.active([428.8,3.8,374.5],a=>{a.box(0,15.3,-.5,27.46,30.55,1,yn,Ht,.08),a.box(0,29.2,.12,27.34,.26,.44,Xt,lt),a.box(0,15.3,-1.1,26,28,.2,11843768,lt)},(a,c)=>c.rotation.x=1.45*a),Cx(n,431,36,358),nl(n,329.95,362,-Le,27),nl(n,381,357.5,Math.PI,26),n.rect([299,425,442.6,446.6],0,4,8486518,lt),n.rect([299,422,359.2,446.6],4,26,5855057),n.rect([299,422,359.2,446.6],78,95.9,5855057);for(let[a,c]of[[299,319.6],[319.6,339.4],[339.4,359.2]]){let h=(a+c)/2;for(let[f,d]of[[4,26],[78,96]])n.box(h,(f+d)/2,421.76,c-a-.19,d-f-.19,1.4,yn,Ht,.12)}Xc(n,299,319.6,26,78,422,446.6,Ie(yn,.92));for(let a of[40,53,65])n.box(309.3,a,434,19.6,.6,23,yn);for(let a=0;a<4;a++)n.box(302.5+a*4.4,44.6,436,3.4,8.6,6,[14263361,11813934,3960478,14866104][a],0,.15),n.cyl(302.6+a*4.6,55.6,432,1.8,4.6,[10185274,13214043,8010538,15259816][a],10),n.cyl(302.6+a*4.6,58.1,432,1.9,.5,2829099);Xc(n,319.6,359.2,26,78,422,446.6,15987696);for(let a of[40,53,65])n.box(339.4,a,434,38.4,.35,23,14214888,0,.1);n.box(339.4,76.6,424,30,.3,1,16775398,Pi),Rx(n,339.4,433);for(let[a,c,h,f]of[[319.6,339.4,1,336.95],[339.4,359.2,-1,341.9]]){let d=h>0?a:c;i.active([d,0,421.06],u=>{u.box(h*(c-a)/2,52,.7,c-a-.19,51.81,1.4,yn,Ht,.12),u.box(h*(c-a)/2,52,1.7,c-a-2,50,.6,15987696);for(let g of[36,50,64]){u.box(h*(c-a)/2,g,3.2,c-a-3,2.6,2.4,15331056,0,.3);for(let _=0;_<4;_++)u.cyl(h*(3+_*4),g+3,3.2,.9,5,[4028998,16119285,14173995,15249978][(_+g)%4])}u.box(f-d,44,-2.12,.55,17,.58,Xt,lt,.15);for(let g of[36,52])u.box(f-d,g,-1.06,.56,.58,2.3,Xt,lt)},(u,g)=>g.rotation.y=h*1.75*u)}i.active([299,0,421.06],a=>a.box(10.3,52,.7,20.41,51.81,1.4,yn,Ht,.12),(a,c)=>c.rotation.y=1.75*a),n.box(339.5,23.3,419,15,.55,.6,Xt,lt,.12);for(let a of[332.4,346.6])n.box(a,23.3,420,.5,.6,2.2,Xt,lt);for(let[a,c,h,f]of[r,o]){n.rect([a,c+.5,h,f],3.8,34.7,yn,Ht),n.rect([a,c,h,f],34.6,36,el,Pe,.1);for(let d of[14,24,33])n.box((a+h)/2,d,c+.54,h-a-.2,.14,.28,7038816)}n.box(400.9,50,446,83.4,30,1.2,el,Pe);for(let[a,c]of[[359.2,377.1],[377.1,395],[395,418.1],[418.1,442.6]])t.box((a+c)/2,79.7,438.7,c-a-.15,32.45,15.5,yn,Ht,.09);n.at(406.55,0,423,0,()=>{n.box(0,20,11.7,23.15,32,23,13421250,lt,.25),n.box(0,17,-.19,22.4,16,.52,Oe,Ii,.45),n.box(0,17,-.5,19.7,12,.12,3684667,Ii,.14),n.box(0,27,-1.65,21.5,1.05,1,Xt,lt,.34);for(let a of[-1,1])n.box(9*a,27,-.8,.9,.95,1.5,Xt,lt);n.cyl(0,32,-.55,1.18,1.68,Xt,lt,1.16,16,Le),n.box(0,36.3,11,23,1,22,Oe);for(let a of[-5.5,5.5])for(let c of[5.6,16.4]){n.cyl(a,37,c,2.8,1.15,1974305);for(let h=0;h<4;h++)n.box(a,37.69,c,9.5,.6,.3,2697511,lt,0,h*Math.PI/4)}});for(let[a,c,h]of[[-2,-5.5,5.6],[-1,-5.5,16.4],[1,5.5,16.4],[2,5.5,5.6]]){let f=i.effect(d=>{for(let u=0;u<16;u++){let g=Math.cos(u*Math.PI/8),_=Math.sin(u*Math.PI/8);d.cyl(406.55+c+2.2*g,38.25,423+h+2.2*_,.28,.9,u%2?4156927:7314431,Pi,.04,6)}});i.active([406.55+a*4,32,422.45],d=>{d.cyl(0,0,0,1.18,1.68,Xt,lt,1.16,16,Le),d.box(0,.6,-.86,.25,.9,.1,Oe)},(d,u)=>{u.rotation.z=-1.6*d,f.visible=d>.5})}t.at(406.55,0,423,0,()=>{t.box(0,62,13.5,23.1,14,16,Xt,lt,.3),t.box(-1.52,62,5.38,19.4,11.8,.5,2171689,Ii,.4),t.box(9.46,62,5.3,2.4,11.6,.33,Oe),t.box(9.46,66,5.11,1.6,.58,.15,8370873,Pi)});for(let a of[369,430])nl(n,a,445.28,Math.PI,43)}function Ix(n,t,e,i){for(let s=0;s<2;s++){let r=s?1:-1,[o,l,a,c]=Gc[s],h=(o+a)/2,f=s?414.68:409.58;n.at(h,0,f,s?0:Math.PI,()=>{let x=a-o;n.box(0,3,10,x-4,6,17,6643540),n.box(0,16.4,10.25,x,23.8,20.5,6577746);for(let I=0;I<3;I++)for(let[E,C]of[[4.5,21],[22,32]])n.box((I-1)*x/3,(E+C)/2,20.6,x/3-.17,C-E,.9,yn,Ht,.07);ud(n,[-x/2,.1,x/2,22],34,Te,0,12,18,12),n.box(0,36,.4,x,4,.8,Ae,Pe);for(let I of[-1,1])n.cyl(I*4,35,3,.7,2.1,Xt,lt),n.box(I*4,36,3,2,.34,.61,Xt,lt);let y=-x/2+10;n.box(y,34.3,6,12,.5,6.5,15657699,Pe,.3),n.cyl(y-3.4,37.6,6,1.5,6,8012312,0,1.5,24),n.cyl(y-3.4,41.1,6,.4,1.2,Oe),n.box(y-2.7,41.6,6,1.6,.4,.4,Oe),n.cyl(y+.6,37,6,1.4,4.8,14208960,Pe,1.2,24),n.cyl(y+.6,40,6,.6,1.2,11569738,lt),n.cyl(y+3.8,36.6,6,1.3,4,4148034,Pe,1.3,24),n.cyl(y+3.8,39.1,6,.55,1,11569738,lt),n.cyl(x/2-7,36.5,6,2.4,4.4,Te,Pe,2.8,24);for(let I=0;I<7;I++)n.oval(x/2-7+Math.cos(I*2.4)*1.6,40.5,6+Math.sin(I*2.4)*1.6,1.2,.5,5.5,5600575,0,.5,I*2.4);n.box(0,60,.45,x-3,40,.7,Xt,lt),n.box(0,81,1.4,x-2,4.2,2.8,Xt,lt,.14),n.box(0,81,2.5,x-5,3.2,1.7,16775386,Pi,.4)});let d=s?0:Math.PI,u=i.effect(x=>x.at(h,0,f,d,()=>x.rod([0,38.2,8.2],[0,29.6,8.2],.2,14019831,ar)),!0);i.active([h,0,f,d],x=>x.tube([[0,34,3],[0,39,3],[0,39.3,7],[0,38.5,8]],.48,Xt,lt),x=>u.visible=x>.5),e[s].box(h,60,f+r*.92,a-o-3.3,39.6,.18,16777215,zc);let g=Vc[s];n.at((g[0]+g[2])/2,0,f,s?0:Math.PI,()=>{n.box(0,19,4.7,16,21,8.2,Te,0,1.45),n.box(0,29.8,4.7,16.3,1.3,8.5,Ae,0,.48),n.cyl(0,30.61,4.6,1.23,.2,Xt,lt),n.box(0,7,10,10,14,14,Te,0,1.9),n.turn(0,0,17,[[4,3],[5,7],[7.4,12],[7.6,15],[7.2,15.6],[4.9,15.6],[4,11]],Te,0,1.29);for(let x of[16.2,17.5])n.cyl(0,x,17,7.6,1.16,x>17?Ae:Te,0,7.5,36,0,0,1.34)});let[_,m,p,v]=Me.fixtures[s],T=(m+v)/2,b=v-m;n.box(_+.2,45,T,.4,90,b,14407888,rr);for(let x of[m+.26,v-.26])n.box((_+p)/2,45,x,p-_,90,.5,14605269,rr);n.rect([_+.5,m+.4,p-.4,v-.4],0,s?4:1,Te,rr);for(let x of[s?17:2,78])n.box(p-.68,x,T,1.5,1.7,b,Xt,lt);if(s){n.box(p-1,8.2,T,2,16.4,b,Ae,0,.3),n.box(_+1.6,8.2,T,2,16.4,b,Ae,0,.3);for(let x of[-1,1])n.box((_+p)/2,8.2,T+x*(b/2-2),p-_-1,16.4,4,Te,0,.6)}for(let x of[-1,1]){let y=s?17:2,I=(E,C)=>E.box(p-.8-x*.39,(78+y)/2,C,.25,78-y,b/2+1,15003372,ar);x>0?I(t,T+b/4):i.active([0,0,T-b/4],E=>I(E,0),(E,C)=>C.position.z=T-b/4+E*(b/2-3),{clear:!0}),n.box(p-.8,39,T+x*(b/2-.6),1.1,78,1.1,Xt,lt)}let A=s?462:360;n.box(p+11,.22,A,21,.44,34,s?10134928:14274493,zt,.8);for(let x of[-1,1])n.box(p+11,.47,A+x*15,21,.06,1.4,s?7306086:11049084,zt);n.box(p+1.45,43,T-12,.8,.8,21,Xt,lt,.22);for(let x of[T-2,T-22])n.rod([p-1,43,x],[p+1.45,43,x],.47,Xt,lt);let S=i.effect(x=>{for(let y=0;y<9;y++){let I=y*2.4,E=y?1.6+y%3*.7:0;x.rod([_+14+E*Math.cos(I)*.6,78.6,v-10.4+E*Math.sin(I)*.6],[_+14+E*Math.cos(I)*1.6,1,v-13+E*Math.sin(I)*1.6],.07,14479608,ar)}},!0);i.active([_+14,0,v],x=>{x.rod([0,81,0],[0,81,-11],.39,Xt,lt),x.cyl(0,80,-10,3.7,1.3,Xt,lt,2.7,20,.21),x.cyl(0,41,-1.2,3.7,1.3,Xt,lt,3.7,20,Le),x.box(0,40,-2.5,.8,4,1.6,Xt,lt,.33)},x=>S.visible=x>.5),s&&n.box(_+14,24,v-4,2,2,7,Xt,lt,.6),n.box(_+.38,50,T,.8,18,23,10790040,rr),n.box(_+.78,41,T,1.5,.83,24,Ae,Pe)}}function hd(n,t,e,i,s,r,o,l,a){for(let[c,h,f,d,u,g]of[[n,e,.9,0,Ht,11039807],[t,i,.18,2.5,zc,16777215]]){let _=5-d,m=l/2-d,p=o/2-d,v=r+o/2,T=(b,A,S)=>a?[S,A,b]:[b,A,S];for(let[b,A]of[[m-_,p],[m,p-_]])c.box(...T(s,v,h),a?f:2*b,2*A,a?2*b:f,g,u);for(let b of[-1,1])for(let A of[-1,1])c.cyl(...T(s+b*(m-_),v+A*(p-_),h),_,f,g,u,_,24,a?0:Le,a?Le:0)}}function Lx(n,t){let s=45.599999999999994,r=571.4,o=585.3,l=o-r,a=(r+o)/2,c=28,h=95.9,f=(h-c-1.5)/8;n.box((127.1+172.7)/2,c/2,a-.375,s,c,l+.75,Ae,0,.2);for(let d of[127.1+.375,172.7-.375])n.box(d,(c+h)/2,a,.75,h-c,l,Ae);for(let d of[c+.375,h-.375])n.box((127.1+172.7)/2,d,a,s,.75,l,Ae);n.box((127.1+172.7)/2,(c+h)/2,o-.2,s,h-c,.4,Ie(Ae,.9));for(let d=0;d<8;d++){let u=c+.75+d*f;d&&n.box((127.1+172.7)/2,u-.3,a+.3,s-1.5,.6,l-.6,Ae);for(let g=0;g<5;g++){let[_,m,p,v]=[[15921386,16250610,4],[[3095372,9059122,5205388,7175002][(g+d)%4],15921386,4.2],[7029032,2761244,3],[11039807,3812642,4,!0],[2039586,2039586,2.6]][(g+2*d)%5],T=127.1+.75+(s-1.5)*(g+.5)/5;for(let b of[-1,1]){let A=T+b*2.05,S=r+1.4+5.25;n.box(A,u+.45,S,3.6,.9,10.5,m,0,.4),n.box(A,u+p/2+.5,S+1.2,3.4,p-.6,8,_,zt,1.2),n.oval(A,u+.9,S-3.6,1.7,1.5,2.2,_,zt),v&&n.box(A,u+4.4,S+3.2,3.3,3.6,4,_,zt,1)}}}for(let d of[1,-1]){let u=d>0?127.1:172.7;t.active([u,0,r-.75],g=>{g.box(d*s/4,(c+h)/2,.375,s/2-.12,h-c-.1,.75,Ae,0,.12),g.box(d*(s/2-1.6),c+12,-.55,.5,14,.5,Xt,lt,.15);for(let _ of[c+6,c+18])g.box(d*(s/2-1.6),_,-.15,.4,.4,.5,Xt,lt)},(g,_)=>_.rotation.y=d*1.6*g)}}function Dx(n,t){for(let i of[20,59]){n.box(235.5,i,569.4,28.6,38.8,31.1,Ae,0,.8),n.box(235.5,i+15,553.5,28,6,.84,14934490,0,.36),n.cyl(235.5,i+15,552.7,1.96,1.26,Oe,lt,1.9,22,Le);for(let[s,r,o]of[[10.5,10132635,553.7],[9.3,3948095,553.6],[6.4,2303270,553.5]])n.cyl(235.5,i-1.9,o,s,.2,r,0,s,36,Le);t.active([222.9,i-1.9,553.5],s=>{for(let[r,o,l]of[[0,12.6,Xt],[1,12,Oe],[2,10,4277315],[3,8,1711133]])s.cyl(12.6,0,-r*.38,o,.75,l,r===0?lt:Ii,o,36,Le)},(s,r)=>r.rotation.y=1.6*s)}function e(i,s,r,o,l=!1){n.at(i,0,s,o,()=>{if(n.box(0,82,6,r,1,12,Ae),l){for(let a of[-9,9])n.box(a,41,6,.86,82,12,Ae);for(let a=3;a<=80;a+=13)n.box(0,a,6,18,.82,12,Ae);for(let a=3;a<80;a+=13)n.box(0,a+2.4,6.5,13,3.8,10,Hc[a/13|0],3,.5);return}n.box(0,43,6,r,1,12,Ae);for(let[a,c]of[[39.5,24],[78.5,29]]){n.rod([-r/2,a,7],[r/2,a,7],.55,Xt,lt);for(let h of[-1,1])n.cyl(h*(r/2-.2),a,7,1.1,.4,Xt,lt,1.1,16,0,Le);for(let h=0,f=-r/2+3;f<r/2-3;h++,f+=1.9+(h%5===4?1.2:0))n.rod([f,a+1.1,7],[f,a-.9,7],.08,Xt,lt),n.rod([f,a-1.2,.8],[f,a-1.2,13.2],.14,8018490),n.box(f,a-1.4-(c-h%3*3)/2,7,1.7,c-h%3*3,14,Hc[h*5%Hc.length],3,.8)}})}e(114,259,80,0,!0),e(114,325,80,Math.PI),e(73,292,42,Le),e(259,549,71,Le,!0),e(289,585,37,Math.PI),e(195,585,34,Math.PI),e(294,427,38,-Le,!0)}function Nx(n,t){for(let e of t.floors)n.rect(e,108,111,lr);for(let e of ad)n.rect(e,e[4],108,lr);for(let[e,i,s,r]of[[148,155,108,7],[377,512,108,7],[115,291,96,5],[157,528,96,2.5],[231,480,96,2.5],[231,394,96,2.5],[123,365,96,2.5],[129,458,96,2.5],[353,395,96,2.4],[410,395,96,2.4],[358,361,96,2.4],[409,361,96,2.4]])n.cyl(e,s-.52,i,r,.92,12960183,lt),n.cyl(e,s-1.06,i,r*.85,.32,16775647,Pi);for(let[e,i,s]of[[385,389,96],[231,421,96],[182,367,96],[161,467,96],[262,313,108]]){n.box(e,s-.25,i,9,.48,13,Ae);for(let r=0;r<14;r++)n.box(e,s-.52,i+r*.76-4.94,7,.13,.44,7829621)}for(let e of[231,356]){let i=e===231?352.85:336.87;n.box(e,102,i,16,6,.42,Ae);for(let s=0;s<8;s++)n.box(e,100+s*.56,i-.23,14,.33,.14,7236710)}}function dd(n){let t=Me,e=new ve,i=new ve,s=new ve,r=new ve,o=new ve,l=new ve,a=[new ve,new ve,new ve],c=new ln,h=new ln;for(let S of t.floors)e.rect(S,-6,0,16777215,sd);for(let S of od)e.rect(S,0,.13,14341320,rr);e.rect(Ji,-5,0,12171186,Pe),r.rect(Ji,106,108,8355963),i.rect([207.8,126.7,209.5,176.5],0,108,12695205,Ht),o.box(268,22,127,120,44,.5,9485258,ar),e.box(268,44,127,121,1.3,1.75,Mn),e.box(268,1,127,121,2,1.75,Mn);for(let S of t.walls)i.rect(S,0,108,lr),i.rect([S[0]-.36,S[1]-.36,S[2]+.36,S[3]+.36],0,3.65,Ae),s.rect(S,0,30,lr),s.rect(S,30,30.55,10064778);for(let[S,x]of t.doors.entries())i.rect(x,94,108,lr),Wc(i,x,(y,I)=>{wx(y,I),S===9&&cd(y,I-2,10059362,1)}),S===9&&s.rect(x,0,30,10059362,Ht);for(let[S,x]of[...t.windows,t.slider].entries())i.rect(x,101,108,lr),Wc(i,x,(y,I)=>Tx(y,I,S===t.windows.length,S===5?-2:S===4||x[0]<441?1:-1)),Wc(s,x,(y,I)=>{y.box(0,1,0,I,2,4.9,Mn);for(let E of[-1,1])y.box(E*(I/2-.65),15,0,1.3,30,4.75,Mn);I>57&&y.box(-I*.16,14,0,1.8,28,3,Mn)});Nx(r,t);let f=[],d=[],u={active([S,x,y,I=0],E,C,{clear:B,light:X}={}){let P=new ve;E(P);let k=new ln,J=P.mesh(B?n.glass:n.solid);k.position.set(S,x,y),k.rotation.y=I,k.add(J),f.push({pivot:k,mesh:J,apply:Z=>C(Z,k),t:0,target:0,light:X})},effect(S,x){let y=new ve;S(y);let I=y.mesh(x?n.glass:n.solid);return I.visible=!1,d.push(I),I}};Px(e,l,t,u),Ix(e,o,a,u),hd(e,a[2],202.475,202,233.6,4.5,80,30,1),hd(e,a[2],100.35,100.95,171.6,4.5,80,30,0),Dx(e,u),Lx(e,u);for(let[S,x,y,I,E]of[[207.9,322,Le,45,!0],[207.9,249,Le],[207.9,218,Le],[202.69,321,-Le,45,!0],[442.5,211,-Le],[442.5,308,-Le],[442.5,337,-Le],[348,131.79,0],[88,100,0],[73.1,165,Le],[73.1,235,Le],[421,585.3,Math.PI],[373,585.3,Math.PI],[322,451.8,0],[299,451.8,0,45,!0],[188,497.1,0,45,!0],[253.6,457,-Le,45,!0]])u.active([S,I||14,x,y],C=>nl(C,0,0,0,0,E),()=>{},{light:!0});i.box(208.33,57,347,1,5,4.8,Ae,0,.4),i.box(208.92,57,347,.31,3.7,3.6,Oe,Ii,.15);let g=[[t.doors[0],0,1],[t.doors[1],1,-1,1],[t.doors[2],1,-1,1],[t.doors[3],1,-1,1],[t.doors[4],0,-1,1],[t.doors[5],0,-1,1],[t.doors[6],1,1,1],[t.doors[7],0,-1,1],[t.doors[8],1,-1],[t.windows[4],1,-1]].map(([S,x,y,I],E)=>{let[C,B,X,P]=S,k=P-B>X-C,J=(k?P-B:X-C)-2,[Z,ht]=k?[0,x?-1:1]:[x?-1:1,0],D=Math.atan2(-ht,Z),G=Math.atan2(Math.sin(Math.atan2(k?0:-y,k?y:0)-D),Math.cos(Math.atan2(k?0:-y,k?y:0)-D)),H=new ve;H.at(J/2,0,0,0,()=>{if(E<9)return cd(H,J,Ae,1,E===4);for(let j of[-1,1])H.box(j*(J-1.7)/2,50,0,1.7,100,2,Mn);for(let j of[1,30,99])H.box(0,j,0,J,2,2,Mn);for(let j of[-1,1])H.box(J/2-4,42,j*1.6,.9,14,1.2,Mn,0,.28)});let st=new ln,tt=H.mesh(n.solid);tt.userData.door=E,st.add(tt),st.position.set(k?(C+X)/2:x?X-1:C+1,0,k?x?P-1:B+1:(B+P)/2);let V=I?0:1;return st.rotation.y=D+G*V,h.add(st),{pivot:st,mesh:tt,rect:S,t:V,target:V,apply:j=>st.rotation.y=D+G*j}});for(let S of f)S.mesh.userData.door=g.length,g.push(S);let _=r.mesh(n.solid);h.add(_,i.mesh(n.solid),l.mesh(n.solid));let m=s.mesh(n.solid),p=a.map(S=>S.mesh(n.solid)),v=document.createElement("canvas");v.width=v.height=768;let T=v.getContext("2d");for(let[S,x,y]of[[16,7,.25],[4,3,.18]]){let I=document.createElement("canvas");I.width=I.height=768;let E=I.getContext("2d");E.fillStyle="#382c20";for(let[C,B,X,P]of[...t.floors,Ji])E.fillRect(C+127+x,B+42+x,X-C+1,P-B+1);T.filter="blur("+S+"px)",T.globalAlpha=y,T.drawImage(I,0,0)}let b=new je(new Cn(768,768),new Vi({map:new ni(v),transparent:!0,depthWrite:!1}));b.rotation.x=-Le,b.position.set(257,-6.2,342),c.add(b),c.add(e.mesh(n.solid),h,m,o.mesh(n.glass),...p,...f.map(S=>S.pivot),...d);let A=n.shader({},{highlight:{value:.4}});return{scene:c,roof:_,doors:{toggle(S){if(g[S].light)return"light";g[S].target=1-g[S].target},leaves:g.map(S=>S.mesh),light:S=>!!g[S].light,hover(S){g.forEach((x,y)=>x.mesh.material=y===S?A:n.solid)},step(S){let x=!1;for(let y of g)y.t!==y.target&&(y.t=y.target?Math.min(1,y.t+S*1.8):Math.max(0,y.t-S*1.8),y.apply(y.t*y.t*(3-2*y.t)),x=!0);return x},shut:()=>g.filter(S=>S.rect&&!S.target).map(S=>S.rect)},mirrorMeshes:p,view(S,x){let y=S&&!x;m.visible=y,h.visible=!y,_.visible=!S,b.visible=S,p.forEach(I=>I.visible=!y)}}}var cr=[{name:"Flax & oak",sofa:13878701,wood:9659457,accent:10702899,second:6716002,base:14996922,ink:5063991},{name:"Chalk & ash",sofa:15657437,wood:12689270,accent:9933434,second:12497052,base:15130575,ink:7758668},{name:"Jade & spice",sofa:1335386,wood:8931881,accent:12337958,second:15114556,base:15849379,ink:2113342},{name:"Clay & walnut",sofa:11624001,wood:6635563,accent:15248462,second:4413251,base:14730902,ink:5453354},{name:"Harbor blue",sofa:3691122,wood:11107413,accent:12084557,second:10266794,base:15392976,ink:3161427}],jt={};function Qt(n,t,e,i){let[s,r,o]=i||qe[n];jt[n]={id:n,name:t,group:e,w:s,d:r,h:o,measured:!!qe[n]}}Qt("andes","Andes sofa","Sofas");Qt("tiffany","Tiffany sofa","Sofas");Qt("koala","Wanda sectional","Sofas");Qt("wanda","Wanda sofa","Sofas",[qe.koala[0],39,qe.koala[2]]);Qt("daybed","Kaliko daybed","Sofas");Qt("penn","Penn lounge chair","Seats");Qt("eames","Eames lounge chair","Seats",[33,33,37]);Qt("ottoman","Eames ottoman","Seats",[26,21,17]);Qt("chair","Canteen chair","Seats");Qt("bench","Bamboo bench","Seats");Qt("pouf","Pleated ottoman","Seats",[23,23,16]);Qt("stool","Aalto counter stool","Seats",[17,17,26]);Qt("chaise","Juniper chaise","Seats",[39,60,33.5]);Qt("dogbed","Dog bed","Seats",[48,26,12]);Qt("coffee","Coffee table","Tables");Qt("side","Mae Bean table","Tables");Qt("night","Round nightstand","Tables");Qt("round","Travertine drum","Tables",[32,32,15]);Qt("listerby","LISTERBY round table","Tables",[35.4,35.4,14.6]);Qt("airy","Light coffee table","Tables",[47.2,23.6,14.2]);Qt("table","Dining table","Tables");Qt("bistro","Pedestal table","Tables",[37,37,29]);Qt("desk","Writing desk","Tables");Qt("ledge","Sofa-back shelf","Tables",[96,4.8,30]);Qt("bed","Sadie king + Casper","Beds");Qt("double","Upholstered double","Beds",[57,79,39]);Qt("queen","Upholstered queen","Beds",[62,82,42]);Qt("tv","Amelia + 65\u2033 Frame TV","Storage");Qt("console","Amelia credenza","Storage",qe.tv);Qt("walltv","Frame 85\u2033 on the wall","Storage",[75,2.2,47]);Qt("easeltv","Frame 65\u2033 on an easel","Storage",[52,17,59]);Qt("books","BILLY bookcase","Storage");Qt("dresser","Akina dresser","Storage");Qt("dressertv","Akina + 65\u2033 TV","Storage",qe.dresser);Qt("shoe","BISSA cabinet","Storage");Qt("plant","Bird of paradise","Objects",[17,17,65]);Qt("cactus","San Pedro cactus","Objects",[15,15,58]);Qt("olive","Olive tree","Objects",[22,22,68]);Qt("lamp","Opal floor lamp","Objects",[15,15,63]);Qt("arc","Arc floor lamp","Objects",[15,15,82]);Qt("tripod","Tripod floor lamp","Objects",[20,20,60]);Qt("lantern","Paper lantern","Objects",[16,16,36]);Qt("column","Paper column lamp","Objects",[10,10,56]);Qt("grashoppa","Gr\xE4shoppa floor lamp","Objects",[15,15,49.2]);Qt("rug","Woven rug","Rugs",[102,80,.36]);Qt("runner","Hall runner","Rugs",[29,89,.32]);Qt("smallrug","Kilim","Rugs",[70,50,.32]);var to=["Two","Minimal","Eclectic","Live & work","Unfurnished","One","Three","Four"],sl=["Tuvstarr","Sudden shower","Medusae","Kajikazawa","Rhinoceros","Skeleton spectre","Concentric circles","Almond blossom","Luchador rojo","Luchador turquesa","Luchador rosa","Impression, sunrise","Adulthood","Birch forest","Surprised!","Crow and blossom","Cystoseira","Pearl earring","La Goulue","Strolling","Supremus 55","La Grande Jatte","American flamingo","Castle and sun"],Ki=[["Living \xB7 pier",441.65,337.3,-90,36,27,60],["Living \xB7 north",352.5,132.7,0,27,40,60],["Living \xB7 windows",441.65,210.8,-90,14,18,60],["Living \xB7 media",208.78,229,90,56,31,60],["Hall",208.78,371,90,34,43,60],["Entry",162,498,0,40,32,60],["Primary \xB7 bed",74,175,90,53,34,60],["Primary \xB7 dresser",201.83,171,-90,34,41,60],["Primary \xB7 south",117,252.72,180,41,32,60],["Second \xB7 bed",381,584.37,180,49,32,60],["Second \xB7 east",441.65,556,-90,27,36,60],["Second \xB7 north",361,452.7,0,39,27,60],["Hall \xB7 left",208.78,360.6,90,15,15,60],["Hall \xB7 middle",208.78,383.6,90,15,15,60],["Hall \xB7 right",208.78,406.6,90,15,15,60],["Kitchen \xB7 by the fridge",276.35,402.25,180,26,32,60],["Living \xB7 over the TV",208.78,229,90,56,31,76],["Second \xB7 by the door",285.8,506.97,180,24,30,60],["Shoe nook \xB7 back",149.9,584.37,180,20,27,60],["Shoe nook \xB7 left",127.98,559,90,16,21,60],["Shoe nook \xB7 right",171.85,559,-90,16,21,60],["Entry \xB7 by the laundry",252.67,521,-90,24,30,60],["Primary bath \xB7 north",129.65,331.3,0,32,28,60],["Primary bath \xB7 east",201.85,366,-90,24,24,60],["Hall bath \xB7 south",158.25,490.97,180,42,28,60],["Hall bath \xB7 over the toilet",128.4,415.6,0,16,22,60],["Primary bath \xB7 over the toilet",119.5,408.67,180,16,20,60],["Balcony",209.5,151.6,90,24,32,60]],mi=[{name:"Living room",point:[246,372,307,207]},{name:"Kitchen",point:[315,385,419,404]},{name:"Window corner",point:[345,165,425,133]},{name:"Primary bedroom",point:[180,246,114,163]},{name:"Walk-in closet",point:[142,294,86,282]},{name:"Primary bath",point:[174,350,132,403]},{name:"Second bedroom",point:[289,479,407,533]},{name:"Hall bath",point:[180,469,114,444]},{name:"Entry",point:[166,524,239,505]},{name:"Hall",point:[231,468,230,300]},{name:"Balcony",point:[311,148,252,224]}];function Bn(n,t){return t>495&&n<257?8:n<205?t>412?7:t>328?5:t>256&&n<157?4:3:t>449&&n>256?6:t>402&&n<298?9:t>345&&n>=298?1:t<179&&n<330?10:t<204&&n>=330?2:0}var rl=[["bed",114.5,175,90],["night",85,124],["night",85,226],["dressertv",192.5,173,-90],["column",196.5,106],["rug",132,175,90],["daybed",381,568,180],["desk",368,463.5],["chair",368,486,180],["smallrug",377,530],["bench",149.8,564.1,180]],fd=[["table",397,243,90,!0],...[-1,1].flatMap(n=>[228,258].map(t=>["chair",397+n*24,t,-90*n])),["chair",397,284,180]],pd=[["desk",402.5,118.5],["chair",402.5,141,180],["lamp",434.5,114],["cactus",366,142],["penn",424,190,-90],["pouf",395,190]],md=[["daybed",248.5,161,180],["plant",218.5,136],["queen",381,544,180],["night",336,575],["night",426,575]],Ux=[["rug",273,235,90],["tv",217.6,229,90],["listerby",256,262],["koala",295,247,-90,!0],["lamp",215.5,189],...fd,...pd.filter(([n])=>!["penn","pouf","cactus"].includes(n)),["arc",433,336],["plant",415,337],["stool",344,348],["stool",368,348],["olive",427,186],...md,...rl.filter(([n])=>!["daybed","desk","chair","smallrug","rug"].includes(n))],Fx=[["tiffany",325,266,180],["smallrug",327,225],["round",322,222],["plant",428,146],["console",217.6,227,90],["bistro",399,301],["chair",369,301,90],["chair",429,301,-90],["bed",114.5,175,90],["side",86,122],["double",378,544.5,180],["dresser",367,461.6]],Ox=[["rug",280,234,90],["console",217.6,229,90],["koala",295,252,-90],["round",244,235],["pouf",246,301],["lamp",220,191],["plant",432,118],["plant",221,389],["penn",395,149,-25],["smallrug",399,171,90],["side",425,176],["books",276,397,180],["runner",231,441],...fd,...rl.filter(([n])=>n!=="column"),["plant",188,116],["pouf",422,539]],Bx=[["desk",430.6,166,-90],["chair",405,166,90],["plant",389,117],["books",364,138],["rug",285,244],["andes",282,262,180],["coffee",290,220],["lamp",217,193],["penn",231,221,60],["bistro",397,273],["chair",367,273,90],["chair",427,273,-90],["books",277,397,180],...rl],gd=[["rug",386,266],["koala",386,318,180,!0],["easeltv",386,218],["ledge",386,355,180],...pd.filter(([n])=>!["penn","pouf","cactus"].includes(n)),["olive",427,186],["listerby",368,276],["table",267.25,217.4,90],...[201.4,233.4].flatMap(n=>[["chair",243.25,n,90],["chair",291.25,n,-90]]),["chair",267.25,258.4,180],["tripod",218,191.5],...md,...rl.filter(([n])=>!["daybed","desk","chair","smallrug","rug"].includes(n))],xd=[...gd.filter(([n])=>!["rug","koala","easeltv","ledge","listerby","dogbed","tripod","olive"].includes(n)),["walltv",208.9,229,90],["rug",375,229,90],["wanda",420,229,-90],["airy",362,229,90],["chaise",406,300,-90],["penn",350,302,155],["stool",344,348],["stool",368,348],["arc",433,336],["plant",415,337]],zx=[...xd.filter(([n])=>!["walltv","penn","rug","airy"].includes(n)).map(([n,t,...e])=>["table","chair"].includes(n)&&t<300?[n,t-9.25,...e]:[n,t,...e]),["easeltv",309,229,90],["rug",381,229,90],["listerby",359,229]],kx=[Ux,Fx,Ox,Bx,[],gd,xd,zx],il=[[27,15],[15,0],[11,11],[10,12],[17,13],[5,14],[21,18],[22,19],[23,20],[24,21],[25,22],[26,23],[0,6],[1,1],[2,2],[12,8],[13,9],[14,10],[6,3],[8,7],[9,4]],Gx=[[...il,[16,5]],[[3,1],[6,0],[9,5]],[[0,4],[1,5],[2,3],[3,2],[4,0],[5,5],[6,1],[8,2],[9,0],[10,3],[11,2]],[[0,5],[2,4],[4,3],[6,2],[9,5]],[],[...il,[3,5]],il,[...il,[3,5]]];function qc(n){return{palette:[0,1,2,3,0,4,4,4][n],items:kx[n].map(([t,e,i,s=0,r])=>({id:t,x:e,z:i,a:s,...r&&{flip:r}})),art:Object.fromEntries(Gx[n])}}var Vx=`
uniform sampler2D source,depthMap;
uniform mat4 inv;
uniform vec2 size;
uniform float perspective;
varying vec2 uv2d;
vec3 unproject(vec2 uv){
  float z=texture2D(depthMap,uv).x;
  vec4 point=inv*vec4(uv*2.-1.,z*2.-1.,1.);
  return point.xyz/point.w;
}
void main(){
  vec3 p=unproject(uv2d);
  if(-p.z>2500.){gl_FragColor=vec4(1.);return;}
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 n=normalize(cross(dx,dy));
  float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283;
  vec2 d=vec2(cos(angle),sin(angle));
  float radius=min(90.,6.*size.y/inv[1][1]/mix(1.,-p.z,perspective));
  float occ=0.;
  for(int i=0;i<12;i++){
    float v=(float(i)+1.)/12.;
    vec2 delta=d*(1.5+radius*v*v)/size;
    vec3 b=unproject(uv2d+delta)-p;
    float dist=length(b);
    occ+=max(0.,(dot(n,b)-.065)/(dist+.001)-.08)/(1.+dist*dist*.031);
    d=mat2(-.7374,-.6755,.6755,-.7374)*d;
  }
  gl_FragColor=vec4(1.-min(.58,occ*.143),0.,0.,1.);
}`,Hx=`
uniform sampler2D source,shade;
uniform vec2 size;
varying vec2 uv2d;
void main(){
  vec3 c=texture2D(source,uv2d).rgb;
  vec2 dx=vec2(1.33,0.)/size,dy=vec2(0.,1.33)/size;
  float center=texture2D(shade,uv2d).r;
  float a=texture2D(shade,uv2d+dx).r+texture2D(shade,uv2d-dx).r;
  float b=texture2D(shade,uv2d+dy).r+texture2D(shade,uv2d-dy).r;
  float occ=(a+b+3.*center)/7.;
  gl_FragColor=vec4(c*occ,1.);
}`;async function _d(n){let t=new Ka({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=await id(t),i=e.shadow.getContext("2d");i.fillStyle="#fff",i.fillRect(0,0,1024,1024);let s=new cs,r=dd(e),o=new gn(64,1,.65,6e3),l=new Yi(-1,1,1,-1,1,3600);s.add(r.scene,e.sky);let a=new rn(1,1,{depthTexture:new Wn(1,1,On),samples:Math.min(4,t.capabilities.maxSamples)}),c=new rn(640,640),h=new gn,f=new Yi(-330,330,300,-300,1,1300),d=new rn(1536,1536,{depthTexture:new Wn(1536,1536)}),u=new Vi({side:Pn}),g=!0;function _(){let E=oe(258,46,340);f.position.copy(E).add(oe(1,.36,-.3).normalize().multiplyScalar(650)),f.lookAt(E),f.updateMatrixWorld(),e.uniforms.shadowMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r.view(!1);let C=s.children.filter(B=>B.userData.ignoreSun&&B.visible);C.forEach(B=>B.visible=!1),r.roof.visible=!1,e.sky.visible=!1,s.overrideMaterial=u,t.setRenderTarget(d),t.render(s,f),s.overrideMaterial=null,e.uniforms.shadowDepth.value=d.depthTexture,e.uniforms.direct.value=1,r.roof.visible=!0,C.forEach(B=>B.visible=!0),g=!1}let m=new rn(1,1,{depthBuffer:!1}),p=new cs,v=new cs,T=new Yi(-1,1,1,-1,0,1),b={source:{value:a.texture},shade:{value:m.texture},depthMap:{value:a.depthTexture},size:{value:new Dt},inv:{value:new re},perspective:{value:1}};p.add(new je(new Cn(2,2),new _n({vertexShader:"varying vec2 uv2d;void main(){uv2d=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Vx,uniforms:b,depthTest:!1,depthWrite:!1}))),v.add(new je(new Cn(2,2),new _n({vertexShader:"varying vec2 uv2d;void main(){uv2d=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Hx,uniforms:b,depthTest:!1,depthWrite:!1})));function A(E,C,B){t.setSize(Math.round(E*B),Math.round(C*B),!1),t.getDrawingBufferSize(b.size.value),a.setSize(b.size.value.x,b.size.value.y),m.setSize(a.width,a.height),o.aspect=E/C,o.updateProjectionMatrix()}let S=[{k:"x",wall:202,s:1,at:[202,44.5,233.6],in:(E,C)=>Bn(E,C)===3},{k:"z",wall:100.95,s:-1,at:[171.6,44.5,100.95],in:(E,C)=>Bn(E,C)===3},{k:"z",wall:408.57,s:1,at:[172,60,408.57],in:(E,C)=>E<=223&&C>=300&&C<=412},{k:"z",wall:415.69,s:-1,at:[172,60,415.69],in:(E,C)=>E<=223&&C>412&&C<=498}];function x(){e.uniforms.mirrorActive.value=0;let E=o.position,C=S.find(D=>D.in(E.x,E.z)&&(D.wall-E[D.k])*D.s>=1&&o.getWorldDirection(oe()).dot(oe(...D.at).sub(E).normalize())>=.2);if(!C)return;h.copy(o);let B=o.getWorldDirection(oe());B[C.k]*=-1,h.position[C.k]=2*C.wall-E[C.k],h.lookAt(B.add(h.position)),h.updateMatrixWorld();let X=oe();X[C.k]=-C.s;let P=new An(X,C.s*C.wall).applyMatrix4(h.matrixWorldInverse),k=new Ne(...P.normal,P.constant),J=h.projectionMatrix,Z=J.elements,ht=new Ne(Math.sign(k.x)/Z[0],Math.sign(k.y)/Z[5],-1,(1+Z[10])/Z[14]);k.multiplyScalar(2/k.dot(ht)),Z[2]=k.x,Z[6]=k.y,Z[10]=k.z+1,Z[14]=k.w,e.uniforms.mirrorMatrix.value.multiplyMatrices(J,h.matrixWorldInverse),e.uniforms.mirror.value=null,r.mirrorMeshes.forEach(D=>D.visible=!1),t.setRenderTarget(c),t.render(s,h),r.mirrorMeshes.forEach(D=>D.visible=!0),e.uniforms.mirror.value=c.texture,e.uniforms.mirrorPlane.value.set(+(C.k==="x"),0,+(C.k==="z"),C.wall),e.uniforms.mirrorActive.value=1}let y=!1;function I(E){g&&_();let C=E?l:o;r.view(E,y),e.uniforms.cutaway.value=E&&!y?1:0,e.sky.visible=!E,e.uniforms.plan.value=E?1:0,t.setClearColor(E?16119025:14016490),E||x(),t.setRenderTarget(a),t.render(s,C),t.setRenderTarget(m),b.inv.value.copy(C.projectionMatrixInverse),b.perspective.value=E?0:1,t.render(p,T),t.setRenderTarget(null),t.render(v,T)}return{gpu:t,scene:s,walk:o,plan:l,f:e,draw:I,resize:A,doors:r.doors,setWalls(E){y=E},relight(){g=!0}}}var ol=Object.assign(new Image,{src:"prints.jpg"});function vd(n){let t=()=>{n.art.getContext("2d").drawImage(ol,0,0,n.art.width,n.art.height),n.uniforms.prints.value.needsUpdate=!0};ol.complete&&ol.naturalWidth?t():ol.addEventListener("load",t,{once:!0})}var eo=Object.assign(new Image,{src:"tv-art.jpg"}),$c=3,Yc=[];function al(n){if(Yc[n])return Yc[n];let t=document.createElement("canvas");t.width=1280,t.height=720;let e=t.getContext("2d");if(!eo.complete||!eo.naturalWidth)return e.fillStyle="#1b1d1e",e.fillRect(0,0,1280,720),t;let i=eo.naturalHeight/$c;return e.drawImage(eo,0,n*i,eo.naturalWidth,i,0,0,1280,720),Yc[n]=t}var Zc=[["$ ","#7fd88f","claude"],["> ","#d7a86e","make the Wanda a proper guest bed"],["  ","#8a8f98","Reading src/studio/furnish.js"],["  ","#8a8f98","Editing wandaParts()"],["","#c4c8cf","function wandaParts(o, p) {"],["","#c4c8cf","  const { w, d } = catalog.koala,"],["","#c4c8cf","    back = -d / 2,"],["","#7fb4e8","    topper = new Batch()"],["","#c4c8cf","  topper.box(0, -0.45, cz, 89.5, 10.9, deep,"],["","#e6c07b","    0xc9b597, CLOTH, 1.4)"],["","#c4c8cf","  duvet(topper, -s, -24, 44.4, z0, z1, 5)"],["","#c4c8cf","  for (const z of [cz - 13, cz + 13])"],["","#c4c8cf","    cushion(topper, s * 34.5, 7.6, z, 17)"],["","#c4c8cf","}"],["$ ","#7fd88f","npm run build && npm test"],["  ","#7fd88f","# pass 15"],["  ","#7fd88f","# fail 0"],["$ ","#7fd88f","git push origin main"],["  ","#8a8f98","main -> main"],["$ ","#7fd88f","sh build/deploy.sh"],["  ","#8a8f98","Deploy is live"]];function Jc(n,t){let e=n.getContext("2d");if(!t){let o=e.createLinearGradient(0,0,1024,640);o.addColorStop(0,"#2b4a6f"),o.addColorStop(.55,"#c0708a"),o.addColorStop(1,"#f0b37c"),e.fillStyle=o,e.fillRect(0,0,1024,640),e.fillStyle="#ffffffcc",e.fillRect(0,0,1024,20),e.fillStyle="#222",e.font="600 13px -apple-system, Helvetica, sans-serif",e.fillText("  Safari   File   Edit   View   History   Bookmarks   Window   Help",16,15),e.fillText("Wed 11:24 PM",920,15),e.fillStyle="#f2f2f4",e.fillRect(70,44,884,560),e.fillStyle="#e3e3e6",e.fillRect(70,44,884,44),["#ff5f57","#febc2e","#28c840"].forEach((a,c)=>{e.fillStyle=a,e.beginPath(),e.arc(92+c*18,66,6,0,Math.PI*2),e.fill()}),e.fillStyle="#fff",e.fillRect(330,54,360,24),e.fillStyle="#555",e.font="13px -apple-system, Helvetica, sans-serif",e.fillText("example.com/homes",432,71),e.fillStyle="#fff",e.fillRect(70,88,884,516),e.fillStyle="#1f2a24",e.font="700 26px Georgia, serif",e.fillText("Homes",110,136);let l=["#c9a27a","#8fa79a","#b87d62","#a3b4c8","#d6c29a","#7e8f73"];for(let a=0;a<6;a++){let c=110+a%3*272,h=160+Math.floor(a/3)*214;e.fillStyle=l[a],e.fillRect(c,h,250,130),e.fillStyle="#ffffff55",e.fillRect(c+30,h+50,90,80),e.fillStyle="#26302b",e.font="600 15px -apple-system, Helvetica, sans-serif",e.fillText(["Garden 2BR","Corner flat","Park view","Old mill loft","Lakeside","Top floor"][a],c,h+156),e.fillStyle="#7a807c",e.font="13px -apple-system, Helvetica, sans-serif",e.fillText("$"+(3200+a*175).toLocaleString()+" / mo \xB7 2 bd \xB7 1 ba",c,h+178)}}let i=640;e.fillStyle="#16181d",e.fillRect(0,i,1024,640),e.fillStyle="#2a2d34",e.fillRect(0,i,1024,34),["#ff5f57","#febc2e","#28c840"].forEach((o,l)=>{e.fillStyle=o,e.beginPath(),e.arc(22+l*20,i+17,7,0,Math.PI*2),e.fill()}),e.fillStyle="#9aa0a8",e.font="15px Menlo, monospace",e.fillText("studio \u2014 zsh",430,i+22);let s=t%(Zc.length+6),r=Zc.slice(0,Math.min(s,Zc.length)).slice(-20);e.font="21px Menlo, Consolas, monospace",r.forEach(([o,l,a],c)=>{e.fillStyle="#7fd88f",e.fillText(o,24,i+72+c*28),e.fillStyle=l,e.fillText(a,24+e.measureText(o).width,i+72+c*28)}),e.fillStyle="#e8e8e8",e.fillRect(24,i+56+r.length*28,12,22)}var hl=Math.PI/180,ll=9.3,ys=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),yd=(n,t,e)=>Math.max(t,Math.min(e,n));function cl(n,t,e,i,s,r=0){let o=Math.cos(r*hl),l=Math.sin(r*hl);return{x:n,z:t,w:e/2,d:i/2,h:s,c:o,s:l,spanX:(Math.abs(o*e)+Math.abs(l*i))/2,spanZ:(Math.abs(l*e)+Math.abs(o*i))/2}}var ul=([n,t,e,i,s])=>cl((n+e)/2,(t+i)/2,e-n,i-t,s),Sd=ld(Me).map(ul),Wx=[...Me.floors,Ji],Xx=[...Me.doors,Me.windows[4]].map(([n,t,e,i])=>i-t>e-n?ul([n-13,t,e+13,i,90]):ul([n,t-13,e,i+13,90]));function Ms(n){let{id:t,x:e,z:i,a:s}=n,{w:r,d:o,h:l}=jt[t];if(t==="koala"){let a=Math.cos(s*hl),c=Math.sin(s*hl),h=(n.flip?-1:1)*(r-35.5)/2;return[cl(e-c*15,i-a*15,r,39,l,s),cl(e+a*h+c*19.5,i-c*h+a*19.5,35.5,30,l,s)]}return[cl(e,i,r,o,t==="bed"?23:t==="tv"?56:l,s)]}function jc(n){return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([t,e])=>({x:n.x+t*n.w*n.c+e*n.d*n.s,z:n.z-t*n.w*n.s+e*n.d*n.c}))}function Md(n,t,e,i){return Math.abs(e*n.c-i*n.s)>=n.w+Math.abs(n.c*t.c+n.s*t.s)*t.w+Math.abs(n.c*t.s-n.s*t.c)*t.d-.001}function Kc(n,t){let e=t.x-n.x,i=t.z-n.z,s=(r,o)=>Math.abs(e*r.s+i*r.c)>=r.d+Math.abs(r.c*o.s-r.s*o.c)*o.w+Math.abs(r.c*o.c+r.s*o.s)*o.d-.001;return!Md(n,t,e,i)&&!Md(t,n,e,i)&&!s(n,t)&&!s(t,n)}var wd=(n,t)=>Wx.some(([e,i,s,r])=>n>=e&&n<=s&&t>=i&&t<=r);function Qc(n,t,e=-1){for(let i of Ms(n)){if(!jc(i).every(s=>wd(s.x,s.z))||Sd.some(s=>Kc(i,s)))return"Wall or fixture";if(i.h>1&&Xx.some(s=>Kc(i,s)))return"Keep the doorway clear";for(let s=0;s<t.length;s++){if(s===e)continue;let r=t[s];if(jt[r.id].h<1!=i.h<1)continue;let o=[n.id,r.id];if(!(o.includes("chair")&&o.some(l=>jt[l].group==="Tables"))&&Ms(r).some(l=>Kc(i,l)))return jt[r.id].name}}return""}function th(n,t,e=-1,i=108,s=null){for(let r=0;r<=i;r+=3){let o=Math.ceil(Math.max(1,r*1.65));for(let l=0;l<o;l++){let a=l*Math.PI*2/o,c={...n,x:Math.round(n.x+Math.cos(a)*r),z:Math.round(n.z+Math.sin(a)*r)};if((s==null||s===Bn(c.x,c.z))&&!Qc(c,t,e))return c}}}function bd(n,t,e,i,s){let r=t-n.x,o=e-n.z;if(Math.abs(r)>=n.spanX+i||Math.abs(o)>=n.spanZ+i)return!1;let l=r*n.c-o*n.s,a=r*n.s+o*n.c,c=l-yd(l,-n.w,n.w),h=a-yd(a,-n.d,n.d),f=c*c+h*h;if(f>=i*i-1e-5)return!1;if(s&&f>1e-6){let d=i/Math.sqrt(f)-1;s.x+=(c*n.c+h*n.s)*d,s.z+=(h*n.c-c*n.s)*d}return!0}function eh(n,t=[]){let e=n.flatMap(Ms).filter(m=>m.h>1),i=[...Sd,...t.map(m=>ul([...m,92])),...e],s=new Map,r=(m,p)=>(m>>5)*64+(p>>5);for(let m of i)for(let p=m.x-m.spanX-12>>5;p<=m.x+m.spanX+12>>5;p++)for(let v=m.z-m.spanZ-12>>5;v<=m.z+m.spanZ+12>>5;v++){let T=p*64+v;s.has(T)||s.set(T,[]),s.get(T).push(m)}function o(m,p,v=ll,T=0){if(!wd(m,p))return!1;for(let b of s.get(r(m,p))||[])if(b.h>=T&&bd(b,m,p,v))return!1;return!0}function l(m,p,v=ll){if(o(m,p,v))return{x:m,z:p};for(let T=1;T<170;T+=1.5)for(let b=0;b<T*3;b++){let A=b*2*Math.PI/(T*3),S=m+T*Math.cos(A),x=p+T*Math.sin(A);if(o(S,x,v))return{x:S,z:x}}return{x:231,z:474}}function a(m,p,v){let T=Math.max(1,Math.ceil(Math.hypot(p,v)/3));for(let b=0;b<T;b++){let A={x:m.x+p/T,z:m.z+v/T};for(let S=0;S<3;S++){let x=!1;for(let y of s.get(r(A.x,A.z))||[])bd(y,A.x,A.z,ll,A)&&(x=!0);if(!x)break}o(A.x,A.z,ll-.001)&&(m.x=A.x,m.z=A.z)}}function c(m,p){let v=Math.ceil(ys(m,p)/1.7);for(let T=1;T<v;T++)if(!o(m.x+(p.x-m.x)*T/v,m.z+(p.z-m.z)*T/v))return!1;return!0}let h=160,f=3,d=(m,p)=>Math.round(m/f)+h*Math.round(p/f),u=m=>({x:m%h*f,z:Math.floor(m/h)*f}),g;function _(m,p){if(!o(p.x,p.z))return[];if(c(m,p))return[p];if(!g){g=new Uint8Array(h*202);for(let E=0;E<g.length;E++){let C=u(E);g[E]=+o(C.x,C.z)}}let v=new Int32Array(g.length),T=new Int32Array(g.length),b=0,A=0,S=d(m.x,m.z);for(let E=-2;E<=2;E++)for(let C=-2;C<=2;C++){let B=S+E+C*h;g[B]&&c(m,u(B))&&(T[b++]=B,v[B]=-1)}for(let E=0;E<b;E++){let C=T[E];if(ys(u(C),p)<6&&c(u(C),p)){A=C;break}for(let B of[-1,1,h,-h]){let X=C+B;g[X]&&!v[X]&&(T[b++]=X,v[X]=C)}}if(!A)return[];let x=[p];for(let E=A;E>0;E=v[E])x.push(u(E));let y=m,I=[];for(let E=x.length-1;E>=0;){let C=0;for(;C<E&&!c(y,x[C]);)C++;I.push(x[C]),y=x[C],E=C-1}return I}return{free:o,nearest:l,move:a,path:_,clear:c}}var on=2*Math.PI,gi=15722199,Ts=6318667;function Ni(n,t,e,i,s,r=1,o=1,l=Ht){for(let a of[-1,1])for(let c of[-1,1]){let h=t/2-r-1.3,f=e/2-r-1.3;n.rod([(h+o)*a,.1,(f+o)*c],[h*a,i,f*c],r*.72,s,l,r)}}function Je(n,t,e,i,s,r,o,l,a=0,c=0,h=0,f=!1){n.box(t,e,i,s,r,o,l,f?kc:zt,Math.min(2.6,o*.44,r*.43),c,a,h,(d,u)=>{let g=r>o?"z":"y",_=g==="z"?d.y/r:d.z/o,m=d.x/s,p=1-Math.min(1,4*m*m+4*_*_);d[g]+=u[g]*p*.94,u.x+=m*.14,u[g==="z"?"y":"z"]+=_*.19,d.y+=Math.sin(m*10)*.08,u.normalize()})}function Qi(n,t,e,i,s,r,o,l=0){Je(n,t,e,i,s,s*.94,s*.39,r,-.28,l,o,r===gi)}function qx(n,t,e,i){let s=new Hi([oe(-12,19.85,0),oe(-7,19.84,0),oe(-5.4,21,0),oe(-4.8,24.8,0),oe(-3.6,25.94,0),oe(-.7,25.92,0),oe(.7,24.9,0),oe(.96,21,0),oe(1.3,14,0),oe(1.4,9,0)]);function r(h,f){let d=s.getPointAt(f),u=Math.sin(16*h+f*3)*.44+.26*Math.sin(32*h-f*3);return d.z=e+(h-.5)*14+Math.cos(5*f)*.79,d.x+=t+.27+u*Math.min(1,2*f),d.y+=.21+u*.61+Math.sin(h*7)*f*f,d}let o=new Cn(1,1,24,30),{position:l,uv:a}=o.attributes;for(let h=0;h<l.count;h++){let f=r(a.getX(h),a.getY(h));l.setXYZ(h,f.x,f.y,f.z)}let c=i===cr[2]?i.accent:i.base;o.computeVertexNormals(),n.add(o,new re,c,zt);for(let h=0;h<32;h++){let f=r(h/31,1);n.rod(f.toArray(),[f.x+.04,f.y-1.6-Math.sin(h*4)*.33,f.z+.14],.1,c,zt,.06,5)}for(let h of[.878,.897,.948]){let f=Array.from({length:19},(d,u)=>r(u/18,h).toArray());n.tube(f,.087,i.ink,zt)}}function Yx(n,t,e){let{w:i,d:s,h:r,id:o}=jt[t.id],l=o==="tiffany"?6:4.7,a=-s/2,c=o==="koala"||o==="wanda",h=c?Ts:e.sofa,f=c?39:s,d=a+f/2,u=o==="tiffany"?3:2,g=(i-2*l)/u;n.at(0,0,d,0,()=>Ni(n,i-2,f-1,6,Ie(e.wood,.63),1.6,0)),n.box(0,9,d,i-.5,8.6,f-.6,Ie(h,.9),zt,1.6),n.box(0,17,a+4,i-.4,23,7.8,h,zt,1.3);for(let _ of[-1,1])n.box(_*(i-l)*.5,15,d,l,20.5,f-.4,h,zt,1.4),n.box(_*(i-l)*.5,23.8,d,l+.05,2.9,f-.26,h,zt,1.2);for(let _=0;_<u;_++){let m=o==="koala"&&_===(t.flip?0:1),p=m?30:0,v=g*(_-(u-1)*.5);if(m){let T=(t.flip?-1:1)*(i-35.5)/2;n.box(T,8.9,a+f+14.7,35.5,8.6,30,h,zt,1.1),n.at(T,0,a+f+15,0,()=>Ni(n,32,30,5,e.ink)),Je(n,T,15.55,a+f+p/2,35.4,5.6,p-.18,h)}Je(n,v,15.55,d+4,g-.23,5.6,f-8-.4,h),Je(n,v,17.5+(r-17.5)/2,a+11,g-.16,r-17.4,9,h,-.16)}o!=="tiffany"&&!c&&qx(n,i/2,a+29,e),o!=="koala"&&Cd(n,i,a,e)}function Cd(n,t,e,i){Qi(n,14-t/2,24.9,e+19,15,i.accent,.16,.28),Qi(n,t/2-15,25.2,e+19,16,i.second,-.22,-.31),Qi(n,t/2-25,23,e+23,12,gi,.28,-.15)}var ih={slide:30,seat:18.4};function Zx(n,t,e,i,s,r,o,l){let c=u=>u<1.4*Math.PI/2?[1.4*Math.sin(u/1.4),1.4*(1-Math.cos(u/1.4))]:[1.4,1.4+u-1.4*Math.PI/2],h=new Cn(1,1,40,30),{position:f,uv:d}=h.attributes;for(let u=0;u<f.count;u++){let g=e+d.getX(u)*(i-e),_=s+.3+(1-d.getY(u))*(r+7-s),[m,p]=c(Math.max(0,g-i)),[v,T]=c(Math.max(0,_-r)),b=Math.min(1,Math.max(p,T)/6),A=Math.sin((Math.PI*Math.min(g,i)-e*Math.PI)/(i-e))**.6*Math.sin(Math.PI*(Math.min(_,r)-s)/(r-s))**.6;f.setXYZ(u,t*(Math.min(g,i)+m+.35*Math.sin(_*.7)*b),o+.9+1.7*A+.12*Math.sin(g*.45+_*.3)-Math.max(p,T),Math.min(_,r)+v+.35*Math.sin(g*.6)*b)}t<0&&h.index.array.reverse(),h.computeVertexNormals(),n.add(h,new re,l,zt)}function $x(n,t){let{w:e,d:i}=jt.koala,s=Ts,r=n.flip?-1:1,o=-i/2,l=o+39,a=-r*35.5/2,c=new ve,h=new ve,f=new ve;c.box(a,9,l-15.5,63.3,8.6,30,Ie(s,.9),zt,1.1),Je(c,a,15.4,l-15.5,63.2,5.4,29.8,s);let d=(o+15.5+i/2+.4)/2,u=i/2+.4-o-15.5;h.box(0,(5-5.9)/2,d,89.5,5+5.9,u,13219223,zt,1.4),Zx(h,-r,-24,44.4,d-u/2,d+u/2,5,11694170),Je(h,r*20.5,6.75,d+1,7,1.7,u+.4,14206634);for(let g of[d-13,d+13])Je(h,r*34.5,7.6,g,17,5,25,14074790);return Cd(f,e,o,t),[["pull",c],["topper",h,[0,ih.seat,0]],["throws",f]]}var dl=10184504,bs=32,ws=20;function nh(n,t,e,i,s){let{h:r}=jt.table;n.at(t,r,e,i,()=>{n.cyl(0,.18,0,5,.36,Te,Pe,5,32),n.cyl(0,.42,0,3.6,.14,15657180,Pe,3.6,28),n.oval(-.8,.7,.3,3.2,.9,2.4,14856270),n.oval(1.4,.8,-.6,1.8,1,1.6,6195770),n.oval(.6,.9,1,1.2,.8,1,12077614),n.box(7.4,.12,0,3.6,.24,6.4,s.second,zt,.1),n.box(7.4,.32,0,.5,.08,6.6,Xt,lt),n.box(-6.8,.1,0,.55,.1,7,Xt,lt),n.cyl(-6,2.2,5.4,1.3,4.4,13623524,10,1.4,18)})}function Jx(n,t){let{d:e,h:i}=jt.table,s=[];for(let r of[-1,1]){let o=new ve;o.box(r*bs/2,i-.8,0,bs-.06,1.6,e,dl,we,.55),o.box(r*(bs-2.5)/2,i-3.6,0,bs-3,3.6,e-4.5,Ie(dl,.92),we,.2),o.at(r*bs/2,0,0,0,()=>Ni(o,bs-6,e-3,i-1.6,dl,1.25,.55));for(let c of[-11,11])nh(o,r*16,c,c>0?Math.PI:0,t);s.push([r<0?"halfL":"halfR",o]);let l=new ve;nh(l,r*(bs-10),0,r>0?-Math.PI/2:Math.PI/2,t),s.push([r<0?"placeL":"placeR",l]);let a=new ve;a.box(-r*ws/2,i-.8,0,ws-.06,1.6,e,Ie(dl,1.05),we,.55),s.push([r<0?"leafA":"leafB",a])}for(let r of[-11,11]){let o=new ve;nh(o,0,r,r>0?Math.PI:0,t),s.push([r<0?"setN":"setS",o])}return s}var sh=n=>Math.min(1,Math.max(0,n));function Td(n,t){let e=r=>n.children.find(o=>o.userData.part===r);e("halfL").position.x=-t/2,e("halfR").position.x=t/2;let i=e("leafA"),s=e("leafB");i.visible=t>.5,i.position.set(-t/2,-1.75*(1-sh((t-17)/3)),0),s.visible=t>ws+.5,s.position.set(t/2,-1.75*(1-sh((t-37)/3)),0)}function Kx(n,t,e){let{w:i,d:s,h:r}=jt[t];if(t==="penn"){Ni(n,i,s,14,e.wood,1,1.26),Je(n,0,14.5,0,i,7,s,Ts),Je(n,0,21,-10,i-2,18,6,Ts,-.22);for(let o of[-1,1]){let l=(i/2-1.35)*o;n.rod([l,10,8],[l,23,6],.68,e.wood,Ht),n.box(l,23,-2,2.1,1.35,23,e.wood,we,.62)}}else{let a=i/2-.5,c=s/2-1.2,h=-s/2+2.4;for(let d of[-1,1]){let u=d*a;n.tube([[u,17,c-1.2],[u,9,c-.4],[u,1.6,c],[u,.45,c-1.6],[u,.45,h+1.4],[u,1.6,h],[u,10,h+.2],[u,17.4,h+.6],[u,24,h-1],[u,r-1.6,h-2],[u,r-.45,h-2.4],[u*.86,r-.45,h-2.5]],.42,3840666),n.rod([u,17,c-1.2],[u,17.4,h+.6],.42,3840666);for(let g of[c-1.4,h+1.2])n.box(u,.2,g,1,.4,1.6,Te,0,.15);for(let g of[16.9,17.9])n.cyl(d*(a-.5),g,c-1.4,.28,.12,Yn,lt,.28,10,0,Math.PI/2)}n.rod([-a*.86,r-.45,h-2.5],[a*.86,r-.45,h-2.5],.42,3840666);let f=[[h+.2,18.7],[h+4,18],[0,17.8],[c-3,18],[c-1.2,17.7],[c-.4,16.3]];for(let d=1;d<f.length;d++){let[u,g]=f[d-1],[_,m]=f[d];n.box(0,(g+m)/2,(u+_)/2,2*a-.9,.5,Math.hypot(_-u,m-g)+.25,13212254,we,.12,0,-Math.atan2(m-g,_-u))}n.box(0,r-6.6,h-1.6,2*a-1.2,8.6,.45,13212254,we,.15,0,-.08)}}function jx(n,t){let s=t==="ottoman",r=s?4:5,o=s?11:14;for(let a=0;a<r;a++){let c=on*a/r+(s?on/8:0),h=o*Math.sin(c),f=o*Math.cos(c);n.rod([0,5,0],[h,1.4,f],1,Oe,lt,.6),n.cyl(h,.6,f,1,1.2,Oe,lt)}if(n.cyl(0,8,0,1.6,8,Xt,lt),s){n.box(0,12.6,0,24,1.4,19,7225640,we,.6),Je(n,0,15.2,0,26,4.4,21,2038810);return}let l=(a,c,h,f,d,u)=>n.at(0,a,c,0,()=>{f>d?n.box(0,0,-d/2-.5,h+2,f+1.5,1.3,7225640,we,.6):n.box(0,-f/2-.5,0,h+2,1.3,d+1.5,7225640,we,.6),Je(n,0,0,0,h,f,d,2038810)},u);l(15,4.5,27,4.8,22,-.22),l(21.9,-10.05,27,16,4.8,-.7),l(31.7,-18.6,24,10,4.8,-.75);for(let a of[-1,1])n.box(a*6,21.9,-13,1.6,19,.6,Oe,lt,0,0,-.7),n.box(a*14.8,20.2,1.5,1.4,.6,17,Oe,lt,0,0,.08),n.box(a*14.8,21.3,1.5,3.6,1.8,19,2038810,zt,.8,0,.08),n.box(a*14.2,18.5,-7.5,1.4,4,3,Oe,lt)}function Qx(n,t){Ni(n,75.5,30.5,10,t.wood,1.27,.3),n.box(0,9,0,75.5,4,30.5,t.wood,Ht,1.4);for(let s=-35;s<=35;s+=2.5)n.rod([s,11,-14],[s,27,-14],.5,t.wood,Ht,.52,7);for(let s of[-1,1]){for(let r=-13;r<14;r+=2.25)n.rod([s*36,11,r],[s*36,24-r*.17,r],.47,t.wood,Ht);n.tube([[s*36,8,14],[s*36,20,14],[s*36,23,8],[s*36,26,-12],[s*34,27,-14]],1.21,t.wood,Ht)}n.rod([-35,27,-14],[35,27,-14],1.3,t.wood,Ht),Je(n,0,13.7,.9,70,6,27,gi),Qi(n,-26,21,-4,14,t.second,.14,.34),Qi(n,25,21,-4,14,t.accent,-.24,-.33),Qi(n,31,21,6,14,gi,-.1,-Math.PI/2)}function t_(n,t,e){let{w:i,d:s,h:r}=jt[t],o=t==="bed",l=o?qe.mattress[0]:i-2,a=o?r:10;n.box(0,5,0,i-7,10,s-6,Ie(e.wood,.63),Ht,.7),n.box(0,a-2.5,0,i,5,s,e.wood,we,.55),o||n.box(0,19.5,-s/2+2,i,39,4,e.sofa,zt,1.7),n.box(0,a+5.5,0,l,11,s,16381163,zt,2.6);let c=15591388;n.box(0,a+10.3,9,i,6,s-18,c,zt,2.9,0,0,0,(h,f)=>{h.y+=Math.cos(h.x*.41+h.z*.21)*.26+Math.cos(h.x*.24-h.z*.43)*.37,f.x+=Math.cos(h.z*.36+h.x*.48)*.09,f.z+=Math.cos(h.x*.37-h.z*.29)*.13}),Je(n,0,a+13.5,-15,l+1,3,12,Te);for(let h of[-1,1])Je(n,h*l*.24,a+14,-s/2+11,l*.46,6,18,Te,.19,h*.04),Je(n,h*l*.245,a+20,-s/2+13,l*.432,7,17,gi,.42,-h*.05);Je(n,0,a+19,-15,26,9,9,e.accent,-.16),n.box(0,a+13.6,23,i+.4,2.42,18,e.second,zt,1.11,0,0,0,(h,f)=>{h.y+=.19*Math.sin(h.x*.67),f.x+=.12*Math.cos(h.x*.67)});for(let h of[-1,1])n.box(h*(i/2-.32),a+5,11,1.2,11,s-22,c,zt,.53),n.box(h*(i/2+.12),a+7,23,1.4,13.4,17.9,e.second,zt,.6)}function Pd(n,t,e,i,s,r){let o=[r.accent,gi,r.second,r.ink];for(let l=0;l<s;l++)n.box(t,e+.52+l*1.08,i,11-l*.42,1,7.8,o[l%4],0,.13,.13*Math.sin(l*7))}function ji(n,t,e,i,s,r,o,l=!1){if(n.turn(t,e,i,[[0,0],[2.52,0],[3.4,1.4],[3.25,3.7],[1.55,5.6],[1.45,7],[1.1,7],[.9,5]].map(c=>c.map(h=>h*s)),r,Pe),!l)return;let a=Qr(17);for(let c=0;c<10;c++){let h=c*2.4,f=2+3*a(),d=t+Math.cos(h)*f,u=i+Math.sin(h)*f,g=e+7*s+3+a()*5;n.rod([t,e+6*s,i],[d,g,u],.087,4743741,0,.063,5);let _=[o.accent,13994342,15322019,gi][c%4];n.at(d,g,u,h,()=>{for(let m=0;m<7;m++){let p=m*on/7;n.at(0,0,0,p,()=>n.box(0,.36,1,.94,.39,1.88,Ie(_,1+a()*.19),zt,.19,-.15,-.52))}n.oval(0,.6,0,1.37,1.1,1.37,12487748,zt)},.57,Math.cos(h)*.32),n.oval(.5*(t+d),g-2.6,.5*(i+u),1.6,3.84,.6,4809011,or,.45,h,.51)}}function e_(n){n.turn(0,.1,0,[[0,0],[6.6,0],[7.8,13],[7.9,14.9],[7,15],[6.5,12]],14337709,Pe),n.cyl(0,13.7,0,7,.66,4797476);let t=Qr(3276);for(let e=0;e<16;e++){let i=2.399*e,s=22+t()*20,r=.19+(.55-e/44)*t(),o=14+t()*12;n.at(0,13,0,i,()=>{let l=Math.sin(r)*s;n.tube([[0,0,0],[0,s*.45,l*.28],[0,s,l]],.22,6387252,or);let a=new Cn(1,1,6,12),c=a.attributes.position;for(let d=0;d<c.count;d++){let u=c.getX(d),g=c.getY(d)+.5,_=u*Math.pow(Math.max(1e-4,Math.sin(g*3.14159)),.63)*9.5;c.setXYZ(d,_,s+o*g*(.85-r*.58-g*.49)-.45*Math.abs(_)+Math.sin(20*g)*_*.073,l+g*o*.83)}a.computeVertexNormals();let h=[5009453,3429418,3561262,6848579,2968616][e%5];n.add(a,new re,h,or);let f=a.index.array;for(let d=0;d<f.length;d+=3){let u=f[d];f[d]=f[d+1],f[d+1]=u}a.computeVertexNormals(),n.add(a,new re,Ie(h,.84),or)})}}function n_(n){n.turn(0,.1,0,[[0,0],[5.6,0],[6.8,11],[7.5,11.4],[7.5,13.2],[6.7,13.2]],11823167,Pe),n.cyl(0,12.4,0,6.6,.6,5915440);let t=4612684,e=(i,s,r,o,l)=>{n.cyl(i,s+l/2,r,o*.86,l,Ie(t,.8),0,o*.86,16);for(let a=0;a<8;a++){let c=a*on/8;n.cyl(i+Math.cos(c)*o*.62,s+l/2,r+Math.sin(c)*o*.62,o*.36,l,t,0,o*.36,8),n.oval(i+Math.cos(c)*o*.55,s+l,r+Math.sin(c)*o*.55,o*.72,o*.6,o*.72,t)}};e(0,12.5,0,3.4,44),e(3,12.5,2.8,2.5,26);for(let[i,s,r,o]of[[.3,30,7,12],[3.4,37,6,9]]){let l=Math.cos(i),a=Math.sin(i);n.rod([l*2,s,a*2],[l*r,s+2.5,a*r],1.8,t,0,1.8,10),e(l*r,s+1.5,a*r,2,o)}}function i_(n){n.turn(0,.1,0,[[0,0],[6.6,0],[7.8,13],[7.9,14.9],[7,15],[6.5,12]],14998992,Pe),n.cyl(0,13.7,0,7,.66,4797476);let t=7035461;n.rod([0,13,0],[1,36,.5],1,t,0,.6);for(let[i,s,r]of[[-5,52,2],[5,49,-3],[1,58,4]])n.rod([1,35,.5],[i,s,r],.5,t,0,.3);let e=Qr(77);for(let i=0;i<320;i++){let s=i*2.399,r=13*Math.sqrt(e()),o=40+e()*26-r*.45;n.oval(Math.cos(s)*r,o,Math.sin(s)*r,1.1,.35,4.2,[8096863,9806716,6715471][i%3],or,e()-.5,s,0)}}function s_(n,t,e,i){n.cyl(0,t+.6,0,e*.82,1.2,i.wood,Ht),n.cyl(0,t+2.9*e,0,e*.42,.29,Yn,lt)}var Ad=n=>n.id==="arc"?[n.x-30*Math.sin(Zn(n.a)),n.z-30*Math.cos(Zn(n.a))]:[n.x,n.z];function Ss(n){let t=[];for(let e of[!0,!1]){let i=new ve,s=e?16773843:14209215,r=e?Pi:zt;if(n.id==="lamp")i.oval(0,57,0,14,12,14,s,r);else if(n.id==="arc")i.oval(0,63.2,-30,12.6,2.2,12.6,s,r);else if(n.id==="tripod")i.cyl(0,52.5,0,8.6,11,e?16773843:15129803,r,8.6,40);else if(n.id==="column")i.cyl(0,29,0,4.6,46,e?16774880:15459542,r,4.6,32);else if(n.id==="lantern")i.oval(0,23,0,15,27,15,e?16774880:15459542,r);else if(n.id==="grashoppa")i.cyl(0,41.3,5.03,2.8,.3,s,r,2.8,32,-.5);else{let o=jt.night.h,l=4.4;i.cyl(0,o+l*.97+1,0,l,l*1.9,e?16774095:s,r,l*.86,36)}t.push([e?"glow":"dim",i])}return t}function r_(n){let{d:t,h:e}=jt.dressertv,i=new ve;return i.box(0,e+12+32.7/2,-t/2+1.52,56.3,31.9,.06,Te,16),[["bedscreen",i]]}function o_(n,t,e){let{w:i,h:s,d:r}=jt[t],o=e.wood;if(t==="airy"){let l=Ie(e.wood,.63);n.box(0,s-.5,0,i,1,r,l,we,.3),n.box(0,s-1.6,0,i-3,1.2,r-3,Oe,lt,.1);for(let a of[-1,1])for(let c of[-1,1])n.box(a*(i/2-2),(s-1)/2,c*(r/2-2),.8,s-1,.8,Oe,lt,.1);return}if(t==="listerby"){let l=i/2,a=Ie(e.wood,.63);n.cyl(0,s-.5,0,l,1,a,we,l,64);for(let c=0;c<4;c++){let h=(c+.5)*(on/4),f=l-5;n.rod([f*Math.cos(h),0,f*Math.sin(h)],[f*Math.cos(h),s-1,f*Math.sin(h)],.9,a,Ht,1.1)}return}if(t==="night"||t==="round"||t==="bistro"){let l=i/2;if(n.cyl(0,s-.88,0,l,1.76,t==="night"?o:15193788,t==="night"?we:Pe,l,56),t==="round"){n.cyl(0,6.67,0,12.6,13.3,o,Ht,12.6,48);for(let a=0;a<60;a++)n.cyl(12.52*Math.cos(a*on/60),6.7,12.52*Math.sin(a*on/60),.43,13,o,Ht,.42,6);ji(n,3,s,-4,1,e.second,e,!0),Pd(n,-6,s,4,2,e)}else n.turn(0,0,0,[[l*.68,0],[l*.66,1],[l*.34,2.7],[l*.12,6],[l*.12,s-5],[l*.37,s-1.4]],o,Ht),t==="night"?s_(n,s,4.4,e):ji(n,0,s,0,1.07,e.second,e,!0)}else{let l=t==="coffee";if(l)a_(n,e);else if(t==="table"){for(let a of[-6,6])n.cyl(a,s+.6,0,1.4,1.2,Yn,lt,.9,20),n.cyl(a,s+4.6,0,.55,7,16183780,0,.55,14),n.oval(a,s+8.7,0,.45,1.2,.45,16761963,Pi);n.cyl(0,s+5,0,1.45,10,2309415,lt,1.45,20),n.cyl(0,s+11.5,0,.5,3.4,2309415,lt,.45,12),n.box(0,s+5,1.42,1.8,2.6,.1,15722194),n.box(-14,s+.35,0,9,.7,5,12093274,we,.2),n.oval(-14,s+1.9,0,3.6,1.6,2,13208133),n.cyl(14,s+1.3,0,4,2.6,Te,Pe,2.6,28);for(let a=0;a<6;a++)n.oval(14+2*Math.cos(a),s+2.9,2*Math.sin(a),1.2,.7,1.2,a%3?7248702:12862767)}else Ni(n,i-3,r-3,s-1,o,1.12,.7),n.box(0,s-.91,0,i,1.82,r,o,we,.82);t==="desk"?(n.box(0,s+.15,-6.3,6.8,.3,7.4,12895943,lt,.12),n.box(0,s+5.4,-7.15,6.2,11.2,.35,12895943,lt,.1,0,.43),n.box(0,s+11.9,-4.2,24.5,14.1,.6,12895943,lt,.3),n.box(0,s+11.9,-3.88,24.4,14,.06,Oe,Ii,.02),n.box(0,s+12.1,-3.84,23.5,13.2,.04,Te,17),n.box(1,s+.32,4.6,13,.59,4,15000802,0,.24),n.at(-13.5,s,1.5,.28,()=>{n.box(0,.3,0,12.3,.6,8.7,12895943,lt,.25),n.box(0,.61,-.9,11,.02,4.4,2763565,0),n.box(0,.61,2.6,5.6,.02,3.2,Ie(12895943,1.04),lt),n.at(0,.6,-4.3,0,()=>{n.box(0,4.3,-.15,12.3,8.7,.25,12895943,lt,.1),n.box(0,4.35,0,11.9,8.2,.04,Oe,Ii),n.box(0,4.3,.03,11.5,7.5,.03,Te,18)},-.24)}),ji(n,17,s,-3,.72,e.accent,e,!0)):!l&&t!=="table"&&ji(n,0,s,0,1.3,e.accent,e)}}var Di={xs:47.25/2-16.5,yb:4.5,arm:10,a0:.1,pivot:12.4,bases:[6,10]},Ed=n=>{let{arm:t,a0:e}=Di,i=e+n*(Math.PI/2-e);return{a:i-Math.PI/2,y:t*(Math.sin(i)-Math.sin(e)),z:t*(Math.cos(e)-Math.cos(i))}};function a_(n,t){let{w:e,d:i,h:s}=jt.coffee,{xs:r,yb:o}=Di,l=s-1.5,a=(o+l)/2,c=t.wood;for(let h of[-e/2+2.5,e/2-2.5]){for(let f of[-i/2+2,i/2-2])n.box(h,o/2,f,1.5,o,.4,14277596,lt,.1);n.box(h,.4,0,1.5,.8,i-3.6,14277596,lt,.1)}n.box(0,o+.4,0,e-1.6,.8,i-1.6,2500134,zt);for(let h of[-e/2+.85,r-.45])n.box(h,(o+.8+Di.pivot)/2,8,.1,Di.pivot-o-.8,6,Oe,lt,.2);n.box(0,a,-i/2+.4,e,l-o,.8,c,we),n.box((r-e/2)/2,a,i/2-.4,r+e/2,l-o,.8,c,we);for(let h of[-e/2+.4,r,e/2-.4])n.box(h,a,0,.8,l-o,i-1.6,c,we);n.box((r+e/2)/2,s-.75,0,e/2-r,1.5,i,c,we,.3);for(let h of[-i/2+.25,i/2-.25])n.box((r+e/2)/2,s+.3,h,e/2-r,.6,.5,c,we,.1);n.box(e/2-.25,s+.3,0,.5,.6,i-1,c,we,.1)}function l_(n){let{w:t,d:e,h:i}=jt.coffee,{xs:s,yb:r}=Di,o=n.wood,l=new ve,a=new ve,c=s+t/2-.15,h=(s-t/2)/2;l.box(h,i-.75,0,c,1.5,e,o,we,.3);let f=new ve;for(let T of[-t/2+1.1,s-.7])f.box(T,Di.arm/2,0,.35,Di.arm+.6,1.6,Oe,lt,.3);let d=s+.5,u=t/2-.9,g=(d+u)/2,_=u-d,m=r+.9,p=i-1.6,v=Ie(o,.7);a.box(g,(m+p)/2,e/2-.4,_,p-m,.8,o,we,.1),a.box(g,m+.25,e/2-9.8,_-.4,.5,18,v,Ht);for(let T of[d+.45,u-.45])a.box(T,m+3,e/2-9.8,.5,6,18,v,Ht);return a.box(g,m+3,e/2-18.6,_-.4,6,.5,v,Ht),[["lid",l],["drawer",a],...Di.bases.map(T=>["arm",f,[0,Di.pivot,T]])]}function c_(n,t,e){let{w:i,d:s,h:r}=jt[t],o=t==="shoe"||t==="books"?Te:e.wood;if(t==="walltv"){n.box(0,65.45,-s/2+.55,75,42.9,1.1,Te,0,.3),n.box(0,65.45,-s/2+1.12,75-2.8,42.9-2.8,.12,Te,19),n.box(0,39.5,-s/2+2.05,38,2.4,4.1,1776668,0,.9);return}if(t==="easeltv"){for(let v of[-1,1])n.rod([v*25.5,0,6.5],[v*22.5,27.5,.2],.55,13212254,Ht,.9,12),n.rod([v*22.5,0,-8],[v*22,27.5,-.6],.55,13212254,Ht,.9,12),n.box(v*8,24.6,1.2,1.2,3,.4,1776668,lt);n.box(0,28.5,-.3,46,1.6,1.2,1776668,lt),n.box(0,22.3,1.6,24,3,4,1776668,0,.9),n.box(0,42.35,.7,24,16,.6,1776668,lt,.2),n.box(0,42.35,1.6,57.1,32.7,1,Te,0,.3),n.box(0,42.35,2.16,57.1-2.4,32.7-2.4,.12,Te,19);return}if(t==="books"){let g=Qr(39);n.box(0,r/2,-5.25,i,r,.5,15130058);for(let _ of[-1,1])n.box(_*(i/2-.4),r/2,0,.8,r,s,o);n.box(0,r-.5,0,i,1,s,o);for(let _=0;_<6;_++){let m=_*12.6+3;if(n.box(0,m,0,i,1,s,o),_===4){ji(n,4,m+.5,0,1.4,e.second,e);continue}for(let p=0;p<7+_%2*6;p++){let v=7.4+3.4*g();n.box(-13.75+p*1.84,m+.5+v/2,0,1.75,v,8.2,[e.ink,e.base,e.accent,e.wood,e.second,Te][Math.floor(g()*6)],0,.06)}}return}Ni(n,i,s,6,Ie(o,.74),1.2,0);let l=t==="tv"||t==="console",a=4.9,c=r-1.32;if(l){n.box(0,a+.6,0,i,1.2,s,o,we),n.box(0,(a+c)/2,-s/2+.3,i-.2,c-a,.6,Ie(o,.8),Ht);for(let g of[-i/2+.6,-i/6,i/6,i/2-.6])n.box(g,(a+c)/2,0,1.2,c-a,s,o,we)}else n.box(0,(r+3.58)/2,-.5,i,r-6.22,s-1,Ie(o,.64),Ht,.32);n.box(0,r-.66,0,i,1.32,s,o,we,.27);let h=t==="dresser"||t==="dressertv",f=h?2:t==="shoe"?1:3,d=h?3:t==="shoe"?2:1,u=(r-6.4)/d;for(let g=0;g<(l?0:f);g++)for(let _=0;_<d;_++){let m=i*((g+.5)/f-.5),p=5.1+u*(_+.5);n.box(m,p,(s-1)/2,i/f-.33,u-.31,.93,o,we,.11),t!=="shoe"&&n.box(m,p+1,s/2+.23,6,.49,.67,Yn,lt,.1)}if(t==="tv"){let m=r+1.6+16.35;for(let p of[-22,22])n.box(p,r+.8,-2,1.2,1.6,9,9277324,lt,.3);n.box(0,m,-2,57.1,32.7,1,Te,0,.3),n.box(0,m,-1.44,57.1-2.4,32.7-2.4,.12,Te,19),n.box(0,r+1.1,5,27.3,2.2,4.1,1776668,0,.9),n.box(0,r+1.1,7.06,26,1.3,.1,2895406,zt);for(let p of[-4.6,4.6])n.box(p,a+6.8,-1.5,8.6,11.2,13,1908253,0,.6);for(let p of[-19.7,19.7]){n.box(p,a+6.2,-1,15.6,10,14,Ie(o,.9),we,.2),n.box(p,a+9.4,6.02,4.5,1,.1,Ie(o,.45));for(let v of[4,7])n.box(p,a+v,6.02,15.2,.22,.1,Ie(o,.7))}}else if(t!=="shoe"){if(t==="dressertv"){let g=r+12+16.35;n.box(0,g,-s/2+.9,57.1,32.7,1.2,Oe,0,.52)}ji(n,-18,r,-1,1.54,e.second,e,!0),Pd(n,15,r,-1,3,e),ji(n,5,r,2,1.12,e.accent,e)}}function h_(n,t,e){let s=Ie(e.wood,.63),r=5.15;n.box(0,29.1,2.85,t-2*r,1,2*r,s,Ht,.45);for(let a of[-1,1])n.cyl(a*(t/2-r),29.1,2.85,r,1,s,Ht,r,40);for(let a of[-40,0,40])n.rod([a,.1,0],[a,28.6,0],1.15,Ie(e.wood,.63),Ht,1.6);let o=29.6,l=(a,c,h)=>{n.box(a,o+.15,2.85,c,.3,h,e.ink,Ht,.12);for(let f of[-1,1])n.box(a+f*(c-.3)/2,o+.55,2.85,.3,.8,h,e.ink,Ht,.12),n.box(a,o+.55,2.85+f*(h-.3)/2,c,.8,.3,e.ink,Ht,.12)};l(-34,13,8),n.box(-37.5,o+.7,2.85,2,.8,6.5,Oe,0,.3),n.box(-30.5,o+.45,2.85,2.9,.3,6,Oe,0,.25),n.box(-30.5,o+.61,2.85,2.6,.02,5.6,2241098,0),n.cyl(-20,o+2.5,2.85,1.25,5,13208107,Pe,1.68,32),n.cyl(-20,o+5.45,2.85,1.68,.9,16052196,zt,1.75,32),n.cyl(-11,o+1.9,2.85,1.6,3.8,gi,Pe,1.6,32),n.cyl(-11,o+3.5,2.85,1.45,.05,3810324,0,1.45,32),n.tube([[-9.5,o+3,2.85],[-8.4,o+2.9,2.85],[-8.2,o+1.9,2.85],[-8.4,o+.9,2.85],[-9.5,o+.8,2.85]],.3,gi,Pe),n.turn(3,o,2.85,[[0,0],[1.8,0],[3.4,1.2],[4,2.8],[3.75,2.9],[3.2,1.6],[0,1.2]],13063742,Pe),n.cyl(3,o+2.2,2.85,3.5,.1,13212245,0,3.6,32);for(let a=0;a<14;a++)n.tube([[3-2.6+a*.37,o+2.3,2.85-2.2],[3-2.3+a*.34,o+2.4,2.85],[3-2.6+a*.37,o+2.3,2.85+2.2]],.09,15850656,zt);n.oval(4.4,o+2.5,2.85-1,1.6,.8,1.2,16183782,Pe),n.oval(4.4,o+2.75,2.85-1,.8,.4,.7,15376940,Pe);for(let a=0;a<5;a++)n.cyl(1.4+a%3*.5,o+2.35,2.85+1+(a>>1)*.4,.22,.1,5933626);n.box(11,o+.05,2.85,3.6,.1,7.5,15129803,zt),n.box(10.2,o+.18,2.85+.6,.45,.12,6.8,Xt,lt,.05),n.box(11.8,o+.18,2.85+.4,.5,.12,7.2,Xt,lt,.05),l(30,14,8),ji(n,25.5,o+.3,2.85,.55,e.second,e),n.cyl(30.5,o+1.8,2.85-1,1.3,3,15986144,0,1.3,24),n.oval(34.5,o+1.3,2.85+1.5,2.2,1.9,1.6,e.accent,Pe),n.box(34.5,o+.7,2.85-2,2.6,.6,1.8,9402972,Pe,.2)}function u_(n,t,e,i){n.box(0,2,0,t,4,e,i.wood,Ht,1.9),n.box(0,4.15,0,t-2.4,.3,e-2.4,Ie(i.wood,.8),Ht),Je(n,0,5.6,1,t-4,3,e-4,Ie(10115660,1.08));let r=t/2-4,o=e/2-4;n.tube([[-r,9,o],[-r-.4,9,-o*.2],[-r+1.2,9,-o+.6],[0,9,-o-.4],[r-1.2,9,-o+.6],[r+.4,9,-o*.2],[r,9,o]],3.4,10115660,zt);for(let l of[-1,1])n.oval(l*r,9,o,6.8,6.8,6.8,10115660,zt)}function d_(n,t,e,i){Ni(n,t,e,6,Ie(i.wood,.63),1.3,0),n.box(0,9.5,0,t,7,e,Ie(Ts,.9),zt,1.4),Je(n,0,15.5,4,t-.6,5,e-9,Ts),Je(n,0,23,-e/2+5.5,t-.6,19,7,Ts,-.42),Qi(n,-8.5,25.2,-e/2+13,16,i.accent,.12,.12),Qi(n,9,24.6,-e/2+13.5,15,gi,-.16,-.14)}function f_(n,t){let e=new ve,{id:i}=n,{w:s,d:r,h:o,group:l}=jt[i];if(i==="daybed")Qx(e,t);else if(i==="ledge")h_(e,s,t);else if(i==="dogbed")u_(e,s,r,t);else if(i==="chaise")d_(e,s,r,t);else if(l==="Sofas")Yx(e,n,t);else if(l==="Tables")o_(e,i,t);else if(l==="Beds")t_(e,i,t);else if(l==="Storage")c_(e,i,t);else if(l==="Rugs"){let a=i==="rug"?47:kc;e.box(0,o/2+.025,0,s,o,r,t.base,a);for(let c of[-1,1])e.box(c*(s/2-.34),o+.03,0,.67,.07,r,t.base,zt)}else if(i==="plant")e_(e);else if(i==="cactus")n_(e);else if(i==="olive")i_(e);else if(i==="lamp")e.cyl(0,.9,0,7.3,1.8,t.ink,lt),e.cyl(0,26,0,.67,52,Yn,lt),e.cyl(0,52,0,2.8,1.2,Yn,lt);else if(i==="tripod"){for(let a=0;a<3;a++){let c=on*a/3;e.rod([9*Math.cos(c),0,9*Math.sin(c)],[0,44,0],.55,t.wood,Ht,.4)}e.cyl(0,45.5,0,.35,3.5,Yn,lt)}else if(i==="lantern")for(let a=0;a<3;a++){let c=on*a/3;e.rod([7*Math.cos(c),0,7*Math.sin(c)],[3*Math.cos(c),10,3*Math.sin(c)],.2,Oe,lt)}else if(i==="grashoppa"){for(let c=0;c<3;c++){let h=on*c/3+Math.PI/2;e.rod([7.4*Math.cos(h),0,7.4*Math.sin(h)],[0,38,0],.32,9275260,lt,.3)}e.tube([[0,37.5,0],[0,44,-.6],[0,48.6,.7]],.3,9275260,lt),e.cyl(0,45,3,3,9,9275260,lt,1.2,32,-.5)}else if(i==="column")e.cyl(0,2,0,4.4,4,t.wood,Ht,4.4,32),e.cyl(0,5.5,0,4.7,1,Yn,lt,4.7,32),e.cyl(0,52.4,0,4.7,.8,Yn,lt,4.7,32);else if(i==="arc")e.box(0,7,0,11,14,15,15526112,Pe,.8),e.tube([[0,14,0],[0,58,-1],[0,78,-8],[0,80,-20],[0,72,-29],[0,69,-30]],.55,12896200,lt),e.cyl(0,66.5,-30,7.6,6,12896200,lt,2.2,40);else if(i==="bench")Ni(e,s,r,16,t.wood,1,.48),e.box(0,14,0,s,6,r,t.wood,Ht,.96),Je(e,0,17.9,0,s,3.4,r,t.base);else if(i==="pouf"){e.cyl(0,8,0,11,15.6,t.second,vs,11,40);for(let a=0;a<28;a++)e.cyl(10.3*Math.cos(on*a/28),7.8,10.3*Math.sin(on*a/28),1.21,14.3,t.second,vs,1.22,10);e.oval(0,14,0,22.6,4,22.6,t.second,vs)}else if(i==="stool"){for(let c=0;c<3;c++){let h=Math.cos(on*c/3),f=Math.sin(on*c/3),d=(u,g)=>[u*h,g,u*f];e.tube([d(7.9,0),d(7,20),d(6.8,23.6),d(5.4,24.4),d(1.5,24.6)],.7,13214839,Ht)}e.tube(Array.from({length:25},(c,h)=>[7.6*Math.cos(on*h/24),10,7.6*Math.sin(on*h/24)]),.42,13214839,Ht),e.cyl(0,25,0,7.5,1,13214839,we,7.5,40),e.cyl(0,26,0,7.1,1.2,8012581,zt,6.8,40)}else i==="eames"||i==="ottoman"?jx(e,i):Kx(e,i,t);return e}function p_(n,t,e){let[,,,i,s,r]=Ki[n],o=new ve;o.box(0,0,0,s,r,1.43,e.wood,Ht,.19),o.box(0,0,.72,s-1,r-1,.26,Te);let l=t%2&&s>20?4:1.4;return o.box(0,0,.86,s-l,r-l,.06,Te,t+20),o}function Rd(n,t){let e=n.shadow.getContext("2d"),i=n.shadow.width/600;e.fillStyle="white",e.fillRect(0,0,1024,1024);for(let s of t){if(s.id==="walltv")continue;let r=jt[s.id].h<1;for(let o of Ms(s)){e.save(),e.translate(o.x*i,o.z*i),e.rotate(-Zn(s.a));let l=jt[s.id].group==="Tables"||s.id==="chair";for(let a=0;a<18;a++){let c=a/17,h=r?2.3-4*c:10.5-17*c,f=(o.w+h)*i,d=(o.d+h)*i;f<=0||d<=0||(e.fillStyle="rgba(21,17,14,"+(r?.013:(l?.025:.039)*c)+")",e.beginPath(),e.roundRect(-f,-d,2*f,2*d,Math.min(f,d,12)),e.fill())}e.restore()}}n.uniforms.contact.value.needsUpdate=!0}function Id(n){let{f:t,scene:e}=n,i=new ln;e.add(i);let s=t.shader({},{highlight:{value:1}}),r=[];function o(D){r=D.items;let G=cr[D.palette],H=new Map;i.children.forEach(tt=>tt.geometry.dispose()),i.clear(),I.clear();let st=D.items.find(tt=>tt.id==="lamp"||tt.id==="arc"||tt.id==="tripod");t.uniforms.lamp.value.set(...st?Ad(st):[-100,-100]),vd(t),D.items.forEach((tt,V)=>{let j=tt.id+!!tt.flip;if(!H.has(j)){let gt=f_(tt,G).mesh(t.solid);tt.id==="koala"&&(gt.userData.part="wanda"),tt.id==="table"&&(gt.userData.part="table");let ot={coffee:(F,ct)=>l_(ct),koala:$x,table:Jx,lamp:Ss,arc:Ss,tripod:Ss,lantern:Ss,grashoppa:Ss,column:Ss,night:Ss,dressertv:r_}[tt.id];for(let[F,ct,Q]of ot?ot(tt,G):[]){let Tt=ct.mesh(t.solid);Tt.userData.part=F,F==="topper"||F==="dim"?(Tt.position.set(...Q||[0,0,0]),Tt.visible=!1):Q&&(Tt.position.set(...Q),Tt.rotation.x=Ed(0).a),gt.add(Tt)}tt.id==="table"&&Td(gt,0),H.set(j,gt)}let ut=H.get(j).clone();ut.position.set(tt.x,0,tt.z),ut.rotation.y=Zn(tt.a),ut.traverse(gt=>gt.userData.item=V),i.add(ut)});for(let[tt,V]of Object.entries(D.art)){let[,j,ut,gt,,,ot]=Ki[tt],F=p_(tt,V,G).mesh(t.solid);F.position.set(j,ot,ut),F.rotation.y=Zn(gt),F.userData.art=+tt,i.add(F)}Rd(t,D.items);for(let tt of i.children)if(tt.userData.part==="table"){let V=C(tt,"halfR");V.userData.t=V.userData.target=.5,J(tt),k(tt,ws)}n.relight()}function l(D){i.traverse(G=>G.isMesh&&(G.material=D>=0&&G.userData.item===D?s:t.solid))}let a=t.screen.getContext("2d"),c=document.createElement("canvas"),h=Object.assign(document.createElement("video"),{src:"tv.mp4",muted:!0,loop:!0,playsInline:!0});c.width=t.screen.width,c.height=t.screen.height;let f=0,d=-1,u=-1;a.drawImage(al(0),0,0);let g=!0,_=!1,m=t.bed.getContext("2d");m.fillStyle="#0b0d0e",m.fillRect(0,0,640,360);let p=()=>g||_?h.play().catch(()=>{}):h.pause();p();function v(){g=!g,p(),!g&&(a.drawImage(al(f),0,0),t.uniforms.tvArt.value.needsUpdate=!0)}function T(){_=!_,p(),m.fillStyle="#0b0d0e",_||m.fillRect(0,0,640,360),t.uniforms.bedTv.value.needsUpdate=!0}let b=0;Jc(t.desk,0);function A(){return r.some(D=>D.id==="desk")?(Jc(t.desk,++b),t.uniforms.deskArt.value.needsUpdate=!0,!0):!1}function S(){return g?!1:(c.getContext("2d").drawImage(t.screen,0,0),f=(f+1)%$c,d=performance.now(),!0)}function x(D){if(d<0)return!1;let G=Math.min(1,(D-d)/1400);return a.globalAlpha=1,a.drawImage(c,0,0),a.globalAlpha=G*G*(3-2*G),a.drawImage(al(f),0,0),a.globalAlpha=1,t.uniforms.tvArt.value.needsUpdate=!0,G===1&&(d=-1),!0}function y(){let D=g&&r.some(H=>/^(tv|walltv|easeltv)$/.test(H.id)),G=_&&r.some(H=>H.id==="dressertv");return h.paused||!(D||G)?!1:(h.readyState<2||h.currentTime===u||(u=h.currentTime,D&&a.drawImage(h,0,0,t.screen.width,t.screen.height),G&&m.drawImage(h,0,0,640,360),t.uniforms.tvArt.value.needsUpdate=D,t.uniforms.bedTv.value.needsUpdate=G),!0)}let I=new Set,E=0,C=(D,G)=>D.children.find(H=>H.userData.part===G);function B(D,G){let H=r.find(tt=>tt.id==="tv"||tt.id==="console"),st=Zn(G.a);return i.children.filter(tt=>{let V=r[tt.userData.item];if(!/^(coffee|round|listerby)$/.test(V?.id))return!1;let j=(V.x-G.x)*Math.sin(st)+(V.z-G.z)*Math.cos(st),ut=D>0&&j-jt[V.id].d/2<jt.koala.d/2+2;if(!H)return!(tt.visible=!ut);let gt=(jt[H.id].d+jt[V.id].d)/2+3,ot=Zn(H.a),F=Zn(V.a);if((V.x-H.x)*Math.sin(ot)+(V.z-H.z)*Math.cos(ot)<=gt)return!1;let ct=jt.koala.d/2+2+jt[V.id].d/2-j,Q=V.x+Math.sin(st)*ct,Tt=V.z+Math.cos(st)*ct,xt=H.x+Math.sin(ot)*gt,dt=H.z+Math.cos(ot)*gt,$t=jt[V.id].d/2,pe=[...Me.walls,...Me.windows,Me.slider,...Me.fixtures],Gt=([Be,Re])=>!pe.some(([Ge,O,ze,ce])=>Be+$t+1>Ge&&Be-$t-1<ze&&Re+$t+1>O&&Re-$t-1<ce),[Yt,fe,le]=(Q-H.x)*Math.sin(ot)+(Tt-H.z)*Math.cos(ot)>gt?[Q,Tt,F]:[xt,dt,ot+on*Math.round((F-ot)/on)];if(ct>0&&(Q-H.x)*Math.sin(ot)+(Tt-H.z)*Math.cos(ot)<=gt&&(xt-G.x)*Math.sin(st)+(dt-G.z)*Math.cos(st)-$t<jt.koala.d/2+2){let Be=(G.x+Math.sin(st)*jt.koala.d/2-H.x)*Math.sin(ot)+(G.z+Math.cos(st)*jt.koala.d/2-H.z)*Math.cos(ot),Re=(jt[H.id].d/2+Be)/2,Ge=(V.x-H.x)*Math.cos(ot)-(V.z-H.z)*Math.sin(ot),O=vt=>[H.x+Re*Math.sin(ot)+vt*Math.cos(ot),H.z+Re*Math.cos(ot)-vt*Math.sin(ot)],ze=vt=>{let Ce=0;for(;Ce<120&&Gt(O(Ge+vt*(Ce+1)));)Ce++;return Ce},ce=ze(1),me=ze(-1);[Yt,fe]=O(ce<120||me<120?Ge+(ce<=me?ce:-me):Ge)}if(D===2){let Be=G.flip?-1:1,Re=jt.koala.d/2+14+$t,Ge=me=>[G.x+Be*me*Math.cos(st)+Re*Math.sin(st),G.z-Be*me*Math.sin(st)+Re*Math.cos(st)],O=jt.koala.w/2-$t;for(;O<jt.koala.w/2+12&&Gt(Ge(O+1));)O++;let[ze,ce]=Ge(O);(ze-H.x)*Math.sin(ot)+(ce-H.z)*Math.cos(ot)>gt&&([Yt,fe,le]=[ze,ce,F])}return ut?(tt.userData.slide=[tt.position.x,tt.position.z,tt.rotation.y,Yt,fe,le],tt.userData.t=0):tt.userData.slide=[V.x,V.z,F,tt.position.x,tt.position.z,tt.rotation.y],P(tt,ut),!0})}let X=()=>Rd(t,r.map((D,G)=>{let H=i.children.find(st=>st.userData.item===G);return H&&(H.position.x!==D.x||H.position.z!==D.z)?{...D,x:H.position.x,z:H.position.z,a:H.rotation.y*180/Math.PI}:D}));function P(D,G){D.userData.target=G?1:0,I.add(D)}function k(D,G){let H=r[D.userData.item],st=Zn(H.a),tt=Math.cos(st),V=Math.sin(st),j=Gt=>{let Yt=[...Me.walls,...Me.windows,Me.slider,...Me.fixtures];for(let fe=0;fe<150;fe++)for(let le=-jt.table.d/2;le<=jt.table.d/2;le+=5){let Be=H.x+Gt*fe*tt+le*V,Re=H.z-Gt*fe*V+le*tt;if(Yt.some(([Ge,O,ze,ce])=>Be>Ge&&Be<ze&&Re>O&&Re<ce))return fe}return 150},ut=D.userData.away??=(j(-1)<=j(1)?1:-1)*(H.flip?-1:1),gt=H.x+ut*G/2*tt,ot=H.z-ut*G/2*V,F=sh((G-ws)/ws),ct=(Gt,Yt)=>Gt+F*Math.atan2(Math.sin(Yt-Gt),Math.cos(Yt-Gt)),Q=(Gt,Yt,fe,le)=>{Gt.position.x=gt+Yt*tt+fe*V,Gt.position.z=ot-Yt*V+fe*tt,Gt.rotation.y=le},{chairs:Tt,head:xt,study:dt}=D.userData,$t=dt?.side||1,pe=xt&&Tt.find(Gt=>Math.sign(Gt.v)===-$t&&Math.sign(Gt.u)===Math.sign(xt.u));Td(D,G),D.position.set(gt,0,ot);for(let Gt of Tt){let Yt=Gt.u+Math.sign(Gt.u)*G/2;Q(Gt.m,Gt===pe?Yt*(1-F):Yt,Gt.v,Gt.turn)}if(pe){let Gt=xt.u+Math.sign(xt.u)*G/2,Yt=pe.u+Math.sign(pe.u)*G/2,fe=Gt+Math.sign(xt.u)*15;Q(xt.m,(1-F)**2*Gt+2*F*(1-F)*fe+F*F*Yt,2*F*(1-F)*pe.v*(40/24)+F*F*pe.v,ct(xt.turn,pe.turn))}else xt&&Q(xt.m,xt.u+Math.sign(xt.u)*G/2,xt.v,xt.turn);if(dt){let Gt=gt+$t*24*V,Yt=ot+$t*24*tt,fe=dt.d>200?+(F>.5):F;dt.m.position.x=dt.x+(Gt-dt.x)*fe,dt.m.position.z=dt.z+(Yt-dt.z)*fe;let le=st+($t>0?Math.PI:0);dt.m.rotation.y=dt.turn+fe*Math.atan2(Math.sin(le-dt.turn),Math.cos(le-dt.turn))}for(let[Gt,Yt]of[["placeL",-1],["placeR",1]]){let fe=C(D,Gt);fe.visible=!!xt&&Yt===ut&&F<.5,fe.position.x=Yt*G/2}C(D,"setN").visible=F>.8&&!!(xt&&$t>0||dt&&$t<0),C(D,"setS").visible=F>.8&&!!(xt&&$t<0||dt&&$t>0)}function J(D){if(D.userData.chairs)return;let G=D.rotation.y,H=[],st=[];for(let j of i.children){if(r[j.userData.item]?.id!=="chair")continue;let ut=j.position.x-D.position.x,gt=j.position.z-D.position.z,ot=ut*Math.cos(G)-gt*Math.sin(G),F=ut*Math.sin(G)+gt*Math.cos(G),ct={m:j,u:ot,v:F,turn:j.rotation.y,x:j.position.x,z:j.position.z,d:Math.hypot(ut,gt)};(Math.abs(ot)<44&&Math.abs(F)<44?H:st).push(ct)}let tt=H.find(j=>Math.abs(j.v)<5),V=st.sort((j,ut)=>j.d-ut.d)[0];D.userData.head=tt,D.userData.chairs=H.filter(j=>j!==tt),V?.d<240&&(D.userData.study={...V,side:Math.sign(V.v)||1})}function Z(D){if(D.userData.part==="bedscreen")return T();if(D.userData.part==="glow"||D.userData.part==="dim"){let j=C(D.parent,"dim").visible;C(D.parent,"glow").visible=j,C(D.parent,"dim").visible=!j;let ut=D.parent.userData.item;/^(lamp|arc|tripod|lantern|column)$/.test(r[ut].id)&&t.uniforms.lamp.value.set(...j?Ad(r[ut]):[-100,-100]);return}D.userData.part==="arm"&&(D=C(D.parent,"lid"));let G=D.userData.part==="table"?D:D.parent?.userData.part==="table"?D.parent:null;if(G){let j=G.userData.mode=G.userData.mode?0:1;J(G);let ut=C(G,"halfR");ut.userData.target=j?1:.5,I.add(ut);return}let H=D.userData.part==="wanda"?D:D.parent?.userData.part==="wanda"?D.parent:null;if(!H)return P(D,!D.userData.target);let st=H.userData.mode=((H.userData.mode||0)+1)%3,tt=C(H,"pull"),V=C(H,"topper");tt.userData.after=st===0?V:null,P(tt,st>0),P(V,st===2),B(st,r[H.userData.item])}function ht(D){let G=Math.min(.05,(D-E)/1e3);E=D;let H=I.size>0;for(let st of I){let tt=st.userData;if(tt.after&&I.has(tt.after))continue;let V=tt.part==="pull"||tt.part==="topper"||tt.slide?1.1:tt.part==="halfR"?2:.7;tt.t=(tt.t||0)<tt.target?Math.min(tt.target,(tt.t||0)+G/V):Math.max(tt.target,(tt.t||0)-G/V);let j=tt.t*tt.t*(3-2*tt.t);if(tt.part==="lid"){let{a:ut,y:gt,z:ot}=Ed(j);st.position.set(0,gt,ot);for(let F of st.parent.children)F.userData.part==="arm"&&(F.rotation.x=ut)}else if(tt.part==="topper")st.visible=tt.t>0,st.position.y=ih.seat+14*(1-j),C(st.parent,"throws").visible=!st.visible;else if(tt.part==="pull")st.position.z=ih.slide*j;else if(tt.part==="halfR")k(st.parent,2*ws*j),tt.t===tt.target&&X();else if(tt.slide){let[ut,gt,ot,F,ct,Q]=tt.slide;st.position.set(ut+(F-ut)*j,0,gt+(ct-gt)*j),st.rotation.y=ot+(Q-ot)*j,tt.t===tt.target&&X()}else st.position.z=13*j;tt.t===tt.target&&I.delete(st),n.relight()}return y()||x(D)||H}return{group:i,update:o,mark:l,nextArt:S,video:v,type:A,toggle:Z,step:ht}}function Ld(n){let o=new ln,l=new ln;o.add(l);function a(_,m,p,v,T){let b=new ve;T(b);let A=b.mesh(n.solid);return _.add(A),A.position.set(m,p,v),A}let c=a(l,0,35,0,_=>{_.oval(0,-.2,.05,13.6,9,9,2636357,zt),_.turn(0,0,0,[[0,.25],[6.6,.25],[6.95,1.4],[7.42,2.4],[7.4,3.1],[6.7,6],[6.4,9],[7.25,14],[7.51,16.5],[7,18.1],[5.7,18.75],[3,19.5],[2,19.7]],12343348,zt,.63),_.turn(0,0,0,[[6.85,.08],[7,1.9],[7.25,2.1]],10045480,zt,.64),_.cyl(0,20.8,-.16,2.19,4.4,10971210,0,2.16),_.cyl(0,19.65,0,3.19,1.8,10045480,zt,2.95,28,0,0,.93)}),h=a(c,0,21,0,_=>{_.oval(0,4.5,-.38,7.3,9.4,8.1,10971210),_.oval(0,5.74,.62,8.24,8.65,8.19,3220512,vs),_.oval(0,5.4,3.72,5.59,5,3.16,2562839,vs),_.oval(0,8.6,4.44,5.58,5.3,5.61,3220512,zt);for(let m=-3;m<=3;m++){let p=m*.91,v=Math.sqrt(1-p*p/14);_.tube([[p,8.68,-1.4],[p*1.17,9.03*v,-.26],[p*1.3,7.86*v,3*v],[p*.47,7.1,4.23]],.34,3811873,zt)}for(let m of[-1,1])_.oval(m*3.46,3.87,-.1,1.1,2.2,1.45,10971210),_.oval(m*3.66,3.11,-.32,.46,.51,.46,Yn,lt),_.oval(m*1.56,4.07,-4,.67,.35,.28,3220512);_.oval(0,3.24,-4.22,.86,1.21,.83,10971210)}),f=[-1,1].map(_=>{let m=a(c,_*7.14,16.53,0,A=>{A.oval(0,-.19,0,4.67,4.95,5.08,12343348,zt),A.turn(0,0,0,[[1.8,-12.8],[2.03,-12.2],[2.14,-11.1],[1.89,-10.4],[2.29,-9.1],[2.4,-2],[2.25,.41]],12343348,zt)});m.rotation.z=_*.107;let p=a(m,0,-11.65,0,A=>{A.oval(0,0,0,4.08,4,4,12343348,zt),A.turn(0,0,0,[[1.41,-9.5],[1.86,-8.65],[2.17,-7.9],[2.01,-7.42],[2.22,-6.68],[2.08,-3.4],[1.89,0]],12343348,zt),A.cyl(0,-9.53,0,1.46,1.7,10045480,zt,1.66),A.oval(0,-12.39,0,2.1,5.5,3.01,10971210),A.oval(-_*.65,-12.19,-1.19,1.17,2.52,1.4,10971210)}),v=a(l,_*3.32,34.55,0,A=>{A.turn(0,0,0,[[2.04,-16.8],[2.45,-15.41],[2.75,-11.9],[3.53,-6.4],[3.61,-1],[3.16,1.8]],2636357,zt,1.11)});v.rotation.z=_*.031;let T=a(v,0,-15.8,0,A=>{A.oval(0,0,0,4.85,5,5.23,2636357,zt),A.turn(0,0,0,[[1.94,-15.44],[2.09,-14.72],[1.83,-13.6],[1.93,-10.4],[2.4,-6.4],[2.49,-4.2],[2.36,0]],2636357,zt,1.09),A.cyl(0,-14.76,0,2.05,1.42,4411481,zt)}),b=a(T,0,-15.5,0,A=>{A.box(0,-2.34,-1.96,4.45,1.47,9.4,15524819,0,.7),A.box(0,-1.16,-2.19,4.34,2.38,8.8,13022102,zt,1.11),A.oval(0,-.21,-.3,4.26,4.67,5.95,12033919,zt),A.box(0,0,2.24,2,1.14,.4,10045480);for(let S=0;S<3;S++)A.box(0,-.16+S*.28,-4+S*.69,2.41,.38,.42,15525336)});return{arm:m,elbow:p,hip:v,knee:T,foot:b,s:_}}),d=0,u=0;function g(_,m,p,v){u+=(Math.min(1,_/(m*37+.001))-u)*(1-Math.exp(-m*13)),d+=_*Math.PI/23,o.rotation.y=-p,c.rotation.y=Math.cos(d)*.105*u,c.rotation.x=-.038-.059*u,l.position.y=.08+.11*Math.sin(v*2.35)+(Math.abs(Math.cos(d))*.8-.57)*u,h.rotation.y=-c.rotation.y*.66,h.rotation.x=.036+.028*Math.sin(d*2)*u;for(let{s:T,arm:b,elbow:A,hip:S,knee:x,foot:y}of f){let I=Math.sin(d)*T,E=Math.max(0,Math.cos(d)*T);S.rotation.x=.043+(I*.36+E*.28)*u,x.rotation.x=-.09-(.08+.62*E)*u,y.rotation.x=-S.rotation.x-x.rotation.x-.23*E*u,b.rotation.x=-.14-I*.4*u,A.rotation.x=.25+u*(.11-I*.08)}return u>.002}return{root:o,pose:g}}var m_={walls:"M3 20V4l9 4 9-4v16l-9 2-9-2ZM12 8v14",pin:"M12 3l8 17-8-4-8 4Z",eye:"M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",walk:"M16 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0M6 21l4-5 2-8 4 5 4 1M4 13l3-4 5-1m-1 6 4 3 1 5",box:"M12 2 21 7v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7 5l9 5v4",camera:"M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0",sofa:"M5 10V7q0-3 3-3h8q3 0 3 3v3M6 14v-2a2 2 0 1 0-4 0v4q0 2 2 2h16q2 0 2-2v-4a2 2 0 0 0-4 0v2zM5 18v2m14-2v2",down:"M6 9l6 6 6-6",right:"M9 6l6 6-6 6",back:"M20 12H4m6-6-6 6 6 6",sun:"M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",plus:"M12 4v16M4 12h16",minus:"M5 12h14",fit:"M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0a7 7 0 1 1 14 0M13 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0",expand:"M4 10V4h6M4 4l6 6m4 4 6 6m-6 0h6v-6",palette:"M21 12C21 5 12 0 6 5S1 18 8 21c3 1 6 0 5-3s1-4 4-3q4 1 4-3M7 12v.5M10 8v.5M15 8v.5M17 11v.5M8 16v.5",undo:"M9 5 4 10l5 5m-4-5h10q6 0 6 6v2",redo:"M15 5l5 5-5 5m4-5H9q-6 0-6 6v2",x:"M6 6l12 12M18 6 6 18",check:"M4 12l5 5 11-11",list:"M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",art:"M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0",rotate:"M5 11a8 8 0 1 1 2 7M5 4v7h7",trash:"M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7",move:"M12 2v20M2 12h20M8 6l4-4 4 4m-8 12 4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4"};function En(n){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${m_[n]}"/></svg>`}var Ee=n=>document.querySelector(n),zn=(n,t,e)=>Math.max(t,Math.min(n,e)),rh=(n,t,e)=>n+(t-n)*(1-Math.exp(-e)),oh=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),g_=new An(oe(0,1,0),0),Dd={x:258,z:344},ts=Ee("#pad"),ah=ts.firstElementChild,x_=Ee("#mini canvas").getContext("2d");function __(n,t){let e=x_,i=Me;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,220,278),e.setTransform(.53,0,0,.53,-27,-42);let s=(r,o)=>{e.fillStyle=o,e.fillRect(r[0],r[1],r[2]-r[0],r[3]-r[1])};for(let r of i.floors)s(r,"#eeeae0");s(Ji,"#ddd9d0");for(let r of i.fixtures)s(r,"#ccc6b8");for(let r of n)for(let o of Ms(r)){e.beginPath();for(let l of jc(o))e.lineTo(l.x,l.z);e.closePath(),e.fillStyle=o.h<1?"#a1967e27":"#bfb5a5",e.fill()}for(let r of i.walls)s(r,"#555b51");for(let r of[...i.windows,i.slider])s(r,"#9ebcb8");e.translate(t.x,t.z),e.rotate(t.yaw),e.beginPath(),e.moveTo(0,0),e.arc(0,0,74,-2.27,-.87),e.fillStyle="#23776230",e.fill(),e.beginPath(),e.arc(0,0,23,0,Math.PI*2),e.fillStyle="#fff",e.fill(),e.beginPath(),e.arc(0,0,19,0,Math.PI*2),e.fillStyle="#135344",e.fill(),e.beginPath(),e.moveTo(0,-13),e.lineTo(10,9),e.lineTo(0,5),e.lineTo(-10,9),e.fillStyle="white",e.fill()}function Nd(n,t,e){let{walk:i,plan:s,f:r,scene:o,draw:l,gpu:a}=n,c=a.domElement,h=Ld(r);h.root.userData.ignoreSun=!0,o.add(h.root);let f=h.root,d={x:243,z:352,yaw:.55,pitch:-.154},u={...Dd,angle:-.55,tilt:1.02,zoom:1,top:!1,raised:!0},g=0,_=0,m,p,v=[],T=0,b=0,A=80,S=91,x=63,y=63,I=0,E=!0,C=0,B=0,X=-1,P=0,k=0,J=1,Z=1.75,ht=0,D=Ee("#roomLinks"),G=[[280,261,"Living"],[369,393,"Kitchen"],[391,158,"Windows"],[137,178,"Primary"],[113,291,"Walk-in"],[141,370,"En suite"],[365,521,"Second bed"],[146,454,"Hall bath"],[186,542,"Entry"],[231,453,"Hall"],[267,151,"Balcony"]].map(([N,$,pt],Rt)=>{let Lt=document.createElement("button");return Lt.dataset.enterRoom=Rt,Lt.setAttribute("aria-label","Enter "+mi[Rt].name),Lt.onclick=()=>Yt(Rt),D.append(Lt),{point:oe(N,1,$),small:pt,name:mi[Rt].name,button:Lt}}),H=new Set,st=new Map,tt=new Dt,V=new Or,j=null,ut=null,gt=null,ot=0,F=0,ct=0,Q,Tt=()=>{H.clear(),v=[],T=b=0,ot=F=0,gt=null,ah.style.transform=""};function xt(){st.clear(),ut=null,j?.item!=null&&e.dragEnd(!0),j=null}function dt(){E=!0,B||(B=requestAnimationFrame(it))}setInterval(()=>t.nextArt()&&dt(),2e4),setInterval(()=>t.type()&&dt(),1100);function $t(){let N=c.getBoundingClientRect();P=N.width,k=N.height,!(P===0||k===0)&&(J=Math.min(Z,devicePixelRatio,Math.sqrt(23e5/(P*k))),n.resize(P,k,J),dt())}new ResizeObserver($t).observe(c),$t();function pe(N){m=N,p=eh(m.items,n.doors.shut());let $=p.nearest(d.x,d.z);Object.assign(d,$),Tt(),dt()}function Gt(N){xt(),Tt(),g<2&&(_=g),g=N,document.body.classList.toggle("plan",g===2),D.hidden=!0,Ee("#mini").hidden=g===2,Ee("#overhead").hidden=g!==2,Ee("#walls").hidden=g!==2,Ee("#enter").hidden=g!==2||e.editing(),Ee("#hint").innerHTML=g===2?"Drag to orbit \xB7 Scroll to zoom":"<kbd>W A S D</kbd> &nbsp;Move &nbsp; \xB7 &nbsp; Drag to look &nbsp; \xB7 &nbsp; Tap a door to swing it";for(let $ of document.querySelectorAll("[data-mode]"))$.setAttribute("aria-pressed",+$.dataset.mode===g);g===1&&(A=S,I=d.yaw,d.pitch=zn(d.pitch,-.65,.37)),g===2&&le(),dt()}function Yt(N,$=!1){let[pt,Rt,Lt,Wt]=mi[N].point,ge=p.nearest(pt,Rt);Tt(),Object.assign(d,ge,{yaw:Math.atan2(Lt-ge.x,ge.z-Wt),pitch:N===0?-.203:N===5||N===7?-.18:-.139}),A=S,I=d.yaw,g===2&&!$&&Gt(_),$&&g===2&&Be(ge,1.5),dt()}function fe(N,$,pt,Rt,Lt){g!==0&&Gt(0),Tt();let Wt=Math.sin(Rt),ge=Math.cos(Rt),We,be=1/0;for(let Bt=24;Bt<=100;Bt+=3)for(let te=-48;te<=48;te+=3){let Ve=Math.abs(Bt-Lt)+Math.abs(te)*.76;if(Ve>=be)continue;let un=Wt*Bt+ge*te,bn=ge*Bt-Wt*te;if(!p.free(N+un,$+bn))continue;let Ke=!0;for(let Sn=2;Sn<Bt;Sn+=2)if(!p.free(N+un*Sn/Bt,$+bn*Sn/Bt,1,63)){Ke=!1;break}Ke&&(We={x:N+un,z:$+bn},be=Ve)}if(!We){e.notify("No clear view of this wall");return}Object.assign(d,We,{yaw:Math.atan2(N-We.x,We.z-$),pitch:Math.atan2(pt-y,ys(We,{x:N,z:$}))}),dt()}function le(){g===2?(Object.assign(u,Dd,{zoom:1,angle:u.top?0:P<570?-.21:-.55,tilt:u.top?Math.PI/2-1e-4:1.02}),Ee("#overhead").textContent=u.top?"3D":"2D",Ee("#hint").textContent=u.top?"Tap a room \xB7 Drag to pan":"Drag to orbit \xB7 Scroll to zoom"):(Yt(X<0?0:X),x=63,S=91),dt()}function Be(N,$=1.75,pt=!1){pt&&!u.top&&(u.top=!0,le()),Object.assign(u,{x:N.x,z:N.z,zoom:$}),dt()}function Re(N){g===0&&(x=zn(x/N,39,82)),g===1&&(S=zn(S*N**-1,44,116)),g===2&&(u.zoom=zn(u.zoom*N,.58,5.5)),dt()}function Ge(){let{x:N,z:$,angle:pt,tilt:Rt,zoom:Lt}=u,Wt=Math.abs(Math.cos(pt)),ge=Math.abs(Math.sin(pt)),We=393*Wt+505*ge,be=(505*Wt+393*ge)*Math.sin(Rt)+80*Math.cos(Rt),Bt=u.raised&&!u.top;n.setWalls(Bt),Ee("#walls").setAttribute("aria-pressed",Bt),Ee("#walls").hidden=u.top;for(let xi of t.group.children)xi.userData.art!=null&&(xi.visible=Bt);let te=Ee("#bottom"),Ve=te.offsetHeight?Math.max(0,k-te.offsetTop-te.offsetHeight-18):0,un=te.offsetHeight+Ve+(P<660?53:0),bn=Math.max(k*.45,k-90-un),Ke=Math.max(We/(P*.93),(be+(Bt?23:0))/bn)/Lt,Sn=Ke*k/2,wn=Ke*P/2,Ye=(un+16-72)*Ke/2;s.left=-wn,s.right=wn,s.top=Sn-Ye,s.bottom=-Sn-Ye;let As=oe(N,Bt?46:19,$);s.position.copy(As).add(oe(Math.sin(pt)*Math.cos(Rt),Math.sin(Rt),Math.cos(pt)*Math.cos(Rt)).multiplyScalar(1300)),s.lookAt(As),s.updateProjectionMatrix(),s.updateMatrixWorld();let In=oe(d.x,1,d.z).project(s),Es=Ee("#enter");if(Es.hidden=e.editing()||Math.abs(In.x)>.965||Math.abs(In.y)>.97,Es.style.left=(In.x*.5+.5)*P+"px",Es.style.top=(.5-In.y*.5)*k+"px",Es.style.setProperty("--yaw",d.yaw+u.angle+"rad"),D.hidden=!u.top||e.editing()||Ke>1.68,!D.hidden){let xi=Ke>.9;D.classList.toggle("compact",xi);for(let{point:ml,button:_i,small:w,name:U}of G){let K=ml.clone().project(s),W=(K.x+1)*P*.5,Y=(1-K.y)*k*.5,wt=xi?w:U,It=(xi?8:10)+wt.length*(xi?3:3.5),Et=Math.abs(K.x-In.x)*P*.5<It+20&&Math.abs(K.y-In.y)*k<70;_i.hidden=Et||W<It||W>P-It||Y<92||Y>k-un-40||P>660&&W>P-78-It&&Math.abs(Y-k/2)<130,!_i.hidden&&(_i.textContent!==wt&&(_i.textContent=wt),_i.style.left=W+"px",_i.style.top=Y+"px")}}}function O(N,$){let pt=(s.right-s.left)/P,Rt=Math.cos(u.angle),Lt=Math.sin(u.angle);$/=Math.sin(u.tilt),u.x=zn(u.x-(N*Rt+$*Lt)*pt,20,500),u.z=zn(u.z-($*Rt-N*Lt)*pt,50,630)}let ze=0;function ce(N){let $=d,pt=$.x,Rt=$.z,Lt=Bt=>H.has(Bt)?1:0,Wt=Lt("ArrowRight")-Lt("ArrowLeft"),ge=Lt("KeyW")-Lt("KeyS")+Lt("ArrowUp")-Lt("ArrowDown")-F,We=Lt("KeyD")-Lt("KeyA")+ot;if((ge||We||Wt)&&(v=[]),$.yaw+=Wt*N*1.86,v.length){let Bt=v[0],te=ys($,Bt),Ve=Math.min(te,63*N);te>0&&($.yaw+=oh($.yaw,Math.atan2(Bt.x-pt,Rt-Bt.z))*(1-Math.exp(-N*7)),p.move($,(Bt.x-pt)*Ve/te,(Bt.z-Rt)*Ve/te)),te<.12||Ve>=te?v.shift():ys($,{x:pt,z:Rt})<.001&&(v=[])}else{let Bt=(Lt("ShiftLeft")||Lt("ShiftRight")?86:55)/Math.max(1,Math.hypot(ge,We)),te=Math.sin($.yaw),Ve=Math.cos($.yaw);T=rh(T,(ge*te+We*Ve)*Bt,N*17),b=rh(b,(We*te-ge*Ve)*Bt,N*17),Math.hypot(T,b)<.1&&(T=b=0),p.move($,T*N,b*N)}let be=Math.hypot($.x-pt,$.z-Rt);return ze=be>.05?Math.atan2($.x-pt,Rt-$.z):$.yaw,be}function me(N,$,pt){let{x:Rt,z:Lt,pitch:Wt,yaw:ge}=d,We=Math.sin(ge),be=Math.cos(ge),Bt=P<k;if(i.fov=g===1?Bt?76:65:x+(Bt?13:0),i.updateProjectionMatrix(),g===0)return i.position.set(Rt,y,Lt),i.rotation.set(Wt,-ge,0,"YXZ"),f.visible=!1,r.uniforms.actor.value.set(-100,-100),!1;let te=zn(78-Wt*40,53,87),Ve=S;for(let Ye=2;Ye<=S;Ye+=1.5)if(!p.free(Rt-We*Ye,Lt+be*Ye,3.5,54+(te-54)*Ye/S)){Ve=Math.max(0,Ye-2);break}A=Math.min(Ve,rh(A,Ve,N*7));let un=zn(1-A/44,0,1),bn=Math.min(92,te+(87-te)*un+y-63);i.position.set(Rt-We*A,bn,Lt+be*A);let Ke=-.415+(Wt+.15)*.68,Sn=-Math.atan2(bn-65,A)-.045+.39*un;return i.rotation.set(Ke+(Sn-Ke)*un,-ge,0,"YXZ"),I+=oh(I,ze)*(1-Math.exp(-N*10)),f.position.set(Rt,0,Lt),f.visible=!0,r.uniforms.actor.value.set(Rt,Lt),h.pose($,N,I,pt)||Math.abs(Ve-A)>.02||Math.abs(oh(I,ze))>.002}let vt=new Map,Ce=new hi,Vt=r.shader({},{highlight:{value:.35}}),Zt={tv:"Art",walltv:"Art",easeltv:"Art",coffee:"Lift",koala:"Bed",table:"Extend",lamp:"Light",arc:"Light",tripod:"Light",lantern:"Light",grashoppa:"Light",column:"Light",night:"Light",dressertv:"TV"},R,M,q=null,ft=0,at=0;try{R=new Set(JSON.parse(localStorage.getItem("studio.hints"))||[])}catch{R=new Set}function bt(N){let $=Ee("#hints");if($.hidden=g===2||e.editing(),$.hidden)return;let pt=N-ft>150,Rt=c.getBoundingClientRect(),Lt=i.getWorldPosition(oe()),Wt=new Set;pt?ft=N:at||=setTimeout(()=>{at=0,B||=requestAnimationFrame(it)},160);let ge=(be,Bt,te,Ve,un,bn=be)=>{if(R.has(bn))return;Ce.setFromObject(te);let Ke=Ce.getCenter(oe());Ve&&(Ke.y=Ve===!0?Ce.max.y+3:Ve);let Sn=Ke.distanceTo(Lt),wn=Ke.clone().project(i),Ye=vt.get(be);if(Ye||(Ye=document.createElement("span"),Ye.className="hint off",Ye.textContent=Bt,$.append(Ye),vt.set(be,Ye)),Wt.add(be),!(Sn<330&&wn.z<1&&Math.abs(wn.x)<.95&&Math.abs(wn.y)<.95))Ye.classList.add("off");else if(pt){V.set(Lt,Ke.clone().sub(Lt).normalize());let In=L();Ye.classList.toggle("off",!!In&&In.distance<Sn-8&&!un(In.object))}Ye.style.transform=`translate(${Rt.left+(wn.x+1)/2*P}px, ${Rt.top+(1-wn.y)/2*k}px)`};for(let be of t.group.children){let Bt=be.userData.item,te=Zt[m.items[Bt]?.id];te&&ge(m.items[Bt].id+Bt,te,be,te==="Extend"?jt.table.h+3:!0,Ve=>Ve.userData.item===Bt,Zt[m.items[Bt].id])}if(M||=n.doors.leaves.flatMap((be,Bt)=>n.doors.light(Bt)?[{leaf:be,i:Bt,at:Ce.setFromObject(be).getCenter(oe())}]:[]),pt){q=null;let be=M.filter(Bt=>{let te=Bt.at.clone().project(i);return te.z<1&&Math.abs(te.x)<.95&&Math.abs(te.y)<.95&&Bt.at.distanceTo(Lt)<330}).sort((Bt,te)=>Bt.at.distanceTo(Lt)-te.at.distanceTo(Lt));for(let Bt of be){V.set(Lt,Bt.at.clone().sub(Lt).normalize());let te=L();if(!te||te.object===Bt.leaf||te.distance>Bt.at.distanceTo(Lt)-8){q=Bt;break}}}let We=q;We&&ge("switch","Light",We.leaf,!1,be=>be===We.leaf);for(let[be,Bt]of vt)Wt.has(be)||Bt.classList.add("off")}function At(N,$,pt){let Rt=vt.get(N);if(Rt&&(Rt.classList.add("pressed"),setTimeout(()=>Rt.remove(),400),vt.delete(N)),!R.has($)){R.add($);try{localStorage.setItem("studio.hints",JSON.stringify([...R]))}catch{}}let Lt=pt.filter(Wt=>Wt.isMesh&&Wt.material===r.solid);for(let Wt of Lt)Wt.material=Vt;setTimeout(()=>{for(let Wt of Lt)Wt.material===Vt&&(Wt.material=r.solid);dt()},180)}let nt=N=>{let $=[];return t.group.traverse(pt=>pt.userData.item===N&&$.push(pt)),$};function it(N){if(B=0,!m||!P||!k)return;let $=(N-C)/1e3,pt=zn($,.001,.045);C=N,$>.027&&$<.18?ht++:ht=Math.max(0,ht-2),ht>17&&J>.9&&(ht=0,Z=Math.max(.9,J*.78),$t());let Rt=t.step(N);if(g===2)Ge(),f.visible=!1,r.uniforms.actor.value.set(-100,-100);else{for(let ge of t.group.children)ge.visible=!0;let Wt=ce(pt);Rt=me(pt,Wt,N/1e3)||v.length||H.size||gt!==null||T||b||Rt,n.doors.step(pt)&&(n.relight(),Rt=!0),__(m.items,d)}let Lt=Bn(d.x,d.z);if(Lt!==X||E){X=Lt;let Wt=["Living","Kitchen","Windows","Primary","Walk-in","En suite","Second","Bath","Entry","Hall","Balcony"],ge=P<380?Wt[X]:P<560?["Living room","Kitchen","Windows","Primary","Walk-in","En suite","Second","Hall bath","Entry","Hall","Balcony"][X]:mi[X].name;Ee("#room").textContent!==ge&&(Ee("#room").textContent=ge)}bt(N),(Rt||E)&&l(g===2),E=!1,Rt&&dt()}function yt(N,$){let pt=c.getBoundingClientRect();return tt.set((N-pt.left)/P*2-1,1-2*($-pt.top)/k),V.setFromCamera(tt,g===2?s:i),V.ray.intersectPlane(g_,oe())}function L(){let N=g===2?t.group.children:o.children,$=V.intersectObjects(N,!0);for(let pt of $){if(!pt.object.visible||pt.object===r.sky)continue;let Rt=pt.object.parent;for(;Rt&&Rt.visible;)Rt=Rt.parent;if(!Rt)return pt}return null}let rt=N=>{let $=m.items[N?.object.userData.item]?.id;return $==="walltv"?N.point.y>44:$==="easeltv"?N.point.y>26:$==="tv"&&N.point.y>jt.tv.h+1.6};function et(){let N=L()?.object.userData;return N&&(N.item!=null||N.art!=null)?N:null}function St(N){let $=p.nearest(N.x,N.z);if(ys($,N)>31)return!1;let pt=p.path(d,$);return pt.length?(Tt(),v=pt,dt(),!0):!1}function _t(N){let $=yt(N.clientX,N.clientY);if(e.editing()){let ge=et();if(ge){e.select(ge);return}e.deselect();return}let pt=g===2?null:L(),Rt=pt?.object.userData.item;if(Rt!=null&&(pt.object.userData.part||rt(pt))&&At(m.items[Rt].id+Rt,Zt[m.items[Rt].id],nt(Rt)),pt?.object.userData.part){t.toggle(pt.object),dt();return}if(rt(pt)){t.video(),dt();return}let Lt=pt?.object.userData.door;if(Lt!=null){n.doors.light(Lt)&&At("switch","switch",[pt.object]),n.doors.toggle(Lt)==="light"&&Ee("#light").click(),p=eh(m.items,n.doors.shut()),Object.assign(d,p.nearest(d.x,d.z)),v=[],dt();return}if(!$)return;if(g===2){if(!p.free($.x,$.z))return;Object.assign(d,{x:$.x,z:$.z}),performance.now()-ct<410&&Gt(_),ct=performance.now()}else if((L()?.point.y??1/0)>1.1||!St($))return;let Wt=Ee("#point");Wt.style.left=N.clientX+"px",Wt.style.top=N.clientY+"px",Wt.hidden=!1,clearTimeout(Q),Q=setTimeout(()=>Wt.hidden=!0,550),dt()}function Mt(){let[N,$]=st.values();return{x:(N.x+$.x)/2,y:(N.y+$.y)/2,d:Math.hypot(N.x-$.x,N.y-$.y)}}c.onpointerdown=N=>{if(N.button>2)return;if(c.setPointerCapture(N.pointerId),st.set(N.pointerId,{x:N.clientX,y:N.clientY}),st.size>1){j?.item!=null&&e.dragEnd(!0),j=null,ut=Mt();return}let{clientX:$,clientY:pt}=N;if(j={x:$,y:pt,x0:$,y0:pt,pan:N.shiftKey||N.button!==0},g===2&&e.editing()&&!j.pan){let Rt=yt($,pt),Lt=et();if(Lt?.item!=null&&Rt){let Wt=m.items[Lt.item];Object.assign(j,{item:Lt.item,offsetX:Wt.x-Rt.x,offsetZ:Wt.z-Rt.z})}}};let Ft=null;function ne(N){let $=null;if(N&&g!==2&&!e.editing()){yt(N.clientX,N.clientY);let pt=t.group.children.filter(Rt=>/^(tv|walltv|easeltv|coffee|koala|table|lamp|arc|tripod|lantern|grashoppa|column|night|dressertv)$/.test(m.items[Rt.userData.item]?.id));if(V.intersectObjects([...n.doors.leaves,...pt]).length){let Rt=L();$=Rt?.object.userData.door??(rt(Rt)||Rt?.object.userData.part?-1:null)}}$!==Ft&&(Ft=$,n.doors.hover($===-1?null:$),c.style.cursor=$==null?"":"pointer",dt())}c.onpointerleave=()=>ne(null),c.onpointermove=N=>{if(!st.size&&N.pointerType==="mouse"&&ne(N),!st.has(N.pointerId))return;let $=N.clientX,pt=N.clientY;if(st.set(N.pointerId,{x:$,y:pt}),ut&&st.size>=2){let Wt=Mt();ut.d>1&&Wt.d>1&&Re(Wt.d/ut.d),g===2&&O(Wt.x-ut.x,Wt.y-ut.y),ut=Wt,dt();return}if(!j||!j.moved&&Math.hypot($-j.x0,pt-j.y0)<4)return;j.moved=!0;let Rt=$-j.x,Lt=pt-j.y;if(g===2)if(j.item!=null){let Wt=yt($,pt);Wt&&e.drag(j.item,Wt.x+j.offsetX,Wt.z+j.offsetZ)}else j.pan||u.top?O(Rt,Lt):(u.angle-=Rt*.0065,u.tilt=zn(u.tilt+Lt*.004,.38,1.544));else v=[],d.yaw-=Rt*(N.pointerType==="touch"?.006:.0042),d.pitch=zn(d.pitch+Lt*.0038,g===1?-.78:-1.32,g===1?.49:1.18);j.x=$,j.y=pt,dt()};function mt(N,$=!1){if(!st.has(N.pointerId))return;st.delete(N.pointerId);let pt=j;ut=null,j=null,pt?.moved&&pt.item!=null?e.dragEnd($):pt&&!$&&!pt.moved&&!pt.pan&&_t(N)}c.onpointerup=N=>mt(N),c.onpointercancel=c.onlostpointercapture=N=>mt(N,!0),c.oncontextmenu=N=>N.preventDefault(),c.onwheel=N=>{N.preventDefault(),Re(Math.exp(zn(-N.deltaY*.0017,-.26,.26)))};function kt(N){if(N.pointerId!==gt)return;let $=ts.getBoundingClientRect(),pt=(N.clientX-$.left-$.width/2)/35,Rt=(N.clientY-$.top-$.height/2)/35,Lt=Math.max(1,Math.hypot(pt,Rt));ot=pt/Lt,F=Rt/Lt,ah.style.transform="translate("+ot*32+"px,"+F*32+"px)",dt()}ts.onpointerdown=N=>{ts.setPointerCapture(N.pointerId),gt=N.pointerId,kt(N)},ts.onpointermove=kt,ts.onpointerup=ts.onpointercancel=ts.onlostpointercapture=N=>{gt===N.pointerId&&(ot=F=0,gt=null,ah.style.transform="",dt())};function ie(N){if(N.ctrlKey||N.metaKey||N.altKey||N.composedPath()[0]?.closest?.("input,select,textarea,[contenteditable]")||Ee("#guide").open)return;let $=N.code;if(g!==2&&($==="BracketLeft"||$==="BracketRight")){N.preventDefault(),y=zn(y+($==="BracketRight"?6:-6),15,93),e.notify(`Eye height ${Math.floor(y/12)}\u2032${y%12}\u2033`),dt();return}g!==2&&/^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test($)&&(N.preventDefault(),H.add($),dt())}return window.addEventListener("keydown",ie),window.addEventListener("keyup",N=>{H.delete(N.code),dt()}),window.addEventListener("blur",()=>{Tt(),xt()}),document.addEventListener("visibilitychange",()=>{document.hidden?Tt():dt()}),Ee("#light").onclick=N=>{let $=r.uniforms.daylight;$.value=1-$.value,N.currentTarget.innerHTML=En($.value?"sun":"moon"),e.notify($.value?"Daylight":"Golden hour"),dt()},Ee("#plus").onclick=()=>Re(1.16),Ee("#minus").onclick=()=>Re(1/1.16),Ee("#fit").onclick=le,Ee("#enter").onclick=()=>Gt(_),Ee("#walls").onclick=()=>{u.raised=!u.raised,dt()},Ee("#overhead").onclick=()=>{u.top=!u.top,le()},Ee("#mini").onclick=()=>Gt(2),Ee("#modes").onclick=N=>{let $=N.target.closest("[data-mode]");$&&Gt(+$.dataset.mode)},Ee("#shot").onclick=()=>{l(g===2),c.toBlob(N=>{if(!N){e.notify("Could not save this view");return}let $=document.createElement("a");$.href=URL.createObjectURL(N),$.download="Apartment.png",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e3)})},Gt(0),{get mode(){return g},get room(){return X},player:d,load:pe,go:Yt,face:fe,fit:le,focus:Be,setMode:Gt,resetMotion:Tt,clearDrag:xt,invalidate:dt,walkTo:St}}var Ue=n=>document.querySelector(n),Ud=n=>`<img src="thumb/icon-${n}.webp" alt="">`,v_=n=>"#"+n.toString(16).padStart(6,"0"),Fd="studio.layouts.v1",Od=n=>JSON.parse(JSON.stringify(n)),fl=Ue("#drawer"),hr=Ue("#panel"),y_=Ue("#tabs"),pl=Ue("#looks"),es=Ue("#rooms"),Bd;function Jn(n){let t=Ue("#toast");t.textContent=n,t.hidden=!1,clearTimeout(Bd),Bd=setTimeout(()=>t.hidden=!0,1950)}function lh(n,t,e){return`<option value="${n}" ${n===e?"selected":""}>${t}</option>`}function M_(n){let{items:t,art:e,palette:i}=n||{};return Number.isInteger(i)&&cr[i]&&Array.isArray(t)&&t.length<=90&&t.every(s=>Object.hasOwn(jt,s.id)&&[s.x,s.z,s.a].every(Number.isFinite))&&e&&Object.entries(e).every(([s,r])=>String(Number(s))===s&&Ki[s]&&Number.isInteger(r)&&sl[r])}async function b_(){for(let F of document.querySelectorAll("[data-icon]"))F.innerHTML=En(F.dataset.icon);let n=await _d(Ue("#stage")),t=Id(n),e=to.map((F,ct)=>qc(ct)),i=to.map(()=>({past:[],future:[]})),s=5,r="items",o=-1,l=0,a=0,c=null,h=!0;try{let F=JSON.parse(localStorage.getItem(Fd));F?.designs?.length<=to.length&&F.designs.every(M_)&&e.splice(0,F.designs.length,...F.designs)}catch{h=!1}let f=()=>e[s],d=()=>!fl.hidden,u=Nd(n,t,{notify:Jn,editing:d,select:I,deselect:E,drag:C,dragEnd:B}),g=[];function _(){try{localStorage.setItem(Fd,JSON.stringify({designs:e,style:s})),h=!0}catch{h=!1}h||(Ue("#save").textContent="Session only")}function m(){if(t.update(f()),!g.length){let F=document.createElement("canvas");F.width=F.height=160;let ct=F.getContext("2d");for(let Q=0;Q<sl.length;Q++)ct.drawImage(n.f.art,Q%4*512,Math.floor(Q/4)*512,512,512,0,0,160,160),g.push(F.toDataURL("image/jpeg",.87))}u.load(f()),t.mark(o);for(let F of pl.children)F.setAttribute("aria-pressed",+F.dataset.style===s);d()&&G()}function p(F){let{past:ct,future:Q}=i[s];ct.push(f()),ct.length>45&&ct.shift(),Q.length=0,e[s]=F,m(),_()}function v(F=!0){let{past:ct,future:Q}=i[s],[Tt,xt]=F?[ct,Q]:[Q,ct];Tt.length&&(xt.push(f()),e[s]=Tt.pop(),o=-1,m(),_(),Jn(F?"Undone":"Redone"))}function T(F){F!==s&&(o=-1,s=F,m())}function b(F,ct){let Q=Od(f());ct?Q.items[F]=ct:(Q.items.splice(F,1),o=-1),p(Q)}function A(){o<0||(b(o,null),Jn("Piece removed"))}function S(F,ct=!1){if(o<0)return;let Q=f().items[o],Tt={...Q,a:(Q.a+F+360)%360};ct&&(Tt.flip=!Q.flip);let xt=th(Tt,f().items,o,27,l);if(!xt){Jn("No clearance to turn here");return}b(o,xt)}function x(){o<0||(u.setMode(2),u.focus(f().items[o],1.72,!0))}function y(F){let ct=f().items,Q=r==="items"&&o>=0;if(!Q&&ct.length>=90){Jn("Remove a piece before adding more");return}let[Tt,xt]=mi[l].point,dt=Q?ct[o]:{x:Tt,z:xt,a:0},$t=th({...dt,id:F},ct,Q?o:-1,Q?48:108,l);if(!$t){Jn("No clear space here for this piece");return}o=Q?o:ct.length,l=Bn($t.x,$t.z),r="items",b(o,$t),Q||x(),Jn(Q?"Piece swapped":"Drag the piece to position it")}function I(F){if(d()){if(F.item!=null){o=F.item,r="items";let ct=f().items[o];l=Bn(ct.x,ct.z)}else F.art!=null&&(o=-1,r="art",a=F.art);G()}}function E(){o!==-1&&(o=-1,G())}function C(F,ct,Q){let Tt=f().items[F];if(!Tt)return;c||(I({item:F}),c={index:F});let xt={...Tt,x:Math.round(ct*2)/2,z:Math.round(Q*2)/2},dt=Qc(xt,f().items,F);c.error=dt,dt||(c.next=xt,t.group.children[F].position.set(xt.x,0,xt.z));let $t=Ue("#dragInfo");$t&&($t.textContent=dt?"Blocked \xB7 "+dt:"Release to place"),u.invalidate()}function B(F=!1){if(!c)return;let{index:ct,next:Q,error:Tt}=c;if(c=null,F||!Q){let xt=f().items[ct];t.group.children[ct].position.set(xt.x,0,xt.z),G(),!F&&Tt&&Jn(Tt)}else l=Bn(Q.x,Q.z),b(ct,Q),Tt&&Jn("Placed at the last clear spot")}function X(F){let ct=Od(f());F==null?delete ct.art[a]:ct.art[a]=F,p(ct),P(),Jn(F==null?"Art removed":"Art updated")}function P(){let[,F,ct,Q,,,Tt]=Ki[a],xt=Zn(Q),dt=a===5?34:72;u.face(F,ct,Tt,xt,dt)}let k=[["items","In room","list"],["add","Furniture","sofa"],["art","Art","art"],["colors","Colors","palette"]],J=()=>`<select id="zone" aria-label="Room">${mi.map(({name:F},ct)=>lh(ct,F,l)).join("")}${r==="items"?lh(-1,"All rooms",l):""}</select>`,Z=F=>`<div class="grid">${F.map(ct=>`<button data-add="${ct}">${Ud(ct)}${jt[ct].name}</button>`).join("")}</div>`;function ht(){let F=f().items.map((xt,dt)=>({...xt,i:dt})).filter(xt=>l===-1||Bn(xt.x,xt.z)===l);if(o<0)return J()+`<h3>${F.length?F.length===1?"1 piece":F.length+" pieces":"No furniture here"}</h3>`+F.map(xt=>{let{name:dt,w:$t,d:pe}=jt[xt.id];return`<button class="row" data-select="${xt.i}">${Ud(xt.id)}<span>${dt}<small>${$t} \xD7 ${pe} in</small></span><i>${En("right")}</i></button>`}).join("")+'<div class="commands"><button data-tab="add">'+En("plus")+" Add furniture</button></div>";let ct=f().items[o],Q=jt[ct.id],Tt=Object.values(jt).filter(xt=>xt.id!==ct.id&&xt.group===Q.group);return`<button data-do="deselect">${En("back")}${mi[l].name}</button>
      <h3 class="selected">${Q.name}</h3>
      <p>${Q.w} \xD7 ${Q.d} in &nbsp; \xB7 &nbsp; ${ct.a}\xB0${Q.measured?" &nbsp; \xB7 &nbsp; From inventory":""}</p>
      <div class="commands">
        <button class="primary" data-do="move">${En("move")} Move</button>
        <button data-do="turn">${En("rotate")} Rotate</button>
        ${ct.id==="koala"?'<button data-do="flip">Flip</button>':""}
        <button class="remove" data-do="remove" aria-label="Remove piece">${En("trash")}</button>
      </div>
      <p id="dragInfo">Drag in the floor plan to reposition.</p>
      ${Tt.length?"<h3>Swap with</h3>"+Z(Tt.map(xt=>xt.id)):""}`}function D(){let F=f().art[a];return`<select id="anchor" aria-label="Art wall">${Ki.map(([ct],Q)=>lh(Q,ct,a)).join("")}</select>
      <div class="commands"><button data-do="wallView">${En("eye")} View wall</button>
      ${F!=null?'<button data-do="unhang">'+En("trash")+" Remove art</button>":""}</div>
      <h3>${F==null?"Hang a print":"Change print"}</h3>
      <div class="grid art">${sl.map((ct,Q)=>`<button data-print="${Q}" aria-pressed="${Q===F}"><img src="${g[Q]}" alt="">${ct}</button>`).join("")}</div>`}function G(){let{past:F,future:ct}=i[s];if(Ue("[data-do=undo]").disabled=!F.length,Ue("[data-do=redo]").disabled=!ct.length,y_.innerHTML=k.map(([Q,Tt,xt])=>`<button data-tab="${Q}" aria-pressed="${r===Q}">${En(xt)}${Tt}</button>`).join(""),r==="items"&&(hr.innerHTML=ht()),r==="add"){let Q=Object.values(jt);hr.innerHTML=J()+[...new Set(Q.map(Tt=>Tt.group))].map(Tt=>`<h3>${Tt}</h3>`+Z(Q.filter(xt=>xt.group===Tt).map(xt=>xt.id))).join("")}r==="art"&&(hr.innerHTML=D()),r==="colors"&&(hr.innerHTML="<h3>Materials & textiles</h3><p>Change the upholstery, rugs and wood finishes in this layout.</p>"+cr.map((Q,Tt)=>`<button class="palette" data-color="${Tt}" aria-pressed="${f().palette===Tt}">${Q.name}<span>${[Q.base,Q.accent,Q.wood,Q.second,Q.sofa].map(xt=>`<i style="background:${v_(xt)}"></i>`).join("")}</span></button>`).join("")),hr.scrollTop=0,t.mark(o),u.invalidate()}function H(F){if(es.hidden=!0,Ue("#location").setAttribute("aria-expanded",!1),d()||(l=Math.max(0,u.room)),l===-1&&F==="add"&&(l=Math.max(0,u.room)),F==="art"&&r!=="art"){let ct=Ki.findIndex(([,Q,Tt])=>Bn(Q,Tt)===l);a=ct<0?0:ct}o=-1,r=F,u.resetMotion(),fl.hidden=!1,document.body.classList.add("editing"),Ue("#edit").setAttribute("aria-expanded",!0),G()}function st(){o=-1,t.mark(-1),fl.hidden=!0,document.body.classList.remove("editing"),Ue("#edit").setAttribute("aria-expanded",!1),u.invalidate()}let tt={close:st,undo:v,redo:()=>v(!1),move:x,remove:A,turn:()=>S(90),flip:()=>S(0,!0),reset:()=>{o=-1,p(qc(s)),Jn("Layout restored \xB7 Undo available")},deselect:E,wallView:P,unhang:()=>X(null)};fl.onclick=F=>{let ct=F.target.closest("button");if(!ct)return;let Q=ct.dataset;Q.do&&tt[Q.do](),Q.tab&&H(Q.tab),Q.select&&I({item:+Q.select}),Q.add&&y(Q.add),Q.print&&X(+Q.print),Q.color&&p({...f(),palette:+Q.color})},hr.onchange=F=>{F.target.id==="zone"&&(l=+F.target.value,l!==-1&&u.go(l,!0),G()),F.target.id==="anchor"&&(a=+F.target.value,P(),G())};let V=[5,0,6,7];pl.innerHTML=V.map(F=>`<button data-style="${F}"><img src="thumb/mood-${F}.webp" alt=""><i>${En("check")}</i><span>${to[F]}</span></button>`).join("");let j=Ue("#bottom"),ut=matchMedia("(max-width: 660px) and (min-height: 541px), (max-height: 540px)");function gt(F){if(j.classList.toggle("open",F),ut.matches)for(let ct of pl.children)ct.setAttribute("aria-expanded",F)}pl.onclick=F=>{let ct=F.target.closest("[data-style]");ct&&(T(+ct.dataset.style),gt(!1))},document.addEventListener("pointerdown",F=>F.target.closest("#bottom")||gt(!1)),Ue("#swatches").onclick=()=>H("colors"),Ue("#edit").onclick=()=>d()?st():H("items");function ot(){es.hidden=!0,Ue("#location").setAttribute("aria-expanded",!1)}Ue("#location").onclick=()=>{es.hidden=!es.hidden,Ue("#location").setAttribute("aria-expanded",!es.hidden),es.innerHTML=mi.map(({name:F},ct)=>`<button data-room="${ct}" aria-pressed="${u.room===ct}">${F}${En(ct===u.room?"check":"right")}</button>`).join("")},es.onclick=F=>{let ct=F.target.closest("[data-room]");ct&&(l=+ct.dataset.room,u.go(l),ot(),d()&&(o=-1,G()))},document.addEventListener("pointerdown",F=>{F.target.closest("#rooms,#location")||ot()}),Ue("#help").onclick=()=>{u.resetMotion(),Ue("#guide").showModal()},window.addEventListener("keydown",F=>{if(!(Ue("#guide").open||F.composedPath()[0]?.closest?.("input,textarea,select,[contenteditable]"))){if(c){F.key==="Escape"&&u.clearDrag();return}if(F.key==="Escape"&&(es.hidden?o>=0?E():d()?st():u.mode===2?u.setMode(0):u.resetMotion():ot()),F.metaKey||F.ctrlKey){F.code==="KeyZ"&&(F.preventDefault(),v(!F.shiftKey));return}F.altKey||F.repeat||(F.code==="KeyR"&&o>=0&&(F.preventDefault(),S(F.shiftKey?-90:90)),["Backspace","Delete"].includes(F.key)&&o>=0&&(F.preventDefault(),A()),F.key==="?"&&Ue("#help").click(),F.code==="KeyX"&&T(V[(V.indexOf(s)+1)%V.length]))}}),Ue("#stage").addEventListener("webglcontextlost",F=>{F.preventDefault(),Jn("Graphics interrupted. Waiting to reconnect\u2026")}),Ue("#stage").addEventListener("webglcontextrestored",()=>location.reload()),m(),u.go(0),requestAnimationFrame(()=>{Ue("#loading").hidden=!0})}b_().catch(n=>{console.error(n),Ue("#loading span").textContent="Could not load the studio. Check WebGL and reload."});
