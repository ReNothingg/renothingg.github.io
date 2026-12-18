/*! Three.js r180
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
var RenotExhibit=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`})
/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/
;let t=1e3,n=1001,r=1002,i=1003,a=1006,o=1008,s=1009,c=1014,l=1015,u=1016,d=1023,f=1026,p=1027,m=1028,h=2300,g=2301,_=2302,v=2400,y=2401,b=2402,x=`srgb`,S=`srgb-linear`,C=`linear`,w=`srgb`,T=7680,E=2e3;var D=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let O=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),k=Math.PI/180,ee=180/Math.PI;function A(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(O[e&255]+O[e>>8&255]+O[e>>16&255]+O[e>>24&255]+`-`+O[t&255]+O[t>>8&255]+`-`+O[t>>16&15|64]+O[t>>24&255]+`-`+O[n&63|128]+O[n>>8&255]+`-`+O[n>>16&255]+O[n>>24&255]+O[r&255]+O[r>>8&255]+O[r>>16&255]+O[r>>24&255]).toLowerCase()}function j(e,t,n){return Math.max(t,Math.min(n,e))}function M(e,t){return(e%t+t)%t}function te(e,t,n){return(1-n)*e+n*t}function N(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function P(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var F=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(j(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(re.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(re.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return L.copy(this).projectOnVector(e),this.sub(L)}reflect(e){return this.sub(L.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(j(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let L=/*@__PURE__*/ new I,re=/*@__PURE__*/ new ne;var R=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(z.makeScale(e,t)),this}rotate(e){return this.premultiply(z.makeRotation(-e)),this}translate(e,t){return this.premultiply(z.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let z=/*@__PURE__*/ new R;function B(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ie(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ae(){let e=ie(`canvas`);return e.style.display=`block`,e}let oe={};function se(e){e in oe||(oe[e]=!0,console.warn(e))}function ce(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}let le=/*@__PURE__*/ new R().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ue=/*@__PURE__*/ new R().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function de(){let e={enabled:!0,workingColorSpace:S,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fe(e.r),e.g=fe(e.g),e.b=fe(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=H(e.r),e.g=H(e.g),e.b=H(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?C:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return se(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return se(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[S]:{primaries:t,whitePoint:r,transfer:C,toXYZ:le,fromXYZ:ue,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:x},outputColorSpaceConfig:{drawingBufferColorSpace:x}},[x]:{primaries:t,whitePoint:r,transfer:w,toXYZ:le,fromXYZ:ue,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:x}}}),e}let V=/*@__PURE__*/ de();function fe(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function H(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let pe;var me=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pe===void 0&&(pe=ie(`canvas`)),pe.width=e.width,pe.height=e.height;let t=pe.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pe}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ie(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fe(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fe(t[e]/255)*255):t[e]=fe(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let he=0;var U=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:he++}),this.uuid=A(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ge(r[t].image)):e.push(ge(r[t]))}else e=ge(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?me.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}let W=0,G=/*@__PURE__*/ new I;var K=class e extends D{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,c=n,l=a,u=o,f=d,p=s,m=e.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W++}),this.uuid=A(),this.name=``,this.source=new U(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new R,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(G).x}get height(){return this.source.getSize(G).y}get depth(){return this.source.getSize(G).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};K.DEFAULT_IMAGE=null,K.DEFAULT_MAPPING=300,K.DEFAULT_ANISOTROPY=1;var q=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=j(this.x,e.x,t.x),this.y=j(this.y,e.y,t.y),this.z=j(this.z,e.z,t.z),this.w=j(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=j(this.x,e,t),this.y=j(this.y,e,t),this.z=j(this.z,e,t),this.w=j(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(j(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_e=class extends D{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new q(0,0,e,t),this.scissorTest=!1,this.viewport=new q(0,0,e,t);let r=new K({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new U(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},ve=class extends _e{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},J=class extends K{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Y=class extends K{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ye=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xe.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xe.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xe.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,xe):xe.fromBufferAttribute(r,t),xe.applyMatrix4(e.matrixWorld),this.expandByPoint(xe);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Se.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Se.copy(e.boundingBox)),Se.applyMatrix4(e.matrixWorld),this.union(Se)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xe),xe.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ke),Ae.subVectors(this.max,ke),Ce.subVectors(e.a,ke),we.subVectors(e.b,ke),Te.subVectors(e.c,ke),Ee.subVectors(we,Ce),De.subVectors(Te,we),Oe.subVectors(Ce,Te);let t=[0,-Ee.z,Ee.y,0,-De.z,De.y,0,-Oe.z,Oe.y,Ee.z,0,-Ee.x,De.z,0,-De.x,Oe.z,0,-Oe.x,-Ee.y,Ee.x,0,-De.y,De.x,0,-Oe.y,Oe.x,0];return!Ne(t,Ce,we,Te,Ae)||(t=[1,0,0,0,1,0,0,0,1],!Ne(t,Ce,we,Te,Ae))?!1:(je.crossVectors(Ee,De),t=[je.x,je.y,je.z],Ne(t,Ce,we,Te,Ae))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xe).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xe).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(be[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),be[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),be[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),be[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),be[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),be[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),be[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),be[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(be)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let be=[/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I,/*@__PURE__*/ new I],xe=/*@__PURE__*/ new I,Se=/*@__PURE__*/ new ye,Ce=/*@__PURE__*/ new I,we=/*@__PURE__*/ new I,Te=/*@__PURE__*/ new I,Ee=/*@__PURE__*/ new I,De=/*@__PURE__*/ new I,Oe=/*@__PURE__*/ new I,ke=/*@__PURE__*/ new I,Ae=/*@__PURE__*/ new I,je=/*@__PURE__*/ new I,Me=/*@__PURE__*/ new I;function Ne(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Me.fromArray(e,a);let o=i.x*Math.abs(Me.x)+i.y*Math.abs(Me.y)+i.z*Math.abs(Me.z),s=t.dot(Me),c=n.dot(Me),l=r.dot(Me);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let Pe=/*@__PURE__*/ new ye,Fe=/*@__PURE__*/ new I,Ie=/*@__PURE__*/ new I;var Le=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Pe.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fe.subVectors(e,this.center);let t=Fe.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Fe,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ie.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fe.copy(e.center).add(Ie)),this.expandByPoint(Fe.copy(e.center).sub(Ie))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let X=/*@__PURE__*/ new I,Re=/*@__PURE__*/ new I,ze=/*@__PURE__*/ new I,Be=/*@__PURE__*/ new I,Ve=/*@__PURE__*/ new I,He=/*@__PURE__*/ new I,Ue=/*@__PURE__*/ new I;var We=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,X)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=X.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(X.copy(this.origin).addScaledVector(this.direction,t),X.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Re.copy(e).add(t).multiplyScalar(.5),ze.copy(t).sub(e).normalize(),Be.copy(this.origin).sub(Re);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ze),o=Be.dot(this.direction),s=-Be.dot(ze),c=Be.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Re).addScaledVector(ze,d),f}intersectSphere(e,t){X.subVectors(e.center,this.origin);let n=X.dot(this.direction),r=X.dot(X)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,X)!==null}intersectTriangle(e,t,n,r,i){Ve.subVectors(t,e),He.subVectors(n,e),Ue.crossVectors(Ve,He);let a=this.direction.dot(Ue),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Be.subVectors(this.origin,e);let s=o*this.direction.dot(He.crossVectors(Be,He));if(s<0)return null;let c=o*this.direction.dot(Ve.cross(Be));if(c<0||s+c>a)return null;let l=-o*Be.dot(Ue);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ke.setFromMatrixColumn(e,0).length(),i=1/Ke.setFromMatrixColumn(e,1).length(),a=1/Ke.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Je,e,Ye)}lookAt(e,t,n){let r=this.elements;return Qe.subVectors(e,t),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Xe.crossVectors(n,Qe),Xe.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Xe.crossVectors(n,Qe)),Xe.normalize(),Ze.crossVectors(Qe,Xe),r[0]=Xe.x,r[4]=Ze.x,r[8]=Qe.x,r[1]=Xe.y,r[5]=Ze.y,r[9]=Qe.y,r[2]=Xe.z,r[6]=Ze.z,r[10]=Qe.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],A=r[10],j=r[14],M=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*ee+c*te,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*ee+f*te,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*ee+g*te,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*ee+b*te,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Ke.set(r[0],r[1],r[2]).length(),a=Ke.set(r[4],r[5],r[6]).length(),o=Ke.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],qe.copy(this);let s=1/i,c=1/a,l=1/o;return qe.elements[0]*=s,qe.elements[1]*=s,qe.elements[2]*=s,qe.elements[4]*=c,qe.elements[5]*=c,qe.elements[6]*=c,qe.elements[8]*=l,qe.elements[9]*=l,qe.elements[10]*=l,t.setFromRotationMatrix(qe),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=E,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let Ke=/*@__PURE__*/ new I,qe=/*@__PURE__*/ new Ge,Je=/*@__PURE__*/ new I(0,0,0),Ye=/*@__PURE__*/ new I(1,1,1),Xe=/*@__PURE__*/ new I,Ze=/*@__PURE__*/ new I,Qe=/*@__PURE__*/ new I,$e=/*@__PURE__*/ new Ge,et=/*@__PURE__*/ new ne;var tt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(j(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-j(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(j(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-j(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(j(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-j(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $e.makeRotationFromQuaternion(e),this.setFromRotationMatrix($e,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return et.setFromEuler(this),this.setFromQuaternion(et,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tt.DEFAULT_ORDER=`XYZ`;var nt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let rt=0,it=/*@__PURE__*/ new I,at=/*@__PURE__*/ new ne,ot=/*@__PURE__*/ new Ge,st=/*@__PURE__*/ new I,ct=/*@__PURE__*/ new I,lt=/*@__PURE__*/ new I,ut=/*@__PURE__*/ new ne,dt=/*@__PURE__*/ new I(1,0,0),ft=/*@__PURE__*/ new I(0,1,0),pt=/*@__PURE__*/ new I(0,0,1),mt={type:`added`},ht={type:`removed`},gt={type:`childadded`,child:null},_t={type:`childremoved`,child:null};var vt=class e extends D{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rt++}),this.uuid=A(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new tt,r=new ne,i=new I(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new R}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return at.setFromAxisAngle(e,t),this.quaternion.multiply(at),this}rotateOnWorldAxis(e,t){return at.setFromAxisAngle(e,t),this.quaternion.premultiply(at),this}rotateX(e){return this.rotateOnAxis(dt,e)}rotateY(e){return this.rotateOnAxis(ft,e)}rotateZ(e){return this.rotateOnAxis(pt,e)}translateOnAxis(e,t){return it.copy(e).applyQuaternion(this.quaternion),this.position.add(it.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dt,e)}translateY(e){return this.translateOnAxis(ft,e)}translateZ(e){return this.translateOnAxis(pt,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ot.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?st.copy(e):st.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ct.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ot.lookAt(ct,st,this.up):ot.lookAt(st,ct,this.up),this.quaternion.setFromRotationMatrix(ot),r&&(ot.extractRotation(r.matrixWorld),at.setFromRotationMatrix(ot),this.quaternion.premultiply(at.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mt),gt.child=e,this.dispatchEvent(gt),gt.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ht),_t.child=e,this.dispatchEvent(_t),_t.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ot.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ot.multiply(e.parent.matrixWorld)),e.applyMatrix4(ot),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mt),gt.child=e,this.dispatchEvent(gt),gt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ct,e,lt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ct,ut,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};vt.DEFAULT_UP=/*@__PURE__*/ new I(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;let yt=/*@__PURE__*/ new I,bt=/*@__PURE__*/ new I,xt=/*@__PURE__*/ new I,St=/*@__PURE__*/ new I,Ct=/*@__PURE__*/ new I,wt=/*@__PURE__*/ new I,Tt=/*@__PURE__*/ new I,Et=/*@__PURE__*/ new I,Dt=/*@__PURE__*/ new I,Ot=/*@__PURE__*/ new I,kt=/*@__PURE__*/ new q,At=/*@__PURE__*/ new q,jt=/*@__PURE__*/ new q;var Mt=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yt.subVectors(e,t),r.cross(yt);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yt.subVectors(r,t),bt.subVectors(n,t),xt.subVectors(e,t);let a=yt.dot(yt),o=yt.dot(bt),s=yt.dot(xt),c=bt.dot(bt),l=bt.dot(xt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,St)!==null&&St.x>=0&&St.y>=0&&St.x+St.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,St)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,St.x),s.addScaledVector(a,St.y),s.addScaledVector(o,St.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return kt.setScalar(0),At.setScalar(0),jt.setScalar(0),kt.fromBufferAttribute(e,t),At.fromBufferAttribute(e,n),jt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(kt,i.x),a.addScaledVector(At,i.y),a.addScaledVector(jt,i.z),a}static isFrontFacing(e,t,n,r){return yt.subVectors(n,t),bt.subVectors(e,t),yt.cross(bt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yt.subVectors(this.c,this.b),bt.subVectors(this.a,this.b),yt.cross(bt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ct.subVectors(r,n),wt.subVectors(i,n),Et.subVectors(e,n);let s=Ct.dot(Et),c=wt.dot(Et);if(s<=0&&c<=0)return t.copy(n);Dt.subVectors(e,r);let l=Ct.dot(Dt),u=wt.dot(Dt);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ct,a);Ot.subVectors(e,i);let f=Ct.dot(Ot),p=wt.dot(Ot);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Tt.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Tt,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ct,a).addScaledVector(wt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};let Nt={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pt={h:0,s:0,l:0},Ft={h:0,s:0,l:0};function It(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=x){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,V.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=V.workingColorSpace){return this.r=e,this.g=t,this.b=n,V.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=V.workingColorSpace){if(e=M(e,1),t=j(t,0,1),n=j(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=It(i,r,e+1/3),this.g=It(i,r,e),this.b=It(i,r,e-1/3)}return V.colorSpaceToWorking(this,r),this}setStyle(e,t=x){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=x){let n=Nt[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fe(e.r),this.g=fe(e.g),this.b=fe(e.b),this}copyLinearToSRGB(e){return this.r=H(e.r),this.g=H(e.g),this.b=H(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=x){return V.workingToColorSpace(Lt.copy(this),e),Math.round(j(Lt.r*255,0,255))*65536+Math.round(j(Lt.g*255,0,255))*256+Math.round(j(Lt.b*255,0,255))}getHexString(e=x){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=V.workingColorSpace){V.workingToColorSpace(Lt.copy(this),t);let n=Lt.r,r=Lt.g,i=Lt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=V.workingColorSpace){return V.workingToColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=x){V.workingToColorSpace(Lt.copy(this),e);let t=Lt.r,n=Lt.g,r=Lt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pt),this.setHSL(Pt.h+e,Pt.s+t,Pt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pt),e.getHSL(Ft);let n=te(Pt.h,Ft.h,t),r=te(Pt.s,Ft.s,t),i=te(Pt.l,Ft.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let Lt=/*@__PURE__*/ new Z;Z.NAMES=Nt;let Rt=0;var zt=class extends D{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=A(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=T,this.stencilZFail=T,this.stencilZPass=T,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let Vt=/*@__PURE__*/ new I,Ht=/*@__PURE__*/ new F,Ut=0;var Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ut++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=l,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXY(t,Ht.x,Ht.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=N(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=P(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=N(t,this.array)),t}setX(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=N(t,this.array)),t}setY(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=N(t,this.array)),t}setZ(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=N(t,this.array)),t}setW(e,t){return this.normalized&&(t=P(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array),r=P(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=P(t,this.array),n=P(n,this.array),r=P(r,this.array),i=P(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Gt=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Kt=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},qt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}};let Jt=0,Yt=/*@__PURE__*/ new Ge,Xt=/*@__PURE__*/ new vt,Zt=/*@__PURE__*/ new I,Qt=/*@__PURE__*/ new ye,$t=/*@__PURE__*/ new ye,en=/*@__PURE__*/ new I;var tn=class e extends D{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=A(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(B(e)?Kt:Gt)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new R().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return Xt.lookAt(e),Xt.updateMatrix(),this.applyMatrix4(Xt.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zt).negate(),this.translate(Zt.x,Zt.y,Zt.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new qt(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Qt.setFromBufferAttribute(n),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Le);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];$t.setFromBufferAttribute(n),this.morphTargetsRelative?(en.addVectors(Qt.min,$t.min),Qt.expandByPoint(en),en.addVectors(Qt.max,$t.max),Qt.expandByPoint(en)):(Qt.expandByPoint($t.min),Qt.expandByPoint($t.max))}Qt.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(en));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)en.fromBufferAttribute(a,t),o&&(Zt.fromBufferAttribute(e,t),en.add(Zt)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Wt(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let c=new I,l=new I,u=new I,d=new F,f=new F,p=new F,m=new I,h=new I;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new I,y=new I,b=new I,x=new I;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Wt(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}};let nn=/*@__PURE__*/ new Ge,rn=/*@__PURE__*/ new We,an=/*@__PURE__*/ new Le,on=/*@__PURE__*/ new I,sn=/*@__PURE__*/ new I,cn=/*@__PURE__*/ new I,ln=/*@__PURE__*/ new I,un=/*@__PURE__*/ new I,dn=/*@__PURE__*/ new I,fn=/*@__PURE__*/ new I,pn=/*@__PURE__*/ new I;var mn=class extends vt{constructor(e=new tn,t=new Bt){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){dn.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(un.fromBufferAttribute(s,e),a?dn.addScaledVector(un,r):dn.addScaledVector(un.sub(t),r))}t.add(dn)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),an.copy(n.boundingSphere),an.applyMatrix4(i),rn.copy(e.ray).recast(e.near),an.containsPoint(rn.origin)===!1&&(rn.intersectSphere(an,on)===null||rn.origin.distanceToSquared(on)>(e.far-e.near)**2)||(nn.copy(i).invert(),rn.copy(e.ray).applyMatrix4(nn),(n.boundingBox===null||rn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=gn(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=gn(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=gn(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=gn(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hn(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;pn.copy(s),pn.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(pn);return l<n.near||l>n.far?null:{distance:l,point:pn.clone(),object:e}}function gn(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,sn),e.getVertexPosition(c,cn),e.getVertexPosition(l,ln);let u=hn(e,t,n,r,sn,cn,ln,fn);if(u){let e=new I;Mt.getBarycoord(fn,sn,cn,ln,e),i&&(u.uv=Mt.getInterpolatedAttribute(i,s,c,l,e,new F)),a&&(u.uv1=Mt.getInterpolatedAttribute(a,s,c,l,e,new F)),o&&(u.normal=Mt.getInterpolatedAttribute(o,s,c,l,e,new I),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new I,materialIndex:0};Mt.getNormal(sn,cn,ln,t.normal),u.face=t,u.barycoord=e}return u}var _n=class e extends tn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new qt(c,3)),this.setAttribute(`normal`,new qt(l,3)),this.setAttribute(`uv`,new qt(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vn(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function yn(e){let t={};for(let n=0;n<e.length;n++){let r=vn(e[n]);for(let e in r)t[e]=r[e]}return t}function bn(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xn(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:V.workingColorSpace}let Sn={clone:vn,merge:yn};var Cn=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wn=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends zt{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cn,this.fragmentShader=wn,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vn(e.uniforms),this.uniformsGroups=bn(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},En=class extends vt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=E,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};let Dn=/*@__PURE__*/ new I,On=/*@__PURE__*/ new F,kn=/*@__PURE__*/ new F;var An=class extends En{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ee*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(k*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ee*2*Math.atan(Math.tan(k*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,On,kn),t.subVectors(kn,On)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(k*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jn=class extends vt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new An(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new An(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new An(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new An(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new An(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new An(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Mn=class extends K{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nn=class extends ve{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),i=new Tn({name:`CubemapFromEquirect`,uniforms:vn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new mn(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new jn(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pn=class extends vt{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let Fn={type:`move`};var In=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ln=class extends vt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tt,this.environmentIntensity=1,this.environmentRotation=new tt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=class extends K{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zn=class extends Wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let Bn=/*@__PURE__*/ new Ge,Vn=/*@__PURE__*/ new Ge,Hn=[],Un=/*@__PURE__*/ new ye,Wn=/*@__PURE__*/ new Ge,Gn=/*@__PURE__*/ new mn,Kn=/*@__PURE__*/ new Le;var qn=class extends mn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Wn)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ye),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bn),Un.copy(e.boundingBox).applyMatrix4(Bn),this.boundingBox.union(Un)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Le),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bn),Kn.copy(e.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(Kn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gn.geometry=this.geometry,Gn.material=this.material,Gn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kn.copy(this.boundingSphere),Kn.applyMatrix4(n),e.ray.intersectsSphere(Kn)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Bn),Vn.multiplyMatrices(n,Bn),Gn.matrixWorld=Vn,Gn.raycast(e,Hn);for(let e=0,n=Hn.length;e<n;e++){let n=Hn[e];n.instanceId=i,n.object=this,t.push(n)}Hn.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(r*this.count),r,this.count,m,l));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};let Jn=/*@__PURE__*/ new I,Yn=/*@__PURE__*/ new I,Xn=/*@__PURE__*/ new R;var Zn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jn.subVectors(n,t).cross(Yn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jn),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xn.getNormalMatrix(e),r=this.coplanarPoint(Jn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};let Qn=/*@__PURE__*/ new Le,$n=/*@__PURE__*/ new F(.5,.5),er=/*@__PURE__*/ new I;var tr=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,i=new Zn,a=new Zn){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=E,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);let t=$n.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(er.x=r.normal.x>0?e.max.x:e.min.x,er.y=r.normal.y>0?e.max.y:e.min.y,er.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(er)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nr=class extends K{constructor(e,t,n=c,r,a,o,s=i,l=i,u,d=f,p=1){if(d!==1026&&d!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:p},r,a,o,s,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new U(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rr=class extends K{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ir=class e extends tn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new qt(u,3)),this.setAttribute(`normal`,new qt(d,3)),this.setAttribute(`uv`,new qt(f,2));function _(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class e extends tn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new qt(p,3)),this.setAttribute(`normal`,new qt(m,3)),this.setAttribute(`uv`,new qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},or=class e extends tn{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new qt(s,3)),this.setAttribute(`normal`,new qt(c,3)),this.setAttribute(`uv`,new qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},sr=class extends zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cr=class extends zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lr=class extends zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ur=class extends zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var pr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},mr=class extends pr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:v,endingEnd:v}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case y:i=e,o=2*t-n;break;case b:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case y:a=e,s=2*n-t;break;case b:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hr=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gr=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_r=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dr(t,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dr(e.times,Array),values:dr(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case h:t=this.InterpolantFactoryMethodDiscrete;break;case g:t=this.InterpolantFactoryMethodLinear;break;case _:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return h;case this.InterpolantFactoryMethodLinear:return g;case this.InterpolantFactoryMethodSmooth:return _}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&fr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_r.prototype.ValueTypeName=``,_r.prototype.TimeBufferType=Float32Array,_r.prototype.ValueBufferType=Float32Array,_r.prototype.DefaultInterpolation=g;var vr=class extends _r{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName=`bool`,vr.prototype.ValueBufferType=Array,vr.prototype.DefaultInterpolation=h,vr.prototype.InterpolantFactoryMethodLinear=void 0,vr.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}};yr.prototype.ValueTypeName=`color`;var br=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}};br.prototype.ValueTypeName=`number`;var xr=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ne.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sr=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xr(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName=`quaternion`,Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends _r{constructor(e,t,n){super(e,t,n)}};Cr.prototype.ValueTypeName=`string`,Cr.prototype.ValueBufferType=Array,Cr.prototype.DefaultInterpolation=h,Cr.prototype.InterpolantFactoryMethodLinear=void 0,Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends _r{constructor(e,t,n,r){super(e,t,n,r)}};wr.prototype.ValueTypeName=`vector`;var Tr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Z(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};let Dr=/*@__PURE__*/ new Ge,Or=/*@__PURE__*/ new I,kr=/*@__PURE__*/ new I;var Ar=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new q(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Or.setFromMatrixPosition(e.matrixWorld),t.position.copy(Or),kr.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kr),t.updateMatrixWorld(),Dr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};let jr=/*@__PURE__*/ new Ge,Mr=/*@__PURE__*/ new I,Nr=/*@__PURE__*/ new I;var Pr=class extends Ar{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new F(4,2),this._viewportCount=6,this._viewports=[new q(2,1,1,1),new q(0,1,1,1),new q(3,1,1,1),new q(1,1,1,1),new q(3,0,1,1),new q(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Nr.copy(n.position),Nr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nr),n.updateMatrixWorld(),r.makeTranslation(-Mr.x,-Mr.y,-Mr.z),jr.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr,n.coordinateSystem,n.reversedDepth)}},Fr=class extends Tr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Pr}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ir=class extends En{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lr=class extends Ar{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Lr}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zr=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};let Br=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),Vr=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Hr=[`material`,`materials`,`bones`,`map`];var Ur=class{constructor(e,t,n){let r=n||Wr.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wr=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Br,``)}static parseTrackName(e){let t=Vr.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Hr.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wr.Composite=Ur,Wr.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Wr.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Wr.prototype.GetterByBindingType=[Wr.prototype._getValue_direct,Wr.prototype._getValue_array,Wr.prototype._getValue_arrayElement,Wr.prototype._getValue_toArray],Wr.prototype.SetterByBindingTypeAndVersioning=[[Wr.prototype._setValue_direct,Wr.prototype._setValue_direct_setNeedsUpdate,Wr.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wr.prototype._setValue_array,Wr.prototype._setValue_array_setNeedsUpdate,Wr.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wr.prototype._setValue_arrayElement,Wr.prototype._setValue_arrayElement_setNeedsUpdate,Wr.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wr.prototype._setValue_fromArray,Wr.prototype._setValue_fromArray_setNeedsUpdate,Wr.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Gr(e,t,n,r){let i=Kr(r);switch(n){case 1021:return e*t;case m:return e*t/i.components*i.byteLength;case 1029:return e*t/i.components*i.byteLength;case 1030:return e*t*2/i.components*i.byteLength;case 1031:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case d:return e*t*4/i.components*i.byteLength;case 1033:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Kr(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case u:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case c:case 1013:case l:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);
/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function qr(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Jr(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}let Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
}`},$={common:{diffuse:{value:/*@__PURE__*/ new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new R},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new R}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new R},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new R}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new R}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new R},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new R},normalScale:{value:/*@__PURE__*/ new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new R},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new R}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new R}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new R}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:/*@__PURE__*/ new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new R}},sprite:{diffuse:{value:/*@__PURE__*/ new Z(16777215)},opacity:{value:1},center:{value:/*@__PURE__*/ new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new R},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new R},alphaTest:{value:0}}},Yr={basic:{uniforms:/*@__PURE__*/ yn([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ yn([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new Z(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ yn([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new Z(0)},specular:{value:/*@__PURE__*/ new Z(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:/*@__PURE__*/ yn([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ yn([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:/*@__PURE__*/ new Z(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ yn([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ yn([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:/*@__PURE__*/ yn([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:/*@__PURE__*/ yn([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:/*@__PURE__*/ yn([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ yn([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new R},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new R}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:/*@__PURE__*/ yn([$.common,$.displacementmap,{referencePosition:{value:/*@__PURE__*/ new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:/*@__PURE__*/ yn([$.lights,$.fog,{color:{value:/*@__PURE__*/ new Z(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Yr.physical={uniforms:/*@__PURE__*/ yn([Yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new R},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new R},clearcoatNormalScale:{value:/*@__PURE__*/ new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new R},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new R},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new R},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new R},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new R},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new R},transmissionSamplerSize:{value:/*@__PURE__*/ new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new R},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new Z(0)},specularColor:{value:/*@__PURE__*/ new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new R},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new R},anisotropyVector:{value:/*@__PURE__*/ new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new R}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};let Xr={r:0,b:0,g:0},Zr=/*@__PURE__*/ new tt,Qr=/*@__PURE__*/ new Ge;function $r(e,t,n,r,i,a,o){let s=new Z(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new mn(new _n(1,1,1),new Tn({name:`BackgroundCubeMaterial`,uniforms:vn(Yr.backgroundCube.uniforms),vertexShader:Yr.backgroundCube.vertexShader,fragmentShader:Yr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Zr.copy(n.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qr.makeRotationFromEuler(Zr)),u.material.toneMapped=V.getTransfer(r.colorSpace)!==w,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new mn(new ar(2,2),new Tn({name:`BackgroundMaterial`,uniforms:vn(Yr.background.uniforms),vertexShader:Yr.background.vertexShader,fragmentShader:Yr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=V.getTransfer(r.colorSpace)!==w,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Xr,xn(e)),r.buffers.color.setClear(Xr.r,Xr.g,Xr.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function ei(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ti(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function ni(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function ri(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Zn,s=new R,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ii(e){let t=/* @__PURE__ */ new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new Nn(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=/* @__PURE__ */ new WeakMap}return{get:r,dispose:a}}let ai=[.125,.215,.35,.446,.526,.582],oi=/*@__PURE__*/ new Ir,si=/*@__PURE__*/ new Z,ci=null,li=0,ui=0,di=!1,fi=(1+Math.sqrt(5))/2,pi=1/fi,mi=[/*@__PURE__*/ new I(-fi,pi,0),/*@__PURE__*/ new I(fi,pi,0),/*@__PURE__*/ new I(-pi,0,fi),/*@__PURE__*/ new I(pi,0,fi),/*@__PURE__*/ new I(0,fi,-pi),/*@__PURE__*/ new I(0,fi,pi),/*@__PURE__*/ new I(-1,1,-1),/*@__PURE__*/ new I(1,1,-1),/*@__PURE__*/ new I(-1,1,1),/*@__PURE__*/ new I(1,1,1)],hi=/*@__PURE__*/ new I;var gi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hi}=i;ci=this._renderer.getRenderTarget(),li=this._renderer.getActiveCubeFace(),ui=this._renderer.getActiveMipmapLevel(),di=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Si(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xi(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ci,li,ui),this._renderer.xr.enabled=di,e.scissorTest=!1,yi(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ci=this._renderer.getRenderTarget(),li=this._renderer.getActiveCubeFace(),ui=this._renderer.getActiveMipmapLevel(),di=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:a,minFilter:a,generateMipmaps:!1,type:u,format:d,colorSpace:S,depthBuffer:!1},r=vi(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vi(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_i(r)),this._blurMaterial=bi(r,e,t)}return r}_compileMaterial(e){let t=new mn(this._lodPlanes[0],e);this._renderer.compile(t,oi)}_sceneToCubeUV(e,t,n,r,i){let a=new An(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(si),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new Bt({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new mn(new _n,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(si),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;yi(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Si()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xi());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new mn(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;yi(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,oi)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=mi[(r-t-1)%mi.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new mn(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):20;m>20&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let h=[],g=0;for(let e=0;e<20;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];yi(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,oi)}};function _i(e){let t=[],n=[],r=[],i=e,a=e-4+1+ai.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-4?s=ai[o-e+4-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=/* @__PURE__ */ new Float32Array(108),p=/* @__PURE__ */ new Float32Array(72),m=/* @__PURE__ */ new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new tn;h.setAttribute(`position`,new Wt(f,3)),h.setAttribute(`uv`,new Wt(p,2)),h.setAttribute(`faceIndex`,new Wt(m,1)),t.push(h),i>4&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function vi(e,t,n){let r=new ve(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function yi(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function bi(e,t,n){let r=/* @__PURE__ */ new Float32Array(20),i=new I(0,1,0);return new Tn({name:`SphericalGaussianBlur`,defines:{n:20,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ci(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function xi(){return new Tn({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ci(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Si(){return new Tn({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ci(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ci(){return`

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
	`}function wi(e){let t=/* @__PURE__ */ new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new gi(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new gi(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=/* @__PURE__ */ new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Ti(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&se(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ei(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(B(n)?Kt:Gt)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Di(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Oi(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ki(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new q;function a(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],m=0;e===!0&&(m=1),n===!0&&(m=2),a===!0&&(m=3);let h=o.attributes.position.count*m,g=1;h>t.maxTextureSize&&(g=Math.ceil(h/t.maxTextureSize),h=t.maxTextureSize);let _=new Float32Array(h*g*4*d),v=new J(_,h,g,d);v.type=l,v.needsUpdate=!0;let y=m*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=h*g*4*t;for(let t=0;t<r.count;t++){let s=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+s+0]=i.x,_[d+s+1]=i.y,_[d+s+2]=i.z,_[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),_[d+s+4]=i.x,_[d+s+5]=i.y,_[d+s+6]=i.z,_[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),_[d+s+8]=i.x,_[d+s+9]=i.y,_[d+s+10]=i.z,_[d+s+11]=l.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new F(h,g)},r.set(o,f);function p(){v.dispose(),r.delete(o),o.removeEventListener(`dispose`,p)}o.addEventListener(`dispose`,p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function Ai(e,t,n,r){let i=/* @__PURE__ */ new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=/* @__PURE__ */ new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}let ji=/*@__PURE__*/ new K,Mi=/*@__PURE__*/ new nr(1,1),Ni=/*@__PURE__*/ new J,Pi=/*@__PURE__*/ new Y,Fi=/*@__PURE__*/ new Mn,Ii=[],Li=[],Ri=/* @__PURE__ */ new Float32Array(16),zi=/* @__PURE__ */ new Float32Array(9),Bi=/* @__PURE__ */ new Float32Array(4);function Vi(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ii[i];if(a===void 0&&(a=new Float32Array(i),Ii[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hi(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ui(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wi(e,t){let n=Li[t];n===void 0&&(n=new Int32Array(t),Li[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ki(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2fv(this.addr,t),Ui(n,t)}}function qi(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hi(n,t))return;e.uniform3fv(this.addr,t),Ui(n,t)}}function Ji(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4fv(this.addr,t),Ui(n,t)}}function Yi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;Bi.set(r),e.uniformMatrix2fv(this.addr,!1,Bi),Ui(n,r)}}function Xi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;zi.set(r),e.uniformMatrix3fv(this.addr,!1,zi),Ui(n,r)}}function Zi(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hi(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ui(n,t)}else{if(Hi(n,r))return;Ri.set(r),e.uniformMatrix4fv(this.addr,!1,Ri),Ui(n,r)}}function Qi(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $i(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2iv(this.addr,t),Ui(n,t)}}function ea(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hi(n,t))return;e.uniform3iv(this.addr,t),Ui(n,t)}}function ta(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4iv(this.addr,t),Ui(n,t)}}function na(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ra(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hi(n,t))return;e.uniform2uiv(this.addr,t),Ui(n,t)}}function ia(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hi(n,t))return;e.uniform3uiv(this.addr,t),Ui(n,t)}}function aa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hi(n,t))return;e.uniform4uiv(this.addr,t),Ui(n,t)}}function oa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Mi.compareFunction=515,a=Mi):a=ji,n.setTexture2D(t||a,i)}function sa(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pi,i)}function ca(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fi,i)}function la(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ni,i)}function ua(e){switch(e){case 5126:return Gi;case 35664:return Ki;case 35665:return qi;case 35666:return Ji;case 35674:return Yi;case 35675:return Xi;case 35676:return Zi;case 5124:case 35670:return Qi;case 35667:case 35671:return $i;case 35668:case 35672:return ea;case 35669:case 35673:return ta;case 5125:return na;case 36294:return ra;case 36295:return ia;case 36296:return aa;case 35678:case 36198:case 36298:case 36306:case 35682:return oa;case 35679:case 36299:case 36307:return sa;case 35680:case 36300:case 36308:case 36293:return ca;case 36289:case 36303:case 36311:case 36292:return la}}function da(e,t){e.uniform1fv(this.addr,t)}function fa(e,t){let n=Vi(t,this.size,2);e.uniform2fv(this.addr,n)}function pa(e,t){let n=Vi(t,this.size,3);e.uniform3fv(this.addr,n)}function ma(e,t){let n=Vi(t,this.size,4);e.uniform4fv(this.addr,n)}function ha(e,t){let n=Vi(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ga(e,t){let n=Vi(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _a(e,t){let n=Vi(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function va(e,t){e.uniform1iv(this.addr,t)}function ya(e,t){e.uniform2iv(this.addr,t)}function ba(e,t){e.uniform3iv(this.addr,t)}function xa(e,t){e.uniform4iv(this.addr,t)}function Sa(e,t){e.uniform1uiv(this.addr,t)}function Ca(e,t){e.uniform2uiv(this.addr,t)}function wa(e,t){e.uniform3uiv(this.addr,t)}function Ta(e,t){e.uniform4uiv(this.addr,t)}function Ea(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||ji,a[e])}function Da(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pi,a[e])}function Oa(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fi,a[e])}function ka(e,t,n){let r=this.cache,i=t.length,a=Wi(n,i);Hi(r,a)||(e.uniform1iv(this.addr,a),Ui(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ni,a[e])}function Aa(e){switch(e){case 5126:return da;case 35664:return fa;case 35665:return pa;case 35666:return ma;case 35674:return ha;case 35675:return ga;case 35676:return _a;case 5124:case 35670:return va;case 35667:case 35671:return ya;case 35668:case 35672:return ba;case 35669:case 35673:return xa;case 5125:return Sa;case 36294:return Ca;case 36295:return wa;case 36296:return Ta;case 35678:case 36198:case 36298:case 36306:case 35682:return Ea;case 35679:case 36299:case 36307:return Da;case 35680:case 36300:case 36308:case 36293:return Oa;case 36289:case 36303:case 36311:case 36292:return ka}}var ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ua(t.type)}},Ma=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Aa(t.type)}},Na=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};let Pa=/(\w+)(\])?(\[|\.)?/g;function Fa(e,t){e.seq.push(t),e.map[t.id]=t}function Ia(e,t,n){let r=e.name,i=r.length;for(Pa.lastIndex=0;;){let a=Pa.exec(r),o=Pa.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fa(n,l===void 0?new ja(s,e,t):new Ma(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Na(s),Fa(n,e)),n=e}}}var La=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ia(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ra(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let za=0;function Ba(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}let Va=/*@__PURE__*/ new R;function Ha(e){V._getMatrix(Va,V.workingColorSpace,e);let t=`mat3( ${Va.elements.map(e=>e.toFixed(4))} )`;switch(V.getTransfer(e)){case C:return[t,`LinearTransferOETF`];case w:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ua(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ba(e.getShaderSource(t),r)}return i}function Wa(e,t){let n=Ha(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function Ga(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}let Ka=/*@__PURE__*/ new I;function qa(){return V.getLuminanceCoefficients(Ka),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ka.x.toFixed(4)}, ${Ka.y.toFixed(4)}, ${Ka.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ja(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Za).join(`
`)}function Ya(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xa(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Za(e){return e!==``}function Qa(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $a(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let eo=/^[ \t]*#include +<([\w\d./]+)>/gm;function to(e){return e.replace(eo,ro)}let no=/* @__PURE__ */ new Map;function ro(e,t){let n=Q[t];if(n===void 0){let e=no.get(t);if(e!==void 0)n=Q[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return to(n)}let io=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ao(e){return e.replace(io,oo)}function oo(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function so(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function co(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function lo(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function uo(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function fo(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function po(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function mo(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=co(n),l=lo(n),u=uo(n),d=fo(n),f=po(n),p=Ja(n),m=Ya(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Za).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Za).join(`
`),_.length>0&&(_+=`
`)):(g=[so(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Za).join(`
`),_=[so(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:Ga(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Wa(`linearToOutputTexel`,n.outputColorSpace),qa(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Za).join(`
`)),o=to(o),o=Qa(o,n),o=$a(o,n),s=to(s),s=Qa(s,n),s=$a(s,n),o=ao(o),s=ao(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Ra(i,i.VERTEX_SHADER,y),S=Ra(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ua(i,x,`vertex`),n=Ua(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new La(i,h),T=Xa(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,37297)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=za++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}let ho=0;var go=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _o(e),t.set(e,n)),n}},_o=class{constructor(e){this.id=ho++,this.code=e,this.usedTimes=0}};function vo(e,t,n,r,i,a,o){let s=new nt,c=new go,l=/* @__PURE__ */ new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),C=x&&x.mapping===306?x.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,ee,A;if(w){let e=Yr[w];O=e.vertexShader,k=e.fragmentShader}else O=a.vertexShader,k=a.fragmentShader,c.update(a),ee=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),te=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,P=!!a.map,F=!!a.matcap,ne=!!x,I=!!a.aoMap,L=!!a.lightMap,re=!!a.bumpMap,R=!!a.normalMap,z=!!a.displacementMap,B=!!a.emissiveMap,ie=!!a.metalnessMap,ae=!!a.roughnessMap,oe=a.anisotropy>0,se=a.clearcoat>0,ce=a.dispersion>0,le=a.iridescence>0,ue=a.sheen>0,de=a.transmission>0,fe=oe&&!!a.anisotropyMap,H=se&&!!a.clearcoatMap,pe=se&&!!a.clearcoatNormalMap,me=se&&!!a.clearcoatRoughnessMap,he=le&&!!a.iridescenceMap,U=le&&!!a.iridescenceThicknessMap,ge=ue&&!!a.sheenColorMap,W=ue&&!!a.sheenRoughnessMap,G=!!a.specularMap,K=!!a.specularColorMap,q=!!a.specularIntensityMap,_e=de&&!!a.transmissionMap,ve=de&&!!a.thicknessMap,J=!!a.gradientMap,Y=!!a.alphaMap,ye=a.alphaTest>0,be=!!a.alphaHash,xe=!!a.extensions,Se=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=e.toneMapping);let Ce={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:ee,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,batchingColor:N&&_._colorsTexture!==null,instancing:te,instancingColor:te&&_.instanceColor!==null,instancingMorph:te&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:S,alphaToCoverage:!!a.alphaToCoverage,map:P,matcap:F,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:C,aoMap:I,lightMap:L,bumpMap:re,normalMap:R,displacementMap:f&&z,emissiveMap:B,normalMapObjectSpace:R&&a.normalMapType===1,normalMapTangentSpace:R&&a.normalMapType===0,metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:fe,clearcoat:se,clearcoatMap:H,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,dispersion:ce,iridescence:le,iridescenceMap:he,iridescenceThicknessMap:U,sheen:ue,sheenColorMap:ge,sheenRoughnessMap:W,specularMap:G,specularColorMap:K,specularIntensityMap:q,transmission:de,transmissionMap:_e,thicknessMap:ve,gradientMap:J,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Y,alphaTest:ye,alphaHash:be,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:I&&h(a.aoMap.channel),lightMapUv:L&&h(a.lightMap.channel),bumpMapUv:re&&h(a.bumpMap.channel),normalMapUv:R&&h(a.normalMap.channel),displacementMapUv:z&&h(a.displacementMap.channel),emissiveMapUv:B&&h(a.emissiveMap.channel),metalnessMapUv:ie&&h(a.metalnessMap.channel),roughnessMapUv:ae&&h(a.roughnessMap.channel),anisotropyMapUv:fe&&h(a.anisotropyMap.channel),clearcoatMapUv:H&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:pe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:U&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:W&&h(a.sheenRoughnessMap.channel),specularMapUv:G&&h(a.specularMap.channel),specularColorMapUv:K&&h(a.specularColorMap.channel),specularIntensityMapUv:q&&h(a.specularIntensityMap.channel),transmissionMapUv:_e&&h(a.transmissionMap.channel),thicknessMapUv:ve&&h(a.thicknessMap.channel),alphaMapUv:Y&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(R||oe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(P||Y),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&V.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&a.emissiveMap.isVideoTexture===!0&&V.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:xe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(xe&&a.extensions.multiDraw===!0||N)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Yr[t];n=Sn.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new mo(e,n,t,a),u.push(r)),r}function C(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function w(e){c.remove(e)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:T}}function yo(){let e=/* @__PURE__ */ new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=/* @__PURE__ */ new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xo(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function So(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||bo),r.length>1&&r.sort(t||xo),i.length>1&&i.sort(t||xo)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Co(){let e=/* @__PURE__ */ new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new So,e.set(t,[i])):n>=r.length?(i=new So,r.push(i)):i=r[n],i}function n(){e=/* @__PURE__ */ new WeakMap}return{get:t,dispose:n}}function wo(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new I,color:new Z};break;case`SpotLight`:n={position:new I,direction:new I,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function To(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let Eo=0;function Do(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Oo(e){let t=new wo,n=To(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new Ge,o=new Ge;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Do);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Eo++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ko(e){let t=new Oo(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Ao(e){let t=/* @__PURE__ */ new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ko(e),t.set(n,[a])):r>=i.length?(a=new ko(e),i.push(a)):a=i[r],a}function r(){t=/* @__PURE__ */ new WeakMap}return{get:n,dispose:r}}function jo(e,t,n){let r=new tr,a=new F,o=new F,s=new q,c=new lr({depthPacking:3201}),l=new ur,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new tn;h.setAttribute(`position`,new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new mn(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new ve(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new ve(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}let Mo={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function No(e,t){function n(){let t=!1,n=new q,r=null,i=new q(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Mo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=/* @__PURE__ */ new WeakMap,l=/* @__PURE__ */ new WeakMap,u={},d={},f=/* @__PURE__ */ new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Z(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=M>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),I=new q().fromArray(F),L=new q().fromArray(ne);function re(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),de(!1),V(1),z(e.CULL_FACE),le(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ie(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function ae(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return m!==t&&(e.useProgram(t),m=t,!0)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(B(e.BLEND),h=!1);else if(h===!1&&(z(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(se[n],se[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ue(t,n){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),de(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),H(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function de(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function V(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function fe(t){t!==O&&(j&&e.lineWidth(t),O=t)}function H(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(k!==n||ee!==r)&&(e.polygonOffset(n,r),k=n,ee=r)):B(e.POLYGON_OFFSET_FILL)}function pe(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function me(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)}function he(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function U(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function W(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function G(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function K(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function _e(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function J(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Y(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ye(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))}function Se(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Ce(t,n){let r=l.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function we(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Te(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},N=null,P={},d={},f=/* @__PURE__ */ new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new Z(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:B,bindFramebuffer:ie,drawBuffers:ae,useProgram:oe,setBlending:le,setMaterial:ue,setFlipSided:de,setCullFace:V,setLineWidth:fe,setPolygonOffset:H,setScissorTest:pe,activeTexture:me,bindTexture:he,unbindTexture:U,compressedTexImage2D:ge,compressedTexImage3D:W,texImage2D:ye,texImage3D:be,updateUBOMapping:Ce,uniformBlockBinding:we,texStorage2D:J,texStorage3D:Y,texSubImage2D:G,texSubImage3D:K,compressedTexSubImage2D:_e,compressedTexSubImage3D:ve,scissor:xe,viewport:Se,reset:Te}}function Po(e,s,c,l,u,d,f){let m=s.has(`WEBGL_multisampled_render_to_texture`)?s.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new F,_=/* @__PURE__ */ new WeakMap,v,y=/* @__PURE__ */ new WeakMap,b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):ie(`canvas`)}function S(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=x(n,a));let o=t?x(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(o=e.R11F_G11F_B10F)),n===e.RGBA){let t=a?C:V.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&s.get(`EXT_color_buffer_float`),o}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),j(t),t.isVideoTexture&&_.delete(t)}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),te(t)}function j(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=y.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&M(e),Object.keys(r).length===0&&y.delete(n)}l.remove(e)}function M(t){let n=l.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=y.get(r);delete i[n.__cacheKey],f.memory.textures--}function te(t){let n=l.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),l.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=l.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),l.remove(r[t])}l.remove(t)}let N=0;function P(){N=0}function ne(){let e=N;return e>=u.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+u.maxTextures),N+=1,e}function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function L(t,n){let r=l.get(t);if(t.isVideoTexture&&J(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{de(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);c.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function re(t,n){let r=l.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?de(r,t,n):c.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function R(t,n){let r=l.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?de(r,t,n):c.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function z(t,n){let r=l.get(t);t.version>0&&r.__version!==t.version?fe(r,t,n):c.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let B={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ae={[i]:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,[a]:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,[o]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(t,n){if(n.type===1015&&s.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,B[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,B[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,B[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ae[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ae[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,oe[n.compareFunction])),s.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&s.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||l.get(n).__currentAnisotropy){let r=s.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,u.getMaxAnisotropy())),l.get(n).__currentAnisotropy=n.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=I(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,n,r,i){let a=t.updateRanges;if(a.length===0)c.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=le(r.start,n.width,4),c=le(t.start,n.width,4);r.start<=i+1&&s===c&&le(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),l=Math.ceil(o.count/4),u=s%n.width,d=Math.floor(s/n.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),c.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,i,n.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,s),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ce(t,n),o=n.source;c.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=l.get(o);if(o.version!==s.__version||a===!0){c.activeTexture(e.TEXTURE0+r);let t=V.getPrimaries(V.workingColorSpace),l=n.colorSpace===``?null:V.getPrimaries(n.colorSpace),f=n.colorSpace===``||t===l?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let m=S(n.image,!1,u.maxTextureSize);m=Y(n,m);let h=d.convert(n.format,n.colorSpace),g=d.convert(n.type),_=D(n.internalFormat,h,g,n.colorSpace,n.isVideoTexture);se(i,n);let v,y=n.mipmaps,b=n.isVideoTexture!==!0,x=s.__version===void 0||a===!0,C=o.dataReady,E=k(n,m);if(n.isDepthTexture)_=O(n.format===p,n.type),x&&(b?c.texStorage2D(e.TEXTURE_2D,1,_,m.width,m.height):c.texImage2D(e.TEXTURE_2D,0,_,m.width,m.height,0,h,g,null));else if(n.isDataTexture){if(y.length>0){b&&x&&c.texStorage2D(e.TEXTURE_2D,E,_,y[0].width,y[0].height);for(let t=0,n=y.length;t<n;t++)v=y[t],b?C&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,g,v.data):c.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,h,g,v.data);n.generateMipmaps=!1}else b?(x&&c.texStorage2D(e.TEXTURE_2D,E,_,m.width,m.height),C&&ue(n,m,h,g)):c.texImage2D(e.TEXTURE_2D,0,_,m.width,m.height,0,h,g,m.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){b&&x&&c.texStorage3D(e.TEXTURE_2D_ARRAY,E,_,y[0].width,y[0].height,m.depth);for(let t=0,r=y.length;t<r;t++)if(v=y[t],n.format!==1023){if(h!==null){if(b){if(C){if(n.layerUpdates.size>0){let r=Gr(v.width,v.height,n.format,n.type);for(let i of n.layerUpdates){let n=v.data.subarray(i*r/v.data.BYTES_PER_ELEMENT,(i+1)*r/v.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,v.width,v.height,1,h,n)}n.clearLayerUpdates()}else c.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,m.depth,h,v.data)}}else c.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,m.depth,0,v.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?C&&c.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,v.width,v.height,m.depth,h,g,v.data):c.texImage3D(e.TEXTURE_2D_ARRAY,t,_,v.width,v.height,m.depth,0,h,g,v.data)}else{b&&x&&c.texStorage2D(e.TEXTURE_2D,E,_,y[0].width,y[0].height);for(let t=0,r=y.length;t<r;t++)v=y[t],n.format===1023?b?C&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,g,v.data):c.texImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,h,g,v.data):h===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?C&&c.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,v.width,v.height,h,v.data):c.compressedTexImage2D(e.TEXTURE_2D,t,_,v.width,v.height,0,v.data)}}else if(n.isDataArrayTexture){if(b){if(x&&c.texStorage3D(e.TEXTURE_2D_ARRAY,E,_,m.width,m.height,m.depth),C){if(n.layerUpdates.size>0){let t=Gr(m.width,m.height,n.format,n.type);for(let r of n.layerUpdates){let n=m.data.subarray(r*t/m.data.BYTES_PER_ELEMENT,(r+1)*t/m.data.BYTES_PER_ELEMENT);c.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,m.width,m.height,1,h,g,n)}n.clearLayerUpdates()}else c.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)}}else c.texImage3D(e.TEXTURE_2D_ARRAY,0,_,m.width,m.height,m.depth,0,h,g,m.data)}else if(n.isData3DTexture)b?(x&&c.texStorage3D(e.TEXTURE_3D,E,_,m.width,m.height,m.depth),C&&c.texSubImage3D(e.TEXTURE_3D,0,0,0,0,m.width,m.height,m.depth,h,g,m.data)):c.texImage3D(e.TEXTURE_3D,0,_,m.width,m.height,m.depth,0,h,g,m.data);else if(n.isFramebufferTexture){if(x){if(b)c.texStorage2D(e.TEXTURE_2D,E,_,m.width,m.height);else{let t=m.width,n=m.height;for(let r=0;r<E;r++)c.texImage2D(e.TEXTURE_2D,r,_,t,n,0,h,g,null),t>>=1,n>>=1}}}else if(y.length>0){if(b&&x){let t=ye(y[0]);c.texStorage2D(e.TEXTURE_2D,E,_,t.width,t.height)}for(let t=0,n=y.length;t<n;t++)v=y[t],b?C&&c.texSubImage2D(e.TEXTURE_2D,t,0,0,h,g,v):c.texImage2D(e.TEXTURE_2D,t,_,h,g,v);n.generateMipmaps=!1}else if(b){if(x){let t=ye(m);c.texStorage2D(e.TEXTURE_2D,E,_,t.width,t.height)}C&&c.texSubImage2D(e.TEXTURE_2D,0,0,0,h,g,m)}else c.texImage2D(e.TEXTURE_2D,0,_,h,g,m);w(n)&&T(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function fe(t,n,r){if(n.image.length!==6)return;let i=ce(t,n),a=n.source;c.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=l.get(a);if(a.version!==o.__version||i===!0){c.activeTexture(e.TEXTURE0+r);let t=V.getPrimaries(V.workingColorSpace),s=n.colorSpace===``?null:V.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(n.image[e],!0,u.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Y(n,m[e]);let h=m[0],g=d.convert(n.format,n.colorSpace),_=d.convert(n.type),v=D(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,C=k(n,h);se(e.TEXTURE_CUBE_MAP,n);let E;if(f){y&&b&&c.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];n.format===1023?y?x&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&c.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):c.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(E=n.mipmaps,y&&b){E.length>0&&C++;let t=ye(m[0]);c.texStorage2D(e.TEXTURE_CUBE_MAP,C,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let n=0;n<E.length;n++){let r=E[n].image[t].image;y?x&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let n=0;n<E.length;n++){let r=E[n];y?x&&c.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):c.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}w(n)&&T(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function H(t,n,r,i,a,o){let s=d.convert(r.format,r.colorSpace),u=d.convert(r.type),f=D(r.internalFormat,s,u,r.colorSpace),p=l.get(n),h=l.get(r);if(h.__renderTarget=n,!p.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?c.texImage3D(a,o,f,t,r,n.depth,0,s,u,null):c.texImage2D(a,o,f,t,r,0,s,u,null)}c.bindFramebuffer(e.FRAMEBUFFER,t),ve(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,h.__webglTexture,0,_e(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,h.__webglTexture,o),c.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=_e(n);ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=D(a.internalFormat,o,s,a.colorSpace),l=_e(n);r&&ve(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):ve(n)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(c.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=l.get(n.depthTexture);r.__renderTarget=n,r.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),L(n.depthTexture,0);let i=r.__webglTexture,a=_e(n);if(n.depthTexture.format===1026)ve(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)ve(n)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function he(t){let n=l.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?me(n.__webglFramebuffer[0],t):me(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(c.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?c.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):c.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),pe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}c.bindFramebuffer(e.FRAMEBUFFER,null)}function U(t,n,r){let i=l.get(t);n!==void 0&&H(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&he(t)}function ge(t){let n=t.texture,r=l.get(t),i=l.get(n);t.addEventListener(`dispose`,A);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,f.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=l.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ve(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],c.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=D(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(r.__webglDepthRenderbuffer,t,!0)),c.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){c.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),se(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)H(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else H(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);w(n)&&T(e.TEXTURE_CUBE_MAP),c.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=l.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),c.bindTexture(s,o.__webglTexture),se(s,i),H(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),w(i)&&T(s)}c.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),c.bindTexture(a,i.__webglTexture),se(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)H(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else H(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);w(n)&&T(a),c.unbindTexture()}t.depthBuffer&&he(t)}function W(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(w(r)){let t=E(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),T(t),c.unbindTexture()}}}let G=[],K=[];function q(t){if(t.samples>0){if(ve(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=l.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)c.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),c.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);c.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?c.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):c.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<n.length;c++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let t=l.get(n[c]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),h===!0&&(G.length=0,K.length=0,G.push(e.COLOR_ATTACHMENT0+c),t.depthBuffer&&t.resolveDepthBuffer===!1&&(G.push(o),K.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,K)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,G))}if(c.bindFramebuffer(e.READ_FRAMEBUFFER,null),c.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){c.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=l.get(n[t]).__webglTexture;c.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}c.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&h){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function _e(e){return Math.min(u.maxSamples,e.samples)}function ve(e){let t=l.get(e);return e.samples>0&&s.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function J(e){let t=f.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function Y(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(V.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=ne,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=re,this.setTexture3D=R,this.setTextureCube=z,this.rebindTextures=U,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ve}function Fo(e,t){function n(n,r=``){let i,a=V.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tn({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mn(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lo=class extends D{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,l=1,u=null,m=null,h=null,g=null,_=null,v=null,y=typeof XRWebGLBinding<`u`,b=new Io,x={},S=t.getContextAttributes(),C=null,w=null,T=[],E=[],D=new F,O=null,k=new An;k.viewport=new q;let A=new An;A.viewport=new q;let j=[k,A],M=new zr,te=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=T[e];return t===void 0&&(t=new In,T[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=T[e];return t===void 0&&(t=new In,T[e]=t),t.getGripSpace()},this.getHand=function(e){let t=T[e];return t===void 0&&(t=new In,T[e]=t),t.getHandSpace()};function P(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=T[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,L);for(let e=0;e<T.length;e++){let t=E[e];t!==null&&(E[e]=null,T[e].disconnect(t))}te=null,N=null,b.reset();for(let e in x)delete x[e];e.setRenderTarget(C),_=null,g=null,h=null,r=null,w=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return g===null?_:g},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(m){if(r=m,r!==null){if(C=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,L),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;S.depth&&(o=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=S.stencil?p:f,a=S.stencil?1020:c);let l={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};h=this.getBinding(),g=h.createProjectionLayer(l),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),w=new ve(g.textureWidth,g.textureHeight,{format:d,type:s,depthTexture:new nr(g.textureWidth,g.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let n={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};_=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new ve(_.framebufferWidth,_.framebufferHeight,{format:d,type:s,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function L(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,T[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<T.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=T[r];i&&i.connect(n)}}let re=new I,R=new I;function z(e,t,n){re.setFromMatrixPosition(t.matrixWorld),R.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(R),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function B(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;b.texture!==null&&(b.depthNear>0&&(t=b.depthNear),b.depthFar>0&&(n=b.depthFar)),M.near=A.near=k.near=t,M.far=A.far=k.far=n,(te!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,N=M.far),M.layers.mask=e.layers.mask|6,k.layers.mask=M.layers.mask&3,A.layers.mask=M.layers.mask&5;let i=e.parent,a=M.cameras;B(M,i);for(let e=0;e<a.length;e++)B(a[e],i);a.length===2?z(M,k,A):M.projectionMatrix.copy(k.projectionMatrix),ie(e,M,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ee*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(g!==null||_!==null)return l},this.setFoveation=function(e){l=e,g!==null&&(g.fixedFoveation=e),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=e)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)},this.getCameraTexture=function(e){return x[e]};let ae=null;function oe(t,i){if(m=i.getViewerPose(u||a),v=i,m!==null){let t=m.views;_!==null&&(e.setRenderTargetFramebuffer(w,_.framebuffer),e.setRenderTarget(w));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(_!==null)a=_.getViewport(r);else{let t=h.getViewSubImage(g,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(w,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(w))}let o=j[n];o===void 0&&(o=new An,o.layers.enable(n),o.viewport=new q,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){h=n.getBinding();let e=h.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&b.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),h=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=x[n];e||(e=new rr,x[n]=e);let t=h.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<T.length;e++){let t=E[e],n=T[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),v=null}let se=new qr;se.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}};let Ro=/*@__PURE__*/ new tt,zo=/*@__PURE__*/ new Ge;function Bo(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,xn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ro.copy(o),Ro.x*=-1,Ro.y*=-1,Ro.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Ro.y*=-1,Ro.z*=-1),e.envMapRotation.value.setFromMatrix4(zo.makeRotationFromEuler(Ro)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Vo(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Ho=class{constructor(e={}){let{canvas:t=ae(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=/* @__PURE__ */ new Uint32Array(4),_=/* @__PURE__ */ new Int32Array(4),v=null,y=null,b=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1;this._outputColorSpace=x;let D=0,O=0,k=null,ee=-1,A=null,j=new q,M=new q,te=null,N=new Z(0),P=0,F=t.width,ne=t.height,L=1,re=null,R=null,z=new q(0,0,F,ne),B=new q(0,0,F,ne),ie=!1,oe=new tr,le=!1,ue=!1,de=new Ge,fe=new I,H=new q,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function he(){return k===null?L:1}let U=n;function ge(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,Re,!1),t.addEventListener(`webglcontextrestored`,ze,!1),t.addEventListener(`webglcontextcreationerror`,Be,!1),U===null){let t=`webgl2`;if(U=ge(t,e),U===null)throw ge(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let W,G,K,_e,J,Y,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie;function Le(){W=new Ti(U),W.init(),Pe=new Fo(U,W),G=new ni(U,W,e,Pe),K=new No(U,W),G.reversedDepthBuffer&&m&&K.buffers.depth.setReversed(!0),_e=new Oi(U),J=new yo,Y=new Po(U,W,K,J,G,Pe,_e),ye=new ii(w),be=new wi(w),xe=new Jr(U),Fe=new ei(U,xe),Se=new Ei(U,xe,_e,Fe),Ce=new Ai(U,Se,xe,_e),je=new ki(U,G,Y),Oe=new ri(J),we=new vo(w,ye,be,W,G,Fe,Oe),Te=new Bo(w,J),Ee=new Co,De=new Ao(W),Ae=new $r(w,ye,be,K,Ce,h,l),ke=new jo(w,Ce,G),Ie=new Vo(U,_e,G,K),Me=new ti(U,W,_e),Ne=new Di(U,W,_e),_e.programs=we.programs,w.capabilities=G,w.extensions=W,w.properties=J,w.renderLists=Ee,w.shadowMap=ke,w.state=K,w.info=_e}Le();let X=new Lo(w,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=W.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=W.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(F,ne,!1))},this.getSize=function(e){return e.set(F,ne)},this.setSize=function(e,n,r=!0){X.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,ne=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,ne*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,ne=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(j)},this.getViewport=function(e){return e.copy(z)},this.setViewport=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),K.viewport(j.copy(z).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(B)},this.setScissor=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),K.scissor(M.copy(B).multiplyScalar(L).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){K.setScissorTest(ie=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){R=e},this.getClearColor=function(e){return e.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(k!==null){let t=k.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=k.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Ae.getClearColor(),r=Ae.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(g[0]=i,g[1]=a,g[2]=o,g[3]=r,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferiv(U.COLOR,0,_))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Re,!1),t.removeEventListener(`webglcontextrestored`,ze,!1),t.removeEventListener(`webglcontextcreationerror`,Be,!1),Ae.dispose(),Ee.dispose(),De.dispose(),J.dispose(),ye.dispose(),be.dispose(),Ce.dispose(),Fe.dispose(),Ie.dispose(),we.dispose(),X.dispose(),X.removeEventListener(`sessionstart`,Je),X.removeEventListener(`sessionend`,Ye),Xe.stop()};function Re(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),T=!0}function ze(){console.log(`THREE.WebGLRenderer: Context Restored.`),T=!1;let e=_e.autoReset,t=ke.enabled,n=ke.autoUpdate,r=ke.needsUpdate,i=ke.type;Le(),_e.autoReset=e,ke.enabled=t,ke.autoUpdate=n,ke.needsUpdate=r,ke.type=i}function Be(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ve(e){let t=e.target;t.removeEventListener(`dispose`,Ve),He(t)}function He(e){Ue(e),J.remove(e)}function Ue(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){we.releaseProgram(e)}),e.isShaderMaterial&&we.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=at(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Se.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Fe.setup(i,r,s,n,c);let h,g=Me;if(c!==null&&(h=xe.get(c),g=Ne,g.setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*he()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*he()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)se(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(W.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xe.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function We(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nt(e,t,n),e.side=0,e.needsUpdate=!0,nt(e,t,n),e.side=2):nt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=De.get(n),y.init(t),C.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];We(a,n,e),r.add(a)}else We(t,n,e),r.add(t)}}),y=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){J.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}W.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ke=null;function qe(e){Ke&&Ke(e)}function Je(){Xe.stop()}function Ye(){Xe.start()}let Xe=new qr;Xe.setAnimationLoop(qe),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){Ke=e,X.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},X.addEventListener(`sessionstart`,Je),X.addEventListener(`sessionend`,Ye),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(T===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(t),t=X.getCamera()),e.isScene===!0&&e.onBeforeRender(w,e,t,k),y=De.get(e,C.length),y.init(t),C.push(y),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(de,E,t.reversedDepth),ue=this.localClippingEnabled,le=Oe.init(this.clippingPlanes,ue),v=Ee.get(e,b.length),v.init(),b.push(v),X.enabled===!0&&X.isPresenting===!0){let e=w.xr.getDepthSensingMesh();e!==null&&Ze(e,t,-1/0,w.sortObjects)}Ze(e,t,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(re,R),me=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,me&&Ae.addToRenderList(v,e),this.info.render.frame++,le===!0&&Oe.beginShadows();let n=y.state.shadowsArray;ke.render(n,e,t),le===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];$e(r,i,e,a)}me&&Ae.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Qe(v,e,r,r.viewport)}}else i.length>0&&$e(r,i,e,t),me&&Ae.render(e),Qe(v,e,t);k!==null&&O===0&&(Y.updateMultisampleRenderTarget(k),Y.updateRenderTargetMipmap(k)),e.isScene===!0&&e.onAfterRender(w,e,t),Fe.resetDefaultState(),ee=-1,A=null,C.pop(),C.length>0?(y=C[C.length-1],le===!0&&Oe.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function Ze(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&H.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let t=Ce.update(e),i=e.material;i.visible&&v.push(e,t,i,n,H.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=Ce.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),H.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),H.copy(e.boundingSphere.center)),H.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,H.z,o)}}else i.visible&&v.push(e,t,i,n,H.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ze(i[e],t,n,r)}function Qe(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),le===!0&&Oe.setGlobalState(w.clippingPlanes,n),r&&K.viewport(j.copy(r)),i.length>0&&et(i,t,n),a.length>0&&et(a,t,n),o.length>0&&et(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function $e(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new ve(1,1,{generateMipmaps:!0,type:W.has(`EXT_color_buffer_half_float`)||W.has(`EXT_color_buffer_float`)?u:s,minFilter:o,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:V.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],c=r.viewport||j;a.setSize(c.z*w.transmissionResolutionScale,c.w*w.transmissionResolutionScale);let l=w.getRenderTarget(),d=w.getActiveCubeFace(),f=w.getActiveMipmapLevel();w.setRenderTarget(a),w.getClearColor(N),P=w.getClearAlpha(),P<1&&w.setClearColor(16777215,.5),w.clear(),me&&Ae.render(n);let p=w.toneMapping;w.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),le===!0&&Oe.setGlobalState(w.clippingPlanes,r),et(e,n,r),Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a),W.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,tt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a))}w.setRenderTarget(l,d,f),w.setClearColor(N,P),m!==void 0&&(r.viewport=m),w.toneMapping=p}function et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tt(o,t,n,s,l,c)}}function tt(e,t,n,r,i,a){e.onBeforeRender(w,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(w,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=2):w.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(w,t,n,r,i,a)}function nt(e,t,n){t.isScene!==!0&&(t=pe);let r=J.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=we.getParameters(e,i.state,a,t,n),c=we.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?be:ye).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ve),l=/* @__PURE__ */ new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return it(e,s),u}else s.uniforms=we.getUniforms(e),e.onBeforeCompile(s,w),u=we.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Oe.uniform),it(e,s),r.needsLights=st(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function rt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=La.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function it(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function at(e,t,n,r,i){t.isScene!==!0&&(t=pe),Y.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:S,c=(r.isMeshStandardMaterial?be:ye).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(m=w.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=J.get(r),v=y.state.lights;if(le===!0&&(ue===!0||e!==A)){let t=e===A&&r.id===ee;Oe.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Oe.numPlanes||_.numIntersection!==Oe.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=nt(r,t,i));let C=!1,T=!1,E=!1,D=x.getUniforms(),O=_.uniforms;if(K.useProgram(x.program)&&(C=!0,T=!0,E=!0),r.id!==ee&&(ee=r.id,T=!0),C||A!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(U,`projectionMatrix`,e.projectionMatrix),D.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(U,fe.setFromMatrixPosition(e.matrixWorld)),G.logarithmicDepthBuffer&&D.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),A!==e&&(A=e,T=!0,E=!0)}if(i.isSkinnedMesh){D.setOptional(U,i,`bindMatrix`),D.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(U,`boneTexture`,e.boneTexture,Y))}i.isBatchedMesh&&(D.setOptional(U,i,`batchingTexture`),D.setValue(U,`batchingTexture`,i._matricesTexture,Y),D.setOptional(U,i,`batchingIdTexture`),D.setValue(U,`batchingIdTexture`,i._indirectTexture,Y),D.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(U,`batchingColorTexture`,i._colorsTexture,Y));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&je.update(i,n,x),(T||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,D.setValue(U,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(O.envMap.value=c,O.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),T&&(D.setValue(U,`toneMappingExposure`,w.toneMappingExposure),_.needsLights&&ot(O,E),a&&r.fog===!0&&Te.refreshFogUniforms(O,a),Te.refreshMaterialUniforms(O,r,L,ne,y.state.transmissionRenderTarget[e.id]),La.upload(U,rt(_),O,Y)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(La.upload(U,rt(_),O,Y),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(U,`center`,i.center),D.setValue(U,`modelViewMatrix`,i.modelViewMatrix),D.setValue(U,`normalMatrix`,i.normalMatrix),D.setValue(U,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ie.update(n,x),Ie.bind(n,x)}}return x}function ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function st(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let ct=U.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){k=e,D=t,O=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=J.get(e);if(s.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(U.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Y.setupRenderTarget(e);else if(s.__hasExternalTextures)Y.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Y.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Y.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,j.copy(e.viewport),M.copy(e.scissor),te=e.scissorTest}else j.copy(z).multiplyScalar(L).floor(),M.copy(B).multiplyScalar(L).floor(),te=ie;if(n!==0&&(i=ct),K.bindFramebuffer(U.FRAMEBUFFER,i)&&r&&K.drawBuffers(e,i),K.viewport(j),K.scissor(M),K.setScissorTest(te),a){let r=J.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){K.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!G.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!G.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s),U.readPixels(t,n,r,i,Pe.convert(c),Pe.convert(l),a))}finally{let e=k===null?null:J.get(k).__webglFramebuffer;K.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){K.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!G.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!G.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,d),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s),U.readPixels(t,n,r,i,Pe.convert(l),Pe.convert(u),0);let f=k===null?null:J.get(k).__webglFramebuffer;K.bindFramebuffer(U.FRAMEBUFFER,f);let p=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ce(U,p,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,d),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.deleteBuffer(d),U.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Y.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()};let lt=U.createFramebuffer(),ut=U.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(se(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Pe.convert(t.format),_=Pe.convert(t.type),v;t.isData3DTexture?(Y.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Y.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(Y.setTexture2D(t,0),v=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(U.UNPACK_ROW_LENGTH),b=U.getParameter(U.UNPACK_IMAGE_HEIGHT),x=U.getParameter(U.UNPACK_SKIP_PIXELS),S=U.getParameter(U.UNPACK_SKIP_ROWS),C=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,l),U.pixelStorei(U.UNPACK_SKIP_ROWS,u),U.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);K.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,o,s,f,p,o,s,U.DEPTH_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);K.bindFramebuffer(U.READ_FRAMEBUFFER,lt),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,ut);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,o,s,f,p,o,s,U.COLOR_BUFFER_BIT,U.NEAREST);K.bindFramebuffer(U.READ_FRAMEBUFFER,null),K.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(U.UNPACK_ROW_LENGTH,y),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(U.UNPACK_SKIP_PIXELS,x),U.pixelStorei(U.UNPACK_SKIP_ROWS,S),U.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&U.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&Y.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Y.setTextureCube(e,0):e.isData3DTexture?Y.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Y.setTexture2DArray(e,0):Y.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){D=0,O=0,k=null,K.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return E}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=V._getDrawingBufferColorSpace(e),t.unpackColorSpace=V._getUnpackColorSpace()}},Uo=class extends Ln{constructor(){super();let e=new _n;e.deleteAttribute(`uv`);let t=new sr({side:1}),n=new sr,r=new Fr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new mn(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new qn(e,n,6),o=new vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new mn(e,Wo(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new mn(e,Wo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new mn(e,Wo(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new mn(e,Wo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new mn(e,Wo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new mn(e,Wo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=/* @__PURE__ */ new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wo(e){return new cr({color:0,emissive:16777215,emissiveIntensity:e})}let Go=9030;function Ko(){let e=Uint8Array.from(atob(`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+wMITKYB+wMwS6YBKgQITB0BKgQwSx0BRgQITJAARgQwS5AAUAQITAAAUAQwSwAARgQITHD/RgQwS3D/KgQITOP+KgQwS+P++wMITFr++wMwS1r+vAMITNj9vAMwS9j9awMITGD9awMwS2D9DAMITPT8DAMwS/T8oAIITJX8oAIwS5X8KAIITET8KAIwS0T8pgEITAX8pgEwSwX8HQEITNb7HQEwS9b7kAAITLr7kAAwS7r7AAAITLD7AAAwS7D7cP8ITLr7cP8wS7r74/4ITNb74/4wS9b7Wv4ITAX8Wv4wSwX82P0ITET82P0wS0T8YP0ITJX8YP0wS5X89PwITPT89PwwS/T8lfwITGD9lfwwS2D9RPwITNj9RPwwS9j9BfwITFr+BfwwS1r+1vsITOP+1vswS+P+uvsITHD/uvswS3D/sPsITAAAsPswSwAAuvsITJAAuvswS5AA1vsITB0B1vswSx0BBfwITKYBBfwwS6YBRPwITCgCRPwwSygClfwITKAClfwwS6AC9PwITAwD9PwwSwwDYP0ITGsDYP0wS2sD2P0ITLwD2P0wS7wDWv4ITPsDWv4wS/sD4/4ITCoE4/4wSyoEcP8ITEYEcP8wS0YEAAAITFAEkAAITEYEAAAITAAAHQEITCoEpgEITPsDKAIITLwDoAIITGsDDAMITAwDawMITKACvAMITCgC+wMITKYBKgQITB0BRgQITJAAUAQITAAARgQITHD/KgQITOP++wMITFr+vAMITNj9awMITGD9DAMITPT8oAIITJX8KAIITET8pgEITAX8HQEITNb7kAAITLr7AAAITLD7cP8ITLr74/4ITNb7Wv4ITAX82P0ITET8YP0ITJX89PwITPT8lfwITGD9RPwITNj9BfwITFr+1vsITOP+uvsITHD/sPsITAAAuvsITJAA1vsITB0BBfwITKYBRPwITCgClfwITKAC9PwITAwDYP0ITGsD2P0ITLwDWv4ITPsD4/4ITCoEcP8ITEYEkAAwS0YEAAAwS1AEAAAwSwAAHQEwSyoEpgEwS/sDKAIwS7wDoAIwS2sDDAMwSwwDawMwS6ACvAMwSygC+wMwS6YBKgQwSx0BRgQwS5AAUAQwSwAARgQwS3D/KgQwS+P++wMwS1r+vAMwS9j9awMwS2D9DAMwS/T8oAIwS5X8KAIwS0T8pgEwSwX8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MgHvUgEFOAEsUwEFMgFpUwEFIAGkUwEFAwHaUwEF3AAJVAEFrQAwVAEFdwBNVAEFPABeVAEFAABkVAEFxP9eVAEFif9NVAEFU/8wVAEFJP8JVAEF/f7aUwEF4P6kUwEFzv5pUwEFyP4sUwEFzv7vUgEF4P61UgEF/f5/UgEFJP9QUgEFU/8pUgEFif8MUgEFxP/6UQEFPAD6UeAEAAD0UeAEAAAsU+AEdwAMUuAErQApUuAE3ABQUuAEAwF/UuAEIAG1UuAEMgHvUuAEOAEsU+AEMgFpU+AEIAGkU+AEAwHaU+AE3AAJVOAErQAwVOAEdwBNVOAEPABeVOAEAABkVOAExP9eVOAEif9NVOAEU/8wVOAEJP8JVOAE/f7aU+AE4P6kU+AEzv5pU+AEyP4sU+AEzv7vUuAE4P61UuAE/f5/UuAEJP9QUuAEU/8pUuAEif8MUuAExP/6UeAEAADIUhkFAADIUgEFGgDLUhkFGgDLUgEFMgDVUhkFMgDVUgEFRwDlUhkFRwDlUgEFVwD6UhkFVwD6UgEFYQASUxkFYQASUwEFZAAsUxkFZAAsUwEFYQBGUxkFYQBGUwEFVwBfUxkFVwBfUwEFRwB0UxkFRwB0UwEFMgCEUxkFMgCEUwEFGgCOUxkFGgCOUwEFAACRUxkFAACRUwEF5v+OUxkF5v+OUwEFzv+EUxkFzv+EUwEFuf90UxkFuf90UwEFqf9fUxkFqf9fUwEFn/9GUxkFn/9GUwEFnP8sUxkFnP8sUwEFn/8SUxkFn/8SUwEFqf/6UhkFqf/6UgEFuf/lUhkFuf/lUgEFzv/VUhkFzv/VUgEF5v/LUhkF5v/LUgEFAADIUhkFGgDLUhkFAAAsUxkFMgDVUhkFRwDlUhkFVwD6UhkFYQASUxkFZAAsUxkFYQBGUxkFVwBfUxkFRwB0UxkFMgCEUxkFGgCOUxkFAACRUxkF5v+OUxkFzv+EUxkFuf90UxkFqf9fUxkFn/9GUxkFnP8sUxkFn/8SUxkFqf/6UhkFuf/lUhkFzv/VUhkF5v/LUhkFGgDLUgEFAADIUgEFAAAsUwEFMgDVUgEFRwDlUgEFVwD6UgEFYQASUwEFZAAsUwEFYQBGUwEFVwBfUwEFRwB0UwEFMgCEUwEFGgCOUwEFAACRUwEF5v+OUwEFzv+EUwEFuf90UwEFqf9fUwEFn/9GUwEFnP8sUwEFn/8SUwEFqf/6UgEFuf/lUgEFzv/VUgEF5v/LUgEFqu8KUAADAe/nTwADwu+UT/YCGe9xT/YC2u8iT9oCMe/+TtoC8e+0TqwCSO+RTqwCBvBQTm0CXe8tTm0CGfD2TR8Cb+/TTR8CKPCqTcMBf++GTcMBNfBsTVwBjO9JTVwBP/A/Te0Ale8cTe0ARPAjTXgAm+8ATXgARvAaTQAAne/3TAAARPAjTYj/m+8ATYj/P/A/TRP/le8cTRP/NfBsTaT+jO9JTaT+KPCqTT3+f++GTT3+GfD2TeH9b+/TTeH9BvBQTpP9Xe8tTpP98e+0TlT9SO+RTlT92u8iTyb9Me/+Tib9wu+UTwr9Ge9xTwr9qu8KUAD9Ae/nTwD9ke9/UAr96O5cUAr9eu/yUCb90O7PUCb9Y+9fUVT9uu48UVT9Tu/EUZP9pe6hUZP9O+8eUuH9ku76UeH9K+9qUj3+gu5HUj3+H++oUqT+de6FUqT+Fe/VUhP/bO6yUhP/EO/xUoj/Zu7NUoj/Du/6UgAAZO7XUgAAEO/xUngAZu7NUngAFe/VUu0AbO6yUu0AH++oUlwBde6FUlwBK+9qUsMBgu5HUsMBO+8eUh8Cku76UR8CTu/EUW0Cpe6hUW0CY+9fUawCuu48UawCeu/yUNoC0O7PUNoCke9/UPYC6O5cUPYCqu8KUAADwu+UT/YCqu8KUAAA2u8iT9oC8e+0TqwCBvBQTm0CGfD2TR8CKPCqTcMBNfBsTVwBP/A/Te0ARPAjTXgARvAaTQAARPAjTYj/P/A/TRP/NfBsTaT+KPCqTT3+GfD2TeH9BvBQTpP98e+0TlT92u8iTyb9wu+UTwr9qu8KUAD9ke9/UAr9eu/yUCb9Y+9fUVT9Tu/EUZP9O+8eUuH9K+9qUj3+H++oUqT+Fe/VUhP/EO/xUoj/Du/6UgAAEO/xUngAFe/VUu0AH++oUlwBK+9qUsMBO+8eUh8CTu/EUW0CY+9fUawCeu/yUNoCke9/UPYCGe9xT/YCAe/nTwADAe/nTwAAMe/+TtoCSO+RTqwCXe8tTm0Cb+/TTR8Cf++GTcMBjO9JTVwBle8cTe0Am+8ATXgAne/3TAAAm+8ATYj/le8cTRP/jO9JTaT+f++GTT3+b+/TTeH9Xe8tTpP9SO+RTlT9Me/+Tib9Ge9xTwr9Ae/nTwD96O5cUAr90O7PUCb9uu48UVT9pe6hUZP9ku76UeH9gu5HUj3+de6FUqT+bO6yUhP/Zu7NUoj/ZO7XUgAAZu7NUngAbO6yUu0Ade6FUlwBgu5HUsMBku76UR8Cpe6hUW0Cuu48UawC0O7PUNoC6O5cUPYCQ/U0UfsC/fQlUfsCXPW/UPECFfWwUPECc/VNUNUCLfU+UNUCivXhT6gCQ/XST6gCn/V9T2kCWPVuT2kCsfUkTxsCa/UVTxsCwfXXTsABevXJTsABzvWaTloBh/WLTloB1/VtTusAkfVfTusA3fVSTncAlvVDTncA3/VJTgAAmPU6TgAA3fVSTon/lvVDTon/1/VtThX/kfVfThX/zvWaTqb+h/WLTqb+wfXXTkD+evXJTkD+sfUkT+X9a/UVT+X9n/V9T5f9WPVuT5f9ivXhT1j9Q/XST1j9c/VNUCv9LfU+UCv9XPW/UA/9FfWwUA/9Q/U0UQX9/fQlUQX9K/WpUQ/95fSaUQ/9E/UbUiv9zfQMUiv9/fSHUlj9tvR4Ulj96PTrUpf9ofTcUpf91fREU+X9j/Q2U+X9xvSQU0D+f/SCU0D+ufTOU6b+cvS/U6b+sPT7UxX/afTsUxX/qvQWVIn/Y/QHVIn/qPQfVAAAYfQQVAAAqvQWVHcAY/QHVHcAsPT7U+sAafTsU+sAufTOU1oBcvS/U1oBxvSQU8ABf/SCU8AB1fREUxsCj/Q2UxsC6PTrUmkCofTcUmkC/fSHUqgCtvR4UqgCE/UbUtUCzfQMUtUCK/WpUfEC5fSaUfECQ/U0UfsCXPW/UPECQ/U0UQAAc/VNUNUCivXhT6gCn/V9T2kCsfUkTxsCwfXXTsABzvWaTloB1/VtTusA3fVSTncA3/VJTgAA3fVSTon/1/VtThX/zvWaTqb+wfXXTkD+sfUkT+X9n/V9T5f9ivXhT1j9c/VNUCv9XPW/UA/9Q/U0UQX9K/WpUQ/9E/UbUiv9/fSHUlj96PTrUpf91fREU+X9xvSQU0D+ufTOU6b+sPT7UxX/qvQWVIn/qPQfVAAAqvQWVHcAsPT7U+sAufTOU1oBxvSQU8AB1fREUxsC6PTrUmkC/fSHUqgCE/UbUtUCK/WpUfECFfWwUPEC/fQlUfsC/fQlUQAALfU+UNUCQ/XST6gCWPVuT2kCa/UVTxsCevXJTsABh/WLTloBkfVfTusAlvVDTncAmPU6TgAAlvVDTon/kfVfThX/h/WLTqb+evXJTkD+a/UVT+X9WPVuT5f9Q/XST1j9LfU+UCv9FfWwUA/9/fQlUQX95fSaUQ/9zfQMUiv9tvR4Ulj9ofTcUpf9j/Q2U+X9f/SCU0D+cvS/U6b+afTsUxX/Y/QHVIn/YfQQVAAAY/QHVHcAafTsU+sAcvS/U1oBf/SCU8ABj/Q2UxsCofTcUmkCtvR4UqgCzfQMUtUC5fSaUfEC9CR59CR5DDdxDDdxJUdiJUdiPFJMPFJMTlcwTlcwW1YSW1YSYk/zYk/zYkPUYkPUWzK5WzK5Tx2iTx2iPQeRPQeRJ/GJJ/GJDtuIDtuI9ceQ9ceQ3Lif3Lifxq21xq21tKjQtKjQp6nvp6nvoK8NoK8NoLwsoLwsps1Ips1Is+Ffs+Ffxfdvxfdv2w142w14sFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcsFvcUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUkUKUk7St17St1BT9tBT9tHk9eHk9eNFpINFpIRl8tRl8tU14OU14OWlfwWlfwWkvRWkvRVDq2VDq2SCWfSCWfNg6PNg6PIPiGIPiGCOGGCOGG786N786N176d176dwbOzwbOzr67Or67Ooq/soq/sm7ULm7ULmsIqmsIqodNFodNFrehcrehcv/5sv/5s1BV11BV1r1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbr1nbUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUaclUacl8iV48iV4CjpwCjpwI0pgI0pgOVVKOVVKS1ovS1ovWFkRWFkRX1LyX1LyX0bTX0bTWTS4WTS4TR+hTR+hPAiRPAiRJvGJJvGJDtuIDtuI9saQ9saQ3bag3bagx6u2x6u2tabRtabRqKfvqKfvoa4Ooa4Oobotobotp8xIp8xIs+Ffs+FfxPhvxPhv2g932g93rljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbrljbUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqglUqgl9iB69iB6DzNyDzNyKUNjKUNjP01NP01NUVIyUVIyXlEUXlEUZUv1ZUv1ZT/WZT/WXi66Xi66URqjURqjPwSSPwSSKO+JKO+JD9mJD9mJ9saQ9saQ3bef3befxq21xq21tKjQtKjQp6jvp6jvoK8NoK8NoLssoLssp8xIp8xItN9ftN9fxvVwxvVw3Qt53Qt5sl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dsl3dTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMjTqMj9SF59SF5DzNyDzNyKUJjKUJjQExOQExOU1AzU1AzYFAUYFAUZkn1Zkn1Zj7WZj7WXi+6Xi+6UByiUByiPAeRPAeRJfOIJfOIC9+HC9+H8c2O8c2O176d176dwLSywLSyrbDNrbDNoLDsoLDsmrcLmrcLmsIqmsIqotFGotFGsOResORexPlvxPlv2w142w14t2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2Hft2HfSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hSZ8hEDJzEDJzKh1zKh1zQQdsQQdsVPFdVPFdYdtIYdtIZ8cuZ8cuZrgRZrgRXq3zXq3zUKjWUKjWPKm8PKm8JK+mJK+mCbyWCbyW782O782O1eGN1eGNvveVvveVqw2kqw2kniS5niS5mDfTmDfTmUfwmUfwoVINoVINr1crr1crw1ZFw1ZF209b209b9UNr9UNrSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNSFvNuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzuKUzFjpuFjpuMCVvMCVvRw5oRw5oWfhZWfhZZuFEZuFEbM4qbM4qa74Na74NY7PwY7PwVK7TVK7TQK+4QK+4KbWjKbWjDsKTDsKT9NOL9NOL2uiK2uiKw/6Rw/6RsRWgsRWgpSu1pSu1nz/Onz/OoE/roE/rqFoIqFoItl8mtl8myl5Ayl5A4ldW4ldW/Etm/EtmSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNSVnNt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czt6czEjRyEjRyKx9yKx9yQghrQghrVPFdVPFdYNtIYNtIZsYvZsYvZbYSZbYSXav0Xav0TqbXTqbXOqe9Oqe9I66nI66nCLqXCLqX7syO7syO1eGO1eGOvviVvviVrA+jrA+joCW4oCW4mjrRmjrRm0rum0ruo1UMo1UMslopslopxllDxllD3VJZ3VJZ+EZp+EZpSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMSljMtqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0tqg0DS51DS51KBp1KBp1PwRtPwRtUu9eUu9eYNlJYNlJZsYuZsYuZrcRZrcRXq30Xq30UKjWUKjWPKi8PKi8JK+mJK+mCbuXCbuX7syP7syP1N+O1N+OvPWWvPWWqQulqQulnCC7nCC7lTPVlTPVlkPylkPynU0QnU0QrFItrFItwFFIwFFI2Etd2Etd8z9t8z9tRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PRl3PuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxuqMxDS91DS91KRx0KRx0QQdsQQdsVfNcVfNcY99GY99Ga80ra80ra74Na74NZLTwZLTwVrDSVrDSQrC3QrC3KbeiKbeiDsKTDsKT89GL89GL1+SM1+SMv/mUv/mUqw2kqw2knSG6nSG6lTPVlTPVlULzlULznEwQnEwQqlAuqlAuvlBJvlBJ10le10le8j5t8j5tQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRQmHRvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8vvp8v/aha/ahaHalWHalWPK9MPK9MV7w9V7w9a80qa80qeeETeeETfvf8fvf8ew3lew3lbyTPbyTPWze9Wze9QkevQkevI1KmI1KmA1ekA1ek41ao41aoxE+yxE+yqUPBqUPBlDLVlDLVhx3rhx3rggcCggcChfEahfEakdsvkdsvpMdCpMdCvrhQvrhQ3K1Y3K1YCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtXCFtX+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp+KWp/q5g/q5gHa9cHa9cPLVSPLVSV8JDV8JDbNMwbNMweegaeegafv4Cfv4CexXsexXsbyvXbyvXXD/FXD/FQk+3Qk+3JFqvJFqvBF+tBF+t5F6x5F6xxVe7xVe7qkvKqkvKlTrdlTrdiCXziCXzgw4Jgw4JhvgghvggkuE2kuE2pc5Ipc5Iv75Vv75V3bNe3bNeCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZCFlZ+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken+Ken/aZY/aZYHadVHadVPK5LPK5LV7o8V7o8a8wpa8wpeeETeeETfvj9fvj9ew/mew/mbyXRbyXRXDq/XDq/QkqyQkqyJFWqJFWqA1qoA1qo41mr41mrxFK1xFK1qUbEqUbElTTXlTTXhx/thx/tgggDgggDhfEahfEakdsvkdsvpMZBpMZBvrZOvrZO3KtW3KtWCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFhaCFha+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim+Kim/aha/ahaHahWHahWPK9MPK9MV7s9V7s9a8wpa8wped8Sed8SfvX7fvX7egviegvibiDMbiDMWzO5WzO5QUOrQUOrI02jI02jAlKgAlKg4lGk4lGkxEuuxEuuqT++qT++lC7SlC7ShxrphxrpggQAggQAhe8Yhe8YkdkukdkupMZBpMZBvrdPvrdP3K1Y3K1YCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1VCF1V+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr+KOr/rBh/rBhHrBdHrBdPLdTPLdTV8JDV8JDbNEubNEueeQWeeQWfvn+fvn+ew3lew3lbyHNbyHNWzO5WzO5QUKqQUKqI0yhI0yhAlCfAlCf4lCj4lCjxEmtxEmtqT69qT69lC/SlC/ShxzqhxzqggcCggcChfMbhfMbkd8zkd8zpc1Hpc1Hv75Wv75W3bRf3bRfB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQB2FQ+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+w+Z+wAAx+AAx+EAx9EAx9IAx6IAx6MAx0MAx0PwxtPwxtTAxkTAxkWQxZWQxZZAxMZAxMbQw/bQw/dAwwdAwwegwgegwgfQwQfQwQfgwAfgwAfQzwfQzwegzgegzgdAzQdAzQbQzBbQzBZAy0ZAy0WQynWQynTAycTAycPwyTPwyTMAyMMAyMIAyGIAyGEAyDEAyDAAyCAAyC8AyD8AyD4AyG4AyG0AyM0AyMwQyTwQyTtAyctAycpwynpwynnAy0nAy0kwzBkwzBjAzQjAzQhgzghgzggwzwgwzwggwAggwAgwwQgwwQhgwghgwgjAwwjAwwkww/kww/nAxMnAxMpwxZpwxZtAxktAxkwQxtwQxt0Ax00Ax04Ax64Ax68Ax98Ax9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAJ+AAJ+EAJ9EAJ9IAJ6IAJ6MAJ1MAJ1PwJtPwJtTQJkTQJkWQJZWQJZZAJNZAJNbQI/bQI/dQIwdQIwegIgegIgfQIQfQIQfgIAfgIAfQLwfQLwegLgegLgdQLQdQLQbQLBbQLBZAKzZAKzWQKnWQKnTQKcTQKcPwKTPwKTMAKLMAKLIAKGIAKGEAKDEAKDAAKCAAKC8AKD8AKD4AKG4AKG0AKL0AKLwQKTwQKTswKcswKcpwKnpwKnnAKznAKzkwLBkwLBiwLQiwLQhgLghgLggwLwgwLwggIAggIAgwIQgwIQhgIghgIgiwIwiwIwkwI/kwI/nAJNnAJNpwJZpwJZswJkswJkwQJtwQJt0AJ10AJ14AJ64AJ68AJ98AJ9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEASUlJUTZRUVE2XD09V1cdZUMhWVkAaUYAWVkAaUYAV1fjZUPfUVHKXD3DSUm3UTavVx1XZSFDciYmeCgAeCgAcibaZSG9Vx2pWQBZaQBGeAAofwAAfwAAeADYaQC6WQCnWQBZaQBGeAAofwAAfwAAeADYaQC6WQCnV+NXZd9DctomeNgAeNgActraZd+9V+OpUcpRXMM9Zb0haboAaboAZb3fXMPDUcqvSbdJUa82V6kdWacAWacAV6njUa/KSbe3t0m3rzavr1HKpD3DqVfjm0Pfp1kAl0YAp1kAl0YAqVcdm0Mhr1E2pD09t0lJrzZRqR2pmyG9jibaiCgAiCgAjiYmmyFDqR1XpwCnlwC6iADYgQAAgQAAiAAolwBGpwBZpwCnlwC6iADYgQAAgQAAiAAolwBGpwBZqeOpm9+9jtraiNgAiNgAjtomm99DqeNXr8qvpMPDm73fl7oAl7oAm70hpMM9r8pRt7e3r6/Kqanjp6cAp6cAqakdr682t7dJylGvw1zD41ep32W9AFmnAGm6AFmnAGm6HVepIWW9NlGvPVzDvWXf2nLaAHjYAHjYJnLaQ2XfumkA2HgAAH8AAH8AKHgARmkAumkA2HgAAH8AAH8AKHgARmkAvWUh2nImAHgoAHgoJnImQ2Uhw1w932VDAGlGAGlGIWVDPVw9ylFR41dXAFlZAFlZHVdXNlFRyq9Rw6Q946lX35tDAKdZAJdGAKdZAJdGHalXIZtDNq9RPaQ9vZsh2o4mAIgoAIgoJo4mQ5shupcA2IgAAIEAAIEAKIgARpcAupcA2IgAAIEAAIEAKIgARpcAvZvf2o7aAIjYAIjYJo7aQ5vfw6TD35u9AJe6AJe6IZu9PaTDyq+v46mpAKenAKenHampNq+vwz1c30NlAEZpAEZpIUNlPT1cvSFl2iZyACh4ACh4JiZyQyFlugBp2AB4AAB/AAB/KAB4RgBpugBp2AB4AAB/AAB/KAB4RgBpvd9l2tpyANh4ANh4JtpyQ99lw8Nc371lALppALppIb1lPcNcPT2kIUObAEaXAEaX30Obwz2kQyGbJiaOACiIACiI2iaOvSGbRgCXKACIAACBAACB2ACIugCXRgCXKACIAACBAACB2ACIugCXQ9+bJtqOANiIANiI2tqOvd+bPcOkIb2bALqXALqX372bw8OkSUlJUTZRUVE2XD09V1cdZUMhWVkAaUYAWVkAaUYAV1fjZUPfUVHKXD3DSUm3UTavVx1XZSFDciYmeCgAeCgAcibaZSG9Vx2pWQBZaQBGeAAofwAAfwAAeADYaQC6WQCnWQBZaQBGeAAofwAAfwAAeADYaQC6WQCnV+NXZd9DctomeNgAeNgActraZd+9V+OpUcpRXMM9Zb0haboAaboAZb3fXMPDUcqvSbdJUa82V6kdWacAWacAV6njUa/KSbe3t0m3rzavr1HKpD3DqVfjm0Pfp1kAl0YAp1kAl0YAqVcdm0Mhr1E2pD09t0lJrzZRqR2pmyG9jibaiCgAiCgAjiYmmyFDqR1XpwCnlwC6iADYgQAAgQAAiAAolwBGpwBZpwCnlwC6iADYgQAAgQAAiAAolwBGpwBZqeOpm9+9jtraiNgAiNgAjtomm99DqeNXr8qvpMPDm73fl7oAl7oAm70hpMM9r8pRt7e3r6/Kqanjp6cAp6cAqakdr682t7dJylGvw1zD41ep32W9AFmnAGm6AFmnAGm6HVepIWW9NlGvPVzDvWXf2nLaAHjYAHjYJnLaQ2XfumkA2HgAAH8AAH8AKHgARmkAumkA2HgAAH8AAH8AKHgARmkAvWUh2nImAHgoAHgoJnImQ2Uhw1w932VDAGlGAGlGIWVDPVw9ylFR41dXAFlZAFlZHVdXNlFRyq9Rw6Q946lX35tDAKdZAJdGAKdZAJdGHalXIZtDNq9RPaQ9vZsh2o4mAIgoAIgoJo4mQ5shupcA2IgAAIEAAIEAKIgARpcAupcA2IgAAIEAAIEAKIgARpcAvZvf2o7aAIjYAIjYJo7aQ5vfw6TD35u9AJe6AJe6IZu9PaTDyq+v46mpAKenAKenHampNq+vwz1c30NlAEZpAEZpIUNlPT1cvSFl2iZyACh4ACh4JiZyQyFlugBp2AB4AAB/AAB/KAB4RgBpugBp2AB4AAB/AAB/KAB4RgBpvd9l2tpyANh4ANh4JtpyQ99lw8Nc371lALppALppIb1lPcNcPT2kIUObAEaXAEaX30Obwz2kQyGbJiaOACiIACiI2iaOvSGbRgCXKACIAACBAACB2ACIugCXRgCXKACIAACBAACB2ACIugCXQ9+bJtqOANiIANiI2tqOvd+bPcOkIb2bALqXALqX372bw8OkSUlJUTZRUVE2XD09V1cdZUMhWVkAaUYAV1fjZUPfUVHKXD3DSUm3UTavVx1XZSFDciYmeCgAcibaZSG9Vx2pWQBZaQBGeAAofwAAeADYaQC6WQCnWQBZaQBGeAAofwAAeADYaQC6WQCnV+NXZd9DctomeNgActraZd+9V+OpUcpRXMM9Zb0haboAZb3fXMPDUcqvSbdJUa82V6kdWacAV6njUa/KSbe3t0m3rzavr1HKpD3DqVfjm0Pfp1kAl0YAqVcdm0Mhr1E2pD09t0lJrzZRqR2pmyG9jibaiCgAjiYmmyFDqR1XpwCnlwC6iADYgQAAiAAolwBGpwBZpwCnlwC6iADYgQAAiAAolwBGpwBZqeOpm9+9jtraiNgAjtomm99DqeNXr8qvpMPDm73fl7oAm70hpMM9r8pRt7e3r6/Kqanjp6cAqakdr682t7dJylGvw1zD41ep32W9AFmnAGm6AFmnAGm6HVepIWW9NlGvPVzDvWXf2nLaAHjYAHjYJnLaQ2XfumkA2HgAAH8AAH8AKHgARmkAvWUh2nImAHgoAHgoJnImQ2Uhw1w932VDAGlGAGlGIWVDPVw9ylFR41dXAFlZAFlZHVdXNlFRyq9Rw6Q946lX35tDAKdZAJdGAKdZAJdGHalXIZtDNq9RPaQ9vZsh2o4mAIgoAIgoJo4mQ5shupcA2IgAAIEAAIEAKIgARpcAvZvf2o7aAIjYAIjYJo7aQ5vfw6TD35u9AJe6AJe6IZu9PaTDyq+v46mpAKenAKenHampNq+vwz1c30NlAEZpAEZpIUNlPT1cvSFl2iZyACh4ACh4JiZyQyFlugBp2AB4AAB/AAB/KAB4RgBpugBp2AB4AAB/AAB/KAB4RgBpvd9l2tpyANh4ANh4JtpyQ99lw8Nc371lALppALppIb1lPcNcPT2kIUObAEaXAEaX30Obwz2kQyGbJiaOACiIACiI2iaOvSGbRgCXKACIAACBAACB2ACIugCXRgCXKACIAACBAACB2ACIugCXQ9+bJtqOANiIANiI2tqOvd+bPcOkIb2bALqXALqX372bw8OkAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACzkwDBkwDBiwDQiwDQhgDghgDggwDwgwDwgQAAgQAAgwAQgwAQhgAghgAgiwAwiwAwkwA/kwA/nABNnABNpwBZpwBZswBkswBkwQBtwQBt0AB10AB14AB64AB68AB98AB9AH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAH8AAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAAAB/AAB/EAB9EAB9IAB6IAB6MAB1MAB1PwBtPwBtTQBkTQBkWQBZWQBZZABNZABNbQA/bQA/dQAwdQAwegAgegAgfQAQfQAQfwAAfwAAfQDwfQDwegDgegDgdQDQdQDQbQDBbQDBZACzZACzWQCnWQCnTQCcTQCcPwCTPwCTMACLMACLIACGIACGEACDEACDAACBAACB8ACD8ACD4ACG4ACG0ACL0ACLwQCTwQCTswCcswCcpwCnpwCnnACznACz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AACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AHzoAHzoFXroFXroKnXoKnXoPmvoPmvoUF/oUF/oX1DoX1Doaz7oaz7odSrodSroehXoehXofADofADoeuvoeuvoddboddboa8Loa8LoX7DoX7DoUKHoUKHoPpXoPpXoKovoKovoFYboFYboAIToAITo64bo64bo1ovo1ovowpXowpXosKHosKHoobDoobDolcLolcLoi9boi9bohuvohuvohADohADohhXohhXoiyroiyrolT7olT7ooVDooVDosF/osF/owmvowmvo1nXo1nXo63ro63roAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AH8AAH8AGHwAGHwAMHUAMHUARmkARmkAWVkAWVkAaUYAaUYAdTAAdTAAfBgAfBgAfwAAfwAAfOgAfOgAddAAddAAaboAaboAWacAWacARpcARpcAMIsAMIsAGIQAGIQAAIEAAIEA6IQA6IQA0IsA0IsAupcAupcAp6cAp6cAl7oAl7oAi9AAi9AAhOgAhOgAgQAAgQAAhBgAhBgAizAAizAAl0YAl0YAp1kAp1kAumkAumkA0HUA0HUA6HwA6HwAAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACBAACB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8Ulm8Ulm9Thx9Thx+SZ4+SZ4/BN9/BN9fBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAfBkAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAhOcAFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Cg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Cg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICAQICLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Cg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2Cg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Fx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Fx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2Fx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2pK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+v6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU46eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiESpiES6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU46eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2pK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh26eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Fx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2pK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vpK+vLTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4LTU4Fx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gFx4gIJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh2IJh26eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQ6eLQCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NCg0NAAABAAIAAQADAAIAAgADAAQAAwAFAAQABAAFAAYABQAHAAYABgAHAAgABwAJAAgACAAJAAoACQALAAoACgALAAwACwANAAwADAANAA4ADQAPAA4ADgAPABAADwARABAAEAARABIAEQATABIAEgATABQAEwAVABQAFAAVABYAFQAXABYAFgAXABgAFwAZABgAGAAZABoAGQAbABoAGgAbABwAGwAdABwAHAAdAB4AHQAfAB4AHgAfACAAHwAhACAAIAAhACIAIQAjACIAIgAjACQAIwAlACQAJAAlACYAJQAnACYAJgAnACgAJwApACgAKAApACoAKQArACoAKgArACwAKwAtACwALAAtAC4ALQAvAC4ALgAvAAAALwABAAAAMAAxADIAMQAzADIAMwA0ADIANAA1ADIANQA2ADIANgA3ADIANwA4ADIAOAA5ADIAOQA6ADIAOgA7ADIAOwA8ADIAPAA9ADIAPQA+ADIAPgA/ADIAPwBAADIAQABBADIAQQBCADIAQgBDADIAQwBEADIARABFADIARQBGADIARgBHADIARwBIADIASAAwADIASQBKAEsATABJAEsATQBMAEsATgBNAEsATwBOAEsAUABPAEsAUQBQAEsAUgBRAEsAUwBSAEsAVABTAEsAVQBUAEsAVgBVAEsAVwBWAEsAWABXAEsAWQBYAEsAWgBZAEsAWwBaAEsAXABbAEsAXQBcAEsAXgBdAEsAXwBeAEsAYABfAEsAYQBgAEsASgBhAEsAYgBjAGQAYwBlAGQAZABlAGYAZQBnAGYAZgBnAGgAZwBpAGgAaABpAGoAaQBrAGoAagBrAGwAawBtAGwAbABtAG4AbQBvAG4AbgBvAHAAbwBxAHAAcABxAHIAcQBzAHIAcgBzAHQAcwB1AHQAdAB1AHYAdQB3AHYAdgB3AHgAdwB5AHgAeAB5AHoAeQB7AHoAegB7AHwAewB9AHwAfAB9AH4AfQB/AH4AfgB/AIAAfwCBAIAAgACBAIIAgQCDAIIAggCDAIQAgwCFAIQAhACFAIYAhQCHAIYAhgCHAIgAhwCJAIgAiACJAIoAiQCLAIoAigCLAIwAiwCNAIwAjACNAI4AjQCPAI4AjgCPAJAAjwCRAJAAkACRAGIAkQBjAGIAkgCTAJQAkwCVAJQAlQCWAJQAlgCXAJQAlwCYAJQAmACZAJQAmQCaAJQAmgCbAJQAmwCcAJQAnACdAJQAnQCeAJQAngCfAJQAnwCgAJQAoAChAJQAoQCiAJQAogCjAJQAowCkAJQApAClAJQApQCmAJQApgCnAJQApwCoAJQAqACpAJQAqQCqAJQAqgCSAJQAqwCsAK0ArgCrAK0ArwCuAK0AsACvAK0AsQCwAK0AsgCxAK0AswCyAK0AtACzAK0AtQC0AK0AtgC1AK0AtwC2AK0AuAC3AK0AuQC4AK0AugC5AK0AuwC6AK0AvAC7AK0AvQC8AK0AvgC9AK0AvwC+AK0AwAC/AK0AwQDAAK0AwgDBAK0AwwDCAK0ArADDAK0AxADFAMYAxQDHAMYAxgDHAMgAxwDJAMgAyADJAMoAyQDLAMoAygDLAMwAywDNAMwAzADNAM4AzQDPAM4AzgDPANAAzwDRANAA0ADRANIA0QDTANIA0gDTANQA0wDVANQA1ADVANYA1QDXANYA1gDXANgA1wDZANgA2ADZANoA2QDbANoA2gDbANwA2wDdANwA3ADdAN4A3QDfAN4A3gDfAOAA3wDhAOAA4ADhAOIA4QDjAOIA4gDjAOQA4wDlAOQA5ADlAOYA5QDnAOYA5gDnAOgA5wDpAOgA6ADpAOoA6QDrAOoA6gDrAOwA6wDtAOwA7ADtAO4A7QDvAO4A7gDvAPAA7wDxAPAA8ADxAPIA8QDzAPIA8gDzAMQA8wDFAMQA9AD1APYA9QD3APYA9wD4APYA+AD5APYA+QD6APYA+gD7APYA+wD8APYA/AD9APYA/QD+APYA/gD/APYA/wAAAfYAAAEBAfYAAQECAfYAAgEDAfYAAwEEAfYABAEFAfYABQEGAfYABgEHAfYABwEIAfYACAEJAfYACQEKAfYACgELAfYACwEMAfYADAH0APYADQEOAQ8BEAENAQ8BEQEQAQ8BEgERAQ8BEwESAQ8BFAETAQ8BFQEUAQ8BFgEVAQ8BFwEWAQ8BGAEXAQ8BGQEYAQ8BGgEZAQ8BGwEaAQ8BHAEbAQ8BHQEcAQ8BHgEdAQ8BHwEeAQ8BIAEfAQ8BIQEgAQ8BIgEhAQ8BIwEiAQ8BJAEjAQ8BJQEkAQ8BDgElAQ8BJgEnASgBJwEpASgBKAEpASoBKQErASoBKgErASwBKwEtASwBLAEtAS4BLQEvAS4BLgEvATABLwExATABMAExATIBMQEzATIBMgEzATQBMwE1ATQBNAE1ATYBNQE3ATYBNgE3ATgBNwE5ATgBOAE5AToBOQE7AToBOgE7ATwBOwE9ATwBPAE9AT4BPQE/AT4BPgE/AUABPwFBAUABQAFBAUIBQQFDAUIBQgFDAUQBQwFFAUQBRAFFAUYBRQFHAUYBRgFHAUgBRwFJAUgBSAFJAUoBSQFLAUoBSgFLAUwBSwFNAUwBTAFNAU4BTQFPAU4BTgFPAVABTwFRAVABUAFRAVIBUQFTAVIBUgFTAVQBUwFVAVQBVAFVASYBVQEnASYBVgFXAVgBVwFZAVgBWQFaAVgBWgFbAVgBWwFcAVgBXAFdAVgBXQFeAVgBXgFfAVgBXwFgAVgBYAFhAVgBYQFiAVgBYgFjAVgBYwFkAVgBZAFlAVgBZQFmAVgBZgFnAVgBZwFoAVgBaAFpAVgBaQFqAVgBagFrAVgBawFsAVgBbAFtAVgBbQFuAVgBbgFWAVgBbwFwAXEBcgFvAXEBcwFyAXEBdAFzAXEBdQF0AXEBdgF1AXEBdwF2AXEBeAF3AXEBeQF4AXEBegF5AXEBewF6AXEBfAF7AXEBfQF8AXEBfgF9AXEBfwF+AXEBgAF/AXEBgQGAAXEBggGBAXEBgwGCAXEBhAGDAXEBhQGEAXEBhgGFAXEBhwGGAXEBcAGHAXEBiAGJAYoBiQGLAYoBigGLAYwBiwGNAYwBjAGNAY4BjQGPAY4BjgGPAZABjwGRAZABkAGRAZIBkQGTAZIBkgGTAZQBkwGVAZQBlAGVAZYBlQGXAZYBlgGXAZgBlwGZAZgBmAGZAZoBmQGbAZoBmgGbAZwBmwGdAZwBnAGdAZ4BnQGfAZ4BngGfAaABnwGhAaABoAGhAaIBoQGjAaIBogGjAaQBowGlAaQBpAGlAaYBpQGnAaYBpgGnAagBpwGpAagBqAGpAaoBqQGrAaoBqgGrAawBqwGtAawBrAGtAa4BrQGvAa4BrgGvAbABrwGxAbABsAGxAbIBsQGzAbIBsgGzAbQBswG1AbQBtAG1AbYBtQG3AbYBtgG3AYgBtwGJAYgBuAG5AboBuQG7AboBuwG8AboBvAG9AboBvQG+AboBvgG/AboBvwHAAboBwAHBAboBwQHCAboBwgHDAboBwwHEAboBxAHFAboBxQHGAboBxgHHAboBxwHIAboByAHJAboByQHKAboBygHLAboBywHMAboBzAHNAboBzQHOAboBzgHPAboBzwHQAboB0AG4AboB0QHSAdMB1AHRAdMB1QHUAdMB1gHVAdMB1wHWAdMB2AHXAdMB2QHYAdMB2gHZAdMB2wHaAdMB3AHbAdMB3QHcAdMB3gHdAdMB3wHeAdMB4AHfAdMB4QHgAdMB4gHhAdMB4wHiAdMB5AHjAdMB5QHkAdMB5gHlAdMB5wHmAdMB6AHnAdMB6QHoAdMB0gHpAdMB6gHrAewB6wHtAewB7AHtAe4B7QHvAe4B7gHvAfAB7wHxAfAB8AHxAfIB8QHzAfIB8gHzAfQB8wH1AfQB9AH1AfYB9QH3AfYB9gH3AfgB9wH5AfgB+AH5AfoB+QH7AfoB+gH7AfwB+wH9AfwB/AH9Af4B/QH/Af4B/gH/AQAC/wEBAgACAAIBAgICAQIDAgICAgIDAgQCAwIFAgQCBAIFAgYCBQIHAgYCBgIHAggCBwIJAggCCAIJAgoCCQILAgoCCgILAgwCCwINAgwCDAINAg4CDQIPAg4CDgIPAhACDwIRAhACEAIRAhICEQITAhICEgITAhQCEwIVAhQCFAIVAhYCFQIXAhYCFgIXAhgCFwIZAhgCGAIZAuoBGQLrAeoBGgIbAhwCGwIdAhwCHQIeAhwCHgIfAhwCHwIgAhwCIAIhAhwCIQIiAhwCIgIjAhwCIwIkAhwCJAIlAhwCJQImAhwCJgInAhwCJwIoAhwCKAIpAhwCKQIqAhwCKgIrAhwCKwIsAhwCLAItAhwCLQIuAhwCLgIvAhwCLwIwAhwCMAIxAhwCMQIyAhwCMgIaAhwCMwI0AjUCNgIzAjUCNwI2AjUCOAI3AjUCOQI4AjUCOgI5AjUCOwI6AjUCPAI7AjUCPQI8AjUCPgI9AjUCPwI+AjUCQAI/AjUCQQJAAjUCQgJBAjUCQwJCAjUCRAJDAjUCRQJEAjUCRgJFAjUCRwJGAjUCSAJHAjUCSQJIAjUCSgJJAjUCSwJKAjUCNAJLAjUCTAJNAk4CTQJPAk4CTgJPAlACTwJRAlACUAJRAlICUQJTAlICUgJTAlQCUwJVAlQCVAJVAlYCVQJXAlYCVgJXAlgCVwJZAlgCWAJZAloCWQJbAloCWgJbAlwCWwJdAlwCXAJdAl4CXQJfAl4CXgJfAmACXwJhAmACYAJhAmICYQJjAmICYgJjAmQCYwJlAmQCZAJlAmYCZQJnAmYCZgJnAmgCZwJpAmgCaAJpAmoCaQJrAmoCagJrAmwCawJtAmwCbAJtAm4CbQJvAm4CbgJvAnACbwJxAnACcAJxAnICcQJzAnICcgJzAnQCcwJ1AnQCdAJ1AnYCdQJ3AnYCdgJ3AngCdwJ5AngCeAJ5AnoCeQJ7AnoCegJ7AkwCewJNAkwCfAJ9An4CfQJ/An4CfwKAAn4CgAKBAn4CgQKCAn4CggKDAn4CgwKEAn4ChAKFAn4ChQKGAn4ChgKHAn4ChwKIAn4CiAKJAn4CiQKKAn4CigKLAn4CiwKMAn4CjAKNAn4CjQKOAn4CjgKPAn4CjwKQAn4CkAKRAn4CkQKSAn4CkgKTAn4CkwKUAn4ClAJ8An4ClQKWApcCmAKVApcCmQKYApcCmgKZApcCmwKaApcCnAKbApcCnQKcApcCngKdApcCnwKeApcCoAKfApcCoQKgApcCogKhApcCowKiApcCpAKjApcCpQKkApcCpgKlApcCpwKmApcCqAKnApcCqQKoApcCqgKpApcCqwKqApcCrAKrApcCrQKsApcClgKtApcCrgKvArACrwKxArACsAKxArICsQKzArICsgKzArQCswK1ArQCtAK1ArYCtQK3ArYCtgK3ArgCtwK5ArgCuAK5AroCuQK7AroCugK7ArwCuwK9ArwCvAK9Ar4CvQK/Ar4CvgK/AsACvwLBAsACwALBAsICwQLDAsICwgLDAsQCwwLFAsQCxALFAsYCxQLHAsYCxgLHAsgCxwLJAsgCyALJAsoCyQLLAsoCygLLAswCywLNAswCzALNAs4CzQLPAs4CzgLPAtACzwLRAtAC0ALRAtIC0QLTAtIC0gLTAtQC0wLVAtQC1ALVAtYC1QLXAtYC1gLXAtgC1wLZAtgC2ALZAtoC2QLbAtoC2gLbAtwC2wLdAtwC3ALdAq4C3QKvAq4C3gLfAuAC3wLhAuAC4QLiAuAC4gLjAuAC4wLkAuAC5ALlAuAC5QLmAuAC5gLnAuAC5wLoAuAC6ALpAuAC6QLqAuAC6gLrAuAC6wLsAuAC7ALtAuAC7QLuAuAC7gLvAuAC7wLwAuAC8ALxAuAC8QLyAuAC8gLzAuAC8wL0AuAC9AL1AuAC9QL2AuAC9gLeAuAC9wL4AvkC+gL3AvkC+wL6AvkC/AL7AvkC/QL8AvkC/gL9AvkC/wL+AvkCAAP/AvkCAQMAA/kCAgMBA/kCAwMCA/kCBAMDA/kCBQMEA/kCBgMFA/kCBwMGA/kCCAMHA/kCCQMIA/kCCgMJA/kCCwMKA/kCDAMLA/kCDQMMA/kCDgMNA/kCDwMOA/kC+AIPA/kCEAMRAxIDEQMTAxIDEgMTAxQDEwMVAxQDFAMVAxYDFQMXAxYDFgMXAxgDFwMZAxgDGAMZAxoDGQMbAxoDGgMbAxwDGwMdAxwDHAMdAx4DHQMfAx4DHgMfAyADHwMhAyADIAMhAyIDIQMjAyIDIgMjAyQDIwMlAyQDJAMlAyYDJQMnAyYDJgMnAygDJwMpAygDKAMpAyoDKQMrAyoDKgMrAywDKwMtAywDLAMtAy4DLQMvAy4DLgMvAzADLwMxAzADMAMxAzIDMQMzAzIDMgMzAzQDMwM1AzQDNAM1AzYDNQM3AzYDNgM3AzgDNwM5AzgDOAM5AzoDOQM7AzoDOgM7AzwDOwM9AzwDPAM9Az4DPQM/Az4DPgM/AxADPwMRAxADQANBA0IDQQNDA0IDQwNEA0IDRANFA0IDRQNGA0IDRgNHA0IDRwNIA0IDSANJA0IDSQNKA0IDSgNLA0IDSwNMA0IDTANNA0IDTQNOA0IDTgNPA0IDTwNQA0IDUANRA0IDUQNSA0IDUgNTA0IDUwNUA0IDVANVA0IDVQNWA0IDVgNXA0IDVwNYA0IDWANAA0IDWQNaA1sDXANZA1sDXQNcA1sDXgNdA1sDXwNeA1sDYANfA1sDYQNgA1sDYgNhA1sDYwNiA1sDZANjA1sDZQNkA1sDZgNlA1sDZwNmA1sDaANnA1sDaQNoA1sDagNpA1sDawNqA1sDbANrA1sDbQNsA1sDbgNtA1sDbwNuA1sDcANvA1sDcQNwA1sDWgNxA1sDcgNzA3QDcwN1A3QDdAN1A3YDdQN3A3YDdgN3A3gDdwN5A3gDeAN5A3oDeQN7A3oDegN7A3wDewN9A3wDfAN9A34DfQN/A34DfgN/A4ADfwOBA4ADgAOBA4IDgQODA4IDggODA4QDgwOFA4QDhAOFA4YDhQOHA4YDhgOHA4gDhwOJA4gDiAOJA4oDiQOLA4oDigOLA4wDiwONA4wDjAONA44DjQOPA44DjgOPA5ADjwORA5ADkAORA5IDkQOTA5IDkgOTA5QDkwOVA5QDlAOVA5YDlQOXA5YDlgOXA5gDlwOZA5gDmAOZA5oDmQObA5oDmgObA5wDmwOdA5wDnAOdA54DnQOfA54DngOfA6ADnwOhA6ADoAOhA3IDoQNzA3IDogOjA6QDowOlA6QDpQOmA6QDpgOnA6QDpwOoA6QDqAOpA6QDqQOqA6QDqgOrA6QDqwOsA6QDrAOtA6QDrQOuA6QDrgOvA6QDrwOwA6QDsAOxA6QDsQOyA6QDsgOzA6QDswO0A6QDtAO1A6QDtQO2A6QDtgO3A6QDtwO4A6QDuAO5A6QDuQO6A6QDugOiA6QDuwO8A70DvgO7A70DvwO+A70DwAO/A70DwQPAA70DwgPBA70DwwPCA70DxAPDA70DxQPEA70DxgPFA70DxwPGA70DyAPHA70DyQPIA70DygPJA70DywPKA70DzAPLA70DzQPMA70DzgPNA70DzwPOA70D0APPA70D0QPQA70D0gPRA70D0wPSA70DvAPTA70D1APVA9YD1QPXA9YD1gPXA9gD1wPZA9gD2APZA9oD2QPbA9oD2gPbA9wD2wPdA9wD3APdA94D3QPfA94D3gPfA+AD3wPhA+AD4APhA+ID4QPjA+ID4gPjA+QD4wPlA+QD5APlA+YD5QPnA+YD5gPnA+gD5wPpA+gD6APpA+oD6QPrA+oD6gPrA+wD6wPtA+wD7APtA+4D7QPvA+4D7gPvA/AD7wPxA/AD8APxA/ID8QPzA/ID8gPzA/QD8wP1A/QD9AP1A/YD9QP3A/YD9gP3A/gD9wP5A/gD+AP5A/oD+QP7A/oD+gP7A/wD+wP9A/wD/AP9A/4D/QP/A/4D/gP/AwAE/wMBBAAEAAQBBAIEAQQDBAIEAgQDBNQDAwTVA9QDBAQFBAYEBQQHBAYEBwQIBAYECAQJBAYECQQKBAYECgQLBAYECwQMBAYEDAQNBAYEDQQOBAYEDgQPBAYEDwQQBAYEEAQRBAYEEQQSBAYEEgQTBAYEEwQUBAYEFAQVBAYEFQQWBAYEFgQXBAYEFwQYBAYEGAQZBAYEGQQaBAYEGgQbBAYEGwQcBAYEHAQEBAYEHQQeBB8EIAQdBB8EIQQgBB8EIgQhBB8EIwQiBB8EJAQjBB8EJQQkBB8EJgQlBB8EJwQmBB8EKAQnBB8EKQQoBB8EKgQpBB8EKwQqBB8ELAQrBB8ELQQsBB8ELgQtBB8ELwQuBB8EMAQvBB8EMQQwBB8EMgQxBB8EMwQyBB8ENAQzBB8ENQQ0BB8EHgQ1BB8ENgQ3BDgENwQ5BDgEOAQ5BDoEOQQ7BDoEOgQ7BDwEOwQ9BDwEPAQ9BD4EPQQ/BD4EPgQ/BEAEPwRBBEAEQARBBEIEQQRDBEIEQgRDBEQEQwRFBEQERARFBEYERQRHBEYERgRHBEgERwRJBEgESARJBEoESQRLBEoESgRLBEwESwRNBEwETARNBE4ETQRPBE4ETgRPBFAETwRRBFAEUARRBFIEUQRTBFIEUgRTBFQEUwRVBFQEVARVBFYEVQRXBFYEVgRXBFgEVwRZBFgEWARZBFoEWQRbBFoEWgRbBFwEWwRdBFwEXARdBF4EXQRfBF4EXgRfBGAEXwRhBGAEYARhBGIEYQRjBGIEYgRjBGQEYwRlBGQEZARlBDYEZQQ3BDYEZgRnBGgEZwRpBGgEaQRqBGgEagRrBGgEawRsBGgEbARtBGgEbQRuBGgEbgRvBGgEbwRwBGgEcARxBGgEcQRyBGgEcgRzBGgEcwR0BGgEdAR1BGgEdQR2BGgEdgR3BGgEdwR4BGgEeAR5BGgEeQR6BGgEegR7BGgEewR8BGgEfAR9BGgEfQR+BGgEfgRmBGgEfwSABIEEggR/BIEEgwSCBIEEhASDBIEEhQSEBIEEhgSFBIEEhwSGBIEEiASHBIEEiQSIBIEEigSJBIEEiwSKBIEEjASLBIEEjQSMBIEEjgSNBIEEjwSOBIEEkASPBIEEkQSQBIEEkgSRBIEEkwSSBIEElASTBIEElQSUBIEElgSVBIEElwSWBIEEgASXBIEEmASZBJoEmQSbBJoEmgSbBJwEmwSdBJwEnASdBJ4EnQSfBJ4EngSfBKAEnwShBKAEoAShBKIEoQSjBKIEogSjBKQEowSlBKQEpASlBKYEpQSnBKYEpgSnBKgEpwSpBKgEqASpBKoEqQSrBKoEqgSrBKwEqwStBKwErAStBK4ErQSvBK4ErgSvBLAErwSxBLAEsASxBLIEsQSzBLIEsgSzBLQEswS1BLQEtAS1BLYEtQS3BLYEtgS3BLgEtwS5BLgEuAS5BLoEuQS7BLoEugS7BLwEuwS9BLwEvAS9BL4EvQS/BL4EvgS/BMAEvwTBBMAEwATBBMIEwQTDBMIEwgTDBMQEwwTFBMQExATFBMYExQTHBMYExgTHBJgExwSZBJgEyATJBMoEyQTLBMoEywTMBMoEzATNBMoEzQTOBMoEzgTPBMoEzwTQBMoE0ATRBMoE0QTSBMoE0gTTBMoE0wTUBMoE1ATVBMoE1QTWBMoE1gTXBMoE1wTYBMoE2ATZBMoE2QTaBMoE2gTbBMoE2wTcBMoE3ATdBMoE3QTeBMoE3gTfBMoE3wTgBMoE4ATIBMoE4QTiBOME5AThBOME5QTkBOME5gTlBOME5wTmBOME6ATnBOME6QToBOME6gTpBOME6wTqBOME7ATrBOME7QTsBOME7gTtBOME7wTuBOME8ATvBOME8QTwBOME8gTxBOME8wTyBOME9ATzBOME9QT0BOME9gT1BOME9wT2BOME+AT3BOME+QT4BOME4gT5BOME+gT7BPwE+wT9BPwE/AT9BP4E/QT/BP4E/gT/BAAF/wQBBQAFAAUBBQIFAQUDBQIFAgUDBQQFAwUFBQQFBAUFBQYFBQUHBQYFBgUHBQgFBwUJBQgFCAUJBQoFCQULBQoFCgULBQwFCwUNBQwFDAUNBQ4FDQUPBQ4FDgUPBRAFDwURBRAFEAURBRIFEQUTBRIFEgUTBRQFEwUVBRQFFAUVBRYFFQUXBRYFFgUXBRgFFwUZBRgFGAUZBRoFGQUbBRoFGgUbBRwFGwUdBRwFHAUdBR4FHQUfBR4FHgUfBSAFHwUhBSAFIAUhBSIFIQUjBSIFIgUjBSQFIwUlBSQFJAUlBSYFJQUnBSYFJgUnBSgFJwUpBSgFKAUpBfoEKQX7BPoEKgUrBSwFKwUtBSwFLQUuBSwFLgUvBSwFLwUwBSwFMAUxBSwFMQUyBSwFMgUzBSwFMwU0BSwFNAU1BSwFNQU2BSwFNgU3BSwFNwU4BSwFOAU5BSwFOQU6BSwFOgU7BSwFOwU8BSwFPAU9BSwFPQU+BSwFPgU/BSwFPwVABSwFQAVBBSwFQQVCBSwFQgUqBSwFQwVEBUUFRgVDBUUFRwVGBUUFSAVHBUUFSQVIBUUFSgVJBUUFSwVKBUUFTAVLBUUFTQVMBUUFTgVNBUUFTwVOBUUFUAVPBUUFUQVQBUUFUgVRBUUFUwVSBUUFVAVTBUUFVQVUBUUFVgVVBUUFVwVWBUUFWAVXBUUFWQVYBUUFWgVZBUUFWwVaBUUFRAVbBUUFXAVdBV4FXQVfBV4FXgVfBWAFXwVhBWAFYAVhBWIFYQVjBWIFYgVjBWQFYwVlBWQFZAVlBWYFZQVnBWYFZgVnBWgFZwVpBWgFaAVpBWoFaQVrBWoFagVrBWwFawVtBWwFbAVtBW4FbQVvBW4FbgVvBXAFbwVxBXAFcAVxBXIFcQVzBXIFcgVzBXQFcwV1BXQFdAV1BXYFdQV3BXYFdgV3BXgFdwV5BXgFeAV5BXoFeQV7BXoFegV7BXwFewV9BXwFfAV9BX4FfQV/BX4FfgV/BYAFfwWBBYAFgAWBBYIFgQWDBYIFggWDBYQFgwWFBYQFhAWFBYYFhQWHBYYFhgWHBYgFhwWJBYgFiAWJBYoFiQWLBYoFigWLBVwFiwVdBVwFjAWNBY4FjQWPBY4FjwWQBY4FkAWRBY4FkQWSBY4FkgWTBY4FkwWUBY4FlAWVBY4FlQWWBY4FlgWXBY4FlwWYBY4FmAWZBY4FmQWaBY4FmgWbBY4FmwWcBY4FnAWdBY4FnQWeBY4FngWfBY4FnwWgBY4FoAWhBY4FoQWiBY4FogWjBY4FowWkBY4FpAWMBY4FpQWmBacFqAWlBacFqQWoBacFqgWpBacFqwWqBacFrAWrBacFrQWsBacFrgWtBacFrwWuBacFsAWvBacFsQWwBacFsgWxBacFswWyBacFtAWzBacFtQW0BacFtgW1BacFtwW2BacFuAW3BacFuQW4BacFugW5BacFuwW6BacFvAW7BacFvQW8BacFpgW9BacFvgW/BcAFvwXBBcAFwAXBBcIFwQXDBcIFwgXDBcQFwwXFBcQFxAXFBcYFxQXHBcYFxgXHBcgFxwXJBcgFyAXJBcoFyQXLBcoFygXLBcwFywXNBcwFzAXNBc4FzQXPBc4FzgXPBdAFzwXRBdAF0AXRBdIF0QXTBdIF0gXTBdQF0wXVBdQF1AXVBdYF1QXXBdYF1gXXBdgF1wXZBdgF2AXZBdoF2QXbBdoF2gXbBdwF2wXdBdwF3AXdBd4F3QXfBd4F3gXfBeAF3wXhBeAF4AXhBeIF4QXjBeIF4gXjBeQF4wXlBeQF5AXlBeYF5QXnBeYF5gXnBegF5wXpBegF6AXpBeoF6QXrBeoF6gXrBewF6wXtBewF7AXtBe4F7QXvBe4F7gXvBfAF7wXxBfAF8AXxBfIF8QXzBfIF8gXzBfQF8wX1BfQF9AX1BfYF9QX3BfYF9gX3BfgF9wX5BfgF+AX5BfoF+QX7BfoF+gX7BfwF+wX9BfwF/AX9Bf4F/QX/Bf4F/gX/BQAG/wUBBgAGAAYBBgIGAQYDBgIGAgYDBgQGAwYFBgQGBAYFBgYGBQYHBgYGBgYHBggGBwYJBggGCAYJBgoGCQYLBgoGCgYLBgwGCwYNBgwGDAYNBg4GDQYPBg4GDgYPBhAGDwYRBhAGEAYRBhIGEQYTBhIGEgYTBhQGEwYVBhQGFAYVBhYGFQYXBhYGFgYXBhgGFwYZBhgGGAYZBhoGGQYbBhoGGgYbBhwGGwYdBhwGHAYdBr4FHQa/Bb4FHgYfBiAGHwYhBiAGIQYiBiAGIgYjBiAGIwYkBiAGJAYlBiAGJQYmBiAGJgYnBiAGJwYoBiAGKAYpBiAGKQYqBiAGKgYrBiAGKwYsBiAGLAYtBiAGLQYuBiAGLgYvBiAGLwYwBiAGMAYxBiAGMQYyBiAGMgYzBiAGMwY0BiAGNAY1BiAGNQY2BiAGNgY3BiAGNwY4BiAGOAY5BiAGOQY6BiAGOgY7BiAGOwY8BiAGPAY9BiAGPQY+BiAGPgY/BiAGPwZABiAGQAZBBiAGQQZCBiAGQgZDBiAGQwZEBiAGRAZFBiAGRQZGBiAGRgZHBiAGRwZIBiAGSAZJBiAGSQZKBiAGSgZLBiAGSwZMBiAGTAZNBiAGTQZOBiAGTgYeBiAGTwZQBlEGUgZPBlEGUwZSBlEGVAZTBlEGVQZUBlEGVgZVBlEGVwZWBlEGWAZXBlEGWQZYBlEGWgZZBlEGWwZaBlEGXAZbBlEGXQZcBlEGXgZdBlEGXwZeBlEGYAZfBlEGYQZgBlEGYgZhBlEGYwZiBlEGZAZjBlEGZQZkBlEGZgZlBlEGZwZmBlEGaAZnBlEGaQZoBlEGagZpBlEGawZqBlEGbAZrBlEGbQZsBlEGbgZtBlEGbwZuBlEGcAZvBlEGcQZwBlEGcgZxBlEGcwZyBlEGdAZzBlEGdQZ0BlEGdgZ1BlEGdwZ2BlEGeAZ3BlEGeQZ4BlEGegZ5BlEGewZ6BlEGfAZ7BlEGfQZ8BlEGfgZ9BlEGfwZ+BlEGUAZ/BlEGgAaBBoIGgQaDBoIGggaDBoQGgwaFBoQGhAaFBoYGhQaHBoYGhgaHBogGhwaJBogGiAaJBooGiQaLBooGigaLBowGiwaNBowGjAaNBo4GjQaPBo4GjgaPBpAGjwaRBpAGkAaRBpIGkQaTBpIGkgaTBpQGkwaVBpQGlAaVBpYGlQaXBpYGlgaXBpgGlwaZBpgGmAaZBpoGmQabBpoGmgabBpwGmwadBpwGnAadBp4GnQafBp4GngafBqAGnwahBqAGoAahBqIGoQajBqIGogajBqQGowalBqQGpAalBqYGpQanBqYGpganBqgGpwapBqgGqAapBqoGqQarBqoGqgarBqwGqwatBqwGrAatBq4GrQavBq4GrgavBrAGrwaxBrAGsAaxBrIGsQazBrIGsgazBrQGswa1BrQGtAa1BrYGtQa3BrYGtga3BrgGtwa5BrgGuAa5BroGuQa7BroGuga7BrwGuwa9BrwGvAa9Br4GvQa/Br4Gvga/BsAGvwbBBsAGwAbBBsIGwQbDBsIGwgbDBsQGwwbFBsQGxAbFBsYGxQbHBsYGxgbHBsgGxwbJBsgGyAbJBsoGyQbLBsoGygbLBswGywbNBswGzAbNBs4GzQbPBs4GzgbPBtAGzwbRBtAG0AbRBtIG0QbTBtIG0gbTBtQG0wbVBtQG1AbVBtYG1QbXBtYG1gbXBtgG1wbZBtgG2AbZBtoG2QbbBtoG2gbbBtwG2wbdBtwG3AbdBt4G3QbfBt4G3gbfBoAG3waBBoAG4AbhBuIG4QbjBuIG4wbkBuIG5AblBuIG5QbmBuIG5gbnBuIG5wboBuIG6AbpBuIG6QbqBuIG6gbrBuIG6wbsBuIG7AbtBuIG7QbuBuIG7gbvBuIG7wbwBuIG8AbxBuIG8QbyBuIG8gbzBuIG8wb0BuIG9Ab1BuIG9Qb2BuIG9gb3BuIG9wb4BuIG+Ab5BuIG+Qb6BuIG+gb7BuIG+wb8BuIG/Ab9BuIG/Qb+BuIG/gb/BuIG/wYAB+IGAAcBB+IGAQcCB+IGAgcDB+IGAwcEB+IGBAcFB+IGBQcGB+IGBgcHB+IGBwcIB+IGCAcJB+IGCQcKB+IGCgcLB+IGCwcMB+IGDAcNB+IGDQcOB+IGDgcPB+IGDwcQB+IGEAfgBuIGEQcSBxMHFAcRBxMHFQcUBxMHFgcVBxMHFwcWBxMHGAcXBxMHGQcYBxMHGgcZBxMHGwcaBxMHHAcbBxMHHQccBxMHHgcdBxMHHwceBxMHIAcfBxMHIQcgBxMHIgchBxMHIwciBxMHJAcjBxMHJQckBxMHJgclBxMHJwcmBxMHKAcnBxMHKQcoBxMHKgcpBxMHKwcqBxMHLAcrBxMHLQcsBxMHLgctBxMHLwcuBxMHMAcvBxMHMQcwBxMHMgcxBxMHMwcyBxMHNAczBxMHNQc0BxMHNgc1BxMHNwc2BxMHOAc3BxMHOQc4BxMHOgc5BxMHOwc6BxMHPAc7BxMHPQc8BxMHPgc9BxMHPwc+BxMHQAc/BxMHQQdABxMHEgdBBxMHQgdDB0QHQwdFB0QHRAdFB0YHRQdHB0YHRgdHB0gHRwdJB0gHSAdJB0oHSQdLB0oHSgdLB0wHSwdNB0wHTAdNB04HTQdPB04HTgdPB1AHTwdRB1AHUAdRB1IHUQdTB1IHUgdTB1QHUwdVB1QHVAdVB1YHVQdXB1YHVgdXB1gHVwdZB1gHWAdZB1oHWQdbB1oHWgdbB1wHWwddB1wHXAddB14HXQdfB14HXgdfB2AHXwdhB2AHYAdhB2IHYQdjB2IHYgdjB2QHYwdlB2QHZAdlB2YHZQdnB2YHZgdnB2gHZwdpB2gHaAdpB2oHaQdrB2oHagdrB2wHawdtB2wHbAdtB24HbQdvB24HbgdvB3AHbwdxB3AHcAdxB3IHcQdzB3IHcgdzB3QHcwd1B3QHdAd1B3YHdQd3B3YHdgd3B3gHdwd5B3gHeAd5B3oHeQd7B3oHegd7B3wHewd9B3wHfAd9B34HfQd/B34Hfgd/B4AHfweBB4AHgAeBB4IHgQeDB4IHggeDB4QHgweFB4QHhAeFB4YHhQeHB4YHhgeHB4gHhweJB4gHiAeJB4oHiQeLB4oHigeLB4wHiweNB4wHjAeNB44HjQePB44HjgePB5AHjweRB5AHkAeRB5IHkQeTB5IHkgeTB5QHkweVB5QHlAeVB5YHlQeXB5YHlgeXB5gHlweZB5gHmAeZB5oHmQebB5oHmgebB5wHmwedB5wHnAedB54HnQefB54HngefB6AHnwehB6AHoAehB0IHoQdDB0IHogejB6QHowelB6QHpQemB6QHpgenB6QHpweoB6QHqAepB6QHqQeqB6QHqgerB6QHqwesB6QHrAetB6QHrQeuB6QHrgevB6QHrwewB6QHsAexB6QHsQeyB6QHsgezB6QHswe0B6QHtAe1B6QHtQe2B6QHtge3B6QHtwe4B6QHuAe5B6QHuQe6B6QHuge7B6QHuwe8B6QHvAe9B6QHvQe+B6QHvge/B6QHvwfAB6QHwAfBB6QHwQfCB6QHwgfDB6QHwwfEB6QHxAfFB6QHxQfGB6QHxgfHB6QHxwfIB6QHyAfJB6QHyQfKB6QHygfLB6QHywfMB6QHzAfNB6QHzQfOB6QHzgfPB6QHzwfQB6QH0AfRB6QH0QfSB6QH0geiB6QH0wfUB9UH1gfTB9UH1wfWB9UH2AfXB9UH2QfYB9UH2gfZB9UH2wfaB9UH3AfbB9UH3QfcB9UH3gfdB9UH3wfeB9UH4AffB9UH4QfgB9UH4gfhB9UH4wfiB9UH5AfjB9UH5QfkB9UH5gflB9UH5wfmB9UH6AfnB9UH6QfoB9UH6gfpB9UH6wfqB9UH7AfrB9UH7QfsB9UH7gftB9UH7wfuB9UH8AfvB9UH8QfwB9UH8gfxB9UH8wfyB9UH9AfzB9UH9Qf0B9UH9gf1B9UH9wf2B9UH+Af3B9UH+Qf4B9UH+gf5B9UH+wf6B9UH/Af7B9UH/Qf8B9UH/gf9B9UH/wf+B9UHAAj/B9UHAQgACNUHAggBCNUHAwgCCNUH1AcDCNUHBAgFCAYIBQgHCAYIBggHCAgIBwgJCAgICAgJCAoICQgLCAoICggLCAwICwgNCAwIDAgNCA4IDQgPCA4IDggPCBAIDwgRCBAIEAgRCBIIEQgTCBIIEggTCBQIEwgVCBQIFAgVCBYIFQgXCBYIFggXCBgIFwgZCBgIGAgZCBoIGQgbCBoIGggbCBwIGwgdCBwIHAgdCB4IHQgfCB4IHggfCCAIHwghCCAIIAghCCIIIQgjCCIIIggjCCQIIwglCCQIJAglCCYIJQgnCCYIJggnCCgIJwgpCCgIKAgpCCoIKQgrCCoIKggrCCwIKwgtCCwILAgtCC4ILQgvCC4ILggvCDAILwgxCDAIMAgxCDIIMQgzCDIIMggzCDQIMwg1CDQINAg1CDYINQg3CDYINgg3CDgINwg5CDgIOAg5CDoIOQg7CDoIOgg7CDwIOwg9CDwIPAg9CD4IPQg/CD4IPgg/CEAIPwhBCEAIQAhBCEIIQQhDCEIIQghDCEQIQwhFCEQIRAhFCEYIRQhHCEYIRghHCEgIRwhJCEgISAhJCEoISQhLCEoISghLCEwISwhNCEwITAhNCE4ITQhPCE4ITghPCFAITwhRCFAIUAhRCFIIUQhTCFIIUghTCFQIUwhVCFQIVAhVCFYIVQhXCFYIVghXCFgIVwhZCFgIWAhZCFoIWQhbCFoIWghbCFwIWwhdCFwIXAhdCF4IXQhfCF4IXghfCGAIXwhhCGAIYAhhCGIIYQhjCGIIYghjCAQIYwgFCAQIZAhlCGYIZQhnCGYIZwhoCGYIaAhpCGYIaQhqCGYIaghrCGYIawhsCGYIbAhtCGYIbQhuCGYIbghvCGYIbwhwCGYIcAhxCGYIcQhyCGYIcghzCGYIcwh0CGYIdAh1CGYIdQh2CGYIdgh3CGYIdwh4CGYIeAh5CGYIeQh6CGYIegh7CGYIewh8CGYIfAh9CGYIfQh+CGYIfgh/CGYIfwiACGYIgAiBCGYIgQiCCGYIggiDCGYIgwiECGYIhAiFCGYIhQiGCGYIhgiHCGYIhwiICGYIiAiJCGYIiQiKCGYIigiLCGYIiwiMCGYIjAiNCGYIjQiOCGYIjgiPCGYIjwiQCGYIkAiRCGYIkQiSCGYIkgiTCGYIkwiUCGYIlAhkCGYIlQiWCJcImAiVCJcImQiYCJcImgiZCJcImwiaCJcInAibCJcInQicCJcIngidCJcInwieCJcIoAifCJcIoQigCJcIogihCJcIowiiCJcIpAijCJcIpQikCJcIpgilCJcIpwimCJcIqAinCJcIqQioCJcIqgipCJcIqwiqCJcIrAirCJcIrQisCJcIrgitCJcIrwiuCJcIsAivCJcIsQiwCJcIsgixCJcIswiyCJcItAizCJcItQi0CJcItgi1CJcItwi2CJcIuAi3CJcIuQi4CJcIugi5CJcIuwi6CJcIvAi7CJcIvQi8CJcIvgi9CJcIvwi+CJcIwAi/CJcIwQjACJcIwgjBCJcIwwjCCJcIxAjDCJcIxQjECJcIlgjFCJcIxgjHCMgIxwjJCMgIyAjJCMoIyQjLCMoIygjLCMwIywjNCMwIzAjNCM4IzQjPCM4IzgjPCNAIzwjRCNAI0AjRCNII0QjTCNII0gjTCNQI0wjVCNQI1AjVCNYI1QjXCNYI1gjXCNgI1wjZCNgI2AjZCNoI2QjbCNoI2gjbCNwI2wjdCNwI3AjdCN4I3QjfCN4I3gjfCOAI3wjhCOAI4AjhCOII4QjjCOII4gjjCOQI4wjlCOQI5AjlCOYI5QjnCOYI5gjnCOgI5wjpCOgI6AjpCOoI6QjrCOoI6gjrCOwI6wjtCOwI7AjtCO4I7QjvCO4I7gjvCPAI7wjxCPAI8AjxCPII8QjzCPII8gjzCPQI8wj1CPQI9Aj1CPYI9Qj3CPYI9gj3CPgI9wj5CPgI+Aj5CPoI+Qj7CPoI+gj7CPwI+wj9CPwI/Aj9CP4I/Qj/CP4I/gj/CAAJ/wgBCQAJAAkBCQIJAQkDCQIJAgkDCQQJAwkFCQQJBAkFCQYJBQkHCQYJBgkHCQgJBwkJCQgJCAkJCQoJCQkLCQoJCgkLCQwJCwkNCQwJDAkNCQ4JDQkPCQ4JDgkPCRAJDwkRCRAJEAkRCRIJEQkTCRIJEgkTCRQJEwkVCRQJFAkVCRYJFQkXCRYJFgkXCRgJFwkZCRgJGAkZCRoJGQkbCRoJGgkbCRwJGwkdCRwJHAkdCR4JHQkfCR4JHgkfCSAJHwkhCSAJIAkhCSIJIQkjCSIJIgkjCSQJIwklCSQJJAklCcYIJQnHCMYIJgknCSgJJwkpCSgJKQkqCSgJKgkrCSgJKwksCSgJLAktCSgJLQkuCSgJLgkvCSgJLwkwCSgJMAkxCSgJMQkyCSgJMgkzCSgJMwk0CSgJNAk1CSgJNQk2CSgJNgk3CSgJNwk4CSgJOAk5CSgJOQk6CSgJOgk7CSgJOwk8CSgJPAk9CSgJPQk+CSgJPgk/CSgJPwlACSgJQAlBCSgJQQlCCSgJQglDCSgJQwlECSgJRAlFCSgJRQlGCSgJRglHCSgJRwlICSgJSAlJCSgJSQlKCSgJSglLCSgJSwlMCSgJTAlNCSgJTQlOCSgJTglPCSgJTwlQCSgJUAlRCSgJUQlSCSgJUglTCSgJUwlUCSgJVAlVCSgJVQlWCSgJVgkmCSgJVwlYCVkJWglXCVkJWwlaCVkJXAlbCVkJXQlcCVkJXgldCVkJXwleCVkJYAlfCVkJYQlgCVkJYglhCVkJYwliCVkJZAljCVkJZQlkCVkJZgllCVkJZwlmCVkJaAlnCVkJaQloCVkJaglpCVkJawlqCVkJbAlrCVkJbQlsCVkJbgltCVkJbwluCVkJcAlvCVkJcQlwCVkJcglxCVkJcwlyCVkJdAlzCVkJdQl0CVkJdgl1CVkJdwl2CVkJeAl3CVkJeQl4CVkJegl5CVkJewl6CVkJfAl7CVkJfQl8CVkJfgl9CVkJfwl+CVkJgAl/CVkJgQmACVkJggmBCVkJgwmCCVkJhAmDCVkJhQmECVkJhgmFCVkJhwmGCVkJWAmHCVkJiAmJCYoJiQmLCYoJigmLCYwJiwmNCYwJjAmNCY4JjQmPCY4JjgmPCZAJjwmRCZAJkAmRCZIJkQmTCZIJkgmTCZQJkwmVCZQJlAmVCZYJlQmXCZYJlgmXCZgJlwmZCZgJmAmZCZoJmQmbCZoJmgmbCZwJmwmdCZwJnAmdCZ4JnQmfCZ4JngmfCaAJnwmhCaAJoAmhCaIJoQmjCaIJogmjCaQJowmlCaQJpAmlCaYJpQmnCaYJpgmnCagJpwmpCagJqAmpCaoJqQmrCaoJqgmrCawJqwmtCawJrAmtCa4JrQmvCa4JrgmvCbAJrwmxCbAJsAmxCbIJsQmzCbIJsgmzCbQJswm1CbQJtAm1CbYJtQm3CbYJtgm3CbgJtwm5CbgJuAm5CboJuQm7CboJugm7CbwJuwm9CbwJvAm9Cb4JvQm/Cb4Jvgm/CcAJvwnBCcAJwAnBCcIJwQnDCcIJwgnDCcQJwwnFCcQJxAnFCcYJxQnHCcYJxgnHCcgJxwnJCcgJyAnJCcoJyQnLCcoJygnLCcwJywnNCcwJzAnNCc4JzQnPCc4JzgnPCdAJzwnRCdAJ0AnRCdIJ0QnTCdIJ0gnTCdQJ0wnVCdQJ1AnVCdYJ1QnXCdYJ1gnXCdgJ1wnZCdgJ2AnZCdoJ2QnbCdoJ2gnbCdwJ2wndCdwJ3AndCd4J3QnfCd4J3gnfCeAJ3wnhCeAJ4AnhCeIJ4QnjCeIJ4gnjCeQJ4wnlCeQJ5AnlCeYJ5QnnCeYJ5gnnCYgJ5wmJCYgJ6AnpCeoJ6QnrCeoJ6wnsCeoJ7AntCeoJ7QnuCeoJ7gnvCeoJ7wnwCeoJ8AnxCeoJ8QnyCeoJ8gnzCeoJ8wn0CeoJ9An1CeoJ9Qn2CeoJ9gn3CeoJ9wn4CeoJ+An5CeoJ+Qn6CeoJ+gn7CeoJ+wn8CeoJ/An9CeoJ/Qn+CeoJ/gn/CeoJ/wkACuoJAAoBCuoJAQoCCuoJAgoDCuoJAwoECuoJBAoFCuoJBQoGCuoJBgoHCuoJBwoICuoJCAoJCuoJCQoKCuoJCgoLCuoJCwoMCuoJDAoNCuoJDQoOCuoJDgoPCuoJDwoQCuoJEAoRCuoJEQoSCuoJEgoTCuoJEwoUCuoJFAoVCuoJFQoWCuoJFgoXCuoJFwoYCuoJGAroCeoJGQoaChsKHAoZChsKHQocChsKHgodChsKHwoeChsKIAofChsKIQogChsKIgohChsKIwoiChsKJAojChsKJQokChsKJgolChsKJwomChsKKAonChsKKQooChsKKgopChsKKwoqChsKLAorChsKLQosChsKLgotChsKLwouChsKMAovChsKMQowChsKMgoxChsKMwoyChsKNAozChsKNQo0ChsKNgo1ChsKNwo2ChsKOAo3ChsKOQo4ChsKOgo5ChsKOwo6ChsKPAo7ChsKPQo8ChsKPgo9ChsKPwo+ChsKQAo/ChsKQQpAChsKQgpBChsKQwpCChsKRApDChsKRQpEChsKRgpFChsKRwpGChsKSApHChsKSQpIChsKGgpJChsKSgpLCkwKSwpNCkwKTApNCk4KTQpPCk4KTgpPClAKTwpRClAKUApRClIKUQpTClIKUgpTClQKUwpVClQKVApVClYKVQpXClYKVgpXClgKVwpZClgKWApZCloKWQpbCloKWgpbClwKWwpdClwKXApdCl4KXQpfCl4KXgpfCmAKXwphCmAKYAphCmIKYQpjCmIKYgpjCmQKYwplCmQKZAplCmYKZQpnCmYKZgpnCmgKZwppCmgKaAppCmoKaQprCmoKagprCmwKawptCmwKbAptCm4KbQpvCm4KbgpvCnAKbwpxCnAKcApxCnIKcQpzCnIKcgpzCnQKcwp1CnQKdAp1CnYKdQp3CnYKdgp3CngKdwp5CngKeAp5CnoKeQp7CnoKegp7CnwKewp9CnwKfAp9Cn4KfQp/Cn4Kfgp/CoAKfwqBCoAKgAqBCoIKgQqDCoIKggqDCoQKgwqFCoQKhAqFCoYKhQqHCoYKhgqHCogKhwqJCogKiAqJCooKiQqLCooKigqLCowKiwqNCowKjAqNCo4KjQqPCo4KjgqPCpAKjwqRCpAKkAqRCpIKkQqTCpIKkgqTCpQKkwqVCpQKlAqVCpYKlQqXCpYKlgqXCpgKlwqZCpgKmAqZCpoKmQqbCpoKmgqbCpwKmwqdCpwKnAqdCp4KnQqfCp4KngqfCqAKnwqhCqAKoAqhCqIKoQqjCqIKogqjCqQKowqlCqQKpAqlCqYKpQqnCqYKpgqnCqgKpwqpCqgKqAqpCkoKqQpLCkoKqgqrCqwKqwqtCqwKrQquCqwKrgqvCqwKrwqwCqwKsAqxCqwKsQqyCqwKsgqzCqwKswq0CqwKtAq1CqwKtQq2CqwKtgq3CqwKtwq4CqwKuAq5CqwKuQq6CqwKugq7CqwKuwq8CqwKvAq9CqwKvQq+CqwKvgq/CqwKvwrACqwKwArBCqwKwQrCCqwKwgrDCqwKwwrECqwKxArFCqwKxQrGCqwKxgrHCqwKxwrICqwKyArJCqwKyQrKCqwKygrLCqwKywrMCqwKzArNCqwKzQrOCqwKzgrPCqwKzwrQCqwK0ArRCqwK0QrSCqwK0grTCqwK0wrUCqwK1ArVCqwK1QrWCqwK1grXCqwK1wrYCqwK2ArZCqwK2QraCqwK2gqqCqwK2wrcCt0K3grbCt0K3wreCt0K4ArfCt0K4QrgCt0K4grhCt0K4wriCt0K5ArjCt0K5QrkCt0K5grlCt0K5wrmCt0K6ArnCt0K6QroCt0K6grpCt0K6wrqCt0K7ArrCt0K7QrsCt0K7grtCt0K7wruCt0K8ArvCt0K8QrwCt0K8grxCt0K8wryCt0K9ArzCt0K9Qr0Ct0K9gr1Ct0K9wr2Ct0K+Ar3Ct0K+Qr4Ct0K+gr5Ct0K+wr6Ct0K/Ar7Ct0K/Qr8Ct0K/gr9Ct0K/wr+Ct0KAAv/Ct0KAQsAC90KAgsBC90KAwsCC90KBAsDC90KBQsEC90KBgsFC90KBwsGC90KCAsHC90KCQsIC90KCgsJC90KCwsKC90K3AoLC90KDAsNCw4LDQsPCw4LDgsPCxALDwsRCxALEAsRCxILEQsTCxILEgsTCxQLEwsVCxQLFAsVCxYLFQsXCxYLFgsXCxgLFwsZCxgLGAsZCxoLGQsbCxoLDQscCw8LHAsdCw8LDwsdCxELHQseCxELEQseCxMLHgsfCxMLEwsfCxULHwsgCxULFQsgCxcLIAshCxcLFwshCxkLIQsiCxkLGQsiCxsLIgsjCxsLHAskCx0LJAslCx0LHQslCx4LJQsmCx4LHgsmCx8LJgsnCx8LHwsnCyALJwsoCyALIAsoCyELKAspCyELIQspCyILKQsqCyILIgsqCyMLKgsrCyMLJAssCyULLAstCyULJQstCyYLLQsuCyYLJgsuCycLLgsvCycLJwsvCygLLwswCygLKAswCykLMAsxCykLKQsxCyoLMQsyCyoLKgsyCysLMgszCysLLAs0Cy0LNAs1Cy0LLQs1Cy4LNQs2Cy4LLgs2Cy8LNgs3Cy8LLws3CzALNws4CzALMAs4CzELOAs5CzELMQs5CzILOQs6CzILMgs6CzMLOgs7CzMLNAs8CzULPAs9CzULNQs9CzYLPQs+CzYLNgs+CzcLPgs/CzcLNws/CzgLPwtACzgLOAtACzkLQAtBCzkLOQtBCzoLQQtCCzoLOgtCCzsLQgtDCzsLPAtECz0LRAtFCz0LPQtFCz4LRQtGCz4LPgtGCz8LRgtHCz8LPwtHC0ALRwtIC0ALQAtIC0ELSAtJC0ELQQtJC0ILSQtKC0ILQgtKC0MLSgtLC0MLTAtNC04LTQtPC04LTgtPC1ALTwtRC1ALUAtRC1ILUQtTC1ILUgtTC1QLUwtVC1QLVAtVC1YLVQtXC1YLVgtXC1gLVwtZC1gLWAtZC1oLWQtbC1oLTQtcC08LXAtdC08LTwtdC1ELXQteC1ELUQteC1MLXgtfC1MLUwtfC1ULXwtgC1ULVQtgC1cLYAthC1cLVwthC1kLYQtiC1kLWQtiC1sLYgtjC1sLXAtkC10LZAtlC10LXQtlC14LZQtmC14LXgtmC18LZgtnC18LXwtnC2ALZwtoC2ALYAtoC2ELaAtpC2ELYQtpC2ILaQtqC2ILYgtqC2MLagtrC2MLZAtsC2ULbAttC2ULZQttC2YLbQtuC2YLZgtuC2cLbgtvC2cLZwtvC2gLbwtwC2gLaAtwC2kLcAtxC2kLaQtxC2oLcQtyC2oLagtyC2sLcgtzC2sLbAt0C20LdAt1C20LbQt1C24LdQt2C24Lbgt2C28Ldgt3C28Lbwt3C3ALdwt4C3ALcAt4C3ELeAt5C3ELcQt5C3ILeQt6C3ILcgt6C3MLegt7C3MLdAt8C3ULfAt9C3ULdQt9C3YLfQt+C3YLdgt+C3cLfgt/C3cLdwt/C3gLfwuAC3gLeAuAC3kLgAuBC3kLeQuBC3oLgQuCC3oLeguCC3sLgguDC3sLfAuEC30LhAuFC30LfQuFC34LhQuGC34LfguGC38LhguHC38LfwuHC4ALhwuIC4ALgAuIC4ELiAuJC4ELgQuJC4ILiQuKC4ILgguKC4MLiguLC4MLTAtOC4wLTguNC4wLjAuNC44LjQuPC44LjguPC5ALjwuRC5ALkAuRC5ILkQuTC5ILkguTC5QLkwuVC5QLlAuVC5YLlQuXC5YLlguXCxoLlwsYCxoLTgtQC40LUAuYC40LjQuYC48LmAuZC48LjwuZC5ELmQuaC5ELkQuaC5MLmgubC5MLkwubC5ULmwucC5ULlQucC5cLnAudC5cLlwudCxgLnQsWCxgLUAtSC5gLUgueC5gLmAueC5kLngufC5kLmQufC5oLnwugC5oLmgugC5sLoAuhC5sLmwuhC5wLoQuiC5wLnAuiC50LogujC50LnQujCxYLowsUCxYLUgtUC54LVAukC54LngukC58LpAulC58LnwulC6ALpQumC6ALoAumC6ELpgunC6ELoQunC6ILpwuoC6ILoguoC6MLqAupC6MLowupCxQLqQsSCxQLVAtWC6QLVguqC6QLpAuqC6ULqgurC6ULpQurC6YLqwusC6YLpgusC6cLrAutC6cLpwutC6gLrQuuC6gLqAuuC6kLrguvC6kLqQuvCxILrwsQCxILVgtYC6oLWAuwC6oLqguwC6sLsAuxC6sLqwuxC6wLsQuyC6wLrAuyC60LsguzC60LrQuzC64Lswu0C64Lrgu0C68LtAu1C68Lrwu1CxALtQsOCxALWAtaC7ALWgu2C7ALsAu2C7ELtgu3C7ELsQu3C7ILtwu4C7ILsgu4C7MLuAu5C7MLswu5C7QLuQu6C7QLtAu6C7ULugu7C7ULtQu7Cw4LuwsMCw4LiwuKC7wLigu9C7wLvAu9C74LvQu/C74Lvgu/C8ALvwvBC8ALwAvBC8ILwQvDC8ILwgvDC8QLwwvFC8QLxAvFC8YLxQvHC8YLxgvHC0QLxwtFC0QLiguJC70LiQvIC70LvQvIC78LyAvJC78LvwvJC8ELyQvKC8ELwQvKC8MLygvLC8MLwwvLC8ULywvMC8ULxQvMC8cLzAvNC8cLxwvNC0ULzQtGC0ULiQuIC8gLiAvOC8gLyAvOC8kLzgvPC8kLyQvPC8oLzwvQC8oLygvQC8sL0AvRC8sLywvRC8wL0QvSC8wLzAvSC80L0gvTC80LzQvTC0YL0wtHC0YLiAuHC84LhwvUC84LzgvUC88L1AvVC88LzwvVC9AL1QvWC9AL0AvWC9EL1gvXC9EL0QvXC9IL1wvYC9IL0gvYC9ML2AvZC9ML0wvZC0cL2QtIC0cLhwuGC9QLhgvaC9QL1AvaC9UL2gvbC9UL1QvbC9YL2wvcC9YL1gvcC9cL3AvdC9cL1wvdC9gL3QveC9gL2AveC9kL3gvfC9kL2QvfC0gL3wtJC0gLhguFC9oLhQvgC9oL2gvgC9sL4AvhC9sL2wvhC9wL4QviC9wL3AviC90L4gvjC90L3QvjC94L4wvkC94L3gvkC98L5AvlC98L3wvlC0kL5QtKC0kLhQuEC+ALhAvmC+AL4AvmC+EL5gvnC+EL4QvnC+IL5wvoC+IL4gvoC+ML6AvpC+ML4wvpC+QL6QvqC+QL5AvqC+UL6gvrC+UL5QvrC0oL6wtLC0oLWgtbC7YLWwvsC7YLtgvsC7cL7AvtC7cLtwvtC7gL7QvuC7gLuAvuC7kL7gvvC7kLuQvvC7oL7wvwC7oLugvwC7sL8AvxC7sLuwvxCwwL8QsNCwwLWwtjC+wLYwvyC+wL7AvyC+0L8gvzC+0L7QvzC+4L8wv0C+4L7gv0C+8L9Av1C+8L7wv1C/AL9Qv2C/AL8Av2C/EL9gv3C/EL8Qv3Cw0L9wscCw0LYwtrC/ILawv4C/IL8gv4C/ML+Av5C/ML8wv5C/QL+Qv6C/QL9Av6C/UL+gv7C/UL9Qv7C/YL+wv8C/YL9gv8C/cL/Av9C/cL9wv9CxwL/QskCxwLawtzC/gLcwv+C/gL+Av+C/kL/gv/C/kL+Qv/C/oL/wsADPoL+gsADPsLAAwBDPsL+wsBDPwLAQwCDPwL/AsCDP0LAgwDDP0L/QsDDCQLAwwsCyQLcwt7C/4LewsEDP4L/gsEDP8LBAwFDP8L/wsFDAAMBQwGDAAMAAwGDAEMBgwHDAEMAQwHDAIMBwwIDAIMAgwIDAMMCAwJDAMMAwwJDCwLCQw0CywLewuDCwQMgwsKDAQMBAwKDAUMCgwLDAUMBQwLDAYMCwwMDAYMBgwMDAcMDAwNDAcMBwwNDAgMDQwODAgMCAwODAkMDgwPDAkMCQwPDDQLDww8CzQLgwuLCwoMiwu8CwoMCgy8CwsMvAu+CwsMCwy+CwwMvgvACwwMDAzACw0MwAvCCw0MDQzCCw4MwgvECw4MDgzECw8MxAvGCw8MDwzGCzwLxgtECzwLGgsbC5YLGwsQDJYLlgsQDJQLEAwRDJQLlAsRDJILEQwSDJILkgsSDJALEgwTDJALkAsTDI4LEwwUDI4LjgsUDIwLFAwVDIwLjAsVDEwLFQxNC0wLGwsjCxAMIwsWDBAMEAwWDBEMFgwXDBEMEQwXDBIMFwwYDBIMEgwYDBMMGAwZDBMMEwwZDBQMGQwaDBQMFAwaDBUMGgwbDBUMFQwbDE0LGwxcC00LIwsrCxYMKwscDBYMFgwcDBcMHAwdDBcMFwwdDBgMHQweDBgMGAweDBkMHgwfDBkMGQwfDBoMHwwgDBoMGgwgDBsMIAwhDBsMGwwhDFwLIQxkC1wLKwszCxwMMwsiDBwMHAwiDB0MIgwjDB0MHQwjDB4MIwwkDB4MHgwkDB8MJAwlDB8MHwwlDCAMJQwmDCAMIAwmDCEMJgwnDCEMIQwnDGQLJwxsC2QLMws7CyIMOwsoDCIMIgwoDCMMKAwpDCMMIwwpDCQMKQwqDCQMJAwqDCUMKgwrDCUMJQwrDCYMKwwsDCYMJgwsDCcMLAwtDCcMJwwtDGwLLQx0C2wLOwtDCygMQwsuDCgMKAwuDCkMLgwvDCkMKQwvDCoMLwwwDCoMKgwwDCsMMAwxDCsMKwwxDCwMMQwyDCwMLAwyDC0MMgwzDC0MLQwzDHQLMwx8C3QLQwtLCy4MSwvrCy4MLgzrCy8M6wvqCy8MLwzqCzAM6gvpCzAMMAzpCzEM6QvoCzEMMQzoCzIM6AvnCzIMMgznCzMM5wvmCzMMMwzmC3wL5guEC3wLNAw1DDYMNQw3DDYMNgw3DDgMNww5DDgMOAw5DDoMOQw7DDoMOgw7DDwMOww9DDwMPAw9DD4MPQw/DD4MPgw/DEAMPwxBDEAMQAxBDEIMQQxDDEIMNQxEDDcMRAxFDDcMNwxFDDkMRQxGDDkMOQxGDDsMRgxHDDsMOwxHDD0MRwxIDD0MPQxIDD8MSAxJDD8MPwxJDEEMSQxKDEEMQQxKDEMMSgxLDEMMRAxMDEUMTAxNDEUMRQxNDEYMTQxODEYMRgxODEcMTgxPDEcMRwxPDEgMTwxQDEgMSAxQDEkMUAxRDEkMSQxRDEoMUQxSDEoMSgxSDEsMUgxTDEsMTAxUDE0MVAxVDE0MTQxVDE4MVQxWDE4MTgxWDE8MVgxXDE8MTwxXDFAMVwxYDFAMUAxYDFEMWAxZDFEMUQxZDFIMWQxaDFIMUgxaDFMMWgxbDFMMVAxcDFUMXAxdDFUMVQxdDFYMXQxeDFYMVgxeDFcMXgxfDFcMVwxfDFgMXwxgDFgMWAxgDFkMYAxhDFkMWQxhDFoMYQxiDFoMWgxiDFsMYgxjDFsMXAxkDF0MZAxlDF0MXQxlDF4MZQxmDF4MXgxmDF8MZgxnDF8MXwxnDGAMZwxoDGAMYAxoDGEMaAxpDGEMYQxpDGIMaQxqDGIMYgxqDGMMagxrDGMMZAxsDGUMbAxtDGUMZQxtDGYMbQxuDGYMZgxuDGcMbgxvDGcMZwxvDGgMbwxwDGgMaAxwDGkMcAxxDGkMaQxxDGoMcQxyDGoMagxyDGsMcgxzDGsMdAx1DHYMdQx3DHYMdgx3DHgMdwx5DHgMeAx5DHoMeQx7DHoMegx7DHwMewx9DHwMfAx9DH4MfQx/DH4Mfgx/DIAMfwyBDIAMgAyBDIIMgQyDDIIMdQyEDHcMhAyFDHcMdwyFDHkMhQyGDHkMeQyGDHsMhgyHDHsMewyHDH0MhwyIDH0MfQyIDH8MiAyJDH8MfwyJDIEMiQyKDIEMgQyKDIMMigyLDIMMhAyMDIUMjAyNDIUMhQyNDIYMjQyODIYMhgyODIcMjgyPDIcMhwyPDIgMjwyQDIgMiAyQDIkMkAyRDIkMiQyRDIoMkQySDIoMigySDIsMkgyTDIsMjAyUDI0MlAyVDI0MjQyVDI4MlQyWDI4MjgyWDI8MlgyXDI8MjwyXDJAMlwyYDJAMkAyYDJEMmAyZDJEMkQyZDJIMmQyaDJIMkgyaDJMMmgybDJMMlAycDJUMnAydDJUMlQydDJYMnQyeDJYMlgyeDJcMngyfDJcMlwyfDJgMnwygDJgMmAygDJkMoAyhDJkMmQyhDJoMoQyiDJoMmgyiDJsMogyjDJsMnAykDJ0MpAylDJ0MnQylDJ4MpQymDJ4MngymDJ8MpgynDJ8MnwynDKAMpwyoDKAMoAyoDKEMqAypDKEMoQypDKIMqQyqDKIMogyqDKMMqgyrDKMMpAysDKUMrAytDKUMpQytDKYMrQyuDKYMpgyuDKcMrgyvDKcMpwyvDKgMrwywDKgMqAywDKkMsAyxDKkMqQyxDKoMsQyyDKoMqgyyDKsMsgyzDKsMdAx2DLQMdgy1DLQMtAy1DLYMtQy3DLYMtgy3DLgMtwy5DLgMuAy5DLoMuQy7DLoMugy7DLwMuwy9DLwMvAy9DL4MvQy/DL4Mvgy/DEIMvwxADEIMdgx4DLUMeAzADLUMtQzADLcMwAzBDLcMtwzBDLkMwQzCDLkMuQzCDLsMwgzDDLsMuwzDDL0MwwzEDL0MvQzEDL8MxAzFDL8MvwzFDEAMxQw+DEAMeAx6DMAMegzGDMAMwAzGDMEMxgzHDMEMwQzHDMIMxwzIDMIMwgzIDMMMyAzJDMMMwwzJDMQMyQzKDMQMxAzKDMUMygzLDMUMxQzLDD4Myww8DD4Megx8DMYMfAzMDMYMxgzMDMcMzAzNDMcMxwzNDMgMzQzODMgMyAzODMkMzgzPDMkMyQzPDMoMzwzQDMoMygzQDMsM0AzRDMsMywzRDDwM0Qw6DDwMfAx+DMwMfgzSDMwMzAzSDM0M0gzTDM0MzQzTDM4M0wzUDM4MzgzUDM8M1AzVDM8MzwzVDNAM1QzWDNAM0AzWDNEM1gzXDNEM0QzXDDoM1ww4DDoMfgyADNIMgAzYDNIM0gzYDNMM2AzZDNMM0wzZDNQM2QzaDNQM1AzaDNUM2gzbDNUM1QzbDNYM2wzcDNYM1gzcDNcM3AzdDNcM1wzdDDgM3Qw2DDgMgAyCDNgMggzeDNgM2AzeDNkM3gzfDNkM2QzfDNoM3wzgDNoM2gzgDNsM4AzhDNsM2wzhDNwM4QziDNwM3AziDN0M4gzjDN0M3QzjDDYM4ww0DDYMswyyDOQMsgzlDOQM5AzlDOYM5QznDOYM5gznDOgM5wzpDOgM6AzpDOoM6QzrDOoM6gzrDOwM6wztDOwM7AztDO4M7QzvDO4M7gzvDGwM7wxtDGwMsgyxDOUMsQzwDOUM5QzwDOcM8AzxDOcM5wzxDOkM8QzyDOkM6QzyDOsM8gzzDOsM6wzzDO0M8wz0DO0M7Qz0DO8M9Az1DO8M7wz1DG0M9QxuDG0MsQywDPAMsAz2DPAM8Az2DPEM9gz3DPEM8Qz3DPIM9wz4DPIM8gz4DPMM+Az5DPMM8wz5DPQM+Qz6DPQM9Az6DPUM+gz7DPUM9Qz7DG4M+wxvDG4MsAyvDPYMrwz8DPYM9gz8DPcM/Az9DPcM9wz9DPgM/Qz+DPgM+Az+DPkM/gz/DPkM+Qz/DPoM/wwADfoM+gwADfsMAA0BDfsM+wwBDW8MAQ1wDG8MrwyuDPwMrgwCDfwM/AwCDf0MAg0DDf0M/QwDDf4MAw0EDf4M/gwEDf8MBA0FDf8M/wwFDQANBQ0GDQANAA0GDQENBg0HDQENAQ0HDXAMBw1xDHAMrgytDAINrQwIDQINAg0IDQMNCA0JDQMNAw0JDQQNCQ0KDQQNBA0KDQUNCg0LDQUNBQ0LDQYNCw0MDQYNBg0MDQcNDA0NDQcNBw0NDXEMDQ1yDHEMrQysDAgNrAwODQgNCA0ODQkNDg0PDQkNCQ0PDQoNDw0QDQoNCg0QDQsNEA0RDQsNCw0RDQwNEQ0SDQwNDA0SDQ0NEg0TDQ0NDQ0TDXIMEw1zDHIMggyDDN4MgwwUDd4M3gwUDd8MFA0VDd8M3wwVDeAMFQ0WDeAM4AwWDeEMFg0XDeEM4QwXDeIMFw0YDeIM4gwYDeMMGA0ZDeMM4wwZDTQMGQ01DDQMgwyLDBQNiwwaDRQNFA0aDRUNGg0bDRUNFQ0bDRYNGw0cDRYNFg0cDRcNHA0dDRcNFw0dDRgNHQ0eDRgNGA0eDRkNHg0fDRkNGQ0fDTUMHw1EDDUMiwyTDBoNkwwgDRoNGg0gDRsNIA0hDRsNGw0hDRwNIQ0iDRwNHA0iDR0NIg0jDR0NHQ0jDR4NIw0kDR4NHg0kDR8NJA0lDR8NHw0lDUQMJQ1MDEQMkwybDCANmwwmDSANIA0mDSENJg0nDSENIQ0nDSINJw0oDSINIg0oDSMNKA0pDSMNIw0pDSQNKQ0qDSQNJA0qDSUNKg0rDSUNJQ0rDUwMKw1UDEwMmwyjDCYNowwsDSYNJg0sDScNLA0tDScNJw0tDSgNLQ0uDSgNKA0uDSkNLg0vDSkNKQ0vDSoNLw0wDSoNKg0wDSsNMA0xDSsNKw0xDVQMMQ1cDFQMowyrDCwNqwwyDSwNLA0yDS0NMg0zDS0NLQ0zDS4NMw00DS4NLg00DS8NNA01DS8NLw01DTANNQ02DTANMA02DTENNg03DTENMQ03DVwMNw1kDFwMqwyzDDINswzkDDINMg3kDDMN5AzmDDMNMw3mDDQN5gzoDDQNNA3oDDUN6AzqDDUNNQ3qDDYN6gzsDDYNNg3sDDcN7AzuDDcNNw3uDGQM7gxsDGQMQgxDDL4MQww4Db4Mvgw4DbwMOA05DbwMvAw5DboMOQ06DboMugw6DbgMOg07DbgMuAw7DbYMOw08DbYMtgw8DbQMPA09DbQMtAw9DXQMPQ11DHQMQwxLDDgNSww+DTgNOA0+DTkNPg0/DTkNOQ0/DToNPw1ADToNOg1ADTsNQA1BDTsNOw1BDTwNQQ1CDTwNPA1CDT0NQg1DDT0NPQ1DDXUMQw2EDHUMSwxTDD4NUwxEDT4NPg1EDT8NRA1FDT8NPw1FDUANRQ1GDUANQA1GDUENRg1HDUENQQ1HDUINRw1IDUINQg1IDUMNSA1JDUMNQw1JDYQMSQ2MDIQMUwxbDEQNWwxKDUQNRA1KDUUNSg1LDUUNRQ1LDUYNSw1MDUYNRg1MDUcNTA1NDUcNRw1NDUgNTQ1ODUgNSA1ODUkNTg1PDUkNSQ1PDYwMTw2UDIwMWwxjDEoNYwxQDUoNSg1QDUsNUA1RDUsNSw1RDUwNUQ1SDUwNTA1SDU0NUg1TDU0NTQ1TDU4NUw1UDU4NTg1UDU8NVA1VDU8NTw1VDZQMVQ2cDJQMYwxrDFANawxWDVANUA1WDVENVg1XDVENUQ1XDVINVw1YDVINUg1YDVMNWA1ZDVMNUw1ZDVQNWQ1aDVQNVA1aDVUNWg1bDVUNVQ1bDZwMWw2kDJwMawxzDFYNcwwTDVYNVg0TDVcNEw0SDVcNVw0SDVgNEg0RDVgNWA0RDVkNEQ0QDVkNWQ0QDVoNEA0PDVoNWg0PDVsNDw0ODVsNWw0ODaQMDg2sDKQMXA1dDV4NXQ1fDV4NXg1fDWANXw1hDWANYA1hDWINYQ1jDWINYg1jDWINYw1jDWINYg1jDWQNYw1lDWQNZA1lDWYNZQ1nDWYNZg1nDWgNZw1pDWgNXQ1qDV8Nag1rDV8NXw1rDWENaw1sDWENYQ1sDWMNbA1tDWMNYw1tDWMNbQ1tDWMNYw1tDWUNbQ1uDWUNZQ1uDWcNbg1vDWcNZw1vDWkNbw1wDWkNag1xDWsNcQ1yDWsNaw1yDWwNcg1zDWwNbA1zDW0Ncw10DW0NbQ10DW0NdA10DW0NbQ10DW4NdA11DW4Nbg11DW8NdQ12DW8Nbw12DXANdg13DXANcQ14DXINeA15DXINcg15DXMNeQ16DXMNcw16DXQNeg17DXQNdA17DXQNew17DXQNdA17DXUNew18DXUNdQ18DXYNfA19DXYNdg19DXcNfQ1+DXcNeA1/DXkNfw2ADXkNeQ2ADXoNgA2BDXoNeg2BDXsNgQ2CDXsNew2CDXsNgg2CDXsNew2CDXwNgg2DDXwNfA2DDX0Ngw2EDX0NfQ2EDX4NhA2FDX4Nfw2GDYANhg2HDYANgA2HDYENhw2IDYENgQ2IDYINiA2JDYINgg2JDYINiQ2JDYINgg2JDYMNiQ2KDYMNgw2KDYQNig2LDYQNhA2LDYUNiw2MDYUNhg2NDYcNjQ2ODYcNhw2ODYgNjg2PDYgNiA2PDYkNjw2QDYkNiQ2QDYkNkA2QDYkNiQ2QDYoNkA2RDYoNig2RDYsNkQ2SDYsNiw2SDYwNkg2TDYwNlA2VDZYNlQ2XDZYNlg2XDZgNlw2ZDZgNmA2ZDZoNmQ2bDZoNmg2bDZoNmw2bDZoNmg2bDZwNmw2dDZwNnA2dDZ4NnQ2fDZ4Nng2fDaANnw2hDaANlQ2iDZcNog2jDZcNlw2jDZkNow2kDZkNmQ2kDZsNpA2lDZsNmw2lDZsNpQ2lDZsNmw2lDZ0NpQ2mDZ0NnQ2mDZ8Npg2nDZ8Nnw2nDaENpw2oDaENog2pDaMNqQ2qDaMNow2qDaQNqg2rDaQNpA2rDaUNqw2sDaUNpQ2sDaUNrA2sDaUNpQ2sDaYNrA2tDaYNpg2tDacNrQ2uDacNpw2uDagNrg2vDagNqQ2wDaoNsA2xDaoNqg2xDasNsQ2yDasNqw2yDawNsg2zDawNrA2zDawNsw2zDawNrA2zDa0Nsw20Da0NrQ20Da4NtA21Da4Nrg21Da8NtQ22Da8NsA23DbENtw24DbENsQ24DbINuA25DbINsg25DbMNuQ26DbMNsw26DbMNug26DbMNsw26DbQNug27DbQNtA27DbUNuw28DbUNtQ28DbYNvA29DbYNtw2+DbgNvg2/DbgNuA2/DbkNvw3ADbkNuQ3ADboNwA3BDboNug3BDboNwQ3BDboNug3BDbsNwQ3CDbsNuw3CDbwNwg3DDbwNvA3DDb0Nww3EDb0Nvg3FDb8NxQ3GDb8Nvw3GDcANxg3HDcANwA3HDcENxw3IDcENwQ3IDcENyA3IDcENwQ3IDcINyA3JDcINwg3JDcMNyQ3KDcMNww3KDcQNyg3LDcQNlA2WDcwNlg3NDcwNzA3NDc4NzQ3PDc4Nzg3PDdANzw3RDdAN0A3RDdIN0Q3TDdIN0g3TDdQN0w3VDdQN1A3VDdYN1Q3XDdYN1g3XDWgN1w1mDWgNlg2YDc0NmA3YDc0NzQ3YDc8N2A3ZDc8Nzw3ZDdEN2Q3aDdEN0Q3aDdMN2g3bDdMN0w3bDdUN2w3cDdUN1Q3cDdcN3A3dDdcN1w3dDWYN3Q1kDWYNmA2aDdgNmg3eDdgN2A3eDdkN3g3fDdkN2Q3fDdoN3w3gDdoN2g3gDdsN4A3hDdsN2w3hDdwN4Q3iDdwN3A3iDd0N4g3jDd0N3Q3jDWQN4w1iDWQNmg2aDd4Nmg3eDd4N3g3eDd8N3g3fDd8N3w3fDeAN3w3gDeAN4A3gDeEN4A3hDeEN4Q3hDeIN4Q3iDeIN4g3iDeMN4g3jDeMN4w3jDWIN4w1iDWINmg2cDd4NnA3kDd4N3g3kDd8N5A3lDd8N3w3lDeAN5Q3mDeAN4A3mDeEN5g3nDeEN4Q3nDeIN5w3oDeIN4g3oDeMN6A3pDeMN4w3pDWIN6Q1gDWINnA2eDeQNng3qDeQN5A3qDeUN6g3rDeUN5Q3rDeYN6w3sDeYN5g3sDecN7A3tDecN5w3tDegN7Q3uDegN6A3uDekN7g3vDekN6Q3vDWAN7w1eDWANng2gDeoNoA3wDeoN6g3wDesN8A3xDesN6w3xDewN8Q3yDewN7A3yDe0N8g3zDe0N7Q3zDe4N8w30De4N7g30De8N9A31De8N7w31DV4N9Q1cDV4Nyw3KDfYNyg33DfYN9g33DfgN9w35DfgN+A35DfoN+Q37DfoN+g37DfwN+w39DfwN/A39Df4N/Q3/Df4N/g3/DQAO/w0BDgAOAA4BDo0NAQ6ODY0Nyg3JDfcNyQ0CDvcN9w0CDvkNAg4DDvkN+Q0DDvsNAw4EDvsN+w0EDv0NBA4FDv0N/Q0FDv8NBQ4GDv8N/w0GDgEOBg4HDgEOAQ4HDo4NBw6PDY4NyQ3IDQIOyA0IDgIOAg4IDgMOCA4JDgMOAw4JDgQOCQ4KDgQOBA4KDgUOCg4LDgUOBQ4LDgYOCw4MDgYOBg4MDgcODA4NDgcOBw4NDo8NDQ6QDY8NyA3IDQgOyA0IDggOCA4IDgkOCA4JDgkOCQ4JDgoOCQ4KDgoOCg4KDgsOCg4LDgsOCw4LDgwOCw4MDgwODA4MDg0ODA4NDg0ODQ4NDpANDQ6QDZANyA3HDQgOxw0ODggOCA4ODgkODg4PDgkOCQ4PDgoODw4QDgoOCg4QDgsOEA4RDgsOCw4RDgwOEQ4SDgwODA4SDg0OEg4TDg0ODQ4TDpANEw6RDZANxw3GDQ4Oxg0UDg4ODg4UDg8OFA4VDg8ODw4VDhAOFQ4WDhAOEA4WDhEOFg4XDhEOEQ4XDhIOFw4YDhIOEg4YDhMOGA4ZDhMOEw4ZDpENGQ6SDZENxg3FDRQOxQ0aDhQOFA4aDhUOGg4bDhUOFQ4bDhYOGw4cDhYOFg4cDhcOHA4dDhcOFw4dDhgOHQ4eDhgOGA4eDhkOHg4fDhkOGQ4fDpINHw6TDZINoA2hDfANoQ0gDvAN8A0gDvENIA4hDvEN8Q0hDvINIQ4iDvIN8g0iDvMNIg4jDvMN8w0jDvQNIw4kDvQN9A0kDvUNJA4lDvUN9Q0lDlwNJQ5dDVwNoQ2oDSAOqA0mDiAOIA4mDiEOJg4nDiEOIQ4nDiIOJw4oDiIOIg4oDiMOKA4pDiMOIw4pDiQOKQ4qDiQOJA4qDiUOKg4rDiUOJQ4rDl0NKw5qDV0NqA2vDSYOrw0sDiYOJg4sDicOLA4tDicOJw4tDigOLQ4uDigOKA4uDikOLg4vDikOKQ4vDioOLw4wDioOKg4wDisOMA4xDisOKw4xDmoNMQ5xDWoNrw22DSwOtg0yDiwOLA4yDi0OMg4zDi0OLQ4zDi4OMw40Di4OLg40Di8ONA41Di8OLw41DjAONQ42DjAOMA42DjEONg43DjEOMQ43DnENNw54DXENtg29DTIOvQ04DjIOMg44DjMOOA45DjMOMw45DjQOOQ46DjQONA46DjUOOg47DjUONQ47DjYOOw48DjYONg48DjcOPA49DjcONw49DngNPQ5/DXgNvQ3EDTgOxA0+DjgOOA4+DjkOPg4/DjkOOQ4/DjoOPw5ADjoOOg5ADjsOQA5BDjsOOw5BDjwOQQ5CDjwOPA5CDj0OQg5DDj0OPQ5DDn8NQw6GDX8NxA3LDT4Oyw32DT4OPg72DT8O9g34DT8OPw74DUAO+A36DUAOQA76DUEO+g38DUEOQQ78DUIO/A3+DUIOQg7+DUMO/g0ADkMOQw4ADoYNAA6NDYYNaA1pDdYNaQ1EDtYN1g1EDtQNRA5FDtQN1A1FDtINRQ5GDtIN0g1GDtANRg5HDtAN0A1HDs4NRw5IDs4Nzg1IDswNSA5JDswNzA1JDpQNSQ6VDZQNaQ1wDUQOcA1KDkQORA5KDkUOSg5LDkUORQ5LDkYOSw5MDkYORg5MDkcOTA5NDkcORw5NDkgOTQ5ODkgOSA5ODkkOTg5PDkkOSQ5PDpUNTw6iDZUNcA13DUoOdw1QDkoOSg5QDksOUA5RDksOSw5RDkwOUQ5SDkwOTA5SDk0OUg5TDk0OTQ5TDk4OUw5UDk4OTg5UDk8OVA5VDk8OTw5VDqINVQ6pDaINdw1+DVAOfg1WDlAOUA5WDlEOVg5XDlEOUQ5XDlIOVw5YDlIOUg5YDlMOWA5ZDlMOUw5ZDlQOWQ5aDlQOVA5aDlUOWg5bDlUOVQ5bDqkNWw6wDakNfg2FDVYOhQ1cDlYOVg5cDlcOXA5dDlcOVw5dDlgOXQ5eDlgOWA5eDlkOXg5fDlkOWQ5fDloOXw5gDloOWg5gDlsOYA5hDlsOWw5hDrANYQ63DbANhQ2MDVwOjA1iDlwOXA5iDl0OYg5jDl0OXQ5jDl4OYw5kDl4OXg5kDl8OZA5lDl8OXw5lDmAOZQ5mDmAOYA5mDmEOZg5nDmEOYQ5nDrcNZw6+DbcNjA2TDWIOkw0fDmIOYg4fDmMOHw4eDmMOYw4eDmQOHg4dDmQOZA4dDmUOHQ4cDmUOZQ4cDmYOHA4bDmYOZg4bDmcOGw4aDmcOZw4aDr4NGg7FDb4NaA5pDmoOaQ5rDmoOag5rDmwOaw5tDmwObA5tDm4ObQ5vDm4Obg5vDnAObw5xDnAOcA5xDnIOcQ5zDnIOcg5zDnQOcw51DnQOdA51DnYOdQ53DnYOdg53DngOdw55DngOeA55DnoOeQ57DnoOeg57DnwOew59DnwOfA59Dn4OfQ5/Dn4Ofg5/DoAOfw6BDoAOgA6BDoIOgQ6DDoIOgg6DDoQOgw6FDoQOhA6FDoYOhQ6HDoYOhg6HDogOhw6JDogOiA6JDooOiQ6LDooOig6LDowOiw6NDowOjA6NDo4OjQ6PDo4Ojg6PDpAOjw6RDpAOkA6RDpIOkQ6TDpIOkg6TDpQOkw6VDpQOlA6VDpYOlQ6XDpYOlg6XDpgOlw6ZDpgOmA6ZDpoOmQ6bDpoOmg6bDpwOmw6dDpwOnA6dDp4OnQ6fDp4Ong6fDqAOnw6hDqAOoA6hDqIOoQ6jDqIOog6jDqQOow6lDqQOpA6lDqYOpQ6nDqYOpg6nDqgOpw6pDqgOqA6pDqoOqQ6rDqoOqg6rDqwOqw6tDqwOrA6tDq4OrQ6vDq4Org6vDrAOrw6xDrAOsA6xDrIOsQ6zDrIOsg6zDrQOsw61DrQOtA61DrYOtQ63DrYOtg63DrgOtw65DrgOuA65DroOuQ67DroOug67DrwOuw69DrwOvA69Dr4OvQ6/Dr4Ovg6/DsAOvw7BDsAOwA7BDsIOwQ7DDsIOwg7DDsQOww7FDsQOxA7FDsYOxQ7HDsYOxg7HDmgOxw5pDmgOyA7JDsoOyQ7LDsoOyw7MDsoOzA7NDsoOzQ7ODsoOzg7PDsoOzw7QDsoO0A7RDsoO0Q7SDsoO0g7TDsoO0w7UDsoO1A7VDsoO1Q7WDsoO1g7XDsoO1w7YDsoO2A7ZDsoO2Q7aDsoO2g7bDsoO2w7cDsoO3A7dDsoO3Q7eDsoO3g7fDsoO3w7gDsoO4A7hDsoO4Q7iDsoO4g7jDsoO4w7kDsoO5A7lDsoO5Q7mDsoO5g7nDsoO5w7oDsoO6A7pDsoO6Q7qDsoO6g7rDsoO6w7sDsoO7A7tDsoO7Q7uDsoO7g7vDsoO7w7wDsoO8A7xDsoO8Q7yDsoO8g7zDsoO8w70DsoO9A71DsoO9Q72DsoO9g73DsoO9w74DsoO+A7IDsoO+Q76DvsO/A75DvsO/Q78DvsO/g79DvsO/w7+DvsOAA//DvsOAQ8AD/sOAg8BD/sOAw8CD/sOBA8DD/sOBQ8ED/sOBg8FD/sOBw8GD/sOCA8HD/sOCQ8ID/sOCg8JD/sOCw8KD/sODA8LD/sODQ8MD/sODg8ND/sODw8OD/sOEA8PD/sOEQ8QD/sOEg8RD/sOEw8SD/sOFA8TD/sOFQ8UD/sOFg8VD/sOFw8WD/sOGA8XD/sOGQ8YD/sOGg8ZD/sOGw8aD/sOHA8bD/sOHQ8cD/sOHg8dD/sOHw8eD/sOIA8fD/sOIQ8gD/sOIg8hD/sOIw8iD/sOJA8jD/sOJQ8kD/sOJg8lD/sOJw8mD/sOKA8nD/sOKQ8oD/sO+g4pD/sOKg8rDywPKw8tDywPLA8tDy4PLQ8vDy4PLg8vDzAPLw8xDzAPMA8xDzIPMQ8zDzIPMg8zDzQPMw81DzQPNA81DzYPNQ83DzYPNg83DzgPNw85DzgPOA85DzoPOQ87DzoPOg87DzwPOw89DzwPPA89Dz4PPQ8/Dz4PPg8/D0APPw9BD0APQA9BD0IPQQ9DD0IPQg9DD0QPQw9FD0QPRA9FD0YPRQ9HD0YPRg9HD0gPRw9JD0gPSA9JD0oPSQ9LD0oPSg9LD0wPSw9ND0wPTA9ND04PTQ9PD04PTg9PD1APTw9RD1APUA9RD1IPUQ9TD1IPUg9TD1QPUw9VD1QPVA9VD1YPVQ9XD1YPVg9XD1gPVw9ZD1gPWA9ZD1oPWQ9bD1oPWg9bD1wPWw9dD1wPXA9dD14PXQ9fD14PXg9fD2APXw9hD2APYA9hD2IPYQ9jD2IPYg9jD2QPYw9lD2QPZA9lD2YPZQ9nD2YPZg9nD2gPZw9pD2gPaA9pD2oPaQ9rD2oPag9rD2wPaw9tD2wPbA9tD24PbQ9vD24Pbg9vD3APbw9xD3APcA9xD3IPcQ9zD3IPcg9zD3QPcw91D3QPdA91D3YPdQ93D3YPdg93D3gPdw95D3gPeA95D3oPeQ97D3oPeg97D3wPew99D3wPfA99D34PfQ9/D34Pfg9/D4APfw+BD4APgA+BD4IPgQ+DD4IPgg+DD4QPgw+FD4QPhA+FD4YPhQ+HD4YPhg+HD4gPhw+JD4gPiA+JDyoPiQ8rDyoPig+LD4wPiw+ND4wPjQ+OD4wPjg+PD4wPjw+QD4wPkA+RD4wPkQ+SD4wPkg+TD4wPkw+UD4wPlA+VD4wPlQ+WD4wPlg+XD4wPlw+YD4wPmA+ZD4wPmQ+aD4wPmg+bD4wPmw+cD4wPnA+dD4wPnQ+eD4wPng+fD4wPnw+gD4wPoA+hD4wPoQ+iD4wPog+jD4wPow+kD4wPpA+lD4wPpQ+mD4wPpg+nD4wPpw+oD4wPqA+pD4wPqQ+qD4wPqg+rD4wPqw+sD4wPrA+tD4wPrQ+uD4wPrg+vD4wPrw+wD4wPsA+xD4wPsQ+yD4wPsg+zD4wPsw+0D4wPtA+1D4wPtQ+2D4wPtg+3D4wPtw+4D4wPuA+5D4wPuQ+6D4wPug+KD4wPuw+8D70Pvg+7D70Pvw++D70PwA+/D70PwQ/AD70Pwg/BD70Pww/CD70PxA/DD70PxQ/ED70Pxg/FD70Pxw/GD70PyA/HD70PyQ/ID70Pyg/JD70Pyw/KD70PzA/LD70PzQ/MD70Pzg/ND70Pzw/OD70P0A/PD70P0Q/QD70P0g/RD70P0w/SD70P1A/TD70P1Q/UD70P1g/VD70P1w/WD70P2A/XD70P2Q/YD70P2g/ZD70P2w/aD70P3A/bD70P3Q/cD70P3g/dD70P3w/eD70P4A/fD70P4Q/gD70P4g/hD70P4w/iD70P5A/jD70P5Q/kD70P5g/lD70P5w/mD70P6A/nD70P6Q/oD70P6g/pD70P6w/qD70PvA/rD70P7A/tD+4P7Q/vD+4P7g/vD/AP7w/xD/AP8A/xD/IP8Q/zD/IP8g/zD/QP8w/1D/QP9A/1D/YP9Q/3D/YP9g/3D/gP9w/5D/gP+A/5D/oP+Q/7D/oP+g/7D/wP+w/9D/wP/A/9D/4P/Q//D/4P/g//DwAQ/w8BEAAQABABEAIQARADEAIQAhADEAQQAxAFEAQQBBAFEAYQBRAHEAYQBhAHEAgQBxAJEAgQCBAJEAoQCRALEAoQChALEAwQCxANEAwQDBANEA4QDRAPEA4QDhAPEBAQDxAREBAQEBAREBIQERATEBIQEhATEBQQExAVEBQQFBAVEBYQFRAXEBYQFhAXEBgQFxAZEBgQGBAZEBoQGRAbEBoQGhAbEBwQGxAdEBwQHBAdEB4QHRAfEB4QHhAfECAQHxAhECAQIBAhECIQIRAjECIQIhAjECQQIxAlECQQJBAlECYQJRAnECYQJhAnECgQJxApECgQKBApECoQKRArECoQKhArECwQKxAtECwQLBAtEC4QLRAvEC4QLhAvEDAQLxAxEDAQMBAxEDIQMRAzEDIQMhAzEDQQMxA1EDQQNBA1EDYQNRA3EDYQNhA3EDgQNxA5EDgQOBA5EDoQORA7EDoQOhA7EDwQOxA9EDwQPBA9ED4QPRA/ED4QPhA/EEAQPxBBEEAQQBBBEEIQQRBDEEIQQhBDEEQQQxBFEEQQRBBFEEYQRRBHEEYQRhBHEEgQRxBJEEgQSBBJEEoQSRBLEEoQShBLEOwPSxDtD+wPTBBNEE4QTRBPEE4QTxBQEE4QUBBREE4QURBSEE4QUhBTEE4QUxBUEE4QVBBVEE4QVRBWEE4QVhBXEE4QVxBYEE4QWBBZEE4QWRBaEE4QWhBbEE4QWxBcEE4QXBBdEE4QXRBeEE4QXhBfEE4QXxBgEE4QYBBhEE4QYRBiEE4QYhBjEE4QYxBkEE4QZBBlEE4QZRBmEE4QZhBnEE4QZxBoEE4QaBBpEE4QaRBqEE4QahBrEE4QaxBsEE4QbBBtEE4QbRBuEE4QbhBvEE4QbxBwEE4QcBBxEE4QcRByEE4QchBzEE4QcxB0EE4QdBB1EE4QdRB2EE4QdhB3EE4QdxB4EE4QeBB5EE4QeRB6EE4QehB7EE4QexB8EE4QfBBMEE4QfRB+EH8QgBB9EH8QgRCAEH8QghCBEH8QgxCCEH8QhBCDEH8QhRCEEH8QhhCFEH8QhxCGEH8QiBCHEH8QiRCIEH8QihCJEH8QixCKEH8QjBCLEH8QjRCMEH8QjhCNEH8QjxCOEH8QkBCPEH8QkRCQEH8QkhCREH8QkxCSEH8QlBCTEH8QlRCUEH8QlhCVEH8QlxCWEH8QmBCXEH8QmRCYEH8QmhCZEH8QmxCaEH8QnBCbEH8QnRCcEH8QnhCdEH8QnxCeEH8QoBCfEH8QoRCgEH8QohChEH8QoxCiEH8QpBCjEH8QpRCkEH8QphClEH8QpxCmEH8QqBCnEH8QqRCoEH8QqhCpEH8QqxCqEH8QrBCrEH8QrRCsEH8QfhCtEH8QrhCvELAQrxCxELAQsBCxELIQsRCzELIQshCzELQQsxC1ELQQtBC1ELYQtRC3ELYQthC3ELgQtxC5ELgQuBC5ELoQuRC7ELoQuhC7ELwQuxC9ELwQrxC+ELEQvhC/ELEQsRC/ELMQvxDAELMQsxDAELUQwBDBELUQtRDBELcQwRDCELcQtxDCELkQwhDDELkQuRDDELsQwxDEELsQuxDEEL0QxBDFEL0QvhDGEL8QxhDHEL8QvxDHEMAQxxDIEMAQwBDIEMEQyBDJEMEQwRDJEMIQyRDKEMIQwhDKEMMQyhDLEMMQwxDLEMQQyxDMEMQQxBDMEMUQzBDNEMUQxhDOEMcQzhDPEMcQxxDPEMgQzxDQEMgQyBDQEMkQ0BDREMkQyRDREMoQ0RDSEMoQyhDSEMsQ0hDTEMsQyxDTEMwQ0xDUEMwQzBDUEM0Q1BDVEM0QzhDWEM8Q1hDXEM8QzxDXENAQ1xDYENAQ0BDYENEQ2BDZENEQ0RDZENIQ2RDaENIQ0hDaENMQ2hDbENMQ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AhIKEgMSChILEgMSAxILEgQSCxIMEgQSBBIMEgUSDBINEgUSBhIOEgcSDhIPEgcSBxIPEggSDxIQEggSCBIQEgkSEBIREgkSCRIREgoSERISEgoSChISEgsSEhITEgsSCxITEgwSExIUEgwSDBIUEg0SFBIVEg0SFhIXEhgSFxIZEhgSGBIZEhoSGRIbEhoSGhIbEhwSGxIdEhwSHBIdEh4SHRIfEh4SHhIfEiASHxIhEiASIBIhEiISIRIjEiISIhIjEiQSIxIlEiQSFxImEhkSJhInEhkSGRInEhsSJxIoEhsSGxIoEh0SKBIpEh0SHRIpEh8SKRIqEh8SHxIqEiESKhIrEiESIRIrEiMSKxIsEiMSIxIsEiUSLBItEiUSJhIuEicSLhIvEicSJxIvEigSLxIwEigSKBIwEikSMBIxEikSKRIxEioSMRIyEioSKhIyEisSMhIzEisSKxIzEiwSMxI0EiwSLBI0Ei0SNBI1Ei0SLhI2Ei8SNhI3Ei8SLxI3EjASNxI4EjASMBI4EjESOBI5EjESMRI5EjISORI6EjISMhI6EjMSOhI7EjMSMxI7EjQSOxI8EjQSNBI8EjUSPBI9EjUSNhI+EjcSPhI/EjcSNxI/EjgSPxJAEjgSOBJAEjkSQBJBEjkSORJBEjoSQRJCEjoSOhJCEjsSQhJDEjsSOxJDEjwSQxJEEjwSPBJEEj0SRBJFEj0SPhJGEj8SRhJHEj8SPxJHEkASRxJIEkASQBJIEkESSBJJEkESQRJJEkISSRJKEkISQhJKEkMSShJLEkMSQxJLEkQSSxJMEkQSRBJMEkUSTBJNEkUSRhJOEkcSThJPEkcSRxJPEkgSTxJQEkgSSBJQEkkSUBJREkkSSRJREkoSURJSEkoSShJSEksSUhJTEksSSxJTEkwSUxJUEkwSTBJUEk0SVBJVEk0SFhIYElYSGBJXElYSVhJXElgSVxJZElgSWBJZEloSWRJbEloSWhJbElwSWxJdElwSXBJdEl4SXRJfEl4SXhJfEmASXxJhEmASYBJhEuQRYRLiEeQRGBIaElcSGhJiElcSVxJiElkSYhJjElkSWRJjElsSYxJkElsSWxJkEl0SZBJlEl0SXRJlEl8SZRJmEl8SXxJmEmESZhJnEmESYRJnEuIRZxLgEeIRGhIcEmISHBJoEmISYhJoEmMSaBJpEmMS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5BLqEuUS6hLrEuUS5RLrEiYS6xIuEiYS9RH9EeYS/RHsEuYS5hLsEucS7BLtEucS5xLtEugS7RLuEugS6BLuEukS7hLvEukS6RLvEuoS7xLwEuoS6hLwEusS8BLxEusS6xLxEi4S8RI2Ei4S/REFEuwSBRLyEuwS7BLyEu0S8hLzEu0S7RLzEu4S8xL0Eu4S7hL0Eu8S9BL1Eu8S7xL1EvAS9RL2EvAS8BL2EvES9hL3EvES8RL3EjYS9xI+EjYSBRINEvISDRL4EvIS8hL4EvMS+BL5EvMS8xL5EvQS+RL6EvQS9BL6EvUS+hL7EvUS9RL7EvYS+xL8EvYS9hL8EvcS/BL9EvcS9xL9Ej4S/RJGEj4SDRIVEvgSFRK1EvgS+BK1EvkStRK0EvkS+RK0EvoStBKzEvoS+hKzEvsSsxKyEvsS+xKyEvwSshKxEvwS/BKxEv0SsRKwEv0S/RKwEkYSsBJOEkYS/hL/EgAT/xIBEwATABMBEwITARMDEwITAhMDEwQTAxMFEwQTBBMFEwYTBRMHEwYTBhMHEwgTBxMJEwgTCBMJEwoTCRMLEwoTChMLEwwTCxMNEwwTDBMNEw4TDRMPEw4TDhMPExATDxMRExATEBMRExITERMTExITEhMTExQTExMVExQTFBMVExYTFRMXExYTFhMXExgTFxMZExgTGBMZExoTGRMbExoTGhMbExwTGxMdExwTHBMdEx4THRMfEx4THhMfEyATHxMhEyATIBMhEyITIRMjEyITIhMjEyQTIxMlEyQTJBMlEyYTJRMnEyYTJhMnEygTJxMpEygTKBMpEyoTKRMrEyoTKhMrEywTKxMtEywTLBMtEy4TLRMvEy4TLhMvEzATLxMxEzATMBMxEzITMRMzEzITMhMzEzQTMxM1EzQTNBM1EzYTNRM3EzYTNhM3EzgTNxM5EzgTOBM5EzoTORM7EzoTOhM7EzwTOxM9EzwTPBM9Ez4TPRM/Ez4TPhM/E0ATPxNBE0ATQBNBE0ITQRNDE0ITQhNDE0QTQxNFE0QTRBNFE0YTRRNHE0YTRhNHE0gTRxNJE0gTSBNJE0oTSRNLE0oTShNLE0wTSxNNE0wTTBNNE/4STRP/Ev4SThNPE1ATTxNRE1ATURNSE1ATUhNTE1ATUxNUE1ATVBNVE1ATVRNWE1ATVhNXE1ATVxNYE1ATWBNZE1ATWRNaE1ATWhNbE1ATWxNcE1ATXBNdE1ATXRNeE1ATXhNfE1ATXxNgE1ATYBNhE1ATYRNiE1ATYhNjE1ATYxNkE1ATZBNlE1ATZRNmE1ATZhNnE1ATZxNoE1ATaBNpE1ATaRNqE1ATahNrE1ATaxNsE1ATbBNtE1ATbRNuE1ATbhNvE1ATbxNwE1ATcBNxE1ATcRNyE1ATchNzE1ATcxN0E1ATdBN1E1ATdRN2E1ATdhNOE1ATdxN4E3kTehN3E3kTexN6E3kTfBN7E3kTfRN8E3kTfhN9E3kTfxN+E3kTgBN/E3kTgROAE3kTghOBE3kTgxOCE3kThBODE3kThROEE3kThhOFE3kThxOGE3kTiBOHE3kTiROIE3kTihOJE3kTixOKE3kTjBOLE3kTjROME3kTjhONE3kTjxOOE3kTkBOPE3kTkROQE3kTkhORE3kTkxOSE3kTlBOTE3kTlROUE3kTlhOVE3kTlxOWE3kTmBOXE3kTmROYE3kTmhOZE3kTmxOaE3kTnBObE3kTnROcE3kTnhOdE3kTnxOeE3kTeBOfE3kToBOhE6IToROjE6ITohOjE6QToxOlE6QTpBOlE6YTpROnE6YTphOnE6gTpxOpE6gTqBOpE6oTqROrE6oTqhOrE6wTqxOtE6wTrBOtE64TrROvE64TrhOvE7ATrxOxE7ATsBOxE7ITsROzE7ITshOzE7QTsxO1E7QTtBO1E7YTtRO3E7YTthO3E7gTtxO5E7gTuBO5E7oTuRO7E7oTuhO7E7wTuxO9E7wTvBO9E74TvRO/E74TvhO/E8ATvxPBE8ATwBPBE8ITwRPDE8ITwhPDE8QTwxPFE8QTxBPFE8YTxRPHE8YTxhPHE8gTxxPJE8gTyBPJE8oTyRPLE8oTyhPLE8wTyxPNE8wTzBPNE84TzRPPE84TzhPPE9ATzxPRE9AT0BPRE9IT0RPTE9IT0hPTE9QT0xPVE9QT1BPVE9YT1RPXE9YT1hPXE9gT1xPZE9gT2BPZE9oT2RPbE9oT2hPbE9wT2xPdE9wT3BPdE94T3RPfE94T3hPfE+AT3xPhE+AT4BPhE+IT4RPjE+IT4hPjE+QT4xPlE+QT5BPlE+YT5RPnE+YT5hPnE+gT5xPpE+gT6BPpE+oT6RPrE+oT6hPrE+wT6xPtE+wT7BPtE+4T7RPvE+4T7hPvE6AT7xOhE6AT8BPxE/IT8RPzE/IT8xP0E/IT9BP1E/IT9RP2E/IT9hP3E/IT9xP4E/IT+BP5E/IT+RP6E/IT+hP7E/IT+xP8E/IT/BP9E/IT/RP+E/IT/hP/E/IT/xMAFPITABQBFPITARQCFPITAhQDFPITAxQEFPITBBQFFPITBRQGFPITBhQHFPITBxQIFPITCBQJFPITCRQKFPITChQLFPITCxQMFPITDBQNFPITDRQOFPITDhQPFPITDxQQFPITEBQRFPITERQSFPITEhQTFPITExQUFPITFBQVFPITFRQWFPITFhQXFPITFxQYFPITGBTwE/ITGRQaFBsUHBQZFBsUHRQcFBsUHhQdFBsUHxQeFBsUIBQfFBsUIRQgFBsUIhQhFBsUIxQiFBsUJBQjFBsUJRQkFBsUJhQlFBsUJxQmFBsUKBQnFBsUKRQoFBsUKhQpFBsUKxQqFBsULBQrFBsULRQsFBsULhQtFBsULxQuFBsUMBQvFBsUMRQwFBsUMhQxFBsUMxQyFBsUNBQzFBsUNRQ0FBsUNhQ1FBsUNxQ2FBsUOBQ3FBsUORQ4FBsUOhQ5FBsUOxQ6FBsUPBQ7FBsUPRQ8FBsUPhQ9FBsUPxQ+FBsUQBQ/FBsUQRRAFBsUGhRBFBsUQhRDFEQUQxRFFEQURBRFFEYURRRHFEYURhRHFEgURxRJFEgUSBRJFEoUSRRLFEoUShRLFEwUSxRNFEwUTBRNFE4UTRRPFE4UThRPFFAUTxRRFFAUUBRRFFIUURRTFFIUUhRTFFQUUxRVFFQUVBRVFFYUVRRXFFYUVhRXFFgUVxRZFFgUWBRZFFoUWRRbFFoUWhRbFFwUWxRdFFwUXBRdFF4UXRRfFF4UXhRfFGAUXxRhFGAUYBRhFGIUYRRjFGIUYhRjFGQUYxRlFGQUZBRlFGYUZRRnFGYUZhRnFGgUZxRpFGgUaBRpFGoUaRRrFGoUahRrFGwUaxRtFGwUbBRtFG4UbRRvFG4UbhRvFHAUbxRxFHAUcBRxFHIUcRRzFHIUchRzFHQUcxR1FHQUdBR1FHYUdRR3FHYUdhR3FHgUdxR5FHgUeBR5FHoUeRR7FHoUehR7FHwUexR9FHwUfBR9FH4UfRR/FH4UfhR/FIAUfxSBFIAUgBSBFIIUgRSDFIIUghSDFIQUgxSFFIQUhBSFFIYUhRSHFIYUhhSHFIgUhxSJFIgUiBSJFIoUiRSLFIoUihSLFIwUixSNFIwUjBSNFI4UjRSPFI4UjhSPFJAUjxSRFJAUkBSRFEIUkRRDFEIUkhSTFJQUkxSVFJQUlRSWFJQUlhSXFJQUlxSYFJQUmBSZFJQUmRSaFJQUmhSbFJQUmxScFJQUnBSdFJQUnRSeFJQUnhSfFJQUnxSgFJQUoBShFJQUoRSiFJQUohSjFJQUoxSkFJQUpBSlFJQUpRSmFJQUphSnFJQUpxSoFJQUqBSpFJQUqRSqFJQUqhSrFJQUqxSsFJQUrBStFJQUrRSuFJQUrhSvFJQUrxSwFJQUsBSxFJQUsRSyFJQUshSzFJQUsxS0FJQUtBS1FJQUtRS2FJQUthS3FJQUtxS4FJQUuBS5FJQUuRS6FJQUuhSSFJQUuxS8FL0UvhS7FL0UvxS+FL0UwBS/FL0UwRTAFL0UwhTBFL0UwxTCFL0UxBTDFL0UxRTEFL0UxhTFFL0UxxTGFL0UyBTHFL0UyRTIFL0UyhTJFL0UyxTKFL0UzBTLFL0UzRTMFL0UzhTNFL0UzxTOFL0U0BTPFL0U0RTQFL0U0hTRFL0U0xTSFL0U1BTTFL0U1RTUFL0U1hTVFL0U1xTWFL0U2BTXFL0U2RTYFL0U2hTZFL0U2xTaFL0U3BTbFL0U3RTcFL0U3hTdFL0U3xTeFL0U4BTfFL0U4RTgFL0U4hThFL0U4xTiFL0UvBTjFL0U5BTlFOYU5RTnFOYU5hTnFOgU5xTpFOgU6BTpFOoU6RTrFOoU6hTrFOwU6xTtFOwU7BTtFO4U7RTvFO4U7hTvFPAU7xTxFPAU8BTxFPIU8RTzFPIU8hTzFPQU8xT1FPQU9BT1FPYU9RT3FPYU9hT3FPgU9xT5FPgU+BT5FPoU+RT7FPoU+hT7FPwU+xT9FPwU/BT9FP4U/RT/FP4U/hT/FAAV/xQBFQAVABUBFQIVARUDFQIVAhUDFQQVAxUFFQQVBBUFFQYVBRUHFQYVBhUHFQgVBxUJFQgVCBUJFQoVCRULFQoVChULFQwVCxUNFQwVDBUNFQ4VDRUPFQ4VDhUPFRAVDxURFRAVEBURFRIVERUTFRIVEhUTFRQVExUVFRQVFBUVFRYVFRUXFRYVFhUXFRgVFxUZFRgVGBUZFRoVGRUbFRoVGhUbFRwVGxUdFRwVHBUdFR4VHRUfFR4VHhUfFSAVHxUhFSAVIBUhFSIVIRUjFSIVIhUjFSQVIxUlFSQVJBUlFSYVJRUnFSYVJhUnFSgVJxUpFSgVKBUpFSoVKRUrFSoVKhUrFSwVKxUtFSwVLBUtFS4VLRUvFS4VLhUvFTAVLxUxFTAVMBUxFTIVMRUzFTIVMhUzFeQUMxXlFOQUNBU1FTYVNRU3FTYVNxU4FTYVOBU5FTYVORU6FTYVOhU7FTYVOxU8FTYVPBU9FTYVPRU+FTYVPhU/FTYVPxVAFTYVQBVBFTYVQRVCFTYVQhVDFTYVQxVEFTYVRBVFFTYVRRVGFTYVRhVHFTYVRxVIFTYVSBVJFTYVSRVKFTYVShVLFTYVSxVMFTYVTBVNFTYVTRVOFTYVThVPFTYVTxVQFTYVUBVRFTYVURVSFTYVUhVTFTYVUxVUFTYVVBVVFTYVVRVWFTYVVhVXFTYVVxVYFTYVWBVZFTYVWRVaFTYVWhVbFTYVWxVcFTYVXBU0FTYVXRVeFV8VYBVdFV8VYRVgFV8VYhVhFV8VYxViFV8VZBVjFV8VZRVkFV8VZhVlFV8VZxVmFV8VaBVnFV8VaRVoFV8VahVpFV8VaxVqFV8VbBVrFV8VbRVsFV8VbhVtFV8VbxVuFV8VcBVvFV8VcRVwFV8VchVxFV8VcxVyFV8VdBVzFV8VdRV0FV8VdhV1FV8VdxV2FV8VeBV3FV8VeRV4FV8VehV5FV8VexV6FV8VfBV7FV8VfRV8FV8VfhV9FV8VfxV+FV8VgBV/FV8VgRWAFV8VghWBFV8VgxWCFV8VhBWDFV8VhRWEFV8VXhWFFV8VhhWHFYgVhxWJFYgViBWJFYoViRWLFYoVihWLFYwVixWNFYwVjBWNFY4VjRWPFY4VjhWPFZAVjxWRFZAVkBWRFZIVkRWTFZIVkhWTFZQVkxWVFZQVlBWVFZYVlRWXFZYVlhWXFZgVlxWZFZgVmBWZFZoVmRWbFZoVmhWbFZwVmxWdFZwVnBWdFZ4VnRWfFZ4VnhWfFaAVnxWhFaAVoBWhFaIVoRWjFaIVohWjFaQVoxWlFaQVpBWlFaYVpRWnFaYVphWnFagVpxWpFagVqBWpFaoVqRWrFaoVqhWrFawVqxWtFawVrBWtFa4VrRWvFa4VrhWvFbAVrxWxFbAVsBWxFbIVsRWzFbIVshWzFbQVsxW1FbQVtBW1FbYVtRW3FbYVthW3FbgVtxW5FbgVuBW5FboVuRW7FboVuhW7FbwVuxW9FbwVvBW9Fb4VvRW/Fb4VvhW/FcAVvxXBFcAVwBXBFcIVwRXDFcIVwhXDFcQVwxXFFcQVxBXFFcYVxRXHFcYVxhXHFcgVxxXJFcgVyBXJFcoVyRXLFcoVyhXLFcwVyxXNFcwVzBXNFc4VzRXPFc4VzhXPFdAVzxXRFdAV0BXRFdIV0RXTFdIV0hXTFdQV0xXVFdQV1BXVFYYV1RWHFYYV1hXXFdgV1xXZFdgV2RXaFdgV2hXbFdgV2xXcFdgV3BXdFdgV3RXeFdgV3hXfFdgV3xXgFdgV4BXhFdgV4RXiFdgV4hXjFdgV4xXkFdgV5BXlFdgV5RXmFdgV5hXnFdgV5xXoFdgV6BXpFdgV6RXqFdgV6hXrFdgV6xXsFdgV7BXtFdgV7RXuFdgV7hXvFdgV7xXwFdgV8BXxFdgV8RXyFdgV8hXzFdgV8xX0FdgV9BX1FdgV9RX2FdgV9hX3FdgV9xX4FdgV+BX5FdgV+RX6FdgV+hX7FdgV+xX8FdgV/BX9FdgV/RX+FdgV/hXWFdgV/xUAFgEWAhb/FQEWAxYCFgEWBBYDFgEWBRYEFgEWBhYFFgEWBxYGFgEWCBYHFgEWCRYIFgEWChYJFgEWCxYKFgEWDBYLFgEWDRYMFgEWDhYNFgEWDxYOFgEWEBYPFgEWERYQFgEWEhYRFgEWExYSFgEWFBYTFgEWFRYUFgEWFhYVFgEWFxYWFgEWGBYXFgEWGRYYFgEWGhYZFgEWGxYaFgEWHBYbFgEWHRYcFgEWHhYdFgEWHxYeFgEWIBYfFgEWIRYgFgEWIhYhFgEWIxYiFgEWJBYjFgEWJRYkFgEWJhYlFgEWJxYmFgEWABYnFgEWKBYpFioWKRYrFioWKhYrFiwWKxYtFiwWLBYtFi4WLRYvFi4WLhYvFjAWLxYxFjAWMBYxFjIWMRYzFjIWMhYzFjQWMxY1FjQWNBY1FjYWNRY3FjYWNhY3FjgWNxY5FjgWOBY5FjoWORY7FjoWOhY7FjwWOxY9FjwWPBY9Fj4WPRY/Fj4WPhY/FkAWPxZBFkAWQBZBFkIWQRZDFkIWQhZDFkQWQxZFFkQWRBZFFkYWRRZHFkYWRhZHFkgWRxZJFkgWSBZJFkoWSRZLFkoWShZLFkwWSxZNFkwWTBZNFk4WTRZPFk4WThZPFlAWTxZRFlAWUBZRFlIWURZTFlIWUhZTFlQWUxZVFlQWVBZVFlYWVRZXFlYWVhZXFlgWVxZZFlgWWBZZFloWWRZbFloWWhZbFlwWWxZdFlwWXBZdFl4WXRZfFl4WXhZfFmAWXxZhFmAWYBZhFmIWYRZjFmIWYhZjFmQWYxZlFmQWZBZlFmYWZRZnFmYWZhZnFmgWZxZpFmgWaBZpFmoWaRZrFmoWahZrFmwWaxZtFmwWbBZtFm4WbRZvFm4WbhZvFnAWbxZxFnAWcBZxFnIWcRZzFnIWchZzFnQWcxZ1FnQWdBZ1FnYWdRZ3FnYWdhZ3FigWdxYpFigWeBZ5FnoWeRZ7FnoWexZ8FnoWfBZ9FnoWfRZ+FnoWfhZ/FnoWfxaAFnoWgBaBFnoWgRaCFnoWghaDFnoWgxaEFnoWhBaFFnoWhRaGFnoWhhaHFnoWhxaIFnoWiBaJFnoWiRaKFnoWihaLFnoWixaMFnoWjBaNFnoWjRaOFnoWjhaPFnoWjxaQFnoWkBaRFnoWkRaSFnoWkhaTFnoWkxaUFnoWlBaVFnoWlRaWFnoWlhaXFnoWlxaYFnoWmBaZFnoWmRaaFnoWmhabFnoWmxacFnoWnBadFnoWnRaeFnoWnhafFnoWnxagFnoWoBZ4FnoWoRaiFqMWpBahFqMWpRakFqMWphalFqMWpxamFqMWqBanFqMWqRaoFqMWqhapFqMWqxaqFqMWrBarFqMWrRasFqMWrhatFqMWrxauFqMWsBavFqMWsRawFqMWshaxFqMWsxayFqMWtBazFqMWtRa0FqMWtha1FqMWtxa2FqMWuBa3FqMWuRa4FqMWuha5FqMWuxa6FqMWvBa7FqMWvRa8FqMWvha9FqMWvxa+FqMWwBa/FqMWwRbAFqMWwhbBFqMWwxbCFqMWxBbDFqMWxRbEFqMWxhbFFqMWxxbGFqMWyBbHFqMWyRbIFqMWohbJFqMWyhbLFswWyxbNFswWzBbNFs4WzRbPFs4WzhbPFtAWzxbRFtAW0BbRFtIW0RbTFtIW0hbTFtQW0xbVFtQW1BbVFtYW1RbXFtYW1hbXFtgW1xbZFtgW2BbZFtoW2RbbFtoW2hbbFtwW2xbdFtwW3BbdFt4W3RbfFt4W3hbfFuAW3xbhFuAW4BbhFuIW4RbjFuIW4hbjFuQW4xblFuQW5BblFuYW5RbnFuYW5hbnFugW5xbpFugW6BbpFuoW6RbrFuoW6hbrFuwW6xbtFuwW7BbtFu4W7RbvFu4W7hbvFvAW7xbxFvAW8BbxFvIW8RbzFvIW8hbzFvQW8xb1FvQW9Bb1FvYW9Rb3FvYW9hb3FvgW9xb5FvgW+Bb5FvoW+Rb7FvoW+hb7FvwW+xb9FvwW/Bb9Fv4W/Rb/Fv4W/hb/FgAX/xYBFwAXABcBFwIXARcDFwIXAhcDFwQXAxcFFwQXBBcFFwYXBRcHFwYXBhcHFwgXBxcJFwgXCBcJFwoXCRcLFwoXChcLFwwXCxcNFwwXDBcNFw4XDRcPFw4XDhcPFxAXDxcRFxAXEBcRFxIXERcTFxIXEhcTFxQXExcVFxQXFBcVFxYXFRcXFxYXFhcXFxgXFxcZFxgXGBcZF8oWGRfLFsoWGhcbFxwXGxcdFxwXHRceFxwXHhcfFxwXHxcgFxwXIBchFxwXIRciFxwXIhcjFxwXIxckFxwXJBclFxwXJRcmFxwXJhcnFxwXJxcoFxwXKBcpFxwXKRcqFxwXKhcrFxwXKxcsFxwXLBctFxwXLRcuFxwXLhcvFxwXLxcwFxwXMBcxFxwXMRcyFxwXMhczFxwXMxc0FxwXNBc1FxwXNRc2FxwXNhc3FxwXNxc4FxwXOBc5FxwXORc6FxwXOhc7FxwXOxc8FxwXPBc9FxwXPRc+FxwXPhc/FxwXPxdAFxwXQBdBFxwXQRdCFxwXQhcaFxwXQxdEF0UXRhdDF0UXRxdGF0UXSBdHF0UXSRdIF0UXShdJF0UXSxdKF0UXTBdLF0UXTRdMF0UXThdNF0UXTxdOF0UXUBdPF0UXURdQF0UXUhdRF0UXUxdSF0UXVBdTF0UXVRdUF0UXVhdVF0UXVxdWF0UXWBdXF0UXWRdYF0UXWhdZF0UXWxdaF0UXXBdbF0UXXRdcF0UXXhddF0UXXxdeF0UXYBdfF0UXYRdgF0UXYhdhF0UXYxdiF0UXZBdjF0UXZRdkF0UXZhdlF0UXZxdmF0UXaBdnF0UXaRdoF0UXahdpF0UXaxdqF0UXRBdrF0UXbBdtF24XbRdvF24XbhdvF3AXbxdxF3AXcBdxF3IXcRdzF3IXchdzF3QXcxd1F3QXdBd1F3YXdRd3F3YXdhd3F3gXdxd5F3gXeBd5F3oXeRd7F3oXehd7F3wXexd9F3wXfBd9F34XfRd/F34Xfhd/F4AXfxeBF4AXgBeBF4IXgReDF4IXgheDF4QXgxeFF4QXhBeFF4YXhReHF4YXhheHF4gXhxeJF4gXiBeJF4oXiReLF4oXiheLF4wXixeNF4wXjBeNF44XjRePF44XjhePF5AXjxeRF5AXkBeRF5IXkReTF5IXkheTF5QXkxeVF5QXlBeVF5YXlReXF5YXlheXF5gXlxeZF5gXmBeZF5oXmRebF5oXmhebF5wXmxedF5wXnBedF54XnRefF54XnhefF6AXnxehF6AXoBehF6IXoRejF6IXohejF6QXoxelF6QXpBelF6YXpRenF6YXphenF6gXpxepF6gXqBepF6oXqRerF6oXqherF6wXqxetF6wXrBetF64XrRevF64XrhevF7AXrxexF7AXsBexF7IXsRezF7IXshezF7QXsxe1F7QXtBe1F7YXtRe3F7YXthe3F7gXtxe5F7gXuBe5F7oXuRe7F7oXuhe7F2wXuxdtF2wXvBe9F74XvRe/F74XvxfAF74XwBfBF74XwRfCF74XwhfDF74XwxfEF74XxBfFF74XxRfGF74XxhfHF74XxxfIF74XyBfJF74XyRfKF74XyhfLF74XyxfMF74XzBfNF74XzRfOF74XzhfPF74XzxfQF74X0BfRF74X0RfSF74X0hfTF74X0xfUF74X1BfVF74X1RfWF74X1hfXF74X1xfYF74X2BfZF74X2RfaF74X2hfbF74X2xfcF74X3BfdF74X3RfeF74X3hffF74X3xfgF74X4BfhF74X4RfiF74X4hfjF74X4xfkF74X5Be8F74X5RfmF+cX6BflF+cX6RfoF+cX6hfpF+cX6xfqF+cX7BfrF+cX7RfsF+cX7hftF+cX7xfuF+cX8BfvF+cX8RfwF+cX8hfxF+cX8xfyF+cX9BfzF+cX9Rf0F+cX9hf1F+cX9xf2F+cX+Bf3F+cX+Rf4F+cX+hf5F+cX+xf6F+cX/Bf7F+cX/Rf8F+cX/hf9F+cX/xf+F+cXABj/F+cXARgAGOcXAhgBGOcXAxgCGOcXBBgDGOcXBRgEGOcXBhgFGOcXBxgGGOcXCBgHGOcXCRgIGOcXChgJGOcXCxgKGOcXDBgLGOcXDRgMGOcX5hcNGOcXDhgPGBAYDxgRGBAYEBgRGBIYERgTGBIYEhgTGBQYExgVGBQYFBgVGBYYFRgXGBYYFhgXGBgYFxgZGBgYGBgZGBoYGRgbGBoYGhgbGBwYGxgdGBwYHBgdGB4YHRgfGB4YHhgfGCAYHxghGCAYIBghGCIYIRgjGCIYIhgjGCQYIxglGCQYJBglGCYYJRgnGCYYJhgnGCgYJxgpGCgYKBgpGCoYKRgrGCoYKhgrGCwYKxgtGCwYLBgtGC4YLRgvGC4YLhgvGDAYLxgxGDAYMBgxGDIYMRgzGDIYMhgzGDQYMxg1GDQYNBg1GDYYNRg3GDYYNhg3GDgYNxg5GDgYOBg5GDoYORg7GDoYOhg7GDwYOxg9GDwYPBg9GD4YPRg/GD4YPhg/GEAYPxhBGEAYQBhBGEIYQRhDGEIYQhhDGEQYQxhFGEQYRBhFGEYYRRhHGEYYRhhHGEgYRxhJGEgYSBhJGEoYSRhLGEoYShhLGEwYSxhNGEwYTBhNGE4YTRhPGE4YThhPGFAYTxhRGFAYUBhRGFIYURhTGFIYUhhTGFQYUxhVGFQYVBhVGFYYVRhXGFYYVhhXGFgYVxhZGFgYWBhZGFoYWRhbGFoYWhhbGFwYWxhdGFwYXBhdGA4YXRgPGA4YXhhfGGAYXxhhGGAYYRhiGGAYYhhjGGAYYxhkGGAYZBhlGGAYZRhmGGAYZhhnGGAYZxhoGGAYaBhpGGAYaRhqGGAYahhrGGAYaxhsGGAYbBhtGGAYbRhuGGAYbhhvGGAYbxhwGGAYcBhxGGAYcRhyGGAYchhzGGAYcxh0GGAYdBh1GGAYdRh2GGAYdhh3GGAYdxh4GGAYeBh5GGAYeRh6GGAYehh7GGAYexh8GGAYfBh9GGAYfRh+GGAYfhh/GGAYfxiAGGAYgBiBGGAYgRiCGGAYghiDGGAYgxiEGGAYhBiFGGAYhRiGGGAYhhheGGAYhxiIGIkYihiHGIkYixiKGIkYjBiLGIkYjRiMGIkYjhiNGIkYjxiOGIkYkBiPGIkYkRiQGIkYkhiRGIkYkxiSGIkYlBiTGIkYlRiUGIkYlhiVGIkYlxiWGIkYmBiXGIkYmRiYGIkYmhiZGIkYmxiaGIkYnBibGIkYnRicGIkYnhidGIkYnxieGIkYoBifGIkYoRigGIkYohihGIkYoxiiGIkYpBijGIkYpRikGIkYphilGIkYpximGIkYqBinGIkYqRioGIkYqhipGIkYqxiqGIkYrBirGIkYrRisGIkYrhitGIkYrxiuGIkYiBivGIkYsBixGLIYsRizGLIYshizGLQYsxi1GLQYtBi1GLYYtRi3GLYYthi3GLgYtxi5GLgYuBi5GLoYuRi7GLoYuhi7GLwYuxi9GLwYvBi9GL4YvRi/GL4Yvhi/GMAYvxjBGMAYwBjBGMIYwRjDGMIYwhjDGMQYwxjFGMQYxBjFGMYYxRjHGMYYxhjHGMgYxxjJGMgYyBjJGMoYyRjLGMoYyhjLGMwYyxjNGMwYzBjNGM4YzRjPGM4YzhjPGNAYzxjRGNAY0BjRGNIY0RjTGNIY0hjTGNQY0xjVGNQY1BjVGNYY1RjXGNYY1hjXGNgY1xjZGNgY2BjZGNoY2RjbGNoY2hjbGNwY2xjdGNwY3BjdGN4Y3RjfGN4Y3hjfGOAY3xjhGOAY4BjhGOIY4RjjGOIY4hjjGOQY4xjlGOQY5BjlGOYY5RjnGOYY5hjnGOgY5xjpGOgY6BjpGOoY6RjrGOoY6hjrGOwY6xjtGOwY7BjtGO4Y7RjvGO4Y7hjvGPAY7xjxGPAY8BjxGPIY8RjzGPIY8hjzGPQY8xj1GPQY9Bj1GPYY9Rj3GPYY9hj3GPgY9xj5GPgY+Bj5GPoY+Rj7GPoY+hj7GPwY+xj9GPwY/Bj9GP4Y/Rj/GP4Y/hj/GLAY/xixGLAYABkBGQIZARkDGQIZAxkEGQIZBBkFGQIZBRkGGQIZBhkHGQIZBxkIGQIZCBkJGQIZCRkKGQIZChkLGQIZCxkMGQIZDBkNGQIZDRkOGQIZDhkPGQIZDxkQGQIZEBkRGQIZERkSGQIZEhkTGQIZExkUGQIZFBkVGQIZFRkWGQIZFhkXGQIZFxkYGQIZGBkZGQIZGRkaGQIZGhkbGQIZGxkcGQIZHBkdGQIZHRkeGQIZHhkfGQIZHxkgGQIZIBkhGQIZIRkiGQIZIhkjGQIZIxkkGQIZJBklGQIZJRkmGQIZJhknGQIZJxkoGQIZKBkAGQIZKRkqGSsZLBkpGSsZLRksGSsZLhktGSsZLxkuGSsZMBkvGSsZMRkwGSsZMhkxGSsZMxkyGSsZNBkzGSsZNRk0GSsZNhk1GSsZNxk2GSsZOBk3GSsZORk4GSsZOhk5GSsZOxk6GSsZPBk7GSsZPRk8GSsZPhk9GSsZPxk+GSsZQBk/GSsZQRlAGSsZQhlBGSsZQxlCGSsZRBlDGSsZRRlEGSsZRhlFGSsZRxlGGSsZSBlHGSsZSRlIGSsZShlJGSsZSxlKGSsZTBlLGSsZTRlMGSsZThlNGSsZTxlOGSsZUBlPGSsZURlQGSsZKhlRGSsZUhlTGVQZUxlVGVQZVBlVGVYZVRlXGVYZVhlXGVgZVxlZGVgZWBlZGVoZWRlbGVoZWhlbGVwZWxldGVwZXBldGV4ZXRlfGV4ZXhlfGWAZXxlhGWAZUxliGVUZYhljGVUZVRljGVcZYxlkGVcZVxlkGVkZZBllGVkZWRllGVsZZRlmGVsZWxlmGV0ZZhlnGV0ZXRlnGV8ZZxloGV8ZXxloGWEZaBlpGWEZYhlqGWMZahlrGWMZYxlrGWQZaxlsGWQZZBlsGWUZbBltGWUZZRltGWYZbRluGWYZZhluGWcZbhlvGWcZZxlvGWgZbxlwGWgZaBlwGWkZcBlxGWkZahlyGWsZchlzGWsZaxlzGWwZcxl0GWwZbBl0GW0ZdBl1GW0ZbRl1GW4ZdRl2GW4Zbhl2GW8Zdhl3GW8Zbxl3GXAZdxl4GXAZcBl4GXEZeBl5GXEZchl6GXMZehl7GXMZcxl7GXQZexl8GXQZdBl8GXUZfBl9GXUZdRl9GXYZfRl+GXYZdhl+GXcZfhl/GXcZdxl/GXgZfxmAGXgZeBmAGXkZgBmBGXkZehmCGXsZghmDGXsZexmDGXwZgxmEGXwZfBmEGX0ZhBmFGX0ZfRmFGX4ZhRmGGX4ZfhmGGX8ZhhmHGX8ZfxmHGYAZhxmIGYAZgBmIGYEZiBmJGYEZghmKGYMZihmLGYMZgxmLGYQZixmMGYQZhBmMGYUZjBmNGYUZhRmNGYYZjRmOGYYZhhmOGYcZjhmPGYcZhxmPGYgZjxmQGYgZiBmQGYkZkBmRGYkZkhmTGZQZkxmVGZQZlBmVGZYZlRmXGZYZlhmXGZgZlxmZGZgZmBmZGZoZmRmbGZoZmhmbGZwZmxmdGZwZnBmdGZ4ZnRmfGZ4ZnhmfGaAZnxmhGaAZkxmiGZUZohmjGZUZlRmjGZcZoxmkGZcZlxmkGZkZpBmlGZkZmRmlGZsZpRmmGZsZmxmmGZ0ZphmnGZ0ZnRmnGZ8ZpxmoGZ8ZnxmoGaEZqBmpGaEZohmqGaMZqhmrGaMZoxmrGaQZqxmsGaQZpBmsGaUZrBmtGaUZpRmtGaYZrRmuGaYZphmuGacZrhmvGacZpxmvGagZrxmwGagZqBmwGakZsBmxGakZqhmyGasZshmzGasZqxmzGawZsxm0GawZrBm0Ga0ZtBm1Ga0ZrRm1Ga4ZtRm2Ga4Zrhm2Ga8Zthm3Ga8Zrxm3GbAZtxm4GbAZsBm4GbEZuBm5GbEZshm6GbMZuhm7GbMZsxm7GbQZuxm8GbQZtBm8GbUZvBm9GbUZtRm9GbYZvRm+GbYZthm+GbcZvhm/GbcZtxm/GbgZvxnAGbgZuBnAGbkZwBnBGbkZuhnCGbsZwhnDGbsZuxnDGbwZwxnEGbwZvBnEGb0ZxBnFGb0ZvRnFGb4ZxRnGGb4ZvhnGGb8ZxhnHGb8ZvxnHGcAZxxnIGcAZwBnIGcEZyBnJGcEZwhnKGcMZyhnLGcMZwxnLGcQZyxnMGcQZxBnMGcUZzBnNGcUZxRnNGcYZzRnOGcYZxhnOGccZzhnPGccZxxnPGcgZzxnQGcgZyBnQGckZ0BnRGckZkhmUGdIZlBnTGdIZ0hnTGdQZ0xnVGdQZ1BnVGdYZ1RnXGdYZ1hnXGdgZ1xnZGdgZ2BnZGdoZ2RnbGdoZ2hnbGdwZ2xndGdwZ3BndGWAZ3RleGWAZlBmWGdMZlhneGdMZ0xneGdUZ3hnfGdUZ1RnfGdcZ3xngGdcZ1xngGdkZ4BnhGdkZ2RnhGdsZ4RniGdsZ2xniGd0Z4hnjGd0Z3RnjGV4Z4xlcGV4ZlhmYGd4ZmBnkGd4Z3hnkGd8Z5BnlGd8Z3xnlGeAZ5RnmGeAZ4BnmGeEZ5hnnGeEZ4RnnGeIZ5xnoGeIZ4hnoGeMZ6BnpGeMZ4xnpGVwZ6RlaGVwZmBmaGeQZmhnqGeQZ5BnqGeUZ6hnrGeUZ5RnrGeYZ6xnsGeYZ5hnsGecZ7BntGecZ5xntGegZ7RnuGegZ6BnuGekZ7hnvGekZ6RnvGVoZ7xlYGVoZmhmcGeoZnBnwGeoZ6hnwGesZ8BnxGesZ6xnxGewZ8RnyGewZ7BnyGe0Z8hnzGe0Z7RnzGe4Z8xn0Ge4Z7hn0Ge8Z9Bn1Ge8Z7xn1GVgZ9RlWGVgZnBmeGfAZnhn2GfAZ8Bn2GfEZ9hn3GfEZ8Rn3GfIZ9xn4GfIZ8hn4GfMZ+Bn5GfMZ8xn5GfQZ+Rn6GfQZ9Bn6GfUZ+hn7GfUZ9Rn7GVYZ+xlUGVYZnhmgGfYZoBn8GfYZ9hn8GfcZ/Bn9GfcZ9xn9GfgZ/Rn+GfgZ+Bn+GfkZ/hn/GfkZ+Rn/GfoZ/xkAGvoZ+hkAGvsZABoBGvsZ+xkBGlQZARpSGVQZ0RnQGQIa0BkDGgIaAhoDGgQaAxoFGgQaBBoFGgYaBRoHGgYaBhoHGggaBxoJGggaCBoJGgoaCRoLGgoaChoLGgwaCxoNGgwaDBoNGooZDRqLGYoZ0BnPGQMazxkOGgMaAxoOGgUaDhoPGgUaBRoPGgcaDxoQGgcaBxoQGgkaEBoRGgkaCRoRGgsaERoSGgsaCxoSGg0aEhoTGg0aDRoTGosZExqMGYsZzxnOGQ4azhkUGg4aDhoUGg8aFBoVGg8aDxoVGhAaFRoWGhAaEBoWGhEaFhoXGhEaERoXGhIaFxoYGhIaEhoYGhMaGBoZGhMaExoZGowZGRqNGYwZzhnNGRQazRkaGhQaFBoaGhUaGhobGhUaFRobGhYaGxocGhYaFhocGhcaHBodGhcaFxodGhgaHRoeGhgaGBoeGhkaHhofGhkaGRofGo0ZHxqOGY0ZzRnMGRoazBkgGhoaGhogGhsaIBohGhsaGxohGhwaIRoiGhwaHBoiGh0aIhojGh0aHRojGh4aIxokGh4aHhokGh8aJBolGh8aHxolGo4ZJRqPGY4ZzBnLGSAayxkmGiAaIBomGiEaJhonGiEaIRonGiIaJxooGiIaIhooGiMaKBopGiMaIxopGiQaKRoqGiQaJBoqGiUaKhorGiUaJRorGo8ZKxqQGY8ZyxnKGSYayhksGiYaJhosGicaLBotGicaJxotGigaLRouGigaKBouGikaLhovGikaKRovGioaLxowGioaKhowGisaMBoxGisaKxoxGpAZMRqRGZAZoBmhGfwZoRkyGvwZ/BkyGv0ZMhozGv0Z/RkzGv4ZMxo0Gv4Z/hk0Gv8ZNBo1Gv8Z/xk1GgAaNRo2GgAaABo2GgEaNho3GgEaARo3GlIZNxpTGVIZoRmpGTIaqRk4GjIaMho4GjMaOBo5GjMaMxo5GjQaORo6GjQaNBo6GjUaOho7GjUaNRo7GjYaOxo8GjYaNho8GjcaPBo9GjcaNxo9GlMZPRpiGVMZqRmxGTgasRk+GjgaOBo+GjkaPho/GjkaORo/GjoaPxpAGjoaOhpAGjsaQBpBGjsaOxpBGjwaQRpCGjwaPBpCGj0aQhpDGj0aPRpDGmIZQxpqGWIZsRm5GT4auRlEGj4aPhpEGj8aRBpFGj8aPxpFGkAaRRpGGkAaQBpGGkEaRhpHGkEaQRpHGkIaRxpIGkIaQhpIGkMaSBpJGkMaQxpJGmoZSRpyGWoZuRnBGUQawRlKGkQaRBpKGkUaShpLGkUaRRpLGkYaSxpMGkYaRhpMGkcaTBpNGkcaRxpNGkgaTRpOGkgaSBpOGkkaThpPGkkaSRpPGnIZTxp6GXIZwRnJGUoayRlQGkoaShpQGksaUBpRGksaSxpRGkwaURpSGkwaTBpSGk0aUhpTGk0aTRpTGk4aUxpUGk4aThpUGk8aVBpVGk8aTxpVGnoZVRqCGXoZyRnRGVAa0RkCGlAaUBoCGlEaAhoEGlEaURoEGlIaBBoGGlIaUhoGGlMaBhoIGlMaUxoIGlQaCBoKGlQaVBoKGlUaChoMGlUaVRoMGoIZDBqKGYIZYBlhGdwZYRlWGtwZ3BlWGtoZVhpXGtoZ2hlXGtgZVxpYGtgZ2BlYGtYZWBpZGtYZ1hlZGtQZWRpaGtQZ1BlaGtIZWhpbGtIZ0hlbGpIZWxqTGZIZYRlpGVYaaRlcGlYaVhpcGlcaXBpdGlcaVxpdGlgaXRpeGlgaWBpeGlkaXhpfGlkaWRpfGloaXxpgGloaWhpgGlsaYBphGlsaWxphGpMZYRqiGZMZaRlxGVwacRliGlwaXBpiGl0aYhpjGl0aXRpjGl4aYxpkGl4aXhpkGl8aZBplGl8aXxplGmAaZRpmGmAaYBpmGmEaZhpnGmEaYRpnGqIZZxqqGaIZcRl5GWIaeRloGmIaYhpoGmMaaBppGmMaYxppGmQaaRpqGmQaZBpqGmUaahprGmUaZRprGmYaaxpsGmYaZhpsGmcabBptGmcaZxptGqoZbRqyGaoZeRmBGWgagRluGmgaaBpuGmkabhpvGmkaaRpvGmoabxpwGmoaahpwGmsacBpxGmsaaxpxGmwacRpyGmwabBpyGm0achpzGm0abRpzGrIZcxq6GbIZgRmJGW4aiRl0Gm4abhp0Gm8adBp1Gm8abxp1GnAadRp2GnAacBp2GnEadhp3GnEacRp3GnIadxp4GnIachp4GnMaeBp5GnMacxp5GroZeRrCGboZiRmRGXQakRkxGnQadBoxGnUaMRowGnUadRowGnYaMBovGnYadhovGncaLxouGncadxouGngaLhotGngaeBotGnkaLRosGnkaeRosGsIZLBrKGcIZehp7Gnwaexp9GnwafBp9Gn4afRp/Gn4afhp/GoAafxqBGoAagBqBGoIagRqDGoIaghqDGoQagxqFGoQahBqFGoYahRqHGoYahhqHGogahxqJGogaexqKGn0aihqLGn0afRqLGn8aixqMGn8afxqMGoEajBqNGoEagRqNGoMajRqOGoMagxqOGoUajhqPGoUahRqPGocajxqQGocahxqQGokakBqRGokaihqSGosakhqTGosaixqTGowakxqUGowajBqUGo0alBqVGo0ajRqVGo4alRqWGo4ajhqWGo8alhqXGo8ajxqXGpAalxqYGpAakBqYGpEamBqZGpEakhqaGpMamhqbGpMakxqbGpQamxqcGpQalBqcGpUanBqdGpUalRqdGpYanRqeGpYalhqeGpcanhqfGpcalxqfGpganxqgGpgamBqgGpkaoBqhGpkamhqiGpsaohqjGpsamxqjGpwaoxqkGpwanBqkGp0apBqlGp0anRqlGp4apRqmGp4anhqmGp8aphqnGp8anxqnGqAapxqoGqAaoBqoGqEaqBqpGqEaohqqGqMaqhqrGqMaoxqrGqQaqxqsGqQapBqsGqUarBqtGqUapRqtGqYarRquGqYaphquGqcarhqvGqcapxqvGqgarxqwGqgaqBqwGqkasBqxGqkaqhqyGqsashqzGqsaqxqzGqwasxq0GqwarBq0Gq0atBq1Gq0arRq1Gq4atRq2Gq4arhq2Gq8athq3Gq8arxq3GrAatxq4GrAasBq4GrEauBq5GrEauhq7Grwauxq9GrwavBq9Gr4avRq/Gr4avhq/GsAavxrBGsAawBrBGsIawRrDGsIawhrDGsQawxrFGsQaxBrFGsYaxRrHGsYaxhrHGsgaxxrJGsgauxrKGr0ayhrLGr0avRrLGr8ayxrMGr8avxrMGsEazBrNGsEawRrNGsMazRrOGsMawxrOGsUazhrPGsUaxRrPGscazxrQGscaxxrQGska0BrRGskayhrSGssa0hrTGssayxrTGswa0xrUGswazBrUGs0a1BrVGs0azRrVGs4a1RrWGs4azhrWGs8a1hrXGs8azxrXGtAa1xrYGtAa0BrYGtEa2BrZGtEa0hraGtMa2hrbGtMa0xrbGtQa2xrcGtQa1BrcGtUa3BrdGtUa1RrdGtYa3RreGtYa1hreGtca3hrfGtca1xrfGtga3xrgGtga2BrgGtka4BrhGtka2hriGtsa4hrjGtsa2xrjGtwa4xrkGtwa3BrkGt0a5BrlGt0a3RrlGt4a5RrmGt4a3hrmGt8a5hrnGt8a3xrnGuAa5xroGuAa4BroGuEa6BrpGuEa4hrqGuMa6hrrGuMa4xrrGuQa6xrsGuQa5BrsGuUa7BrtGuUa5RrtGuYa7RruGuYa5hruGuca7hrvGuca5xrvGuga7xrwGuga6BrwGuka8BrxGuka6hryGusa8hrzGusa6xrzGuwa8xr0Guwa7Br0Gu0a9Br1Gu0a7Rr1Gu4a9Rr2Gu4a7hr2Gu8a9hr3Gu8a7xr3GvAa9xr4GvAa8Br4GvEa+Br5GvEauhq8GvoavBr7Gvoa+hr7Gvwa+xr9Gvwa/Br9Gv4a/Rr/Gv4a/hr/GgAb/xoBGwAbABsBGwIbARsDGwIbAhsDGwQbAxsFGwQbBBsFG4gaBRuGGogavBq+GvsavhoGG/sa+xoGG/0aBhsHG/0a/RoHG/8aBxsIG/8a/xoIGwEbCBsJGwEbARsJGwMbCRsKGwMbAxsKGwUbChsLGwUbBRsLG4YaCxuEGoYavhrAGgYbwBoMGwYbBhsMGwcbDBsNGwcbBxsNGwgbDRsOGwgbCBsOGwkbDhsPGwkbCRsPGwobDxsQGwobChsQGwsbEBsRGwsbCxsRG4QaERuCGoQawBrCGgwbwhoSGwwbDBsSGw0bEhsTGw0bDRsTGw4bExsUGw4bDhsUGw8bFBsVGw8bDxsVGxAbFRsWGxAbEBsWGxEbFhsXGxEbERsXG4IaFxuAGoIawhrEGhIbxBoYGxIbEhsYGxMbGBsZGxMbExsZGxQbGRsaGxQbFBsaGxUbGhsbGxUbFRsbGxYbGxscGxYbFhscGxcbHBsdGxcbFxsdG4AaHRt+GoAaxBrGGhgbxhoeGxgbGBseGxkbHhsfGxkbGRsfGxobHxsgGxobGhsgGxsbIBshGxsbGxshGxwbIRsiGxwbHBsiGx0bIhsjGx0bHRsjG34aIxt8Gn4axhrIGh4byBokGx4bHhskGx8bJBslGx8bHxslGyAbJRsmGyAbIBsmGyEbJhsnGyEbIRsnGyIbJxsoGyIbIhsoGyMbKBspGyMbIxspG3waKRt6Gnwa+Rr4Giob+BorGyobKhsrGywbKxstGywbLBstGy4bLRsvGy4bLhsvGzAbLxsxGzAbMBsxGzIbMRszGzIbMhszGzQbMxs1GzQbNBs1G7IaNRuzGrIa+Br3Gisb9xo2GysbKxs2Gy0bNhs3Gy0bLRs3Gy8bNxs4Gy8bLxs4GzEbOBs5GzEbMRs5GzMbORs6GzMbMxs6GzUbOhs7GzUbNRs7G7MaOxu0GrMa9xr2GjYb9ho8GzYbNhs8GzcbPBs9GzcbNxs9GzgbPRs+GzgbOBs+GzkbPhs/GzkbORs/GzobPxtAGzobOhtAGzsbQBtBGzsbOxtBG7QaQRu1GrQa9hr1Gjwb9RpCGzwbPBtCGz0bQhtDGz0bPRtDGz4bQxtEGz4bPhtEGz8bRBtFGz8bPxtFG0AbRRtGG0AbQBtGG0EbRhtHG0EbQRtHG7UaRxu2GrUa9Rr0GkIb9BpIG0IbQhtIG0MbSBtJG0MbQxtJG0QbSRtKG0QbRBtKG0UbShtLG0UbRRtLG0YbSxtMG0YbRhtMG0cbTBtNG0cbRxtNG7YaTRu3GrYa9BrzGkgb8xpOG0gbSBtOG0kbThtPG0kbSRtPG0obTxtQG0obShtQG0sbUBtRG0sbSxtRG0wbURtSG0wbTBtSG00bUhtTG00bTRtTG7caUxu4Grca8xryGk4b8hpUG04bThtUG08bVBtVG08bTxtVG1AbVRtWG1AbUBtWG1EbVhtXG1EbURtXG1IbVxtYG1IbUhtYG1MbWBtZG1MbUxtZG7gaWRu5GrgayBrJGiQbyRpaGyQbJBtaGyUbWhtbGyUbJRtbGyYbWxtcGyYbJhtcGycbXBtdGycbJxtdGygbXRteGygbKBteGykbXhtfGykbKRtfG3oaXxt7GnoayRrRGlob0RpgG1obWhtgG1sbYBthG1sbWxthG1wbYRtiG1wbXBtiG10bYhtjG10bXRtjG14bYxtkG14bXhtkG18bZBtlG18bXxtlG3saZRuKGnsa0RrZGmAb2RpmG2AbYBtmG2EbZhtnG2EbYRtnG2IbZxtoG2IbYhtoG2MbaBtpG2MbYxtpG2QbaRtqG2QbZBtqG2UbahtrG2UbZRtrG4oaaxuSGooa2RrhGmYb4RpsG2YbZhtsG2cbbBttG2cbZxttG2gbbRtuG2gbaBtuG2kbbhtvG2kbaRtvG2obbxtwG2obahtwG2sbcBtxG2sbaxtxG5IacRuaGpIa4RrpGmwb6RpyG2wbbBtyG20bchtzG20bbRtzG24bcxt0G24bbht0G28bdBt1G28bbxt1G3AbdRt2G3AbcBt2G3Ebdht3G3EbcRt3G5oadxuiGpoa6RrxGnIb8Rp4G3Ibcht4G3MbeBt5G3Mbcxt5G3QbeRt6G3QbdBt6G3Ubeht7G3UbdRt7G3Ybext8G3Ybdht8G3cbfBt9G3cbdxt9G6IafRuqGqIa8Rr5Gngb+RoqG3gbeBsqG3kbKhssG3kbeRssG3obLBsuG3obehsuG3sbLhswG3sbexswG3wbMBsyG3wbfBsyG30bMhs0G30bfRs0G6oaNBuyGqoaiBqJGgQbiRp+GwQbBBt+GwIbfht/GwIbAht/GwAbfxuAGwAbABuAG/4agBuBG/4a/hqBG/wagRuCG/wa/BqCG/oaghuDG/oa+hqDG7oagxu7GroaiRqRGn4bkRqEG34bfhuEG38bhBuFG38bfxuFG4AbhRuGG4AbgBuGG4EbhhuHG4EbgRuHG4IbhxuIG4IbghuIG4MbiBuJG4MbgxuJG7saiRvKGrsakRqZGoQbmRqKG4QbhBuKG4UbihuLG4UbhRuLG4YbixuMG4YbhhuMG4cbjBuNG4cbhxuNG4gbjRuOG4gbiBuOG4kbjhuPG4kbiRuPG8oajxvSGsoamRqhGooboRqQG4obihuQG4sbkBuRG4sbixuRG4wbkRuSG4wbjBuSG40bkhuTG40bjRuTG44bkxuUG44bjhuUG48blBuVG48bjxuVG9IalRvaGtIaoRqpGpAbqRqWG5AbkBuWG5EblhuXG5EbkRuXG5IblxuYG5IbkhuYG5MbmBuZG5MbkxuZG5QbmRuaG5QblBuaG5UbmhubG5UblRubG9oamxviGtoaqRqxGpYbsRqcG5YblhucG5cbnBudG5cblxudG5gbnRueG5gbmBueG5kbnhufG5kbmRufG5obnxugG5obmhugG5sboBuhG5sbmxuhG+IaoRvqGuIasRq5GpwbuRpZG5wbnBtZG50bWRtYG50bnRtYG54bWBtXG54bnhtXG58bVxtWG58bnxtWG6AbVhtVG6AboBtVG6EbVRtUG6EboRtUG+oaVBvyGuoaohujG6QboxulG6QbpBulG6YbpRunG6YbphunG6gbpxupG6gbqBupG6obqRurG6obqhurG6wbqxutG6wbrButG64brRuvG64brhuvG7AbrxuxG7AboxuyG6UbshuzG6UbpRuzG6cbsxu0G6cbpxu0G6kbtBu1G6kbqRu1G6sbtRu2G6sbqxu2G60bthu3G60brRu3G68btxu4G68brxu4G7EbuBu5G7Ebshu6G7Mbuhu7G7Mbsxu7G7Qbuxu8G7QbtBu8G7UbvBu9G7UbtRu9G7YbvRu+G7Ybthu+G7cbvhu/G7cbtxu/G7gbvxvAG7gbuBvAG7kbwBvBG7kbuhvCG7sbwhvDG7sbuxvDG7wbwxvEG7wbvBvEG70bxBvFG70bvRvFG74bxRvGG74bvhvGG78bxhvHG78bvxvHG8AbxxvIG8AbwBvIG8EbyBvJG8EbwhvKG8MbyhvLG8MbwxvLG8QbyxvMG8QbxBvMG8UbzBvNG8UbxRvNG8YbzRvOG8YbxhvOG8cbzhvPG8cbxxvPG8gbzxvQG8gbyBvQG8kb0BvRG8kbyhvSG8sb0hvTG8sbyxvTG8wb0xvUG8wbzBvUG80b1BvVG80bzRvVG84b1RvWG84bzhvWG88b1hvXG88bzxvXG9Ab1xvYG9Ab0BvYG9Eb2BvZG9Eb0hvaG9Mb2hvbG9Mb0xvbG9Qb2xvcG9Qb1BvcG9Ub3BvdG9Ub1RvdG9Yb3RveG9Yb1hveG9cb3hvfG9cb1xvfG9gb3xvgG9gb2BvgG9kb4BvhG9kb4hvjG+Qb4xvlG+Qb5BvlG+Yb5RvnG+Yb5hvnG+gb5xvpG+gb6BvpG+ob6RvrG+ob6hvrG+wb6xvtG+wb7BvtG+4b7RvvG+4b7hvvG/Ab7xvxG/Ab4xvyG+Ub8hvzG+Ub5RvzG+cb8xv0G+cb5xv0G+kb9Bv1G+kb6Rv1G+sb9Rv2G+sb6xv2G+0b9hv3G+0b7Rv3G+8b9xv4G+8b7xv4G/Eb+Bv5G/Eb8hv6G/Mb+hv7G/Mb8xv7G/Qb+xv8G/Qb9Bv8G/Ub/Bv9G/Ub9Rv9G/Yb/Rv+G/Yb9hv+G/cb/hv/G/cb9xv/G/gb/xsAHPgb+BsAHPkbABwBHPkb+hsCHPsbAhwDHPsb+xsDHPwbAxwEHPwb/BsEHP0bBBwFHP0b/RsFHP4bBRwGHP4b/hsGHP8bBhwHHP8b/xsHHAAcBxwIHAAcABwIHAEcCBwJHAEcAhwKHAMcChwLHAMcAxwLHAQcCxwMHAQcBBwMHAUcDBwNHAUcBRwNHAYcDRwOHAYcBhwOHAccDhwPHAccBxwPHAgcDxwQHAgcCBwQHAkcEBwRHAkcChwSHAscEhwTHAscCxwTHAwcExwUHAwcDBwUHA0cFBwVHA0cDRwVHA4cFRwWHA4cDhwWHA8cFhwXHA8cDxwXHBAcFxwYHBAcEBwYHBEcGBwZHBEcEhwaHBMcGhwbHBMcExwbHBQcGxwcHBQcFBwcHBUcHBwdHBUcFRwdHBYcHRweHBYcFhweHBccHhwfHBccFxwfHBgcHxwgHBgcGBwgHBkcIBwhHBkc4hvkGyIc5BsjHCIcIhwjHCQcIxwlHCQcJBwlHCYcJRwnHCYcJhwnHCgcJxwpHCgcKBwpHCocKRwrHCocKhwrHCwcKxwtHCwcLBwtHLAbLRyuG7Ab5BvmGyMc5hsuHCMcIxwuHCUcLhwvHCUcJRwvHCccLxwwHCccJxwwHCkcMBwxHCkcKRwxHCscMRwyHCscKxwyHC0cMhwzHC0cLRwzHK4bMxysG64b5hvoGy4c6Bs0HC4cLhw0HC8cNBw1HC8cLxw1HDAcNRw2HDAcMBw2HDEcNhw3HDEcMRw3HDIcNxw4HDIcMhw4HDMcOBw5HDMcMxw5HKwbORyqG6wb6BvqGzQc6hs6HDQcNBw6HDUcOhw7HDUcNRw7HDYcOxw8HDYcNhw8HDccPBw9HDccNxw9HDgcPRw+HDgcOBw+HDkcPhw/HDkcORw/HKobPxyoG6ob6hvsGzoc7BtAHDocOhxAHDscQBxBHDscOxxBHDwcQRxCHDwcPBxCHD0cQhxDHD0cPRxDHD4cQxxEHD4cPhxEHD8cRBxFHD8cPxxFHKgbRRymG6gb7BvuG0Ac7htGHEAcQBxGHEEcRhxHHEEcQRxHHEIcRxxIHEIcQhxIHEMcSBxJHEMcQxxJHEQcSRxKHEQcRBxKHEUcShxLHEUcRRxLHKYbSxykG6Yb7hvwG0Yc8BtMHEYcRhxMHEccTBxNHEccRxxNHEgcTRxOHEgcSBxOHEkcThxPHEkcSRxPHEocTxxQHEocShxQHEscUBxRHEscSxxRHKQbURyiG6QbIRwgHFIcIBxTHFIcUhxTHFQcUxxVHFQcVBxVHFYcVRxXHFYcVhxXHFgcVxxZHFgcWBxZHFocWRxbHFocWhxbHFwcWxxdHFwcXBxdHNobXRzbG9obIBwfHFMcHxxeHFMcUxxeHFUcXhxfHFUcVRxfHFccXxxgHFccVxxgHFkcYBxhHFkcWRxhHFscYRxiHFscWxxiHF0cYhxjHF0cXRxjHNsbYxzcG9sbHxweHF4cHhxkHF4cXhxkHF8cZBxlHF8cXxxlHGAcZRxmHGAcYBxmHGEcZhxnHGEcYRxnHGIcZxxoHGIcYhxoHGMcaBxpHGMcYxxpHNwbaRzdG9wbHhwdHGQcHRxqHGQcZBxqHGUcahxrHGUcZRxrHGYcaxxsHGYcZhxsHGccbBxtHGccZxxtHGgcbRxuHGgcaBxuHGkcbhxvHGkcaRxvHN0bbxzeG90bHRwcHGocHBxwHGocahxwHGsccBxxHGscaxxxHGwccRxyHGwcbBxyHG0cchxzHG0cbRxzHG4ccxx0HG4cbhx0HG8cdBx1HG8cbxx1HN4bdRzfG94bHBwbHHAcGxx2HHAccBx2HHEcdhx3HHEccRx3HHIcdxx4HHIcchx4HHMceBx5HHMccxx5HHQceRx6HHQcdBx6HHUcehx7HHUcdRx7HN8bexzgG98bGxwaHHYcGhx8HHYcdhx8HHccfBx9HHccdxx9HHgcfRx+HHgceBx+HHkcfhx/HHkceRx/HHocfxyAHHocehyAHHscgByBHHscexyBHOAbgRzhG+Ab8BvxG0wc8RuCHEwcTByCHE0cghyDHE0cTRyDHE4cgxyEHE4cThyEHE8chByFHE8cTxyFHFAchRyGHFAcUByGHFEchhyHHFEcURyHHKIbhxyjG6Ib8Rv5G4Ic+RuIHIIcghyIHIMciByJHIMcgxyJHIQciRyKHIQchByKHIUcihyLHIUchRyLHIYcixyMHIYchhyMHIccjByNHIcchxyNHKMbjRyyG6Mb+RsBHIgcARyOHIgciByOHIkcjhyPHIkciRyPHIocjxyQHIocihyQHIsckByRHIscixyRHIwckRySHIwcjBySHI0ckhyTHI0cjRyTHLIbkxy6G7IbARwJHI4cCRyUHI4cjhyUHI8clByVHI8cjxyVHJAclRyWHJAckByWHJEclhyXHJEckRyXHJIclxyYHJIckhyYHJMcmByZHJMckxyZHLobmRzCG7obCRwRHJQcERyaHJQclByaHJUcmhybHJUclRybHJYcmxycHJYclhycHJccnBydHJcclxydHJgcnRyeHJgcmByeHJkcnhyfHJkcmRyfHMIbnxzKG8IbERwZHJocGRygHJocmhygHJscoByhHJscmxyhHJwcoRyiHJwcnByiHJ0cohyjHJ0cnRyjHJ4coxykHJ4cnhykHJ8cpBylHJ8cnxylHMobpRzSG8obGRwhHKAcIRxSHKAcoBxSHKEcUhxUHKEcoRxUHKIcVBxWHKIcohxWHKMcVhxYHKMcoxxYHKQcWBxaHKQcpBxaHKUcWhxcHKUcpRxcHNIbXBzaG9IbsBuxGywcsRumHCwcLBymHCocphynHCocKhynHCgcpxyoHCgcKByoHCYcqBypHCYcJhypHCQcqRyqHCQcJByqHCIcqhyrHCIcIhyrHOIbqxzjG+IbsRu5G6YcuRusHKYcphysHKccrBytHKccpxytHKgcrRyuHKgcqByuHKkcrhyvHKkcqRyvHKocrxywHKocqhywHKscsByxHKscqxyxHOMbsRzyG+MbuRvBG6wcwRuyHKwcrByyHK0cshyzHK0crRyzHK4csxy0HK4crhy0HK8ctBy1HK8crxy1HLActRy2HLAcsBy2HLEcthy3HLEcsRy3HPIbtxz6G/IbwRvJG7IcyRu4HLIcshy4HLMcuBy5HLMcsxy5HLQcuRy6HLQctBy6HLUcuhy7HLUctRy7HLYcuxy8HLYcthy8HLccvBy9HLcctxy9HPobvRwCHPobyRvRG7gc0Ru+HLgcuBy+HLkcvhy/HLkcuRy/HLocvxzAHLocuhzAHLscwBzBHLscuxzBHLwcwRzCHLwcvBzCHL0cwhzDHL0cvRzDHAIcwxwKHAIc0RvZG74c2RvEHL4cvhzEHL8cxBzFHL8cvxzFHMAcxRzGHMAcwBzGHMEcxhzHHMEcwRzHHMIcxxzIHMIcwhzIHMMcyBzJHMMcwxzJHAocyRwSHAoc2RvhG8Qc4RuBHMQcxByBHMUcgRyAHMUcxRyAHMYcgBx/HMYcxhx/HMccfxx+HMccxxx+HMgcfhx9HMgcyBx9HMkcfRx8HMkcyRx8HBIcfBwaHBIcyhzLHMwcyxzNHMwczBzNHM4czRzPHM4czhzPHNAczxzRHNAc0BzRHNIc0RzTHNIc0hzTHNQc0xzVHNQc1BzVHNYc1RzXHNYc1hzXHNgc1xzZHNgcyxzaHM0c2hzbHM0czRzbHM8c2xzcHM8czxzcHNEc3BzdHNEc0RzdHNMc3RzeHNMc0xzeHNUc3hzfHNUc1RzfHNcc3xzgHNcc1xzgHNkc4BzhHNkc2hziHNsc4hzjHNsc2xzjHNwc4xzkHNwc3BzkHN0c5BzlHN0c3RzlHN4c5RzmHN4c3hzmHN8c5hznHN8c3xznHOAc5xzoHOAc4BzoHOEc6BzpHOEc4hzqHOMc6hzrHOMc4xzrHOQc6xzsHOQc5BzsHOUc7BztHOUc5RztHOYc7RzuHOYc5hzuHOcc7hzvHOcc5xzvHOgc7xzwHOgc6BzwHOkc8BzxHOkc6hzyHOsc8hzzHOsc6xzzHOwc8xz0HOwc7Bz0HO0c9Bz1HO0c7Rz1HO4c9Rz2HO4c7hz2HO8c9hz3HO8c7xz3HPAc9xz4HPAc8Bz4HPEc+Bz5HPEc8hz6HPMc+hz7HPMc8xz7HPQc+xz8HPQc9Bz8HPUc/Bz9HPUc9Rz9HPYc/Rz+HPYc9hz+HPcc/hz/HPcc9xz/HPgc/xwAHfgc+BwAHfkcAB0BHfkc+hwCHfscAh0DHfsc+xwDHfwcAx0EHfwc/BwEHf0cBB0FHf0c/RwFHf4cBR0GHf4c/hwGHf8cBh0HHf8c/xwHHQAdBx0IHQAdAB0IHQEdCB0JHQEdCh0LHQwdCx0NHQwdDB0NHQ4dDR0PHQ4dDh0PHRAdDx0RHRAdEB0RHRIdER0THRIdEh0THRQdEx0VHRQdFB0VHRYdFR0XHRYdFh0XHRgdFx0ZHRgdCx0aHQ0dGh0bHQ0dDR0bHQ8dGx0cHQ8dDx0cHREdHB0dHREdER0dHRMdHR0eHRMdEx0eHRUdHh0fHRUdFR0fHRcdHx0gHRcdFx0gHRkdIB0hHRkdGh0iHRsdIh0jHRsdGx0jHRwdIx0kHRwdHB0kHR0dJB0lHR0dHR0lHR4dJR0mHR4dHh0mHR8dJh0nHR8dHx0nHSAdJx0oHSAdIB0oHSEdKB0pHSEdIh0qHSMdKh0rHSMdIx0rHSQdKx0sHSQdJB0sHSUdLB0tHSUdJR0tHSYdLR0uHSYdJh0uHScdLh0vHScdJx0vHSgdLx0wHSgdKB0wHSkdMB0xHSkdKh0yHSsdMh0zHSsdKx0zHSwdMx00HSwdLB00HS0dNB01HS0dLR01HS4dNR02HS4dLh02HS8dNh03HS8dLx03HTAdNx04HTAdMB04HTEdOB05HTEdMh06HTMdOh07HTMdMx07HTQdOx08HTQdNB08HTUdPB09HTUdNR09HTYdPR0+HTYdNh0+HTcdPh0/HTcdNx0/HTgdPx1AHTgdOB1AHTkdQB1BHTkdOh1CHTsdQh1DHTsdOx1DHTwdQx1EHTwdPB1EHT0dRB1FHT0dPR1FHT4dRR1GHT4dPh1GHT8dRh1HHT8dPx1HHUAdRx1IHUAdQB1IHUEdSB1JHUEdCh0MHUodDB1LHUodSh1LHUwdSx1NHUwdTB1NHU4dTR1PHU4dTh1PHVAdTx1RHVAdUB1RHVIdUR1THVIdUh1THVQdUx1VHVQdVB1VHdgcVR3WHNgcDB0OHUsdDh1WHUsdSx1WHU0dVh1XHU0dTR1XHU8dVx1YHU8dTx1YHVEdWB1ZHVEdUR1ZHVMdWR1aHVMdUx1aHVUdWh1bHVUdVR1bHdYcWx3UHNYcDh0QHVYdEB1cHVYdVh1cHVcdXB1dHVcdVx1dHVgdXR1eHVgdWB1eHVkdXh1fHVkdWR1fHVodXx1gHVodWh1gHVsdYB1hHVsdWx1hHdQcYR3SHNQcEB0SHVwdEh1iHVwdXB1iHV0dYh1jHV0dXR1jHV4dYx1kHV4dXh1kHV8dZB1lHV8dXx1lHWAdZR1mHWAdYB1mHWEdZh1nHWEdYR1nHdIcZx3QHNIcEh0UHWIdFB1oHWIdYh1oHWMdaB1pHWMdYx1pHWQdaR1qHWQdZB1qHWUdah1rHWUdZR1rHWYdax1sHWYdZh1sHWcdbB1tHWcdZx1tHdAcbR3OHNAcFB0WHWgdFh1uHWgdaB1uHWkdbh1vHWkdaR1vHWodbx1wHWodah1wHWsdcB1xHWsdax1xHWwdcR1yHWwdbB1yHW0dch1zHW0dbR1zHc4ccx3MHM4cFh0YHW4dGB10HW4dbh10HW8ddB11HW8dbx11HXAddR12HXAdcB12HXEddh13HXEdcR13HXIddx14HXIdch14HXMdeB15HXMdcx15HcwceR3KHMwcSR1IHXodSB17HXodeh17HXwdex19HXwdfB19HX4dfR1/HX4dfh1/HYAdfx2BHYAdgB2BHYIdgR2DHYIdgh2DHYQdgx2FHYQdhB2FHQIdhR0DHQIdSB1HHXsdRx2GHXsdex2GHX0dhh2HHX0dfR2HHX8dhx2IHX8dfx2IHYEdiB2JHYEdgR2JHYMdiR2KHYMdgx2KHYUdih2LHYUdhR2LHQMdix0EHQMdRx1GHYYdRh2MHYYdhh2MHYcdjB2NHYcdhx2NHYgdjR2OHYgdiB2OHYkdjh2PHYkdiR2PHYodjx2QHYodih2QHYsdkB2RHYsdix2RHQQdkR0FHQQdRh1FHYwdRR2SHYwdjB2SHY0dkh2THY0djR2THY4dkx2UHY4djh2UHY8dlB2VHY8djx2VHZAdlR2WHZAdkB2WHZEdlh2XHZEdkR2XHQUdlx0GHQUdRR1EHZIdRB2YHZIdkh2YHZMdmB2ZHZMdkx2ZHZQdmR2aHZQdlB2aHZUdmh2bHZUdlR2bHZYdmx2cHZYdlh2cHZcdnB2dHZcdlx2dHQYdnR0HHQYdRB1DHZgdQx2eHZgdmB2eHZkdnh2fHZkdmR2fHZodnx2gHZodmh2gHZsdoB2hHZsdmx2hHZwdoR2iHZwdnB2iHZ0doh2jHZ0dnR2jHQcdox0IHQcdQx1CHZ4dQh2kHZ4dnh2kHZ8dpB2lHZ8dnx2lHaAdpR2mHaAdoB2mHaEdph2nHaEdoR2nHaIdpx2oHaIdoh2oHaMdqB2pHaMdox2pHQgdqR0JHQgdGB0ZHXQdGR2qHXQddB2qHXUdqh2rHXUddR2rHXYdqx2sHXYddh2sHXcdrB2tHXcddx2tHXgdrR2uHXgdeB2uHXkdrh2vHXkdeR2vHcocrx3LHMocGR0hHaodIR2wHaodqh2wHasdsB2xHasdqx2xHawdsR2yHawdrB2yHa0dsh2zHa0drR2zHa4dsx20Ha4drh20Ha8dtB21Ha8drx21HcsctR3aHMscIR0pHbAdKR22HbAdsB22HbEdth23HbEdsR23HbIdtx24HbIdsh24HbMduB25HbMdsx25HbQduR26HbQdtB26HbUduh27HbUdtR27Hdocux3iHNocKR0xHbYdMR28HbYdth28HbcdvB29Hbcdtx29HbgdvR2+HbgduB2+Hbkdvh2/HbkduR2/Hbodvx3AHboduh3AHbsdwB3BHbsdux3BHeIcwR3qHOIcMR05HbwdOR3CHbwdvB3CHb0dwh3DHb0dvR3DHb4dwx3EHb4dvh3EHb8dxB3FHb8dvx3FHcAdxR3GHcAdwB3GHcEdxh3HHcEdwR3HHeocxx3yHOocOR1BHcIdQR3IHcIdwh3IHcMdyB3JHcMdwx3JHcQdyR3KHcQdxB3KHcUdyh3LHcUdxR3LHcYdyx3MHcYdxh3MHccdzB3NHccdxx3NHfIczR36HPIcQR1JHcgdSR16HcgdyB16Hckdeh18HckdyR18HcodfB1+Hcodyh1+Hcsdfh2AHcsdyx2AHcwdgB2CHcwdzB2CHc0dgh2EHc0dzR2EHfochB0CHfoc2BzZHFQd2RzOHVQdVB3OHVIdzh3PHVIdUh3PHVAdzx3QHVAdUB3QHU4d0B3RHU4dTh3RHUwd0R3SHUwdTB3SHUod0h3THUodSh3THQod0x0LHQod2RzhHM4d4RzUHc4dzh3UHc8d1B3VHc8dzx3VHdAd1R3WHdAd0B3WHdEd1h3XHdEd0R3XHdId1x3YHdId0h3YHdMd2B3ZHdMd0x3ZHQsd2R0aHQsd4RzpHNQd6RzaHdQd1B3aHdUd2h3bHdUd1R3bHdYd2x3cHdYd1h3cHdcd3B3dHdcd1x3dHdgd3R3eHdgd2B3eHdkd3h3fHdkd2R3fHRod3x0iHRod6RzxHNod8RzgHdod2h3gHdsd4B3hHdsd2x3hHdwd4R3iHdwd3B3iHd0d4h3jHd0d3R3jHd4d4x3kHd4d3h3kHd8d5B3lHd8d3x3lHSId5R0qHSId8Rz5HOAd+RzmHeAd4B3mHeEd5h3nHeEd4R3nHeId5x3oHeId4h3oHeMd6B3pHeMd4x3pHeQd6R3qHeQd5B3qHeUd6h3rHeUd5R3rHSod6x0yHSod+RwBHeYdAR3sHeYd5h3sHecd7B3tHecd5x3tHegd7R3uHegd6B3uHekd7h3vHekd6R3vHeod7x3wHeod6h3wHesd8B3xHesd6x3xHTId8R06HTIdAR0JHewdCR2pHewd7B2pHe0dqR2oHe0d7R2oHe4dqB2nHe4d7h2nHe8dpx2mHe8d7x2mHfAdph2lHfAd8B2lHfEdpR2kHfEd8R2kHTodpB1CHTod8h3zHfQd8x31HfQd9B31HfYd9R33HfYd9h33Hfgd9x35Hfgd+B35Hfod+R37Hfod+h37Hfwd+x39Hfwd/B39Hf4d/R3/Hf4d/h3/HQAe/x0BHgAeAB4BHgIeAR4DHgIeAh4DHgQeAx4FHgQeBB4FHgYeBR4HHgYeBh4HHggeBx4JHggeCB4JHgoeCR4LHgoeCh4LHgweCx4NHgweDB4NHg4eDR4PHg4eDh4PHhAeDx4RHhAeEB4RHhIeER4THhIeEh4THhQeEx4VHhQeFB4VHhYeFR4XHhYeFh4XHhgeFx4ZHhgeGB4ZHhoeGR4bHhoeGh4bHhweGx4dHhweHB4dHh4eHR4fHh4eHh4fHiAeHx4hHiAeIB4hHiIeIR4jHiIeIh4jHiQeIx4lHiQeJB4lHiYeJR4nHiYeJh4nHigeJx4pHigeKB4pHioeKR4rHioeKh4rHiweKx4tHiweLB4tHi4eLR4vHi4eLh4vHjAeLx4xHjAeMB4xHjIeMR4zHjIeMh4zHjQeMx41HjQeNB41HjYeNR43HjYeNh43HjgeNx45HjgeOB45HvIdOR7zHfIdOh47HjweOx49HjwePR4+HjwePh4/HjwePx5AHjweQB5BHjweQR5CHjweQh5DHjweQx5EHjweRB5FHjweRR5GHjweRh5HHjweRx5IHjweSB5JHjweSR5KHjweSh5LHjweSx5MHjweTB5NHjweTR5OHjweTh5PHjweTx5QHjweUB5RHjweUR5SHjweUh5THjweUx5UHjweVB5VHjweVR5WHjweVh5XHjweVx5YHjweWB5ZHjweWR5aHjweWh5bHjweWx5cHjweXB5dHjweXR5eHjweXh46HjweXx5gHmEeYh5fHmEeYx5iHmEeZB5jHmEeZR5kHmEeZh5lHmEeZx5mHmEeaB5nHmEeaR5oHmEeah5pHmEeax5qHmEebB5rHmEebR5sHmEebh5tHmEebx5uHmEecB5vHmEecR5wHmEech5xHmEecx5yHmEedB5zHmEedR50HmEedh51HmEedx52HmEeeB53HmEeeR54HmEeeh55HmEeex56HmEefB57HmEefR58HmEefh59HmEefx5+HmEegB5/HmEegR6AHmEegh6BHmEegx6CHmEeYB6DHmEehB6FHoYehR6HHoYehh6HHogehx6JHogeiB6JHooeiR6LHooeih6LHoweix6NHowejB6NHo4ejR6PHo4ejh6PHpAejx6RHpAekB6RHpIekR6THpIekh6THpQekx6VHpQelB6VHpYelR6XHpYelh6XHpgelx6ZHpgemB6ZHpoemR6bHpoemh6bHpwemx6dHpwenB6dHp4enR6fHp4enh6fHqAenx6hHqAeoB6hHqIeoR6jHqIeoh6jHqQeox6lHqQepB6lHqYepR6nHqYeph6nHqgepx6pHqgeqB6pHqoeqR6rHqoeqh6rHqweqx6tHqwerB6tHq4erR6vHq4erh6vHrAerx6xHrAesB6xHrIesR6zHrIesh6zHrQesx61HrQetB61HrYetR63HrYeth63Hrgetx65HrgeuB65HroeuR67Hroeuh67Hrweux69HrwevB69Hr4evR6/Hr4evh6/HsAevx7BHsAewB7BHsIewR7DHsIewh7DHsQewx7FHsQexB7FHsYexR7HHsYexh7HHsgexx7JHsgeyB7JHsoeyR7LHsoeyh7LHoQeyx6FHoQezB7NHs4ezR7PHs4ezx7QHs4e0B7RHs4e0R7SHs4e0h7THs4e0x7UHs4e1B7VHs4e1R7WHs4e1h7XHs4e1x7YHs4e2B7ZHs4e2R7aHs4e2h7bHs4e2x7cHs4e3B7dHs4e3R7eHs4e3h7fHs4e3x7gHs4e4B7hHs4e4R7iHs4e4h7jHs4e4x7kHs4e5B7lHs4e5R7mHs4e5h7nHs4e5x7oHs4e6B7pHs4e6R7qHs4e6h7rHs4e6x7sHs4e7B7tHs4e7R7uHs4e7h7vHs4e7x7wHs4e8B7MHs4e8R7yHvMe9B7xHvMe9R70HvMe9h71HvMe9x72HvMe+B73HvMe+R74HvMe+h75HvMe+x76HvMe/B77HvMe/R78HvMe/h79HvMe/x7+HvMeAB//HvMeAR8AH/MeAh8BH/MeAx8CH/MeBB8DH/MeBR8EH/MeBh8FH/MeBx8GH/MeCB8HH/MeCR8IH/MeCh8JH/MeCx8KH/MeDB8LH/MeDR8MH/MeDh8NH/MeDx8OH/MeEB8PH/MeER8QH/MeEh8RH/MeEx8SH/MeFB8TH/MeFR8UH/Me8h4VH/MeFh8XHxgfFx8ZHxgfGB8ZHxofGR8bHxofGh8bHxwfGx8dHxwfHB8dHx4fHR8fHx4fHh8fHyAfHx8hHyAfIB8hHyIfIR8jHyIfIh8jHyQfIx8lHyQfJB8lHyYfJR8nHyYfJh8nHygfJx8pHygfKB8pHyofKR8rHyofKh8rHywfKx8tHywfLB8tHy4fLR8vHy4fLh8vHzAfLx8xHzAfMB8xHzIfMR8zHzIfMh8zHzQfMx81HzQfNB81HzYfNR83HzYfNh83HzgfNx85HzgfOB85HzofOR87HzofOh87HzwfOx89HzwfPB89Hz4fPR8/Hz4fPh8/H0AfPx9BH0AfQB9BH0IfQR9DH0IfQh9DH0QfQx9FH0QfRB9FH0YfRR9HH0YfRh9HH0gfRx9JH0gfSB9JH0ofSR9LH0ofSh9LH0wfSx9NH0wfTB9NH04fTR9PH04fTh9PH1AfTx9RH1AfUB9RH1IfUR9TH1IfUh9TH1QfUx9VH1QfVB9VHxYfVR8XHxYfVh9XH1gfVx9ZH1gfWR9aH1gfWh9bH1gfWx9cH1gfXB9dH1gfXR9eH1gfXh9fH1gfXx9gH1gfYB9hH1gfYR9iH1gfYh9jH1gfYx9kH1gfZB9lH1gfZR9mH1gfZh9nH1gfZx9oH1gfaB9pH1gfaR9qH1gfah9rH1gfax9sH1gfbB9tH1gfbR9uH1gfbh9vH1gfbx9wH1gfcB9xH1gfcR9yH1gfch9zH1gfcx90H1gfdB91H1gfdR92H1gfdh9WH1gfdx94H3kfeh93H3kfex96H3kffB97H3kffR98H3kffh99H3kffx9+H3kfgB9/H3kfgR+AH3kfgh+BH3kfgx+CH3kfhB+DH3kfhR+EH3kfhh+FH3kfhx+GH3kfiB+HH3kfiR+IH3kfih+JH3kfix+KH3kfjB+LH3kfjR+MH3kfjh+NH3kfjx+OH3kfkB+PH3kfkR+QH3kfkh+RH3kfkx+SH3kflB+TH3kflR+UH3kflh+VH3kflx+WH3kfeB+XH3kfmB+ZH5ofmR+bH5ofmh+bH5wfmx+dH5wfnB+dH54fnR+fH54fnh+fH6Afnx+hH6AfoB+hH6IfoR+jH6Ifoh+jH6Qfox+lH6QfpB+lH6YfpR+nH6Yfph+nH6gfpx+pH6gfqB+pH6ofqR+rH6ofqh+rH6wfqx+tH6wfrB+tH64frR+vH64frh+vH7Afrx+xH7AfsB+xH7IfsR+zH7Ifsh+zH7Qfsx+1H7QftB+1H7YftR+3H7Yfth+3H7gftx+5H7gfuB+5H7ofuR+7H7ofuh+7H7wfux+9H7wfvB+9H74fvR+/H74fvh+/H8Afvx/BH8AfwB/BH8IfwR/DH8Ifwh/DH8Qfwx/FH8QfxB/FH8YfxR/HH8Yfxh/HH5gfxx+ZH5gfyB/JH8ofyR/LH8ofyx/MH8ofzB/NH8ofzR/OH8ofzh/PH8ofzx/QH8of0B/RH8of0R/SH8of0h/TH8of0x/UH8of1B/VH8of1R/WH8of1h/XH8of1x/YH8of2B/ZH8of2R/aH8of2h/bH8of2x/cH8of3B/dH8of3R/eH8of3h/fH8of3x/gH8of4B/IH8of4R/iH+Mf5B/hH+Mf5R/kH+Mf5h/lH+Mf5x/mH+Mf6B/nH+Mf6R/oH+Mf6h/pH+Mf6x/qH+Mf7B/rH+Mf7R/sH+Mf7h/tH+Mf7x/uH+Mf8B/vH+Mf8R/wH+Mf8h/xH+Mf8x/yH+Mf9B/zH+Mf9R/0H+Mf9h/1H+Mf9x/2H+Mf+B/3H+Mf+R/4H+Mf4h/5H+Mf+h/7H/wf+x/9H/wf/B/9H/4f/R//H/4f/h//HwAg/x8BIAAgACABIAIgASADIAIgAiADIAQgAyAFIAQgBCAFIAYgBSAHIAYgBiAHIAggByAJIAggCCAJIAogCSALIAogCiALIAwgCyANIAwgDCANIA4gDSAPIA4gDiAPIBAgDyARIBAgECARIBIgESATIBIgEiATIBQgEyAVIBQgFCAVIBYgFSAXIBYgFiAXIBggFyAZIBggGCAZIBogGSAbIBogGiAbIBwgGyAdIBwgHCAdIB4gHSAfIB4gHiAfICAgHyAhICAgICAhICIgISAjICIgIiAjICQgIyAlICQgJCAlICYgJSAnICYgJiAnICggJyApICggKCApICogKSArICogKiArICwgKyAtICwgLCAtIC4gLSAvIC4gLiAvIDAgLyAxIDAgMCAxIDIgMSAzIDIgMiAzIDQgMyA1IDQgNCA1IDYgNSA3IDYgNiA3IDggNyA5IDggOCA5IDogOSA7IDogOiA7IDwgOyA9IDwgPCA9ID4gPSA/ID4gPiA/IEAgPyBBIEAgQCBBIPofQSD7H/ofQiBDIEQgQyBFIEQgRSBGIEQgRiBHIEQgRyBIIEQgSCBJIEQgSSBKIEQgSiBLIEQgSyBMIEQgTCBNIEQgTSBOIEQgTiBPIEQgTyBQIEQgUCBRIEQgUSBSIEQgUiBTIEQgUyBUIEQgVCBVIEQgVSBWIEQgViBXIEQgVyBYIEQgWCBZIEQgWSBaIEQgWiBbIEQgWyBcIEQgXCBdIEQgXSBeIEQgXiBfIEQgXyBgIEQgYCBhIEQgYSBiIEQgYiBjIEQgYyBkIEQgZCBlIEQgZSBmIEQgZiBCIEQgZyBoIGkgaiBnIGkgayBqIGkgbCBrIGkgbSBsIGkgbiBtIGkgbyBuIGkgcCBvIGkgcSBwIGkgciBxIGkgcyByIGkgdCBzIGkgdSB0IGkgdiB1IGkgdyB2IGkgeCB3IGkgeSB4IGkgeiB5IGkgeyB6IGkgfCB7IGkgfSB8IGkgfiB9IGkgfyB+IGkggCB/IGkggSCAIGkggiCBIGkggyCCIGkghCCDIGkghSCEIGkghiCFIGkghyCGIGkgiCCHIGkgiSCIIGkgiiCJIGkgiyCKIGkgaCCLIGkgjCCNII4gjSCPII4gjiCPIJAgjyCRIJAgkCCRIJIgkSCTIJIgkiCTIJQgkyCVIJQglCCVIJYglSCXIJYgliCXIJgglyCZIJggmCCZIJogmSCbIJogmiCbIJwgmyCdIJwgnCCdIJ4gnSCfIJ4gniCfIKAgnyChIKAgoCChIKIgoSCjIKIgoiCjIKQgoyClIKQgpCClIKYgpSCnIKYgpiCnIKggpyCpIKggqCCpIKogqSCrIKogqiCrIKwgqyCtIKwgrCCtIK4grSCvIK4griCvILAgryCxILAgsCCxILIgsSCzILIgsiCzILQgsyC1ILQgtCC1ILYgtSC3ILYgtiC3ILggtyC5ILgguCC5ILoguSC7ILoguiC7ILwguyC9ILwgvCC9IL4gvSC/IL4gviC/IMAgvyDBIMAgwCDBIMIgwSDDIMIgwiDDIMQgwyDFIMQgxCDFIMYgxSDHIMYgxiDHIMggxyDJIMggyCDJIMogySDLIMogyiDLIMwgyyDNIMwgzCDNIM4gzSDPIM4gziDPINAgzyDRINAg0CDRINIg0SDTINIg0iDTIIwg0yCNIIwg1CDVINYg1SDXINYg1yDYINYg2CDZINYg2SDaINYg2iDbINYg2yDcINYg3CDdINYg3SDeINYg3iDfINYg3yDgINYg4CDhINYg4SDiINYg4iDjINYg4yDkINYg5CDlINYg5SDmINYg5iDnINYg5yDoINYg6CDpINYg6SDqINYg6iDrINYg6yDsINYg7CDtINYg7SDuINYg7iDvINYg7yDwINYg8CDxINYg8SDyINYg8iDzINYg8yD0INYg9CD1INYg9SD2INYg9iD3INYg9yD4INYg+CDUINYg+SD6IPsg/CD5IPsg/SD8IPsg/iD9IPsg/yD+IPsgACH/IPsgASEAIfsgAiEBIfsgAyECIfsgBCEDIfsgBSEEIfsgBiEFIfsgByEGIfsgCCEHIfsgCSEIIfsgCiEJIfsgCyEKIfsgDCELIfsgDSEMIfsgDiENIfsgDyEOIfsgECEPIfsgESEQIfsgEiERIfsgEyESIfsgFCETIfsgFSEUIfsgFiEVIfsgFyEWIfsgGCEXIfsgGSEYIfsgGiEZIfsgGyEaIfsgHCEbIfsgHSEcIfsg+iAdIfsgHiEfISAhHyEhISAhICEhISIhISEjISIhIiEjISQhIyElISQhJCElISYhJSEnISYhJiEnISghJyEpISghKCEpISohKSErISohKiErISwhKyEtISwhLCEtIS4hLSEvIS4hLiEvITAhLyExITAhMCExITIhMSEzITIhMiEzITQhMyE1ITQhNCE1ITYhNSE3ITYhNiE3ITghNyE5ITghOCE5ITohOSE7ITohOiE7ITwhOyE9ITwhPCE9IT4hPSE/IT4hPiE/IUAhPyFBIUAhQCFBIUIhQSFDIUIhQiFDIUQhQyFFIUQhRCFFIUYhRSFHIUYhRiFHIUghRyFJIUghSCFJIUohSSFLIUohSiFLIUwhSyFNIUwhTCFNIU4hTSFPIU4hTiFPIVAhTyFRIVAhUCFRIVIhUSFTIVIhUiFTIVQhUyFVIVQhVCFVIVYhVSFXIVYhViFXIVghVyFZIVghWCFZIVohWSFbIVohWiFbIVwhWyFdIVwhXCFdIR4hXSEfIR4hXiFfIWAhXyFhIWAhYSFiIWAhYiFjIWAhYyFkIWAhZCFlIWAhZSFmIWAhZiFnIWAhZyFoIWAhaCFpIWAhaSFqIWAhaiFrIWAhayFsIWAhbCFtIWAhbSFuIWAhbiFvIWAhbyFwIWAhcCFxIWAhcSFyIWAhciFzIWAhcyF0IWAhdCF1IWAhdSF2IWAhdiF3IWAhdyF4IWAheCF5IWAheSF6IWAheiF7IWAheyF8IWAhfCF9IWAhfSF+IWAhfiFeIWAhfyGAIYEhgiF/IYEhgyGCIYEhhCGDIYEhhSGEIYEhhiGFIYEhhyGGIYEhiCGHIYEhiSGIIYEhiiGJIYEhiyGKIYEhjCGLIYEhjSGMIYEhjiGNIYEhjyGOIYEhkCGPIYEhkSGQIYEhkiGRIYEhkyGSIYEhlCGTIYEhlSGUIYEhliGVIYEhlyGWIYEhmCGXIYEhmSGYIYEhmiGZIYEhmyGaIYEhnCGbIYEhnSGcIYEhniGdIYEhnyGeIYEhgCGfIYEhoCGhIaIhoSGjIaIhoiGjIaQhoyGlIaQhpCGlIaYhpSGnIaYhpiGnIaghpyGpIaghqCGpIaohqSGrIaohqiGrIawhqyGtIawhrCGtIa4hrSGvIa4hriGvIbAhryGxIbAhsCGxIbIhsSGzIbIhsiGzIbQhsyG1IbQhtCG1IbYhtSG3IbYhtiG3IbghtyG5IbghuCG5IbohuSG7IbohuiG7IbwhuyG9IbwhvCG9Ib4hvSG/Ib4hviG/IcAhvyHBIcAhwCHBIcIhwSHDIcIhwiHDIcQhwyHFIcQhxCHFIcYhxSHHIcYhxiHHIcghxyHJIcghyCHJIcohySHLIcohyiHLIcwhyyHNIcwhzCHNIc4hzSHPIc4hziHPIaAhzyGhIaAh0CHRIdIh0SHTIdIh0yHUIdIh1CHVIdIh1SHWIdIh1iHXIdIh1yHYIdIh2CHZIdIh2SHaIdIh2iHbIdIh2yHcIdIh3CHdIdIh3SHeIdIh3iHfIdIh3yHgIdIh4CHhIdIh4SHiIdIh4iHjIdIh4yHkIdIh5CHlIdIh5SHmIdIh5iHnIdIh5yHoIdIh6CHQIdIh6SHqIesh7CHpIesh7SHsIesh7iHtIesh7yHuIesh8CHvIesh8SHwIesh8iHxIesh8yHyIesh9CHzIesh9SH0Iesh9iH1Iesh9yH2Iesh+CH3Iesh+SH4Iesh+iH5Iesh+yH6Iesh/CH7Iesh/SH8Iesh/iH9Iesh/yH+IeshACL/IeshASIAIush6iEBIushAiIDIgQiAyIFIgQiBCIFIgYiBSIHIgYiBiIHIggiByIJIggiCCIJIgoiCSILIgoiCiILIgwiCyINIgwiDCINIg4iDSIPIg4iDiIPIhAiDyIRIhAiECIRIhIiESITIhIiEiITIhQiEyIVIhQiFCIVIhYiFSIXIhYiFiIXIhgiFyIZIhgiGCIZIhoiGSIbIhoiGiIbIhwiGyIdIhwiHCIdIh4iHSIfIh4iHiIfIiAiHyIhIiAiICIhIiIiISIjIiIiIiIjIiQiIyIlIiQiJCIlIiYiJSInIiYiJiInIigiJyIpIigiKCIpIioiKSIrIioiKiIrIiwiKyItIiwiLCItIi4iLSIvIi4iLiIvIjAiLyIxIjAiMCIxIjIiMSIzIjIiMiIzIjQiMyI1IjQiNCI1IjYiNSI3IjYiNiI3IjgiNyI5IjgiOCI5IjoiOSI7IjoiOiI7IjwiOyI9IjwiPCI9Ij4iPSI/Ij4iPiI/IkAiPyJBIkAiQCJBIkIiQSJDIkIiQiJDIkQiQyJFIkQiRCJFIkYiRSJHIkYiRiJHIkgiRyJJIkgiSCJJIkoiSSJLIkoiSiJLIkwiSyJNIkwiTCJNIk4iTSJPIk4iTiJPIlAiTyJRIlAiUCJRIgIiUSIDIgIiUiJTIlQiUyJVIlQiVSJWIlQiViJXIlQiVyJYIlQiWCJZIlQiWSJaIlQiWiJbIlQiWyJcIlQiXCJdIlQiXSJeIlQiXiJfIlQiXyJgIlQiYCJhIlQiYSJiIlQiYiJjIlQiYyJkIlQiZCJlIlQiZSJmIlQiZiJnIlQiZyJoIlQiaCJpIlQiaSJqIlQiaiJrIlQiayJsIlQibCJtIlQibSJuIlQibiJvIlQibyJwIlQicCJxIlQicSJyIlQiciJzIlQicyJ0IlQidCJ1IlQidSJ2IlQidiJ3IlQidyJ4IlQieCJ5IlQieSJ6IlQieiJSIlQieyJ8In0ifiJ7In0ifyJ+In0igCJ/In0igSKAIn0igiKBIn0igyKCIn0ihCKDIn0ihSKEIn0ihiKFIn0ihyKGIn0iiCKHIn0iiSKIIn0iiiKJIn0iiyKKIn0ijCKLIn0ijSKMIn0ijiKNIn0ijyKOIn0ikCKPIn0ikSKQIn0ikiKRIn0ikyKSIn0ilCKTIn0ilSKUIn0iliKVIn0ilyKWIn0imCKXIn0imSKYIn0imiKZIn0imyKaIn0inCKbIn0inSKcIn0iniKdIn0inyKeIn0ioCKfIn0ioSKgIn0ioiKhIn0ioyKiIn0ifCKjIn0ipCKlIqYipSKnIqYipiKnIqgipyKpIqgiqCKpIqoiqSKrIqoiqiKrIqwiqyKtIqwirCKtIq4irSKvIq4iriKvIrAiryKxIrAisCKxIrIisSKzIrIisiKzIrQisyK1IrQitCK1IrYitSK3IrYitiK3IrgityK5IrgiuCK5IroiuSK7IroiuiK7IrwiuyK9IrwivCK9Ir4ivSK/Ir4iviK/IsAivyLBIsAiwCLBIsIiwSLDIsIiwiLDIsQiwyLFIsQixCLFIsYixSLHIsYixiLHIsgixyLJIsgiyCLJIsoiySLLIsoiyiLLIswiyyLNIswizCLNIs4izSLPIs4iziLPItAizyLRItAi0CLRItIi0SLTItIi0iLTItQi0yLVItQi1CLVItYi1SLXItYi1iLXItgi1yLZItgi2CLZItoi2SLbItoi2iLbItwi2yLdItwi3CLdIt4i3SLfIt4i3iLfIuAi3yLhIuAi4CLhIuIi4SLjIuIi4iLjIuQi4yLlIuQi5CLlIuYi5SLnIuYi5iLnIugi5yLpIugi6CLpIuoi6SLrIuoi6iLrIuwi6yLtIuwi7CLtIu4i7SLvIu4i7iLvIvAi7yLxIvAi8CLxIvIi8SLzIvIi8iLzIqQi8yKlIqQi9CL1IvYi9SL3IvYi9yL4IvYi+CL5IvYi+SL6IvYi+iL7IvYi+yL8IvYi/CL9IvYi/SL+IvYi/iL/IvYi/yIAI/YiACMBI/YiASMCI/YiAiMDI/YiAyMEI/YiBCMFI/YiBSMGI/YiBiMHI/YiByMII/YiCCMJI/YiCSMKI/YiCiMLI/YiCyMMI/YiDCMNI/YiDSMOI/YiDiMPI/YiDyMQI/YiECMRI/YiESMSI/YiEiMTI/YiEyMUI/YiFCMVI/YiFSMWI/YiFiMXI/YiFyMYI/YiGCMZI/YiGSMaI/YiGiMbI/YiGyMcI/YiHCP0IvYiHSMeIx8jICMdIx8jISMgIx8jIiMhIx8jIyMiIx8jJCMjIx8jJSMkIx8jJiMlIx8jJyMmIx8jKCMnIx8jKSMoIx8jKiMpIx8jKyMqIx8jLCMrIx8jLSMsIx8jLiMtIx8jLyMuIx8jMCMvIx8jMSMwIx8jMiMxIx8jMyMyIx8jNCMzIx8jNSM0Ix8jNiM1Ix8jNyM2Ix8jOCM3Ix8jOSM4Ix8jOiM5Ix8jOyM6Ix8jPCM7Ix8jPSM8Ix8jPiM9Ix8jPyM+Ix8jQCM/Ix8jQSNAIx8jQiNBIx8jQyNCIx8jRCNDIx8jRSNEIx8jHiNFIx8j`),e=>e.charCodeAt(0)).buffer,t=new tn;return t.setAttribute(`position`,new Wt(Float32Array.from(new Int16Array(e,0,Go*3),e=>e/4800),3)),t.setAttribute(`normal`,new Wt(new Int8Array(e,Go*6,Go*3),3,!0)),t.setAttribute(`color`,new Wt(new Uint8Array(e,Go*9,Go*3),3,!0)),t.setIndex(new Wt(new Uint16Array(e,Go*12),1)),t.computeBoundingSphere(),new mn(t,new sr({vertexColors:!0,metalness:.43,roughness:.36}))}function qo(e){let t=new Ho({canvas:e,antialias:!0,alpha:!0,powerPreference:`low-power`});t.setClearColor(0,0),t.toneMapping=4,t.toneMappingExposure=1.08,t.shadowMap.enabled=!0,t.shadowMap.type=2;let n=new Ln,r=new Ir(-1,1,1,-1,.1,80),i=new Uo,a=new gi(t);n.environment=a.fromScene(i,.04).texture,n.environmentIntensity=.58,a.dispose(),i.dispose();let o=Ko();o.castShadow=o.receiveShadow=!0,n.add(o);let s=new Rr(16773087,2.04);s.position.set(3.2,7.8,4.4),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-3,right:3,bottom:-3,top:4,near:.5,far:16}),s.shadow.mapSize.set(1024,1024),s.shadow.bias=-2e-4,s.shadow.normalBias=.009,n.add(s);let c=new Rr(10090991,3.8);c.position.set(-5.3,4.8,-2.5),n.add(c,new Er(14743295,14137495,.65));let l=new mn(new ir(1.76,1.79,.084,120),new sr({color:1974817,roughness:.86,metalness:.25}));l.position.y=-.04,l.receiveShadow=!0,n.add(l);function u(e,t,r){let i=new mn(new or(e-t,e,144),new Bt({color:r,toneMapped:!1}));i.rotation.x=-Math.PI*.5,i.position.y=.006,n.add(i)}u(1.753,.008,5867133),u(1.54,.006,4676695);let d=new qn(new _n(.012,.002,.048),new Bt({color:7640718}),64);for(let e=0;e<64;e++){let t=e/64*Math.PI*2;d.setMatrixAt(e,new Ge().makeRotationY(t).scale(new I(1,1,e%8?1:2.5)).setPosition(Math.sin(t)*1.655,.008,Math.cos(t)*1.655))}n.add(d);let f=new mn(new ar(5.5,5.5),new Tn({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;void main(){float a=1.-smoothstep(.19,.50,length(v-.5));gl_FragColor=vec4(0.,0.,0.,a*.69);}`}));f.position.y=-.102,f.rotation.x=-Math.PI/2,n.add(f);let p=1;function m(){let n=e.clientWidth,r=e.clientHeight;n&&r&&(p=n/r,t.setPixelRatio(Math.min(2,devicePixelRatio||1,Math.sqrt(3e6/(n*r)))),t.setSize(n,r,!1))}function h(e,i,a){let o=Math.max(3.3,2.23/p)/a,s=2.43+Math.min(1,(a-1)*1.12)*1.98;Object.assign(r,{left:-o*p,right:o*p,top:o,bottom:-o}),r.updateProjectionMatrix(),r.position.set(15*Math.sin(e)*Math.cos(i),s+15*Math.sin(i),15*Math.cos(e)*Math.cos(i)),r.lookAt(0,s,0),t.render(n,r)}return{size:m,draw:h}}return e.setup=qo,e})({});