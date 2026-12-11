var e=`(function(){var e=.2,t=.3,n=2/1e3/t,r=[0,Math.SQRT1_2,Math.SQRT1_2];function i(e,t){let n=t*Math.PI/180,[,i,a]=r;return e===\`horizontal\`?-(1+a)*Math.sin(n):Math.sin(n)+i*(Math.cos(n)-1)+a*Math.sin(n)}function a(e,n,r){let i=(e-.5)*r[0],a=(.5-n)*r[1],o=Math.hypot(i,a,t);return[-i/o,-a/o]}var o=class{color;mat;width;height;constructor(e,t){this.width=e,this.height=t,this.color=new Uint8Array(e*t*4),this.mat=new Uint8Array(e*t*4)}set(t,n,r,i,a,o,s){let l=t*4;this.color[l]=c(n[0]),this.color[l+1]=c(n[1]),this.color[l+2]=c(n[2]),this.color[l+3]=c(r);let u=i%Math.PI;u<0&&(u+=Math.PI),this.mat[l]=Math.round(u/Math.PI*255),this.mat[l+1]=c((a-e)/1.8),this.mat[l+2]=c(o),this.mat[l+3]=c(s)}frame(){return{color:this.color,mat:this.mat}}},s=e=>e.layers.some(e=>e.kind===\`framesX\`&&e.frames.length>3);function c(e){return Math.max(0,Math.min(255,Math.round(e*255)))}function l(e,t,n,r,i){let a=new Float32Array(r*i),o=t/r,s=n/i;for(let n=0;n<i;n++)for(let i=0;i<r;i++){let c=0,l=0,u=Math.floor(i*o),d=Math.max(u+1,Math.floor((i+1)*o)),f=Math.floor(n*s),p=Math.max(f+1,Math.floor((n+1)*s));for(let n=f;n<p;n++)for(let r=u;r<d;r++){let i=(n*t+r)*4,a=e[i+3]/255,o=(.2126*e[i]+.7152*e[i+1]+.0722*e[i+2])/255;c+=(o*.7+.3)*a,l++}a[n*r+i]=c/l}return u({w:r,h:i,v:a},1)}function u(e,t){let n=e.v;for(let r=0;r<2;r++){let r=new Float32Array(e.w*e.h),i=new Float32Array(e.w*e.h);for(let i=0;i<e.h;i++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let r=-t;r<=t;r++){let t=Math.min(e.w-1,Math.max(0,a+r));o+=n[i*e.w+t],s++}r[i*e.w+a]=o/s}for(let n=0;n<e.h;n++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let i=-t;i<=t;i++){let t=Math.min(e.h-1,Math.max(0,n+i));o+=r[t*e.w+a],s++}i[n*e.w+a]=o/s}n=i}return{w:e.w,h:e.h,v:n}}function d(e){let t=Math.max(1,Math.floor(e.w/2)),n=Math.max(1,Math.floor(e.h/2)),r=new Float32Array(t*n);for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=Math.min(e.w-1,n*2),o=Math.min(e.h-1,i*2),s=Math.min(e.w-1,a+1),c=Math.min(e.h-1,o+1);r[i*t+n]=(e.v[o*e.w+a]+e.v[o*e.w+s]+e.v[c*e.w+a]+e.v[c*e.w+s])/4}return{w:t,h:n,v:r}}function f(e,t,n){let r=Math.min(e.w-1.001,Math.max(0,t)),i=Math.min(e.h-1.001,Math.max(0,n)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*e.w+a;return(e.v[l]*(1-s)+e.v[l+1]*s)*(1-c)+(e.v[l+e.w]*(1-s)+e.v[l+e.w+1]*s)*c}function p(e,t,n,r){let i=new Float64Array((t+1)*(n+1));for(let r=0;r<n;r++){let n=0;for(let a=0;a<t;a++)n+=e[r*t+a],i[(r+1)*(t+1)+a+1]=i[r*(t+1)+a+1]+n}let a=new Float32Array(t*n);for(let e=0;e<n;e++){let o=Math.max(0,e-r),s=Math.min(n,e+r+1);for(let n=0;n<t;n++){let c=Math.max(0,n-r),l=Math.min(t,n+r+1);a[e*t+n]=i[s*(t+1)+l]-i[o*(t+1)+l]-i[s*(t+1)+c]+i[o*(t+1)+c]}}return a}function m(e,t,n={}){let r=n.levels??4,i=n.iterations??4,a=n.radius??3,o=[e],s=[t];for(let e=1;e<r;e++)o.push(d(o[e-1])),s.push(d(s[e-1]));let c=new Float32Array(o[r-1].w*o[r-1].h*2);for(let e=r-1;e>=0;e--){let t=o[e],n=s[e],{w:l,h:u}=t;if(e<r-1){let t=o[e+1],n=new Float32Array(l*u*2);for(let e=0;e<u;e++)for(let r=0;r<l;r++){let i=Math.min(t.w-1,Math.floor(r/2)),a=Math.min(t.h-1,Math.floor(e/2));n[(e*l+r)*2]=c[(a*t.w+i)*2]*2,n[(e*l+r)*2+1]=c[(a*t.w+i)*2+1]*2}c=n}for(let e=0;e<i;e++){let e=l*u,r=new Float32Array(e),i=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),d=new Float32Array(e);for(let e=0;e<u;e++)for(let a=0;a<l;a++){let u=e*l+a,p=c[u*2],m=c[u*2+1],h=f(n,a+p,e+m),g=(f(t,a+1,e)-f(t,a-1,e)+f(n,a+p+1,e+m)-f(n,a+p-1,e+m))/4,_=(f(t,a,e+1)-f(t,a,e-1)+f(n,a+p,e+m+1)-f(n,a+p,e+m-1))/4,v=h-t.v[u];r[u]=g*g,i[u]=g*_,o[u]=_*_,s[u]=g*v,d[u]=_*v}let m=p(r,l,u,a),h=p(i,l,u,a),g=p(o,l,u,a),_=p(s,l,u,a),v=p(d,l,u,a),y=new Float32Array(e*2);for(let t=0;t<e;t++){let e=m[t]+1e-4,n=h[t],r=g[t]+1e-4,i=e*r-n*n,a=0,o=0;i>1e-9&&(a=-(r*_[t]-n*v[t])/i,o=-(-n*_[t]+e*v[t])/i),a=Math.max(-2,Math.min(2,a)),o=Math.max(-2,Math.min(2,o)),y[t*2]=c[t*2]+a,y[t*2+1]=c[t*2+1]+o}let b=new Float32Array(e*2);for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=0,r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=Math.min(l-1,Math.max(0,t+o)),c=Math.min(u-1,Math.max(0,e+a));n+=y[(c*l+s)*2],r+=y[(c*l+s)*2+1],i++}b[(e*l+t)*2]=n/i,b[(e*l+t)*2+1]=r/i}c=b}}return c}var h=.25;function g(e,t,n,r){let i=new Uint8Array(n*r*4),a=(e,t)=>Math.max(0,Math.min(255,Math.round((e/t/(2*h)+.5)*255)));for(let o=0;o<n*r;o++)i[o*4]=a(e[o*2],n),i[o*4+1]=a(e[o*2+1],r),i[o*4+2]=a(t[o*2],n),i[o*4+3]=a(t[o*2+1],r);return i}var _=[\`kinematic\`,\`radial\`,\`glitter\`,\`linear\`,\`art\`,\`lens\`,\`concentric\`,\`colordots\`,\`burst\`,\`prism-square\`,\`prism-checker\`,\`prism-tri\`,\`prism-fan\`,\`prism-bubble\`,\`prism-cross\`,\`prism-star\`,\`prism-stripe\`,\`prism-crack\`,\`prism-sand\`,\`prism-rainbow\`,\`prism-fanrev\`,\`prism-bigfan\`,\`prism-bigtri\`,\`prism-grid\`,\`prism-flowv\`];function v(e){return _.includes(e)}function y(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var b=64,x=8,S=new Float64Array(12291),C=new Uint8Array(4096);function w(e,t){let n=e+x,r=t+x,i=n>=0&&n<b&&r>=0&&r<b,a=i?n*b+r:4096,o=a*3;return i&&C[a]||(S[o]=y(e,t),S[o+1]=y(t+31,e+17),S[o+2]=y(e+7,t+3),i&&(C[a]=1)),o}function T(e,t,n,r=4){return(y(Math.floor(e/r)+911,Math.floor(t/r)+37)-.5)*n}var E=[[0,640],[1/12,605],[1/6,578],[1/3,530],[1/2,492],[2/3,462],[.78,440],[.92,420],[.93,645],[1,640]];function D(e){for(let t=1;t<E.length;t++){let[n,r]=E[t];if(e<=n){let[i,a]=E[t-1];return a+(r-a)*(e-i)/(n-i)}}return 640}var O=.08;function k(e,t,n,r,i,a,o=[0,Math.SQRT1_2]){let s=Math.hypot(o[0],o[1]),c=440/a,l=Math.max(e,t,n),u=Math.min(e,t,n),d=.2126*e+.7152*t+.0722*n,f=l>0?(l-u)/l:0,p=0;if(l>u){let r=l-u;p=l===e?((t-n)/r+6)%6:l===t?(n-e)/r+2:(e-t)/r+4,p/=6}let m=Math.floor(r*c),h=Math.floor(i*c),g=y(m+17,h+5)<Math.min(1,f*2.5)?D(p):[615,540,465][Math.floor(y(m+3,h+29)*3)%3],_=Math.asin(Math.min(1,O*Math.sqrt(-Math.log(Math.max(d,.003)))/s)),v=y(m+101,h+7)<.5?-1:1;return{angle:Math.atan2(-o[1],o[0])+v*_,period:g/(1e3*s)}}function A(e,t,n,r,i,a){let o=440/a,s=Math.max(e,t,n),c=Math.min(e,t,n),l=.2126*e+.7152*t+.0722*n,u=s>0?(s-c)/s:0,d=0;if(s>c){let r=s-c;d=s===e?((t-n)/r+6)%6:s===t?(n-e)/r+2:(e-t)/r+4,d/=6}let f=Math.min(1,u*2.5),p=d*Math.PI,m=(.15+l*.7)*Math.PI,h=p-m;h-=Math.PI*Math.round(h/Math.PI);let g=m+h*f+T(r*o,i*o,.2,2),_=l*1.7+d*.6+.13;return{angle:g,period:.62+.4*(_-Math.floor(_))}}var j={"prism-square":[1,9,0],"prism-grid":[1,16,0],"prism-checker":[1,9,1],"prism-tri":[2,40,0],"prism-bigtri":[2,80,0],"prism-fan":[3,30,0],"prism-fanrev":[3,30,1],"prism-bigfan":[3,60,0],"prism-bubble":[4,34,0],"prism-rainbow":[5,0,0],"prism-flowv":[5,0,0],"prism-sand":[5,0,0]},M=[1,.86,1.12,.93,1.2,.8,1.06,.97],N=540/(1e3*Math.SQRT1_2);function P(e,t,n,r){let i=Math.floor((Math.atan2(t,e)/(2*Math.PI)+.5)*32+(n%7+7)%7*.13);return{angle:((i+.5-(n%7+7)%7*.13)/32-.5)*2*Math.PI+r,period:N*M[((i+n)%8+8)%8]}}function ee(e,t,n,r={}){let i=440/t,[a,o]=r.center??[.5,.42],s=a*t,c=o*n,l=Math.hypot(Math.max(s,t-s),Math.max(c,n-c))*i;switch(e){case\`kinematic\`:return(e,t)=>{let n=e*i,r=t*i,a=n*.025+r*.012,o=n*.06-r*.03,s=r*.09+2.2*Math.sin(a)+.8*Math.sin(o),c=2.2*.025*Math.cos(a)+.048*Math.cos(o),l=.09+2.2*.012*Math.cos(a)-.024*Math.cos(o),u=s*.5-Math.floor(s*.5)<.1;return{angle:Math.atan2(l,c)+T(n,r,.35),period:u?.98:.8}};case\`radial\`:return(e,t)=>{let n=(e-s)*i,r=(t-c)*i,a=Math.hypot(n,r);return{angle:Math.atan2(r,n)+T(e*i,t*i,.3),period:.65+.35*Math.min(1,a/l)}};case\`glitter\`:return(e,t)=>{let n=Math.floor(e*i/3),r=Math.floor(t*i/3);return{angle:y(n,r)*Math.PI,period:.6+.45*y(r+101,n+7)}};case\`linear\`:return(e,n)=>({angle:Math.PI/2+T(e*i,n*i,.12),period:.7+e/t*.3});case\`lens\`:case\`concentric\`:{let e=(r.radius??.2)*440;return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=Math.max(1,Math.hypot(r,a));return{angle:Math.atan2(a,r),period:Math.min(2,Math.max(.5,.85*e/o))}}}case\`burst\`:{let e=Array.from({length:97},(e,t)=>(t+(t>0&&t<96?(y(t,71)-.5)*.7:0))/96);return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=(Math.atan2(a,r)/(2*Math.PI)+1)%1,l=Math.floor(o*96);return o<e[l]?l=Math.max(0,l-1):l+1<=96&&o>=e[l+1]&&(l=Math.min(95,l+1)),{angle:Math.PI/2+(y(l,13)-.5)*2+T(t*i,n*i,.06),period:.6+.45*y(l,29)}}}case\`prism-square\`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return P(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0)}}case\`prism-checker\`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return P(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,((o+s)%2+2)%2==0?0:Math.PI/2)}}case\`prism-tri\`:case\`prism-bigtri\`:{let t=e===\`prism-bigtri\`?80:40,n=t*.866;return(e,r)=>{let a=e*i,o=r*i,s=1e9,c=0,l=0,u=0,d=Math.round(o/n);for(let e=d-1;e<=d+1;e++){let r=(e%2+2)%2==0?0:t/2,i=Math.round((a-r)/t);for(let d=-1;d<=1;d++){let f=(i+d)*t+r,p=e*n,m=Math.hypot(a-f,o-p);m<s&&(s=m,c=a-f,l=o-p,u=(i+d)*7+e*13)}}return P(c,l,u,0)}}case\`prism-fan\`:case\`prism-fanrev\`:case\`prism-bigfan\`:{let r=e===\`prism-bigfan\`?60:30,a=r*.75,o=e===\`prism-fanrev\`;return(e,s)=>{let c=e*i,l=o?440*n/t-s*i:s*i,u=Math.floor(l/a),d=(()=>{for(let e=u+2;e>=u-1;e--){let t=(e%2+2)%2==0?0:r,n=Math.round((c-t)/(2*r)),i=n*2*r+t,o=e*a;if(Math.hypot(c-i,l-o)<=r)return P(c-i,l-o,n*7+e*13,0)}return P(c,l-u*a,u,0)})();return o?{angle:-d.angle,period:d.period}:d}}case\`prism-bubble\`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/34),o=Math.floor(r/34);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,s=o+e,c=w(i,s),l=(i+.25+.5*S[c])*34,u=(s+.25+.5*S[c+1])*34,d=34*(.22+.3*S[c+2]);if(Math.hypot(n-l,r-u)<d)return{angle:Math.PI/2+(y(i+13,s+29)-.5)*1.2,period:.62+.42*y(s+53,i+37)}}let s=Math.floor(n/3),c=Math.floor(r/3);return{angle:y(s,c)*Math.PI,period:.62+.4*y(c+101,s+7)}};case\`prism-cross\`:return(e,t)=>{let n=Math.floor(e*i/30),r=Math.floor(t*i/30),a=Math.abs(e*i/30-n-.5),o=Math.abs(t*i/30-r-.5),s=.2*(1-1.5*Math.max(a,o)),c=.68+.3*y(n+3,r+11);return o<s?{angle:Math.PI/2+(y(n+21,r+4)-.5)*.9,period:c}:a<s?{angle:Math.PI/2+(y(r+8,n+33)-.5)*.9,period:.68+.3*y(r+14,n+6)}:{angle:Math.PI/2+(((n+r)%2+2)%2==0?.5:-.5),period:.95}};case\`prism-star\`:return(e,t)=>{let n=Math.floor(e*i/32),r=Math.floor(t*i/32),a=e*i/32-n-.5,o=t*i/32-r-.5,s=Math.hypot(a,o),c=Math.PI/5,l=Math.atan2(o,a)+Math.PI/2+y(n,r)*1.2,u=Math.abs(((l+c)/(2*c)%1+1)%1*2*c-c);return s<.42*(.42*Math.sin(c)/(Math.cos(u)*.42*Math.sin(c)-Math.sin(u)*(.42*Math.cos(c)-1)))?{angle:Math.PI/2+(y(n+9,r)-.5)*.5,period:.66+.34*y(r+2,n+5)}:{angle:Math.PI/2+(y(n+41,r+13)-.5)*1.2,period:.9}};case\`prism-stripe\`:return(e,t)=>{let n=Math.floor((e*i+t*i)/14);return{angle:Math.PI/2+((n%2+2)%2==0?.35:-.35)+(y(n,3)-.5)*.4,period:.64+.4*y(n,17)}};case\`prism-crack\`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/30),o=Math.floor(r/30),s=1e9,c=0,l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,u=o+e,d=Math.hypot(n-(i+y(i,u))*30,r-(u+y(u+31,i+17))*30);d<s&&(s=d,c=i,l=u)}return{angle:Math.PI/2+(y(c+5,l+71)-.5)*1.3,period:.62+.42*y(l+19,c+23)}};case\`prism-grid\`:{let e=440/16;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return P(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0)}}case\`prism-flowv\`:return(e,t)=>{let n=(t*i*.5+e*i)/300;return{angle:.5*Math.sin(t*i/55+e*i/80)+T(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case\`prism-rainbow\`:return(e,t)=>{let n=(e*i*.5+t*i)/300;return{angle:Math.PI/2+.5*Math.sin(e*i/55+t*i/80)+T(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case\`prism-sand\`:return(e,t)=>{let n=Math.floor(e*i/1.5),r=Math.floor(t*i/1.5);return{angle:Math.PI/2+(y(n,r)-.5)*1.8,period:.6+.45*y(r+101,n+7)}};case\`colordots\`:{let e=((r.flow??0)+90)*Math.PI/180;return(t,n)=>{let r=Math.floor(t*i/2),a=Math.floor(n*i/2);return{angle:e+(y(r+7,a+3)-.5)*.24,period:.62+.4*y(a+41,r+13)}}}}}function F(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function I(e){return[1.056*F(e,599.8,37.9,31)+.362*F(e,442,16,26.7)-.065*F(e,501.1,20.4,26.2),.821*F(e,568.8,46.9,40.5)+.286*F(e,530.9,16.3,31.1),1.217*F(e,437,11.8,36)+.681*F(e,459,26,13.8)]}function L([e,t,n]){return[3.2406*e-1.5372*t-.4986*n,-.9689*e+1.8758*t+.0415*n,.0557*e-.204*t+1.057*n]}function R(e,t){let n=e*1e-9;return 3741771852e-25/(n**5*(Math.exp(.01438776877/(n*t))-1))}var z=(()=>{let e=0;for(let t=380;t<=780;t+=1)for(let n of L(I(t)))e=Math.max(e,n);return e})(),B=.6,V=e=>typeof e==\`number\`?{temp:e}:e;function H(e,t){let n=Math.max(0,Math.min(1,(t-3e3)/3500)),r=590-40*n,i=e<r?50:62;return(.4+1.4*n)*Math.exp(-.5*((e-450)/10)**2)+Math.exp(-.5*((e-r)/i)**2)}var U=new Map;function te(e){let t=V(e);if(!t.led)return ie(t.temp);let n=U.get(t.temp);if(!n){let e=0,r=0,i=0;for(let n=380;n<=780;n+=2){let a=H(n,t.temp),[o,s,c]=I(n);e+=o*a,r+=s*a,i+=c*a}let a=L([e,r,i]).map(e=>Math.max(0,e)),o=Math.max(...a);n=[a[0]/o,a[1]/o,a[2]/o],U.set(t.temp,n)}return n}function W(e,t){if(!t.led){let n=(R(e,t.temp)/R(560,t.temp))**.4;return[n,n,n]}let n=H(e,t.temp)/H(560,t.temp),r=te(t);return[n/Math.max(r[0],.05)**B,n/Math.max(r[1],.05)**B,n/Math.max(r[2],.05)**B]}function G(e,t=!1){let n=new Float32Array(2048),r=V(e);for(let e=0;e<512;e++){let i=380+400*e/511,a=L(I(i)),o=W(i,r);for(let r=0;r<3;r++)n[e*4+r]=(t?a[r]:Math.max(0,a[r]))*o[r]/z;n[e*4+3]=1}return n}function K(e,t,n=!1){if(e<380||e>780)return[0,0,0];let r=L(I(e)),i=W(e,V(t)),a=(e,t)=>(n?e:Math.max(0,e))*i[t]/z;return[a(r[0],0),a(r[1],1),a(r[2],2)]}function ne(e,t=!1){let n=1201,r=new Float64Array(3606);for(let i=0;i<n;i++){let n=K(i,e,t);for(let e=0;e<3;e++)r[(i+1)*3+e]=r[i*3+e]+n[e]}let i=(e,t)=>{let i=Math.max(0,Math.min(n,e)),a=Math.floor(i),o=i-a,s=r[a*3+t];return s+(r[Math.min(n,a+1)*3+t]-s)*o},a=new Float32Array(65536);for(let e=0;e<32;e++){let t=e/31,n=Math.max(1,400*t*t);for(let t=0;t<512;t++){let r=300+600*t/511,o=(e*512+t)*4;for(let e=0;e<3;e++)a[o+e]=(i(r+n/2+.5,e)-i(r-n/2+.5,e))/n;a[o+3]=1}}return a}function re(e){let t=te(e);return[t[0]**.4,t[1]**.4,t[2]**.4]}function ie(e){let t=0,n=0,r=0;for(let i=380;i<=780;i+=2){let a=R(i,e),[o,s,c]=I(i);t+=o*a,n+=s*a,r+=c*a}let i=L([t,n,r]).map(e=>Math.max(0,e)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}function ae(e,t){let n=2166136261;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619)>>>0;let r=(n&65535)/65535*Math.PI*2,i=(.4+.6*((n>>>16)/65535))*.0015*t;return[Math.cos(r)*i,Math.sin(r)*i]}var q=[638,532,462];function J(e,t,n,r=!1){let i=[0,0,0],a=Math.max(1,Math.round(t));for(let o=0;o<a;o++){let s=K(e-t/2+(o+.5)*t/a,n,r);i[0]+=s[0]/a,i[1]+=s[1]/a,i[2]+=s[2]/a}return i}function oe(e){let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=-(i*l-o*s),f=i*c-a*s,p=t*u+n*d+r*f;return Math.abs(p)<1e-12?null:[u/p,(r*c-n*l)/p,(n*o-r*a)/p,d/p,(t*l-r*s)/p,(r*i-t*o)/p,f/p,(n*s-t*c)/p,(t*a-n*i)/p]}function se(e,t=!1){let n=q.map(n=>J(n,25,e,t));return oe([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}var ce=6500;function le(e=!1){let t=se(ce,e);return[t[0]+t[3]+t[6],t[1]+t[4]+t[7],t[2]+t[5]+t[8]]}function ue(e,t,n=!1){let r=J(e,90,t,n);return 1/Math.max(1e-6,.2126*r[0]+.7152*r[1]+.0722*r[2])}var de=[\`direction\`,\`period\`,\`efficiency\`,\`width\`,\`specular\`,\`emission\`,\`height\`],fe=.02,pe=[620,540,460],me={grating:0,black:1,zero:2,mirror:3,glitter:4};function he(e,t,n){return(e>=0?e%7+1:0)<<5|(n&7)<<2|t&3}var ge=.8,_e=.05,ve=1.3,ye=.005,be={};function xe(e=!1){let t=e?\`s\`:\`c\`;if(!be[t]){let n=pe.map(t=>J(t,8,6500,e));be[t]=oe([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}return be[t]}var Se=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function Ce(e){let t=e.map(Se),n=xe(),r=[0,1,2].map(e=>Math.max(0,n[e]*t[0]+n[3+e]*t[1]+n[6+e]*t[2])),i=r[0]+r[1]+r[2];return i<=1e-6?null:[r[0]/i,r[1]/i,r[2]/i]}function we(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function Te(e,t){let n=[],r=e.width*e.height,i=Math.max(1,Math.floor(r/2e4));for(let t=0;t<r;t+=i)e.data[t*4+3]<128||n.push([e.data[t*4]/255,e.data[t*4+1]/255,e.data[t*4+2]/255]);if(n.length===0)return[[.5,.5,.5]];let a=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],o=[...n].sort((e,t)=>a(e)-a(t)),s=Array.from({length:t},(e,n)=>[...o[Math.floor((n+.5)/t*o.length)]]);for(let e=0;e<12;e++){let e=s.map(()=>[0,0,0,0]);for(let t of n){let n=0,r=1e9;s.forEach((e,i)=>{let a=(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2;a<r&&(r=a,n=i)});let i=e[n];i[0]+=t[0],i[1]+=t[1],i[2]+=t[2],i[3]++}s=s.map((t,n)=>e[n][3]>0?[e[n][0]/e[n][3],e[n][1]/e[n][3],e[n][2]/e[n][3]]:t)}return s.sort((e,t)=>a(t)-a(e))}function Ee(e){let t=[620,580,540,500,470,440],n=e.length;return e.map((e,r)=>{let i=Math.max(...e),a=Math.min(...e),o=i>0?(i-a)/i:0,s=.2126*e[0]+.7152*e[1]+.0722*e[2],c=e[0]>=e[1]&&e[1]>=e[2]&&o>.08&&o<.55&&s>.55,l=n>1?-20+40*r/(n-1):0;return c?{match:r,color:\`art\`,lightAt:[0,0],wide:!0,width:.25,intensity:1}:{match:r,color:t[r%t.length],lightAt:[l,0],width:.08,intensity:1}})}function De(e){let t=e.maps??{};if(Object.values(t).some(e=>e!==void 0&&e!==\`\`)||e.parts&&e.parts.length)return null;let n=e.default??{};if(n.color===\`rainbow\`||n.structure&&n.structure!==\`grating\`)return null;let r=typeof n.color==\`string\`&&n.color!==\`art\`?we(n.color):null;return typeof n.color==\`string\`&&n.color!==\`art\`&&!r?null:{intensity:n.intensity??1,width:n.wide?Math.max(n.width??.25,.22):n.width??.08,specular:n.specular??0,lambda:typeof n.color==\`number\`?n.color:0,hex:r,wide:!!n.wide,lightAt:n.lightAt??[0,0]}}function Oe(e){let t=Math.max(e[0],e[1],e[2]);return Math.max(0,Math.min(1,(t-.06)/.44))**.8}var Y=e=>Math.max(0,Math.min(255,Math.round(e*255)));function ke(t,n,r,o,s,c){let{W:l,H:u,cardSize:d,frameW:f}=c,p=new Uint8Array(l*u*4),m=new Uint8Array(l*u*2),h=new Uint8Array(n.data),g={color:\`art\`,lightAt:[0,0],intensity:1,width:.08,wide:!1,specular:0,...t.default},_=t.parts??(s?Ee(s):[]),b=new Map;_.forEach((e,t)=>{if(typeof e.match==\`string\`){let n=we(e.match);n&&b.set(Math.round(n[0]*255)<<16|Math.round(n[1]*255)<<8|Math.round(n[2]*255),t)}});let x=[...b.entries()].map(([e,t])=>({r:e>>16,g:e>>8&255,b:e&255,j:t})),S=e=>{let t=b.get(e);if(t!==void 0)return t;let n=e>>16,r=e>>8&255,i=e&255,a=-1,o=3601;for(let e of x){let t=(n-e.r)**2+(r-e.g)**2+(i-e.b)**2;t<o&&(o=t,a=e.j)}return b.set(e,a),a},C=new Map;_.forEach((e,t)=>{typeof e.match==\`number\`&&C.set(e.match,t)});let w=new Map,T=(e,t)=>{if(!w.has(e)){let n=t.pattern&&v(t.pattern)&&t.pattern!==\`art\`?t.pattern:null;w.set(e,n?ee(n,l,u,{center:t.center,flow:t.flow,radius:t.radius}):null)}return w.get(e)},E=_.map(e=>({...g,...e})),D=(e,t)=>e?e.data[t*4]/255:-1,O=[g,...E].some(e=>e.structure===\`mirror\`&&e.bar),k=new Map,A=(e,t)=>{if(o){let t=e*4;return o.data[t+3]>=128?S(o.data[t]<<16|o.data[t+1]<<8|o.data[t+2]):-1}if(s){let e=0,n=1e9;return s.forEach((r,i)=>{let a=(t[0]-r[0])**2+(t[1]-r[1])**2+(t[2]-r[2])**2;a<n&&(n=a,e=i)}),C.get(e)??-1}return-1};if(O)for(let e=0;e<l*u;e++){if(n.data[e*4+3]===0)continue;let t=A(e,[n.data[e*4]/255,n.data[e*4+1]/255,n.data[e*4+2]/255]),r=e%l,i=Math.floor(e/l),a=k.get(t)??[r,i,r,i];k.set(t,[Math.min(a[0],r),Math.min(a[1],i),Math.max(a[2],r),Math.max(a[3],i)])}let j=d[0]*1e3/l,M=r.height,N=null,P=0,F=0;for(let t=0;t<u;t++)for(let o=0;o<l;o++){let s=t*l+o;if(n.data[s*4+3]/255<=0)continue;let c=[n.data[s*4]/255,n.data[s*4+1]/255,n.data[s*4+2]/255],_=A(s,c),v=_>=0?E[_]:g,b=v.structure??\`grating\`;if(b!==\`grating\`){let n=s*4,i=0,c=0,g=v.intensity??1,y=0,x=0;if(b===\`black\`||b===\`zero\`){let n=a((o+.5)/l,(t+.5)/u,d),r=b===\`black\`?Math.atan2(-(f[1]+n[1]),f[0]+n[0]):(v.gratingAngle??0)*Math.PI/180;r%=Math.PI,r<0&&(r+=Math.PI);let s=v.period??(b===\`black\`?.25:.38);i=r/Math.PI,c=(s-e)/1.8,b===\`black\`?y=v.reflectance??.05:(g=v.intensity??.8,y=((v.nEff??1.8)-ve)/.9999999999999998)}else if(b===\`mirror\`){let e=0,r=0;if(v.bar){let n=k.get(_)??[0,0,l-1,u-1],i=(n[0]+n[2])/2,a=(n[1]+n[3])/2,s=(v.bar.angle??0)*Math.PI/180,c=-Math.sin(s),f=Math.cos(s),p=(o-i)*j,m=-(t-a)*j,h=(p*c+m*f)/((v.bar.radius??.15)*d[0]*1e3);e=h*c,r=h*f}else if(M){let n=(e,t)=>M.data[(Math.min(u-1,Math.max(0,t))*l+Math.min(l-1,Math.max(0,e)))*4]/255*(v.relief??1),i=(n(o+1,t)-n(o-1,t))/(2*j),a=(n(o,t+1)-n(o,t-1))/(2*j);e=-i,r=a}if(i=.5+Math.max(-1,Math.min(1,e/ge))/2,c=.5+Math.max(-1,Math.min(1,r/ge))/2,g=v.reflectance??.9,y=((v.spread??.03)-ye)/.145,v.color!==void 0&&v.color!==\`rainbow\`&&typeof v.color!=\`number\`){x|=1;let e=v.color===\`art\`?null:we(v.color);if(e)for(let t=0;t<3;t++)h[n+t]=Math.round(e[t]*255)}}else i=((v.flake??.25)-_e)/.5499999999999999,c=((v.period??.9)-e)/1.8;let S=D(r.efficiency,s);S>=0&&(g=S);let C=D(r.emission,s);C>=0&&(g*=C),p[n]=Y(i),p[n+1]=Y(c),p[n+2]=Y(g),p[n+3]=Y(y),m[s*2]=Y(((v.width??.08)-fe)/.38),m[s*2+1]=he(_,x,me[b]);continue}let x=a((o+.5)/l,(t+.5)/u,d);if(v!==N){let e=v.lightAt??[0,0];N=v,P=i(\`horizontal\`,e[0]),F=i(\`vertical\`,e[1])}let S=[f[0]+P+x[0],f[1]+F+x[1]],C=Math.hypot(S[0],S[1]),w=Math.floor(o*440/l),O=Math.floor(t*440/l),ee=y(w+101,O+7),I=Math.atan2(-S[1],S[0]),L=540,R=1,z=0,B=0,V=null,H=v.color===\`rainbow\`&&_>=0?T(_,v):v.color===\`rainbow\`&&v.pattern?T(-1,v):null;if(H){let e=H(o,t);if(I=e.angle,z=e.period,v.achromatic&&(V=Ce([1,1,1]),V)){B|=1;for(let e=0;e<3;e++)h[s*4+e]=255}}else if(typeof v.color==\`number\`)L=v.color;else{let e=v.color===\`art\`||v.color===void 0?null:we(v.color);if(V=Ce(e??c),V?B|=1:R=0,e)for(let t=0;t<3;t++)h[s*4+t]=Math.round(e[t]*255)}z||=L/(1e3*Math.max(.05,C)),v.wide&&(B|=2),I+=(ee-.5)*.06;let U=(v.intensity??1)*Oe(c)*R,te=v.wide?Math.max(v.width??.25,.22):v.width??.08,W=v.specular??0,G=D(r.direction,s);G>=0&&(I=G*Math.PI);let K=D(r.period,s);K>=0&&(z=e+K*1.8),(G>=0||K>=0)&&(B&=-2,V=null);let ne=D(r.efficiency,s);ne>=0&&(U=ne);let re=D(r.width,s);re>=0&&(te=fe+re*.38);let ie=D(r.specular,s);ie>=0&&(W=ie);let ae=D(r.emission,s);ae>=0&&(U*=ae);let q=I%Math.PI;q<0&&(q+=Math.PI);let J=s*4;p[J]=Math.round(q/Math.PI*255),p[J+1]=Y((z-e)/1.8),p[J+2]=Y(U),p[J+3]=Y(W),m[s*2]=Y((te-fe)/.38),m[s*2+1]=he(_,B,me.grating)}return{matA:p,matB:m,color:h}}function Ae(e){let t=parseInt(e.slice(1),16),n=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[n(t>>16&255)**2,n(t>>8&255)**2,n(t&255)**2]}function je(e){let t=[],n=e=>{throw Error(\`card.json: \${e}\`)};typeof e==\`object\`&&e||n(\`中身がオブジェクトではありません\`);let r=e;r.version!==1&&n(\`version は 1 だけ読めます（\${String(r.version)}）\`),r.structure!==void 0&&r.structure!==\`emboss\`&&r.structure!==\`volume\`&&n(\`structure は emboss か volume\`),r.renderMode!==void 0&&r.renderMode!==\`classic\`&&r.renderMode!==\`diffractive\`&&n(\`renderMode は classic か diffractive\`);let i=r.size;i&&Array.isArray(i.px)&&i.px.length===2||n(\`size.px（[幅, 高さ]）がありません\`);let[a,o]=i.px;if(a>0&&o>0||n(\`size.px が正しくありません\`),i.widthMm>0&&i.heightMm>0||n(\`size.widthMm / heightMm がありません\`),Array.isArray(r.layers)&&r.layers.length!==0||n(\`layers がありません\`),r.relief!==void 0){let e=r.relief;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`relief.map（高さの画像）がありません\`),e.depthMm!==void 0&&!(typeof e.depthMm==\`number\`&&e.depthMm>=0&&e.depthMm<=2)&&n(\`relief.depthMm は 0〜2（mm）\`);let t=e.diffract;t!==void 0&&!(typeof t==\`number\`&&t>=0&&t<=1)&&n(\`relief.diffract は 0〜1\`)}if(r.film!==void 0){let e=r.film;typeof e==\`object\`&&e||n(\`film は {warpMm, rippleMm, spacingMm, relief, gain}\`);for(let[t,r,i]of[[\`warpMm\`,0,2],[\`rippleMm\`,0,.1],[\`spacingMm\`,.2,50],[\`relief\`,0,1],[\`gain\`,0,5]]){let a=e[t];a!==void 0&&!(typeof a==\`number\`&&a>=r&&a<=i)&&n(\`film.\${t} は \${r}〜\${i}\`)}}if(r.gloss!==void 0){let e=r.gloss;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`gloss.map（ツヤの所の画像）がありません\`);let t=e.gain;t!==void 0&&!(typeof t==\`number\`&&t>=0&&t<=5)&&n(\`gloss.gain は 0〜5\`)}r.shine!==void 0&&!(typeof r.shine==\`number\`&&r.shine>=0&&r.shine<=5)&&n(\`shine は 0〜5\`);let s=r.layers;return s.length>8&&n(\`層は 8 枚までです（\${s.length} 枚）\`),s.forEach((e,r)=>{e&&typeof e==\`object\`||n(\`layers[\${r}] が { } ではありません\`);let i=\`layers[\${r}]「\${e.name??\`\`}」\`;if(Array.isArray(e.frames)&&!e.frames.length&&n(\`\${i}: frames が空です\`),!e.image&&!(Array.isArray(e.frames)&&e.frames.length>0)&&n(\`\${i}: image か frames が要ります\`),e.image&&e.frames&&t.push(\`\${i}: image と frames の両方があるので frames を使います\`),e.grid?(Array.isArray(e.grid)&&e.grid.length===2&&e.grid[0]>=1&&e.grid[1]>=1||n(\`\${i}: grid は [横の枚数, 縦の枚数]\`),e.frames&&e.frames.length===e.grid[0]*e.grid[1]||n(\`\${i}: grid \${e.grid?.join(\`×\`)} と frames の枚数（\${e.frames?.length??0}）が合いません\`)):e.frames&&e.frames.length>1&&e.switch!==\`horizontal\`&&e.switch!==\`vertical\`&&n(\`\${i}: frames には switch（horizontal / vertical）が要ります\`),e.structure!==void 0&&e.structure!==\`emboss\`&&e.structure!==\`volume\`&&n(\`\${i}: structure は emboss か volume\`),e.renderMode!==void 0&&e.renderMode!==\`classic\`&&e.renderMode!==\`diffractive\`&&n(\`\${i}: renderMode は classic か diffractive\`),e.holo&&(e.holo.mask||n(\`\${i}: holo.mask がありません\`),v(e.holo.pattern)||t.push(\`\${i}: 模様「\${e.holo.pattern}」はまだありません。glitter で代わりに描きます（使える模様: \${_.join(\`, \`)}）\`)),e.foil&&!e.foil.mask&&n(\`\${i}: foil.mask がありません\`),e.lens){let t=e.lens;e.image||n(\`\${i}: lens には image（レンズの範囲）が要ります\`),t.icon||n(\`\${i}: lens.icon（小さな絵）がありません\`),Array.isArray(t.iconRect)&&t.iconRect.length===4&&t.iconRect[2]>0&&t.iconRect[3]>0||n(\`\${i}: lens.iconRect は [x, y, 幅, 高さ]（px）\`),t.pitch>0||n(\`\${i}: lens.pitch（絵の並びの間隔 mm）は 0 より大きく\`),typeof t.depth!=\`number\`&&n(\`\${i}: lens.depth（見かけの奥行き mm）は数\`)}if(e.float){e.image||n(\`\${i}: float には image（浮かぶ絵）が要ります\`);for(let t of[\`depth\`,\`width\`,\`gain\`])e.float[t]!==void 0&&typeof e.float[t]!=\`number\`&&n(\`\${i}: float.\${t} は数\`);e.float.width!==void 0&&!(e.float.width>0)&&n(\`\${i}: float.width は 0 より大きく\`)}e.glow&&(!e.image&&!e.frames?.length&&n(\`\${i}: glow には image か frames（光る形）が要ります\`),e.glow.gain!==void 0&&!(typeof e.glow.gain==\`number\`&&e.glow.gain>=0)&&n(\`\${i}: glow.gain は 0 以上の数\`));let a=e.frames?.length??1;e.foil?.masks&&(!Array.isArray(e.foil.masks)||e.foil.masks.length!==a)&&n(\`\${i}: foil.masks は frames と同じ枚数（\${a}）\`),e.diffraction?.frameMaps&&(!Array.isArray(e.diffraction.frameMaps)||e.diffraction.frameMaps.length!==a||e.diffraction.frameMaps.some(e=>!e||typeof e!=\`object\`))&&n(\`\${i}: diffraction.frameMaps は frames と同じ枚数（\${a}）\`),e.angles&&!(Array.isArray(e.angles)&&e.angles.length===2&&e.angles[0]!==e.angles[1])&&n(\`\${i}: angles は [最初の絵の角度, 最後の絵の角度]（度）\`),e.holo?.map&&e.holo.map!==\`hue\`&&e.holo.map!==\`dotmatrix\`&&n(\`\${i}: holo.map は hue か dotmatrix\`),e.foil?.color&&t.push(\`\${i}: foil.color は今は使いません（絵の色をそのまま箔の色にします）\`)}),{card:r,warnings:t}}var Me=[];function Ne(...e){let[t,n,r,i,a,o]=e,s=!i&&!a&&Object.keys(r).length===0&&n.data.length===o.W*o.H*4;if(s){let e=n.data;for(let t=0;t<e.length;t++)if(e[t]!==255){s=!1;break}}if(!s)return ke(...e);let c=JSON.stringify([t,o]),l=Me.findIndex(e=>e.key===c);if(l>=0){let e=Me.splice(l,1)[0];return Me.unshift(e),e.baked}let u=ke(...e);return Me.unshift({key:c,baked:u}),Me.length=Math.min(Me.length,2),u}function Pe(e,t){let[n,r]=e.size.px,s=(e,i=!1)=>{let a=t.get(e);if(!a)throw Error(\`画像「\${e}」がありません\`);if(!i&&(a.width!==n||a.height!==r))throw Error(\`画像「\${e}」の大きさが \${a.width}×\${a.height} です（\${n}×\${r} にそろえる）\`);return a},c=[e.size.widthMm/1e3,e.size.heightMm/1e3],u=e.layers.map(t=>{if(t.lens){let e=s(t.image),i=s(t.lens.icon),[a,o,c,l]=t.lens.iconRect;return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array},{color:new Uint8Array(i.data),mat:new Uint8Array}],lens:{rect:[a/n,o/r,c/n,l/r],pitchMm:t.lens.pitch,depthMm:t.lens.depth,ortho:!!t.lens.ortho}}}if(t.glow){let e=t.frames??[t.image],n=.45,r=0;if(e.length>1&&t.angles){let[e,a]=t.angles.map(e=>i(\`horizontal\`,e));n=(a-e)/2,r=(a+e)/2}return{name:t.name,depth:0,kind:e.length>1?\`framesX\`:\`static\`,span:n,snap:!1,shift:r,frames:e.map(e=>({color:new Uint8Array(s(e).data),mat:new Uint8Array})),glow:{gain:t.glow.gain??1}}}if(t.float){let e=s(t.image);return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array}],float:{depthMm:t.float.depth??-15,width:t.float.width??.12,gain:t.float.gain??1.2},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{}}}let u=t.frames??[t.image],d=t.holo&&t.holo.mask!==\`alpha\`?s(t.holo.mask):null,f=t.foil&&t.foil.mask!==\`alpha\`?s(t.foil.mask):null,p=t.holo?v(t.holo.pattern)?t.holo.pattern:\`glitter\`:null,h=p===\`art\`,_=p&&p!==\`art\`?ee(p,n,r,{center:t.holo.center,flow:t.holo.flow,radius:t.holo.radius}):null,y=t.holo?t.holo.strength??1:0,b=t.foil?t.foil.strength??1:0,x=new Float32Array(n*r),S=new Float32Array(n*r).fill(1);if(_)for(let e=0,t=0;e<r;e++)for(let r=0;r<n;r++,t++){let n=_(r,e);x[t]=n.angle,S[t]=n.period}let C=t.holo?.map??\`hue\`,w=(t.renderMode??e.renderMode)===\`diffractive\`,T=!w&&h&&t.holo.mask===\`alpha\`&&!t.foil,E=t.diffraction??{},D={};if(w)for(let e of de)E.maps?.[e]&&(D[e]=s(E.maps[e]));let O=w&&E.maps?.parts&&E.maps.parts!==\`auto\`?s(E.maps.parts):null,M=w&&E.maps?.parts===\`auto\`?Te(s(u[0]),E.autoParts??6):null,N=t.grid?\`framesXY\`:u.length>1?t.switch===\`horizontal\`?\`framesX\`:\`framesY\`:\`static\`,P=t.snap??u.length<=3,F=t.span??(P?.6:.45),I=t.shift??(P?.25:0);if(t.angles){let e=t.switch===\`vertical\`&&!t.grid?\`vertical\`:\`horizontal\`,[n,r]=t.angles.map(t=>i(e,t));F=(r-n)/2,I=(r+n)/2}let L=.45,R=0;if(t.grid&&t.anglesY){let[e,n]=t.anglesY.map(e=>i(\`vertical\`,e));L=(n-e)/2,R=(n+e)/2}let z=E;if(w&&u.length>1&&N!==\`framesY\`&&E.default?.width===void 0){let e=N===\`framesXY\`?t.grid[0]:u.length,n=Math.abs(F)/Math.max(1,e-1);z={...E,default:{...E.default,width:Math.min(.35,Math.max(.08,.8*n))}}}let B=w?De(z):null,V=[0,Math.SQRT1_2],H=e=>{if(N===\`static\`)return V;if(N===\`framesXY\`){let n=t.grid[0],r=t.grid[1],i=e%n,a=Math.floor(e/n);return[V[0]+I+F*(n>1?2*i/(n-1)-1:0),V[1]+R+L*(r>1?2*a/(r-1)-1:0)]}let n=u.length-1,r=I+F*(n>0?2*e/n-1:0);return N===\`framesX\`?[V[0]+r,V[1]]:[V[0],V[1]+r]},U=u.map((e,i)=>{let l=H(i),u=s(e);if(T||B)return{color:new Uint8Array(u.data),mat:new Uint8Array};if(w){let e=E.frameMaps?.[i],t=e?{...D}:D;if(e)for(let n of de)e[n]&&(t[n]=s(e[n]));let a=Ne(z,u,t,O,M,{W:n,H:r,cardSize:c,frameW:l});return{color:a.color,mat:a.matA,matB:a.matB}}let p=new o(n,r),m=u.data,g=t.foil?.masks?s(t.foil.masks[i]):f;for(let e=0;e<n*r;e++){let i=m[e*4+3]/255;if(i<=0)continue;let o=t.holo?(d?d.data[e*4]/255:+(i>0))*y:0,s=t.foil?(g?g.data[e*4]/255:1)*b:0,u=o+s;u>1&&(o/=u,s/=u);let f=m[e*4]/255,_=m[e*4+1]/255,v=m[e*4+2]/255;if(h){let t;if(C===\`dotmatrix\`){let i=e%n,o=Math.floor(e/n),s=a((i+.5)/n,(o+.5)/r,c);t=k(f,_,v,i,o,n,[l[0]+s[0],l[1]+s[1]])}else t=A(f,_,v,e%n,Math.floor(e/n),n);p.set(e,[f,_,v],i,t.angle,t.period,o,s)}else p.set(e,[f,_,v],i,x[e],S[e],o,s)}return p.frame()}),te=t.blend??(P?.06:.12);N===\`framesY\`&&(e.structure??\`emboss\`)===\`emboss\`&&(te=Math.min(te,.06));let W;if(t.morph&&U.length>1){let e=Math.round(n/4),t=Math.round(r/4),i=U.map(i=>l(i.color,n,r,e,t));W=[];for(let n=0;n+1<i.length;n++)W.push(g(m(i[n],i[n+1]),m(i[n+1],i[n]),e,t))}let G;if(t.depthMap){let e=s(t.depthMap);G=new Uint8Array(n*r);for(let t=0;t<n*r;t++)G[t]=e.data[t*4]}let K=w&&t.diffraction?.film===\`silver\`&&(t.diffraction.prismFoil===!0||t.diffraction.squareFoil===!0),ne=t.diffraction?.default?.pattern??\`\`;return{name:t.name,depth:t.depth??0,kind:N,frames:U,span:F,snap:P,shift:I,blend:te,...T?{art:{holo:y,map:C}}:{},...G?{depthMap:G,depthRange:t.depthRange??1}:{},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{},...W?{flows:W}:{},...t.grid?{gridNX:t.grid[0],spanY:L,shiftY:R}:{},...t.structure?{structure:t.structure}:{},...w?{diffractive:!0}:{},...B?{diffProc:B}:{},...w&&t.diffraction?.film===\`silver\`?{diffSilver:!0}:{},...w&&t.diffraction?.film===\`blackholo\`?{diffBlackHolo:!0}:{},...K&&j[ne]?{diffFoil:j[ne]}:{},...K&&[1,2,3].includes(j[ne]?.[0]??0)&&!t.diffraction.maps&&!t.diffraction.parts?{diffSpin:!0}:{},...K?{diffEnv:!0,diffEnvSilver:!0}:{},...w&&(t.diffraction?.film===\`silver\`||t.diffraction?.film===\`blackholo\`)&&t.diffraction.env===!0?{diffEnv:!0}:{},...w&&t.diffraction?.design===\`flat\`?{diffFlat:!0}:{},...t.foil&&typeof t.foil.rough==\`number\`&&t.foil.rough>0?{foilRough:Math.min(1,t.foil.rough)}:{},...w&&typeof t.diffraction?.window==\`number\`?{diffWin:Math.max(.1,Math.min(.9,t.diffraction.window))}:{},...w&&typeof t.diffraction?.tint==\`string\`&&/^#[0-9a-f]{6}$/i.test(t.diffraction.tint)?{diffTint:Ae(t.diffraction.tint)}:{},...(t.structure??e.structure)===\`volume\`?{volume:{color:t.volume?.color??\`true\`,nm:t.volume?.nm??560,opaque:t.volume?.opaque??!1,gamut:t.volume?.gamut??\`wide\`,haze:t.volume?.haze??.05,grain:t.volume?.grain??.25,gain:t.volume?.gain??1.6}}:{}}}),d=e=>({width:e.width,height:e.height,data:e.data});return{title:e.title,look:{darkness:e.darkness,over:e.over,light:e.light,lightElev:e.lightElev,...e.shine===void 0?{}:{shine:e.shine}},structure:e.structure??\`emboss\`,flowSize:[Math.round(n/4),Math.round(r/4)],...e.back?{back:d(s(e.back,!0))}:{},...e.relief?{relief:{...d(s(e.relief.map)),depthMm:e.relief.depthMm??.2,...e.relief.fine===!0?{fine:!0}:{},...e.relief.diffract===void 0?{}:{diffract:e.relief.diffract}}}:{},...e.film?{film:{warpMm:e.film.warpMm??0,rippleMm:e.film.rippleMm??0,spacingMm:e.film.spacingMm??4,relief:e.film.relief??0,gain:e.film.gain??1}}:{},...e.gloss?{gloss:{...d(s(e.gloss.map)),gain:e.gloss.gain??1}}:{},...e.seeThrough===!0?{seeThrough:!0}:{},width:n,height:r,cardSize:[e.size.widthMm/1e3,e.size.heightMm/1e3],corner:.003,w0:[0,Math.SQRT1_2],layers:u}}function Fe(e,t){let n=t.getContext(\`2d\`),r=document.createElement(\`canvas\`),i=document.createElement(\`canvas\`),a=r.getContext(\`2d\`),o=i.getContext(\`2d\`);return()=>{let s=Math.max(8,Math.round(e.width/6)),c=Math.max(8,Math.round(e.height/6));(r.width!==s||r.height!==c)&&(r.width=t.width=s,r.height=t.height=c,i.width=Math.max(4,Math.round(s/3)),i.height=Math.max(4,Math.round(c/3))),a.clearRect(0,0,s,c),a.drawImage(e,0,0,s,c),o.clearRect(0,0,i.width,i.height),o.drawImage(r,0,0,i.width,i.height),n.globalCompositeOperation=\`copy\`,n.drawImage(i,0,0,s,c),n.globalCompositeOperation=\`destination-in\`,n.drawImage(r,0,0),n.globalCompositeOperation=\`source-over\`}}var X=e=>Math.tan(e/2*Math.PI/180),Ie=[{id:\`sun\`,name:\`太陽（0.5°）\`,infinite:!0,distance:0,extent:[X(.5),X(.5)],shape:\`disk\`,samples:1,temp:5800,power:1.5,ambient:.28,room:.6,directDiff:3,scenery:\`outdoor\`},{id:\`clearbulb\`,name:\`透明な電球（0.3°）\`,infinite:!1,distance:1,extent:[X(.3),X(.3)],shape:\`disk\`,samples:1,temp:2700,power:1.3,ambient:.1,room:.3},{id:\`bulb\`,name:\`すりガラスの電球（3.4°）\`,infinite:!1,distance:1,extent:[X(3.4),X(3.4)],shape:\`disk\`,samples:1,temp:2700,power:1.3,ambient:.12,room:.35},{id:\`spot\`,name:\`LEDスポット（0.06°）\`,infinite:!1,distance:1.5,extent:[X(.06),X(.06)],shape:\`disk\`,samples:1,temp:4e3,led:!0,power:1.3,ambient:.08,room:.15},{id:\`desk\`,name:\`卓上の LED ライト（3°）\`,infinite:!1,distance:.4,extent:[X(3),X(3)],shape:\`disk\`,samples:1,temp:4e3,led:!0,power:1.5,ambient:.14,room:.3,elev:50},{id:\`tube\`,name:\`蛍光灯の直管（33°×0.75°）\`,infinite:!1,distance:2,extent:[X(33),X(.75)],shape:\`line\`,samples:8,temp:4500,power:1.3,ambient:.18,room:.5},{id:\`panel\`,name:\`天井のLEDパネル（17°）\`,infinite:!1,distance:2,extent:[X(17),X(17)],shape:\`rect\`,samples:9,temp:5e3,led:!0,power:1.3,ambient:.2,room:.55},{id:\`window\`,name:\`窓ぎわの光（10°）\`,infinite:!1,distance:1.5,extent:[X(10),X(10)],shape:\`rect\`,samples:9,temp:6e3,power:1.3,ambient:.1,room:.05},{id:\`studio\`,name:\`スタジオ（10°）\`,infinite:!1,distance:1.5,extent:[X(10),X(10)],shape:\`rect\`,samples:9,temp:5600,led:!0,power:1.3,ambient:.15,room:.6,scenery:\`studio\`},{id:\`room\`,name:\`部屋の明かり（5°）\`,infinite:!1,distance:1.8,extent:[X(5),X(5)],shape:\`disk\`,samples:9,temp:5e3,led:!0,power:1.25,ambient:.3,room:.72},{id:\`phone\`,name:\`スマホのライト（0.6°）\`,infinite:!1,distance:.3,extent:[X(.6),X(.6)],shape:\`disk\`,samples:1,temp:5500,led:!0,power:1.5,ambient:.15,room:.35,elev:2},{id:\`cloudy\`,name:\`曇り空（ほぼ全天）\`,infinite:!0,distance:0,extent:[.9,.9],shape:\`rect\`,samples:9,temp:6500,power:1,ambient:.45,room:.75}];function Le(e){let t=new Float32Array(64),[n,r]=e.extent,i=Math.max(1,Math.min(e.samples,32)),a;if(e.shape===\`line\`){for(let e=0;e<i;e++)t[e*2]=((e+.5)/i*2-1)*n,t[e*2+1]=0;a=[n/i,r]}else if(e.shape===\`rect\`||i>1){let e=Math.max(1,Math.floor(Math.sqrt(i)));i=e*e;for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a;t[o*2]=((a+.5)/e*2-1)*n,t[o*2+1]=((i+.5)/e*2-1)*r}a=[n/e,r/e]}else a=[n*Math.sqrt(3)/2,r*Math.sqrt(3)/2];return{pts:t,count:i,cell:a,jitter:[a[0]*2,a[1]*2]}}function Re(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.sin(n)*Math.sin(r),Math.sin(n)*Math.cos(r),Math.cos(n)]}var ze=\`#version 300 es
in vec2 aPos;
uniform mat4 uModel;
uniform mat4 uViewProj;
uniform vec2 uCardSize;
out vec2 vUv;
out vec3 vWorld;
void main() {
  vec4 w = uModel * vec4(aPos * uCardSize, 0.0, 1.0);
  vWorld = w.xyz;
  vUv = vec2(aPos.x + 0.5, 0.5 - aPos.y);
  gl_Position = uViewProj * w;
}
\`,Be=\`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
in vec2 vUv;
in vec3 vWorld;
out vec4 outColor;
uniform sampler2DArray uColor;
uniform sampler2DArray uMat;
uniform sampler2D uSpec;
uniform float uSpecMin;
uniform float uSpecMax;
uniform int uSpecN;
uniform mat3 uInvRot;
uniform mat3 uRoomRot;
uniform vec3 uCam;
uniform vec3 uLight;
uniform int uLightInfinite;
uniform vec2 uSamples[32];
uniform int uSampleCount;
uniform vec2 uJitter;
uniform float uLightExtent;
uniform vec2 uCell;
uniform sampler2D uSpecBlur;
uniform float uRoom;
const float HOLO_ENV_PER_ROOM = 1.0167;
const float HOLO_ROOM_MAX = 0.05;
uniform sampler2D uEnv;
uniform float uEnvOn;
uniform sampler2D uRelief;
uniform float uReliefOn;
uniform float uReliefDepth;
uniform float uReliefDiff;
uniform float uFilmOn;
uniform vec4 uFilm;
uniform float uFilmGain;
uniform float uNoGlare;
uniform float uEnvDiffGain;
uniform float uDirectDiffGain;
uniform float uSeeThrough;
uniform float uCoat;
uniform vec3 uLightRGB;
uniform float uAmbient;
uniform vec2 uW0;
uniform vec2 uCardSize;
uniform float uCorner;
uniform float uParallax;
uniform float uSigma;
uniform float uPeriodMin;
uniform float uPeriodMax;
uniform float uExposure;
uniform float uCoatGain;
uniform float uHoloGain;
uniform float uOver;
uniform float uCross;
uniform float uDark;
uniform int uLayerCount;
uniform float uDepth[8];
uniform int uKind[8];
uniform int uSlice[8];
uniform int uFrames[8];
uniform float uSpan[8];
uniform float uBlend[8];
uniform int uVolume;
uniform float uShift[8];
uniform float uOn[8];
uniform int uMatSlice[8];
uniform float uArtHolo[8];
uniform int uArtMap[8];
uniform int uCache[8];
uniform int uWinStart[8];
uniform float uImgAspect;
uniform float uViewDist;
uniform int uView;
uniform float uAngleOffset;
uniform float uPeriodScale;
uniform float uGrain;
uniform int uNoBlend;
uniform float uOrder2;
uniform float uBlaze;
uniform float uMultiplex;
uniform float uScratch;
uniform float uIrid;
uniform float uFilmNm;
uniform float uDefect;
uniform vec2 uDefectShift;
uniform float uHasHolo[8];
uniform sampler2DArray uDepthTex;
uniform int uDepthSlice[8];
uniform float uDepthRange[8];
uniform float uLayerScale[8];
uniform sampler2D uBack;
uniform sampler2DArray uFlowTex;
uniform int uFlowSlice[8];
uniform float uFlowRange;
uniform int uGridNX[8];
uniform float uSpanY[8];
uniform float uShiftY[8];
uniform int uLayerVolume[8];
uniform float uDcgNm[8];
uniform float uDcgNorm[8];
uniform float uVolOpaque[8];
uniform float uVolWide[8];
uniform float uVolHaze[8];
uniform float uVolGrain[8];
uniform float uVolGain[8];
uniform vec3 uVolWhite;
uniform int uTexAA;
uniform sampler2DArray uMatB;
uniform vec4 uDiffP[8];
uniform vec4 uDiffQ[8];
uniform vec3 uDiffHex[8];
uniform float uDiffSilver[8];
uniform float uDiffFlat[8];
uniform float uDiffWin[8];
uniform float uFoilRough[8];
uniform float uDiffEnv[8];
uniform int uSpinAA;
uniform float uDiffSpin[8];
uniform vec3 uDiffFoil[8];
uniform vec3 uDiffTint[8];
uniform mat3 uSynthInv;
uniform vec4 uLensR[8];
uniform vec4 uFloat[8];
uniform vec4 uGlowL[8];
uniform float uLit;
uniform float uGlowLevel;
uniform vec4 uLensP[8];
uniform float uPupil;
uniform int uOutP3;
uniform int uHdr;
uniform float uHdrMax;
uniform int uMatBSlice[8];
uniform mat3 uVolInv;
uniform vec3 uVolLam;
uniform float uVolBW;
uniform float uDcgBW;
uniform int uHasBack;
const float PI = 3.14159265;
vec3 spec(float nm) {
  float t = (nm - uSpecMin) / (uSpecMax - uSpecMin);
  if (t <= 0.0 || t >= 1.0) return vec3(0.0);
  float x = t * float(uSpecN - 1);
  int i = int(x);
  vec3 a = texelFetch(uSpec, ivec2(i, 0), 0).rgb;
  vec3 b = texelFetch(uSpec, ivec2(min(i + 1, uSpecN - 1), 0), 0).rgb;
  return mix(a, b, fract(x));
}
vec3 specBlur(float c, float width) {
  float u = (c - 300.0) / 600.0;
  if (u <= 0.0 || u >= 1.0) return vec3(0.0);
  float v = sqrt(clamp(width / 400.0, 0.0, 1.0));
  return texture(uSpecBlur, vec2(u, v)).rgb;
}
float gWin = 0.0;
float gratingE(vec2 w, float ang, vec2 dW1, vec2 dW2, float sig, out float uk, out float sk) {
  vec2 k = vec2(cos(ang), -sin(ang));
  vec2 g = vec2(-k.y, k.x);
  float along = dot(w, g);
  float s2 = sig * sig;
  float g1 = dot(dW1, g), g2 = dot(dW2, g);
  float sg2 = (g1 * g1 + g2 * g2 + uPupil * uPupil) / 3.0;
  uk = dot(w, k);
  sk = abs(dot(dW1, k)) + abs(dot(dW2, k)) + uPupil;
  if (gWin > 0.0) {
    float lim = gWin * abs(uk) / 0.70710678;
    float ed = 0.07 + sqrt(sg2);
    return (1.0 - smoothstep(lim - ed, lim + ed, abs(along))) * max(0.0, 1.0 + uBlaze * sign(uk));
  }
  return exp(-along * along / (s2 + sg2)) * sqrt(s2 / (s2 + sg2)) * max(0.0, 1.0 + uBlaze * sign(uk));
}
vec3 gratingColor(float uk, float sk, float dUm) {
  float l1 = dUm * 1000.0 * abs(uk);
  float b1 = dUm * 1000.0 * 2.0 * sk;
  return specBlur(l1, b1) + uOrder2 * specBlur(l1 * 0.5, b1 * 0.5);
}
vec3 gratingSig(vec2 w, float ang, float dUm, vec2 dW1, vec2 dW2, float sig) {
  float uk, sk;
  float e = gratingE(w, ang, dW1, dW2, sig, uk, sk);
  if (e < 0.002) return vec3(0.0);
  return e * gratingColor(uk, sk, dUm);
}
vec3 grating(vec2 w, float ang, float dUm, vec2 dW1, vec2 dW2) {
  return gratingSig(w, ang, dUm, dW1, dW2, uSigma);
}
const vec2 TAPS4[4] = vec2[4](vec2(0.125, 0.375), vec2(-0.375, 0.125), vec2(0.375, -0.125), vec2(-0.125, -0.375));
const float WIDE_SCALE[3] = float[3](1.0, 0.72, 1.8);
vec3 difCore(vec2 w, float ang, float d, float sig, float eta, bool synth, vec3 tgt, bool wide, vec2 dW1, vec2 dW2) {
  if (eta < 0.002) return vec3(0.0);
  vec3 p = vec3(1.0, 0.0, 0.0);
  if (synth) {
    vec3 q = max(uSynthInv * tgt, 0.0);
    p = q / max(q.x + q.y + q.z, 1e-6);
  }
  vec3 acc = vec3(0.0);
  int no = wide ? 3 : 1;
  for (int o = 0; o < 3; o++) {
    if (o >= no) break;
    float a = ang + (o == 0 ? 0.0 : (o == 1 ? -0.55 : 0.55));
    float uk, sk;
    float e = gratingE(w, a, dW1, dW2, sig, uk, sk);
    if (e < 0.002) continue;
    int ns = (wide && o == 0) ? 3 : 1;
    vec3 c = vec3(0.0);
    for (int s = 0; s < 3; s++) {
      if (s >= ns) break;
      float dd = d * WIDE_SCALE[s];
      if (synth) c += p.x * gratingColor(uk, sk, dd * (620.0 / 540.0)) + p.y * gratingColor(uk, sk, dd) + p.z * gratingColor(uk, sk, dd * (460.0 / 540.0));
      else c += gratingColor(uk, sk, dd);
    }
    acc += e * c;
  }
  return acc * (eta / (wide ? 5.0 : 1.0));
}
vec3 difTexel(vec2 w, vec4 mt, vec2 mbt, vec3 tgt, vec2 dW1, vec2 dW2) {
  int fl = int(mbt.g * 255.0 + 0.5) & 15;
  return difCore(w, mt.r * PI + uAngleOffset, mix(uPeriodMin, uPeriodMax, mt.g) * uPeriodScale, mix(0.02, 0.4, mbt.r), mt.b,
                 (fl & 1) != 0, tgt, (fl & 2) != 0, dW1, dW2);
}
float besselJ0(float x) { float q = x * x / 4.0; return 1.0 - q + q * q / 4.0 - q * q * q / 36.0 + q * q * q * q / 576.0 - q * q * q * q * q / 14400.0; }
float besselJ1(float x) { float q = x * x / 4.0; return x / 2.0 * (1.0 - q / 2.0 + q * q / 12.0 - q * q * q / 144.0 + q * q * q * q / 2880.0); }
float phaseFromEff(float e) {
  float t = sqrt(0.3386 * clamp(e, 0.0, 1.0));
  if (t <= 0.0) return 0.0;
  float x = min(1.8412, 2.0 * t);
  for (int k = 0; k < 4; k++) {
    float j1 = besselJ1(x), d = besselJ0(x) - j1 / max(x, 1e-4);
    x = clamp(x - (j1 - t) / max(d, 0.05), 0.0, 1.8412);
  }
  return x;
}
vec3 envRoom(vec3 R, float lod) {
  R = normalize(R);
  vec2 uv = vec2(atan(R.x, R.z) * 0.15915494 + 0.5, acos(clamp(R.y, -1.0, 1.0)) * 0.31830989);
  vec3 t = pow(textureLod(uEnv, uv, lod).rgb, vec3(2.2));
  t = min(t, vec3(0.985));
  return t / (1.0 - t);
}
vec3 envMirror(vec3 R, float lod) {
  if (uNoGlare < 0.5) return envRoom(R, lod);
  return min(envRoom(R, max(lod, 5.0)), vec3(0.6));
}
float roomEnv(vec3 R) {
  float ceil = smoothstep(0.10, 0.16, R.y);
  float wall = mix(0.04, 0.22, smoothstep(-0.7, 0.05, R.y));
  float b = mix(wall, 0.7, ceil);
  float tube = smoothstep(0.29, 0.32, R.y) * (1.0 - smoothstep(0.39, 0.42, R.y)) * (1.0 - smoothstep(0.6, 0.75, abs(R.x)));
  b = max(b, 1.8 * tube);
  float win = smoothstep(0.30, 0.35, R.x) * (1.0 - smoothstep(0.75, 0.80, R.x)) * smoothstep(-0.30, -0.25, R.y) * (1.0 - ceil);
  b = mix(b, 0.85, win);
  b *= 1.0 - 0.6 * exp(-(R.x * R.x + (R.y + 0.03) * (R.y + 0.03)) / 0.025);
  return b;
}
const float ENV_DIFF_FLOOR = 1.0;
const float ENV_DIFF_LAMP = 2.0;
vec3 envDiffract(vec3 V, mat3 TBN, float ang, float dUm, float sig, float win) {
  vec2 k = vec2(cos(ang), -sin(ang));
  vec2 g = vec2(-k.y, k.x);
  float vk = dot(V.xy, k), vg = dot(V.xy, g);
  vec3 acc = vec3(0.0), wsum = vec3(0.0);
  int nl = win > 0.0 ? 6 : 8;
  float dl = 280.0 / float(nl - 1);
  for (int j = 0; j < 8; j++) {
    if (j >= nl) break;
    float lam = 410.0 + dl * float(j);
    vec3 sc = max(spec(lam), vec3(0.0));
    wsum += sc;
    float sn = lam / (dUm * 1000.0);
    float scs = max(sc.r + sc.g + sc.b, 1e-4);
    float e = 0.0;
    float lim = win * sn / 0.70710678;
    for (int m = 0; m < 2; m++) {
      float lk = (m == 0 ? sn : -sn) - vk;
      for (int t = 0; t < 3; t++) {
        float og = float(t - 1) * (win > 0.0 ? 0.6 * lim : 0.7 * sig);
        float wt = win > 0.0 ? 0.3333 : (t == 1 ? 0.5 : 0.25);
        float lg = -vg + og;
        float r2 = lk * lk + lg * lg;
        if (r2 > 0.98) continue;
        vec3 Ld = vec3(lk * k + lg * g, sqrt(1.0 - r2));
        vec3 Rr = uRoomRot * (TBN * Ld);
        vec3 env = uEnvOn > 0.5 ? envRoom(Rr, win > 0.0 ? 3.5 : 2.5) : vec3(roomEnv(Rr));
        e += wt * max(dot(env, sc) / scs - ENV_DIFF_FLOOR, 0.0) * ENV_DIFF_LAMP;
      }
    }
    acc += sc * e;
  }
  return acc / max(wsum, vec3(1e-4));
}
float lobe(vec2 w, float s, vec2 dW1, vec2 dW2) {
  float s2 = s * s;
  float se = s2 + (dot(dW1, dW1) + dot(dW2, dW2) + 2.0 * uPupil * uPupil) / 3.0;
  return exp(-dot(w, w) / se) * (s2 / se);
}
vec4 floatTap(vec2 u, float sl) {
  if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) return vec4(0.0);
  return texture(uColor, vec3(u, sl));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float filmNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}
float filmBump(vec2 p) { return (filmNoise(p) + 0.5 * filmNoise(p * 2.03 + 17.1)) / 1.5; }
float invNorm(float u) {
  u = clamp(u, 1e-4, 1.0 - 1e-4);
  return log(u / (1.0 - u)) / 1.702;
}
void structShade(int st, vec2 w, vec3 L, vec3 V, vec4 mt, vec2 mbt, vec3 tgt, bool tint, vec2 uvL, float footMm,
                 vec2 dW1, vec2 dW2, out vec3 dif, out vec3 sp) {
  dif = vec3(0.0);
  sp = vec3(0.0);
  float sig = mix(0.02, 0.4, mbt.r);
  if (st == 1) {
    float d = mix(uPeriodMin, uPeriodMax, mt.g) * uPeriodScale;
    float a = mt.r * PI + uAngleOffset;
    dif = 0.5 * mt.b * (gratingSig(w, a, d, dW1, dW2, sig) + gratingSig(w, a + 0.5 * PI, d, dW1, dW2, sig));
    sp = uLightRGB * mt.a * 1.2 * lobe(w, 0.06, dW1, dW2);
  } else if (st == 2) {
    float Lam = mix(uPeriodMin, uPeriodMax, mt.g) * 1000.0;
    float n = mix(1.3, 2.3, mt.a);
    float ga = mt.r * PI + uAngleOffset;
    vec2 G = vec2(cos(ga), -sin(ga));
    float sinT = clamp(length(L.xy), 0.0, 1.0);
    float cp = sinT > 1e-4 ? dot(L.xy / sinT, G) : 1.0;
    float root = sqrt(max(n * n - sinT * sinT * (1.0 - cp * cp), 0.0));
    float lob = lobe(w, 0.1, dW1, dW2);
    dif = mt.b * lob * (specBlur(Lam * (root - sinT * cp), 30.0) + specBlur(Lam * (root + sinT * cp), 30.0));
    sp = uLightRGB * 0.08 * lob;
  } else if (st == 3) {
    vec2 s = (mt.rg - 0.5) * 2.0 * 0.8;
    vec2 wt = (L.z + V.z) * s;
    float spr = mix(0.005, 0.15, mt.a);
    sp = uLightRGB * (tint ? tgt : vec3(1.0)) * mt.b * 1.2 * lobe(w - wt, spr, dW1, dW2);
  } else if (st == 4) {
    float flake = mix(0.05, 0.6, mt.r);
    float d = mix(uPeriodMin, uPeriodMax, mt.g) * uPeriodScale;
    float wl = length(w);
    vec2 pm = uvL * uCardSize * 1000.0;
    float N = max(footMm * footMm / (flake * flake), 1.0);
    if (N < 2.0) {
      vec2 cell = floor(pm / flake);
      float a = hash12(cell + vec2(0.37, 1.91)) * PI;
      float dd = d * (0.88 + 0.24 * hash12(cell + vec2(5.1, 2.7)));
      dif = mt.b * gratingSig(w, a, dd, dW1, dW2, sig);
    } else {
      float r = sqrt(dot(dW1, dW1) + dot(dW2, dW2) + sig * sig + uPupil * uPupil);
      float p = wl > r ? 2.0 * asin(r / wl) / PI : 1.0;
      float lod = ceil(log2(max(footMm / flake, 1.0)));
      float cellMm = flake * exp2(lod);
      float Nc = (cellMm / flake) * (cellMm / flake);
      vec2 cell = floor(pm / cellMm);
      float ph = hash12(cell + vec2(lod * 1.7, 9.3));
      float bucket = floor((atan(w.y, w.x) / PI + 1.0) * 12.0 + ph);
      float u = hash12(cell + vec2(bucket * 7.31, lod * 3.17));
      float mu = Nc * p;
      float k = mu < 1.0 ? (u < 1.0 - pow(1.0 - p, Nc) ? 1.0 : 0.0)
                         : clamp(floor(mu + sqrt(mu * (1.0 - p)) * invNorm(u) + 0.5), 0.0, Nc);
      float lc = d * 1000.0 * wl;
      dif = mt.b * (k / Nc) * (specBlur(lc, lc * 0.24) + uOrder2 * specBlur(lc * 0.5, lc * 0.12));
    }
  }
}
float hueOf(vec3 c, float mx, float mn) {
  if (mx <= mn) return 0.0;
  float d = mx - mn;
  if (mx == c.r) return mod((c.g - c.b) / d + 6.0, 6.0) / 6.0;
  if (mx == c.g) return ((c.b - c.r) / d + 2.0) / 6.0;
  return ((c.r - c.g) / d + 4.0) / 6.0;
}
vec2 artGrating(vec3 c, vec2 uv, float fade) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
  float hue = hueOf(c, mx, mn);
  float k = min(1.0, sat * 2.5);
  float hueA = hue * PI;
  float lumA = (0.15 + lum * 0.7) * PI;
  float dA = hueA - lumA;
  dA -= PI * floor(dA / PI + 0.5);
  vec2 cell = floor(uv * vec2(440.0, 440.0 * uImgAspect) / 2.0);
  float ang = lumA + dA * k + (hash12(cell + vec2(911.0, 37.0)) - 0.5) * 0.2 * fade;
  float key = lum * 1.7 + hue * 0.6 + 0.13;
  return vec2(ang, 0.62 + 0.4 * fract(key));
}
vec3 hue2rgb(float h) {
  return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
}
float hueToWavelength(float h) {
  if (h < 1.0 / 12.0) return mix(640.0, 605.0, h * 12.0);
  if (h < 1.0 / 6.0) return mix(605.0, 578.0, (h - 1.0 / 12.0) * 12.0);
  if (h < 1.0 / 3.0) return mix(578.0, 530.0, (h - 1.0 / 6.0) * 6.0);
  if (h < 0.5) return mix(530.0, 492.0, (h - 1.0 / 3.0) * 6.0);
  if (h < 2.0 / 3.0) return mix(492.0, 462.0, (h - 0.5) * 6.0);
  if (h < 0.78) return mix(462.0, 440.0, (h - 2.0 / 3.0) / (0.78 - 2.0 / 3.0));
  if (h < 0.92) return mix(440.0, 420.0, (h - 0.78) / 0.14);
  if (h < 0.93) return mix(420.0, 645.0, (h - 0.92) / 0.01);
  return mix(645.0, 640.0, (h - 0.93) / 0.07);
}
vec2 artGratingDot(vec3 c, vec2 uv, vec2 wD) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
  float hue = hueOf(c, mx, mn);
  vec2 cell = floor(uv * vec2(440.0, 440.0 * uImgAspect));
  float w0len = length(wD);
  float lambda;
  if (hash12(cell + vec2(17.0, 5.0)) < min(1.0, sat * 2.5)) lambda = hueToWavelength(hue);
  else {
    float k = floor(hash12(cell + vec2(3.0, 29.0)) * 3.0);
    lambda = k < 1.0 ? 615.0 : (k < 2.0 ? 540.0 : 465.0);
  }
  float dev = asin(min(1.0, 0.08 * sqrt(-log(max(lum, 0.003))) / w0len));
  float sgn = hash12(cell + vec2(101.0, 7.0)) < 0.5 ? -1.0 : 1.0;
  return vec2(atan(-wD.y, wD.x) + sgn * dev, lambda / (1000.0 * w0len));
}
float frameSlot(int i, float f) {
  int fi = int(f);
  if (uCache[i] > 0) {
    fi = clamp(fi, uWinStart[i], uWinStart[i] + uCache[i] - 1);
    fi = fi - (fi / uCache[i]) * uCache[i];
  }
  return float(fi);
}
float braggShift(float cosA) {
  float s = sqrt(max(0.0, 1.0 - cosA * cosA)) / 1.5;
  return sqrt(max(0.0, 1.0 - s * s));
}
vec3 scratchAt(vec2 mm, float pxMm) {
  vec2 cell = floor(mm / 3.0);
  vec3 best = vec3(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      if (hash12(c + vec2(5.0, 1.0)) > 0.45) continue;
      vec2 center = (c + vec2(hash12(c + 11.0), hash12(c + 23.0))) * 3.0;
      float a = hash12(c + 37.0) * PI;
      vec2 dir = vec2(cos(a), sin(a));
      float half_ = 0.5 + 2.5 * hash12(c + 51.0);
      vec2 d = mm - center;
      float t = clamp(dot(d, dir), -half_, half_);
      float dist = length(d - dir * t);
      float cov = clamp(1.0 - dist / max(pxMm, 0.02), 0.0, 1.0) * 0.7;
      if (cov > best.x) best = vec3(cov, dir.x, -dir.y);
    }
  }
  return best;
}
float hashI(int x, int y) {
  uint h = uint(x) * 374761393u + uint(y) * 668265263u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  return float(h ^ (h >> 16u)) / 4294967296.0;
}
const float SPIN_SCALES[8] = float[8](1.0, 0.86, 1.12, 0.93, 1.2, 0.8, 1.06, 0.97);
vec3 spinSeg(float k, float k7, float key, float turn, float flip, vec2 ij) {
  float mid = ((k + 0.5 - k7 * 0.13) / 32.0 - 0.5) * 2.0 * PI;
  float per = (540.0 / (1000.0 * 0.70710678)) * SPIN_SCALES[int(mod(k + key, 8.0))];
  float ang = mid + turn;
  return vec3(flip > 0.5 ? -ang : ang, per, (ij.y * 1024.0 + ij.x) * 32.0 + mod(k, 32.0));
}
vec3 spinAtN(vec2 B, vec3 f, out float dc, out vec3 nb, out float edge) {
  vec2 ij, d;
  float turn = 0.0, flip = 0.0;
  if (f.x < 1.5) {
    float c = 440.0 / f.y;
    ij = floor(B / c);
    d = B - (ij + 0.5) * c;
    turn = (f.z > 0.5 && mod(ij.x + ij.y, 2.0) > 0.5) ? 0.5 * PI : 0.0;
  } else if (f.x < 2.5) {
    float c = f.y, rowH = c * 0.866;
    float j0 = floor(B.y / rowH + 0.5), bd = 1e9;
    ij = vec2(0.0); d = vec2(0.0);
    for (int dj = -1; dj <= 1; dj++) {
      float j = j0 + float(dj);
      float off = mod(j, 2.0) < 0.5 ? 0.0 : c * 0.5;
      float i0 = floor((B.x - off) / c + 0.5);
      for (int di = -1; di <= 1; di++) {
        vec2 cc = vec2((i0 + float(di)) * c + off, j * rowH);
        float dd = length(B - cc);
        if (dd < bd) { bd = dd; d = B - cc; ij = vec2(i0 + float(di), j); }
      }
    }
  } else {
    float R = f.y, rowH = R * 0.75;
    flip = f.z;
    vec2 P = vec2(B.x, flip > 0.5 ? 440.0 * uImgAspect - B.y : B.y);
    float j0 = floor(P.y / rowH);
    bool hit = false;
    ij = vec2(0.0, j0); d = vec2(P.x, P.y - j0 * rowH);
    for (int dj = 2; dj >= -1; dj--) {
      float j = j0 + float(dj);
      float off = mod(j, 2.0) < 0.5 ? 0.0 : R;
      float i = floor((P.x - off) / (2.0 * R) + 0.5);
      vec2 cc = vec2(i * 2.0 * R + off, j * rowH);
      if (!hit && length(P - cc) <= R) { hit = true; ij = vec2(i, j); d = P - cc; }
    }
    if (!hit) ij = vec2(-1e3, j0);
  }
  dc = length(d);
  if (dc < 1e-4) d = vec2(1e-4, 0.0);
  float key = ij.x < -999.0 ? ij.y : ij.x * 7.0 + ij.y * 13.0;
  float k7 = mod(key, 7.0);
  float sk = (atan(d.y, d.x) / (2.0 * PI) + 0.5) * 32.0 + k7 * 0.13;
  float k = floor(sk), fr = sk - k;
  edge = dc * sin(min(fr, 1.0 - fr) * (2.0 * PI / 32.0));
  nb = spinSeg(fr < 0.5 ? k - 1.0 : k + 1.0, k7, key, turn, flip, ij);
  return spinSeg(k, k7, key, turn, flip, ij);
}
vec3 spinAt(vec2 B, vec3 f, out float dc) {
  vec3 nb; float edge;
  return spinAtN(B, f, dc, nb, edge);
}
bool prismCell(vec2 uv, vec3 f, out vec2 p, out float size) {
  vec2 B = uv * vec2(440.0, 440.0 * uImgAspect);
  int mode = int(f.x + 0.5);
  p = vec2(0.0);
  size = 1.0;
  if (mode == 1) {
    float c = 440.0 / f.y;
    vec2 ij = floor(B / c);
    p = 2.0 * (B / c - ij - 0.5);
    p.y = -p.y;
    if (f.z > 0.5 && mod(ij.x + ij.y, 2.0) > 0.5) p = vec2(-p.y, p.x);
    size = c;
    return true;
  }
  if (mode == 2) {
    float c = f.y, rowH = c * 0.866;
    float j0 = floor(B.y / rowH + 0.5);
    float bd = 1e9;
    vec2 best = vec2(0.0);
    for (int dj = -1; dj <= 1; dj++) {
      float j = j0 + float(dj);
      float off = mod(j, 2.0) < 0.5 ? 0.0 : c * 0.5;
      float i0 = floor((B.x - off) / c + 0.5);
      for (int di = -1; di <= 1; di++) {
        vec2 cc = vec2((i0 + float(di)) * c + off, j * rowH);
        float d = length(B - cc);
        if (d < bd) { bd = d; best = B - cc; }
      }
    }
    p = best / (c * 0.5);
    p.y = -p.y;
    size = c;
    return true;
  }
  if (mode == 3) {
    float R = f.y, rowH = R * 0.75;
    float vy = f.z > 0.5 ? 440.0 * uImgAspect - B.y : B.y;
    float j0 = floor(vy / rowH);
    vec2 d = vec2(0.0, vy - j0 * rowH);
    for (int k = 0; k < 4; k++) {
      float j = j0 + 2.0 - float(k);
      float off = mod(j, 2.0) < 0.5 ? 0.0 : R;
      float i = floor((B.x - off) / (2.0 * R) + 0.5);
      vec2 dd = vec2(B.x - (i * 2.0 * R + off), vy - j * rowH);
      if (length(dd) <= R) { d = dd; break; }
    }
    p = d / R;
    if (f.z < 0.5) p.y = -p.y;
    size = 2.0 * R;
    return true;
  }
  if (mode == 4) {
    float c = f.y;
    vec2 cij = floor(B / c);
    for (int dj = -1; dj <= 1; dj++) for (int di = -1; di <= 1; di++) {
      int i = int(cij.x) + di, j = int(cij.y) + dj;
      vec2 b = vec2((float(i) + 0.25 + 0.5 * hashI(i, j)) * c, (float(j) + 0.25 + 0.5 * hashI(j + 31, i + 17)) * c);
      float r0 = c * (0.22 + 0.3 * hashI(i + 7, j + 3));
      vec2 dd = B - b;
      if (length(dd) < r0) { p = dd / r0; p.y = -p.y; size = 2.0 * r0; return true; }
    }
    return false;
  }
  return false;
}
void squareFoilResponse(vec2 p, vec2 w, float pixelSize, out vec2 silver, out vec3 fringe) {
  float distanceToCenter = length(p);
  vec2 n = p / max(distanceToCenter, 0.001);
  float oblique = length(w);
  vec2 axis = w / max(oblique, 0.001);
  float along = dot(axis, n);
  float across = dot(vec2(-axis.y, axis.x), n);
  float offset = abs(across + 0.09 * along * (1.0 - clamp(distanceToCenter, 0.0, 1.0)));
  float aa = clamp(pixelSize / max(distanceToCenter, 0.05), 0.025, 0.36);
  float core = 1.0 - smoothstep(0.14 - aa, 0.43 + aa, offset);
  float skirt = 1.0 - smoothstep(0.32 - aa, 0.94 + aa, offset);
  float visible = smoothstep(0.035, 0.23, oblique);
  float center = smoothstep(0.0, max(pixelSize, 0.11), distanceToCenter);
  float profile = mix(0.5, skirt, visible * center);
  float highlights = core * (0.78 + 0.22 * along) * visible * center;
  silver = vec2(profile, highlights);
  float band = smoothstep(0.24 - aa * 0.35, 0.34, offset) *
    (1.0 - smoothstep(0.54, 0.66 + aa * 0.35, offset));
  float nm = mix(462.0, 618.0, smoothstep(0.24, 0.66, offset)) + 36.0 * (oblique - 0.48);
  vec3 spectrum = max(specBlur(nm, 38.0 + 120.0 * uLightExtent), vec3(0.0));
  spectrum /= max(0.12, max(spectrum.r, max(spectrum.g, spectrum.b)));
  float luminance = dot(spectrum, vec3(0.2126, 0.7152, 0.0722));
  fringe = (spectrum - vec3(luminance)) * band * visible * center;
}
void main() {
  float foot = max(fwidth(vUv.x) * 440.0, fwidth(vUv.y) * 440.0 * uImgAspect);
  float grainFade = 1.0 - smoothstep(1.0, 2.5, foot);
  vec2 dUx = dFdx(vUv), dUy = dFdy(vUv);
  vec2 texWH = vec2(textureSize(uMat, 0).xy);
  float texFoot = max(length(dUx * texWH), length(dUy * texWH));
  int dTaps = (texFoot < 1.5 || uSampleCount > 2) ? 1 : 4;
  vec2 p = (vUv - 0.5) * uCardSize;
  vec2 q = abs(p) - (uCardSize * 0.5 - vec2(uCorner));
  if (length(max(q, 0.0)) > uCorner) discard;
  vec3 V = uInvRot * normalize(uCam - vWorld);
  vec3 Lw = uLightInfinite == 1 ? normalize(uLight) : normalize(uLight - vWorld);
  if (!gl_FrontFacing) {
    vec3 Lb = uInvRot * Lw;
    vec3 col = uHasBack == 1 ? pow(texture(uBack, vec2(1.0 - vUv.x, vUv.y), -0.8).rgb, vec3(2.2)) : vec3(0.015, 0.01, 0.025);
    vec2 wb = V.xy + Lb.xy;
    vec3 c = col * (uLightRGB * max(-Lb.z, 0.0) + vec3(uAmbient + uRoom * 0.15)) + uLightRGB * 0.04 * exp(-dot(wb, wb) / 0.02);
    c = vec3(1.0) - exp(-c * uExposure * uLit);
    outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  mat3 TBN = mat3(1.0);
  vec2 gRel = vec2(0.0);
  if (uReliefOn > 0.5) {
    vec2 ts = 1.0 / vec2(textureSize(uRelief, 0));
    float hx = texture(uRelief, vUv + vec2(ts.x, 0.0)).r - texture(uRelief, vUv - vec2(ts.x, 0.0)).r;
    float hy = texture(uRelief, vUv + vec2(0.0, ts.y)).r - texture(uRelief, vUv - vec2(0.0, ts.y)).r;
    vec2 mm2 = 2.0 * ts * uCardSize * 1000.0;
    gRel = vec2(-uReliefDepth * hx / mm2.x, uReliefDepth * hy / mm2.y);
    vec3 n = normalize(vec3(gRel * uReliefDiff, 1.0));
    vec3 t = normalize(vec3(n.z, 0.0, -n.x));
    TBN = mat3(t, cross(n, t), n);
  }
  mat3 toLocal = transpose(TBN);
  vec3 V0 = V;
  mat3 toFilm = mat3(1.0);
  if (uFilmOn > 0.5) {
    vec2 pm = (vUv - 0.5) * vec2(1.0, -1.0) * uCardSize * 1000.0;
    float R2 = dot(uCardSize * 500.0, uCardSize * 500.0);
    vec2 gF = 2.0 * uFilm.x * pm / R2;
    vec2 qm = pm / uFilm.z;
    float he = 0.02;
    float h0 = filmBump(qm), hx = filmBump(qm + vec2(he, 0.0)), hy = filmBump(qm + vec2(0.0, he));
    gF -= uFilm.y * vec2(hx - h0, hy - h0) / (he * uFilm.z) * vec2(1.0, -1.0);
    gF += gRel * uFilm.w;
    vec3 nF = normalize(vec3(gF, 1.0));
    vec3 tF = normalize(vec3(nF.z, 0.0, -nF.x));
    toFilm = transpose(mat3(tF, cross(nF, tF), nF));
  }
  V = toLocal * V;
  vec3 up = abs(Lw.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
  vec3 e1 = normalize(cross(up, Lw));
  vec3 e2 = cross(Lw, e1);
  vec2 jit = (vec2(hash12(vUv * 2048.0), hash12(vUv.yx * 2048.0 + 17.0)) - 0.5) * uJitter;
  vec2 dW1 = (toLocal * (uInvRot * e1)).xy * uCell.x;
  vec2 dW2 = (toLocal * (uInvRot * e2)).xy * uCell.y;
  vec2 mm = vec2(vUv.x * uCardSize.x, vUv.y * uCardSize.y) * 1000.0;
  vec3 scr = uScratch > 0.0 ? scratchAt(mm, foot * 0.125) : vec3(0.0);
  float blackDot = 0.0;
  if (uDefect > 0.0) {
    vec2 c = floor(mm / 1.5);
    if (hash12(c + vec2(71.0, 13.0)) < 0.06 * uDefect) {
      vec2 center = (c + vec2(hash12(c + 3.0), hash12(c + 9.0))) * 1.5;
      float r = 0.06 + 0.14 * hash12(c + 17.0);
      blackDot = clamp(1.0 - (length(mm - center) - r) / max(foot * 0.125, 0.02), 0.0, 1.0);
    }
  }
  vec2 shiftUv = uDefectShift / uCardSize * vec2(1.0, -1.0);
  float cosI = clamp(V.z, 0.05, 1.0);
  float cosT = sqrt(1.0 - (1.0 - cosI * cosI) / 2.25);
  vec2 cuv = (vUv - 0.5) * vec2(1.0, -1.0);
  vec2 bend = cuv * 0.30 + 0.008 * vec2(sin(vUv.y * 4.0 + 1.3), sin(vUv.x * 3.5 + 0.4));
  vec3 nFoil = normalize(vec3(bend, 1.0));
  vec3 Rroom = uRoomRot * (TBN * reflect(-V, nFoil));
  vec3 envFoil = uEnvOn > 0.5 ? envMirror(Rroom, 0.3) : vec3(uNoGlare > 0.5 ? min(roomEnv(Rroom), 0.6) : roomEnv(Rroom));
  float glare = 1.0 - uNoGlare;
  vec3 sum = vec3(0.0);
  vec3 emitSum = vec3(0.0);
  float opaSum = 0.0;
  vec3 envDifL[8] = vec3[8](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec2 spinGA[8], spinGB[8];
  float spinWB[8] = float[8](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  vec4 texMX[8]; vec2 texBX[8];
  float texWX[8] = float[8](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  float texKey[8] = float[8](-1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0);
  for (int s = 0; s < 32; s++) {
    if (s >= uSampleCount) break;
    vec2 o = uSamples[s];
    vec3 Lc = uInvRot * normalize(Lw + e1 * o.x + e2 * o.y);
    vec3 L = toLocal * Lc;
    vec2 w = V.xy + L.xy;
    vec2 og = o + jit;
    vec3 Lg = toLocal * (uInvRot * normalize(Lw + e1 * og.x + e2 * og.y));
    vec2 a = V.xy + Lg.xy - uW0;
    float diff = max(L.z, 0.0);
    vec3 acc = vec3(0.02);
    if ((uView > 0 && uView != 6 && (uView < 11 || uView == 13)) || uSeeThrough > 0.5) acc = vec3(0.0);
    float opa = 0.0;
    for (int i = 0; i < 8; i++) {
      if (i >= uLayerCount) break;
      if (uOn[i] < 0.5) continue;
      gWin = uDiffWin[i];
      vec2 par = uParallax * vec2(a.x / uCardSize.x, (uVolume == 1 || uLayerVolume[i] > 0) ? -a.y / uCardSize.y : 0.0);
      vec2 uv0 = vUv + shiftUv * uHasHolo[i];
      float dz = uDepth[i];
      vec2 uv = uv0 + dz * par;
      if (uDepthSlice[i] >= 0) {
        for (int it = 0; it < 2; it++) {
          float m = texture(uDepthTex, vec3(uv, float(uDepthSlice[i]))).r;
          dz = uDepth[i] + (m - 0.5) * uDepthRange[i];
          uv = uv0 + dz * par;
        }
      }
      uv = 0.5 + (uv - 0.5) / uLayerScale[i];
      uv = clamp(uv, vec2(0.0), vec2(1.0));
      float sl = float(uSlice[i]);
      if (uFloat[i].w > 0.5) {
        if (uView > 0 && uView != 6) continue;
        vec2 dLV = L.xy - V.xy;
        float g = exp(-dot(dLV, dLV) / (2.0 * uFloat[i].y * uFloat[i].y));
        if (g < 0.002) continue;
        float zmm = uFloat[i].x;
        vec2 tV = V.xy / max(V.z, 0.2), tL = L.xy / max(L.z, 0.2);
        vec2 offMm = zmm * tV + zmm * (tL - tV);
        vec2 cardMm = uCardSize * 1000.0;
        vec2 fUv = 0.5 + (uv0 + vec2(offMm.x / cardMm.x, -offMm.y / cardMm.y) - 0.5) / uLayerScale[i];
        float rMm = abs(zmm) * max(uCell.x, uCell.y);
        vec2 rUv = vec2(rMm / cardMm.x, rMm / cardMm.y) / uLayerScale[i];
        vec4 fc = vec4(0.0);
        if (rMm * 440.0 / cardMm.x < 0.5) {
          fc = floatTap(fUv, sl);
        } else {
          float rot = hash12(vUv * 977.0) * 6.2831853;
          for (int k = 0; k < 8; k++) {
            float ang = rot + float(k) * 2.3999632;
            float rad = sqrt((float(k) + 0.5) / 8.0);
            fc += floatTap(fUv + rUv * rad * vec2(cos(ang), sin(ang)), sl);
          }
          fc *= 0.125;
        }
        acc += pow(fc.rgb, vec3(2.2)) * fc.a * uLightRGB * g * uFloat[i].z;
        continue;
      }
      if (uGlowL[i].w > 0.5) {
        if (uView > 0) continue;
        float gsl = sl;
        if (uKind[i] == 1) {
          vec2 gpc = (vUv - 0.5) * uCardSize * vec2(1.0, -1.0);
          float gax = a.x + gpc.x / length(vec3(gpc, uViewDist));
          float gn = float(uFrames[i] - 1);
          gsl = sl + frameSlot(i, floor(clamp((gax - uShift[i]) / uSpan[i] * 0.5 + 0.5, 0.0, 1.0) * gn + 0.5));
        }
        vec4 gc = texture(uColor, vec3(uv, gsl));
        if (gc.a < 0.004) continue;
        vec3 gLin = pow(gc.rgb, vec3(2.2));
        vec3 pig = mix(vec3(0.80, 0.82, 0.74), gLin, 0.22);
        acc = mix(acc, pig * (uLightRGB * diff + uAmbient), gc.a * 0.5);
        emitSum += gLin * gc.a * uGlowLevel * uGlowL[i].x;
        continue;
      }
      if (uLensP[i].w > 0.5) {
        vec4 area = texture(uColor, vec3(uv, sl));
        if (area.a < 0.004) continue;
        vec2 off = uLensP[i].y * V.xy / max(V.z, 0.25);
        if (uLensP[i].z > 0.5) off = vec2(-off.y, off.x);
        vec2 pmm = vec2((uv.x - 0.5) * uCardSize.x, (0.5 - uv.y) * uCardSize.y) * 1000.0 + off;
        vec2 tt = fract(pmm / uLensP[i].x);
        vec4 ic = texture(uColor, vec3(uLensR[i].xy + vec2(tt.x, 1.0 - tt.y) * uLensR[i].zw, sl + 1.0));
        vec3 inkL = mix(pow(area.rgb, vec3(2.2)), pow(ic.rgb, vec3(2.2)), ic.a);
        vec3 sheen = uLightRGB * 0.12 * lobe(w, 0.35, dW1, dW2);
        vec3 surfL = inkL * (uLightRGB * diff + uAmbient) + sheen;
        if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) surfL = uView == 1 ? inkL : vec3(0.1);
        else if (uView == 6 || uView == 11) surfL = vec3(0.0);
        else if (uView == 12) surfL = sheen;
        acc = mix(acc, surfL, area.a);
        opa += area.a * (1.0 - opa);
        continue;
      }
      float ml = float(uMatSlice[i]);
      bool art = uMatSlice[i] < 0;
      vec4 col;
      vec4 mat = vec4(0.0);
      vec2 mUv = uv;
      float mSl = 0.0;
      float tpos = -1.0;
      vec2 pc = (vUv - 0.5) * uCardSize * vec2(1.0, -1.0);
      vec2 vPix = -pc / length(vec3(pc, uViewDist));
      vec2 wDesign = uW0 + vPix;
      vec2 af = a - vPix;
      if (uKind[i] == 0) {
        col = texture(uColor, vec3(uv, sl));
        if (!art) mat = texture(uMat, vec3(uv, ml));
      } else if (uKind[i] == 3) {
        int nx = max(uGridNX[i], 1);
        int ny = max(uFrames[i] / nx, 1);
        float tx = clamp((af.x - uShift[i]) / uSpan[i] * 0.5 + 0.5, 0.0, 1.0) * float(nx - 1);
        float ty = clamp((af.y - uShiftY[i]) / uSpanY[i] * 0.5 + 0.5, 0.0, 1.0) * float(ny - 1);
        float x0 = floor(tx), y0 = floor(ty);
        float x1 = min(x0 + 1.0, float(nx - 1)), y1 = min(y0 + 1.0, float(ny - 1));
        float fx = tx - x0, fy = ty - y0;
        if (uBlend[i] < 0.5) {
          fx = smoothstep(0.5 - uBlend[i], 0.5 + uBlend[i] + 1e-4, fx);
          fy = smoothstep(0.5 - uBlend[i], 0.5 + uBlend[i] + 1e-4, fy);
        }
        if (uNoBlend == 1) { fx = step(0.5, fx); fy = step(0.5, fy); }
        float nxf = float(nx);
        vec4 c00 = texture(uColor, vec3(uv, sl + y0 * nxf + x0));
        vec4 c10 = texture(uColor, vec3(uv, sl + y0 * nxf + x1));
        vec4 c01 = texture(uColor, vec3(uv, sl + y1 * nxf + x0));
        vec4 c11 = texture(uColor, vec3(uv, sl + y1 * nxf + x1));
        col = mix(mix(c00, c10, fx), mix(c01, c11, fx), fy);
        float xs = fx < 0.5 ? x0 : x1, ys = fy < 0.5 ? y0 : y1;
        tpos = (ys * nxf + xs) / max(float(uFrames[i] - 1), 1.0);
        if (!art) mat = texture(uMat, vec3(uv, ml + ys * nxf + xs));
        mSl = ys * nxf + xs;
        float cDx = uShift[i] + uSpan[i] * (nx > 1 ? 2.0 * xs / float(nx - 1) - 1.0 : 0.0);
        float cDy = uShiftY[i] + uSpanY[i] * (ny > 1 ? 2.0 * ys / float(ny - 1) - 1.0 : 0.0);
        wDesign = uW0 + vPix + vec2(cDx, cDy);
      } else {
        float n = float(uFrames[i] - 1);
        float c = uKind[i] == 1 ? af.x : af.y;
        float t = clamp((c - uShift[i]) / uSpan[i] * 0.5 + 0.5, 0.0, 1.0) * n;
        float f0 = floor(t);
        float f1 = min(f0 + 1.0, n);
        float fr = t - f0;
        float frRaw = fr;
        tpos = t / max(n, 1.0);
        if (uBlend[i] < 0.5) fr = smoothstep(0.5 - uBlend[i], 0.5 + uBlend[i] + 1e-4, fr);
        if (uNoBlend == 1) fr = step(0.5, fr);
        float s0 = frameSlot(i, f0);
        float s1 = frameSlot(i, f1);
        vec2 uvA = uv, uvB = uv;
        if (uFlowSlice[i] >= 0 && f1 > f0) {
          vec4 fl = texture(uFlowTex, vec3(uv, float(uFlowSlice[i]) + f0));
          vec2 Fv = (fl.rg - 0.5) * 2.0 * uFlowRange;
          vec2 Gv = (fl.ba - 0.5) * 2.0 * uFlowRange;
          uvA = uv - frRaw * Fv;
          uvB = uv - (1.0 - frRaw) * Gv;
          fr = frRaw;
        }
        col = mix(texture(uColor, vec3(uvA, sl + s0)), texture(uColor, vec3(uvB, sl + s1)), fr);
        float fsel = fr < 0.5 ? f0 : f1;
        float cD = uShift[i] + uSpan[i] * (n > 0.0 ? 2.0 * fsel / n - 1.0 : 0.0);
        wDesign = uW0 + vPix + (uKind[i] == 1 ? vec2(cD, 0.0) : vec2(0.0, cD));
        if (!art) mat = fr < 0.5 ? texture(uMat, vec3(uvA, ml + s0)) : texture(uMat, vec3(uvB, ml + s1));
        mSl = fr < 0.5 ? s0 : s1;
        mUv = fr < 0.5 ? uvA : uvB;
      }
      if (col.a < 0.004) continue;
      vec2 mb = uMatBSlice[i] >= 0 ? texture(uMatB, vec3(mUv, float(uMatBSlice[i]) + mSl)).rg : vec2(0.0);
      bool proc = uDiffP[i].x >= 0.0;
      vec4 matX = mat; vec2 mbX = mb; float wX = 0.0;
      float keyX = dot(mat, vec4(1.0, 3.0, 9.0, 27.0)) + dot(mb, vec2(81.0, 243.0));
      if (s > 0) {
        if (abs(keyX - texKey[i]) < 1e-3) { matX = texMX[i]; mbX = texBX[i]; wX = texWX[i]; }
      } else if (uTexAA == 1 && uMatBSlice[i] >= 0 && !proc && !art && uDiffSpin[i] < 0.5 && dTaps == 1 && ((int(mb.g * 255.0 + 0.5) >> 2) & 7) == 0) {
        vec2 cT = mUv * texWH;
        vec2 hT = vec2(0.5);
        vec2 kT = floor(cT + hT);
        vec2 wU = clamp((cT + hT - kT) / (2.0 * hT), 0.0, 1.0);
        ivec2 lim = ivec2(texWH) - 1;
        int la = int(ml + mSl + 0.5), lb = int(float(uMatBSlice[i]) + mSl + 0.5);
        float best = 0.0;
        for (int t = 0; t < 4; t++) {
          float wx = (t & 1) != 0 ? wU.x : 1.0 - wU.x;
          float wy = (t & 2) != 0 ? wU.y : 1.0 - wU.y;
          float wt = wx * wy;
          if (wt <= 0.0) continue;
          ivec2 q = clamp(ivec2(kT) - 1 + ivec2(t & 1, t >> 1), ivec2(0), lim);
          vec4 m2 = texelFetch(uMat, ivec3(q, la), 0);
          vec2 b2 = texelFetch(uMatB, ivec3(q, lb), 0).rg;
          vec4 dm = abs(m2 - mat); vec2 db = abs(b2 - mb);
          if (max(max(max(dm.r, dm.g), max(dm.b, dm.a)), max(db.r, db.g)) < 0.002) continue;
          if (((int(b2.g * 255.0 + 0.5) >> 2) & 7) != 0) continue;
          wX += wt;
          if (wt > best) { best = wt; matX = m2; mbX = b2; }
        }
        texMX[i] = matX; texBX[i] = mbX; texWX[i] = wX; texKey[i] = keyX;
      }
      vec3 ink = pow(col.rgb, vec3(2.2));
      float holo = art ? uArtHolo[i] : mix(mat.b, matX.b, wX);
      float foil = art ? 0.0 : mix(mat.a, matX.a, wX);
      float mplex = uKind[i] == 0 ? 1.0 : pow(float(uFrames[i]), -uMultiplex);
      float under = holo * (1.0 - uOver);
      float over = holo * uOver;
      vec3 inkLit = ink * (uLightRGB * diff + uAmbient);
      float ang = mat.r * PI;
      float dUm = mix(uPeriodMin, uPeriodMax, mat.g);
      bool spin = uDiffSpin[i] > 0.5 && !art;
      if (spin) {
        if (s == 0 && uSpinAA == 0) {
          float dc0;
          vec3 g0 = spinAt(uv * vec2(440.0, 440.0 * uImgAspect), uDiffFoil[i], dc0);
          spinGA[i] = g0.xy; spinGB[i] = g0.xy; spinWB[i] = 0.0;
        } else if (s == 0) {
          vec2 BS = vec2(440.0, 440.0 * uImgAspect);
          float dcA, dcT, edA, edT;
          vec3 nbA, nbT;
          vec3 gA = spinAtN(uv * BS, uDiffFoil[i], dcA, nbA, edA);
          float pxB = max(length(dUx * BS), length(dUy * BS));
          bool core = dcA < 8.0 * pxB;
          int nTap = core ? 8 : 4;
          vec3 gB = gA, gC = gA;
          float nB = 0.0, nC = 0.0, nT = 1.0;
          for (int t = 0; t < 8; t++) {
            if (t >= nTap) break;
            vec2 o = t < 4 ? TAPS4[t] : vec2(-TAPS4[t - 4].y, TAPS4[t - 4].x) * 0.7;
            vec3 g = spinAtN((uv + o.x * dUx + o.y * dUy) * BS, uDiffFoil[i], dcT, nbT, edT);
            nT += 1.0;
            if (abs(g.z - gA.z) > 0.5) {
              if (nB < 0.5) gB = g;
              nB += 1.0;
              if (abs(floor(g.z / 32.0) - floor(gA.z / 32.0)) > 0.5) { if (nC < 0.5) gC = g; nC += 1.0; }
            }
          }
          float wR = clamp(0.5 - edA / max(pxB, 1e-4), 0.0, 0.5);
          float wC = nC / nT;
          if (core) { spinGB[i] = gB.xy; spinWB[i] = nB / nT; }
          else if (wC > wR) { spinGB[i] = gC.xy; spinWB[i] = wC; }
          else { spinGB[i] = nbA.xy; spinWB[i] = wR; }
          spinGA[i] = gA.xy;
        }
        ang = spinGA[i].x;
        dUm = spinGA[i].y;
      }
      if (art && !proc) {
        vec2 g = uArtMap[i] == 1 ? artGratingDot(col.rgb, uv, wDesign) : artGrating(col.rgb, uv, grainFade);
        ang = g.x;
        dUm = g.y;
      }
      float procSig = 0.08;
      if (proc) {
        vec2 wd = wDesign - vPix * uDiffFlat[i] + uDiffQ[i].xy;
        ang = atan(-wd.y, wd.x) + (hash12(floor(uv * vec2(440.0, 440.0 * uImgAspect)) + vec2(101.0, 7.0)) - 0.5) * 0.06;
        dUm = (uDiffP[i].w > 0.0 ? uDiffP[i].w : 540.0) / (1000.0 * max(length(wd), 0.05));
        float lumS = max(col.r, max(col.g, col.b));
        holo = uDiffP[i].x * pow(clamp((lumS - 0.06) / 0.44, 0.0, 1.0), 0.8);
        foil = uDiffP[i].z;
        procSig = uDiffP[i].y;
      }
      ang += uAngleOffset + (hash12(floor(uv * vec2(440.0, 440.0 * uImgAspect) / 2.0) + vec2(3.0, 7.0)) - 0.5) * uGrain * grainFade;
      dUm *= uPeriodScale;
      if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) {
        vec3 m;
        if (uView == 1) m = ink;
        else if (uView == 2) m = vec3(holo);
        else if (uView == 3) m = holo > 0.01 ? hue2rgb(fract(ang / PI)) : vec3(0.15);
        else if (uView == 4) m = holo > 0.01 ? spec(dUm * 707.0) / max(0.001, max(spec(dUm * 707.0).r, max(spec(dUm * 707.0).g, spec(dUm * 707.0).b))) : vec3(0.15);
        else if (uView == 5) m = vec3(foil);
        else if (uView == 7) m = mix(vec3(0.1, 0.3, 1.0), vec3(1.0, 0.3, 0.1), clamp((dz + 2.5) / 5.0, 0.0, 1.0));
        else if (uView == 9) m = uMatBSlice[i] >= 0 ? vec3(mb.r) : (proc ? vec3((procSig - 0.02) / 0.38) : vec3(0.08, 0.08, 0.2));
        else if (uView == 10) { float pid = floor(mb.g * 255.0 / 32.0 + 0.01); m = pid > 0.5 ? hue2rgb(fract(pid * 0.137)) : vec3(0.12); }
        else if (uView == 13) {
          int ty = proc ? 0 : ((int(mb.g * 255.0 + 0.5) >> 2) & 7);
          m = uMatBSlice[i] < 0 && !proc ? vec3(0.05, 0.05, 0.2) : (ty == 1 ? vec3(0.35, 0.1, 0.45) : ty == 2 ? vec3(0.1, 0.7, 0.65) : ty == 3 ? vec3(0.95) : ty == 4 ? vec3(0.95, 0.75, 0.2) : vec3(0.5));
        }
        else m = tpos < 0.0 ? vec3(0.35) : hue2rgb(tpos * 0.8);
        acc = mix(acc, m, col.a);
        opa += col.a * (1.0 - opa);
        continue;
      }
      if (uMatBSlice[i] >= 0 || proc) {
        vec3 dif = vec3(0.0);
        vec3 sp = vec3(0.0);
        int mgv = int(mb.g * 255.0 + 0.5);
        int stype = proc ? 0 : ((mgv >> 2) & 7);
        if (stype != 0) {
          structShade(stype, w, L, V, mat, mb, ink, (mgv & 1) != 0, uv, foot * 0.125, dW1, dW2, dif, sp);
        } else if (proc) {
          dif = difCore(w, ang, dUm, procSig, holo, uDiffP[i].w <= 0.0, uDiffQ[i].w > 0.5 ? uDiffHex[i] : ink, uDiffQ[i].z > 0.5, dW1, dW2);
        } else if (spin) {
          int fl = int(mb.g * 255.0 + 0.5) & 15;
          float sg = mix(0.02, 0.4, mb.r);
          dif = difCore(w, ang, dUm, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2);
          if (spinWB[i] > 0.0)
            dif = mix(dif, difCore(w, spinGB[i].x + (ang - spinGA[i].x), spinGB[i].y * uPeriodScale, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2), spinWB[i]);
        } else if (dTaps == 1 || (int(mb.g * 255.0 + 0.5) & 3) != 0) {
          dif = difTexel(w, mat, mb, ink, dW1, dW2);
          if (wX > 0.0) dif = mix(dif, difTexel(w, matX, mbX, ink, dW1, dW2), wX);
        } else {
          float slB = float(uMatBSlice[i]) + mSl;
          for (int t = 0; t < 4; t++) {
            if (t >= dTaps) break;
            vec2 o = dTaps == 4 ? TAPS4[t] : (t == 0 ? vec2(0.25, 0.25) : vec2(-0.25, -0.25));
            vec2 tuv = mUv + o.x * dUx + o.y * dUy;
            dif += difTexel(w, texture(uMat, vec3(tuv, ml + mSl)), texture(uMatB, vec3(tuv, slB)).rg, ink, dW1, dW2);
          }
          dif /= float(dTaps);
        }
        dif *= uLightRGB.g * uHoloGain * mplex;
        vec3 envD = vec3(0.0);
        if (uDiffEnv[i] > 0.5 && stype == 0) {
          if (s == 0 && holo > 0.02) {
            float eAng = proc ? ang : mat.r * PI + uAngleOffset;
            float wE = spin ? spinWB[i] : wX;
            float eD = proc ? dUm : mix(uPeriodMin, uPeriodMax, mat.g) * uPeriodScale;
            float eSig = proc ? procSig : mix(0.02, 0.4, mb.r);
            if (spin) { eAng = ang; eD = dUm; }
            vec3 eAcc = vec3(0.0);
            for (int g = 0; g < 2; g++) {
              float wg = g == 0 ? 1.0 - wE : wE;
              if (wg <= 0.0) continue;
              float a = g == 0 ? eAng : (spin ? spinGB[i].x + (eAng - spinGA[i].x) : matX.r * PI + uAngleOffset);
              float dd = g == 0 ? eD : (spin ? spinGB[i].y * uPeriodScale : mix(uPeriodMin, uPeriodMax, matX.g) * uPeriodScale);
              float sgE = g == 0 || spin ? eSig : mix(0.02, 0.4, mbX.r);
              eAcc += wg * envDiffract(V, TBN, a, dd, sgE, uDiffWin[i]);
            }
            envDifL[i] = eAcc;
          }
          float envK = uDiffEnv[i] > 1.5 ? 0.3 + 0.6 * uRoom : uRoom * HOLO_ENV_PER_ROOM;
          envD = envDifL[i] * 0.3386 * holo * 0.9 * envK * uHoloGain * mplex * uEnvDiffGain;
        }
        vec3 roomSilver = uDiffEnv[i] > 1.5 ? (0.3 + 0.6 * uRoom) * 0.9 * envFoil : vec3(min(uRoom, HOLO_ROOM_MAX) * 0.85);
        float zeroD = uDiffSilver[i] > 0.5 ? pow(besselJ0(phaseFromEff(holo)), 2.0) : 1.0;
        if (stype == 0) sp = uLightRGB * foil * 1.2 * lobe(w, 0.06, dW1, dW2) * (uDiffSilver[i] > 1.5 ? 1.0 : zeroD) * glare;
        if (uFilmOn > 0.5 && uDiffSilver[i] > 1.5) sp = vec3(0.0);
        vec3 filmD = (stype == 1 || stype == 3 || uFilmOn > 0.5) ? vec3(0.0) : uLightRGB * 0.04 * lobe(w, 0.12, dW1, dW2) * glare + vec3(0.01 * uRoom);
        float hideD = 1.0 - clamp(dot(dif, vec3(0.3333)) * 1.5, 0.0, 0.85);
        vec3 silverD = vec3(0.0);
        if (stype == 0 && uDiffSilver[i] > 1.5) {
          silverD = uLightRGB * 0.055 * (1.0 - zeroD) * diff * hideD;
        } else if (stype == 0 && uDiffSilver[i] > 0.5) {
          silverD = (uLightRGB * (0.008 + 0.09 * (1.0 - zeroD)) * diff + roomSilver * zeroD) * foil * hideD;
        }
        vec2 cp;
        float csize;
        if (uDiffFoil[i].x > 0.5 && prismCell(uv, uDiffFoil[i], cp, csize)) {
          vec2 response;
          vec3 fringe;
          squareFoilResponse(cp, w, foot * 2.0 / csize, response, fringe);
          float focused = 1.0 - smoothstep(0.005, 0.048, uLightExtent);
          silverD = (roomSilver * mix(0.8, 1.15, response.x) * zeroD +
            uLightRGB * diff * (0.05 * zeroD + response.y * 0.12)) * foil;
          silverD *= 1.0 + fringe * mix(0.35, 0.27, focused);
        }
        if (uDiffEnv[i] > 0.5) dif *= uDirectDiffGain;
        vec3 surfD = dif + envD + sp + filmD + silverD;
        if (uView == 6) surfD = dif + envD;
        else if (uView == 11) surfD = vec3(dot(dif + envD, vec3(0.2126, 0.7152, 0.0722)));
        else if (uView == 12) surfD = sp;
        surfD *= 1.0 - blackDot * 0.92 * uHasHolo[i];
        if (uView == 0) surfD *= uDiffTint[i];
        acc = mix(acc, surfD, col.a);
        opa += col.a * (1.0 - opa);
        continue;
      }
      if (uLayerVolume[i] > 0) {
        vec3 L0 = vec3(0.0, 0.70710678, 0.70710678);
        vec3 Hn = normalize(L + V);
        float bc = braggShift(max(dot(L, Hn), 0.0)) / braggShift(max(dot(L0, Hn), 0.0));
        float aIll = acos(clamp(dot(L, L0), -1.0, 1.0));
        float sIll = uLayerVolume[i] == 2 ? 0.55 : 0.45;
        float bIll = exp(-aIll * aIll / (sIll * sIll));
        vec3 img;
        if (uLayerVolume[i] == 1) {
          vec3 q = uVolWide[i] > 0.5 ? ink * uVolWhite : max(uVolInv * ink, 0.0);
          img = q.x * specBlur(uVolLam.x * bc, uVolBW) + q.y * specBlur(uVolLam.y * bc, uVolBW) + q.z * specBlur(uVolLam.z * bc, uVolBW);
        } else {
          img = dot(ink, vec3(0.2126, 0.7152, 0.0722)) * specBlur(uDcgNm[i] * bc, uDcgBW) * uDcgNorm[i];
        }
        float vgr = 1.0 + uVolGrain[i] * grainFade * (hash12(floor(uv * vec2(550.0, 550.0 * uImgAspect)) + vec2(31.0, 57.0)) - 0.5) * 2.0;
        vec3 volLight = img * bIll * uLightRGB.g * uVolGain[i] * holo * mplex * vgr;
        vec3 vhaze = (0.6 * specBlur(455.0, 60.0) + 0.25 * specBlur(540.0, 80.0) + 0.15 * specBlur(620.0, 80.0)) * uLightRGB.g * uVolHaze[i] * diff * holo;
        volLight += vhaze;
        vec3 filmR = (uLightRGB * 0.04 * lobe(w, 0.1, dW1, dW2) * glare + vec3(0.02 * uRoom)) * col.a;
        if (uView == 6 || uView == 11 || uView == 12) opa += col.a * (1.0 - opa);
        if (uView == 6) { acc = mix(acc, volLight, col.a); continue; }
        if (uView == 11) { acc = mix(acc, vec3(dot(volLight, vec3(0.2126, 0.7152, 0.0722))), col.a); continue; }
        if (uView == 12) { acc = mix(acc, filmR, col.a); continue; }
        float hide = mix(0.12, 1.0, uVolOpaque[i]) * col.a;
        acc = acc * (1.0 - hide) + volLight * col.a + filmR + inkLit * (1.0 - holo) * col.a;
        opa += hide * (1.0 - opa);
        continue;
      }
      vec3 diffr = (grating(w, ang, dUm, dW1, dW2) + uCross * grating(w, ang + PI * 0.5, dUm * 0.9, dW1, dW2)) * uLightRGB.g * uHoloGain * mplex;
      float keep = (1.0 - uDark) * (1.0 - uDark);
      vec3 silver = (uLightRGB * 0.25 * diff + vec3(uRoom * 0.9)) * keep;
      vec3 holBase = uLightRGB * 0.35 * lobe(w, 0.035, dW1, dW2) * glare + silver;
      float s = clamp(dot(diffr, vec3(0.3333)) * 1.5, 0.0, 0.85);
      vec2 wF = w - bend * (V.z + L.z);
      float fr = uFoilRough[i];
      float coreW = mix(0.04, 0.12, fr), tailW = mix(0.14, 0.25, fr);
      vec3 envF = fr > 0.0 && uEnvOn > 0.5 ? envMirror(Rroom, 0.3 + 4.0 * fr) : envFoil;
      vec3 fo = uLightRGB * (((1.5 * 0.0016 / (coreW * coreW)) * lobe(wF, coreW, dW1, dW2) + (0.45 * 0.0196 / (tailW * tailW)) * lobe(wF, tailW, dW1, dW2)) * glare + 0.03 * diff) + (0.3 + 0.6 * uRoom) * envF;
      vec3 foTint = mix(ink, vec3(1.0), 0.45 * smoothstep(0.6, 1.8, dot(fo, vec3(0.2126, 0.7152, 0.0722))));
      float lum = dot(ink, vec3(0.2126, 0.7152, 0.0722));
      float overPrint = keep;
      vec3 overLight = diffr * mix(1.0, 0.15 + 1.1 * sqrt(lum), uDark);
      vec3 film = (uLightRGB * 0.05 * lobe(w, 0.15, dW1, dW2) * glare + vec3(0.01 * uRoom)) * holo * uDark;
      vec3 underRes = (holBase * (1.0 - s) + diffr) * ink;
      vec3 overRes = inkLit * overPrint * (1.0 - s) + overLight;
      float plain = max(1.0 - holo - foil, 0.0);
      vec3 surf = inkLit * plain + underRes * under + overRes * over + fo * foil * foTint + film;
      if (uIrid > 0.0 && over > 0.0) {
        vec3 tf = vec3(0.0);
        vec3 norm = vec3(0.0);
        float ciF = clamp(cosI, 0.0, 1.0);
        float rsF = (ciF - 1.5 * cosT) / (ciF + 1.5 * cosT), rpF = (1.5 * ciF - cosT) / (1.5 * ciF + cosT);
        rsF *= rsF; rpF *= rpF;
        float Fs = 4.0 * rsF / ((1.0 - rsF) * (1.0 - rsF)), Fp = 4.0 * rpF / ((1.0 - rpF) * (1.0 - rpF));
        for (int q = 0; q < 8; q++) {
          float lam = 400.0 + 40.0 * float(q);
          vec3 sc = spec(lam);
          float xf = 2.0 * PI * 1.5 * uFilmNm * cosT / lam;
          float dxf = xf * 40.0 / lam;
          float S = dxf < 1e-3 ? sin(xf) * sin(xf) : 0.5 - (sin(2.0 * xf + dxf) - sin(2.0 * xf - dxf)) / (4.0 * dxf);
          tf += sc * 0.5 * (Fs * S / (1.0 + Fs * S) + Fp * S / (1.0 + Fp * S));
          norm += sc;
        }
        tf /= max(dot(norm, vec3(0.3333)), 1e-4);
        vec3 tint = tf - vec3(dot(tf, vec3(0.3333))) * 0.6;
        surf += max(tint, 0.0) * (uLightRGB * 8.0 * lobe(w, 0.3, dW1, dW2) + vec3(uRoom * 4.0)) * uIrid * over;
      }
      surf *= 1.0 - blackDot * 0.92 * uHasHolo[i];
      if (uView == 6) surf = diffr * holo;
      else if (uView == 11) surf = vec3(dot(diffr * holo, vec3(0.2126, 0.7152, 0.0722)));
      else if (uView == 12) {
        float frV = uFoilRough[i], cwV = mix(0.04, 0.12, frV), twV = mix(0.14, 0.25, frV);
        surf = uLightRGB * (0.35 * lobe(w, 0.035, dW1, dW2) * under + ((1.5 * 0.0016 / (cwV * cwV)) * lobe(wF, cwV, dW1, dW2) + (0.45 * 0.0196 / (twV * twV)) * lobe(wF, twV, dW1, dW2)) * foil);
      }
      acc = mix(acc, surf, col.a);
      opa += col.a * (1.0 - opa);
    }
    if (uScratch > 0.0 && scr.x > 0.0 && (uView == 0 || uView == 6)) {
      float along = dot(w, scr.yz);
      acc += scr.x * uScratch * (uLightRGB * 1.5 * exp(-along * along / 0.0009) * smoothstep(0.0, 0.4, length(w)) + vec3(uRoom * 0.05));
    }
    if (uFilmOn > 0.5 && uView == 0) {
      vec3 Vf = toFilm * V0, Lf = toFilm * Lc;
      vec2 wf = Vf.xy + Lf.xy;
      vec2 fW1 = (toFilm * (uInvRot * e1)).xy * uCell.x, fW2 = (toFilm * (uInvRot * e2)).xy * uCell.y;
      float frF = uFilmGain * (0.04 + 0.96 * pow(1.0 - clamp(Vf.z, 0.0, 1.0), 5.0));
      vec3 Rf = uRoomRot * reflect(-V0, transpose(toFilm)[2]);
      vec3 envF = uEnvOn > 0.5 ? envMirror(Rf, 0.3) : vec3(uNoGlare > 0.5 ? min(roomEnv(Rf), 0.6) : roomEnv(Rf));
      acc += frF * (uLightRGB * 4.0 * lobe(wf, 0.06, fW1, fW2) * glare + uRoom * HOLO_ENV_PER_ROOM * envF);
    }
    float coat = uCoat > 1.5 ? texture(uRelief, vUv).g * uCoatGain : uCoat;
    if (coat > 0.004 && uView == 0) {
      float fr = coat * (0.04 + 0.96 * pow(1.0 - clamp(V.z, 0.0, 1.0), 5.0));
      acc += fr * (uLightRGB * 4.0 * lobe(w, 0.06, dW1, dW2) * glare + (0.3 + 0.6 * uRoom) * envFoil);
    }
    sum += acc;
    opaSum += opa;
    if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) break;
  }
  if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) {
    outColor = vec4(pow(sum, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  vec3 c = (sum * uLit + emitSum) / float(uSampleCount);
  if (uOutP3 == 1) c = mat3(0.8224621, 0.0331941, 0.0170827, 0.177538, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199) * c;
  c = max(c, 0.0);
  vec3 x = c * uExposure;
  float m = max(x.r, max(x.g, x.b));
  if (uHdr == 1) {
    float exm = 1.0 - exp(-max(m - 1.2, 0.0) / 2.0);
    float fm = (1.0 - exp(-m)) + (uHdrMax - 1.0) * exm * sqrt(exm);
    vec3 hh = m > 1e-6 ? x * (fm / m) : vec3(0.0);
    float s = max(1.0, fm);
    outColor = vec4(pow(hh / s, vec3(1.0 / 2.2)), 1.0 - 0.5 * (s - 1.0) / (uHdrMax - 1.0));
    return;
  }
  vec3 hp = m > 1e-6 ? x * ((1.0 - exp(-m)) / m) : vec3(0.0);
  c = mix(hp, vec3(1.0) - exp(-x), 0.35 * smoothstep(4.0, 16.0, m));
  if (uSeeThrough > 0.5) {
    vec3 g = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
    float a = clamp(opaSum / float(uSampleCount), 0.0, 1.0);
    a = max(a, max(g.r, max(g.g, g.b)));
    outColor = a > 1e-4 ? vec4(clamp(g / a, 0.0, 1.0), a) : vec4(0.0);
    return;
  }
  outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}
\`;function Ve(e,t,n){e.texParameteri(t,e.TEXTURE_MIN_FILTER,n),e.texParameteri(t,e.TEXTURE_MAG_FILTER,n),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}var He={power:1,ambient:null,angleOffset:0,periodScale:1,grain:0,noBlend:!1,view:0},Ue=t,We=.82,Ge=class{fitW=.86;gl;prog;u=new Map;colorTex;matTex;specTex;blurTex;depthTex;backTex;flowTex;matBTex;envTex;envOn=!1;noSpin=!1;reliefTex=null;last=null;hasBack=!1;backImg=null;envImg=null;scenTex=new Map;scenImg=new Map;specTemp=-1;p3=!1;hdr=!1;scene;slots=[];stat={gpuBytes:0,fullBytes:0,colorSlots:0,matSlots:0,uploads:0};cacheFrames=6;framePos=[];depthSlots=[];flowSlots=[];canvas;constructor(e,t){this.canvas=e;let n=e.getContext(\`webgl2\`,{antialias:!0,premultipliedAlpha:!1,alpha:!0});if(!n)throw Error(\`WebGL2 が使えません\`);this.gl=n,this.scene=t,this.initGL();let r=new URL(location.href).searchParams.get(\`cache\`);r&&(this.cacheFrames=Math.max(2,Number(r)||6)),this.upload(t)}initGL(){let e=this.gl;this.prog=Qe(e,ze,Be),e.useProgram(this.prog);let t=e.createVertexArray();e.bindVertexArray(t);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),e.STATIC_DRAW);let r=e.getAttribLocation(this.prog,\`aPos\`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0),this.colorTex=e.createTexture(),this.matTex=e.createTexture(),this.specTex=e.createTexture(),this.blurTex=e.createTexture(),this.depthTex=e.createTexture(),this.backTex=e.createTexture(),this.flowTex=e.createTexture(),this.matBTex=e.createTexture(),this.envTex=e.createTexture(),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,this.envTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.uniform1i(this.loc(\`uEnv\`),8),e.uniform1f(this.loc(\`uEnvOn\`),0)}restore(){this.u.clear(),this.reliefTex=null,this.specTemp=-1,this.initGL(),this.upload(this.scene),this.setBack(this.backImg),this.envImg&&this.setEnv(this.envImg);let e=[...this.scenImg];this.scenTex.clear();for(let[t,n]of e)this.setScenery(t,n);let t=this.p3;this.p3=!1,this.setColorSpace(t?\`display-p3\`:\`srgb\`)}maxCanvasSize(){let e=this.gl,t=e.getParameter(e.MAX_VIEWPORT_DIMS);return Math.min(t[0],t[1],e.getParameter(e.MAX_RENDERBUFFER_SIZE),8192)}get lost(){return this.gl.isContextLost()}loc(e){return this.u.has(e)||this.u.set(e,this.gl.getUniformLocation(this.prog,e)),this.u.get(e)}upload(r){let a=this.gl;if(a.isContextLost()){this.scene=r;return}if(r.layers.length>8)throw Error(\`層は 8 枚まで\`);this.scene=r,this.setRelief(r.relief??null,r.gloss??null),this.setFilm(r.film??null);let{width:o,height:s}=r,c=a.getParameter(a.MAX_TEXTURE_SIZE);if(o>c||s>c)throw Error(\`画像が大きすぎます（\${o}×\${s}。この端末は \${c} まで）\`);this.slots=[];let l=0,u=0,d=0,f=0;for(let e of r.layers){let t=e.frames.length,n=e.kind!==\`framesXY\`&&t>this.cacheFrames?this.cacheFrames:0,r=n||t,i=!e.art&&!e.diffProc&&!e.lens&&!e.float&&!e.glow,a=!!e.diffractive&&!e.diffProc;this.slots.push({colorBase:l,matBase:i?u:-1,matBBase:a?d:-1,cache:n,slotFrame:Array(r).fill(-1),winStart:0}),l+=r,i&&(u+=r),a&&(d+=r),f+=t*2}let p=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS);if(l>p||u>p)throw Error(\`絵の枚数が多すぎます（\${Math.max(l,u)} 枚。この端末は \${p} まで）\`);a.deleteTexture(this.colorTex),a.deleteTexture(this.matTex),this.colorTex=a.createTexture(),this.matTex=a.createTexture(),a.pixelStorei(a.UNPACK_ALIGNMENT,1);for(let[e,t,n,r]of[[this.colorTex,l,a.LINEAR,0],[this.matTex,Math.max(1,u),a.NEAREST,1]])a.activeTexture(a.TEXTURE0+r),a.bindTexture(a.TEXTURE_2D_ARRAY,e),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,o,s,t),Ve(a,a.TEXTURE_2D_ARRAY,n);a.deleteTexture(this.matBTex),this.matBTex=a.createTexture(),a.activeTexture(a.TEXTURE7),a.bindTexture(a.TEXTURE_2D_ARRAY,this.matBTex),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RG8,d>0?o:1,d>0?s:1,Math.max(1,d)),Ve(a,a.TEXTURE_2D_ARRAY,a.NEAREST),a.uniform1i(this.loc(\`uMatB\`),7),a.uniform1i(this.loc(\`uColor\`),0),a.uniform1i(this.loc(\`uMat\`),1),a.uniform1i(this.loc(\`uSpec\`),2),a.uniform1i(this.loc(\`uSpecBlur\`),3),a.uniform1i(this.loc(\`uDepthTex\`),4),a.uniform1i(this.loc(\`uBack\`),5),a.uniform1i(this.loc(\`uFlowTex\`),6);let m=[],g=0;for(let e of r.layers)m.push(e.flows?g:-1),g+=e.flows?.length??0;a.deleteTexture(this.flowTex),this.flowTex=a.createTexture(),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,this.flowTex);let[_,v]=r.flowSize??[1,1];g>0?(a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,_,v,g),r.layers.forEach((e,t)=>e.flows?.forEach((e,n)=>a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,m[t]+n,_,v,1,a.RGBA,a.UNSIGNED_BYTE,e)))):a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,1,1,1),Ve(a,a.TEXTURE_2D_ARRAY,a.LINEAR),this.flowSlots=m;let y=[],b=0;for(let e of r.layers)y.push(e.depthMap?b++:-1);a.deleteTexture(this.depthTex),this.depthTex=a.createTexture(),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D_ARRAY,this.depthTex),b>0?(a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.R8,o,s,b),r.layers.forEach((e,t)=>{e.depthMap&&a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,y[t],o,s,1,a.RED,a.UNSIGNED_BYTE,e.depthMap)})):a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.R8,1,1,1),Ve(a,a.TEXTURE_2D_ARRAY,a.LINEAR),this.depthSlots=y;let x=o*s*4,S=r.layers.reduce((e,t)=>e+(t.diffractive?t.frames.length:0),0);this.stat={gpuBytes:(l+u)*x+b*o*s+d*o*s*2,fullBytes:f*x+b*o*s+S*o*s*2,colorSlots:l,matSlots:u,uploads:0},r.layers.forEach((e,t)=>{this.slots[t].cache===0&&e.frames.forEach((e,n)=>this.putFrame(t,n,n))});let C=r.layers,w=(e,t)=>[...e,...Array(8-e.length).fill(t)];a.uniform1i(this.loc(\`uLayerCount\`),C.length),a.uniform1fv(this.loc(\`uDepth\`),w(C.map(e=>e.depth),0)),a.uniform1iv(this.loc(\`uKind\`),w(C.map(e=>({static:0,framesX:1,framesY:2,framesXY:3})[e.kind]),0)),a.uniform1iv(this.loc(\`uGridNX\`),w(C.map(e=>e.gridNX??1),1)),a.uniform1fv(this.loc(\`uSpanY\`),w(C.map(e=>e.spanY??1),1)),a.uniform1fv(this.loc(\`uShiftY\`),w(C.map(e=>e.shiftY??0),0)),a.uniform1iv(this.loc(\`uLayerVolume\`),w(C.map(e=>e.volume?e.volume.color===\`dcg\`?2:1:0),0)),a.uniform1fv(this.loc(\`uDcgNm\`),w(C.map(e=>e.volume?.nm??560),560)),a.uniform1fv(this.loc(\`uVolOpaque\`),w(C.map(e=>+!!e.volume?.opaque),0)),a.uniform1fv(this.loc(\`uVolWide\`),w(C.map(e=>+((e.volume?.gamut??\`wide\`)===\`wide\`)),0)),a.uniform1fv(this.loc(\`uVolHaze\`),w(C.map(e=>e.volume?.haze??0),0)),a.uniform1fv(this.loc(\`uVolGrain\`),w(C.map(e=>e.volume?.grain??0),0)),a.uniform1fv(this.loc(\`uVolGain\`),w(C.map(e=>e.volume?.gain??1.3),1.3)),a.uniform3f(this.loc(\`uVolLam\`),q[0],q[1],q[2]),a.uniform1f(this.loc(\`uVolBW\`),25),a.uniform1f(this.loc(\`uDcgBW\`),90),this.specTemp=-1,a.uniform1iv(this.loc(\`uSlice\`),w(this.slots.map(e=>e.colorBase),0)),a.uniform1iv(this.loc(\`uMatSlice\`),w(this.slots.map(e=>e.matBase),-1)),a.uniform1iv(this.loc(\`uCache\`),w(this.slots.map(e=>e.cache),0)),a.uniform1fv(this.loc(\`uArtHolo\`),w(C.map(e=>e.art?.holo??0),0)),a.uniform1iv(this.loc(\`uArtMap\`),w(C.map(e=>+(e.art?.map===\`dotmatrix\`)),0)),a.uniform1fv(this.loc(\`uHasHolo\`),w(C.map(e=>e.art||e.diffProc||e.frames[0].mat.some((e,t)=>t%4==2&&e>0)?1:0),0));{let e=new Float32Array(32).fill(-1),t=new Float32Array(32),n=new Float32Array(24),r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;C.forEach((a,o)=>{let s=a.diffProc;s&&(e.set([s.intensity,s.width,s.specular,s.lambda],o*4),t.set([i(\`horizontal\`,s.lightAt[0]),i(\`vertical\`,s.lightAt[1]),+!!s.wide,+!!s.hex],o*4),s.hex&&n.set(s.hex.map(r),o*3))}),a.uniform4fv(this.loc(\`uDiffP\`),e),a.uniform4fv(this.loc(\`uDiffQ\`),t),a.uniform3fv(this.loc(\`uDiffHex\`),n),a.uniform1fv(this.loc(\`uDiffSilver\`),w(C.map(e=>e.diffSilver?1:e.diffBlackHolo?2:0),0)),a.uniform1fv(this.loc(\`uDiffFlat\`),w(C.map(e=>+!!e.diffFlat),0)),a.uniform1fv(this.loc(\`uFoilRough\`),w(C.map(e=>e.foilRough??0),0)),a.uniform1fv(this.loc(\`uDiffEnv\`),w(C.map(e=>e.diffEnv?e.diffEnvSilver?2:1:0),0)),a.uniform1fv(this.loc(\`uDiffWin\`),w(C.map(e=>e.diffWin??0),0));{let e=new Float32Array(24);C.forEach((t,n)=>{t.diffFoil&&e.set(t.diffFoil,n*3)}),a.uniform3fv(this.loc(\`uDiffFoil\`),e)}a.uniform1fv(this.loc(\`uDiffSpin\`),w(C.map(e=>e.diffSpin&&!this.noSpin?1:0),0));{let e=new Float32Array(24).fill(1);C.forEach((t,n)=>{t.diffTint&&e.set(t.diffTint,n*3)}),a.uniform3fv(this.loc(\`uDiffTint\`),e)}}{let e=new Float32Array(32),t=new Float32Array(32);C.forEach((n,r)=>{n.lens&&(e.set(n.lens.rect,r*4),t.set([n.lens.pitchMm,n.lens.depthMm,+!!n.lens.ortho,1],r*4))}),a.uniform4fv(this.loc(\`uLensR\`),e),a.uniform4fv(this.loc(\`uLensP\`),t)}{let e=new Float32Array(32);C.forEach((t,n)=>{t.float&&e.set([t.float.depthMm,t.float.width,t.float.gain,1],n*4)}),a.uniform4fv(this.loc(\`uFloat\`),e)}{let e=new Float32Array(32);C.forEach((t,n)=>{t.glow&&e.set([t.glow.gain,0,0,1],n*4)}),a.uniform4fv(this.loc(\`uGlowL\`),e)}a.uniform1f(this.loc(\`uImgAspect\`),s/o),a.uniform1f(this.loc(\`uViewDist\`),t),a.uniform1f(this.loc(\`uPupil\`),n),a.uniform1iv(this.loc(\`uFrames\`),w(C.map(e=>e.frames.length),1)),a.uniform1fv(this.loc(\`uSpan\`),w(C.map(e=>e.span),1)),a.uniform1fv(this.loc(\`uBlend\`),w(C.map(e=>e.blend??(e.snap?.06:.12)),.12)),a.uniform1i(this.loc(\`uVolume\`),+(r.structure===\`volume\`)),a.uniform1iv(this.loc(\`uDepthSlice\`),w(this.depthSlots,-1)),a.uniform1iv(this.loc(\`uFlowSlice\`),w(this.flowSlots,-1)),a.uniform1iv(this.loc(\`uMatBSlice\`),w(this.slots.map(e=>e.matBBase),-1)),a.uniform1f(this.loc(\`uFlowRange\`),h),a.uniform1fv(this.loc(\`uDepthRange\`),w(C.map(e=>e.depthRange??0),0)),a.uniform1fv(this.loc(\`uLayerScale\`),w(C.map(e=>e.scale??1),1)),a.uniform1fv(this.loc(\`uShift\`),w(C.map(e=>e.shift??0),0)),a.uniform2f(this.loc(\`uCardSize\`),r.cardSize[0],r.cardSize[1]),a.uniform1f(this.loc(\`uCorner\`),r.corner),a.uniform2f(this.loc(\`uW0\`),r.w0[0],r.w0[1]),a.uniform1f(this.loc(\`uPeriodMin\`),e),a.uniform1f(this.loc(\`uPeriodMax\`),2),a.uniform1f(this.loc(\`uSpecMin\`),380),a.uniform1f(this.loc(\`uSpecMax\`),780),a.uniform1i(this.loc(\`uSpecN\`),512)}putFrame(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,o=this.slots[e],s=this.scene.layers[e].frames[t];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.colorTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.colorBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.color),o.matBase>=0&&(r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.mat)),o.matBBase>=0&&s.matB&&(r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matBTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBBase+n,i,a,1,r.RG,r.UNSIGNED_BYTE,s.matB)),o.slotFrame[n]=t}updateWindows(e){let t=this.gl,n=[];this.framePos=[],this.scene.layers.forEach((t,r)=>{let i=this.slots[r],a=t.frames.length,o=t.kind===\`framesY\`?e[1]:e[0],s=t.kind===\`static\`?-1:Math.max(0,Math.min(1,(o-(t.shift??0))/t.span*.5+.5))*(a-1);if(this.framePos.push(s),i.cache===0){n.push(0);return}let c=Ke(s,a,i.cache);for(let e=c;e<c+i.cache;e++){let t=e%i.cache;i.slotFrame[t]!==e&&(this.putFrame(r,e,t),this.stat.uploads++)}i.winStart=c,n.push(c)}),t.uniform1iv(this.loc(\`uWinStart\`),[...n,...Array(8-n.length).fill(0)])}stats(){return{...this.stat}}framePositions(){return[...this.framePos]}setSpectrum(e){let t=e.led?-e.temp:e.temp;if(t===this.specTemp)return;let n={temp:e.temp,led:!!e.led},r=this.gl;r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,this.specTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,512,1,0,r.RGBA,r.FLOAT,G(n,this.p3)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,this.blurTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,512,32,0,r.RGBA,r.FLOAT,ne(n,this.p3)),Ve(r,r.TEXTURE_2D,r.LINEAR),this.specTemp=t,r.uniformMatrix3fv(this.loc(\`uVolInv\`),!1,new Float32Array(se(ce,this.p3))),r.uniform3fv(this.loc(\`uVolWhite\`),le(this.p3)),r.uniformMatrix3fv(this.loc(\`uSynthInv\`),!1,new Float32Array(xe(this.p3))),r.uniform1i(this.loc(\`uOutP3\`),+!!this.p3);let i=this.scene.layers;r.uniform1fv(this.loc(\`uDcgNorm\`),[...i.map(e=>ue(e.volume?.nm??560,ce,this.p3)),...Array(8-i.length).fill(1)])}setColorSpace(e){let t=this.gl,n=e===\`display-p3\`&&\`drawingBufferColorSpace\`in t;return n?t.drawingBufferColorSpace=\`display-p3\`:\`drawingBufferColorSpace\`in t&&(t.drawingBufferColorSpace=\`srgb\`),n!==this.p3&&(this.p3=n,this.specTemp=-1),this.p3?\`display-p3\`:\`srgb\`}setHdr(e){this.hdr=e}resize(e){let t=this.canvas.getBoundingClientRect(),n=Math.max(1,Math.round(t.width*e)),r=Math.max(1,Math.round(t.height*e));(this.canvas.width!==n||this.canvas.height!==r)&&(this.canvas.width=n,this.canvas.height=r)}setBack(e){let t=this.gl;this.backImg=e,t.deleteTexture(this.backTex),this.backTex=t.createTexture(),this.hasBack=!!e,t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.backTex),e?t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength)):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([30,24,44,255])),Ve(t,t.TEXTURE_2D,t.LINEAR),e&&(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR))}setEnv(e){let t=this.gl;this.envImg=e,t.useProgram(this.prog),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envTex),e&&this.loadPanorama(e),this.envOn=!!e,t.uniform1f(this.loc(\`uEnvOn\`),+!!e)}get hasEnv(){return this.envOn}setScenery(e,t){let n=this.gl;if(!t){this.scenImg.delete(e);return}this.scenImg.set(e,t);let r=this.scenTex.get(e);r||(r=n.createTexture(),this.scenTex.set(e,r)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D,r),this.loadPanorama(t)}loadPanorama(e){let t=this.gl;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}setRelief(e,t=null){let n=this.gl;n.useProgram(this.prog),this.reliefTex&&n.deleteTexture(this.reliefTex),this.reliefTex=n.createTexture(),n.activeTexture(n.TEXTURE9),n.bindTexture(n.TEXTURE_2D,this.reliefTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=e??t;if(r){if(e&&t&&(e.width!==t.width||e.height!==t.height))throw Error(\`relief と gloss の画像の大きさが違います\`);let i=r.width*r.height;if(e?.fine){let a=new Float32Array(i*2);for(let n=0;n<i;n++)a[n*2]=(e.data[n*4]*256+e.data[n*4+1])/65535,a[n*2+1]=t?t.data[n*4]/255:0;n.texImage2D(n.TEXTURE_2D,0,n.RG16F,r.width,r.height,0,n.RG,n.FLOAT,a)}else{let a=new Uint8Array(i*2);for(let n=0;n<i;n++)a[n*2]=e?e.data[n*4]:0,a[n*2+1]=t?t.data[n*4]:0;n.texImage2D(n.TEXTURE_2D,0,n.RG8,r.width,r.height,0,n.RG,n.UNSIGNED_BYTE,a)}}else n.texImage2D(n.TEXTURE_2D,0,n.RG8,1,1,0,n.RG,n.UNSIGNED_BYTE,new Uint8Array([0,0]));Ve(n,n.TEXTURE_2D,n.LINEAR),n.uniform1i(this.loc(\`uRelief\`),9),n.uniform1f(this.loc(\`uReliefOn\`),+!!e),n.uniform1f(this.loc(\`uReliefDepth\`),e?e.depthMm:0),n.uniform1f(this.loc(\`uReliefDiff\`),e?.diffract??1),n.uniform1f(this.loc(\`uCoat\`),t?2:+!!e),n.uniform1f(this.loc(\`uCoatGain\`),t?.gain??1)}setFilm(e){let t=this.gl;t.useProgram(this.prog),t.uniform1f(this.loc(\`uFilmOn\`),+!!e),t.uniform4f(this.loc(\`uFilm\`),e?.warpMm??0,e?.rippleMm??0,e?.spacingMm??4,e?.relief??0),t.uniform1f(this.loc(\`uFilmGain\`),e?.gain??1)}viewHalfExtents(){let[e,t]=this.scene.cardSize,n=this.canvas.width/this.canvas.height,r=Math.max(t/2/We,e/2/this.fitW/n);return[r*n,r]}uvToPixel(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=Z(n.Rg,[(e-.5)*r,(.5-t)*i,0]),o=n.viewProj,s=o[0]*a[0]+o[4]*a[1]+o[8]*a[2]+o[12],c=o[1]*a[0]+o[5]*a[1]+o[9]*a[2]+o[13],l=o[3]*a[0]+o[7]*a[1]+o[11]*a[2]+o[15];return l<=0?null:[(s/l+1)/2*this.canvas.width,(c/l+1)/2*this.canvas.height]}pickUv(e,t){let n=this.last;if(!n)return null;let r=e/this.canvas.width*2-1,i=1-t/this.canvas.height*2,a=r/n.zoom+n.ox,o=i/n.zoom+n.oy,s=[a*n.aspect/n.f,o/n.f,-1],c=[0,0,Ue],l=Z(n.Rg,[0,0,1]),u=s[0]*l[0]+s[1]*l[1]+s[2]*l[2];if(Math.abs(u)<1e-9)return null;let d=-(c[0]*l[0]+c[1]*l[1]+c[2]*l[2])/u,f=[c[0]+d*s[0],c[1]+d*s[1],c[2]+d*s[2]],p=Z(Xe(n.Rg),f),[m,h]=this.scene.cardSize,g=p[0]/m+.5,_=.5-p[1]/h;return g>=0&&g<=1&&_>=0&&_<=1?[g,_]:null}vectorsAt(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=Z(n.Rg,[(e-.5)*r,(.5-t)*i,0]),o=e=>new Float32Array([e[0]-a[0],e[1]-a[1],e[2]-a[2]]),s=Z(n.inv,Ye(o(n.cam))),c=n.infinite?Ye(new Float32Array(n.light)):Ye(o(n.light)),l=Z(n.inv,c);return{V:[s[0],s[1],s[2]],L:[l[0],l[1],l[2]],w:[s[0]+l[0],s[1]+l[1]]}}readPixel(e,t){let n=new Uint8Array(4);return this.gl.readPixels(Math.round(e),Math.round(t),1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),[n[0],n[1],n[2],n[3]]}finish(){let e=new Uint8Array(4);this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e)}readPixels(){let e=this.gl,t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}draw(e){let t=this.gl,{width:n,height:r}=this.canvas;t.viewport(0,0,n,r),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT);let[i,a]=this.scene.cardSize,o=n/r,s=Ue/Math.max(a/2/We,i/2/this.fitW/o),c=new Float32Array([s/o,0,0,0,0,s,0,0,0,0,2.05/-1.95,-1,0,0,.2/-1.95-2.05/-1.95*Ue,Ue]),l=Math.max(1,e.zoom??1),[u,d]=e.pan??[0,0],f=u*s/(o*Ue),p=d*s/Ue,m=new Float32Array([l,0,0,0,0,l,0,0,0,0,1,0,-l*f,-l*p,0,1]),h=e.ar?e.ar.viewProj:Je(m,c),g=Ze(0,e.flip??0),_=e.ar?e.rot:qe(e.rot,g),v=e.ar?e.rot:e.geoRot?qe(e.geoRot,g):e.tiltGeometry?_:g,y=new Float32Array([v[0],v[1],v[2],0,v[3],v[4],v[5],0,v[6],v[7],v[8],0,0,0,0,1]),b=Xe(v),x=qe(v,Xe(_));t.uniform1i(this.loc(\`uHasBack\`),+!!this.hasBack),t.uniformMatrix4fv(this.loc(\`uViewProj\`),!1,h),t.uniform1f(this.loc(\`uCorner\`),e.square?0:this.scene.corner),t.uniformMatrix4fv(this.loc(\`uModel\`),!1,y),t.uniformMatrix3fv(this.loc(\`uInvRot\`),!1,b),t.uniformMatrix3fv(this.loc(\`uRoomRot\`),!1,e.ar?qe(e.ar.room,_):_);let S=e.ar?new Float32Array(e.ar.cam):Z(x,[0,0,Ue]);t.uniform3fv(this.loc(\`uCam\`),S);let C=e.light,w=C.scenery?this.scenTex.get(C.scenery):void 0;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envOn&&w?w:this.envTex);let T=e.lightDir,E=Z(x,C.infinite?T:[T[0]*C.distance,T[1]*C.distance,T[2]*C.distance]);t.uniform3fv(this.loc(\`uLight\`),E),this.last={viewProj:h,Rg:v,inv:b,cam:[S[0],S[1],S[2]],light:[E[0],E[1],E[2]],infinite:!!C.infinite,f:s,aspect:o,zoom:l,ox:f,oy:p};{let e=Z(b,Ye(S)),t=Z(b,Ye(E)),n=this.scene.w0;this.updateWindows([e[0]+t[0]-n[0],e[1]+t[1]-n[1]])}t.uniform1i(this.loc(\`uLightInfinite\`),+!!C.infinite);let D=Le(C);t.uniform2fv(this.loc(\`uSamples\`),D.pts),t.uniform1i(this.loc(\`uSampleCount\`),D.count),t.uniform2f(this.loc(\`uJitter\`),D.jitter[0],D.jitter[1]),t.uniform2f(this.loc(\`uCell\`),D.cell[0],D.cell[1]),t.uniform1f(this.loc(\`uLightExtent\`),Math.max(...e.light.extent));let O=e.tune??He,k=re({temp:C.temp,led:!!C.led}),A=C.power*O.power;t.uniform3f(this.loc(\`uLightRGB\`),k[0]*A,k[1]*A,k[2]*A),t.uniform1f(this.loc(\`uAmbient\`),O.ambient??C.ambient),t.uniform1f(this.loc(\`uRoom\`),O.room??C.room),t.uniform1f(this.loc(\`uLit\`),O.lit??1),t.uniform1f(this.loc(\`uGlowLevel\`),O.glowLevel??0),t.uniform1f(this.loc(\`uEnvDiffGain\`),C.envDiff??1),t.uniform1f(this.loc(\`uNoGlare\`),+!!O.noGlare),t.uniform1f(this.loc(\`uDirectDiffGain\`),C.directDiff??1),t.uniform1i(this.loc(\`uView\`),O.view),t.uniform1i(this.loc(\`uSpinAA\`),O.spinAA===!1?0:1),t.uniform1i(this.loc(\`uTexAA\`),O.texAA===!1?0:1),t.uniform1i(this.loc(\`uHdr\`),+!!this.hdr),t.uniform1f(this.loc(\`uSeeThrough\`),this.scene.seeThrough&&!this.hdr?1:0),t.uniform1f(this.loc(\`uHdrMax\`),4),t.uniform1f(this.loc(\`uAngleOffset\`),O.angleOffset*Math.PI/180),t.uniform1f(this.loc(\`uPeriodScale\`),O.periodScale),t.uniform1f(this.loc(\`uGrain\`),O.grain*Math.PI/180),t.uniform1i(this.loc(\`uNoBlend\`),+!!O.noBlend),t.uniform1f(this.loc(\`uOrder2\`),O.order2??.13333333333333333),t.uniform1f(this.loc(\`uBlaze\`),O.blaze??0),t.uniform1f(this.loc(\`uMultiplex\`),O.multiplex??0),t.uniform1f(this.loc(\`uScratch\`),O.scratch??0),t.uniform1f(this.loc(\`uIrid\`),O.iridescence??0),t.uniform1f(this.loc(\`uFilmNm\`),O.filmNm??420),t.uniform1f(this.loc(\`uDefect\`),O.defect??0);let j=ae(this.scene.title,O.defect??0);t.uniform2f(this.loc(\`uDefectShift\`),j[0],j[1]);let M=this.scene.layers.map((e,t)=>O.depths?.[t]??e.depth);t.uniform1fv(this.loc(\`uDepth\`),[...M,...Array(8-M.length).fill(0)]),this.setSpectrum(C),t.uniform1f(this.loc(\`uExposure\`),e.exposure),t.uniform1f(this.loc(\`uParallax\`),e.parallax),t.uniform1f(this.loc(\`uSigma\`),e.sigma),t.uniform1f(this.loc(\`uHoloGain\`),e.holoGain*(this.scene.look?.shine??1)),t.uniform1f(this.loc(\`uOver\`),e.over),t.uniform1f(this.loc(\`uCross\`),e.cross),t.uniform1f(this.loc(\`uDark\`),e.darkness);let N=this.scene.layers.map((t,n)=>e.layerOn[n]===!1?0:1);t.uniform1fv(this.loc(\`uOn\`),[...N,...Array(8-N.length).fill(0)]),t.drawArrays(t.TRIANGLE_STRIP,0,4)}};function Ke(e,t,n){return Math.max(0,Math.min(t-n,Math.floor(e)-Math.floor((n-1)/2)))}function qe(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function Je(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function Ye(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Xe(e){return new Float32Array([e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]])}function Z(e,t){return new Float32Array([e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]])}function Ze(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float32Array([i,0,-a,a*r,n,i*r,a*n,-r,i*n])}function Qe(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??\`シェーダーの翻訳に失敗\`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??\`シェーダーのリンクに失敗\`);return r}var $e=Math.PI/180;function et(e,t,n){let r=t*$e/2,i=n*$e/2,a=e*$e/2,o=Math.cos(r),s=Math.cos(i),c=Math.cos(a),l=Math.sin(r),u=Math.sin(i),d=Math.sin(a);return[o*s*c-l*u*d,l*s*c-o*u*d,o*u*c+l*s*d,o*s*d+l*u*c]}function tt(e,t){return[e[0]*t[0]-e[1]*t[1]-e[2]*t[2]-e[3]*t[3],e[0]*t[1]+e[1]*t[0]+e[2]*t[3]-e[3]*t[2],e[0]*t[2]-e[1]*t[3]+e[2]*t[0]+e[3]*t[1],e[0]*t[3]+e[1]*t[2]-e[2]*t[1]+e[3]*t[0]]}var nt=e=>[e[0],-e[1],-e[2],-e[3]];function rt(e){let t=Math.hypot(e[0],e[1],e[2],e[3])||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]}function it(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=t;if(r<0&&(r=-r,i=[-t[0],-t[1],-t[2],-t[3]]),r>.9995)return rt([e[0]+(i[0]-e[0])*n,e[1]+(i[1]-e[1])*n,e[2]+(i[2]-e[2])*n,e[3]+(i[3]-e[3])*n]);let a=Math.acos(r),o=Math.sin(a),s=Math.sin((1-n)*a)/o,c=Math.sin(n*a)/o;return[e[0]*s+i[0]*c,e[1]*s+i[1]*c,e[2]*s+i[2]*c,e[3]*s+i[3]*c]}function at(e){let t=-e*$e/2;return[Math.cos(t),0,0,Math.sin(t)]}function ot(e){let[t,n,r,i]=e;t<0&&(t=-t,n=-n,r=-r,i=-i);let a=2*Math.acos(Math.min(1,t)),o=Math.sqrt(Math.max(0,1-t*t));return o<1e-8?[n*2,r*2,i*2]:[n/o*a,r/o*a,i/o*a]}var st=class{base=null;lastT=0;last=null;recenter;dead;limit;constructor(e={}){this.recenter=e.recenterSec??4,this.dead=(e.deadbandDeg??.05)*$e,this.limit=(e.limitDeg??30)*$e}reset(){this.base=null,this.last=null}update(e,t,n,r,i){let a=tt(et(e,t,n),at(r));this.base||(this.base=a,this.lastT=i);let o=Math.max(0,Math.min(1,(i-this.lastT)/1e3));this.lastT=i,this.recenter>0&&o>0&&(this.base=it(this.base,a,1-Math.exp(-o/this.recenter)));let s=ot(tt(nt(this.base),a)),c={rx:Math.max(-this.limit,Math.min(this.limit,s[0])),ry:Math.max(-this.limit,Math.min(this.limit,s[1]))};return this.last&&Math.abs(c.rx-this.last.rx)<this.dead&&Math.abs(c.ry-this.last.ry)<this.dead?null:(this.last=c,c)}},ct={glow:0,angleOffset:0,periodScale:1,grain:0,noBlend:!1};function lt(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function ut(e,t){let n=await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer();return new Uint8Array(n)}async function dt([e,t,n]){let r=await ut(lt(n),new DecompressionStream(\`gzip\`));if(r.length!==e*t*4)throw Error(\`画像の大きさが合いません\`);return{width:e,height:t,data:new Uint8ClampedArray(r.buffer,r.byteOffset,r.byteLength)}}var ft=Math.PI/180,Q=30*ft,pt=35*ft,mt=(e,t,n)=>Math.min(n,Math.max(t,e)),$=e=>document.getElementById(e),ht=[{id:\`room\`,name:\`部屋\`},{id:\`window\`,name:\`窓ぎわ\`},{id:\`desk\`,name:\`卓上ライト\`},{id:\`sun\`,name:\`太陽\`},{id:\`studio\`,name:\`スタジオ\`},{id:\`phone\`,name:\`スマホのライト\`}];async function gt(){let e=$(\`msg\`),t=JSON.parse($(\`holo-data\`).textContent),n=new Map;for(let[e,r]of Object.entries(t.images))n.set(e,await dt(r));let r=Pe(je(t.card).card,n),i=$(\`view\`),a=$(\`stage\`),o=new Ge(i,r);matchMedia(\`(color-gamut: p3)\`).matches&&o.setColorSpace(\`display-p3\`);let c=0,l=0,u=$(\`flip\`);if(r.back&&(o.setBack(r.back),u.hidden=!1,u.addEventListener(\`click\`,()=>{c=c?0:Math.PI,u.textContent=c?\`表へ\`:\`裏返す\`})),t.env)try{o.setEnv(await createImageBitmap(new Blob([lt(t.env)],{type:\`image/png\`}),{colorSpaceConversion:\`none\`,premultiplyAlpha:\`none\`}))}catch{}for(let[e,n]of[[\`outdoor\`,t.envOut],[\`studio\`,t.envStudio]])if(n)try{o.setScenery(e,await createImageBitmap(new Blob([lt(n)],{type:\`image/png\`}),{colorSpaceConversion:\`none\`,premultiplyAlpha:\`none\`}))}catch{}let d={...ct,...t.look},f=$(\`glowView\`);f.style.opacity=d.glow>0?String(d.glow):\`0\`;let p=d.glow>0?Fe(i,f):()=>{},m=$(\`lightsBtn\`);m.hidden=!r.layers.some(e=>e.glow);let h=!1,g=1,_=0;m.addEventListener(\`click\`,()=>{h=!h,h&&(_=performance.now()),m.textContent=h?\`💡 電気をつける\`:\`🌙 電気を消す\`,a.classList.toggle(\`off\`,h),k=!0});let v=r.layers.map((e,t)=>d.layerOn?.[t]!==!1),y=d.depths&&d.depths.length===r.layers.length?d.depths:void 0,b=Ie.some(e=>e.id===d.light)?d.light:\`room\`,x=d.elev,S=d.ambient,C=d.room,w={rx:0,ry:0},T={rx:0,ry:0},E=!0,D=!1,O=!1,k=!0;i.addEventListener(\`webglcontextlost\`,e=>{e.preventDefault()}),i.addEventListener(\`webglcontextrestored\`,()=>{o.restore(),k=!0});let A=0,j={x:0,y:0,t:0},M={rx:0,ry:0},N=$(\`lights\`),P=ht.some(e=>e.id===b)?ht:[{id:b,name:Ie.find(e=>e.id===b).name.replace(/（.*$/,\`\`)},...ht],ee=()=>{for(let e of N.children)e.classList.toggle(\`on\`,e.dataset.id===b)};for(let e of P){let t=document.createElement(\`button\`);t.type=\`button\`,t.textContent=e.name,t.dataset.id=e.id,t.addEventListener(\`click\`,()=>{b=e.id;let t=Ie.find(t=>t.id===e.id);e.id===d.light?{elev:x,ambient:S,room:C}=d:(x=t.elev??45,S=t.ambient,C=t.room),ee(),k=!0}),N.append(t)}ee();let F=null;a.addEventListener(\`pointerdown\`,e=>{if(!(D||F!==null)){F=e.pointerId;try{a.setPointerCapture(e.pointerId)}catch{}O=!0,E=!1,j={x:e.clientX,y:e.clientY,t:performance.now()},M.rx=M.ry=0}}),a.addEventListener(\`pointermove\`,e=>{if(e.pointerId!==F)return;let t=a.getBoundingClientRect(),n=performance.now(),r=Math.max(1,n-j.t)/1e3,i=(e.clientY-j.y)/t.height*2.4*Q,o=(e.clientX-j.x)/t.width*2.4*pt;w={rx:mt(w.rx+i,-1.3*Q,1.3*Q),ry:mt(w.ry+o,-1.3*pt,1.3*pt)},M.rx=M.rx*.6+i/r*.4,M.ry=M.ry*.6+o/r*.4,j={x:e.clientX,y:e.clientY,t:n}});let I=e=>{e.pointerId===F&&(F=null,O=!1,performance.now()-j.t>80?M.rx=M.ry=0:(M.rx*=.6,M.ry*=.6))};a.addEventListener(\`pointerup\`,I),a.addEventListener(\`pointercancel\`,I),$(\`front\`).addEventListener(\`click\`,()=>{w={rx:0,ry:0},M.rx=M.ry=0,E=!1,L.reset()});let L=new st({recenterSec:4,deadbandDeg:.05,limitDeg:30}),R=$(\`sensor\`);typeof DeviceOrientationEvent<\`u\`&&matchMedia(\`(pointer: coarse)\`).matches||(R.hidden=!0),R.addEventListener(\`click\`,async()=>{if(D){D=!1,R.classList.remove(\`on\`),e.textContent=\`指で動かすと傾きます\`;return}if(!window.isSecureContext){e.textContent=\`このページの開き方では傾きセンサーが使えません。指で動かしてください\`;return}let t=DeviceOrientationEvent;if(typeof t.requestPermission==\`function\`)try{if(await t.requestPermission()!==\`granted\`){e.textContent=\`傾きセンサーが許可されませんでした\`;return}}catch{e.textContent=\`傾きセンサーが使えません\`;return}D=!0,E=!1,L.reset(),R.classList.add(\`on\`),e.textContent=\`今の持ち方を真ん中にしました\`;let n=z;setTimeout(()=>{D&&z===n&&(e.textContent=\`傾きセンサーの値が来ません。指で動かしてください\`)},1500)});let z=0;window.addEventListener(\`deviceorientation\`,e=>{if(!D||document.hidden||e.beta===null||e.gamma===null)return;z++;let t=screen.orientation?.angle??0,n=L.update(e.alpha??0,e.beta,e.gamma,t,performance.now());n&&(w={rx:mt(n.rx,-Q*1.3,Q*1.3),ry:mt(n.ry,-pt*1.3,pt*1.3)})});let B=s(r),V=performance.now(),H=\`\`,U=e=>{let t=Math.min(.1,(e-V)/1e3);if(V=e,!O&&Math.abs(M.rx)+Math.abs(M.ry)>.002){w={rx:mt(w.rx+M.rx*t,-1.3*Q,1.3*Q),ry:mt(w.ry+M.ry*t,-1.3*pt,1.3*pt)};let e=Math.exp(-t*7);M.rx*=e,M.ry*=e}if(E&&!D){let t=e/1e3;w={rx:4*ft*Math.sin(t*.9),ry:(B?18:9)*ft*Math.sin(t*(B?.6:.55)+1)}}let n=1-Math.exp(-t*9);T.rx+=(w.rx-T.rx)*n,T.ry+=(w.ry-T.ry)*n;let r=O||Math.abs(M.rx)+Math.abs(M.ry)>.05;if(A+=(+!!r-A)*(1-Math.exp(-t*(r?12:5))),Math.abs(+!!r-A)<.001&&(A=+!!r),l+=(c-l)*(1-Math.exp(-t*8)),Math.abs(c-l)<1e-4&&(l=c),o.lost){requestAnimationFrame(U);return}o.resize(Math.min(1.6,window.devicePixelRatio||1));{let e=h?.006:1;g+=(e-g)*(1-Math.exp(-t*(h?4:6))),Math.abs(e-g)<.002&&(g=e)}let a=(1-g)/.994*(1+(h?(e-_)/1e3:0)/4)**-1.2,s=[T.rx.toFixed(5),T.ry.toFixed(5),A.toFixed(4),l.toFixed(4),b,x,i.width,i.height,g.toFixed(3),a.toFixed(3)].join(\`|\`);if(s!==H||k){H=s,k=!1;let e=Ie.find(e=>e.id===b),t={power:d.power,ambient:S,room:C,angleOffset:d.angleOffset,periodScale:d.periodScale,grain:d.grain,noBlend:d.noBlend,view:0,spinAA:!0,noGlare:!!d.noGlare,...y?{depths:y}:{},order2:d.order2,blaze:d.blaze,multiplex:d.multiplex,scratch:d.scratch,iridescence:d.iridescence,filmNm:d.filmNm,defect:d.defect,lit:g,glowLevel:a};o.draw({rot:Ze(T.rx,T.ry),tiltGeometry:!d.flat,geoRot:d.flat&&A>0&&!D?Ze(T.rx*A,T.ry*A):void 0,square:d.flat,flip:l,light:e,lightDir:Re(x,d.azim),exposure:d.exposure,parallax:d.parallax,sigma:d.sigma,holoGain:d.holoGain,over:d.over,cross:d.cross,darkness:d.darkness,layerOn:v,tune:t}),Math.cos(l)>0?p():f.getContext(\`2d\`).clearRect(0,0,f.width,f.height)}requestAnimationFrame(U)};requestAnimationFrame(U)}gt().catch(e=>{let t=document.getElementById(\`msg\`);t&&(t.textContent=\`表示できません: \${e.message}\`)})})();`;export{e as default};