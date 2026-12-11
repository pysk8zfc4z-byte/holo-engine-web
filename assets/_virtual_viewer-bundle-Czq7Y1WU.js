var e=`(function(){var e=.2,t=.3,n=2/1e3/t,r=[0,Math.SQRT1_2,Math.SQRT1_2];function i(e,t){let n=t*Math.PI/180,[,i,a]=r;return e===\`horizontal\`?-(1+a)*Math.sin(n):Math.sin(n)+i*(Math.cos(n)-1)+a*Math.sin(n)}function a(e,n,r){let i=(e-.5)*r[0],a=(.5-n)*r[1],o=Math.hypot(i,a,t);return[-i/o,-a/o]}var o=class{color;mat;width;height;constructor(e,t){this.width=e,this.height=t,this.color=new Uint8Array(e*t*4),this.mat=new Uint8Array(e*t*4)}set(t,n,r,i,a,o,c){let l=t*4;this.color[l]=s(n[0]),this.color[l+1]=s(n[1]),this.color[l+2]=s(n[2]),this.color[l+3]=s(r);let u=i%Math.PI;u<0&&(u+=Math.PI),this.mat[l]=Math.round(u/Math.PI*255),this.mat[l+1]=s((a-e)/1.8),this.mat[l+2]=s(o),this.mat[l+3]=s(c)}frame(){return{color:this.color,mat:this.mat}}};function s(e){return Math.max(0,Math.min(255,Math.round(e*255)))}function c(e,t,n,r,i){let a=new Float32Array(r*i),o=t/r,s=n/i;for(let n=0;n<i;n++)for(let i=0;i<r;i++){let c=0,l=0,u=Math.floor(i*o),d=Math.max(u+1,Math.floor((i+1)*o)),f=Math.floor(n*s),p=Math.max(f+1,Math.floor((n+1)*s));for(let n=f;n<p;n++)for(let r=u;r<d;r++){let i=(n*t+r)*4,a=e[i+3]/255,o=(.2126*e[i]+.7152*e[i+1]+.0722*e[i+2])/255;c+=(o*.7+.3)*a,l++}a[n*r+i]=c/l}return l({w:r,h:i,v:a},1)}function l(e,t){let n=e.v;for(let r=0;r<2;r++){let r=new Float32Array(e.w*e.h),i=new Float32Array(e.w*e.h);for(let i=0;i<e.h;i++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let r=-t;r<=t;r++){let t=Math.min(e.w-1,Math.max(0,a+r));o+=n[i*e.w+t],s++}r[i*e.w+a]=o/s}for(let n=0;n<e.h;n++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let i=-t;i<=t;i++){let t=Math.min(e.h-1,Math.max(0,n+i));o+=r[t*e.w+a],s++}i[n*e.w+a]=o/s}n=i}return{w:e.w,h:e.h,v:n}}function u(e){let t=Math.max(1,Math.floor(e.w/2)),n=Math.max(1,Math.floor(e.h/2)),r=new Float32Array(t*n);for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=Math.min(e.w-1,n*2),o=Math.min(e.h-1,i*2),s=Math.min(e.w-1,a+1),c=Math.min(e.h-1,o+1);r[i*t+n]=(e.v[o*e.w+a]+e.v[o*e.w+s]+e.v[c*e.w+a]+e.v[c*e.w+s])/4}return{w:t,h:n,v:r}}function d(e,t,n){let r=Math.min(e.w-1.001,Math.max(0,t)),i=Math.min(e.h-1.001,Math.max(0,n)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*e.w+a;return(e.v[l]*(1-s)+e.v[l+1]*s)*(1-c)+(e.v[l+e.w]*(1-s)+e.v[l+e.w+1]*s)*c}function f(e,t,n,r){let i=new Float64Array((t+1)*(n+1));for(let r=0;r<n;r++){let n=0;for(let a=0;a<t;a++)n+=e[r*t+a],i[(r+1)*(t+1)+a+1]=i[r*(t+1)+a+1]+n}let a=new Float32Array(t*n);for(let e=0;e<n;e++){let o=Math.max(0,e-r),s=Math.min(n,e+r+1);for(let n=0;n<t;n++){let c=Math.max(0,n-r),l=Math.min(t,n+r+1);a[e*t+n]=i[s*(t+1)+l]-i[o*(t+1)+l]-i[s*(t+1)+c]+i[o*(t+1)+c]}}return a}function p(e,t,n={}){let r=n.levels??4,i=n.iterations??4,a=n.radius??3,o=[e],s=[t];for(let e=1;e<r;e++)o.push(u(o[e-1])),s.push(u(s[e-1]));let c=new Float32Array(o[r-1].w*o[r-1].h*2);for(let e=r-1;e>=0;e--){let t=o[e],n=s[e],{w:l,h:u}=t;if(e<r-1){let t=o[e+1],n=new Float32Array(l*u*2);for(let e=0;e<u;e++)for(let r=0;r<l;r++){let i=Math.min(t.w-1,Math.floor(r/2)),a=Math.min(t.h-1,Math.floor(e/2));n[(e*l+r)*2]=c[(a*t.w+i)*2]*2,n[(e*l+r)*2+1]=c[(a*t.w+i)*2+1]*2}c=n}for(let e=0;e<i;e++){let e=l*u,r=new Float32Array(e),i=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),p=new Float32Array(e);for(let e=0;e<u;e++)for(let a=0;a<l;a++){let u=e*l+a,f=c[u*2],m=c[u*2+1],h=d(n,a+f,e+m),g=(d(t,a+1,e)-d(t,a-1,e)+d(n,a+f+1,e+m)-d(n,a+f-1,e+m))/4,_=(d(t,a,e+1)-d(t,a,e-1)+d(n,a+f,e+m+1)-d(n,a+f,e+m-1))/4,v=h-t.v[u];r[u]=g*g,i[u]=g*_,o[u]=_*_,s[u]=g*v,p[u]=_*v}let m=f(r,l,u,a),h=f(i,l,u,a),g=f(o,l,u,a),_=f(s,l,u,a),v=f(p,l,u,a),y=new Float32Array(e*2);for(let t=0;t<e;t++){let e=m[t]+1e-4,n=h[t],r=g[t]+1e-4,i=e*r-n*n,a=0,o=0;i>1e-9&&(a=-(r*_[t]-n*v[t])/i,o=-(-n*_[t]+e*v[t])/i),a=Math.max(-2,Math.min(2,a)),o=Math.max(-2,Math.min(2,o)),y[t*2]=c[t*2]+a,y[t*2+1]=c[t*2+1]+o}let b=new Float32Array(e*2);for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=0,r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=Math.min(l-1,Math.max(0,t+o)),c=Math.min(u-1,Math.max(0,e+a));n+=y[(c*l+s)*2],r+=y[(c*l+s)*2+1],i++}b[(e*l+t)*2]=n/i,b[(e*l+t)*2+1]=r/i}c=b}}return c}var m=.25;function h(e,t,n,r){let i=new Uint8Array(n*r*4),a=(e,t)=>Math.max(0,Math.min(255,Math.round((e/t/(2*m)+.5)*255)));for(let o=0;o<n*r;o++)i[o*4]=a(e[o*2],n),i[o*4+1]=a(e[o*2+1],r),i[o*4+2]=a(t[o*2],n),i[o*4+3]=a(t[o*2+1],r);return i}var g=[\`kinematic\`,\`radial\`,\`glitter\`,\`linear\`,\`art\`,\`lens\`,\`concentric\`,\`colordots\`,\`burst\`,\`prism-square\`,\`prism-checker\`,\`prism-tri\`,\`prism-fan\`,\`prism-bubble\`,\`prism-cross\`,\`prism-star\`,\`prism-stripe\`,\`prism-crack\`,\`prism-sand\`,\`prism-rainbow\`,\`prism-fanrev\`,\`prism-bigfan\`,\`prism-bigtri\`,\`prism-grid\`,\`prism-flowv\`];function _(e){return g.includes(e)}function v(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function y(e,t,n,r=4){return(v(Math.floor(e/r)+911,Math.floor(t/r)+37)-.5)*n}var b=[[0,640],[1/12,605],[1/6,578],[1/3,530],[1/2,492],[2/3,462],[.78,440],[.92,420],[.93,645],[1,640]];function x(e){for(let t=1;t<b.length;t++){let[n,r]=b[t];if(e<=n){let[i,a]=b[t-1];return a+(r-a)*(e-i)/(n-i)}}return 640}var S=.08;function C(e,t,n,r,i,a,o=[0,Math.SQRT1_2]){let s=Math.hypot(o[0],o[1]),c=440/a,l=Math.max(e,t,n),u=Math.min(e,t,n),d=.2126*e+.7152*t+.0722*n,f=l>0?(l-u)/l:0,p=0;if(l>u){let r=l-u;p=l===e?((t-n)/r+6)%6:l===t?(n-e)/r+2:(e-t)/r+4,p/=6}let m=Math.floor(r*c),h=Math.floor(i*c),g=v(m+17,h+5)<Math.min(1,f*2.5)?x(p):[615,540,465][Math.floor(v(m+3,h+29)*3)%3],_=Math.asin(Math.min(1,S*Math.sqrt(-Math.log(Math.max(d,.003)))/s)),y=v(m+101,h+7)<.5?-1:1;return{angle:Math.atan2(-o[1],o[0])+y*_,period:g/(1e3*s)}}function w(e,t,n,r,i,a){let o=440/a,s=Math.max(e,t,n),c=Math.min(e,t,n),l=.2126*e+.7152*t+.0722*n,u=s>0?(s-c)/s:0,d=0;if(s>c){let r=s-c;d=s===e?((t-n)/r+6)%6:s===t?(n-e)/r+2:(e-t)/r+4,d/=6}let f=Math.min(1,u*2.5),p=d*Math.PI,m=(.15+l*.7)*Math.PI,h=p-m;h-=Math.PI*Math.round(h/Math.PI);let g=m+h*f+y(r*o,i*o,.2,2),_=l*1.7+d*.6+.13;return{angle:g,period:.62+.4*(_-Math.floor(_))}}var T={"prism-square":[1,9,0],"prism-grid":[1,16,0],"prism-checker":[1,9,1],"prism-tri":[2,40,0],"prism-bigtri":[2,80,0],"prism-fan":[3,30,0],"prism-fanrev":[3,30,1],"prism-bigfan":[3,60,0],"prism-bubble":[4,34,0],"prism-rainbow":[5,0,0],"prism-flowv":[5,0,0],"prism-sand":[5,0,0]},E=[1,.86,1.12,.93,1.2,.8,1.06,.97],D=540/(1e3*Math.SQRT1_2);function O(e,t,n,r){let i=Math.floor((Math.atan2(t,e)/(2*Math.PI)+.5)*32+(n%7+7)%7*.13);return{angle:((i+.5-(n%7+7)%7*.13)/32-.5)*2*Math.PI+r,period:D*E[((i+n)%8+8)%8]}}function k(e,t,n,r={}){let i=440/t,[a,o]=r.center??[.5,.42],s=a*t,c=o*n,l=Math.hypot(Math.max(s,t-s),Math.max(c,n-c))*i;switch(e){case\`kinematic\`:return(e,t)=>{let n=e*i,r=t*i,a=n*.025+r*.012,o=n*.06-r*.03,s=r*.09+2.2*Math.sin(a)+.8*Math.sin(o),c=2.2*.025*Math.cos(a)+.048*Math.cos(o),l=.09+2.2*.012*Math.cos(a)-.024*Math.cos(o),u=s*.5-Math.floor(s*.5)<.1;return{angle:Math.atan2(l,c)+y(n,r,.35),period:u?.98:.8}};case\`radial\`:return(e,t)=>{let n=(e-s)*i,r=(t-c)*i,a=Math.hypot(n,r);return{angle:Math.atan2(r,n)+y(e*i,t*i,.3),period:.65+.35*Math.min(1,a/l)}};case\`glitter\`:return(e,t)=>{let n=Math.floor(e*i/3),r=Math.floor(t*i/3);return{angle:v(n,r)*Math.PI,period:.6+.45*v(r+101,n+7)}};case\`linear\`:return(e,n)=>({angle:Math.PI/2+y(e*i,n*i,.12),period:.7+e/t*.3});case\`lens\`:case\`concentric\`:{let e=(r.radius??.2)*440;return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=Math.max(1,Math.hypot(r,a));return{angle:Math.atan2(a,r),period:Math.min(2,Math.max(.5,.85*e/o))}}}case\`burst\`:{let e=Array.from({length:97},(e,t)=>(t+(t>0&&t<96?(v(t,71)-.5)*.7:0))/96);return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=(Math.atan2(a,r)/(2*Math.PI)+1)%1,l=Math.floor(o*96);return o<e[l]?l=Math.max(0,l-1):l+1<=96&&o>=e[l+1]&&(l=Math.min(95,l+1)),{angle:Math.PI/2+(v(l,13)-.5)*2+y(t*i,n*i,.06),period:.6+.45*v(l,29)}}}case\`prism-square\`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return O(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0)}}case\`prism-checker\`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return O(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,((o+s)%2+2)%2==0?0:Math.PI/2)}}case\`prism-tri\`:case\`prism-bigtri\`:{let t=e===\`prism-bigtri\`?80:40,n=t*.866;return(e,r)=>{let a=e*i,o=r*i,s=1e9,c=0,l=0,u=0,d=Math.round(o/n);for(let e=d-1;e<=d+1;e++){let r=(e%2+2)%2==0?0:t/2,i=Math.round((a-r)/t);for(let d=-1;d<=1;d++){let f=(i+d)*t+r,p=e*n,m=Math.hypot(a-f,o-p);m<s&&(s=m,c=a-f,l=o-p,u=(i+d)*7+e*13)}}return O(c,l,u,0)}}case\`prism-fan\`:case\`prism-fanrev\`:case\`prism-bigfan\`:{let r=e===\`prism-bigfan\`?60:30,a=r*.75,o=e===\`prism-fanrev\`;return(e,s)=>{let c=e*i,l=o?440*n/t-s*i:s*i,u=Math.floor(l/a),d=(()=>{for(let e=u+2;e>=u-1;e--){let t=(e%2+2)%2==0?0:r,n=Math.round((c-t)/(2*r)),i=n*2*r+t,o=e*a;if(Math.hypot(c-i,l-o)<=r)return O(c-i,l-o,n*7+e*13,0)}return O(c,l-u*a,u,0)})();return o?{angle:-d.angle,period:d.period}:d}}case\`prism-bubble\`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/34),o=Math.floor(r/34);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,s=o+e,c=(i+.25+.5*v(i,s))*34,l=(s+.25+.5*v(s+31,i+17))*34,u=34*(.22+.3*v(i+7,s+3));if(Math.hypot(n-c,r-l)<u)return{angle:Math.PI/2+(v(i+13,s+29)-.5)*1.2,period:.62+.42*v(s+53,i+37)}}let s=Math.floor(n/3),c=Math.floor(r/3);return{angle:v(s,c)*Math.PI,period:.62+.4*v(c+101,s+7)}};case\`prism-cross\`:return(e,t)=>{let n=Math.floor(e*i/30),r=Math.floor(t*i/30),a=Math.abs(e*i/30-n-.5),o=Math.abs(t*i/30-r-.5),s=.2*(1-1.5*Math.max(a,o)),c=.68+.3*v(n+3,r+11);return o<s?{angle:Math.PI/2+(v(n+21,r+4)-.5)*.9,period:c}:a<s?{angle:Math.PI/2+(v(r+8,n+33)-.5)*.9,period:.68+.3*v(r+14,n+6)}:{angle:Math.PI/2+(((n+r)%2+2)%2==0?.5:-.5),period:.95}};case\`prism-star\`:return(e,t)=>{let n=Math.floor(e*i/32),r=Math.floor(t*i/32),a=e*i/32-n-.5,o=t*i/32-r-.5,s=Math.hypot(a,o),c=Math.PI/5,l=Math.atan2(o,a)+Math.PI/2+v(n,r)*1.2,u=Math.abs(((l+c)/(2*c)%1+1)%1*2*c-c);return s<.42*(.42*Math.sin(c)/(Math.cos(u)*.42*Math.sin(c)-Math.sin(u)*(.42*Math.cos(c)-1)))?{angle:Math.PI/2+(v(n+9,r)-.5)*.5,period:.66+.34*v(r+2,n+5)}:{angle:Math.PI/2+(v(n+41,r+13)-.5)*1.2,period:.9}};case\`prism-stripe\`:return(e,t)=>{let n=Math.floor((e*i+t*i)/14);return{angle:Math.PI/2+((n%2+2)%2==0?.35:-.35)+(v(n,3)-.5)*.4,period:.64+.4*v(n,17)}};case\`prism-crack\`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/30),o=Math.floor(r/30),s=1e9,c=0,l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,u=o+e,d=Math.hypot(n-(i+v(i,u))*30,r-(u+v(u+31,i+17))*30);d<s&&(s=d,c=i,l=u)}return{angle:Math.PI/2+(v(c+5,l+71)-.5)*1.3,period:.62+.42*v(l+19,c+23)}};case\`prism-grid\`:{let e=440/16;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return O(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0)}}case\`prism-flowv\`:return(e,t)=>{let n=(t*i*.5+e*i)/300;return{angle:.5*Math.sin(t*i/55+e*i/80)+y(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case\`prism-rainbow\`:return(e,t)=>{let n=(e*i*.5+t*i)/300;return{angle:Math.PI/2+.5*Math.sin(e*i/55+t*i/80)+y(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case\`prism-sand\`:return(e,t)=>{let n=Math.floor(e*i/1.5),r=Math.floor(t*i/1.5);return{angle:Math.PI/2+(v(n,r)-.5)*1.8,period:.6+.45*v(r+101,n+7)}};case\`colordots\`:{let e=((r.flow??0)+90)*Math.PI/180;return(t,n)=>{let r=Math.floor(t*i/2),a=Math.floor(n*i/2);return{angle:e+(v(r+7,a+3)-.5)*.24,period:.62+.4*v(a+41,r+13)}}}}}function A(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function j(e){return[1.056*A(e,599.8,37.9,31)+.362*A(e,442,16,26.7)-.065*A(e,501.1,20.4,26.2),.821*A(e,568.8,46.9,40.5)+.286*A(e,530.9,16.3,31.1),1.217*A(e,437,11.8,36)+.681*A(e,459,26,13.8)]}function M([e,t,n]){return[3.2406*e-1.5372*t-.4986*n,-.9689*e+1.8758*t+.0415*n,.0557*e-.204*t+1.057*n]}function N(e,t){let n=e*1e-9;return 3741771852e-25/(n**5*(Math.exp(.01438776877/(n*t))-1))}var P=(()=>{let e=0;for(let t=380;t<=780;t+=1)for(let n of M(j(t)))e=Math.max(e,n);return e})(),F=.6,I=e=>typeof e==\`number\`?{temp:e}:e;function L(e,t){let n=Math.max(0,Math.min(1,(t-3e3)/3500)),r=590-40*n,i=e<r?50:62;return(.4+1.4*n)*Math.exp(-.5*((e-450)/10)**2)+Math.exp(-.5*((e-r)/i)**2)}var R=new Map;function z(e){let t=I(e);if(!t.led)return W(t.temp);let n=R.get(t.temp);if(!n){let e=0,r=0,i=0;for(let n=380;n<=780;n+=2){let a=L(n,t.temp),[o,s,c]=j(n);e+=o*a,r+=s*a,i+=c*a}let a=M([e,r,i]).map(e=>Math.max(0,e)),o=Math.max(...a);n=[a[0]/o,a[1]/o,a[2]/o],R.set(t.temp,n)}return n}function B(e,t){if(!t.led){let n=(N(e,t.temp)/N(560,t.temp))**.4;return[n,n,n]}let n=L(e,t.temp)/L(560,t.temp),r=z(t);return[n/Math.max(r[0],.05)**F,n/Math.max(r[1],.05)**F,n/Math.max(r[2],.05)**F]}function V(e,t=!1){let n=new Float32Array(2048),r=I(e);for(let e=0;e<512;e++){let i=380+400*e/511,a=M(j(i)),o=B(i,r);for(let r=0;r<3;r++)n[e*4+r]=(t?a[r]:Math.max(0,a[r]))*o[r]/P;n[e*4+3]=1}return n}function H(e,t,n=!1){if(e<380||e>780)return[0,0,0];let r=M(j(e)),i=B(e,I(t)),a=(e,t)=>(n?e:Math.max(0,e))*i[t]/P;return[a(r[0],0),a(r[1],1),a(r[2],2)]}function U(e,t=!1){let n=1201,r=new Float64Array(3606);for(let i=0;i<n;i++){let n=H(i,e,t);for(let e=0;e<3;e++)r[(i+1)*3+e]=r[i*3+e]+n[e]}let i=(e,t)=>{let i=Math.max(0,Math.min(n,e)),a=Math.floor(i),o=i-a,s=r[a*3+t];return s+(r[Math.min(n,a+1)*3+t]-s)*o},a=new Float32Array(65536);for(let e=0;e<32;e++){let t=e/31,n=Math.max(1,400*t*t);for(let t=0;t<512;t++){let r=300+600*t/511,o=(e*512+t)*4;for(let e=0;e<3;e++)a[o+e]=(i(r+n/2+.5,e)-i(r-n/2+.5,e))/n;a[o+3]=1}}return a}function ee(e){let t=z(e);return[t[0]**.4,t[1]**.4,t[2]**.4]}function W(e){let t=0,n=0,r=0;for(let i=380;i<=780;i+=2){let a=N(i,e),[o,s,c]=j(i);t+=o*a,n+=s*a,r+=c*a}let i=M([t,n,r]).map(e=>Math.max(0,e)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}function G(e,t){let n=2166136261;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619)>>>0;let r=(n&65535)/65535*Math.PI*2,i=(.4+.6*((n>>>16)/65535))*.0015*t;return[Math.cos(r)*i,Math.sin(r)*i]}var K=[638,532,462];function te(e,t,n,r=!1){let i=[0,0,0],a=Math.max(1,Math.round(t));for(let o=0;o<a;o++){let s=H(e-t/2+(o+.5)*t/a,n,r);i[0]+=s[0]/a,i[1]+=s[1]/a,i[2]+=s[2]/a}return i}function ne(e){let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=-(i*l-o*s),f=i*c-a*s,p=t*u+n*d+r*f;return Math.abs(p)<1e-12?null:[u/p,(r*c-n*l)/p,(n*o-r*a)/p,d/p,(t*l-r*s)/p,(r*i-t*o)/p,f/p,(n*s-t*c)/p,(t*a-n*i)/p]}function re(e,t=!1){let n=K.map(n=>te(n,25,e,t));return ne([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}var ie=6500;function ae(e=!1){let t=re(ie,e);return[t[0]+t[3]+t[6],t[1]+t[4]+t[7],t[2]+t[5]+t[8]]}function oe(e,t,n=!1){let r=te(e,90,t,n);return 1/Math.max(1e-6,.2126*r[0]+.7152*r[1]+.0722*r[2])}var se=[\`direction\`,\`period\`,\`efficiency\`,\`width\`,\`specular\`,\`emission\`,\`height\`],ce=.02,le=[620,540,460],ue={grating:0,black:1,zero:2,mirror:3,glitter:4};function de(e,t,n){return(e>=0?e%7+1:0)<<5|(n&7)<<2|t&3}var fe=.8,pe=.05,me=1.3,he=.005,ge={};function _e(e=!1){let t=e?\`s\`:\`c\`;if(!ge[t]){let n=le.map(t=>te(t,8,6500,e));ge[t]=ne([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}return ge[t]}var ve=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function ye(e){let t=e.map(ve),n=_e(),r=[0,1,2].map(e=>Math.max(0,n[e]*t[0]+n[3+e]*t[1]+n[6+e]*t[2])),i=r[0]+r[1]+r[2];return i<=1e-6?null:[r[0]/i,r[1]/i,r[2]/i]}function be(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function xe(e,t){let n=[],r=e.width*e.height,i=Math.max(1,Math.floor(r/2e4));for(let t=0;t<r;t+=i)e.data[t*4+3]<128||n.push([e.data[t*4]/255,e.data[t*4+1]/255,e.data[t*4+2]/255]);if(n.length===0)return[[.5,.5,.5]];let a=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],o=[...n].sort((e,t)=>a(e)-a(t)),s=Array.from({length:t},(e,n)=>[...o[Math.floor((n+.5)/t*o.length)]]);for(let e=0;e<12;e++){let e=s.map(()=>[0,0,0,0]);for(let t of n){let n=0,r=1e9;s.forEach((e,i)=>{let a=(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2;a<r&&(r=a,n=i)});let i=e[n];i[0]+=t[0],i[1]+=t[1],i[2]+=t[2],i[3]++}s=s.map((t,n)=>e[n][3]>0?[e[n][0]/e[n][3],e[n][1]/e[n][3],e[n][2]/e[n][3]]:t)}return s.sort((e,t)=>a(t)-a(e))}function Se(e){let t=[620,580,540,500,470,440],n=e.length;return e.map((e,r)=>{let i=Math.max(...e),a=Math.min(...e),o=i>0?(i-a)/i:0,s=.2126*e[0]+.7152*e[1]+.0722*e[2],c=e[0]>=e[1]&&e[1]>=e[2]&&o>.08&&o<.55&&s>.55,l=n>1?-20+40*r/(n-1):0;return c?{match:r,color:\`art\`,lightAt:[0,0],wide:!0,width:.25,intensity:1}:{match:r,color:t[r%t.length],lightAt:[l,0],width:.08,intensity:1}})}function Ce(e){let t=e.maps??{};if(Object.values(t).some(e=>e!==void 0&&e!==\`\`)||e.parts&&e.parts.length)return null;let n=e.default??{};if(n.color===\`rainbow\`||n.structure&&n.structure!==\`grating\`)return null;let r=typeof n.color==\`string\`&&n.color!==\`art\`?be(n.color):null;return typeof n.color==\`string\`&&n.color!==\`art\`&&!r?null:{intensity:n.intensity??1,width:n.wide?Math.max(n.width??.25,.22):n.width??.08,specular:n.specular??0,lambda:typeof n.color==\`number\`?n.color:0,hex:r,wide:!!n.wide,lightAt:n.lightAt??[0,0]}}function we(e){let t=Math.max(e[0],e[1],e[2]);return Math.max(0,Math.min(1,(t-.06)/.44))**.8}var q=e=>Math.max(0,Math.min(255,Math.round(e*255)));function Te(t,n,r,o,s,c){let{W:l,H:u,cardSize:d,frameW:f}=c,p=new Uint8Array(l*u*4),m=new Uint8Array(l*u*2),h=new Uint8Array(n.data),g={color:\`art\`,lightAt:[0,0],intensity:1,width:.08,wide:!1,specular:0,...t.default},y=t.parts??(s?Se(s):[]),b=new Map;y.forEach((e,t)=>{if(typeof e.match==\`string\`){let n=be(e.match);n&&b.set(Math.round(n[0]*255)<<16|Math.round(n[1]*255)<<8|Math.round(n[2]*255),t)}});let x=[...b.entries()].map(([e,t])=>({r:e>>16,g:e>>8&255,b:e&255,j:t})),S=e=>{let t=b.get(e);if(t!==void 0)return t;let n=e>>16,r=e>>8&255,i=e&255,a=-1,o=3601;for(let e of x){let t=(n-e.r)**2+(r-e.g)**2+(i-e.b)**2;t<o&&(o=t,a=e.j)}return b.set(e,a),a},C=new Map;y.forEach((e,t)=>{typeof e.match==\`number\`&&C.set(e.match,t)});let w=new Map,T=(e,t)=>{if(!w.has(e)){let n=t.pattern&&_(t.pattern)&&t.pattern!==\`art\`?t.pattern:null;w.set(e,n?k(n,l,u,{center:t.center,flow:t.flow,radius:t.radius}):null)}return w.get(e)},E=y.map(e=>({...g,...e})),D=(e,t)=>e?e.data[t*4]/255:-1,O=[g,...E].some(e=>e.structure===\`mirror\`&&e.bar),A=new Map,j=(e,t)=>{if(o){let t=e*4;return o.data[t+3]>=128?S(o.data[t]<<16|o.data[t+1]<<8|o.data[t+2]):-1}if(s){let e=0,n=1e9;return s.forEach((r,i)=>{let a=(t[0]-r[0])**2+(t[1]-r[1])**2+(t[2]-r[2])**2;a<n&&(n=a,e=i)}),C.get(e)??-1}return-1};if(O)for(let e=0;e<l*u;e++){if(n.data[e*4+3]===0)continue;let t=j(e,[n.data[e*4]/255,n.data[e*4+1]/255,n.data[e*4+2]/255]),r=e%l,i=Math.floor(e/l),a=A.get(t)??[r,i,r,i];A.set(t,[Math.min(a[0],r),Math.min(a[1],i),Math.max(a[2],r),Math.max(a[3],i)])}let M=d[0]*1e3/l,N=r.height;for(let t=0;t<u;t++)for(let o=0;o<l;o++){let s=t*l+o;if(n.data[s*4+3]/255<=0)continue;let c=[n.data[s*4]/255,n.data[s*4+1]/255,n.data[s*4+2]/255],_=j(s,c),y=_>=0?E[_]:g,b=y.structure??\`grating\`;if(b!==\`grating\`){let n=s*4,i=0,c=0,g=y.intensity??1,v=0,x=0;if(b===\`black\`||b===\`zero\`){let n=a((o+.5)/l,(t+.5)/u,d),r=b===\`black\`?Math.atan2(-(f[1]+n[1]),f[0]+n[0]):(y.gratingAngle??0)*Math.PI/180;r%=Math.PI,r<0&&(r+=Math.PI);let s=y.period??(b===\`black\`?.25:.38);i=r/Math.PI,c=(s-e)/1.8,b===\`black\`?v=y.reflectance??.05:(g=y.intensity??.8,v=((y.nEff??1.8)-me)/.9999999999999998)}else if(b===\`mirror\`){let e=0,r=0;if(y.bar){let n=A.get(_)??[0,0,l-1,u-1],i=(n[0]+n[2])/2,a=(n[1]+n[3])/2,s=(y.bar.angle??0)*Math.PI/180,c=-Math.sin(s),f=Math.cos(s),p=(o-i)*M,m=-(t-a)*M,h=(p*c+m*f)/((y.bar.radius??.15)*d[0]*1e3);e=h*c,r=h*f}else if(N){let n=(e,t)=>N.data[(Math.min(u-1,Math.max(0,t))*l+Math.min(l-1,Math.max(0,e)))*4]/255*(y.relief??1),i=(n(o+1,t)-n(o-1,t))/(2*M),a=(n(o,t+1)-n(o,t-1))/(2*M);e=-i,r=a}if(i=.5+Math.max(-1,Math.min(1,e/fe))/2,c=.5+Math.max(-1,Math.min(1,r/fe))/2,g=y.reflectance??.9,v=((y.spread??.03)-he)/.145,y.color!==void 0&&y.color!==\`rainbow\`&&typeof y.color!=\`number\`){x|=1;let e=y.color===\`art\`?null:be(y.color);if(e)for(let t=0;t<3;t++)h[n+t]=Math.round(e[t]*255)}}else i=((y.flake??.25)-pe)/.5499999999999999,c=((y.period??.9)-e)/1.8;let S=D(r.efficiency,s);S>=0&&(g=S);let C=D(r.emission,s);C>=0&&(g*=C),p[n]=q(i),p[n+1]=q(c),p[n+2]=q(g),p[n+3]=q(v),m[s*2]=q(((y.width??.08)-ce)/.38),m[s*2+1]=de(_,x,ue[b]);continue}let x=a((o+.5)/l,(t+.5)/u,d),S=y.lightAt??[0,0],C=[f[0]+i(\`horizontal\`,S[0])+x[0],f[1]+i(\`vertical\`,S[1])+x[1]],w=Math.hypot(C[0],C[1]),O=Math.floor(o*440/l),k=Math.floor(t*440/l),P=v(O+101,k+7),F=Math.atan2(-C[1],C[0]),I=540,L=1,R=0,z=0,B=null,V=y.color===\`rainbow\`&&_>=0?T(_,y):y.color===\`rainbow\`&&y.pattern?T(-1,y):null;if(V){let e=V(o,t);if(F=e.angle,R=e.period,y.achromatic&&(B=ye([1,1,1]),B)){z|=1;for(let e=0;e<3;e++)h[s*4+e]=255}}else if(typeof y.color==\`number\`)I=y.color;else{let e=y.color===\`art\`||y.color===void 0?null:be(y.color);if(B=ye(e??c),B?z|=1:L=0,e)for(let t=0;t<3;t++)h[s*4+t]=Math.round(e[t]*255)}R||=I/(1e3*Math.max(.05,w)),y.wide&&(z|=2),F+=(P-.5)*.06;let H=(y.intensity??1)*we(c)*L,U=y.wide?Math.max(y.width??.25,.22):y.width??.08,ee=y.specular??0,W=D(r.direction,s);W>=0&&(F=W*Math.PI);let G=D(r.period,s);G>=0&&(R=e+G*1.8),(W>=0||G>=0)&&(z&=-2,B=null);let K=D(r.efficiency,s);K>=0&&(H=K);let te=D(r.width,s);te>=0&&(U=ce+te*.38);let ne=D(r.specular,s);ne>=0&&(ee=ne);let re=D(r.emission,s);re>=0&&(H*=re);let ie=F%Math.PI;ie<0&&(ie+=Math.PI);let ae=s*4;p[ae]=Math.round(ie/Math.PI*255),p[ae+1]=q((R-e)/1.8),p[ae+2]=q(H),p[ae+3]=q(ee),m[s*2]=q((U-ce)/.38),m[s*2+1]=de(_,z,ue.grating)}return{matA:p,matB:m,color:h}}function Ee(e){let t=parseInt(e.slice(1),16),n=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[n(t>>16&255)**2,n(t>>8&255)**2,n(t&255)**2]}function De(e){let t=[],n=e=>{throw Error(\`card.json: \${e}\`)};typeof e==\`object\`&&e||n(\`中身がオブジェクトではありません\`);let r=e;r.version!==1&&n(\`version は 1 だけ読めます（\${String(r.version)}）\`),r.structure!==void 0&&r.structure!==\`emboss\`&&r.structure!==\`volume\`&&n(\`structure は emboss か volume\`),r.renderMode!==void 0&&r.renderMode!==\`classic\`&&r.renderMode!==\`diffractive\`&&n(\`renderMode は classic か diffractive\`);let i=r.size;i&&Array.isArray(i.px)&&i.px.length===2||n(\`size.px（[幅, 高さ]）がありません\`);let[a,o]=i.px;if(a>0&&o>0||n(\`size.px が正しくありません\`),i.widthMm>0&&i.heightMm>0||n(\`size.widthMm / heightMm がありません\`),Array.isArray(r.layers)&&r.layers.length!==0||n(\`layers がありません\`),r.relief!==void 0){let e=r.relief;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`relief.map（高さの画像）がありません\`),e.depthMm!==void 0&&!(typeof e.depthMm==\`number\`&&e.depthMm>=0&&e.depthMm<=2)&&n(\`relief.depthMm は 0〜2（mm）\`)}if(r.gloss!==void 0){let e=r.gloss;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`gloss.map（ツヤの所の画像）がありません\`);let t=e.gain;t!==void 0&&!(typeof t==\`number\`&&t>=0&&t<=5)&&n(\`gloss.gain は 0〜5\`)}r.shine!==void 0&&!(typeof r.shine==\`number\`&&r.shine>=0&&r.shine<=5)&&n(\`shine は 0〜5\`);let s=r.layers;return s.length>8&&n(\`層は 8 枚までです（\${s.length} 枚）\`),s.forEach((e,r)=>{let i=\`layers[\${r}]「\${e.name??\`\`}」\`;if(!e.image&&!(Array.isArray(e.frames)&&e.frames.length>0)&&n(\`\${i}: image か frames が要ります\`),e.image&&e.frames&&t.push(\`\${i}: image と frames の両方があるので frames を使います\`),e.grid?(Array.isArray(e.grid)&&e.grid.length===2&&e.grid[0]>=1&&e.grid[1]>=1||n(\`\${i}: grid は [横の枚数, 縦の枚数]\`),e.frames&&e.frames.length===e.grid[0]*e.grid[1]||n(\`\${i}: grid \${e.grid?.join(\`×\`)} と frames の枚数（\${e.frames?.length??0}）が合いません\`)):e.frames&&e.frames.length>1&&e.switch!==\`horizontal\`&&e.switch!==\`vertical\`&&n(\`\${i}: frames には switch（horizontal / vertical）が要ります\`),e.structure!==void 0&&e.structure!==\`emboss\`&&e.structure!==\`volume\`&&n(\`\${i}: structure は emboss か volume\`),e.renderMode!==void 0&&e.renderMode!==\`classic\`&&e.renderMode!==\`diffractive\`&&n(\`\${i}: renderMode は classic か diffractive\`),e.holo&&(e.holo.mask||n(\`\${i}: holo.mask がありません\`),_(e.holo.pattern)||t.push(\`\${i}: 模様「\${e.holo.pattern}」はまだありません。glitter で代わりに描きます（使える模様: \${g.join(\`, \`)}）\`)),e.foil&&!e.foil.mask&&n(\`\${i}: foil.mask がありません\`),e.lens){let t=e.lens;e.image||n(\`\${i}: lens には image（レンズの範囲）が要ります\`),t.icon||n(\`\${i}: lens.icon（小さな絵）がありません\`),Array.isArray(t.iconRect)&&t.iconRect.length===4&&t.iconRect[2]>0&&t.iconRect[3]>0||n(\`\${i}: lens.iconRect は [x, y, 幅, 高さ]（px）\`),t.pitch>0||n(\`\${i}: lens.pitch（絵の並びの間隔 mm）は 0 より大きく\`),typeof t.depth!=\`number\`&&n(\`\${i}: lens.depth（見かけの奥行き mm）は数\`)}if(e.float){e.image||n(\`\${i}: float には image（浮かぶ絵）が要ります\`);for(let t of[\`depth\`,\`width\`,\`gain\`])e.float[t]!==void 0&&typeof e.float[t]!=\`number\`&&n(\`\${i}: float.\${t} は数\`);e.float.width!==void 0&&!(e.float.width>0)&&n(\`\${i}: float.width は 0 より大きく\`)}e.glow&&(!e.image&&!e.frames?.length&&n(\`\${i}: glow には image か frames（光る形）が要ります\`),e.glow.gain!==void 0&&!(typeof e.glow.gain==\`number\`&&e.glow.gain>=0)&&n(\`\${i}: glow.gain は 0 以上の数\`));let a=e.frames?.length??1;e.foil?.masks&&(!Array.isArray(e.foil.masks)||e.foil.masks.length!==a)&&n(\`\${i}: foil.masks は frames と同じ枚数（\${a}）\`),e.diffraction?.frameMaps&&(!Array.isArray(e.diffraction.frameMaps)||e.diffraction.frameMaps.length!==a)&&n(\`\${i}: diffraction.frameMaps は frames と同じ枚数（\${a}）\`),e.angles&&!(Array.isArray(e.angles)&&e.angles.length===2&&e.angles[0]!==e.angles[1])&&n(\`\${i}: angles は [最初の絵の角度, 最後の絵の角度]（度）\`),e.holo?.map&&e.holo.map!==\`hue\`&&e.holo.map!==\`dotmatrix\`&&n(\`\${i}: holo.map は hue か dotmatrix\`),e.foil?.color&&t.push(\`\${i}: foil.color は今は使いません（絵の色をそのまま箔の色にします）\`)}),{card:r,warnings:t}}function Oe(e,t){let[n,r]=e.size.px,s=e=>{let i=t.get(e);if(!i)throw Error(\`画像「\${e}」がありません\`);if(i.width!==n||i.height!==r)throw Error(\`画像「\${e}」の大きさが \${i.width}×\${i.height} です（\${n}×\${r} にそろえる）\`);return i},l=[e.size.widthMm/1e3,e.size.heightMm/1e3],u=e.layers.map(t=>{if(t.lens){let e=s(t.image),i=s(t.lens.icon),[a,o,c,l]=t.lens.iconRect;return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array},{color:new Uint8Array(i.data),mat:new Uint8Array}],lens:{rect:[a/n,o/r,c/n,l/r],pitchMm:t.lens.pitch,depthMm:t.lens.depth,ortho:!!t.lens.ortho}}}if(t.glow){let e=t.frames??[t.image],n=.45,r=0;if(e.length>1&&t.angles){let[e,a]=t.angles.map(e=>i(\`horizontal\`,e));n=(a-e)/2,r=(a+e)/2}return{name:t.name,depth:0,kind:e.length>1?\`framesX\`:\`static\`,span:n,snap:!1,shift:r,frames:e.map(e=>({color:new Uint8Array(s(e).data),mat:new Uint8Array})),glow:{gain:t.glow.gain??1}}}if(t.float){let e=s(t.image);return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array}],float:{depthMm:t.float.depth??-15,width:t.float.width??.12,gain:t.float.gain??1.2},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{}}}let u=t.frames??[t.image],d=t.holo&&t.holo.mask!==\`alpha\`?s(t.holo.mask):null,f=t.foil&&t.foil.mask!==\`alpha\`?s(t.foil.mask):null,m=t.holo?_(t.holo.pattern)?t.holo.pattern:\`glitter\`:null,g=m===\`art\`,v=m&&m!==\`art\`?k(m,n,r,{center:t.holo.center,flow:t.holo.flow,radius:t.holo.radius}):null,y=t.holo?t.holo.strength??1:0,b=t.foil?t.foil.strength??1:0,x=new Float32Array(n*r),S=new Float32Array(n*r).fill(1);if(v)for(let e=0,t=0;e<r;e++)for(let r=0;r<n;r++,t++){let n=v(r,e);x[t]=n.angle,S[t]=n.period}let E=t.holo?.map??\`hue\`,D=(t.renderMode??e.renderMode)===\`diffractive\`,O=!D&&g&&t.holo.mask===\`alpha\`&&!t.foil,A=t.diffraction??{},j={};if(D)for(let e of se)A.maps?.[e]&&(j[e]=s(A.maps[e]));let M=D&&A.maps?.parts&&A.maps.parts!==\`auto\`?s(A.maps.parts):null,N=D&&A.maps?.parts===\`auto\`?xe(s(u[0]),A.autoParts??6):null,P=t.grid?\`framesXY\`:u.length>1?t.switch===\`horizontal\`?\`framesX\`:\`framesY\`:\`static\`,F=t.snap??u.length<=3,I=t.span??(F?.6:.45),L=t.shift??(F?.25:0);if(t.angles){let e=t.switch===\`vertical\`&&!t.grid?\`vertical\`:\`horizontal\`,[n,r]=t.angles.map(t=>i(e,t));I=(r-n)/2,L=(r+n)/2}let R=.45,z=0;if(t.grid&&t.anglesY){let[e,n]=t.anglesY.map(e=>i(\`vertical\`,e));R=(n-e)/2,z=(n+e)/2}let B=A;if(D&&u.length>1&&P!==\`framesY\`&&A.default?.width===void 0){let e=P===\`framesXY\`?t.grid[0]:u.length,n=Math.abs(I)/Math.max(1,e-1);B={...A,default:{...A.default,width:Math.min(.35,Math.max(.08,.8*n))}}}let V=D?Ce(B):null,H=[0,Math.SQRT1_2],U=e=>{if(P===\`static\`)return H;if(P===\`framesXY\`){let n=t.grid[0],r=t.grid[1],i=e%n,a=Math.floor(e/n);return[H[0]+L+I*(n>1?2*i/(n-1)-1:0),H[1]+z+R*(r>1?2*a/(r-1)-1:0)]}let n=u.length-1,r=L+I*(n>0?2*e/n-1:0);return P===\`framesX\`?[H[0]+r,H[1]]:[H[0],H[1]+r]},ee=u.map((e,i)=>{let c=U(i),u=s(e);if(O||V)return{color:new Uint8Array(u.data),mat:new Uint8Array};if(D){let e=A.frameMaps?.[i],t=e?{...j}:j;if(e)for(let n of se)e[n]&&(t[n]=s(e[n]));let a=Te(B,u,t,M,N,{W:n,H:r,cardSize:l,frameW:c});return{color:a.color,mat:a.matA,matB:a.matB}}let p=new o(n,r),m=u.data,h=t.foil?.masks?s(t.foil.masks[i]):f;for(let e=0;e<n*r;e++){let i=m[e*4+3]/255;if(i<=0)continue;let o=t.holo?(d?d.data[e*4]/255:+(i>0))*y:0,s=t.foil?(h?h.data[e*4]/255:1)*b:0,u=o+s;u>1&&(o/=u,s/=u);let f=m[e*4]/255,_=m[e*4+1]/255,v=m[e*4+2]/255;if(g){let t;if(E===\`dotmatrix\`){let i=e%n,o=Math.floor(e/n),s=a((i+.5)/n,(o+.5)/r,l);t=C(f,_,v,i,o,n,[c[0]+s[0],c[1]+s[1]])}else t=w(f,_,v,e%n,Math.floor(e/n),n);p.set(e,[f,_,v],i,t.angle,t.period,o,s)}else p.set(e,[f,_,v],i,x[e],S[e],o,s)}return p.frame()}),W=t.blend??(F?.06:.12);P===\`framesY\`&&(e.structure??\`emboss\`)===\`emboss\`&&(W=Math.min(W,.06));let G;if(t.morph&&ee.length>1){let e=Math.round(n/4),t=Math.round(r/4),i=ee.map(i=>c(i.color,n,r,e,t));G=[];for(let n=0;n+1<i.length;n++)G.push(h(p(i[n],i[n+1]),p(i[n+1],i[n]),e,t))}let K;if(t.depthMap){let e=s(t.depthMap);K=new Uint8Array(n*r);for(let t=0;t<n*r;t++)K[t]=e.data[t*4]}return{name:t.name,depth:t.depth??0,kind:P,frames:ee,span:I,snap:F,shift:L,blend:W,...O?{art:{holo:y,map:E}}:{},...K?{depthMap:K,depthRange:t.depthRange??1}:{},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{},...G?{flows:G}:{},...t.grid?{gridNX:t.grid[0],spanY:R,shiftY:z}:{},...t.structure?{structure:t.structure}:{},...D?{diffractive:!0}:{},...V?{diffProc:V}:{},...D&&t.diffraction?.film===\`silver\`?{diffSilver:!0}:{},...D&&t.diffraction?.film===\`blackholo\`?{diffBlackHolo:!0}:{},...D&&t.diffraction?.film===\`silver\`&&(t.diffraction.prismFoil===!0||t.diffraction.squareFoil===!0)&&T[t.diffraction.default?.pattern??\`\`]?{diffFoil:T[t.diffraction.default.pattern]}:{},...D&&t.diffraction?.film===\`silver\`&&(t.diffraction.prismFoil===!0||t.diffraction.squareFoil===!0)&&[1,2,3].includes(T[t.diffraction.default?.pattern??\`\`]?.[0]??0)&&!t.diffraction.maps&&!t.diffraction.parts?{diffSpin:!0}:{},...D&&t.diffraction?.film===\`silver\`&&(t.diffraction.prismFoil===!0||t.diffraction.squareFoil===!0)?{diffEnv:!0,diffEnvSilver:!0}:{},...D&&(t.diffraction?.film===\`silver\`||t.diffraction?.film===\`blackholo\`)&&t.diffraction.env===!0?{diffEnv:!0}:{},...D&&t.diffraction?.design===\`flat\`?{diffFlat:!0}:{},...t.foil&&typeof t.foil.rough==\`number\`&&t.foil.rough>0?{foilRough:Math.min(1,t.foil.rough)}:{},...D&&typeof t.diffraction?.window==\`number\`?{diffWin:Math.max(.1,Math.min(.9,t.diffraction.window))}:{},...D&&typeof t.diffraction?.tint==\`string\`&&/^#[0-9a-f]{6}$/i.test(t.diffraction.tint)?{diffTint:Ee(t.diffraction.tint)}:{},...(t.structure??e.structure)===\`volume\`?{volume:{color:t.volume?.color??\`true\`,nm:t.volume?.nm??560,opaque:t.volume?.opaque??!1,gamut:t.volume?.gamut??\`wide\`,haze:t.volume?.haze??.05,grain:t.volume?.grain??.25,gain:t.volume?.gain??1.6}}:{}}}),d=e=>({width:e.width,height:e.height,data:e.data});return{title:e.title,look:{darkness:e.darkness,over:e.over,light:e.light,lightElev:e.lightElev,...e.shine===void 0?{}:{shine:e.shine}},structure:e.structure??\`emboss\`,flowSize:[Math.round(n/4),Math.round(r/4)],...e.back?{back:s(e.back)}:{},...e.relief?{relief:{...d(s(e.relief.map)),depthMm:e.relief.depthMm??.2,...e.relief.fine===!0?{fine:!0}:{}}}:{},...e.gloss?{gloss:{...d(s(e.gloss.map)),gain:e.gloss.gain??1}}:{},...e.seeThrough===!0?{seeThrough:!0}:{},width:n,height:r,cardSize:[e.size.widthMm/1e3,e.size.heightMm/1e3],corner:.003,w0:[0,Math.SQRT1_2],layers:u}}var J=e=>Math.tan(e/2*Math.PI/180),ke=[{id:\`sun\`,name:\`太陽（0.5°）\`,infinite:!0,distance:0,extent:[J(.5),J(.5)],shape:\`disk\`,samples:1,temp:5800,power:1.5,ambient:.28,room:.6,directDiff:3,scenery:\`outdoor\`},{id:\`clearbulb\`,name:\`透明な電球（0.3°）\`,infinite:!1,distance:1,extent:[J(.3),J(.3)],shape:\`disk\`,samples:1,temp:2700,power:1.3,ambient:.1,room:.3},{id:\`bulb\`,name:\`すりガラスの電球（3.4°）\`,infinite:!1,distance:1,extent:[J(3.4),J(3.4)],shape:\`disk\`,samples:1,temp:2700,power:1.3,ambient:.12,room:.35},{id:\`spot\`,name:\`LEDスポット（0.06°）\`,infinite:!1,distance:1.5,extent:[J(.06),J(.06)],shape:\`disk\`,samples:1,temp:4e3,led:!0,power:1.3,ambient:.08,room:.15},{id:\`desk\`,name:\`卓上の LED ライト（3°）\`,infinite:!1,distance:.4,extent:[J(3),J(3)],shape:\`disk\`,samples:1,temp:4e3,led:!0,power:1.5,ambient:.14,room:.3,elev:50},{id:\`tube\`,name:\`蛍光灯の直管（33°×0.75°）\`,infinite:!1,distance:2,extent:[J(33),J(.75)],shape:\`line\`,samples:8,temp:4500,power:1.3,ambient:.18,room:.5},{id:\`panel\`,name:\`天井のLEDパネル（17°）\`,infinite:!1,distance:2,extent:[J(17),J(17)],shape:\`rect\`,samples:9,temp:5e3,led:!0,power:1.3,ambient:.2,room:.55},{id:\`window\`,name:\`窓ぎわの光（10°）\`,infinite:!1,distance:1.5,extent:[J(10),J(10)],shape:\`rect\`,samples:9,temp:6e3,power:1.3,ambient:.1,room:.05},{id:\`studio\`,name:\`スタジオ（10°）\`,infinite:!1,distance:1.5,extent:[J(10),J(10)],shape:\`rect\`,samples:9,temp:5600,led:!0,power:1.3,ambient:.15,room:.6,scenery:\`studio\`},{id:\`room\`,name:\`部屋の明かり（5°）\`,infinite:!1,distance:1.8,extent:[J(5),J(5)],shape:\`disk\`,samples:9,temp:5e3,led:!0,power:1.25,ambient:.3,room:.72},{id:\`phone\`,name:\`スマホのライト（0.6°）\`,infinite:!1,distance:.3,extent:[J(.6),J(.6)],shape:\`disk\`,samples:1,temp:5500,led:!0,power:1.5,ambient:.15,room:.35,elev:2},{id:\`cloudy\`,name:\`曇り空（ほぼ全天）\`,infinite:!0,distance:0,extent:[.9,.9],shape:\`rect\`,samples:9,temp:6500,power:1,ambient:.45,room:.75}];function Ae(e){let t=new Float32Array(64),[n,r]=e.extent,i=Math.max(1,Math.min(e.samples,32)),a;if(e.shape===\`line\`){for(let e=0;e<i;e++)t[e*2]=((e+.5)/i*2-1)*n,t[e*2+1]=0;a=[n/i,r]}else if(e.shape===\`rect\`||i>1){let e=Math.max(1,Math.floor(Math.sqrt(i)));i=e*e;for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a;t[o*2]=((a+.5)/e*2-1)*n,t[o*2+1]=((i+.5)/e*2-1)*r}a=[n/e,r/e]}else a=[n*Math.sqrt(3)/2,r*Math.sqrt(3)/2];return{pts:t,count:i,cell:a,jitter:[a[0]*2,a[1]*2]}}function je(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.sin(n)*Math.sin(r),Math.sin(n)*Math.cos(r),Math.cos(n)]}var Me=\`#version 300 es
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
\`,Ne=\`#version 300 es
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
vec2 artGrating(vec3 c, vec2 uv, float fade) {
  float mx = max(c.r, max(c.g, c.b));
  float mn = min(c.r, min(c.g, c.b));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float sat = mx > 0.0 ? (mx - mn) / mx : 0.0;
  float hue = 0.0;
  if (mx > mn) {
    float d = mx - mn;
    if (mx == c.r) hue = mod((c.g - c.b) / d + 6.0, 6.0);
    else if (mx == c.g) hue = (c.b - c.r) / d + 2.0;
    else hue = (c.r - c.g) / d + 4.0;
    hue /= 6.0;
  }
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
  float hue = 0.0;
  if (mx > mn) {
    float d = mx - mn;
    if (mx == c.r) hue = mod((c.g - c.b) / d + 6.0, 6.0);
    else if (mx == c.g) hue = (c.b - c.r) / d + 2.0;
    else hue = (c.r - c.g) / d + 4.0;
    hue /= 6.0;
  }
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
vec3 spinAt(vec2 B, vec3 f, out float dc) {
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
  float key = ij.x < -999.0 ? ij.y : ij.x * 7.0 + ij.y * 13.0;
  float k7 = mod(key, 7.0);
  float k = floor((atan(d.y, d.x) / (2.0 * PI) + 0.5) * 32.0 + k7 * 0.13);
  float mid = ((k + 0.5 - k7 * 0.13) / 32.0 - 0.5) * 2.0 * PI;
  float per = (540.0 / (1000.0 * 0.70710678)) * SPIN_SCALES[int(mod(k + key, 8.0))];
  float ang = mid + turn;
  return vec3(flip > 0.5 ? -ang : ang, per, (ij.y * 1024.0 + ij.x) * 32.0 + mod(k, 32.0));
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
    vec3 col = uHasBack == 1 ? pow(texture(uBack, vec2(1.0 - vUv.x, vUv.y)).rgb, vec3(2.2)) : vec3(0.015, 0.01, 0.025);
    vec2 wb = V.xy + Lb.xy;
    vec3 c = col * (uLightRGB * max(-Lb.z, 0.0) + vec3(uAmbient + uRoom * 0.15)) + uLightRGB * 0.04 * exp(-dot(wb, wb) / 0.02);
    c = vec3(1.0) - exp(-c * uExposure);
    outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  mat3 TBN = mat3(1.0);
  if (uReliefOn > 0.5) {
    vec2 ts = 1.0 / vec2(textureSize(uRelief, 0));
    float hx = texture(uRelief, vUv + vec2(ts.x, 0.0)).r - texture(uRelief, vUv - vec2(ts.x, 0.0)).r;
    float hy = texture(uRelief, vUv + vec2(0.0, ts.y)).r - texture(uRelief, vUv - vec2(0.0, ts.y)).r;
    vec2 mm2 = 2.0 * ts * uCardSize * 1000.0;
    vec3 n = normalize(vec3(-uReliefDepth * hx / mm2.x, uReliefDepth * hy / mm2.y, 1.0));
    vec3 t = normalize(vec3(n.z, 0.0, -n.x));
    TBN = mat3(t, cross(n, t), n);
  }
  mat3 toLocal = transpose(TBN);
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
  for (int s = 0; s < 32; s++) {
    if (s >= uSampleCount) break;
    vec2 o = uSamples[s];
    vec3 L = toLocal * (uInvRot * normalize(Lw + e1 * o.x + e2 * o.y));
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
      vec3 ink = pow(col.rgb, vec3(2.2));
      float holo = art ? uArtHolo[i] : mat.b;
      float foil = art ? 0.0 : mat.a;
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
          float dcA, dcT;
          vec3 gA = spinAt(uv * BS, uDiffFoil[i], dcA);
          vec3 gB = gA;
          float nB = 0.0, nT = 1.0;
          float pxB = max(length(dUx * BS), length(dUy * BS));
          int nTap = dcA < 8.0 * pxB ? 8 : 4;
          for (int t = 0; t < 8; t++) {
            if (t >= nTap) break;
            vec2 o = t < 4 ? TAPS4[t] : vec2(-TAPS4[t - 4].y, TAPS4[t - 4].x) * 0.7;
            vec3 g = spinAt((uv + o.x * dUx + o.y * dUy) * BS, uDiffFoil[i], dcT);
            nT += 1.0;
            if (abs(g.z - gA.z) > 0.5) { if (nB < 0.5) gB = g; nB += 1.0; }
          }
          spinGA[i] = gA.xy;
          spinGB[i] = gB.xy;
          spinWB[i] = nB / nT;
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
            float eD = proc ? dUm : mix(uPeriodMin, uPeriodMax, mat.g) * uPeriodScale;
            float eSig = proc ? procSig : mix(0.02, 0.4, mb.r);
            if (spin) { eAng = ang; eD = dUm; }
            vec3 eAcc = vec3(0.0);
            for (int g = 0; g < 2; g++) {
              float wg = g == 0 ? 1.0 - (spin ? spinWB[i] : 0.0) : (spin ? spinWB[i] : 0.0);
              if (wg <= 0.0) continue;
              float a = g == 0 ? eAng : spinGB[i].x + (eAng - spinGA[i].x);
              float dd = g == 0 ? eD : spinGB[i].y * uPeriodScale;
              eAcc += wg * envDiffract(V, TBN, a, dd, eSig, uDiffWin[i]);
            }
            envDifL[i] = eAcc;
          }
          float envK = uDiffEnv[i] > 1.5 ? 0.3 + 0.6 * uRoom : uRoom * HOLO_ENV_PER_ROOM;
          envD = envDifL[i] * 0.3386 * holo * 0.9 * envK * uHoloGain * mplex * uEnvDiffGain;
        }
        vec3 roomSilver = uDiffEnv[i] > 1.5 ? (0.3 + 0.6 * uRoom) * 0.9 * envFoil : vec3(min(uRoom, HOLO_ROOM_MAX) * 0.85);
        float zeroD = uDiffSilver[i] > 0.5 ? pow(besselJ0(phaseFromEff(holo)), 2.0) : 1.0;
        if (stype == 0) sp = uLightRGB * foil * 1.2 * lobe(w, 0.06, dW1, dW2) * (uDiffSilver[i] > 1.5 ? 1.0 : zeroD) * glare;
        vec3 filmD = (stype == 1 || stype == 3) ? vec3(0.0) : uLightRGB * 0.04 * lobe(w, 0.12, dW1, dW2) * glare + vec3(0.01 * uRoom);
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
\`,Pe={power:1,ambient:null,angleOffset:0,periodScale:1,grain:0,noBlend:!1,view:0},Y=t,Fe=.82,Ie=class{fitW=.86;gl;prog;u=new Map;colorTex;matTex;specTex;blurTex;depthTex;backTex;flowTex;matBTex;envTex;envOn=!1;noSpin=!1;reliefTex=null;last=null;hasBack=!1;backImg=null;envImg=null;scenTex=new Map;scenImg=new Map;specTemp=-1;p3=!1;hdr=!1;scene;slots=[];stat={gpuBytes:0,fullBytes:0,colorSlots:0,matSlots:0,uploads:0};cacheFrames=6;framePos=[];depthSlots=[];flowSlots=[];canvas;constructor(e,t){this.canvas=e;let n=e.getContext(\`webgl2\`,{antialias:!0,premultipliedAlpha:!1,alpha:!0});if(!n)throw Error(\`WebGL2 が使えません\`);this.gl=n,this.scene=t,this.initGL();let r=new URL(location.href).searchParams.get(\`cache\`);r&&(this.cacheFrames=Math.max(2,Number(r)||6)),this.upload(t)}initGL(){let e=this.gl;this.prog=Ue(e,Me,Ne),e.useProgram(this.prog);let t=e.createVertexArray();e.bindVertexArray(t);let n=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),e.STATIC_DRAW);let r=e.getAttribLocation(this.prog,\`aPos\`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0),this.colorTex=e.createTexture(),this.matTex=e.createTexture(),this.specTex=e.createTexture(),this.blurTex=e.createTexture(),this.depthTex=e.createTexture(),this.backTex=e.createTexture(),this.flowTex=e.createTexture(),this.matBTex=e.createTexture(),this.envTex=e.createTexture(),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,this.envTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.uniform1i(this.loc(\`uEnv\`),8),e.uniform1f(this.loc(\`uEnvOn\`),0)}restore(){this.u.clear(),this.reliefTex=null,this.specTemp=-1,this.initGL(),this.upload(this.scene),this.setBack(this.backImg),this.envImg&&this.setEnv(this.envImg);let e=[...this.scenImg];this.scenTex.clear();for(let[t,n]of e)this.setScenery(t,n);let t=this.p3;this.p3=!1,this.setColorSpace(t?\`display-p3\`:\`srgb\`)}maxCanvasSize(){let e=this.gl,t=e.getParameter(e.MAX_VIEWPORT_DIMS);return Math.min(t[0],t[1],e.getParameter(e.MAX_RENDERBUFFER_SIZE),8192)}get lost(){return this.gl.isContextLost()}loc(e){return this.u.has(e)||this.u.set(e,this.gl.getUniformLocation(this.prog,e)),this.u.get(e)}upload(r){let a=this.gl;if(a.isContextLost()){this.scene=r;return}if(r.layers.length>8)throw Error(\`層は 8 枚まで\`);this.scene=r,this.setRelief(r.relief??null,r.gloss??null);let{width:o,height:s}=r,c=a.getParameter(a.MAX_TEXTURE_SIZE);if(o>c||s>c)throw Error(\`画像が大きすぎます（\${o}×\${s}。この端末は \${c} まで）\`);this.slots=[];let l=0,u=0,d=0,f=0;for(let e of r.layers){let t=e.frames.length,n=e.kind!==\`framesXY\`&&t>this.cacheFrames?this.cacheFrames:0,r=n||t,i=!e.art&&!e.diffProc&&!e.lens&&!e.float&&!e.glow,a=!!e.diffractive&&!e.diffProc;this.slots.push({colorBase:l,matBase:i?u:-1,matBBase:a?d:-1,cache:n,slotFrame:Array(r).fill(-1),winStart:0}),l+=r,i&&(u+=r),a&&(d+=r),f+=t*2}let p=a.getParameter(a.MAX_ARRAY_TEXTURE_LAYERS);if(l>p||u>p)throw Error(\`絵の枚数が多すぎます（\${Math.max(l,u)} 枚。この端末は \${p} まで）\`);a.deleteTexture(this.colorTex),a.deleteTexture(this.matTex),this.colorTex=a.createTexture(),this.matTex=a.createTexture(),a.pixelStorei(a.UNPACK_ALIGNMENT,1);for(let[e,t,n,r]of[[this.colorTex,l,a.LINEAR,0],[this.matTex,Math.max(1,u),a.NEAREST,1]])a.activeTexture(a.TEXTURE0+r),a.bindTexture(a.TEXTURE_2D_ARRAY,e),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,o,s,t),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,n),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,n),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);a.deleteTexture(this.matBTex),this.matBTex=a.createTexture(),a.activeTexture(a.TEXTURE7),a.bindTexture(a.TEXTURE_2D_ARRAY,this.matBTex),a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RG8,d>0?o:1,d>0?s:1,Math.max(1,d)),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.uniform1i(this.loc(\`uMatB\`),7),a.uniform1i(this.loc(\`uColor\`),0),a.uniform1i(this.loc(\`uMat\`),1),a.uniform1i(this.loc(\`uSpec\`),2),a.uniform1i(this.loc(\`uSpecBlur\`),3),a.uniform1i(this.loc(\`uDepthTex\`),4),a.uniform1i(this.loc(\`uBack\`),5),a.uniform1i(this.loc(\`uFlowTex\`),6);let h=[],g=0;for(let e of r.layers)h.push(e.flows?g:-1),g+=e.flows?.length??0;a.deleteTexture(this.flowTex),this.flowTex=a.createTexture(),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D_ARRAY,this.flowTex);let[_,v]=r.flowSize??[1,1];g>0?(a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,_,v,g),r.layers.forEach((e,t)=>e.flows?.forEach((e,n)=>a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,h[t]+n,_,v,1,a.RGBA,a.UNSIGNED_BYTE,e)))):a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.RGBA8,1,1,1),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.flowSlots=h;let y=[],b=0;for(let e of r.layers)y.push(e.depthMap?b++:-1);a.deleteTexture(this.depthTex),this.depthTex=a.createTexture(),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D_ARRAY,this.depthTex),b>0?(a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.R8,o,s,b),r.layers.forEach((e,t)=>{e.depthMap&&a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,y[t],o,s,1,a.RED,a.UNSIGNED_BYTE,e.depthMap)})):a.texStorage3D(a.TEXTURE_2D_ARRAY,1,a.R8,1,1,1),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D_ARRAY,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.depthSlots=y;let x=o*s*4,S=r.layers.reduce((e,t)=>e+(t.diffractive?t.frames.length:0),0);this.stat={gpuBytes:(l+u)*x+b*o*s+d*o*s*2,fullBytes:f*x+b*o*s+S*o*s*2,colorSlots:l,matSlots:u,uploads:0},r.layers.forEach((e,t)=>{this.slots[t].cache===0&&e.frames.forEach((e,n)=>this.putFrame(t,n,n))});let C=r.layers,w=(e,t)=>[...e,...Array(8-e.length).fill(t)];a.uniform1i(this.loc(\`uLayerCount\`),C.length),a.uniform1fv(this.loc(\`uDepth\`),w(C.map(e=>e.depth),0)),a.uniform1iv(this.loc(\`uKind\`),w(C.map(e=>({static:0,framesX:1,framesY:2,framesXY:3})[e.kind]),0)),a.uniform1iv(this.loc(\`uGridNX\`),w(C.map(e=>e.gridNX??1),1)),a.uniform1fv(this.loc(\`uSpanY\`),w(C.map(e=>e.spanY??1),1)),a.uniform1fv(this.loc(\`uShiftY\`),w(C.map(e=>e.shiftY??0),0)),a.uniform1iv(this.loc(\`uLayerVolume\`),w(C.map(e=>e.volume?e.volume.color===\`dcg\`?2:1:0),0)),a.uniform1fv(this.loc(\`uDcgNm\`),w(C.map(e=>e.volume?.nm??560),560)),a.uniform1fv(this.loc(\`uVolOpaque\`),w(C.map(e=>+!!e.volume?.opaque),0)),a.uniform1fv(this.loc(\`uVolWide\`),w(C.map(e=>+((e.volume?.gamut??\`wide\`)===\`wide\`)),0)),a.uniform1fv(this.loc(\`uVolHaze\`),w(C.map(e=>e.volume?.haze??0),0)),a.uniform1fv(this.loc(\`uVolGrain\`),w(C.map(e=>e.volume?.grain??0),0)),a.uniform1fv(this.loc(\`uVolGain\`),w(C.map(e=>e.volume?.gain??1.3),1.3)),a.uniform3f(this.loc(\`uVolLam\`),K[0],K[1],K[2]),a.uniform1f(this.loc(\`uVolBW\`),25),a.uniform1f(this.loc(\`uDcgBW\`),90),this.specTemp=-1,a.uniform1iv(this.loc(\`uSlice\`),w(this.slots.map(e=>e.colorBase),0)),a.uniform1iv(this.loc(\`uMatSlice\`),w(this.slots.map(e=>e.matBase),-1)),a.uniform1iv(this.loc(\`uCache\`),w(this.slots.map(e=>e.cache),0)),a.uniform1fv(this.loc(\`uArtHolo\`),w(C.map(e=>e.art?.holo??0),0)),a.uniform1iv(this.loc(\`uArtMap\`),w(C.map(e=>+(e.art?.map===\`dotmatrix\`)),0)),a.uniform1fv(this.loc(\`uHasHolo\`),w(C.map(e=>e.art||e.diffProc||e.frames[0].mat.some((e,t)=>t%4==2&&e>0)?1:0),0));{let e=new Float32Array(32).fill(-1),t=new Float32Array(32),n=new Float32Array(24),r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;C.forEach((a,o)=>{let s=a.diffProc;s&&(e.set([s.intensity,s.width,s.specular,s.lambda],o*4),t.set([i(\`horizontal\`,s.lightAt[0]),i(\`vertical\`,s.lightAt[1]),+!!s.wide,+!!s.hex],o*4),s.hex&&n.set(s.hex.map(r),o*3))}),a.uniform4fv(this.loc(\`uDiffP\`),e),a.uniform4fv(this.loc(\`uDiffQ\`),t),a.uniform3fv(this.loc(\`uDiffHex\`),n),a.uniform1fv(this.loc(\`uDiffSilver\`),w(C.map(e=>e.diffSilver?1:e.diffBlackHolo?2:0),0)),a.uniform1fv(this.loc(\`uDiffFlat\`),w(C.map(e=>+!!e.diffFlat),0)),a.uniform1fv(this.loc(\`uFoilRough\`),w(C.map(e=>e.foilRough??0),0)),a.uniform1fv(this.loc(\`uDiffEnv\`),w(C.map(e=>e.diffEnv?e.diffEnvSilver?2:1:0),0)),a.uniform1fv(this.loc(\`uDiffWin\`),w(C.map(e=>e.diffWin??0),0));{let e=new Float32Array(24);C.forEach((t,n)=>{t.diffFoil&&e.set(t.diffFoil,n*3)}),a.uniform3fv(this.loc(\`uDiffFoil\`),e)}a.uniform1fv(this.loc(\`uDiffSpin\`),w(C.map(e=>e.diffSpin&&!this.noSpin?1:0),0));{let e=new Float32Array(24).fill(1);C.forEach((t,n)=>{t.diffTint&&e.set(t.diffTint,n*3)}),a.uniform3fv(this.loc(\`uDiffTint\`),e)}}{let e=new Float32Array(32),t=new Float32Array(32);C.forEach((n,r)=>{n.lens&&(e.set(n.lens.rect,r*4),t.set([n.lens.pitchMm,n.lens.depthMm,+!!n.lens.ortho,1],r*4))}),a.uniform4fv(this.loc(\`uLensR\`),e),a.uniform4fv(this.loc(\`uLensP\`),t)}{let e=new Float32Array(32);C.forEach((t,n)=>{t.float&&e.set([t.float.depthMm,t.float.width,t.float.gain,1],n*4)}),a.uniform4fv(this.loc(\`uFloat\`),e)}{let e=new Float32Array(32);C.forEach((t,n)=>{t.glow&&e.set([t.glow.gain,0,0,1],n*4)}),a.uniform4fv(this.loc(\`uGlowL\`),e)}a.uniform1f(this.loc(\`uImgAspect\`),s/o),a.uniform1f(this.loc(\`uViewDist\`),t),a.uniform1f(this.loc(\`uPupil\`),n),a.uniform1iv(this.loc(\`uFrames\`),w(C.map(e=>e.frames.length),1)),a.uniform1fv(this.loc(\`uSpan\`),w(C.map(e=>e.span),1)),a.uniform1fv(this.loc(\`uBlend\`),w(C.map(e=>e.blend??(e.snap?.06:.12)),.12)),a.uniform1i(this.loc(\`uVolume\`),+(r.structure===\`volume\`)),a.uniform1iv(this.loc(\`uDepthSlice\`),w(this.depthSlots,-1)),a.uniform1iv(this.loc(\`uFlowSlice\`),w(this.flowSlots,-1)),a.uniform1iv(this.loc(\`uMatBSlice\`),w(this.slots.map(e=>e.matBBase),-1)),a.uniform1f(this.loc(\`uFlowRange\`),m),a.uniform1fv(this.loc(\`uDepthRange\`),w(C.map(e=>e.depthRange??0),0)),a.uniform1fv(this.loc(\`uLayerScale\`),w(C.map(e=>e.scale??1),1)),a.uniform1fv(this.loc(\`uShift\`),w(C.map(e=>e.shift??0),0)),a.uniform2f(this.loc(\`uCardSize\`),r.cardSize[0],r.cardSize[1]),a.uniform1f(this.loc(\`uCorner\`),r.corner),a.uniform2f(this.loc(\`uW0\`),r.w0[0],r.w0[1]),a.uniform1f(this.loc(\`uPeriodMin\`),e),a.uniform1f(this.loc(\`uPeriodMax\`),2),a.uniform1f(this.loc(\`uSpecMin\`),380),a.uniform1f(this.loc(\`uSpecMax\`),780),a.uniform1i(this.loc(\`uSpecN\`),512)}putFrame(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,o=this.slots[e],s=this.scene.layers[e].frames[t];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.colorTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.colorBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.color),o.matBase>=0&&(r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.mat)),o.matBBase>=0&&s.matB&&(r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matBTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBBase+n,i,a,1,r.RG,r.UNSIGNED_BYTE,s.matB)),o.slotFrame[n]=t}updateWindows(e){let t=this.gl,n=[];this.framePos=[],this.scene.layers.forEach((t,r)=>{let i=this.slots[r],a=t.frames.length,o=t.kind===\`framesY\`?e[1]:e[0],s=t.kind===\`static\`?-1:Math.max(0,Math.min(1,(o-(t.shift??0))/t.span*.5+.5))*(a-1);if(this.framePos.push(s),i.cache===0){n.push(0);return}let c=Le(s,a,i.cache);for(let e=c;e<c+i.cache;e++){let t=e%i.cache;i.slotFrame[t]!==e&&(this.putFrame(r,e,t),this.stat.uploads++)}i.winStart=c,n.push(c)}),t.uniform1iv(this.loc(\`uWinStart\`),[...n,...Array(8-n.length).fill(0)])}stats(){return{...this.stat}}framePositions(){return[...this.framePos]}setSpectrum(e){let t=e.led?-e.temp:e.temp;if(t===this.specTemp)return;let n={temp:e.temp,led:!!e.led},r=this.gl;r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,this.specTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,512,1,0,r.RGBA,r.FLOAT,V(n,this.p3)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,this.blurTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,512,32,0,r.RGBA,r.FLOAT,U(n,this.p3)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),this.specTemp=t,r.uniformMatrix3fv(this.loc(\`uVolInv\`),!1,new Float32Array(re(ie,this.p3))),r.uniform3fv(this.loc(\`uVolWhite\`),ae(this.p3)),r.uniformMatrix3fv(this.loc(\`uSynthInv\`),!1,new Float32Array(_e(this.p3))),r.uniform1i(this.loc(\`uOutP3\`),+!!this.p3);let i=this.scene.layers;r.uniform1fv(this.loc(\`uDcgNorm\`),[...i.map(e=>oe(e.volume?.nm??560,ie,this.p3)),...Array(8-i.length).fill(1)])}setColorSpace(e){let t=this.gl,n=e===\`display-p3\`&&\`drawingBufferColorSpace\`in t;return n?t.drawingBufferColorSpace=\`display-p3\`:\`drawingBufferColorSpace\`in t&&(t.drawingBufferColorSpace=\`srgb\`),n!==this.p3&&(this.p3=n,this.specTemp=-1),this.p3?\`display-p3\`:\`srgb\`}setHdr(e){this.hdr=e}resize(e){let t=this.canvas.getBoundingClientRect(),n=Math.max(1,Math.round(t.width*e)),r=Math.max(1,Math.round(t.height*e));(this.canvas.width!==n||this.canvas.height!==r)&&(this.canvas.width=n,this.canvas.height=r)}setBack(e){let t=this.gl;this.backImg=e,t.deleteTexture(this.backTex),this.backTex=t.createTexture(),this.hasBack=!!e,t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.backTex),e?t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength)):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([30,24,44,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}setEnv(e){let t=this.gl;this.envImg=e,t.useProgram(this.prog),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envTex),e&&(t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),this.envOn=!!e,t.uniform1f(this.loc(\`uEnvOn\`),+!!e)}get hasEnv(){return this.envOn}setScenery(e,t){let n=this.gl;if(!t){this.scenImg.delete(e);return}this.scenImg.set(e,t);let r=this.scenTex.get(e);r||(r=n.createTexture(),this.scenTex.set(e,r)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D,r),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,t),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}setRelief(e,t=null){let n=this.gl;n.useProgram(this.prog),this.reliefTex&&n.deleteTexture(this.reliefTex),this.reliefTex=n.createTexture(),n.activeTexture(n.TEXTURE9),n.bindTexture(n.TEXTURE_2D,this.reliefTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=e??t;if(r){if(e&&t&&(e.width!==t.width||e.height!==t.height))throw Error(\`relief と gloss の画像の大きさが違います\`);let i=r.width*r.height;if(e?.fine){let a=new Float32Array(i*2);for(let n=0;n<i;n++)a[n*2]=(e.data[n*4]*256+e.data[n*4+1])/65535,a[n*2+1]=t?t.data[n*4]/255:0;n.texImage2D(n.TEXTURE_2D,0,n.RG16F,r.width,r.height,0,n.RG,n.FLOAT,a)}else{let a=new Uint8Array(i*2);for(let n=0;n<i;n++)a[n*2]=e?e.data[n*4]:0,a[n*2+1]=t?t.data[n*4]:0;n.texImage2D(n.TEXTURE_2D,0,n.RG8,r.width,r.height,0,n.RG,n.UNSIGNED_BYTE,a)}}else n.texImage2D(n.TEXTURE_2D,0,n.RG8,1,1,0,n.RG,n.UNSIGNED_BYTE,new Uint8Array([0,0]));n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.uniform1i(this.loc(\`uRelief\`),9),n.uniform1f(this.loc(\`uReliefOn\`),+!!e),n.uniform1f(this.loc(\`uReliefDepth\`),e?e.depthMm:0),n.uniform1f(this.loc(\`uCoat\`),t?2:+!!e),n.uniform1f(this.loc(\`uCoatGain\`),t?.gain??1)}viewHalfExtents(){let[e,t]=this.scene.cardSize,n=this.canvas.width/this.canvas.height,r=Math.max(t/2/Fe,e/2/this.fitW/n);return[r*n,r]}uvToPixel(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=X(n.Rg,[(e-.5)*r,(.5-t)*i,0]),o=n.viewProj,s=o[0]*a[0]+o[4]*a[1]+o[8]*a[2]+o[12],c=o[1]*a[0]+o[5]*a[1]+o[9]*a[2]+o[13],l=o[3]*a[0]+o[7]*a[1]+o[11]*a[2]+o[15];return l<=0?null:[(s/l+1)/2*this.canvas.width,(c/l+1)/2*this.canvas.height]}pickUv(e,t){let n=this.last;if(!n)return null;let r=e/this.canvas.width*2-1,i=1-t/this.canvas.height*2,a=r/n.zoom+n.ox,o=i/n.zoom+n.oy,s=[a*n.aspect/n.f,o/n.f,-1],c=[0,0,Y],l=X(n.Rg,[0,0,1]),u=s[0]*l[0]+s[1]*l[1]+s[2]*l[2];if(Math.abs(u)<1e-9)return null;let d=-(c[0]*l[0]+c[1]*l[1]+c[2]*l[2])/u,f=[c[0]+d*s[0],c[1]+d*s[1],c[2]+d*s[2]],p=X(Ve(n.Rg),f),[m,h]=this.scene.cardSize,g=p[0]/m+.5,_=.5-p[1]/h;return g>=0&&g<=1&&_>=0&&_<=1?[g,_]:null}vectorsAt(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=X(n.Rg,[(e-.5)*r,(.5-t)*i,0]),o=e=>new Float32Array([e[0]-a[0],e[1]-a[1],e[2]-a[2]]),s=X(n.inv,Be(o(n.cam))),c=n.infinite?Be(new Float32Array(n.light)):Be(o(n.light)),l=X(n.inv,c);return{V:[s[0],s[1],s[2]],L:[l[0],l[1],l[2]],w:[s[0]+l[0],s[1]+l[1]]}}readPixel(e,t){let n=new Uint8Array(4);return this.gl.readPixels(Math.round(e),Math.round(t),1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),[n[0],n[1],n[2],n[3]]}finish(){let e=new Uint8Array(4);this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e)}readPixels(){let e=this.gl,t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),t}draw(e){let t=this.gl,{width:n,height:r}=this.canvas;t.viewport(0,0,n,r),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT);let[i,a]=this.scene.cardSize,o=n/r,s=Y/Math.max(a/2/Fe,i/2/this.fitW/o),c=new Float32Array([s/o,0,0,0,0,s,0,0,0,0,2.05/-1.95,-1,0,0,.2/-1.95-2.05/-1.95*Y,Y]),l=Math.max(1,e.zoom??1),[u,d]=e.pan??[0,0],f=u*s/(o*Y),p=d*s/Y,m=new Float32Array([l,0,0,0,0,l,0,0,0,0,1,0,-l*f,-l*p,0,1]),h=e.ar?e.ar.viewProj:ze(m,c),g=He(0,e.flip??0),_=e.ar?e.rot:Re(e.rot,g),v=e.ar?e.rot:e.geoRot?Re(e.geoRot,g):e.tiltGeometry?_:g,y=new Float32Array([v[0],v[1],v[2],0,v[3],v[4],v[5],0,v[6],v[7],v[8],0,0,0,0,1]),b=Ve(v),x=Re(v,Ve(_));t.uniform1i(this.loc(\`uHasBack\`),+!!this.hasBack),t.uniformMatrix4fv(this.loc(\`uViewProj\`),!1,h),t.uniform1f(this.loc(\`uCorner\`),e.square?0:this.scene.corner),t.uniformMatrix4fv(this.loc(\`uModel\`),!1,y),t.uniformMatrix3fv(this.loc(\`uInvRot\`),!1,b),t.uniformMatrix3fv(this.loc(\`uRoomRot\`),!1,e.ar?Re(e.ar.room,_):_);let S=e.ar?new Float32Array(e.ar.cam):X(x,[0,0,Y]);t.uniform3fv(this.loc(\`uCam\`),S);let C=e.light,w=C.scenery?this.scenTex.get(C.scenery):void 0;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envOn&&w?w:this.envTex);let T=e.lightDir,E=X(x,C.infinite?T:[T[0]*C.distance,T[1]*C.distance,T[2]*C.distance]);t.uniform3fv(this.loc(\`uLight\`),E),this.last={viewProj:h,Rg:v,inv:b,cam:[S[0],S[1],S[2]],light:[E[0],E[1],E[2]],infinite:!!C.infinite,f:s,aspect:o,zoom:l,ox:f,oy:p};{let e=X(b,Be(S)),t=X(b,Be(E)),n=this.scene.w0;this.updateWindows([e[0]+t[0]-n[0],e[1]+t[1]-n[1]])}t.uniform1i(this.loc(\`uLightInfinite\`),+!!C.infinite);let D=Ae(C);t.uniform2fv(this.loc(\`uSamples\`),D.pts),t.uniform1i(this.loc(\`uSampleCount\`),D.count),t.uniform2f(this.loc(\`uJitter\`),D.jitter[0],D.jitter[1]),t.uniform2f(this.loc(\`uCell\`),D.cell[0],D.cell[1]),t.uniform1f(this.loc(\`uLightExtent\`),Math.max(...e.light.extent));let O=e.tune??Pe,k=ee({temp:C.temp,led:!!C.led}),A=C.power*O.power;t.uniform3f(this.loc(\`uLightRGB\`),k[0]*A,k[1]*A,k[2]*A),t.uniform1f(this.loc(\`uAmbient\`),O.ambient??C.ambient),t.uniform1f(this.loc(\`uRoom\`),O.room??C.room),t.uniform1f(this.loc(\`uLit\`),O.lit??1),t.uniform1f(this.loc(\`uGlowLevel\`),O.glowLevel??0),t.uniform1f(this.loc(\`uEnvDiffGain\`),C.envDiff??1),t.uniform1f(this.loc(\`uNoGlare\`),+!!O.noGlare),t.uniform1f(this.loc(\`uDirectDiffGain\`),C.directDiff??1),t.uniform1i(this.loc(\`uView\`),O.view),t.uniform1i(this.loc(\`uSpinAA\`),O.spinAA===!1?0:1),t.uniform1i(this.loc(\`uHdr\`),+!!this.hdr),t.uniform1f(this.loc(\`uSeeThrough\`),this.scene.seeThrough&&!this.hdr?1:0),t.uniform1f(this.loc(\`uHdrMax\`),4),t.uniform1f(this.loc(\`uAngleOffset\`),O.angleOffset*Math.PI/180),t.uniform1f(this.loc(\`uPeriodScale\`),O.periodScale),t.uniform1f(this.loc(\`uGrain\`),O.grain*Math.PI/180),t.uniform1i(this.loc(\`uNoBlend\`),+!!O.noBlend),t.uniform1f(this.loc(\`uOrder2\`),O.order2??.13333333333333333),t.uniform1f(this.loc(\`uBlaze\`),O.blaze??0),t.uniform1f(this.loc(\`uMultiplex\`),O.multiplex??0),t.uniform1f(this.loc(\`uScratch\`),O.scratch??0),t.uniform1f(this.loc(\`uIrid\`),O.iridescence??0),t.uniform1f(this.loc(\`uFilmNm\`),O.filmNm??420),t.uniform1f(this.loc(\`uDefect\`),O.defect??0);let j=G(this.scene.title,O.defect??0);t.uniform2f(this.loc(\`uDefectShift\`),j[0],j[1]);let M=this.scene.layers.map((e,t)=>O.depths?.[t]??e.depth);t.uniform1fv(this.loc(\`uDepth\`),[...M,...Array(8-M.length).fill(0)]),this.setSpectrum(C),t.uniform1f(this.loc(\`uExposure\`),e.exposure),t.uniform1f(this.loc(\`uParallax\`),e.parallax),t.uniform1f(this.loc(\`uSigma\`),e.sigma),t.uniform1f(this.loc(\`uHoloGain\`),e.holoGain*(this.scene.look?.shine??1)),t.uniform1f(this.loc(\`uOver\`),e.over),t.uniform1f(this.loc(\`uCross\`),e.cross),t.uniform1f(this.loc(\`uDark\`),e.darkness);let N=this.scene.layers.map((t,n)=>e.layerOn[n]===!1?0:1);t.uniform1fv(this.loc(\`uOn\`),[...N,...Array(8-N.length).fill(0)]),t.drawArrays(t.TRIANGLE_STRIP,0,4)}};function Le(e,t,n){return Math.max(0,Math.min(t-n,Math.floor(e)-Math.floor((n-1)/2)))}function Re(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function ze(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function Be(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Ve(e){return new Float32Array([e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]])}function X(e,t){return new Float32Array([e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]])}function He(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float32Array([i,0,-a,a*r,n,i*r,a*n,-r,i*n])}function Ue(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??\`シェーダーの翻訳に失敗\`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??\`シェーダーのリンクに失敗\`);return r}var We=Math.PI/180;function Ge(e,t,n){let r=t*We/2,i=n*We/2,a=e*We/2,o=Math.cos(r),s=Math.cos(i),c=Math.cos(a),l=Math.sin(r),u=Math.sin(i),d=Math.sin(a);return[o*s*c-l*u*d,l*s*c-o*u*d,o*u*c+l*s*d,o*s*d+l*u*c]}function Ke(e,t){return[e[0]*t[0]-e[1]*t[1]-e[2]*t[2]-e[3]*t[3],e[0]*t[1]+e[1]*t[0]+e[2]*t[3]-e[3]*t[2],e[0]*t[2]-e[1]*t[3]+e[2]*t[0]+e[3]*t[1],e[0]*t[3]+e[1]*t[2]-e[2]*t[1]+e[3]*t[0]]}var qe=e=>[e[0],-e[1],-e[2],-e[3]];function Je(e){let t=Math.hypot(e[0],e[1],e[2],e[3])||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]}function Ye(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=t;if(r<0&&(r=-r,i=[-t[0],-t[1],-t[2],-t[3]]),r>.9995)return Je([e[0]+(i[0]-e[0])*n,e[1]+(i[1]-e[1])*n,e[2]+(i[2]-e[2])*n,e[3]+(i[3]-e[3])*n]);let a=Math.acos(r),o=Math.sin(a),s=Math.sin((1-n)*a)/o,c=Math.sin(n*a)/o;return[e[0]*s+i[0]*c,e[1]*s+i[1]*c,e[2]*s+i[2]*c,e[3]*s+i[3]*c]}function Xe(e){let t=-e*We/2;return[Math.cos(t),0,0,Math.sin(t)]}function Ze(e){let[t,n,r,i]=e;t<0&&(t=-t,n=-n,r=-r,i=-i);let a=2*Math.acos(Math.min(1,t)),o=Math.sqrt(Math.max(0,1-t*t));return o<1e-8?[n*2,r*2,i*2]:[n/o*a,r/o*a,i/o*a]}var Qe=class{base=null;lastT=0;last=null;recenter;dead;limit;constructor(e={}){this.recenter=e.recenterSec??4,this.dead=(e.deadbandDeg??.05)*We,this.limit=(e.limitDeg??30)*We}reset(){this.base=null,this.last=null}update(e,t,n,r,i){let a=Xe(r),o=Ke(a,Ke(Ge(e,t,n),qe(a)));this.base||(this.base=o,this.lastT=i);let s=Math.max(0,Math.min(1,(i-this.lastT)/1e3));this.lastT=i,this.recenter>0&&s>0&&(this.base=Ye(this.base,o,1-Math.exp(-s/this.recenter)));let c=Ze(Ke(qe(this.base),o)),l={rx:Math.max(-this.limit,Math.min(this.limit,c[0])),ry:Math.max(-this.limit,Math.min(this.limit,c[1]))};return this.last&&Math.abs(l.rx-this.last.rx)<this.dead&&Math.abs(l.ry-this.last.ry)<this.dead?null:(this.last=l,l)}},$e={glow:0,angleOffset:0,periodScale:1,grain:0,noBlend:!1};function et(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function tt(e,t){let n=await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer();return new Uint8Array(n)}async function nt([e,t,n]){let r=await tt(et(n),new DecompressionStream(\`gzip\`));if(r.length!==e*t*4)throw Error(\`画像の大きさが合いません\`);return{width:e,height:t,data:new Uint8ClampedArray(r.buffer,r.byteOffset,r.byteLength)}}var rt=Math.PI/180,Z=30*rt,Q=35*rt,it=(e,t,n)=>Math.min(n,Math.max(t,e)),$=e=>document.getElementById(e),at=[{id:\`room\`,name:\`部屋\`},{id:\`window\`,name:\`窓ぎわ\`},{id:\`desk\`,name:\`卓上ライト\`},{id:\`sun\`,name:\`太陽\`},{id:\`studio\`,name:\`スタジオ\`},{id:\`phone\`,name:\`スマホのライト\`}];async function ot(){let e=$(\`msg\`),t=JSON.parse($(\`holo-data\`).textContent),n=new Map;for(let[e,r]of Object.entries(t.images))n.set(e,await nt(r));let r=Oe(De(t.card).card,n),i=$(\`view\`),a=$(\`stage\`),o=new Ie(i,r);if(matchMedia(\`(color-gamut: p3)\`).matches&&o.setColorSpace(\`display-p3\`),t.env)try{o.setEnv(await createImageBitmap(new Blob([et(t.env)],{type:\`image/png\`}),{colorSpaceConversion:\`none\`,premultiplyAlpha:\`none\`}))}catch{}for(let[e,n]of[[\`outdoor\`,t.envOut],[\`studio\`,t.envStudio]])if(n)try{o.setScenery(e,await createImageBitmap(new Blob([et(n)],{type:\`image/png\`}),{colorSpaceConversion:\`none\`,premultiplyAlpha:\`none\`}))}catch{}let s={...$e,...t.look},c=$(\`glowView\`),l=c.getContext(\`2d\`),u=document.createElement(\`canvas\`),d=document.createElement(\`canvas\`),f=u.getContext(\`2d\`),p=d.getContext(\`2d\`);c.style.opacity=s.glow>0?String(s.glow):\`0\`;let m=()=>{if(!(s.glow>0))return;let e=Math.max(8,Math.round(i.width/6)),t=Math.max(8,Math.round(i.height/6));(u.width!==e||u.height!==t)&&(u.width=c.width=e,u.height=c.height=t,d.width=Math.max(4,Math.round(e/3)),d.height=Math.max(4,Math.round(t/3))),f.clearRect(0,0,e,t),f.drawImage(i,0,0,e,t),p.clearRect(0,0,d.width,d.height),p.drawImage(u,0,0,d.width,d.height),l.globalCompositeOperation=\`copy\`,l.drawImage(d,0,0,e,t),l.globalCompositeOperation=\`destination-in\`,l.drawImage(u,0,0),l.globalCompositeOperation=\`source-over\`},h=$(\`lightsBtn\`);h.hidden=!r.layers.some(e=>e.glow);let g=!1,_=1,v=0;h.addEventListener(\`click\`,()=>{g=!g,g&&(v=performance.now()),h.textContent=g?\`💡 電気をつける\`:\`🌙 電気を消す\`,a.classList.toggle(\`off\`,g),A=!0});let y=r.layers.map((e,t)=>s.layerOn?.[t]!==!1),b=s.depths&&s.depths.length===r.layers.length?s.depths:void 0,x=ke.some(e=>e.id===s.light)?s.light:\`room\`,S=s.elev,C=s.ambient,w=s.room,T={rx:0,ry:0},E={rx:0,ry:0},D=!0,O=!1,k=!1,A=!0;i.addEventListener(\`webglcontextlost\`,e=>{e.preventDefault()}),i.addEventListener(\`webglcontextrestored\`,()=>{o.restore(),A=!0});let j=0,M={x:0,y:0,t:0},N={rx:0,ry:0},P=$(\`lights\`),F=at.some(e=>e.id===x)?at:[{id:x,name:ke.find(e=>e.id===x).name.replace(/（.*$/,\`\`)},...at],I=()=>{for(let e of P.children)e.classList.toggle(\`on\`,e.dataset.id===x)};for(let e of F){let t=document.createElement(\`button\`);t.type=\`button\`,t.textContent=e.name,t.dataset.id=e.id,t.addEventListener(\`click\`,()=>{x=e.id;let t=ke.find(t=>t.id===e.id);e.id===s.light?{elev:S,ambient:C,room:w}=s:(S=t.elev??45,C=t.ambient,w=t.room),I(),A=!0}),P.append(t)}I(),a.addEventListener(\`pointerdown\`,e=>{if(!O){try{a.setPointerCapture(e.pointerId)}catch{}k=!0,D=!1,M={x:e.clientX,y:e.clientY,t:performance.now()},N.rx=N.ry=0}}),a.addEventListener(\`pointermove\`,e=>{if(!k)return;let t=a.getBoundingClientRect(),n=performance.now(),r=Math.max(1,n-M.t)/1e3,i=(e.clientY-M.y)/t.height*2.4*Z,o=(e.clientX-M.x)/t.width*2.4*Q;T={rx:it(T.rx+i,-1.3*Z,1.3*Z),ry:it(T.ry+o,-1.3*Q,1.3*Q)},N.rx=N.rx*.6+i/r*.4,N.ry=N.ry*.6+o/r*.4,M={x:e.clientX,y:e.clientY,t:n}});let L=()=>{k&&(k=!1,performance.now()-M.t>80?N.rx=N.ry=0:(N.rx*=.6,N.ry*=.6))};a.addEventListener(\`pointerup\`,L),a.addEventListener(\`pointercancel\`,L),$(\`front\`).addEventListener(\`click\`,()=>{T={rx:0,ry:0},N.rx=N.ry=0,D=!1,R.reset()});let R=new Qe({recenterSec:4,deadbandDeg:.05,limitDeg:30}),z=$(\`sensor\`);typeof DeviceOrientationEvent<\`u\`&&matchMedia(\`(pointer: coarse)\`).matches||(z.hidden=!0),z.addEventListener(\`click\`,async()=>{if(O){O=!1,z.classList.remove(\`on\`),e.textContent=\`指で動かすと傾きます\`;return}if(!window.isSecureContext){e.textContent=\`このページの開き方では傾きセンサーが使えません。指で動かしてください\`;return}let t=DeviceOrientationEvent;if(typeof t.requestPermission==\`function\`)try{if(await t.requestPermission()!==\`granted\`){e.textContent=\`傾きセンサーが許可されませんでした\`;return}}catch{e.textContent=\`傾きセンサーが使えません\`;return}O=!0,D=!1,R.reset(),z.classList.add(\`on\`),e.textContent=\`今の持ち方を真ん中にしました\`;let n=B;setTimeout(()=>{O&&B===n&&(e.textContent=\`傾きセンサーの値が来ません。指で動かしてください\`)},1500)});let B=0;window.addEventListener(\`deviceorientation\`,e=>{if(!O||document.hidden||e.beta===null||e.gamma===null)return;B++;let t=screen.orientation?.angle??0,n=R.update(e.alpha??0,e.beta,e.gamma,t,performance.now());n&&(T={rx:it(n.rx,-Z*1.3,Z*1.3),ry:it(n.ry,-Q*1.3,Q*1.3)})});let V=performance.now(),H=\`\`,U=e=>{let t=Math.min(.1,(e-V)/1e3);if(V=e,!k&&Math.abs(N.rx)+Math.abs(N.ry)>.002){T={rx:it(T.rx+N.rx*t,-1.3*Z,1.3*Z),ry:it(T.ry+N.ry*t,-1.3*Q,1.3*Q)};let e=Math.exp(-t*7);N.rx*=e,N.ry*=e}if(D&&!O){let t=e/1e3;T={rx:4*rt*Math.sin(t*.9),ry:9*rt*Math.sin(t*.55+1)}}let n=1-Math.exp(-t*9);E.rx+=(T.rx-E.rx)*n,E.ry+=(T.ry-E.ry)*n;let r=k||Math.abs(N.rx)+Math.abs(N.ry)>.05;if(j+=(+!!r-j)*(1-Math.exp(-t*(r?12:5))),Math.abs(+!!r-j)<.001&&(j=+!!r),o.lost){requestAnimationFrame(U);return}o.resize(Math.min(1.6,window.devicePixelRatio||1));{let e=g?.006:1;_+=(e-_)*(1-Math.exp(-t*(g?4:6))),Math.abs(e-_)<.002&&(_=e)}let a=(1-_)/.994*(1+(g?(e-v)/1e3:0)/4)**-1.2,c=[E.rx.toFixed(5),E.ry.toFixed(5),j.toFixed(4),x,S,i.width,i.height,_.toFixed(3),a.toFixed(3)].join(\`|\`);if(c!==H||A){H=c,A=!1;let e=ke.find(e=>e.id===x),t={power:s.power,ambient:C,room:w,angleOffset:s.angleOffset,periodScale:s.periodScale,grain:s.grain,noBlend:s.noBlend,view:0,spinAA:!0,noGlare:!!s.noGlare,...b?{depths:b}:{},...s.order2===void 0?{}:{order2:s.order2},...s.blaze===void 0?{}:{blaze:s.blaze},...s.multiplex===void 0?{}:{multiplex:s.multiplex},...s.scratch===void 0?{}:{scratch:s.scratch},...s.iridescence===void 0?{}:{iridescence:s.iridescence},...s.filmNm===void 0?{}:{filmNm:s.filmNm},...s.defect===void 0?{}:{defect:s.defect},lit:_,glowLevel:a};o.draw({rot:He(E.rx,E.ry),tiltGeometry:!s.flat,geoRot:s.flat&&j>0&&!O?He(E.rx*j,E.ry*j):void 0,square:s.flat,light:e,lightDir:je(S,s.azim),exposure:s.exposure,parallax:s.parallax,sigma:s.sigma,holoGain:s.holoGain,over:s.over,cross:s.cross,darkness:s.darkness,layerOn:y,tune:t}),m()}requestAnimationFrame(U)};requestAnimationFrame(U)}ot().catch(e=>{let t=document.getElementById(\`msg\`);t&&(t.textContent=\`表示できません: \${e.message}\`)})})();`;export{e as default};