var e={"stamp:star":`星`,"stamp:heart":`ハート`,"stamp:crown":`王冠`,"stamp:gem":`宝石`,"stamp:clover":`四つ葉`,"stamp:mystery":`はてな`};function t(t){return typeof t==`string`&&Object.hasOwn(e,t)}var n={"stamp:star":[`#a65311`,`#ffb42f`,`#ffdd6a`,`#fff6bd`],"stamp:heart":[`#b32556`,`#f24e88`,`#ff83af`,`#ffd7df`],"stamp:crown":[`#562aa2`,`#9254df`,`#c592ff`,`#ffe1ff`],"stamp:gem":[`#125fa1`,`#259eeb`,`#64dbf5`,`#dbfbff`],"stamp:clover":[`#087554`,`#1bc48c`,`#70ebaa`,`#dcffcf`],"stamp:mystery":[`#36415e`,`#8996b6`,`#c1cde1`,`#ffffff`]};function r(e){switch(e){case`stamp:star`:return new Path2D(`M-5 -39 Q0 -50 5 -39 L15 -19 L38 -16 Q50 -15 41 -6 L24 11 L28 34 Q30 46 19 40 L0 30 L-19 40 Q-30 46 -28 34 L-24 11 L-41 -6 Q-50 -15 -38 -16 L-15 -19Z`);case`stamp:heart`:return new Path2D(`M0 41 C-11 33 -44 10 -44 -13 C-44 -39 -16 -48 0 -28 C16 -48 44 -39 44 -13 C44 10 11 33 0 41Z`);case`stamp:crown`:return new Path2D(`M-42 -19 Q-43 -25 -38 -22 L-20 -9 L-3 -33 Q0 -38 3 -33 L20 -9 L38 -22 Q43 -25 42 -19 L33 22 L-33 22Z M-28 27 H28 A5 5 0 0 1 28 37 H-28 A5 5 0 0 1 -28 27Z`);case`stamp:gem`:return new Path2D(`M-26 -33 H26 L46 -10 L0 41 L-46 -10Z`);case`stamp:clover`:{let e=new Path2D,t=new Path2D(`M1.8 -7 C3 -42 31 -49 31 -31 C49 -31 42 -3 7 -1.8 Q1.5 -1.5 1.8 -7Z`);for(let n=0;n<4;n++)e.addPath(t,new DOMMatrix().rotate(90*n));return e}case`stamp:mystery`:{let e=new Path2D;for(let t=0;t<32;t++){let n=t*Math.PI/16,r=t%2?39:45;e.lineTo(r*Math.cos(n),r*Math.sin(n))}return e.closePath(),e}}}function i(e,t=768){let i=document.createElement(`canvas`);i.width=i.height=t;let a=i.getContext(`2d`),o=t/110;a.translate(t*.5,t*.535),a.scale(o,o);let[s,c,l,u]=n[e],d=r(e),f=a.createLinearGradient(-24,-39,24,39);for(let[e,t]of[[0,l],[.15,c],[.32,l],[.38,u],[.45,l],[.72,c],[.91,l],[1,c]])f.addColorStop(e,t);if(a.lineJoin=`round`,a.lineCap=`round`,a.lineWidth=2,a.strokeStyle=s,a.stroke(d),a.fillStyle=f,a.fill(d),a.save(),a.clip(d),a.translate(0,1.15),a.strokeStyle=u,a.lineWidth=2,a.stroke(d),a.translate(0,-2.4),a.strokeStyle=s,a.globalAlpha=.55,a.stroke(d),a.restore(),a.save(),a.scale(.87,.87),a.lineWidth=1.35,a.strokeStyle=u,e===`stamp:crown`?a.stroke(new Path2D(`M-42 -18 L-22 -4 L0 -32 L22 -4 L42 -18 L34 20 H-34Z`)):a.stroke(d),a.restore(),a.save(),a.globalCompositeOperation=`destination-out`,a.fillStyle=`#000`,e===`stamp:gem`)a.lineWidth=1.8,a.stroke(new Path2D(`M-42 -10 H42 M-25 -31 L-15 -10 L0 36 L15 -10 L25 -31 M-15 -10 L0 -32 L15 -10`));else if(e===`stamp:crown`){a.fill(new Path2D(`M0 -14 L8 0 L0 13 L-8 0Z`));for(let e of[-22,22])a.beginPath(),a.arc(e,6,4,0,Math.PI*2),a.fill()}else e===`stamp:mystery`&&(a.lineWidth=8.5,a.stroke(new Path2D(`M-13 -11 C-13 -27 14 -27 14 -11 C14 1 0 -1 0 10`)),a.beginPath(),a.arc(0,23,5,0,Math.PI*2),a.fill());if(a.restore(),e===`stamp:star`||e===`stamp:heart`){a.fillStyle=u;let[t,n]=e===`stamp:heart`?[-23,-16]:[-16,-8];a.translate(t,n),a.fill(new Path2D(`M0 -9 Q1 -1 8 0 Q1 1 0 9 Q-1 1 -8 0 Q-1 -1 0 -9Z`)),a.beginPath(),a.arc(8,-8,2.1,0,Math.PI*2),a.fill()}return i}var a={aurora:10,pearl:11,crystal:12,glitter:13,matte:14,mirrorFilm:15,satin:16,washi:17,frost:18,reflector:19,kraft:20,velvet:21},o=[{id:`aurora`,name:`オーロラ`,note:`淡い偏光`},{id:`pearl`,name:`パール`,note:`真珠の光沢`},{id:`crystal`,name:`クリスタル`,note:`砕いた宝石`},{id:`glitter`,name:`グリッター`,note:`大粒のラメ`},{id:`matte`,name:`マット黒`,note:`黒のつや消し`},{id:`mirrorFilm`,name:`ミラー`,note:`鏡面仕上げ`},{id:`satin`,name:`サテン`,note:`絹のような金属`},{id:`washi`,name:`和紙`,note:`繊維と金銀箔`},{id:`frost`,name:`フロスト`,note:`すりガラス調`},{id:`reflector`,name:`反射`,note:`ライトで輝く`},{id:`kraft`,name:`クラフト`,note:`素朴な紙肌`},{id:`velvet`,name:`ベルベット`,note:`起毛した布`}],s=e=>[`paper`,`washi`,`kraft`,`velvet`,`matte`,`devilGreen`].includes(e);function c(e){return t(e)||typeof e==`string`&&e.length<=2e6&&/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(e)?e:``}var l={gold:`金箔`,silver:`銀箔`,gloss:`ツヤ`,matte:`マット`,holo:`ホロ`,white:`白引き`,aurora:`オーロラ`,pearl:`パール`,crystal:`クリスタル`,glitter:`ラメ`,mirrorFilm:`ミラー`,satin:`サテン`,washi:`和紙`,frost:`フロスト`,reflector:`反射`,kraft:`クラフト`,velvet:`ベルベット`},u={...a,gold:1,silver:2,gloss:3,matte:4,holo:5,white:6},d={touch:`タップした範囲`,brush:`手描きのみ`,color:`同じ色すべて`,figure:`絵全体`,ground:`背景`,title:`名前`,rim:`ふち`},f=1024,p={none:`なし`,matte:`マット`,gloss:`光沢`,dome:`ぷっくり樹脂`,lacquer:`漆ツヤ`},m={none:`なし`,under:`下地ホロ`,over:`全面ホロ`,dual:`二重ホロ`},h={none:`元の柄`,star:`星`,heart:`ハート`,snow:`雪の結晶`,shards:`砕けガラス`},g={none:`標準`,dot:`網点`,dry:`かすれ`,fiber:`繊維`,dust:`梨地`,brush:`ブラッシュ`,antique:`いぶし`},_={holo:`ホロ`,pearl:`パール`,gold:`金箔`,silver:`銀箔`,paper:`紙`};function v(e){return typeof e==`string`&&Object.hasOwn(_,e)?e:`holo`}var y={filmSize:100,filmAngle:0,filmHue:0,filmPower:55,coat:`none`,film:`none`,motif:`none`,grain:`none`,density:100,black:50,opacity:100,metal:`champagne`,size:100,angle:0,depth:55,haze:0,hue:0,sparkle:55},b=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,x=(e,t)=>typeof t==`string`&&Object.hasOwn(e,t);function ee(e){let t=e&&typeof e==`object`?e:{};return{filmSize:b(t.filmSize,50,200,b(t.size,50,200,100)),filmAngle:b(t.filmAngle,-90,90,b(t.angle,-90,90,0)),filmHue:b(t.filmHue,0,360,b(t.hue,0,360,0)),filmPower:b(t.filmPower,0,100,b(t.sparkle,0,100,55)),coat:x(p,t.coat)?t.coat:`none`,film:x(m,t.film)?t.film:`none`,motif:x(h,t.motif)?t.motif:`none`,grain:x(g,t.grain)?t.grain:`none`,density:b(t.density,40,220,100),black:b(t.black,0,100,50),opacity:b(t.opacity,10,100,100),metal:t.metal===`silver`||t.metal===`gold`?t.metal:`champagne`,size:b(t.size,50,200,100),angle:b(t.angle,-90,90,0),depth:b(t.depth,5,100,55),haze:b(t.haze,0,100,0),hue:b(t.hue,0,360,0),sparkle:b(t.sparkle,0,100,55)}}function S(e){if(!Array.isArray(e))return{};let t=[],n=f;for(let r of e.slice(0,80)){if(!n||!Array.isArray(r?.points)||r.points.length<2)continue;let e=Math.min(n,Math.floor(r.points.length/2)),i=r.points.slice(0,e*2).map(e=>b(e,-10,10,0)),a=r.remove===!0?100:b(r.opacity,1,100,100);t.push({remove:r.remove===!0,radius:b(r.radius,1e-4,.5,.015),points:i,...a<100?{opacity:a}:{}}),n-=e}return t.length?{strokes:t}:{}}function C(e,t,n){if(!e.strokes?.length)return{};let r=Math.min(t.w,t.h);return{strokes:e.strokes.map(e=>({...e,radius:n?e.radius/r:e.radius*r,points:e.points.map((e,r)=>{let i=r%2?t.h:t.w,a=r%2?t.y:t.x;return n?(e-a)/i:a+e*i})}))}}function te(e,t,n,r,i,a){let o=Math.max(.7,Math.min(.035,r.radius)*Math.min(t,n)),s=r.remove?1:(r.opacity??100)/100,c=i*t-.5,l=a*n-.5,u=Math.min(t-1,c+o+1),d=Math.min(n-1,l+o+1);for(let n=Math.max(0,Math.floor(l-o-1));n<=d;n++)for(let i=Math.max(0,Math.floor(c-o-1));i<=u;i++){let a=Math.min(255,Math.round(255*(o+.5-Math.hypot(i-c,n-l))));a>0&&(e[n*t+i]=r.remove?Math.min(e[n*t+i],255-a):Math.max(e[n*t+i],Math.round(a*s)))}}function w(e){return Array.isArray(e)?e.slice(0,24).flatMap(e=>e&&x(d,e.zone)&&x(l,e.finish)?[{...S(e.strokes),...e.inside===!0?{inside:!0}:{},...Array.isArray(e.anchor)&&e.anchor.length===2?{anchor:e.anchor.map(e=>b(e,-10,10,.5))}:{},zone:e.zone,finish:e.finish,x:b(e.x,0,1,.5),y:b(e.y,0,1,.5),tolerance:b(e.tolerance,4,160,42),power:b(e.power,5,100,85)}]:[]):[]}function T(e,t){return e.anchor?{...e,...C(e,t,!1),x:t.x+e.anchor[0]*t.w,y:t.y+e.anchor[1]*t.h}:e.strokes?{...e,strokes:e.strokes.slice()}:e}function E(e,t){return{...e,...C(e,t,!0),anchor:[(e.x-t.x)/t.w,(e.y-t.y)/t.h]}}function D(e,t,n,r,i=!1){let{width:a,height:o,data:s}=e,c=a*o,l=new Uint8Array(c),u=Math.min(o-1,Math.floor(r.y*o))*a+Math.min(a-1,Math.floor(r.x*a)),d=r.zone===`color`||r.zone===`touch`;if(d&&r.x>=0&&r.y>=0&&r.x<=1&&r.y<=1){let e=4*u,t=t=>{let i=4*t;if(s[e+3]<16)return s[i+3]<128;if(s[i+3]<16||n&&n[t]>=128)return!1;let a=s[e]-s[i],o=s[e+1]-s[i+1],c=s[e+2]-s[i+2];return(a*a+1.5*o*o+c*c)/3.5+.23*((a-o)**2+(o-c)**2+(a-c)**2)<=r.tolerance**2};if(r.zone===`color`)for(let e=0;e<c;e++)t(e)&&(l[e]=255);else{let e=new Int32Array(c),n=0,r=r=>{!l[r]&&t(r)&&(l[r]=255,e[n++]=r)};for(r(u);n;){let t=e[--n];t%a&&r(t-1),t%a<a-1&&r(t+1),t>=a&&r(t-a),t<c-a&&r(t+a)}}for(let t=0;t<c;t++)l[t]&&(l[t]=s[e+3]<16?255-s[4*t+3]:s[4*t+3])}else if(!d&&r.zone!==`brush`){let e=Math.max(1,Math.round(Math.min(a,o)*.012));for(let i=0;i<c;i++)if(r.zone===`title`&&(l[i]=n?.[i]??0),r.zone===`ground`&&(l[i]=255-t[i]),r.zone===`figure`&&(l[i]=t[i]),r.zone===`rim`){let n=i%a,r=Math.floor(i/a);l[i]=t[i]&&(n<e||n>=a-e||r<e||r>=o-e||Math.min(t[i-e],t[i+e],t[i-a*e],t[i+a*e])<128)?255:0}}for(let e of r.strokes??[])for(let t=0;t<e.points.length;t+=2)te(l,a,o,e,e.points[t],e.points[t+1]);if(r.inside&&r.zone!==`title`&&r.zone!==`ground`)for(let e=0;e<c;e++)l[e]=Math.min(l[e],i?s[4*e+3]:t[e]);if(r.zone!==`title`&&n)for(let e=0;e<c;e++)n[e]>127&&(l[e]=0);return l}function O(e,t,n,r,i=!1){let{width:a,height:o}=e,s=new Uint8Array(a*o*4);for(let r=0;r<t.length;r++)s[4*r]=Math.max(i?e.data[4*r+3]:t[r],n?.[r]??0),s[4*r+3]=255;for(let a of r){let r=D(e,t,n,a,i);for(let e=0;e<r.length;e++)r[e]&&(s[4*e+1]=u[a.finish],s[4*e+2]=Math.round(r[e]*a.power/100))}return{width:a,height:o,data:s}}var k=.2,A={...a,prism:1,holo:2,blackholo:3,silver:4,gold:5,silvermono:6,goldmono:7,clear:8,paper:9,charm:22,devil:23,devilGreen:24,angel:25},j=.3,ne=2/1e3/j,re=[0,Math.SQRT1_2,Math.SQRT1_2];function M(e,t){let n=t*Math.PI/180,[,r,i]=re;return e===`horizontal`?-(1+i)*Math.sin(n):Math.sin(n)+r*(Math.cos(n)-1)+i*Math.sin(n)}function N(e,t,n){let r=(e-.5)*n[0],i=(.5-t)*n[1],a=Math.hypot(r,i,j);return[-r/a,-i/a]}function ie(e,t,n){let r=e.span,i=e.shift??0;if(e.kind===`static`)return n;if(e.kind===`framesXY`){let a=e.gridNX??1,o=Math.max(1,Math.floor(e.frames.length/a)),s=t%a,c=Math.floor(t/a);return[n[0]+i+r*(a>1?2*s/(a-1)-1:0),n[1]+(e.shiftY??0)+(e.spanY??1)*(o>1?2*c/(o-1)-1:0)]}let a=e.frames.length-1,o=i+r*(a>0?2*t/a-1:0);return e.kind===`framesX`?[n[0]+o,n[1]]:[n[0],n[1]+o]}var P=class{color;mat;width;height;constructor(e,t){this.width=e,this.height=t,this.color=new Uint8Array(e*t*4),this.mat=new Uint8Array(e*t*4)}set(e,t,n,r,i,a,o){let s=e*4;this.color[s]=B(t[0]),this.color[s+1]=B(t[1]),this.color[s+2]=B(t[2]),this.color[s+3]=B(n);let c=r%Math.PI;c<0&&(c+=Math.PI),this.mat[s]=Math.round(c/Math.PI*255),this.mat[s+1]=B((i-k)/1.8),this.mat[s+2]=B(a),this.mat[s+3]=B(o)}frame(){return{color:this.color,mat:this.mat}}},F=e=>e.layers.some(e=>e.kind===`framesX`&&e.frames.length>3),I=e=>e.layers.some(e=>e.volume?.color===`kitsune`),L=e=>F(e)||I(e)||e.layers.some(e=>e.motion===`portrait`||e.volume?.color===`curtain`);function R(e,t){return e.stock===`reflector`||!!e.studio?.retro||e.layers.some((e,n)=>!!e.float&&t?.[n]!==!1)}function z(){return{title:``,width:8,height:8,cardSize:[.048,.048],corner:.003,w0:[0,Math.SQRT1_2],structure:`emboss`,layers:[{name:``,depth:0,kind:`static`,frames:[new P(8,8).frame()],span:1,snap:!1}]}}function B(e){return Math.max(0,Math.min(255,Math.round(e*255)))}var V=[`kinematic`,`radial`,`glitter`,`linear`,`art`,`lens`,`concentric`,`colordots`,`burst`,`prism-square`,`prism-checker`,`prism-tri`,`prism-fan`,`prism-bubble`,`prism-cross`,`prism-star`,`prism-stripe`,`prism-crack`,`prism-sand`,`prism-rainbow`,`prism-fanrev`,`prism-bigfan`,`prism-bigtri`,`prism-grid`,`prism-flowv`];function H(e){return V.includes(e)}function U(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var W=64,ae=8,G=new Float64Array(12291),oe=new Uint8Array(4096);function se(e,t){let n=e+ae,r=t+ae,i=n>=0&&n<W&&r>=0&&r<W,a=i?n*W+r:4096,o=a*3;return i&&oe[a]||(G[o]=U(e,t),G[o+1]=U(t+31,e+17),G[o+2]=U(e+7,t+3),i&&(oe[a]=1)),o}function K(e,t,n,r=4){return(U(Math.floor(e/r)+911,Math.floor(t/r)+37)-.5)*n}var ce=[[0,640],[1/12,605],[1/6,578],[1/3,530],[1/2,492],[2/3,462],[.78,440],[.92,420],[.93,645],[1,640]];function le(e){for(let t=1;t<ce.length;t++){let[n,r]=ce[t];if(e<=n){let[i,a]=ce[t-1];return a+(r-a)*(e-i)/(n-i)}}return 640}var ue=.08;function de(e,t,n,r,i,a,o=[0,Math.SQRT1_2]){let s=Math.hypot(o[0],o[1]),c=440/a,l=Math.max(e,t,n),u=Math.min(e,t,n),d=.2126*e+.7152*t+.0722*n,f=l>0?(l-u)/l:0,p=0;if(l>u){let r=l-u;p=l===e?((t-n)/r+6)%6:l===t?(n-e)/r+2:(e-t)/r+4,p/=6}let m=Math.floor(r*c),h=Math.floor(i*c),g=U(m+17,h+5)<Math.min(1,f*2.5)?le(p):[615,540,465][Math.floor(U(m+3,h+29)*3)%3],_=Math.asin(Math.min(1,ue*Math.sqrt(-Math.log(Math.max(d,.003)))/s)),v=U(m+101,h+7)<.5?-1:1;return{angle:Math.atan2(-o[1],o[0])+v*_,period:g/(1e3*s)}}function fe(e,t,n,r,i,a){let o=440/a,s=Math.max(e,t,n),c=Math.min(e,t,n),l=.2126*e+.7152*t+.0722*n,u=s>0?(s-c)/s:0,d=0;if(s>c){let r=s-c;d=s===e?((t-n)/r+6)%6:s===t?(n-e)/r+2:(e-t)/r+4,d/=6}let f=Math.min(1,u*2.5),p=d*Math.PI,m=(.15+l*.7)*Math.PI,h=p-m;h-=Math.PI*Math.round(h/Math.PI);let g=m+h*f+K(r*o,i*o,.2,2),_=l*1.7+d*.6+.13;return{angle:g,period:.62+.4*(_-Math.floor(_))}}var pe={"prism-square":[1,9,0],"prism-grid":[1,16,0],"prism-checker":[1,9,1],"prism-tri":[2,40,0],"prism-bigtri":[2,80,0],"prism-fan":[3,30,0],"prism-fanrev":[3,30,1],"prism-bigfan":[3,60,0],"prism-bubble":[4,34,0],"prism-rainbow":[5,0,0],"prism-flowv":[5,0,0],"prism-sand":[5,0,0]},me=[1,.86,1.12,.93,1.2,.8,1.06,.97],he=me.map(e=>1+(e-1)*.64),ge=.155,_e=540/(1e3*Math.SQRT1_2);function q(e,t,n,r,i=!1){let a=Math.atan2(t,e),o=i?0:(n%7+7)%7*.13,s=Math.floor((a/(2*Math.PI)+.5)*32+o),c=((s+.5-o)/32-.5)*2*Math.PI,l=me[((s+n)%8+8)%8],u=i?he[s%8]+(l-1)*ge:l;return{angle:c+r,period:_e*u}}function ve(e,t,n,r={}){let i=440/t,[a,o]=r.center??[.5,.42],s=a*t,c=o*n,l=Math.hypot(Math.max(s,t-s),Math.max(c,n-c))*i;switch(e){case`kinematic`:return(e,t)=>{let n=e*i,r=t*i,a=n*.025+r*.012,o=n*.06-r*.03,s=r*.09+2.2*Math.sin(a)+.8*Math.sin(o),c=2.2*.025*Math.cos(a)+.048*Math.cos(o),l=.09+2.2*.012*Math.cos(a)-.024*Math.cos(o),u=s*.5-Math.floor(s*.5)<.1;return{angle:Math.atan2(l,c)+K(n,r,.35),period:u?.98:.8}};case`radial`:return(e,t)=>{let n=(e-s)*i,r=(t-c)*i,a=Math.hypot(n,r);return{angle:Math.atan2(r,n)+K(e*i,t*i,.3),period:.65+.35*Math.min(1,a/l)}};case`glitter`:return(e,t)=>{let n=Math.floor(e*i/3),r=Math.floor(t*i/3);return{angle:U(n,r)*Math.PI,period:.6+.45*U(r+101,n+7)}};case`linear`:return(e,n)=>({angle:Math.PI/2+K(e*i,n*i,.12),period:.7+e/t*.3});case`lens`:case`concentric`:{let e=(r.radius??.2)*440;return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=Math.max(1,Math.hypot(r,a));return{angle:Math.atan2(a,r),period:Math.min(2,Math.max(.5,.85*e/o))}}}case`burst`:{let e=Array.from({length:97},(e,t)=>(t+(t>0&&t<96?(U(t,71)-.5)*.7:0))/96);return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=(Math.atan2(a,r)/(2*Math.PI)+1)%1,l=Math.floor(o*96);return o<e[l]?l=Math.max(0,l-1):l+1<=96&&o>=e[l+1]&&(l=Math.min(95,l+1)),{angle:Math.PI/2+(U(l,13)-.5)*2+K(t*i,n*i,.06),period:.6+.45*U(l,29)}}}case`prism-square`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return q(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0,!0)}}case`prism-checker`:{let e=440/9;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return q(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,((o+s)%2+2)%2==0?0:Math.PI/2)}}case`prism-tri`:case`prism-bigtri`:{let t=e===`prism-bigtri`?80:40,n=t*.866;return(e,r)=>{let a=e*i,o=r*i,s=1e9,c=0,l=0,u=0,d=Math.round(o/n);for(let e=d-1;e<=d+1;e++){let r=(e%2+2)%2==0?0:t/2,i=Math.round((a-r)/t);for(let d=-1;d<=1;d++){let f=(i+d)*t+r,p=e*n,m=Math.hypot(a-f,o-p);m<s&&(s=m,c=a-f,l=o-p,u=(i+d)*7+e*13)}}return q(c,l,u,0)}}case`prism-fan`:case`prism-fanrev`:case`prism-bigfan`:{let r=e===`prism-bigfan`?60:30,a=r*.75,o=e===`prism-fanrev`;return(e,s)=>{let c=e*i,l=o?440*n/t-s*i:s*i,u=Math.floor(l/a),d=(()=>{for(let e=u+2;e>=u-1;e--){let t=(e%2+2)%2==0?0:r,n=Math.round((c-t)/(2*r)),i=n*2*r+t,o=e*a;if(Math.hypot(c-i,l-o)<=r)return q(c-i,l-o,n*7+e*13,0)}return q(c,l-u*a,u,0)})();return o?{angle:-d.angle,period:d.period}:d}}case`prism-bubble`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/34),o=Math.floor(r/34);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,s=o+e,c=se(i,s),l=(i+.25+.5*G[c])*34,u=(s+.25+.5*G[c+1])*34,d=34*(.22+.3*G[c+2]);if(Math.hypot(n-l,r-u)<d)return{angle:Math.PI/2+(U(i+13,s+29)-.5)*1.2,period:.62+.42*U(s+53,i+37)}}let s=Math.floor(n/3),c=Math.floor(r/3);return{angle:U(s,c)*Math.PI,period:.62+.4*U(c+101,s+7)}};case`prism-cross`:return(e,t)=>{let n=Math.floor(e*i/30),r=Math.floor(t*i/30),a=Math.abs(e*i/30-n-.5),o=Math.abs(t*i/30-r-.5),s=.2*(1-1.5*Math.max(a,o)),c=.68+.3*U(n+3,r+11);return o<s?{angle:Math.PI/2+(U(n+21,r+4)-.5)*.9,period:c}:a<s?{angle:Math.PI/2+(U(r+8,n+33)-.5)*.9,period:.68+.3*U(r+14,n+6)}:{angle:Math.PI/2+(((n+r)%2+2)%2==0?.5:-.5),period:.95}};case`prism-star`:return(e,t)=>{let n=Math.floor(e*i/32),r=Math.floor(t*i/32),a=e*i/32-n-.5,o=t*i/32-r-.5,s=Math.hypot(a,o),c=Math.PI/5,l=Math.atan2(o,a)+Math.PI/2+U(n,r)*1.2,u=Math.abs(((l+c)/(2*c)%1+1)%1*2*c-c);return s<.42*(.42*Math.sin(c)/(Math.cos(u)*.42*Math.sin(c)-Math.sin(u)*(.42*Math.cos(c)-1)))?{angle:Math.PI/2+(U(n+9,r)-.5)*.5,period:.66+.34*U(r+2,n+5)}:{angle:Math.PI/2+(U(n+41,r+13)-.5)*1.2,period:.9}};case`prism-stripe`:return(e,t)=>{let n=Math.floor((e*i+t*i)/14);return{angle:Math.PI/2+((n%2+2)%2==0?.35:-.35)+(U(n,3)-.5)*.4,period:.64+.4*U(n,17)}};case`prism-crack`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/30),o=Math.floor(r/30),s=1e9,c=0,l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,u=o+e,d=Math.hypot(n-(i+U(i,u))*30,r-(u+U(u+31,i+17))*30);d<s&&(s=d,c=i,l=u)}return{angle:Math.PI/2+(U(c+5,l+71)-.5)*1.3,period:.62+.42*U(l+19,c+23)}};case`prism-grid`:{let e=440/16;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return q(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0)}}case`prism-flowv`:return(e,t)=>{let n=(t*i*.5+e*i)/300;return{angle:.5*Math.sin(t*i/55+e*i/80)+K(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case`prism-rainbow`:return(e,t)=>{let n=(e*i*.5+t*i)/300;return{angle:Math.PI/2+.5*Math.sin(e*i/55+t*i/80)+K(e*i,t*i,.1),period:.62+.42*(n-Math.floor(n))}};case`prism-sand`:return(e,t)=>{let n=Math.floor(e*i/1.5),r=Math.floor(t*i/1.5);return{angle:Math.PI/2+(U(n,r)-.5)*1.8,period:.6+.45*U(r+101,n+7)}};case`colordots`:{let e=((r.flow??0)+90)*Math.PI/180;return(t,n)=>{let r=Math.floor(t*i/2),a=Math.floor(n*i/2);return{angle:e+(U(r+7,a+3)-.5)*.24,period:.62+.4*U(a+41,r+13)}}}}}function J(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function ye(e){return[1.056*J(e,599.8,37.9,31)+.362*J(e,442,16,26.7)-.065*J(e,501.1,20.4,26.2),.821*J(e,568.8,46.9,40.5)+.286*J(e,530.9,16.3,31.1),1.217*J(e,437,11.8,36)+.681*J(e,459,26,13.8)]}function be([e,t,n]){return[3.2406*e-1.5372*t-.4986*n,-.9689*e+1.8758*t+.0415*n,.0557*e-.204*t+1.057*n]}function xe(e,t){let n=e*1e-9;return 3741771852e-25/(n**5*(Math.exp(.01438776877/(n*t))-1))}var Se=(()=>{let e=0;for(let t=380;t<=780;t+=1)for(let n of be(ye(t)))e=Math.max(e,n);return e})(),Ce=.6,we=e=>typeof e==`number`?{temp:e}:e;function Te(e,t){let n=Math.max(0,Math.min(1,(t-3e3)/3500)),r=590-40*n,i=e<r?50:62;return(.4+1.4*n)*Math.exp(-.5*((e-450)/10)**2)+Math.exp(-.5*((e-r)/i)**2)}var Ee=new Map;function De(e){let t=we(e);if(!t.led)return Ne(t.temp);let n=Ee.get(t.temp);if(!n){let e=0,r=0,i=0;for(let n=380;n<=780;n+=2){let a=Te(n,t.temp),[o,s,c]=ye(n);e+=o*a,r+=s*a,i+=c*a}let a=be([e,r,i]).map(e=>Math.max(0,e)),o=Math.max(...a);n=[a[0]/o,a[1]/o,a[2]/o],Ee.set(t.temp,n)}return n}function Oe(e,t){if(!t.led){let n=(xe(e,t.temp)/xe(560,t.temp))**.4;return[n,n,n]}let n=Te(e,t.temp)/Te(560,t.temp),r=De(t);return[n/Math.max(r[0],.05)**Ce,n/Math.max(r[1],.05)**Ce,n/Math.max(r[2],.05)**Ce]}function ke(e,t=!1){let n=new Float32Array(2048),r=we(e);for(let e=0;e<512;e++){let i=380+400*e/511,a=be(ye(i)),o=Oe(i,r);for(let r=0;r<3;r++)n[e*4+r]=(t?a[r]:Math.max(0,a[r]))*o[r]/Se;n[e*4+3]=1}return n}function Ae(e,t,n=!1){if(e<380||e>780)return[0,0,0];let r=be(ye(e)),i=Oe(e,we(t)),a=(e,t)=>(n?e:Math.max(0,e))*i[t]/Se;return[a(r[0],0),a(r[1],1),a(r[2],2)]}function je(e,t=!1){let n=1201,r=new Float64Array(3606);for(let i=0;i<n;i++){let n=Ae(i,e,t);for(let e=0;e<3;e++)r[(i+1)*3+e]=r[i*3+e]+n[e]}let i=(e,t)=>{let i=Math.max(0,Math.min(n,e)),a=Math.floor(i),o=i-a,s=r[a*3+t];return s+(r[Math.min(n,a+1)*3+t]-s)*o},a=new Float32Array(65536);for(let e=0;e<32;e++){let t=e/31,n=Math.max(1,400*t*t);for(let t=0;t<512;t++){let r=300+600*t/511,o=(e*512+t)*4;for(let e=0;e<3;e++)a[o+e]=(i(r+n/2+.5,e)-i(r-n/2+.5,e))/n;a[o+3]=1}}return a}function Me(e){let t=De(e);return[t[0]**.4,t[1]**.4,t[2]**.4]}function Ne(e){let t=0,n=0,r=0;for(let i=380;i<=780;i+=2){let a=xe(i,e),[o,s,c]=ye(i);t+=o*a,n+=s*a,r+=c*a}let i=be([t,n,r]).map(e=>Math.max(0,e)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}function Pe(e,t,n,r,i,a=1){return i*1e3*Math.abs(e*n+t*r)/a}function Fe(e,t,n,r){return-e*r+t*n}function Ie(e,t){let n=2166136261;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619)>>>0;let r=(n&65535)/65535*Math.PI*2,i=(.4+.6*((n>>>16)/65535))*.0015*t;return[Math.cos(r)*i,Math.sin(r)*i]}var Le=[638,532,462];function Re(e,t,n,r=!1){let i=[0,0,0],a=Math.max(1,Math.round(t));for(let o=0;o<a;o++){let s=Ae(e-t/2+(o+.5)*t/a,n,r);i[0]+=s[0]/a,i[1]+=s[1]/a,i[2]+=s[2]/a}return i}function ze(e){let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=-(i*l-o*s),f=i*c-a*s,p=t*u+n*d+r*f;return Math.abs(p)<1e-12?null:[u/p,(r*c-n*l)/p,(n*o-r*a)/p,d/p,(t*l-r*s)/p,(r*i-t*o)/p,f/p,(n*s-t*c)/p,(t*a-n*i)/p]}function Be(e,t=!1){let n=Le.map(n=>Re(n,25,e,t));return ze([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}var Ve=6500;function He(e=!1){let t=Be(Ve,e);return[t[0]+t[3]+t[6],t[1]+t[4]+t[7],t[2]+t[5]+t[8]]}function Ue(e,t,n=!1){let r=Re(e,90,t,n);return 1/Math.max(1e-6,.2126*r[0]+.7152*r[1]+.0722*r[2])}function We(e,t,n,r,i){let a=Math.min(1,Math.hypot(e,t)),o=Math.cos(n),s=-Math.sin(n),c=a>1e-4?(e*o+t*s)/a:1,l=Math.sqrt(Math.max(i*i-a*a*(1-c*c),0));return[r*(l-a*c),r*(l+a*c)]}function Ge(e,t,n,r,i=!1){let a=Math.max(r,.25),o=e*t/a,s=e*n/a;return i?[-s,o]:[o,s]}var Ke=[`direction`,`period`,`efficiency`,`width`,`specular`,`emission`,`height`],qe=.02,Je=.4,Ye=[620,540,460],Xe={grating:0,black:1,zero:2,mirror:3,glitter:4};function Ze(e,t,n){return(e>=0?e%7+1:0)<<5|(n&7)<<2|t&3}var Qe=.8,$e=.05,et=.6,tt=1.3,nt=2.3,rt=.005,it=.15,at=[[0,1],[-.55,1],[.55,1],[0,.72],[0,1.8]],ot={};function st(e=!1){let t=e?`s`:`c`;if(!ot[t]){let n=Ye.map(t=>Re(t,8,6500,e));ot[t]=ze([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}return ot[t]}var ct=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function lt(e){let t=e.map(ct),n=st(),r=[0,1,2].map(e=>Math.max(0,n[e]*t[0]+n[3+e]*t[1]+n[6+e]*t[2])),i=r[0]+r[1]+r[2];return i<=1e-6?null:[r[0]/i,r[1]/i,r[2]/i]}function ut(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function dt(e,t){let n=[],r=e.width*e.height,i=Math.max(1,Math.floor(r/2e4));for(let t=0;t<r;t+=i)e.data[t*4+3]<128||n.push([e.data[t*4]/255,e.data[t*4+1]/255,e.data[t*4+2]/255]);if(n.length===0)return[[.5,.5,.5]];let a=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],o=[...n].sort((e,t)=>a(e)-a(t)),s=Array.from({length:t},(e,n)=>[...o[Math.floor((n+.5)/t*o.length)]]);for(let e=0;e<12;e++){let e=s.map(()=>[0,0,0,0]);for(let t of n){let n=0,r=1e9;s.forEach((e,i)=>{let a=(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2;a<r&&(r=a,n=i)});let i=e[n];i[0]+=t[0],i[1]+=t[1],i[2]+=t[2],i[3]++}s=s.map((t,n)=>e[n][3]>0?[e[n][0]/e[n][3],e[n][1]/e[n][3],e[n][2]/e[n][3]]:t)}return s.sort((e,t)=>a(t)-a(e))}function ft(e){let t=[620,580,540,500,470,440],n=e.length;return e.map((e,r)=>{let i=Math.max(...e),a=Math.min(...e),o=i>0?(i-a)/i:0,s=.2126*e[0]+.7152*e[1]+.0722*e[2],c=e[0]>=e[1]&&e[1]>=e[2]&&o>.08&&o<.55&&s>.55,l=n>1?-20+40*r/(n-1):0;return c?{match:r,color:`art`,lightAt:[0,0],wide:!0,width:.25,intensity:1}:{match:r,color:t[r%t.length],lightAt:[l,0],width:.08,intensity:1}})}function pt(e){let t=e.maps??{};if(Object.values(t).some(e=>e!==void 0&&e!==``)||e.parts&&e.parts.length)return null;let n=e.default??{};if(n.color===`rainbow`||n.structure&&n.structure!==`grating`)return null;let r=typeof n.color==`string`&&n.color!==`art`?ut(n.color):null;return typeof n.color==`string`&&n.color!==`art`&&!r?null:{intensity:n.intensity??1,width:n.wide?Math.max(n.width??.25,.22):n.width??.08,specular:n.specular??0,lambda:typeof n.color==`number`?n.color:0,hex:r,wide:!!n.wide,lightAt:n.lightAt??[0,0]}}function mt(e){let t=Math.max(e[0],e[1],e[2]);return Math.max(0,Math.min(1,(t-.06)/.44))**.8}var Y=e=>Math.max(0,Math.min(255,Math.round(e*255))),ht=e=>e.wide?Math.max(e.width??.25,.22):e.width??.08;function gt(e,t,n,r,i,a){let{W:o,H:s,cardSize:c,frameW:l}=a,u=new Uint8Array(o*s*4),d=new Uint8Array(o*s*2),f=new Uint8Array(t.data),p={color:`art`,lightAt:[0,0],intensity:1,width:.08,wide:!1,specular:0,...e.default},{direction:m,period:h,efficiency:g,width:_}=n;if(!r&&!i&&!e.parts?.length&&typeof p.color==`number`&&(p.structure??`grating`)===`grating`&&!n.emission&&!n.specular&&!n.height&&m&&h&&g&&[t,m,h,g,_].every(e=>!e||e.data.length===o*s*4)){let e=Y(p.specular??0),t=Y((ht(p)-qe)/.38),n=Ze(-1,p.wide?2:0,Xe.grating);for(let r=0,i=0;r<u.length;r+=4,i+=2){if(!f[r+3])continue;let a=m.data[r];u[r]=a===255?0:a,u[r+1]=h.data[r],u[r+2]=g.data[r],u[r+3]=e,d[i]=_?_.data[r]:t,d[i+1]=n}return{matA:u,matB:d,color:f}}let v=e.parts??(i?ft(i):[]),y=new Map;v.forEach((e,t)=>{if(typeof e.match==`string`){let n=ut(e.match);n&&y.set(Math.round(n[0]*255)<<16|Math.round(n[1]*255)<<8|Math.round(n[2]*255),t)}});let b=[...y.entries()].map(([e,t])=>({r:e>>16,g:e>>8&255,b:e&255,j:t})),x=e=>{let t=y.get(e);if(t!==void 0)return t;let n=e>>16,r=e>>8&255,i=e&255,a=-1,o=3601;for(let e of b){let t=(n-e.r)**2+(r-e.g)**2+(i-e.b)**2;t<o&&(o=t,a=e.j)}return y.set(e,a),a},ee=new Map;v.forEach((e,t)=>{typeof e.match==`number`&&ee.set(e.match,t)});let S=new Map,C=(e,t)=>{if(!S.has(e)){let n=t.pattern&&H(t.pattern)&&t.pattern!==`art`?t.pattern:null;S.set(e,n?ve(n,o,s,{center:t.center,flow:t.flow,radius:t.radius}):null)}return S.get(e)},te=v.map(e=>({...p,...e})),w=(e,t)=>e?e.data[t*4]/255:-1,T=[p,...te].some(e=>e.structure===`mirror`&&e.bar),E=new Map,D=(e,t)=>{if(r){let t=e*4;return r.data[t+3]>=128?x(r.data[t]<<16|r.data[t+1]<<8|r.data[t+2]):-1}if(i){let e=0,n=1e9;return i.forEach((r,i)=>{let a=(t[0]-r[0])**2+(t[1]-r[1])**2+(t[2]-r[2])**2;a<n&&(n=a,e=i)}),ee.get(e)??-1}return-1};if(T)for(let e=0;e<o*s;e++){if(t.data[e*4+3]===0)continue;let n=D(e,[t.data[e*4]/255,t.data[e*4+1]/255,t.data[e*4+2]/255]),r=e%o,i=Math.floor(e/o),a=E.get(n)??[r,i,r,i];E.set(n,[Math.min(a[0],r),Math.min(a[1],i),Math.max(a[2],r),Math.max(a[3],i)])}let O=c[0]*1e3/o,A=n.height,j=null,ne=0,re=0;for(let e=0;e<s;e++)for(let r=0;r<o;r++){let i=e*o+r;if(t.data[i*4+3]/255<=0)continue;let a=[t.data[i*4]/255,t.data[i*4+1]/255,t.data[i*4+2]/255],m=D(i,a),h=m>=0?te[m]:p,g=h.structure??`grating`;if(g!==`grating`){let t=i*4,a=0,p=0,_=h.intensity??1,v=0,y=0;if(g===`black`||g===`zero`){let t=N((r+.5)/o,(e+.5)/s,c),n=g===`black`?Math.atan2(-(l[1]+t[1]),l[0]+t[0]):(h.gratingAngle??0)*Math.PI/180;n%=Math.PI,n<0&&(n+=Math.PI);let i=h.period??(g===`black`?.25:.38);a=n/Math.PI,p=(i-k)/(2-k),g===`black`?v=h.reflectance??.05:(_=h.intensity??.8,v=((h.nEff??1.8)-tt)/.9999999999999998)}else if(g===`mirror`){let n=0,i=0;if(h.bar){let t=E.get(m)??[0,0,o-1,s-1],a=(t[0]+t[2])/2,l=(t[1]+t[3])/2,u=(h.bar.angle??0)*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=(r-a)*O,g=-(e-l)*O,_=(p*d+g*f)/((h.bar.radius??.15)*c[0]*1e3);n=_*d,i=_*f}else if(A){let t=(e,t)=>A.data[(Math.min(s-1,Math.max(0,t))*o+Math.min(o-1,Math.max(0,e)))*4]/255*(h.relief??1),a=(t(r+1,e)-t(r-1,e))/(2*O),c=(t(r,e+1)-t(r,e-1))/(2*O);n=-a,i=c}if(a=.5+Math.max(-1,Math.min(1,n/Qe))/2,p=.5+Math.max(-1,Math.min(1,i/Qe))/2,_=h.reflectance??.9,v=((h.spread??.03)-rt)/.145,h.color!==void 0&&h.color!==`rainbow`&&typeof h.color!=`number`){y|=1;let e=h.color===`art`?null:ut(h.color);if(e)for(let n=0;n<3;n++)f[t+n]=Math.round(e[n]*255)}}else a=((h.flake??.25)-$e)/.5499999999999999,p=((h.period??.9)-k)/(2-k);let b=w(n.efficiency,i);b>=0&&(_=b);let x=w(n.emission,i);x>=0&&(_*=x),u[t]=Y(a),u[t+1]=Y(p),u[t+2]=Y(_),u[t+3]=Y(v),d[i*2]=Y(((h.width??.08)-qe)/.38),d[i*2+1]=Ze(m,y,Xe[g]);continue}let _=N((r+.5)/o,(e+.5)/s,c);if(h!==j){let e=h.lightAt??[0,0];j=h,ne=M(`horizontal`,e[0]),re=M(`vertical`,e[1])}let v=[l[0]+ne+_[0],l[1]+re+_[1]],y=Math.hypot(v[0],v[1]),b=Math.floor(r*440/o),x=Math.floor(e*440/o),ee=U(b+101,x+7),S=Math.atan2(-v[1],v[0]),T=540,ie=1,P=0,F=0,I=null,L=h.color===`rainbow`&&m>=0?C(m,h):h.color===`rainbow`&&h.pattern?C(-1,h):null;if(L){let t=L(r,e);if(S=t.angle,P=t.period,h.achromatic&&(I=lt([1,1,1]),I)){F|=1;for(let e=0;e<3;e++)f[i*4+e]=255}}else if(typeof h.color==`number`)T=h.color;else{let e=h.color===`art`||h.color===void 0?null:ut(h.color);if(I=lt(e??a),I?F|=1:ie=0,e)for(let t=0;t<3;t++)f[i*4+t]=Math.round(e[t]*255)}P||=T/(1e3*Math.max(.05,y)),h.wide&&(F|=2),S+=(ee-.5)*.06;let R=(h.intensity??1)*mt(a)*ie,z=ht(h),B=h.specular??0,V=w(n.direction,i);V>=0&&(S=V*Math.PI);let H=w(n.period,i);H>=0&&(P=k+H*(2-k)),(V>=0||H>=0)&&(F&=-2,I=null);let W=w(n.efficiency,i);W>=0&&(R=W);let ae=w(n.width,i);ae>=0&&(z=qe+ae*.38);let G=w(n.specular,i);G>=0&&(B=G);let oe=w(n.emission,i);oe>=0&&(R*=oe);let se=S%Math.PI;se<0&&(se+=Math.PI);let K=i*4;u[K]=Math.round(se/Math.PI*255),u[K+1]=Y((P-k)/(2-k)),u[K+2]=Y(R),u[K+3]=Y(B),d[i*2]=Y((z-qe)/.38),d[i*2+1]=Ze(m,F,Xe.grating)}return{matA:u,matB:d,color:f}}function _t(e,t,n){return{...e,x:(t.x+n.x)/2,y:(t.y+n.y)/2,distance:Math.max(1,Math.hypot(t.x-n.x,t.y-n.y))}}function vt(e,t,n,r,i,a){let o=Math.max(1,Math.min(4,n));if(o===1)return{zoom:1,pan:[0,0]};let s=n=>i[n]*((e[n]-r[n])/e.zoom-(t[n]-r[n])/o),c=(e,t)=>Math.max(-t/2,Math.min(t/2,e));return{zoom:o,pan:[c(e.pan[0]+s(`x`),a[0]),c(e.pan[1]-s(`y`),a[1])]}}function yt(e,t=0){let n=e===`paper`||e===`washi`||e===`kraft`,r=e===`clear`||e===`frost`,i=e===`mirrorFilm`||e===`reflector`;return{flex:(r?.45:n?1.23:i?.72:1)/(1+2.6*t),lift:(r?1.12:n?1.05:i?.93:1)/(1+.49*t)}}var bt=class{x=0;y=0;held=!1;lift=0;speed=0;lean=0;angular=0;take(e,t){this.held=!!e,e&&(this.x=(e[0]*2-1)*(t?-1:1),this.y=1-e[1]*2)}step(e,t,n){if(t&&n||(this.held=!1),n||(this.speed=this.lift=this.lean=this.angular=0),this.held||this.lift||this.lean){for(let t=Math.min(e,.1);t>0;t-=1/120){let e=Math.min(t,1/120);this.speed+=((Number(this.held)-this.lift)*410-37*this.speed)*e,this.lift+=this.speed*e,this.angular+=((this.lift-this.lean)*315-25*this.angular)*e,this.lean+=this.angular*e}if(!(Math.abs(Number(this.held)-this.lift)+Math.abs(Number(this.held)-this.lean)<6e-4&&Math.abs(this.angular)+Math.abs(this.speed)<.012&&(this.lift=this.lean=Number(this.held),this.speed=this.angular=0,!this.held)))return{height:.0048*this.lift,rx:.039*this.y*this.lean,ry:-.054*this.x*this.lean}}}};function xt(e,t){return t*e*e*(.8+.2*e)}var X=e=>Math.tan(e/2*Math.PI/180),St=[{id:`sun`,name:`太陽（0.5°）`,infinite:!0,distance:0,extent:[X(.5),X(.5)],shape:`disk`,samples:1,temp:5800,power:1.5,ambient:.28,room:.6,directDiff:3,scenery:`outdoor`},{id:`clearbulb`,name:`透明な電球（0.3°）`,infinite:!1,distance:1,extent:[X(.3),X(.3)],shape:`disk`,samples:1,temp:2700,power:1.3,ambient:.1,room:.3},{id:`bulb`,name:`すりガラスの電球（3.4°）`,infinite:!1,distance:1,extent:[X(3.4),X(3.4)],shape:`disk`,samples:1,temp:2700,power:1.3,ambient:.12,room:.35},{id:`spot`,name:`LEDスポット（0.06°）`,infinite:!1,distance:1.5,extent:[X(.06),X(.06)],shape:`disk`,samples:1,temp:4e3,led:!0,power:1.3,ambient:.08,room:.15},{id:`desk`,name:`卓上の LED ライト（3°）`,infinite:!1,distance:.4,extent:[X(3),X(3)],shape:`disk`,samples:1,temp:4e3,led:!0,power:1.5,ambient:.14,room:.3,elev:50},{id:`tube`,name:`蛍光灯の直管（33°×0.75°）`,infinite:!1,distance:2,extent:[X(33),X(.75)],shape:`line`,samples:8,temp:4500,power:1.3,ambient:.18,room:.5},{id:`panel`,name:`天井のLEDパネル（17°）`,infinite:!1,distance:2,extent:[X(17),X(17)],shape:`rect`,samples:9,temp:5e3,led:!0,power:1.3,ambient:.2,room:.55},{id:`window`,name:`窓ぎわの光（10°）`,infinite:!1,distance:1.5,extent:[X(10),X(10)],shape:`rect`,samples:9,temp:6e3,power:1.3,ambient:.1,room:.05},{id:`studio`,name:`スタジオ（10°）`,infinite:!1,distance:1.5,extent:[X(10),X(10)],shape:`rect`,samples:9,temp:5600,led:!0,power:1.3,ambient:.15,room:.6,scenery:`studio`},{id:`room`,name:`部屋の明かり（5°）`,infinite:!1,distance:1.8,extent:[X(5),X(5)],shape:`disk`,samples:9,temp:5e3,led:!0,power:1.25,ambient:.3,room:.72},{id:`phone`,name:`スマホのライト（0.6°）`,infinite:!1,distance:.3,extent:[X(.6),X(.6)],shape:`disk`,samples:1,temp:5500,led:!0,power:1.5,ambient:.15,room:.35,elev:2},{id:`shop`,name:`店内（上方のLED）`,infinite:!1,distance:2.4,extent:[X(3.4),X(3.4)],shape:`disk`,samples:9,temp:4200,led:!0,power:.9,ambient:.24,room:.36,elev:78,directDiff:.17,envDiff:.35},{id:`cloudy`,name:`曇り空（ほぼ全天）`,infinite:!0,distance:0,extent:[.9,.9],shape:`rect`,samples:9,temp:6500,power:1,ambient:.45,room:.75}];function Ct(e){return St.find(t=>t.id===e)?.id??``}function wt(e){let t=new Float32Array(64),[n,r]=e.extent,i=Math.max(1,Math.min(e.samples,32)),a;if(e.shape===`line`){for(let e=0;e<i;e++)t[e*2]=((e+.5)/i*2-1)*n,t[e*2+1]=0;a=[n/i,r]}else if(e.shape===`rect`||i>1){let e=Math.max(1,Math.floor(Math.sqrt(i)));i=e*e;for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*e+a;t[o*2]=((a+.5)/e*2-1)*n,t[o*2+1]=((i+.5)/e*2-1)*r}a=[n/e,r/e]}else a=[n*Math.sqrt(3)/2,r*Math.sqrt(3)/2];return{pts:t,count:i,cell:a,jitter:[a[0]*2,a[1]*2]}}function Tt(e,t){let n=Math.atan2(t[0],t[1]),r=Math.atan2(Math.hypot(t[0],t[1]),t[2]),i=e===`window`?[94,54]:e===`room`?[0,26]:e===`studio`||e===`sun`?[0,45]:null;if(!i)return new Float32Array([1,0,0,0,1,0,0,0,1]);let a=i[0]*Math.PI/180,o=r-i[1]*Math.PI/180,s=Math.cos(n),c=Math.sin(n),l=Math.cos(a),u=Math.sin(a),d=Math.cos(o),f=Math.sin(o);return new Float32Array([l*s+u*d*c,-u*s+l*d*c,f*c,-l*c+u*d*s,u*c+l*d*s,f*s,-u*f,-l*f,d])}function Et(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.sin(n)*Math.sin(r),Math.sin(n)*Math.cos(r),Math.cos(n)]}function Dt(e,t,n,r,i){let a=new Float32Array(r*i),o=t/r,s=n/i;for(let n=0;n<i;n++)for(let i=0;i<r;i++){let c=0,l=0,u=Math.floor(i*o),d=Math.max(u+1,Math.floor((i+1)*o)),f=Math.floor(n*s),p=Math.max(f+1,Math.floor((n+1)*s));for(let n=f;n<p;n++)for(let r=u;r<d;r++){let i=(n*t+r)*4,a=e[i+3]/255,o=(.2126*e[i]+.7152*e[i+1]+.0722*e[i+2])/255;c+=(o*.7+.3)*a,l++}a[n*r+i]=c/l}return Ot({w:r,h:i,v:a},1)}function Ot(e,t){let n=e.v;for(let r=0;r<2;r++){let r=new Float32Array(e.w*e.h),i=new Float32Array(e.w*e.h);for(let i=0;i<e.h;i++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let r=-t;r<=t;r++){let t=Math.min(e.w-1,Math.max(0,a+r));o+=n[i*e.w+t],s++}r[i*e.w+a]=o/s}for(let n=0;n<e.h;n++)for(let a=0;a<e.w;a++){let o=0,s=0;for(let i=-t;i<=t;i++){let t=Math.min(e.h-1,Math.max(0,n+i));o+=r[t*e.w+a],s++}i[n*e.w+a]=o/s}n=i}return{w:e.w,h:e.h,v:n}}function kt(e){let t=Math.max(1,Math.floor(e.w/2)),n=Math.max(1,Math.floor(e.h/2)),r=new Float32Array(t*n);for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=Math.min(e.w-1,n*2),o=Math.min(e.h-1,i*2),s=Math.min(e.w-1,a+1),c=Math.min(e.h-1,o+1);r[i*t+n]=(e.v[o*e.w+a]+e.v[o*e.w+s]+e.v[c*e.w+a]+e.v[c*e.w+s])/4}return{w:t,h:n,v:r}}function Z(e,t,n){let r=Math.min(e.w-1.001,Math.max(0,t)),i=Math.min(e.h-1.001,Math.max(0,n)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*e.w+a;return(e.v[l]*(1-s)+e.v[l+1]*s)*(1-c)+(e.v[l+e.w]*(1-s)+e.v[l+e.w+1]*s)*c}function At(e,t,n,r){let i=new Float64Array((t+1)*(n+1));for(let r=0;r<n;r++){let n=0;for(let a=0;a<t;a++)n+=e[r*t+a],i[(r+1)*(t+1)+a+1]=i[r*(t+1)+a+1]+n}let a=new Float32Array(t*n);for(let e=0;e<n;e++){let o=Math.max(0,e-r),s=Math.min(n,e+r+1);for(let n=0;n<t;n++){let c=Math.max(0,n-r),l=Math.min(t,n+r+1);a[e*t+n]=i[s*(t+1)+l]-i[o*(t+1)+l]-i[s*(t+1)+c]+i[o*(t+1)+c]}}return a}function jt(e,t,n={}){let r=n.levels??4,i=n.iterations??4,a=n.radius??3,o=[e],s=[t];for(let e=1;e<r;e++)o.push(kt(o[e-1])),s.push(kt(s[e-1]));let c=new Float32Array(o[r-1].w*o[r-1].h*2);for(let e=r-1;e>=0;e--){let t=o[e],n=s[e],{w:l,h:u}=t;if(e<r-1){let t=o[e+1],n=new Float32Array(l*u*2);for(let e=0;e<u;e++)for(let r=0;r<l;r++){let i=Math.min(t.w-1,Math.floor(r/2)),a=Math.min(t.h-1,Math.floor(e/2));n[(e*l+r)*2]=c[(a*t.w+i)*2]*2,n[(e*l+r)*2+1]=c[(a*t.w+i)*2+1]*2}c=n}for(let e=0;e<i;e++){let e=l*u,r=new Float32Array(e),i=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),d=new Float32Array(e);for(let e=0;e<u;e++)for(let a=0;a<l;a++){let u=e*l+a,f=c[u*2],p=c[u*2+1],m=Z(n,a+f,e+p),h=(Z(t,a+1,e)-Z(t,a-1,e)+Z(n,a+f+1,e+p)-Z(n,a+f-1,e+p))/4,g=(Z(t,a,e+1)-Z(t,a,e-1)+Z(n,a+f,e+p+1)-Z(n,a+f,e+p-1))/4,_=m-t.v[u];r[u]=h*h,i[u]=h*g,o[u]=g*g,s[u]=h*_,d[u]=g*_}let f=At(r,l,u,a),p=At(i,l,u,a),m=At(o,l,u,a),h=At(s,l,u,a),g=At(d,l,u,a),_=new Float32Array(e*2);for(let t=0;t<e;t++){let e=f[t]+1e-4,n=p[t],r=m[t]+1e-4,i=e*r-n*n,a=0,o=0;i>1e-9&&(a=-(r*h[t]-n*g[t])/i,o=-(-n*h[t]+e*g[t])/i),a=Math.max(-2,Math.min(2,a)),o=Math.max(-2,Math.min(2,o)),_[t*2]=c[t*2]+a,_[t*2+1]=c[t*2+1]+o}let v=new Float32Array(e*2);for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=0,r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=Math.min(l-1,Math.max(0,t+o)),c=Math.min(u-1,Math.max(0,e+a));n+=_[(c*l+s)*2],r+=_[(c*l+s)*2+1],i++}v[(e*l+t)*2]=n/i,v[(e*l+t)*2+1]=r/i}c=v}}return c}var Mt=.25;function Nt(e,t,n,r){let i=new Uint8Array(n*r*4),a=(e,t)=>Math.max(0,Math.min(255,Math.round((e/t/(2*Mt)+.5)*255)));for(let o=0;o<n*r;o++)i[o*4]=a(e[o*2],n),i[o*4+1]=a(e[o*2+1],r),i[o*4+2]=a(t[o*2],n),i[o*4+3]=a(t[o*2+1],r);return i}function Pt(e,t){let{w:n,h:r}=e,i=.042*Math.min(n,r),a=(e,t)=>{let a=jt(e,t,{levels:Math.max(1,Math.min(3,Math.floor(Math.log2(Math.min(n,r)))-2)),radius:4});for(let e=0;e<a.length;e+=2){let t=Math.hypot(a[e],a[e+1]),n=i/Math.hypot(i,t);a[e]*=n,a[e+1]*=n}return a};return Nt(a(e,t),a(t,e),n,r)}var Ft=`
uniform sampler2D uStudioMap;
uniform sampler2D uRub, uRubArt;
uniform bool uRubImage;
uniform bool uStudioOn, uRubbing, uWhiteBase;
uniform ivec4 uFinish; // コート、ホロの位置、模様、表面
uniform vec4 uPattern; // 倍率、回転、樹脂厚、曇り
uniform vec4 uMaterialFX; // 虹の密度、黒の深さ、膜の濃さ、サテンの色
uniform vec4 uFilmFX;
uniform vec2 uColorFX; // 色相、光量
vec3 opal(float x){return .52+.48*cos(x+vec3(0.,4.189,2.094));}
mat2 patternRotation(){
  float a=uPattern.y;
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
float decal(vec2 pos,int id){
  vec2 p=fract(pos)-.5;
  float r=length(p), a=atan(p.y,p.x+.00001);
  if(id==1)return 1.-smoothstep(.0,.035,r-.26-.104*cos(5.*(a+1.571)));
  if(id==2){
    p.y-=.045-.46*abs(p.x);
    return 1.-smoothstep(.317,.35,length(p*vec2(1.,1.13)));
  }
  if(id==3){
    float b=mod(a+.524,1.0472)-.524;
    vec2 f=r*vec2(cos(b),abs(sin(b)));
    float branch=abs(f.y-(f.x-.195))+.9*max(0.,f.y-.12);
    return (1.-smoothstep(.018,.042,min(f.y,branch)))*(1.-smoothstep(.37,.4,r));
  }
  return 1.;
}
// セルの中心にばらつきを持たせた結晶面。最も近い面と二番目の面の距離差で境界を取る。
vec2 shards(vec2 p){
  vec2 origin=floor(p);
  float best=10., next=10., seed=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 cell=origin+vec2(i,j);
    float h=hash12(cell);
    vec2 diff=cell+.12+.76*vec2(h,hash12(cell+14.7))-p;
    float d=dot(diff,diff);
    if(d<best){next=best;best=d;seed=h;}else next=min(next,d);
  }
  return vec2(seed,1.-smoothstep(.001,.05,next-best));
}
vec3 stockLight(int id,vec3 base,vec2 pos,vec2 w,vec3 env,vec3 lit,float power,vec3 eye,float retro,float aa,vec2 optical){
  float viewZ=clamp(eye.z,0.,1.);
  float amount=optical.y, hue=optical.x;
  float shine=power*exp(-dot(w,w)*8.);
  float drift=dot(w,vec2(4.,6.))+dot(pos,vec2(.07,.04));
  float grain=filmNoise(pos*5.3);
  vec3 rainbow=opal(hue+drift);
  if(id==1||id==2||id==15){
    vec3 tint=id==1?vec3(1.,.59,.13):vec3(.91,.955,1.);
    if(id==15){
      // 銀箔より平らな蒸着膜。面のたわみだけを反射像に残す。
      vec3 normal=normalize(vec3(.006*surfaceNoise(pos*.13).yz,1.));
      vec3 ray=uRoomRot*reflect(-eye,normal);
      vec3 sharp=env;
      if(uEnvOn>.5)sharp=envMirror(ray,0.)*uLit*(.3+.65*uRoom)*(1.-uNoGlare);
      return tint*(.018*lit+mix(env,sharp,.84)*1.46+power*3.2*exp(-dot(w,w)*190.));
    }
    vec2 crease=surfaceNoise(pos*vec2(.69,1.1)).yz*.019;
    vec2 fw=w+crease+.012*grain;
    float burnish=exp(-dot(fw,fw)*79.);
    return tint*(.082*lit+env*.91+shine*.56+power*2.2*burnish)*(.95+.058*grain);
  }
  if(id==3)return base+env*.22+shine*.18+power*exp(-dot(w,w)*100.);
  if(id==4)return base*.79+.033*lit;
  if(id==5)return base*.65+(.15*lit+.82*power)*rainbow*(.6+.4*cos(drift*2.));
  if(id==6)return base;
  if(id==10){
    float phase=hue+dot(w,vec2(5.6,7.8))+dot(pos,vec2(.04,.075))+.45*filmNoise(pos*.056)+6.*(1.-viewZ);
    float fold=filmNoise(pos*.092+4.);
    float pearlBand=cos(phase*.7+fold*.34);
    vec3 interference=mix(opal(phase+.42*fold),opal(phase*1.37+1.57),.24);
    return lit*vec3(.42,.56,.66)+(.31*lit+power*amount*(.89+.23*pearlBand))*interference+.17*env+shine*(.12+.28*interference);
  }
  if(id==11){
    float nacre=filmNoise(pos*.81);
    float veil=exp(-3.1*dot(w,w));
    vec3 iridescence=opal(hue+drift*.67+.32*nacre+3.7*(1.-viewZ));
    return (.62+.043*grain+.024*nacre)*lit*vec3(1.,.919,.843)+
      (.055*lit+power*(.035+.88*veil))*(.52+.48*iridescence)*(.28+amount)+(.082+.023*grain)*env;
  }
  if(id==12){
    vec2 flake=shards(pos*.42);
    float a=flake.x*6.283;
    float flash=pow(max(0.,cos(a+dot(w,vec2(4.,6.)))),10.);
    float facet=smoothstep(.46,.52,fract(pos.x*.39+pos.y*.24+flake.x));
    return (.04+.054*flake.x)*lit+(.25*lit+power*(.37+3.1*flash+.29*facet)*amount)*pow(opal(a+hue+drift*.79+facet*.7),vec3(1.65))+env*.13+flake.y*.29*power;
  }
  if(id==13){
    vec2 flake=shards(pos*1.58);
    float seed=flake.x, a=seed*6.283;
    vec2 n=vec2(cos(a),sin(a))*.92*sqrt(fract(seed*91.));
    float sparkle=exp(-67.*dot(w-n,w-n));
    float disk=(1.-flake.y)*smoothstep(.06,.4,fract(seed*71.));
    float resolved=1.-smoothstep(.16,.5,aa/uPattern.x);
    vec3 color=opal(hue+drift*.55+a);
    return (.033+.035*seed*resolved)*lit+(.098*lit+power*amount*(.075+resolved*disk*(.38*seed+sparkle*16.)))*mix(color,vec3(1.),sparkle*.46)+.043*env;
  }
  if(id==14)return (.011+.005*grain+.024*(1.-viewZ))*lit+.015*shine;
  if(id==16){
    float brush=filmNoise(pos*vec2(.3,9.));
    vec2 axis=patternRotation()*w;
    float glow=exp(-axis.y*axis.y*14.-axis.x*axis.x*.38);
    vec3 metal=uMaterialFX.w>1.5?vec3(1.,.57,.16):uMaterialFX.w>.5?vec3(.82,.89,1.):vec3(1.,.796,.566);
    return metal*(.83+.17*opal(hue)+.17*(1.-opal(0.)))*(lit*(.34+.064*brush)+.21*env+power*(.13+glow*(.45+amount)));
  }
  if(id==17||id==20){
    float pulp=filmNoise(pos*vec2(3.,.37))+.58*filmNoise(pos*vec2(.53,4.3))+.62*grain;
    vec3 page=(id==17?vec3(.97,.90,.73):vec3(.54,.317,.151))*(.87+.13*pulp);
    vec2 fibers=mat2(.84,.54,-.54,.84)*pos;
    float strand=filmNoise(fibers*vec2(.58,7.4));
    page*=1.+.16*smoothstep(.42,.78,strand)-.13*smoothstep(.48,.8,-strand);
    if(id==17){
      float fleck=smoothstep(.69,.85,filmNoise(pos*2.7));
      page=mix(page,(grain>0.?vec3(1.,.57,.09):vec3(.815,.86,.97))*(.51+1.24*shine+.35*env),fleck);
    }
    return page*lit;
  }
  if(id==18)return vec3(.66,.8,.91)*lit*(.086+.016*grain+.24*uPattern.w)+.046*env+.04*shine;
  if(id==19)return lit*vec3(.39,.43,.48)*(.96+.07*grain)+power*retro*(2.+amount*5.)*(.95+.23*grain);
  if(id==21){
    float nap=filmNoise(pos*vec2(7.,1.4));
    return (.25+.75*opal(hue+4.7))*lit*(.044+.18*pow(1.-viewZ,1.3)+.028*nap+.067*smoothstep(-.6,.7,w.y+nap*.47));
  }
  return base;
}
vec3 finishPrint(vec3 c,vec2 uv,vec2 mm,vec3 V,vec3 L,vec3 env,vec2 slope,float aa,vec2 lens,inout float cover){
  vec3 mask=texelFetch(uStudioMap,clamp(ivec2(uv*vec2(textureSize(uStudioMap,0))),ivec2(0),textureSize(uStudioMap,0)-1),0).rgb;
  vec2 pos=patternRotation()*(mm-uCardSize*500.)/uPattern.x;
  vec2 w=V.xy+L.xy-slope*(V.z+L.z);
  float retro=exp(-320.*max(0.,1.-dot(V,L)));
  float power=dot(uLightRGB,vec3(.3,.6,.1))*uLit*(1.-uNoGlare);
  vec3 lit=(uAmbient+uLightRGB*(.12+.73*max(0.,L.z)))*uLit;
  vec3 room=env*uLit*(1.-uNoGlare)*(.3+.65*uRoom);
  float background=1.-mask.r;
  float material=uWhiteBase?background:1.-.64*mask.r;
  if(mask.g>.99)material=0.;
  if(abs(mask.g*255.-6.)<.5)material*=1.-mask.b;
  float grain=filmNoise(pos*3.);
  if((uStock==2||uStock==3)&&uMaterialFX.x!=1.){
    float phase=dot(w,vec2(7.,11.))+dot(pos,vec2(.23,.48))*uMaterialFX.x;
    float density=abs(uMaterialFX.x-1.);
    c=mix(c,c*(.56+.79*opal(phase))+power*.23*opal(phase),clamp(density*1.4,0.,1.));
  }
  if(uStock==3)c*=mix(1.,exp2((.5-uMaterialFX.y)*3.),1.-smoothstep(.18,1.2,max(c.r,max(c.g,c.b))));
  if(uStock>=10 && uStock<=21){
    vec3 s=stockLight(uStock,c,pos,w,room,lit,power,V,retro,aa,uColorFX);
    if(uStock==16||uStock==11||uStock==13||uStock==17||uStock==21)s*=mix(vec3(1.),clamp(c/(lit+.01),.08,1.),background*.7);
    // 全面写真の黒や輪郭は素材で塗りつぶさず、下地の光をインクで減衰させる。
    if(!uWhiteBase&&mask.r>0.)s*=mix(vec3(1.),clamp(c/(lit+.02),.052,1.),mask.r);
    c=mix(c,s,material);
    if(uStock==18)cover=max(cover,material*(.31+.57*uPattern.w));
  }
  if(uStock==17||uStock==20){
    float soak=uStock==17?.06:.15;
    vec2 fibers=mat2(.84,.54,-.54,.84)*pos;
    float strand=filmNoise(fibers*vec2(.58,7.4));
    float pulp=uStock==17?.056*strand:.043*strand+.055*filmNoise(pos*vec2(3.,.37));
    c*=1.+mask.r*(.043*grain+pulp-vec3(.18,.48,.88)*soak);
  }
  if(uStock==8){
    c=mix(c,.59*lit*vec3(.84,.93,1.),uPattern.w*background);
    cover=max(cover,background*uPattern.w*.84);
  }
  if((uStock==8||uStock==18)&&uMaterialFX.z<1.){
    float opacity=mix(1.,uMaterialFX.z,background);
    c*=pow(opacity,2.2);cover*=opacity;
  }
  int film=uFinish.y, motif=uFinish.z;
  if(film!=0||motif!=0){
    float ca=cos(uFilmFX.y),sa=sin(uFilmFX.y);
    vec2 fp=mat2(ca,sa,-sa,ca)*(mm-uCardSize*500.)/uFilmFX.x;
    float area=film==2||film==3?1.:background;
    float phase=dot(fp,vec2(.28,.067))+dot(w,vec2(6.,9.));
    if(film==3)phase=mix(phase,dot(fp,vec2(.04,-.53))+dot(w,vec2(-10.,4.)),mask.r);
    vec3 tint=opal(phase+uFilmFX.z);
    float k=area*decal(fp/5.2,motif)*uFilmFX.w;
    vec3 fx=motif==4?stockLight(12,c,fp,w,room,lit,power,V,retro,aa,uFilmFX.zw):c*.67+tint*(.22*lit+power*(.23+.66*pow(.5+.5*cos(phase),3.)));
    c=mix(c,fx,k);
    cover=max(cover,k*.38);
  }
  int grainId=uFinish.w;
  if(grainId==1)c*=1.+.33*cos(pos.x*12.)*cos(pos.y*12.)*(1.-smoothstep(.1,.32,aa));
  if(grainId==2)c=mix(c,lit*vec3(.95,.86,.7),.57*smoothstep(.38,.82,grain+.22*filmNoise(pos*.91)));
  if(grainId==3)c*=1.+.17*filmNoise(pos*vec2(.45,5.))+.09*grain;
  if(grainId==4)c=c*(.78+.15*grain)+.08*lit;
  if(grainId==5)c=c*(.88+.18*filmNoise(pos*vec2(.31,6.5)))+.14*power*exp(-w.y*w.y*12.);
  if(grainId==6)c*=mix(vec3(.27,.24,.2),vec3(.98,.86,.67),smoothstep(-.6,.48,grain*.34+filmNoise(pos*.47)+.4*length(slope)));
  int coat=uFinish.x;
  if(coat==1)c=c*.72+lit*.042;
  if(coat==2||coat==4)c=c*(coat==4?.72:1.)+room*(coat==4?.27:.13)+power*.92*exp(-dot(w,w)*52.);
  if(coat==3){
    vec2 wh=w-lens*(L.z+V.z);
    vec3 n=normalize(vec3(slope+lens,1.));
    float f=.042+.958*pow(1.-clamp(dot(n,V),0.,1.),5.);
    vec3 r=uRoomRot*reflect(-V,n);
    vec3 reflection=uEnvOn>.5?envMirror(r,.4):vec3(roomEnv(r));
    float edge=length(lens);
    float rim=smoothstep(.015,.25,edge);
    c=c*(1.-.32*edge)+f*mix(.42,1.14,rim)*(reflection*uLit*uRoom*2.8*(1.-uNoGlare)+power*9.*exp(-dot(wh,wh)*42.))+
      power*(.11+.4*max(0.,dot(normalize(vec3(lens,1.)),L)))*edge;
  }
  if(mask.b>0.&&abs(mask.g*255.-6.)>.5){
    int id=int(mask.g*255.+.5);
    vec3 effect=stockLight(id,c,pos,w,room,lit,power,V,retro,aa,uColorFX);
    if(id==1||id==2){
      float streak=exp(-pow(abs(dot(w,vec2(2.,5.))+pos.x*.11-pos.y*.23+.12*grain),2.));
      effect+=(id==1?vec3(1.,.59,.065):vec3(.84,.92,1.))*(.23*lit+1.2*power*streak);
    }
    float transfer=mask.b;
    if(id==1||id==2){
      float chip=smoothstep(.65,.94,grain+.28*filmNoise(pos*1.3));
      transfer*=1.-chip*(.04+.85*uAge);
    }
    c=mix(c,effect,transfer);
    cover=max(cover,transfer*(id==3?.23:1.));
  }
  return c;
}
`,It=`
uniform float uPeel;
uniform bool uDouble;
const vec2 pullAxis = vec2(.70710678);
float released() { return smoothstep(.8,1.,uPeel); }
float peelAngle() { return .98-.55*smoothstep(.46,.84,uPeel)-.26*released(); }
float peeledLength(vec2 xy, vec2 size) {
  return max(0.,dot(pullAxis,xy + size*(min(1.,1.25*uPeel)-.5)));
}
vec3 peelAt(vec2 xy, vec2 size) {
  float d = peeledLength(xy,size);
  float r = dot(pullAxis,size)*.235;
  float a = min(peelAngle(),d/r);
  float tail = max(0.,d-a*r);
  float back = d-r*sin(a)-tail*cos(a);
  float up = r*(1.-cos(a))+tail*sin(a);
  float travel = min(size.x,size.y)*released();
  vec2 slide=uDouble ? size*vec2(1.16,.62)*smoothstep(.68,1.,uPeel) : vec2(0.);
  return vec3(xy-pullAxis*(back+.18*travel)-slide,up+.052*travel);
}
float curlHeight(float x, float h) { return h*x*x*(.8+.2*x); }
float curlSlope(float x, float h, float width) { return -2.*h*x*(1.6+.6*x)/width; }
`,Lt=`#version 300 es
${It}
uniform float uCurl;
in vec2 aPos;
uniform mat4 uModel;
uniform mat4 uViewProj;
uniform vec2 uCardSize;
out vec2 vUv;
out vec3 vWorld;
void main() {
  vec2 uv = aPos;
  vec3 pos = vec3(uv*uCardSize,curlHeight(2.*uv.x,uCurl));
  if (uPeel >= 0.) {
    uv.y = (uv.y+.5+float(gl_InstanceID))/float(32)-.5;
    pos = peelAt(uv*uCardSize,uCardSize);
  }
  vec4 w = uModel * vec4(pos,1.);
  vWorld = w.xyz;
  vUv = vec2(uv.x + 0.5, 0.5 - uv.y);
  gl_Position = uViewProj * w;
}
`,Rt=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
in vec2 vUv;
in vec3 vWorld;
out vec4 outColor;
${It}
uniform float uCurl, uAge;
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
uniform int uPrintLayer;
uniform int uStock;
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
uniform vec3 uAmbient;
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
uniform int uFoilFinish;
uniform bool uSharpHolo;
uniform int uHoloPlane;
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
uniform vec4 uNoaArea;
uniform int uMotion[8];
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
uniform float uDiffAccent[8];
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
bool gSoftBand = false;
float gratingE(vec2 w, float ang, vec2 dW1, vec2 dW2, float sig, out float uk, out float sk) {
  vec2 k = vec2(cos(ang), -sin(ang));
  vec2 g = vec2(-k.y, k.x);
  float along = dot(w, g);
  float s2 = sig * sig;
  float g1 = dot(dW1, g), g2 = dot(dW2, g);
  float sg2 = (g1 * g1 + g2 * g2 + uPupil * uPupil) / 3.0;
  uk = dot(w, k);
  sk = abs(dot(dW1, k)) + abs(dot(dW2, k)) + uPupil;
  if (gSoftBand) {
    sk = sqrt(sk*sk + .048*.048);
    sg2 += .030*.030;
  }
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
vec3 surfaceNoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  float h = mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
  vec2 slope = 12.0*f*(1.0-f)*vec2(mix(b-a,d-c,u.y),mix(c-a,d-b,u.x));
  return vec3(h*2.0-1.0, slope);
}
float filmNoise(vec2 p) { return surfaceNoise(p).x; }
float screenWave(vec2 p, vec2 axis) {
  vec2 q = vec2(dot(p, axis), dot(p,vec2(-axis.y,axis.x)));
  return .5*(cos(q.x)+cos(q.y));
}
vec3 printScreen(vec2 mm, float px, float pitch) {
  float visible = 1.0-smoothstep(.23,.48,px/pitch);
  if (visible <= 0.0) return vec3(0.0);
  vec2 p = mm*(2.0*PI/pitch);
  return visible * vec3(screenWave(p,vec2(.965926,.258819)),
                        screenWave(p,vec2(.258819,.965926)),
                        screenWave(p,vec2(1.,0.)));
}
vec3 screenedInk(vec3 rgb, vec3 screenRGB, float screenK, float strength) {
  vec3 chroma = rgb - min(rgb.r,min(rgb.g,rgb.b));
  float colored = smoothstep(.025,.36,max(chroma.r,max(chroma.g,chroma.b)));
  vec3 dots = mix(vec3(screenK),screenRGB,.74*colored);
  return rgb + strength*rgb*(1.-rgb)*dots;
}
float inkHeight(vec2 uv, float slice) {
  vec4 c = textureLod(uColor,vec3(uv,slice),0.);
  return c.a * (1.0 - .75*dot(c.rgb,vec3(.30,.59,.11)));
}
vec2 printSlope(vec2 uv, int layer, float px) {
  if (layer < 0) return vec2(0.);
  if (uOn[layer] < .5 || abs(uDepth[layer]) > .0001) return vec2(0.);
  float stepMm = max(.058,px*.62);
  vec2 d = stepMm/(1000.*uCardSize);
  float sl = float(uSlice[layer]);
  float x = inkHeight(uv+vec2(d.x,0.),sl)-inkHeight(uv-vec2(d.x,0.),sl);
  float y = inkHeight(uv+vec2(0.,d.y),sl)-inkHeight(uv-vec2(0.,d.y),sl);
  return vec2(-x,y)*(.006/(2.*stepMm));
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
vec2 noaLocal(vec2 uv) { return (uv-uNoaArea.xy)/uNoaArea.zw+.5; }
vec2 noaUv(vec2 p) { return (p-.5)*uNoaArea.zw+uNoaArea.xy; }
float noaHeight(vec2 uv,float sl,float tilt) {
  float center=texture(uDepthTex,vec3(uv,sl)).r;
  float end=texture(uDepthTex,vec3(uv,sl+(tilt<0.?1.:2.))).r;
  return mix(center,end,smoothstep(.025,.975,abs(tilt)));
}
float noaFall(vec2 p,vec2 c,vec2 size) {
  vec2 d=(p-c)/size;
  return exp(-dot(d,d));
}
vec2 noaFlight(vec2 p,float tilt) {
  float s=sign(p.x-.5);
  float phase=tilt*6.2831853;
  vec2 pivot=vec2(.5+s*.35,.511);
  vec2 d=p-pivot;
  d.y+=.058*tilt+.017*s*sin(phase);
  d.x+=s*(.014+.024*tilt*tilt+.013*(1.-cos(phase)));
  float a=s*(.10*tilt+.12*sin(phase));
  d=mat2(cos(a),sin(a),-sin(a),cos(a))*d;
  float wing=smoothstep(-.009,.055,s*d.x)*smoothstep(-.035,.014,-d.y);
  float bend=.94*sin(phase+.24*s*tilt)*wing;
  d.y/=cos(bend);
  d.x/=cos(.52*bend);
  d.x+=.015*s*sin(phase)*smoothstep(.052,.21,d.y);
  return pivot+d;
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
const float SPIN_SCALES[8] = float[8](${me.map(e=>e.toFixed(5)).join(`,`)});
const float SQUARE_SCALES[8] = float[8](${he.map(e=>e.toFixed(5)).join(`,`)});
bool squarePrint(vec3 f) { return f.x == 1.0 && f.y == ${9 .toFixed(1)} && f.z == 0.0; }
vec3 spinSeg(float k, float k7, float key, float turn, float flip, vec2 ij, bool square) {
  float mid = ((k + 0.5 - k7 * 0.13) / 32.0 - 0.5) * 2.0 * PI;
  float pitch = SPIN_SCALES[int(mod(k + key, 8.0))];
  if (square) pitch = SQUARE_SCALES[int(mod(k, 8.0))] + (pitch - 1.0) * ${ge};
  float per = (540.0 / (1000.0 * 0.70710678)) * pitch;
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
  bool square = squarePrint(f);
  float k7 = square ? 0.0 : mod(key, 7.0);
  float sk = (atan(d.y, d.x) / (2.0 * PI) + 0.5) * 32.0 + k7 * 0.13;
  float k = floor(sk), fr = sk - k;
  edge = dc * sin(min(fr, 1.0 - fr) * (2.0 * PI / 32.0));
  nb = spinSeg(fr < 0.5 ? k - 1.0 : k + 1.0, k7, key, turn, flip, ij, square);
  return spinSeg(k, k7, key, turn, flip, ij, square);
}
vec3 spinAt(vec2 B, vec3 f, out float dc) {
  vec3 nb; float edge;
  return spinAtN(B, f, dc, nb, edge);
}
vec3 prismFilm(vec3 incident, vec3 surface, vec3 tint) {
  float hi = max(tint.r,max(tint.g,tint.b));
  float lo = min(tint.r,min(tint.g,tint.b));
  float dye = smoothstep(.09,.38,hi-lo);
  vec3 original = incident*tint;
  if (dye == 0.) return original;
  vec3 energy = max(incident-surface,vec3(0.));
  float peak = max(energy.r,max(energy.g,energy.b));
  float through = dot(energy,tint) / max(.001,tint.r+tint.g+tint.b);
  float power = mix(through,peak,.25);
  float glint = smoothstep(.65,3.1,power);
  vec3 film = mix(tint,sqrt(tint),.08+.36*glint);
  film = mix(film,vec3(hi),.115*glint*glint);
  vec3 colored = power*film*(.86+.26*glint) + surface*mix(tint,vec3(1.),.60);
  return mix(original,colored,dye);
}
vec2 squareGroove(vec2 uv, float cells, float rippleX, float foot) {
  vec2 grid = uv * vec2(1.,uImgAspect)*cells;
  vec2 cell = fract(grid)-.5;
  float r = length(cell);
  float radial = r > .00001 ? atan(cell.y,cell.x) : 0.;
  float sector = (radial/PI+1.)*16. + .5;
  int k = int(mod(floor(sector),8.));
  float pitch = mix(SQUARE_SCALES[(k+7)%8],SQUARE_SCALES[k],smoothstep(.0,1.,fract(sector)));
  float variation = .012*(hash12(floor(grid))-.5) + .009*rippleX;
  float angle = radial + .046*(1.-2.*r) + variation;
  if (uFoilFinish == 2) {
    float resolved = 1. - smoothstep(.07,.21,foot*cells/440.);
    angle += .108*(hash12(floor(grid)+vec2(31., 79.))-.5)*resolved;
  }
  return vec2(angle, ${_e.toFixed(7)} * (mix(1.,pitch,.18)+variation));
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
${Ft}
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
  vec2 mm = vUv * uCardSize * 1000.0;
  vec2 printUv=vUv, lens=vec2(0.);
  if(uStudioOn && uFinish.x==3 && gl_FrontFacing && uView==0){
    float d=(uCorner-length(max(q,vec2(0.)))-min(0.,max(q.x,q.y)))*1000.;
    vec2 grad=any(greaterThan(q,vec2(0.)))?normalize(max(q,vec2(0.))):step(q.yx,q);
    float slope=(.34+.73*uPattern.z)*exp(-max(0.,d)/(.84+2.3*uPattern.z));
    lens=grad*sign(p)*vec2(1.,-1.)*slope;
    vec3 eye=uInvRot*normalize(uCam-vWorld);
    vec3 through=refract(-eye,normalize(vec3(lens,1.)),1./1.49);
    float thickness=uPattern.z*(.24+1.04*smoothstep(0.,3.6,d));
    vec2 shift=through.xy/max(.25,-through.z)*thickness-lens*.41*uPattern.z;
    printUv=clamp(vUv+shift*vec2(1.,-1.)/(uCardSize*1000.),0.,1.);
  }
  vec2 pixelMm = fwidth(mm);
  float footprint = max(pixelMm.x,pixelMm.y);
  float fine = 1.0 - smoothstep(.095,.28,footprint);
  float closeUp = 1.0 - smoothstep(.038,.116,footprint);
  bool stock = uStock != 0 && uView == 0;
  bool mint = stock && uStock == ${A.charm};
  bool vintage = stock && (uStock == ${A.devil} || uStock == ${A.devilGreen});
  bool paper = vintage || (stock && uStock == ${A.paper});
  bool clearStock = stock && (uStock == ${A.clear} || uStock == ${A.frost});
  bool prism = stock && uStock == ${A.prism};
  bool fanBase = prism && gl_FrontFacing && uDiffFoil[0].x == 3. &&
                 uDiffFoil[0].y == ${pe[`prism-fan`][1].toFixed(1)};
  bool shapedBase = fanBase || (prism && gl_FrontFacing && squarePrint(uDiffFoil[0]));
  bool black = stock && uStock == ${A.blackholo};
  bool rainbow = black || (stock && uStock == ${A.holo});
  bool gold = stock && (uStock == ${A.gold} || uStock == ${A.goldmono});
  bool angel = stock && uStock == ${A.angel};
  bool metal = angel || gold || (stock && (uStock == ${A.silver} || uStock == ${A.silvermono}));
  bool engraved = stock && (uStock == ${A.goldmono} || uStock == ${A.silvermono});
  bool backing = stock && !gl_FrontFacing && uHasBack == 1;
  bool pulp = paper || backing;
  bool printed = stock && (backing || (!rainbow && !engraved));
  vec2 textureTilt = vec2(0.);
  float fleck = 0.;
  if (stock && closeUp > 0.) {
    vec2 freq = pulp ? vec2(7.,13.) : metal ? vec2(3.4,12.) : vec2(8.1,9.6);
    mat2 basis = pulp ? mat2(.827,.562,-.562,.827) : mat2(.995,.0999,-.0999,.995);
    vec3 grain = surfaceNoise((basis*mm)*freq + 7.2);
    fleck = grain.x * closeUp;
    vec2 grad = transpose(basis)*(grain.yz*freq);
    textureTilt = vec2(-grad.x,grad.y)*closeUp*(pulp ? .0026 : metal ? .00029 : clearStock ? .000105 : .00019);
  }
  float pitch = pulp ? .195 : .158;
  vec3 screenRGB = printed ? printScreen(mm,footprint,pitch) : vec3(0.);
  float screenK = printed && closeUp > 0. ? screenWave(mm*(2.*PI/pitch),vec2(.707107)) *
    (1.-smoothstep(.23,.48,footprint/pitch)) : 0.;
  vec2 bow = vec2(curlSlope(2.*vUv.x-1.,uCurl,uCardSize.x),0.);
  if (uPeel >= 0.) {
    float d = peeledLength(p*vec2(1.,-1.),uCardSize);
    bow = -pullAxis*tan(min(peelAngle(),d/(dot(pullAxis,uCardSize)*.235)));
  }
  float worn = 0.;
  if (uAge > 0.) {
    vec2 margin = min(vUv,1.-vUv)*uCardSize*1000.;
    float dist = min(margin.x,margin.y);
    float corner = 1.-smoothstep(.2,4.,length(margin));
    float rough = filmNoise(mm*2.9) + .35*fine*filmNoise(mm*10.);
    float width = (.11+.33*uAge+.87*corner)*(.88+.37*rough);
    worn = uAge*(1.-smoothstep(.0,max(.055,width),dist)) * clamp(.42+rough*.65+corner*.46,0.,1.);
  }
  vec3 V = uInvRot * normalize(uCam - vWorld);
  vec3 Lw = uLightInfinite == 1 ? normalize(uLight) : normalize(uLight - vWorld);
  if (!gl_FrontFacing) {
    vec3 Lb = uInvRot * Lw;
    vec3 col = uHasBack == 1 ? pow(texture(uBack, vec2(1.0 - vUv.x, vUv.y), -0.8).rgb, vec3(2.2)) : vec3(0.015, 0.01, 0.025);
    if (backing) {
      col = screenedInk(col,screenRGB,screenK,.29) * (1.+.057*fleck);
      Lb.z += dot(Lb.xy,textureTilt);
    }
    Lb.z += dot(Lb.xy,bow);
    col *= 1.-uAge*vec3(.018,.095,.245);
    col = mix(col,vec3(.79,.63,.4),.52*worn);
    vec2 wb = V.xy + Lb.xy - bow*(V.z+Lb.z);
    vec3 c = col * (uLightRGB * max(-Lb.z, 0.0) + vec3(uAmbient + uRoom * 0.15)) + uLightRGB * 0.04 * exp(-dot(wb, wb) / 0.02);
    c = vec3(1.0) - exp(-c * uExposure * uLit);
    outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  bool depthHolo = rainbow && uHoloPlane>=0;
  mat3 TBN = mat3(1.0);
  vec2 gRel = vec2(0.0);
  if (uReliefOn > 0.5) {
    vec2 ts = 1.0 / vec2(textureSize(uRelief, 0));
    if(depthHolo)ts=max(ts,min(vec2(.012),max(pixelMm,vec2(.115))/(1000.*uCardSize)));
    float hx = texture(uRelief, vUv + vec2(ts.x, 0.0)).r - texture(uRelief, vUv - vec2(ts.x, 0.0)).r;
    float hy = texture(uRelief, vUv + vec2(0.0, ts.y)).r - texture(uRelief, vUv - vec2(0.0, ts.y)).r;
    vec2 mm2 = 2.0 * ts * uCardSize * 1000.0;
    gRel = vec2(-uReliefDepth * hx / mm2.x, uReliefDepth * hy / mm2.y);
  }
  if (uReliefOn > .5 || uCurl > 0. || uPeel >= 0.) {
    vec2 incline=gRel*uReliefDiff;
    if(depthHolo)incline*=inversesqrt(1.+dot(incline,incline)*900.);
    vec3 n = normalize(vec3(bow + incline, 1.0));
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
    gF += bow + gRel * uFilm.w + textureTilt*.65;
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
  float fibre = 0.0;
  vec2 ripple = vec2(0.0);
  if (stock) {
    fibre = fine * filmNoise(mm * vec2(1.8,5.4)) + .35 * filmNoise(mm*1.35);
    ripple = vec2(filmNoise(mm*.145),filmNoise(mm*.173+31.7));
    bend += (clearStock ? .0025 : .0045)*ripple + vec2(.0005,clearStock ? .00045 : .0016)*fibre;
    if (metal) bend *= gold ? vec2(.92,1.16) : vec2(1.06,.95);
    if (clearStock) bend *= .74;
    bend += textureTilt;
  }
  float tooth = paper ? .065*fibre + .046*fine*filmNoise(mm*vec2(5.1,2.6)) : 0.0;
  vec2 inkEdge = printed ? printSlope(vUv,uPrintLayer,footprint) : vec2(0.);
  vec2 inkTilt = textureTilt*(paper ? 1. : .64) + inkEdge*(paper ? .62 : 1.);
  float varnish = uCoat > 1.5 ? texture(uRelief, vUv).g * uCoatGain : uCoat;
  float haze = stock ? clamp(.33*uAge*uAge + .65*worn,0.,1.) : 0.;
  if (shapedBase) bend += .094*cuv.yx;
  vec3 nFoil = normalize(vec3(bend, 1.0));
  vec3 Rroom = uRoomRot * (TBN * reflect(-V, nFoil));
  vec3 envFoil = uEnvOn > 0.5 ? envMirror(Rroom, 0.3) : vec3(uNoGlare > 0.5 ? min(roomEnv(Rroom), 0.6) : roomEnv(Rroom));
  vec3 inkRoom = vec3(0.);
  vec2 inkNormal = inkTilt+.26*bend;
  if (printed && !clearStock && uFilmOn < .5 && varnish < 1. && uEnvOn > .5 && uNoGlare < .5) {
    vec3 Ri = uRoomRot * (TBN * reflect(-V,normalize(vec3(inkNormal,1.))));
    vec3 soft = envMirror(Ri,paper ? 3.9 : 2.65);
    inkRoom = uRoom * (paper ? .23 : .56) * soft / (.35+soft);
  }
  float glare = 1.0 - uNoGlare;
  vec3 silverRoom = vec3(min(uRoom, HOLO_ROOM_MAX) * .85);
  vec3 skin = vec3(0.0), soft=envFoil;
  if (rainbow) {
    soft = uEnvOn > .5 ? envMirror(Rroom, 2.2) : envFoil;
    silverRoom *= .22 + 1.18 * soft/(soft+.32);
    float fresnel = .04 + .96*pow(1.-clamp(dot(V,nFoil),0.,1.),5.);
    skin = fresnel * uRoom * (black ? .42 : .57) * (soft/(1.+soft*.42));
  }
  if (shapedBase && uEnvOn > .5) {
    soft = envMirror(Rroom, 2.15+haze);
    inkRoom += glare * .95*soft/(1.+.32*soft);
  }
  vec2 slope = rainbow ? cuv*vec2(.026,.038) + .004*ripple + vec2(0.,.0025)*fibre :
               prism ? cuv*.052 + .008*ripple : vec2(0.);
  if (shapedBase) slope += (fanBase ? .085 : .064)*cuv.yx + vec2(.016,-.011)*(cuv.x*cuv.y);
  if (prism || rainbow) slope += textureTilt*.17;
  float visibility = rainbow ? smoothstep(.04,.68,V.z) : 1.;
  vec3 sum = vec3(0.0);
  vec3 emitSum = vec3(0.0);
  float opaSum = 0.0;
  vec3 envDifL[8] = vec3[8](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec2 spinGA[8], spinGB[8];
  float fanRadius = 0., fanEdge = 0., fanSize = 1.;
  float spinWB[8] = float[8](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  vec4 texMX[8]; vec2 texBX[8];
  float texWX[8] = float[8](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  float texKey[8] = float[8](-1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0);
  vec3 noaEye = uInvRot * normalize(uCam);
  float portraitAngle = noaEye.x * 1.70710678;
  float holoTilt = 0., envelope = 1., holoBend = 0.;
  if (rainbow) {
    vec2 holoView = noaEye.xy;
    holoTilt = dot(holoView,vec2(1.,.7));
    vec2 areaOffset = vUv - vec2(.5,.40) + holoView*vec2(2.1,4.4);
    float sourceWidth = smoothstep(.012,.13,uLightExtent);
    float arcY = areaOffset.y + .19*areaOffset.x + .28*areaOffset.x*areaOffset.x;
    float focus = .65*areaOffset.x*areaOffset.x + 1.38*arcY*arcY;
    envelope = mix(.012,.19,sourceWidth) + .78*exp(-focus*mix(7.2,2.8,sourceWidth));
    holoBend = (vUv.x-.5)*(.052 + .38*holoView.x + .054*(vUv.x-.5));
  }
  vec3 focusPlanes=vec3(1.);
  vec2 facet=vec2(0.);
  vec3 shellLight=vec3(0.);
  float shellVeil=0.;
  float stamp=0.;
  float imageZ=0., imageTravel=0., softLight=0., field=0., surfaceWash=0., fieldGain=0.;
  vec2 central = V.xy + (toLocal*(uInvRot*Lw)).xy;
  vec2 centerRay = central-uW0;
  if(depthHolo){
    int j=uHoloPlane;
    float streak=filmNoise(mm*vec2(.32,1.48)+vec2(4.7,19.));
    stamp=.52*streak+.31*ripple.x+.17*fibre;
    vec3 flatLight=uInvRot*Lw;
    vec2 plate=V0.xy+flatLight.xy-bow*(V0.z+flatLight.z);
    imageTravel=clamp(uParallax*(plate.x-uW0.x)/uCardSize.x,-.046,.046);
    vec2 uv=printUv+shiftUv;
    for(int it=0;it<2;it++){
      float z=texture(uDepthTex,vec3(uv,float(uDepthSlice[j]))).r;
      imageZ=(z-.5)*uDepthRange[j];
      uv.x=printUv.x+shiftUv.x+imageTravel*imageZ;
    }
    softLight=smoothstep(.004,.11,uLightExtent);
    vec2 span=clamp(.00072/uCardSize,vec2(.009),vec2(.04));
    float slice=float(uDepthSlice[j]);
    vec2 gx=span*vec2(1.,0.),gy=span*vec2(0.,1.);
    vec2 delta=vec2(
      texture(uDepthTex,vec3(uv+gx,slice)).r-texture(uDepthTex,vec3(uv-gx,slice)).r,
      texture(uDepthTex,vec3(uv-gy,slice)).r-texture(uDepthTex,vec3(uv+gy,slice)).r);
    float surface=1.-smoothstep(.19,.295,imageZ);
    facet=delta*inversesqrt(.0144+dot(delta,delta))*surface;
    vec3 miss=holoTilt+.118*(uv.y-.5)-vec3(-.080,imageZ*.18,.058);
    miss.y+=dot(facet,vec2(.028,.018));
    focusPlanes=exp(-miss*miss*mix(104.,48.,softLight));
    float rim=smoothstep(.035,.72,envelope);
    field=clamp(envelope*mix(.57+.22*softLight,1.12,rim),0.,1.);
    float veil=length(central-slope*1.6);
    surfaceWash=glare*(1.-smoothstep(.035,.25+.45*uLightExtent,veil));
    if(glare>0. && uFilmOn<.5 && uCoat<.5){
      vec2 refl=plate-bend*1.85;
      float width=.084+min(.14,uLightExtent)+.054*haze;
      float r2=dot(refl,refl)/(width*width);
      float direct=.42*exp(-r2)+.070*exp(-.18*r2);
      float light=max(soft.r,max(soft.g,soft.b));
      vec3 lamps=soft*(smoothstep(.20,1.6,light)/(.92+.51*light));
      shellLight=glare*(direct*uLightRGB+.049*uRoom*lamps)*(black?.59:1.);
      shellVeil=dot(shellLight,vec3(.213,.715,.072));
      shellVeil=shellVeil/(.23+shellVeil);
    }
    fieldGain=pow(field,1.22)*(1.-.78*surfaceWash)*(1.-.64*shellVeil);
  }
  float noaTilt=clamp(-portraitAngle/.47055,-1.,1.);
  vec2 portraitRay = V0.xy + (uInvRot * Lw).xy - uW0;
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
    vec2 subpixel=vec2(0.);
    if (uSharpHolo && uSampleCount==9 && texFoot>1.) {
      int k=(s*5+4)%9;
      subpixel=(float(k%3-1)*dUx+float(k/3-1)*dUy)*(smoothstep(1.,1.8,texFoot)/3.);
    }
    float opa = 0.0;
    for (int i = 0; i < 8; i++) {
      if (i >= uLayerCount) break;
      if (uOn[i] < 0.5) continue;
      gWin = uDiffWin[i];
      gSoftBand = uFoilFinish == 1 && rainbow && uDiffAccent[i] > .5;
      int role=uMotion[i];
      vec2 ray = role>=5 ? noaEye.xy/max(.65,noaEye.z) : (role!=0 ? portraitRay : a);
      bool sharpLayer=uSharpHolo && role==0 && uFloat[i].w<.5;
      if (sharpLayer) ray=centerRay;
      vec2 par = uParallax * vec2(ray.x / uCardSize.x, (uVolume == 1 || uLayerVolume[i] > 0) ? -ray.y / uCardSize.y : 0.0);
      if (role>=5) par*=min(uNoaArea.z,uNoaArea.w);
      if (role==6) par=clamp(par,-.019,.019);
      vec2 uv0 = printUv + shiftUv * uHasHolo[i];
      if(sharpLayer) uv0+=subpixel;
      if(prism && i==0 && uStudioOn && (uPattern.x!=1.||uPattern.y!=0.)){
        vec2 tile=patternRotation()*((uv0-.5)*uCardSize)/uCardSize/uPattern.x;
        uv0=1.-abs(mod(tile+.5,2.)-1.);
      }
      float dz = uDepth[i];
      vec2 uv = uv0 + dz * par;
      float focusHolo=uDiffAccent[i]==1. ? focusPlanes.x : (i==uHoloPlane ? focusPlanes.y : focusPlanes.z);
      if(depthHolo && uDiffAccent[i]>.5) {
        if(i==uHoloPlane) dz=imageZ;
        uv.x=uv0.x+imageTravel*dz;
        if(!uSharpHolo){
          float aperture=ray.x-centerRay.x;
          if(uSampleCount==9) {
            float strata=dot(o,vec2(1.,.33333));
            aperture=mix(aperture,strata,.80);
          }
          float defocus=1.-focusHolo;
          float farPlane=smoothstep(.34,.96,abs(dz));
          float spread=abs(dz)*(.81+.43*defocus)+softLight*(.12+.43*defocus);
          spread+=.13*defocus+.16*farPlane;
          float radius=min(.14,uLightExtent);
          float pupil=clamp(aperture/max(.0001,uLightExtent),-1.,1.);
          float fan=pupil*(.77+.62*pupil*pupil);
          uv.x+=clamp(fan*radius*spread*uParallax/uCardSize.x,-.013,.013);
        }
      } else if (uDepthSlice[i] >= 0) {
        for (int it = 0; it < 2; it++) {
          float m = role==5 ? noaHeight(uv,float(uDepthSlice[i]),noaTilt) : texture(uDepthTex, vec3(uv, float(uDepthSlice[i]))).r;
          dz = uDepth[i] + (m - 0.5) * uDepthRange[i];
          uv = uv0 + dz * par;
        }
      }
      if (role>=5) {
        vec2 p=noaLocal(uv);
        if(role==5) {
          float breath=sin(3.14159265*noaTilt);
          vec2 d=p-vec2(.5,.545);
          p.x-=d.x*.037*breath*noaFall(p,vec2(.5,.57),vec2(.205,.14));
          p.y+=.006*noaTilt*noaFall(abs(d),vec2(.045,.088),vec2(.027,.018));
          p.y+=.015*noaTilt*noaFall(p,vec2(.5,.788),vec2(.122,.103));
          p.y-=.009*smoothstep(.0,1.,noaTilt)*noaFall(p,vec2(.665,.602),vec2(.020,.033));
        } else if(role==6) {
          p=noaFlight(p,noaTilt);
        } else if(role==7) {
          float a=.295*noaTilt;
          vec2 center=vec2(.5,.433);
          p=center+mat2(cos(a),sin(a),-sin(a),cos(a))*(p-center);
        } else if(role==8) {
          p.y+=.045*noaTilt*noaFall(p,vec2(.73,.31),vec2(.30,.155));
          p=clamp(p,vec2(.002),vec2(.998));
        }
        uv=noaUv(p);
        if((role==6 || role==7) && (any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.))))) continue;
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
        if (uLensP[i].w > 1.5) {
          float sa = ic.a * area.a;
          if (sa < 0.004) continue;
          vec3 starL = pow(ic.rgb, vec3(2.2));
          vec2 cellId = floor(pmm / uLensP[i].x) * 3.0 + floor(vec2(tt.x, 1.0 - tt.y) * 3.0);
          float hs = fract(sin(dot(cellId, vec2(12.9898, 78.233)) + float(i) * 3.1) * 43758.5453);
          vec2 gd = vec2(cos(hs * 6.2832), sin(hs * 6.2832));
          float tw = pow(0.5 + 0.5 * sin(dot(w, gd) * 24.0 + hs * 37.0), 6.0);
          vec3 sL = starL * (uLightRGB * (0.35 + 0.65 * diff) + uAmbient + uLightRGB * (0.35 + 2.2 * tw));
          if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) sL = uView == 1 ? starL : vec3(0.1);
          else if (uView == 6 || uView == 11 || uView == 12) sL = vec3(0.0);
          acc = mix(acc, sL, sa);
          opa += sa * (1.0 - opa);
          continue;
        }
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
      vec2 af = (uLayerVolume[i] >= 3 ? V0.xy + Lc.xy - uW0 : a) - vPix;
      if (uMotion[i] != 0) af.x = portraitAngle;
      float maskOpen = 0., maskEdge = 0., waveLight = 0.;
      float turn = clamp(-af.x/.47055,-1.,1.);
      bool painted = uMotion[i] == 4;
      if (uMotion[i] == 2 || uMotion[i] == 3) {
        vec2 aspect = vec2(1.,uImgAspect)/min(1.,uImgAspect);
        vec2 p = (uv-.5)*aspect;
        if (uMotion[i] == 3) {
          float theta = -.53*turn;
          p = mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p;
        } else {
          float side = p.x < 0. ? -1. : 1.;
          float rise = smoothstep(-.72,.83,turn+.14*side);
          vec2 pivot = vec2(.302*side,.13);
          float theta = side*(rise-.5)*.75;
          vec2 d = p - pivot - vec2(side*(.023*sin(rise*3.141593)+.012),.128-.234*rise);
          p = mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*d + pivot;
          if (p.x*side < 0.) continue;
        }
        uv = .5+p/aspect;
        if (uMotion[i] == 2 && uView == 0) {
          vec2 below = uv - vec2(.004,.018)/aspect;
          float shade = texture(uColor,vec3(below,sl)).a;
          acc *= 1.-.41*shade;
        }
        if (any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) continue;
      }
      if (uLayerVolume[i] == 5) {
        maskOpen = smoothstep(-.34,.30,-af.x);
        vec2 aspect = vec2(1.,uImgAspect)/min(1.,uImgAspect);
        vec2 p = (uv-.5)*aspect;
        float side = p.x < 0. ? -1. : 1.;
        float yaw = .965*maskOpen;
        float gap = .284*maskOpen;
        float x = abs(p.x) - gap;
        float z = max(.35,cos(yaw)-x*.46*sin(yaw));
        vec2 face = vec2(x,p.y-.046*maskOpen)/z * vec2(1.,cos(yaw));
        face.y += .14*maskOpen*face.x;
        vec2 sampleAt = .5+vec2(side*face.x,face.y)/aspect;
        float rim = .007*sin(yaw);
        if (uView == 0) {
          vec2 shadeAt = sampleAt - vec2(-side*.014,.017+.018*maskOpen)/aspect;
          float shadow = texture(uColor,vec3(shadeAt,sl)).a * smoothstep(-.018,.002,x+.012);
          acc *= 1.-shadow*(.56-.28*maskOpen);
        }
        if (x < -rim) continue;
        maskEdge = 1.-smoothstep(-rim,.002,x);
        uv = .5+vec2(side*max(.002,face.x),face.y)/aspect;
        if (any(lessThan(uv,vec2(0.))) || any(greaterThan(uv,vec2(1.)))) continue;
      }
      if (role==6 && uView==0) {
        vec2 shadow=uv-vec2(L.x*.012,.011+.003*turn)*uNoaArea.zw;
        acc*=1.-.23*texture(uColor,vec3(shadow,sl)).a;
      }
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
        if (uLayerVolume[i] >= 3 && n >= 5. && mod(n,2.) == 1.) t += min(t,n-t)/n;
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
        if (role==5 && uNoBlend==0) {
          vec2 p=noaLocal(uv);
          float radius=length((p-vec2(.5,.79))*vec2(.82,1.));
          float when=clamp(.16+1.47*radius,.13,.89);
          float wave=smoothstep(when-.060,when+.060,frRaw);
          float shape=smoothstep(when-.35,when+.35,frRaw);
          vec2 eye=p-vec2(f0<.5?.611:.377,.540);
          vec2 lip=p-vec2(.5,.635);
          float side=f0<.5 ? smoothstep(.438,.552,p.x) : 1.-smoothstep(.46,.56,p.x);
          vec2 travel=vec2(-.09*eye.x,-.011-.23*eye.y)*noaFall(eye,vec2(0.),vec2(.093,.077))
              -vec2(.38*lip.x,.20*lip.y+.002)*side*noaFall(lip,vec2(0.),vec2(.111,.043));
          travel*=uNoaArea.zw;
          uvA-=travel*shape;
          uvB+=travel*(1.-shape);
          fr=wave;
          waveLight=4.*wave*(1.-wave);
        } else if (painted && uNoBlend == 0) {
          float when = .50 + .70*(.575-uv.y) + .12*abs(uv.x-.5);
          when = clamp(when,.12,.88);
          fr = smoothstep(when-.054,when+.054,frRaw);
          waveLight = 1.-smoothstep(.0,.067,abs(frRaw-when));
        } else if (uFlowSlice[i] >= 0 && f1 > f0) {
          vec4 fl = texture(uFlowTex, vec3(uv, float(uFlowSlice[i]) + f0));
          vec2 Fv = (fl.rg - 0.5) * 2.0 * uFlowRange;
          vec2 Gv = (fl.ba - 0.5) * 2.0 * uFlowRange;
          uvA = uv - frRaw * Fv;
          uvB = uv - (1.0 - frRaw) * Gv;
          fr = frRaw;
          if (uMotion[i] == 1) {
            float h = clamp(uv.y + .32*abs(uv.x-.5),0.,1.);
            float when = .50 + (h-.5)*(f0 < .5 ? .63 : -.63);
            fr = smoothstep(when-.035,when+.035,frRaw);
            waveLight = 1.-smoothstep(.0,.040,abs(frRaw-when));
            vec4 checkFlow = texture(uFlowTex,vec3(uvA,float(uFlowSlice[i])+f0));
            vec4 invFlow = texture(uFlowTex,vec3(uvB,float(uFlowSlice[i])+f0));
            vec2 F = (checkFlow.rg-.5)*2.*uFlowRange;
            vec2 G = (invFlow.ba-.5)*2.*uFlowRange;
            float track = 1. - .85*smoothstep(.005,.026,length(F+G));
            float shape = smoothstep(when-.34,when+.34,frRaw);
            uvA = uv - F*(shape*track);
            uvB = uv - G*((1.-shape)*track);
          }
        }
        vec4 left = texture(uColor, vec3(uvA, sl + s0)), right = texture(uColor, vec3(uvB, sl + s1));
        col = mix(left,right,fr);
        if (uMotion[i] == 1 || painted || role==5) {
          float delta = length(left.rgb*left.a-right.rgb*right.a);
          waveLight *= smoothstep(.065,.52,delta);
        }
        if (uLayerVolume[i] >= 3) col.rgb = mix(left.rgb*left.a,right.rgb*right.a,fr)/max(col.a,1e-5);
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
      vec3 ink = uDiffAccent[i] == 2. ? vec3(1.) : pow(col.rgb, vec3(2.2));
      float holo = art ? uArtHolo[i] : mix(mat.b, matX.b, wX);
      float foil = art ? 0.0 : mix(mat.a, matX.a, wX);
      float mplex = uKind[i] == 0 ? 1.0 : pow(float(uFrames[i]), -uMultiplex);
      float under = holo * (1.0 - uOver);
      float over = holo * uOver;
      vec3 inkLit = ink * (uLightRGB * diff + uAmbient);
      if (printed && uMatBSlice[i] < 0 && !proc && col.a > .002) {
        vec3 pigment = screenedInk(ink,screenRGB,screenK,vintage ? .39 : paper ? .31 : .245);
        float diffuseInk = max(0.,L.z+dot(L.xy,inkTilt));
        inkLit = pigment * (uLightRGB*diffuseInk+uAmbient)*(1.+(paper ? .063 : .028)*fleck);
        if (shapedBase && i == uPrintLayer) {
          float dark = 1.-dot(col.rgb,vec3(.30,.59,.11));
          inkLit *= 1.-.29*dark*dark;
        }
        if (uFilmOn < .5 && varnish < 1. && !clearStock) {
          float density = 1.-dot(col.rgb,vec3(.30,.59,.11));
          vec2 wi = w-inkNormal*(V.z+L.z);
          float width = (mint ? .215 : paper ? .31 : .137)*(1.-.18*density+.12*fleck);
          inkLit *= 1.+clamp(dot(inkEdge,L.xy)*.85,-.045,.045);
          float grazing = pow(1.-clamp(V.z+dot(inkTilt,V.xy),0.,1.),5.);
          float shine = (mint ? .029 : vintage ? .007 : paper ? .011 : .034)*(1.+.55*density+6.*grazing);
          if (shapedBase && i == uPrintLayer) shine *= .62;
          inkLit += (1.-varnish)*shine*(uLightRGB*glare*lobe(wi,width,dW1,dW2)+inkRoom);
        }
      }
      if (mint) inkLit *= 1.+.027*fibre+.019*fine*filmNoise(mm*vec2(2.,6.));
      if (paper) inkLit *= 1.0 + tooth * (1.0 + .45*L.y);
      if (stock && !paper && !rainbow) inkLit *= 1.0 + .018*fibre;
      float ang = mat.r * PI;
      float dUm = mix(uPeriodMin, uPeriodMax, mat.g);
      bool spin = uDiffSpin[i] > 0.5 && !art;
      bool shapedPrism = shapedBase && i == 0;
      bool fan = fanBase && i == 0;
      if (s == 0 && fan) {
        vec2 point;
        prismCell(uv,uDiffFoil[i],point,fanSize);
        fanRadius = length(point);
        float up = uDiffFoil[i].z > .5 ? -point.y : point.y;
        float nearArc = length(vec2(1.-abs(point.x),up+.75))-1.;
        float farArc = length(vec2(point.x,up+1.5))-1.;
        fanEdge = min(1.-fanRadius,min(nearArc,farArc));
        float radial = fanRadius > .00001 ? atan(-point.y,point.x) : 0.;
        float pitch = 1. + .092*(fanRadius-.56) + .016*ripple.x;
        spinGA[i] = vec2(radial+.046*point.x+.012*ripple.y, ${_e.toFixed(7)}*pitch);
      }
      if (spin) {
        if (s == 0 && shapedPrism) {
          if (!fan) spinGA[i] = squareGroove(uv, uDiffFoil[i].y, ripple.x, foot);
          spinGB[i] = spinGA[i];
          spinWB[i] = 0.;
        } else if (s == 0 && uSpinAA == 0) {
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
        vec2 wd = w - slope*(L.z+V.z);
        if (rainbow && uDiffAccent[i] > .5) wd.y += holoBend;
        vec2 mirrorRay=wd;
        if(depthHolo && uDiffAccent[i]>.5)wd.y*=1.+.0037*stamp;
        if(depthHolo && i==uHoloPlane) {
          wd+=facet*vec2(.019,.010)*(.73+.27*softLight);
        }
        int mgv = int(mb.g * 255.0 + 0.5);
        int stype = proc ? 0 : ((mgv >> 2) & 7);
        if (stype != 0) {
          structShade(stype, w, L, V, mat, mb, ink, (mgv & 1) != 0, uv, foot * 0.125, dW1, dW2, dif, sp);
        } else if (proc) {
          dif = difCore(wd, ang, dUm, procSig, holo, uDiffP[i].w <= 0.0, uDiffQ[i].w > 0.5 ? uDiffHex[i] : ink, uDiffQ[i].z > 0.5, dW1, dW2);
        } else if (spin) {
          int fl = int(mb.g * 255.0 + 0.5) & 15;
          float sg = mix(0.02, 0.4, mb.r);
          float directPitch = dUm;
          if (shapedPrism) {
            vec2 k = vec2(cos(ang),-sin(ang));
            float side = dot(wd,k)*dot(wd,vec2(-k.y,k.x))/max(.04,dot(wd,wd));
            directPitch *= 1.+(fanBase ? .59 : .62)*side;
            sg *= fanBase ? .57 : .78;
          }
          dif = difCore(wd, ang, directPitch, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2);
          if (spinWB[i] > 0.0)
            dif = mix(dif, difCore(wd, spinGB[i].x + (ang - spinGA[i].x), spinGB[i].y * uPeriodScale, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2), spinWB[i]);
        } else if (dTaps == 1 || (int(mb.g * 255.0 + 0.5) & 3) != 0) {
          dif = difTexel(wd, mat, mb, ink, dW1, dW2);
          if (wX > 0.0) dif = mix(dif, difTexel(wd, matX, mbX, ink, dW1, dW2), wX);
        } else {
          float slB = float(uMatBSlice[i]) + mSl;
          for (int t = 0; t < 4; t++) {
            if (t >= dTaps) break;
            vec2 o = dTaps == 4 ? TAPS4[t] : (t == 0 ? vec2(0.25, 0.25) : vec2(-0.25, -0.25));
            vec2 tuv = mUv + o.x * dUx + o.y * dUy;
            dif += difTexel(wd, texture(uMat, vec3(tuv, ml + mSl)), texture(uMatB, vec3(tuv, slB)).rg, ink, dW1, dW2);
          }
          dif /= float(dTaps);
        }
        if (rainbow) {
          float front = smoothstep(.0,.54,L.z);
          float across = abs(wd.x)/max(.22,abs(wd.y));
          float falloff = 1./(1.+.65*across*across);
          dif *= visibility * front * falloff * (1.-.13*uAge);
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
              vec3 envView = V;
              if (shapedPrism) {
                envView.xy -= 1.52*slope;
                sgE *= fanBase ? .28 : .39;
              }
              eAcc += wg * envDiffract(envView, TBN, a, dd, sgE, uDiffWin[i]);
            }
            envDifL[i] = eAcc;
          }
          float envK = uDiffEnv[i] > 1.5 ? 0.3 + 0.6 * uRoom : uRoom * HOLO_ENV_PER_ROOM;
          envD = envDifL[i] * 0.3386 * holo * 0.9 * envK * uHoloGain * mplex * uEnvDiffGain;
        }
        vec3 roomSilver = uDiffEnv[i] > 1.5 ? (0.3 + 0.6 * uRoom) * 0.9 * envFoil : silverRoom;
        float zeroD = uDiffSilver[i] > 0.5 ? pow(besselJ0(phaseFromEff(holo)), 2.0) : 1.0;
        if (stype == 0) sp = uLightRGB * foil * 1.2 * lobe(mirrorRay, 0.06, dW1, dW2) * (uDiffSilver[i] > 1.5 ? 1.0 : zeroD) * glare;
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
        if (fan || (uDiffFoil[i].x > 0.5 && prismCell(uv,uDiffFoil[i],cp,csize))) {
          if (shapedPrism) {
            float scale = uStudioOn ? max(.1,uPattern.x) : 1.;
            float px = max(.001,2.*foot/((fan ? fanSize : csize)*scale));
            float radius = fan ? fanRadius : length(cp);
            float edge = fan ? fanEdge : 1.-max(abs(cp.x),abs(cp.y));
            float cover = smoothstep(0.,1.65*px,radius)*smoothstep(-.62*px,.58*px,edge);
            float aa = min(.40,.43*px/max(radius,px));
            float spread = smoothstep(.004,.085,uLightExtent);
            float width = fan ? mix(.080,.203,spread) : mix(.054,.135,spread);
            float incidence = length(wd);
            float band = abs(dot(wd,vec2(sin(ang),cos(ang))))/max(.05,incidence);
            float core = exp(-band*band/(width*width+aa*aa))*width/sqrt(width*width+aa*aa);
            float skirt = exp(-band*band/.21);
            float lit = smoothstep(.10,.40,incidence)*cover;
            vec3 base = mix(roomSilver,(.3+.6*uRoom)*.9*soft,.56);
            float reflected = dot(base+sp,vec3(.2126,.7152,.0722));
            float sheen = glare*smoothstep(.43,2.55,reflected);
            float colorWeight = (1.-.84*sheen)*cover;
            float neutral = fan ? .035+.71*spread*spread : .63*spread*spread*spread;
            float tint = min(envD.r,min(envD.g,envD.b));
            float roomGain = fan ? mix(.22,.086,spread) : mix(.51,.23,spread);
            envD = (envD-.77*tint)*roomGain*colorWeight;
            envD = mix(envD,vec3(dot(envD,vec3(.30,.56,.14))),neutral);
            dif *= (fan ? .54+2.22*core : .81+1.73*core)*colorWeight;
            dif = mix(dif,vec3(dot(dif,vec3(.30,.56,.14))),.63*neutral);
            if (fan) {
              float shine = lit*(.76+.24*smoothstep(.0,.75,radius));
              float white = .067+.47*spread+.37*neutral;
              silverD = (base*(zeroD+.104+.18*sheen)*(.84+shine*(.61*skirt+.36*core)) +
                         uLightRGB*diff*(.039+shine*(.064*skirt+white*core))) * foil;
            } else {
              silverD = (base*(zeroD+.055+.18*sheen)*(.88+lit*(.56*skirt+.19*core)) +
                         uLightRGB*diff*(.024+lit*(.042*skirt+(.047+.39*neutral)*core))) * foil;
            }
          } else {
            vec2 response;
            vec3 fringe;
            squareFoilResponse(cp, wd, foot * 2.0 / csize, response, fringe);
            float focused = 1.0 - smoothstep(0.005, 0.048, uLightExtent);
            silverD = (roomSilver * mix(0.8, 1.15, response.x) * zeroD +
              uLightRGB * diff * (0.05 * zeroD + response.y * 0.12)) * foil;
            silverD *= 1.0 + fringe * mix(0.35, 0.27, focused);
          }
        }
        if (uDiffEnv[i] > 0.5) dif *= uDirectDiffGain;
        if (prism || rainbow) {
          float efficiency = 1. + .065*fibre + .055*ripple.y;
          if(depthHolo)efficiency*=1.+.070*stamp;
          dif *= efficiency;
          envD *= efficiency;
          if (prism) {
            vec3 silverEnv = shapedPrism ? mix(envFoil,soft,.56) : envFoil;
            float peak = max(silverEnv.r,max(silverEnv.g,silverEnv.b));
            silverD *= (.88 + .08*fibre) / (1. + (shapedPrism ? .21 : .13)*peak);
          } else if (uFilmOn < .5 && uCoat < .5) {
            filmD += skin;
          }
        }
        float roleLight = uDiffAccent[i];
        if (rainbow && roleLight > .5) {
          bool backdrop = roleLight == 1.;
          bool title = roleLight == 3.;
          float arc = holoTilt + dot(uv-.5, vec2(.10,-.044));
          float phase = backdrop ? .076 : title ? -.045 : proc ? 0. : .27*(mat.g-.5)-.01;
          if(depthHolo && i==uHoloPlane)arc+=dot(facet,vec2(.055,.033));
          float distanceToPeak = arc-phase;
          float shine = exp(-distanceToPeak*distanceToPeak*112.);
          float lift = backdrop ? .81+.23*shine : title ? .97+.32*shine : .83+.29*shine;
          if(depthHolo){
            float primary=max(dif.r,max(dif.g,dif.b));
            float other=max(envD.r,max(envD.g,envD.b));
            envD*=(.83+.48*(1.-focusHolo))/(1.+.9*other+.56*primary);
            filmD+=shellLight;
          }
          vec3 spectrum = dif+envD;
          float peak = min(1.45, max(spectrum.r,max(spectrum.g,spectrum.b)));
          float pearl = .012 + (title ? .16 : backdrop ? .036 : .063)*shine*shine;
          vec3 accent = vec3(.82,.96,1.) * pearl;
          if (roleLight == 2. || (title && !proc)) {
            float glyph = title ? col.r : 1. - max(col.r,max(col.g,col.b));
            if (glyph > .01) {
              float offset = holoTilt - (mat.r-.5)*PI*.45;
              float glint = glyph*exp(-offset*offset*1650.);
              lift += .32*glint;
              accent += vec3(.72,.88,1.)*.22*glint;
            }
          }
          float lightField=envelope;
          if(depthHolo){
            float clarity=focusHolo;
            float veil=.042+.054*softLight+(1.-clarity)*(.13+.14*softLight)+.044*abs(dz);
            veil+=.18*(1.-field);
            spectrum=mix(spectrum,vec3(dot(spectrum,vec3(.213,.715,.072))),veil);
            float response=smoothstep(.018,.40,peak);
            lightField=fieldGain*(.49+.61*clarity)*mix(.42+.48*field,1.,response);
            lightField/=1.+.14*peak;
            if(i==uHoloPlane)lightField*=1.+.20*dot(facet,vec2(.58,-.82))*(.4+.6*shine);
            if(!black){
              float haze=.004+.005*(1.-zeroD)*(1.-surfaceWash);
              vec3 bare=foil*(roomSilver*.48+uLightRGB*haze*diff);
              silverD=mix(bare,silverD*(.47+.15*softLight),smoothstep(.07,.72,lightField));
              silverD+=foil*uLightRGB*surfaceWash*(.045+.12*softLight);
            }else silverD*=.35+.55*field;
          }
          dif = lightField * (lift*spectrum + peak*accent);
          if(depthHolo)dif+=envD*(1.-surfaceWash)*(.010+.15*field)*(1.-.8*shellVeil);
          envD = vec3(0.);
        }
        vec3 surfD = dif + envD + sp + filmD + silverD;
        if (uView == 6) surfD = dif + envD;
        else if (uView == 11) surfD = vec3(dot(dif + envD, vec3(0.2126, 0.7152, 0.0722)));
        else if (uView == 12) surfD = sp;
        if (uView == 0) {
          if (uDiffEnv[i] > 1.5) surfD = prismFilm(surfD,filmD,uDiffTint[i]);
          else surfD *= uDiffTint[i];
        }
        surfD *= 1.0 - blackDot * 0.92 * uHasHolo[i];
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
        if (uLayerVolume[i] >= 3) {
          vec2 off = vec2(L.x, dot(L,vec3(0.,.70710678,-.70710678)));
          vec2 detune = off/vec2(.55,.245);
          bIll = exp(-dot(detune,detune))*smoothstep(.12,.52,L.z);
          float scan = off.y+.052*(vUv.y-.5)+.022*(vUv.x-.5);
          vec3 channels = exp(-pow(abs((scan-vec3(.007,-.044,.024))/vec3(.19,.29,.21)),vec3(2.)));
          if (uLayerVolume[i] == 3 || uLayerVolume[i] >= 5) {
            vec3 q = max(uVolInv*ink,0.);
            float shift = mix(1.,bc,.58);
            img = q.x*specBlur(uVolLam.x*shift,uVolBW) + q.y*specBlur(uVolLam.y*shift,uVolBW) + q.z*specBlur(uVolLam.z*shift,uVolBW);
            img = mix(img,ink,.2)*channels;
            float glint = exp(-pow(abs((off.x + .18*(vUv.y-.5) - .31*(vUv.x-.5))/.043),2.));
            img *= (.83+.42*glint)*pow(max(ink,vec3(.001)),vec3(.17));
            if (uLayerVolume[i] == 6) {
              float openT = smoothstep(-.35,.32,-af.x);
              float path = abs(uv.x-.5) + .085*(uv.y-.5) + .07*pow(abs(uv.y-.5),2.);
              float d = path - mix(-.09,.64,openT);
              float band = exp(-d*d*75.);
              float line = exp(-d*d*1250.);
              vec3 spectral = specBlur(548.+108.*clamp(d*10.,-1.,1.),48.);
              float value = dot(ink,vec3(.26,.61,.13));
              img *= mix(.70,1.07,1.-smoothstep(-.06,.06,d)) + .46*band;
              img += smoothstep(.006,.24,value)*channels*(.40*line + .60*band*spectral);
            }
            if (uLayerVolume[i] == 5) {
              float ridge = (abs(uv.x-.5) - .36*maskOpen + .09*(uv.y-.5))/.033;
              img *= .88 + .82*exp(-ridge*ridge);
              img = mix(img,vec3(1.,.53,.07),maskEdge);
            }
          } else {
            float red = smoothstep(.035,.32,col.r-.68*col.g-.32*col.b);
            vec2 axis = (off.x + .08*(vUv.x-.5) - vec2(-.11,.11))/.37;
            vec2 response = exp(-axis*axis);
            float intensity = max(max(ink.r,ink.g),ink.b);
            float tone = dot(ink,vec3(.28,.57,.15));
            float density = intensity*(.17+.83*sqrt(tone));
            img = density * mix(vec3(.009,.95,.038)*channels.g*response.y,vec3(1.,.009,.003)*channels.r*response.x,red);
          }
        } else if (uLayerVolume[i] == 1) {
          vec3 q = uVolWide[i] > 0.5 ? ink * uVolWhite : max(uVolInv * ink, 0.0);
          img = q.x * specBlur(uVolLam.x * bc, uVolBW) + q.y * specBlur(uVolLam.y * bc, uVolBW) + q.z * specBlur(uVolLam.z * bc, uVolBW);
        } else {
          img = dot(ink, vec3(0.2126, 0.7152, 0.0722)) * specBlur(uDcgNm[i] * bc, uDcgBW) * uDcgNorm[i];
        }
        float vgr = 1.0 + uVolGrain[i] * grainFade * (hash12(floor(uv * vec2(550.0, 550.0 * uImgAspect)) + vec2(31.0, 57.0)) - 0.5) * 2.0;
        if (uMotion[i] != 0) {
          float offset = uMotion[i] == 2 ? .43 : (uMotion[i] == 3 ? -.43 : 0.);
          float beam = (turn-offset + .52*(uv.y-.5) - .31*(uv.x-.5))/.29;
          float spot = exp(-beam*beam);
          img *= .80+.55*spot;
          if (waveLight > .0) {
            vec3 tint = uLayerVolume[i] == 4 ? vec3(.8,.88,.008) : vec3(1.,.82,.43);
            float value = max(ink.b,max(ink.r,ink.g));
            img += tint*waveLight*waveLight*(.045+.42*value)*smoothstep(.016,.21,value);
          }
          if(role>=5 && uLayerVolume[i]==3) {
            vec2 p=noaLocal(uv);
            float sweep=.85*w.x+.55*(p.x-.50)-.29*(p.y-.45);
            float line=exp(-pow(abs(sweep)/.048,2.));
            float value=max(max(ink.r,ink.g),ink.b);
            float metal=smoothstep(.065,.44,ink.r-ink.b)*smoothstep(.17,.7,ink.g);
            float bright=smoothstep(.26,.82,value);
            vec3 spectrum=specBlur(540.+145.*sin(7.3*sweep+2.5*p.y),47.);
            float alignment=dot(L,vec3(0.,.7071068,.7071068));
            bIll*=.17+.83*smoothstep(.81,.976,alignment);
            if(role==5) {
              float star=noaFall(p,vec2(.502,.79),vec2(.056,.057));
              float eyes=noaFall(abs(p-vec2(.495,.544)),vec2(.119,0.),vec2(.049,.044));
              img*=mix(vec3(.60,.86,1.19),vec3(1.12,1.,.83),smoothstep(-1.,1.,turn));
              float sampleZ=float(uDepthSlice[i]);
              vec2 ds=uNoaArea.zw*.0032;
              float slope=texture(uDepthTex,vec3(uv+vec2(ds.x,0.),sampleZ)).r
                         -texture(uDepthTex,vec3(uv-vec2(ds.x,0.),sampleZ)).r;
              float ridge=exp(-pow(abs(w.x+clamp(4.8*slope,-.34,.34)+.6*(p.y-.535))/.058,2.));
              img*=.87+.27*metal*line+ridge*(.10+.32*metal+.23*star);
              img+=bright*(eyes*.34*line+star*.41*(.48+.52*spot))*mix(vec3(.36,.70,1.),vec3(1.,.77,.22),.5+.5*turn);
            } else if(role==8) {
              float morning=smoothstep(-.96,.81,turn);
              img*=mix(vec3(.18,.32,.71),vec3(1.28,.95,.85),morning);
              img*=.70+1.05*spectrum;
            } else if(role==7) {
              img*=.8+1.85*line;
            } else if(role==6) {
              img*=.89+.60*line+.18*spectrum;
            } else {
              img*=.81+metal*(.25+1.65*line);
            }
          }
          if (painted && uLayerVolume[i] == 3) {
            float slice = float(uDepthSlice[i]);
            float fg = texture(uDepthTex,vec3(uv,slice+1.)).r;
            float sky = texture(uDepthTex,vec3(uv,slice+2.)).r;
            float sweep = .82*w.x + .28*(uv.y-.5) - .61*(uv.x-.5);
            float line = exp(-pow(abs(sweep)/.051,2.));
            float lambda = 548.+168.*sin(6.*sweep+2.*uv.y);
            vec3 rainbow = specBlur(lambda,52.);
            img *= mix(vec3(.80,.94,1.15),vec3(1.10,1.,.82),smoothstep(-.85,.85,turn));
            img *= 1.+fg*(.08+line*1.25);
            img = mix(img,img*(.65+1.65*rainbow),sky*.66);
          }
          if (uMotion[i] == 1 && uLayerVolume[i] == 3)
            img *= mix(vec3(.55,1.03,1.23),vec3(1.24,1.,.68),smoothstep(-.85,.85,turn));
        }
        vec3 volLight = img * bIll * uLightRGB.g * uVolGain[i] * holo * mplex * vgr;
        vec3 vhaze = (0.6 * specBlur(455.0, 60.0) + 0.25 * specBlur(540.0, 80.0) + 0.15 * specBlur(620.0, 80.0)) * uLightRGB.g * uVolHaze[i] * diff * holo;
        volLight += vhaze;
        vec3 filmR = (uLightRGB * 0.04 * lobe(w, 0.1, dW1, dW2) * glare + vec3((uLayerVolume[i] >= 3 ? .005 : .02) * uRoom)) * col.a;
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
      if (metal) {
        fr = clamp(max(fr,(angel ? .32 : gold ? .24 : .075) + (engraved ? .08 : 0.)) +
                   .032*fleck + .048*fibre + .31*haze,0.,1.);
        wF.y -= (.003+.004*fr)*fibre*(V.z+L.z);
      }
      vec2 axis = metal ? (gold ? vec2(1.12,1./1.12) : vec2(1.22,1./1.22)) : vec2(1.);
      wF *= axis;
      float coreW = mix(0.04, 0.12, fr), tailW = mix(0.14, 0.25, fr);
      vec3 envF = fr > 0.0 && uEnvOn > 0.5 ? envMirror(Rroom, 0.3 + 4.0 * fr + (metal ? 1.32 : 0.)) : envFoil;
      vec3 fo = uLightRGB * (((1.5 * 0.0016 / (coreW * coreW)) * lobe(wF, coreW, dW1*axis, dW2*axis) + (0.45 * 0.0196 / (tailW * tailW)) * lobe(wF, tailW, dW1*axis, dW2*axis)) * glare + 0.03 * diff) + (0.3 + 0.6 * uRoom) * envF;
      if (metal) {
        if (angel) fo = .87*fo + .10*(uLightRGB*diff+uAmbient);
        fo *= (1. + .048*fibre) * (gold ? vec3(1.06,.94,.79) : vec3(.95,.99,1.055));
      }
      vec3 foTint = mix(ink, vec3(1.0), (gold ? .63 : .45) * smoothstep(0.6, 1.8, dot(fo, vec3(0.2126, 0.7152, 0.0722))));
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
      if (shapedBase && i == uPrintLayer && col.a < 1.) {
        vec3 transmission = .075 + .925*ink;
        acc *= mix(vec3(1.),transmission,smoothstep(.08,.62,col.a));
      }
      acc = mix(acc, surf, col.a);
      opa += col.a * (1.0 - opa);
    }
    if (uScratch > 0.0 && scr.x > 0.0 && (uView == 0 || uView == 6)) {
      float along = dot(w, scr.yz);
      float resinAge = uStudioOn && uFinish.x==3 ? uAge : 0.;
      acc += scr.x * uScratch * (uLightRGB * (1.5+1.1*resinAge) * exp(-along * along / 0.0009) * smoothstep(0.0, 0.4, length(w)) + vec3(uRoom * 0.05*(1.-resinAge)));
    }
    if (uFilmOn > 0.5 && uView == 0) {
      vec3 Vf = toFilm * V0, Lf = toFilm * Lc;
      vec2 wf = Vf.xy + Lf.xy;
      vec2 fW1 = (toFilm * (uInvRot * e1)).xy * uCell.x, fW2 = (toFilm * (uInvRot * e2)).xy * uCell.y;
      float frF = (1.-.38*haze)*uFilmGain * (0.04 + 0.96 * pow(1.0 - clamp(Vf.z, 0.0, 1.0), 5.0));
      vec3 Rf = uRoomRot * reflect(-V0, transpose(toFilm)[2]);
      vec3 envF = uEnvOn > 0.5 ? envMirror(Rf, 0.3) : vec3(uNoGlare > 0.5 ? min(roomEnv(Rf), 0.6) : roomEnv(Rf));
      acc += frF * (uLightRGB * 4.0 * lobe(wf, 0.06, fW1, fW2) * glare + uRoom * HOLO_ENV_PER_ROOM * envF);
    }
    float coat = varnish;
    if (coat > 0.004 && uView == 0) {
      float fr = coat * (0.04 + 0.96 * pow(1.0 - clamp(V.z, 0.0, 1.0), 5.0));
      if (clearStock) {
        float edge = pow(1.-clamp(dot(V,nFoil),0.,1.),5.);
        vec2 wc = w - (bend+.28*inkEdge)*(V.z+L.z);
        acc += coat*(.04+.96*edge) * (uLightRGB * 5.6 * lobe(wc,.05,dW1,dW2)*glare +
          (.3+.6*uRoom) * envFoil);
      } else {
        vec2 wc = w - (.52*bend+.13*textureTilt+.46*inkEdge)*(V.z+L.z);
        float width = .06*(1.+.14*fleck+1.3*haze);
        acc += fr * (uLightRGB * 4.0 * (.0036/(width*width))*lobe(wc,width,dW1,dW2) * glare + (0.3 + 0.6 * uRoom) * envFoil);
      }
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
  if(stock && uStudioOn){
    float cover=opaSum/float(uSampleCount);
    c=finishPrint(c,printUv,mm,V,toLocal*(uInvRot*Lw),envFoil,bend,footprint,lens,cover);
    opaSum=cover*float(uSampleCount);
  }
  if(uRubbing && uView==0){
    float brushed=texture(uRub,vUv).r;
    float chips=filmNoise(mm*vec2(5.7,9.2));
    float edgeMask=4.*brushed*(1.-brushed);
    float split=brushed+chips*.38*edgeMask;
    float cut=smoothstep(.19,.84,split);
    float textureK=.68+.11*filmNoise(mm*vec2(2.,9.))+.08*filmNoise(mm*6.);
    vec3 silver=vec3(.85,.91,.97)*textureK*(.37+.42*envFoil+.29*uLightRGB)*uLit;
    float debris=4.*cut*(1.-cut);
    vec3 coating=silver;
    float remaining=1.-cut;
    if(uRubImage){
      vec2 dims=vec2(textureSize(uRubArt,0));
      vec2 fit=uCardSize/dims;
      vec2 uv=(vUv-.5)*fit/min(fit.x,fit.y)+.5;
      vec4 mark=texture(uRubArt,uv);
      mark.rgb/=max(mark.a,.001);
      if(any(greaterThan(abs(uv-.5),vec2(.5))))mark.a=0.;
      remaining*=mark.a;
      vec3 light=uAmbient+uLightRGB*(.18+.72*max(0.,Lw.z));
      coating=(pow(mark.rgb,vec3(2.2))*light*(1.19+.052*chips)+.044*envFoil+.022*textureK)*uLit;
    }
    float flake=edgeMask*smoothstep(.24,.54,chips)*fine;
    vec2 lip=vec2(dFdx(split),dFdy(split));
    float relief=clamp(dot(lip,Lw.xy)*2.4,-.38,.48);
    coating*=max(.26,1.+debris*(.68*chips-.18+relief));
    coating+=flake*(.26+.38*max(0.,relief))*silver;
    remaining=mix(remaining,min(1.,remaining*1.85),flake);
    c=mix(c,coating,remaining);
    opaSum=mix(opaSum,float(uSampleCount),remaining);
  }
  if (uAge > 0. && stock && uView == 0) {
    float gray = dot(c,vec3(.213,.715,.072));
    bool pulp=paper||uStock==17||uStock==20;
    float exposed=pulp?1.36:metal||uStock==15||uStock==16?.61:clearStock?.26:1.;
    c = mix(c,vec3(gray),uAge*(pulp ? .16 : .075));
    c *= 1.-uAge*vec3(.008,.044,.12)*exposed;
    vec3 scuff = vec3(.78,.68,.5)*(uAmbient + .64*uLightRGB*max(Lw.z,0.))*uLit;
    bool resin=uStudioOn&&uFinish.x==3;
    float loss=worn*(clearStock ? .12 : .58);
    if(resin)loss*=.38;
    else if(pulp){
      float fiber=filmNoise(mm*vec2(3.,.64));
      loss=worn*clamp(.79+.31*fiber,0.,1.);
      scuff*=1.13+.18*fiber;
    }else if(metal||uStock==15||uStock==16){
      loss=worn*(.14+.84*smoothstep(-.26,.39,filmNoise(mm*4.)));
    }
    c=mix(c,scuff,loss);
  }
  if (uOutP3 == 1) c = mat3(0.8224621, 0.0331941, 0.0170827, 0.177538, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199) * c;
  c = max(c, 0.0);
  vec3 x = c * uExposure;
  float m = max(x.r, max(x.g, x.b));
  if (uHdr == 1) {
    float exm = 1.0 - exp(-max(m - 1.2, 0.0) / 2.0);
    float fm = (1.0 - exp(-m)) + (uHdrMax - 1.0) * exm * sqrt(exm);
    vec3 hh = m > 1e-6 ? x * (fm / m) : vec3(0.0);
    float s = max(1.0, fm);
    float encodedAlpha = 1.0 - 0.5 * (s - 1.0) / (uHdrMax - 1.0);
    outColor = vec4(pow(hh / s, vec3(1.0 / 2.2)) * encodedAlpha, encodedAlpha);
    return;
  }
  vec3 hp = m > 1e-6 ? x * ((1.0 - exp(-m)) / m) : vec3(0.0);
  c = mix(hp, vec3(1.0) - exp(-x), 0.35 * smoothstep(4.0, 16.0, m));
  if (uSeeThrough > 0.5) {
    vec3 g = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
    float a = clamp(opaSum / float(uSampleCount), 0.0, 1.0);
    a = max(a, max(g.r, max(g.g, g.b)));
    outColor = vec4(g, a);
    return;
  }
  outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}
`,zt=`#version 300 es
${It}
uniform float curl;
uniform mat4 vp;
uniform mat3 rotation;
uniform vec2 halfSize;
uniform float radius, halfDepth, floorDepth;
uniform bool shadow;
out vec3 point, normal;
centroid out vec2 paperUV;
centroid out float layer;
void main() {
  if (shadow) {
    vec2 ndc = 2. * vec2(gl_VertexID & 1, gl_VertexID >> 1) - 1.;
    vec4 center = vp * vec4(0.,0.,-floorDepth,1.);
    point = vec3((ndc * center.w - center.xy) / vec2(vp[0].x, vp[1].y), -floorDepth);
    normal = vec3(0.);
    paperUV = vec2(0.);
    layer = 0.;
    gl_Position = vec4(ndc,0.,1.);
    return;
  }
  const int steps = 12;
  const int span = steps + 32;
  int k = (gl_VertexID / 2) % (4*span);
  int corner = k / span;
  int j = k % span;
  float a = 1.570796327 * (float(corner) + float(min(j,steps))/float(steps));
  vec2 outward = vec2(cos(a), sin(a));
  vec2 side = vec2(corner == 0 || corner == 3 ? 1. : -1., corner < 2 ? 1. : -1.);
  int ring = gl_InstanceID + 1 - (gl_VertexID & 1);
  float bevel = min(.000047, halfDepth*.34);
  float inset = ring==1 || ring==2 ? bevel : 0.;
  float z = (ring < 2 ? -1. : 1.) * (halfDepth - inset);
  vec2 xy = side * (halfSize - radius) + outward * (radius + inset);
  if (j > steps) {
    float f = float(j-steps)/float(32);
    if ((corner & 1) == 0) xy.x *= 1.-2.*f;
    else xy.y *= 1.-2.*f;
  }
  point = rotation * vec3(xy,z + curlHeight(xy.x/halfSize.x,curl));
  if (uPeel >= 0.) point = peelAt(xy,2.*halfSize)+vec3(0.,0.,z);
  normal = rotation * normalize(vec3(outward, float(gl_InstanceID-1)));
  paperUV = xy * 1000.;
  layer = .5 + .5 * z / halfDepth;
  gl_Position = vp * vec4(point,1.);
}`,Bt=`#version 300 es
precision highp float;
${It}
uniform float curl, age;
uniform mat3 rotation;
uniform vec2 halfSize;
uniform float radius, floorDepth, extent, lit, ambient, exposure, cameraZ;
uniform bool shadow, clearFilm, hdr, glare, hasLiner, wood;
uniform sampler2D linerImage;
uniform int linerStock;
uniform float linerPower;
uniform vec3 light, lightRGB;
in vec3 point, normal;
centroid in vec2 paperUV;
centroid in float layer;
out vec4 color;
float shade(vec2 slope, float spread, float base, float falloff) {
  vec2 x = rotation[0].xy + slope * rotation[0].z;
  vec2 y = rotation[1].xy + slope * rotation[1].z;
  float det = x.x*y.y - x.y*y.x;
  if (abs(det)<.0001) return 0.;
  mat2 inv = mat2(y.y,-x.y,-y.x,x.x) / det;
  vec2 local = inv * (point.xy - slope * floorDepth);
  float lift = curlHeight(clamp(local.x/halfSize.x,-1.,1.),curl);
  local -= inv * (rotation[2].xy + slope*rotation[2].z) * lift;
  float gap = max(0., floorDepth + lift*rotation[2].z + dot(clamp(local,-halfSize,halfSize),vec2(rotation[0].z,rotation[1].z)));
  vec2 scale = abs(det) / max(vec2(length(y),length(x)),vec2(.0001));
  vec2 q = abs(local) - halfSize;
  vec2 corner = max(q + radius,0.);
  float r = length(corner);
  float d = max(q.x*scale.x,q.y*scale.y);
  if (r > 0.) d = (r-radius) / length(transpose(inv) * (sign(local)*corner/r));
  float blur = base + spread * gap;
  if (wood) blur = max(blur, .8*fwidth(point.y));
  float width = min(halfSize.x * scale.x,halfSize.y * scale.y);
  return (1. - smoothstep(-blur,blur,d)) * min(1.,width/blur) / (1. + gap*falloff);
}
vec4 liner(vec2 slope) {
  vec2 size = 2.*halfSize;
  float side = min(size.x,size.y);
  vec2 xy = point.xy-vec2(uDouble?0.:.13*side*released());
  vec2 q = abs(xy)-halfSize+radius;
  float dist = length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float aa = max(.00002,fwidth(dist)*.55);
  float sheet = 1.-smoothstep(-aa,aa,dist);
  float rim = 1.-smoothstep(0.,.00145,dist);
  if (dist > .0015 && uPeel <= .4) return vec4(0.);
  float grain = fract(52.982*fract(dot(floor(xy*12000.),vec2(.06711,.00584))));
  float sheen = pow(max(0.,1.-abs(dot(xy,vec2(.67,.74))/side-.19)),8.);
  vec3 base = vec3(.95,.926,.859)-age*vec3(.008,.04,.103);
  if(hasLiner){
    vec2 uv=xy/size*vec2(1.,-1.)+.5;
    vec2 dim=vec2(textureSize(linerImage,0));
    vec2 fit=size/dim;
    uv=(uv-.5)*fit/min(fit.x,fit.y)+.5;
    vec3 art=texture(linerImage,clamp(uv,0.,1.)).rgb;
    float band=dot(xy/size,vec2(15.,9.))+dot(light.xy,vec2(4.,5.));
    vec3 foil=.57+.36*cos(band+vec3(0.,4.19,2.09));
    float white=min(art.x,min(art.y,art.z));
    if(linerStock==1)foil=mix(vec3(.98,.94,.89),foil,.32);
    if(linerStock==2||linerStock==3){
      float gleam=pow(.5+.5*cos(band*.53),6.);
      foil=(linerStock==2?vec3(1.,.78,.28):vec3(.91,.947,.99))*(.62+.42*gleam+.08*grain);
    }
    if(linerStock==4)foil=vec3(.98,.958,.91);
    bool outside=any(greaterThan(abs(uv-.5),vec2(.5)));
    base=outside?mix(vec3(1.),foil,linerStock==4?1.:linerPower):
      mix(art,foil,(linerStock==4?.6:linerPower)*smoothstep(.83,1.,white));
  }
  base *= .97+.045*grain+.052*sheen;
  base *= 1.-.12*smoothstep(-.00032,0.,dist);
  base *= clamp(.76+.24*lightRGB*max(.0,light.z),.55,1.14);
  float shadeK = 0.;
  for (int i=0;i<2;i++) {
    vec2 projection = i==0 ? vec2(0.) : slope;
    vec2 uv = point.xy;
    float gap = 0.;
    for (int j=0;j<3;j++) {
      vec2 nearUV = clamp(uv,-halfSize,halfSize);
      vec3 pos = peelAt(nearUV,size);
      gap = pos.z + floorDepth;
      uv = point.xy - (pos.xy-nearUV) - projection*gap;
    }
    vec2 edge = abs(uv)-halfSize;
    float blur = .00048+gap*(i==0 ? .68 : .12+extent*.8);
    float opacity = i==0 ? .51/(1.+gap*50.) : .43*smoothstep(0.,.4,light.z)/(1.+gap*23.);
    shadeK += opacity*(1.-smoothstep(-blur,blur,max(edge.x,edge.y)));
  }
  shadeK *= clearFilm ? .35 : 1.;
  base *= (1.-shadeK)*sqrt(lit);
  float desk = (.33*rim + (1.-.33*rim)*shadeK*smoothstep(.4,.8,uPeel))*lit;
  float alpha = mix(desk,1.,sheet);
  return vec4(base*sheet,alpha);
}
void main() {
  if (shadow) {
    vec2 slope = -light.xy / max(.45,light.z);
    if (uPeel >= 0.) { color = liner(slope); return; }
    float contact = shade(vec2(0.), wood ? 1.05 : .84, wood ? .00024 : .00057, wood ? 245. : 100.);
    float directional = shade(slope, wood ? .06+1.55*extent : .12+extent*1.6,
                              wood ? .00010+.00036*ambient : .00016+.0012*ambient, wood ? 64. : 100.);
    float strength = smoothstep(0.,.35,light.z) * clamp(lightRGB.g,0.,1.);
    float shadeAlpha = .36*contact + .31*directional*strength;
    if (wood) {
      float occlusion = .47*contact;
      float key = mix(.59,.33,smoothstep(.09,.56,ambient));
      shadeAlpha = occlusion + (1.-occlusion)*key*directional*strength;
    }
    float a = shadeAlpha * lit * (clearFilm ? .22 : 1.);
    color = vec4(0.,0.,0.,hdr ? .2*a : a);
    return;
  }
  if (!gl_FrontFacing) discard;
  vec3 n = normalize(normal);
  vec3 eye = normalize(vec3(0.,0.,cameraZ)-point);
  float diffuse = max(dot(light,n),0.);
  float glint = pow(max(dot(n,normalize(eye+light)),0.), 32.);
  float grain = fract(52.982 * fract(dot(floor(paperUV*14.),vec2(.06711,.00584))));
  vec3 paper = vec3(.94,.905,.825) * (.93 + .13*grain);
  paper *= 1.-age*vec3(.025,.14,.31);
  float aa = min(.42,max(.018,fwidth(layer)*.55));
  float film = clearFilm ? 1. : smoothstep(.76-aa,.76+aa,layer);
  vec3 albedo = mix(paper,vec3(.75,.81,.88),film);
  vec3 c = albedo * (ambient + diffuse*lightRGB*.76);
  if (!clearFilm) {
    float glue = 1.-smoothstep(.012,.065+aa,abs(layer-.22));
    float printBand = 1.-smoothstep(.01,.08+aa,abs(layer-.69));
    c *= 1.-(.12*glue+.32*printBand)*(.09/(.09+aa));
  }
  if (glare) c += film * (.24 + 1.4*glint) * lightRGB;
  c = pow(1. - exp(-c * exposure * lit),vec3(1./2.2));
  float edgeAlpha = clearFilm && !hdr ? .34 + .35*glint : 1.;
  color = vec4(c*edgeAlpha,edgeAlpha);
}`,Vt=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var tiny: texture_2d<f32>;
@group(0) @binding(2) var smp: sampler;
@group(0) @binding(3) var<uniform> glow: vec4f;
@group(0) @binding(4) var small: texture_2d<f32>;
struct VOut { @builtin(position) pos: vec4f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VOut {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var o: VOut;
  o.pos = vec4f(p[i], 0.0, 1.0);
  return o;
}
// 詰めた色を戻す。rgb = ガンマで詰めた HDR の色、a = 1（シールの所）か 0（外）
fn decode(t: vec4f) -> vec4f {
  // 影は黒で A=0〜0.2。HDRの倍率に使う0.5以上とは別に透明度を戻す。
  if (t.a < 0.25 && all(t.rgb == vec3f(0.0))) { return vec4f(0.0,0.0,0.0,min(t.a * 5.0,1.0)); }
  // RGB は 1/2.2 で詰めた「明るさを割った色」、A = 1 − 0.5·(s − 1)/(HDR_MAX − 1)（A を 0.5 より下げない。0 だと写すときに色が消える）。
  // 出力の canvas もガンマで詰めた値なので s^(1/2.2) を掛ける
  let s = 1.0 + clamp((1.0 - t.a) * 2.0, 0.0, 1.0) * 3.0;
  // カードの外（何も描いていない所。A = 0）は透明
  let inside = select(1.0, 0.0, t.a < 0.25);
  return vec4f(t.rgb * pow(s, 1.0 / 2.2) * inside, inside);
}
@fragment fn fs(v: VOut) -> @location(0) vec4f {
  let d = decode(textureLoad(src, vec2i(floor(v.pos.xy)), 0));
  var c = d.rgb;
  if (glow.x > 0.0 && d.a >= 1.0) {
    let g = textureSampleLevel(tiny, smp, v.pos.xy / glow.yz, 0.0).rgb;
    c = c + glow.x * g * (vec3f(1.0) - min(c, vec3f(1.0)));
  }
  return vec4f(c, d.a);
}
// 1/6 に縮める（6×6 の平均。色はシールの所の割合を掛けたまま = 前掛け）
@fragment fn fsDown(v: VOut) -> @location(0) vec4f {
  let size = vec2i(textureDimensions(src));
  let base = vec2i(floor(v.pos.xy)) * 6;
  var acc = vec4f(0.0);
  for (var j = 0; j < 6; j++) { for (var i = 0; i < 6; i++) {
    acc += decode(textureLoad(src, min(base + vec2i(i, j), size - vec2i(1)), 0));
  } }
  return acc / 36.0;
}
// さらに 1/3（3×3 の平均）
@fragment fn fsTiny(v: VOut) -> @location(0) vec4f {
  let size = vec2i(textureDimensions(small));
  let base = vec2i(floor(v.pos.xy)) * 3;
  var acc = vec4f(0.0);
  for (var j = 0; j < 3; j++) { for (var i = 0; i < 3; i++) {
    acc += textureLoad(small, min(base + vec2i(i, j), size - vec2i(1)), 0);
  } }
  return acc / 9.0;
}
`;function Ht(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*2**-14*(r/1024):n===31?r?NaN:t*(1/0):t*2**(n-15)*(1+r/1024)}var Ut=class e{canvas;ctx;src=null;bind=null;small=null;tiny=null;bindDown=null;bindTiny=null;sampler;uni;pipeDown;pipeTiny;sw=0;sh=0;tw=0;th=0;w=0;h=0;device;pipeline;glCanvas;colorSpace;constructor(e,t,n,r,i,a,o,s){this.device=e,this.pipeline=t,this.pipeDown=n,this.pipeTiny=r,this.sampler=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.uni=e.createBuffer({size:16,usage:72}),this.canvas=i,this.ctx=a,this.glCanvas=o,this.colorSpace=s}static async create(t,n){let r=navigator.gpu;if(!r)return null;let i=await r.requestAdapter();if(!i)return null;let a=await i.requestDevice(),o=document.createElement(`canvas`);o.className=t.className,o.style.cssText=`position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;`;let s=o.getContext(`webgpu`);if(!s)return a.destroy(),null;try{s.configure({device:a,format:`rgba16float`,colorSpace:n,toneMapping:{mode:`extended`},alphaMode:`premultiplied`})}catch{return a.destroy(),null}let c=a.createShaderModule({code:Vt}),l=e=>a.createRenderPipeline({layout:`auto`,vertex:{module:c,entryPoint:`vs`},fragment:{module:c,entryPoint:e,targets:[{format:`rgba16float`}]},primitive:{topology:`triangle-list`}});return t.insertAdjacentElement(`afterend`,o),new e(a,l(`fs`),l(`fsDown`),l(`fsTiny`),o,s,t,n)}setColorSpace(e){e!==this.colorSpace&&(this.colorSpace=e,this.ctx.configure({device:this.device,format:`rgba16float`,colorSpace:e,toneMapping:{mode:`extended`},alphaMode:`premultiplied`}))}ensureSize(){let{width:e,height:t}=this.glCanvas;e===this.w&&t===this.h&&this.src||(this.w=e,this.h=t,this.canvas.width=e,this.canvas.height=t,this.src?.destroy(),this.src=this.device.createTexture({size:[e,t],format:`rgba8unorm`,usage:23}),this.sw=Math.max(1,Math.ceil(e/6)),this.sh=Math.max(1,Math.ceil(t/6)),this.tw=Math.max(1,Math.ceil(this.sw/3)),this.th=Math.max(1,Math.ceil(this.sh/3)),this.small?.destroy(),this.tiny?.destroy(),this.small=this.device.createTexture({size:[this.sw,this.sh],format:`rgba16float`,usage:20}),this.tiny=this.device.createTexture({size:[this.tw,this.th],format:`rgba16float`,usage:20}),this.bindDown=this.device.createBindGroup({layout:this.pipeDown.getBindGroupLayout(0),entries:[{binding:0,resource:this.src.createView()}]}),this.bindTiny=this.device.createBindGroup({layout:this.pipeTiny.getBindGroupLayout(0),entries:[{binding:4,resource:this.small.createView()}]}),this.bind=this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:this.src.createView()},{binding:1,resource:this.tiny.createView()},{binding:2,resource:this.sampler},{binding:3,resource:{buffer:this.uni}}]}))}present(e=0){this.ensureSize(),this.device.queue.copyExternalImageToTexture({source:this.glCanvas},{texture:this.src,premultipliedAlpha:!1},[this.w,this.h]),this.draw(this.ctx.getCurrentTexture().createView(),e)}draw(e,t=0){this.device.queue.writeBuffer(this.uni,0,new Float32Array([t,this.w,this.h,0]));let n=this.device.createCommandEncoder(),r=(e,t,r)=>{let i=n.beginRenderPass({colorAttachments:[{view:e,loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}]});i.setPipeline(t),i.setBindGroup(0,r),i.draw(3),i.end()};t>0&&(r(this.small.createView(),this.pipeDown,this.bindDown),r(this.tiny.createView(),this.pipeTiny,this.bindTiny)),r(e,this.pipeline,this.bind),this.device.queue.submit([n.finish()])}async readback(){this.ensureSize(),this.device.queue.copyExternalImageToTexture({source:this.glCanvas},{texture:this.src,premultipliedAlpha:!1},[this.w,this.h]);let e=this.device.createTexture({size:[this.w,this.h],format:`rgba16float`,usage:17});this.draw(e.createView());let t=Math.ceil(this.w*8/256)*256,n=this.device.createBuffer({size:t*this.h,usage:9}),r=this.device.createCommandEncoder();r.copyTextureToBuffer({texture:e},{buffer:n,bytesPerRow:t},[this.w,this.h]),this.device.queue.submit([r.finish()]),await n.mapAsync(1);let i=new Uint16Array(n.getMappedRange()),a=new Float32Array(this.w*this.h*4);for(let e=0;e<this.h;e++)for(let n=0;n<this.w*4;n++)a[e*this.w*4+n]=Ht(i[e*t/2+n]);return n.unmap(),n.destroy(),e.destroy(),{w:this.w,h:this.h,data:a}}destroy(){this.src?.destroy(),this.small?.destroy(),this.tiny?.destroy(),this.uni.destroy(),this.ctx.unconfigure(),this.canvas.remove(),this.device.destroy()}};function Q(e,t,n){e.texParameteri(t,e.TEXTURE_MIN_FILTER,n),e.texParameteri(t,e.TEXTURE_MAG_FILTER,n),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}var Wt={power:1,ambient:null,angleOffset:0,periodScale:1,grain:0,noBlend:!1,view:0},Gt=j,Kt=.82,qt=class{fitW=.86;gl;prog;vao;body;bodyLoc=new Map;u=new Map;colorTex;matTex;specTex;blurTex;depthTex;backTex;flowTex;matBTex;envTex;envOn=!1;noSpin=!1;currentPlate=0;studioTex;rubTex;revealTex;markTex;markImage;rubRev=-1;revealImage;reliefTex=null;last=null;hasBack=!1;backImg=null;envImg=null;scenTex=new Map;scenImg=new Map;specTemp=-1;p3=!1;hdr=!1;scene;slots=[];stat={gpuBytes:0,fullBytes:0,colorSlots:0,matSlots:0,uploads:0};cacheFrames=6;framePos=[];depthSlots=[];flowSlots=[];canvas;constructor(e,t){this.canvas=e;let n=e.getContext(`webgl2`,{antialias:!0,premultipliedAlpha:!0,alpha:!0});if(!n)throw Error(`WebGL2 が使えません`);this.gl=n,this.scene=t,this.initGL();let r=new URL(location.href).searchParams.get(`cache`);r&&(this.cacheFrames=Math.max(2,Number(r)||6)),this.upload(t)}initGL(){let e=this.gl;this.prog=en(e,Lt,Rt),e.useProgram(this.prog),this.body=en(e,zt,Bt),this.bodyLoc.clear(),this.vao=e.createVertexArray(),e.bindVertexArray(this.vao);let t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t);let n=[-.5,-.5,.5,-.5,-.5,.5,.5,.5];for(let e=0;e<=32;e++){let t=e/32-.5;n.push(t,.5,t,-.5)}e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW);let r=e.getAttribLocation(this.prog,`aPos`);e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0),this.colorTex=e.createTexture(),this.matTex=e.createTexture(),this.specTex=e.createTexture(),this.blurTex=e.createTexture(),this.depthTex=e.createTexture(),this.backTex=e.createTexture(),this.flowTex=e.createTexture(),this.matBTex=e.createTexture(),this.envTex=e.createTexture(),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,this.envTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.uniform1i(this.loc(`uEnv`),8),e.uniform1f(this.loc(`uEnvOn`),0)}restore(){this.invalid=!1;try{this.restoreResources()}catch(e){throw this.invalid=!0,e}}restoreResources(){this.u.clear(),this.studioTex=this.rubTex=this.revealTex=void 0,this.markTex=this.markImage=this.revealImage=void 0,this.rubRev=-1,this.reliefTex=null,this.specTemp=-1,this.initGL(),this.upload(this.scene),this.setBack(this.backImg),this.envImg&&this.setEnv(this.envImg);let e=[...this.scenImg];this.scenTex.clear();for(let[t,n]of e)this.setScenery(t,n);let t=this.p3;this.p3=!1,this.setColorSpace(t?`display-p3`:`srgb`)}maxCanvasSize(){let e=this.gl,t=e.getParameter(e.MAX_VIEWPORT_DIMS);return Math.min(t[0],t[1],e.getParameter(e.MAX_RENDERBUFFER_SIZE),8192)}invalid=!1;get restoreFailed(){return this.invalid}get lost(){return this.invalid||this.gl.isContextLost()}loc(e){return this.u.has(e)||this.u.set(e,this.gl.getUniformLocation(this.prog,e)),this.u.get(e)}upload(e){let t=this.gl;if(this.lost){this.scene=e;return}if(e.layers.length>8)throw Error(`層は 8 枚まで`);this.scene=e,this.setRelief(e.relief??null,e.gloss??null),this.setFilm(e.film??null),this.setStudio(e.studio),t.uniform1i(this.loc(`uStock`),e.stock?A[e.stock]:0),t.uniform1i(this.loc(`uFoilFinish`),e.foilFinish===`soft`?1:e.foilFinish===`facet`?2:0),t.uniform1i(this.loc(`uSharpHolo`),+!!e.sharpHolo),t.uniform1i(this.loc(`uHoloPlane`),e.layers.findIndex(e=>e.depthMap&&!e.motion&&e.kind===`static`&&(e.diffAccent===`figure`||e.diffAccent===`plain`)));let{width:n,height:r}=e,i=t.getParameter(t.MAX_TEXTURE_SIZE);if(n>i||r>i)throw Error(`画像が大きすぎます（${n}×${r}。この端末は ${i} まで）`);this.slots=[];let a=0,o=0,s=0,c=0;for(let t of e.layers){let e=t.frames.length,n=t.kind!==`framesXY`&&e>this.cacheFrames?this.cacheFrames:0,r=n||e,i=!t.art&&!t.diffProc&&!t.lens&&!t.float&&!t.glow,l=!!t.diffractive&&!t.diffProc;this.slots.push({colorBase:a,matBase:i?o:-1,matBBase:l?s:-1,cache:n,slotFrame:Array(r).fill(-1),winStart:0}),a+=r,i&&(o+=r),l&&(s+=r),c+=e*2}let l=t.getParameter(t.MAX_ARRAY_TEXTURE_LAYERS);if(a>l||o>l)throw Error(`絵の枚数が多すぎます（${Math.max(a,o)} 枚。この端末は ${l} まで）`);t.deleteTexture(this.colorTex),t.deleteTexture(this.matTex),this.colorTex=t.createTexture(),this.matTex=t.createTexture(),t.pixelStorei(t.UNPACK_ALIGNMENT,1);for(let[e,i,s,c]of[[this.colorTex,a,t.LINEAR,0],[this.matTex,Math.max(1,o),t.NEAREST,1]])t.activeTexture(t.TEXTURE0+c),t.bindTexture(t.TEXTURE_2D_ARRAY,e),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,n,r,i),Q(t,t.TEXTURE_2D_ARRAY,s);t.deleteTexture(this.matBTex),this.matBTex=t.createTexture(),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D_ARRAY,this.matBTex),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RG8,s>0?n:1,s>0?r:1,Math.max(1,s)),Q(t,t.TEXTURE_2D_ARRAY,t.NEAREST),t.uniform1i(this.loc(`uMatB`),7),t.uniform1i(this.loc(`uColor`),0),t.uniform1i(this.loc(`uMat`),1),t.uniform1i(this.loc(`uSpec`),2),t.uniform1i(this.loc(`uSpecBlur`),3),t.uniform1i(this.loc(`uDepthTex`),4),t.uniform1i(this.loc(`uBack`),5),t.uniform1i(this.loc(`uFlowTex`),6);let u=[],d=0;for(let t of e.layers)u.push(t.flows?d:-1),d+=t.flows?.length??0;t.deleteTexture(this.flowTex),this.flowTex=t.createTexture(),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,this.flowTex);let[f,p]=e.flowSize??[1,1];d>0?(t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,f,p,d),e.layers.forEach((e,n)=>e.flows?.forEach((e,r)=>t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,u[n]+r,f,p,1,t.RGBA,t.UNSIGNED_BYTE,e)))):t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,1),Q(t,t.TEXTURE_2D_ARRAY,t.LINEAR),this.flowSlots=u;let m=[],h=0;for(let t of e.layers)m.push(t.depthMap?h:-1),t.depthMap&&(h+=1+(t.portraitZones?.length??0));t.deleteTexture(this.depthTex),this.depthTex=t.createTexture(),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D_ARRAY,this.depthTex),h>0?(t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.R8,n,r,h),e.layers.forEach((e,i)=>{if(!e.depthMap)return;let a=(e,a)=>t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,m[i]+a,n,r,1,t.RED,t.UNSIGNED_BYTE,e);a(e.depthMap,0),e.portraitZones?.forEach((e,t)=>a(e,t+1))})):t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.R8,1,1,1),Q(t,t.TEXTURE_2D_ARRAY,t.LINEAR),this.depthSlots=m;let g=n*r*4,_=e.layers.reduce((e,t)=>e+(t.diffractive?t.frames.length:0),0);this.stat={gpuBytes:(a+o)*g+h*n*r+s*n*r*2,fullBytes:c*g+h*n*r+_*n*r*2,colorSlots:a,matSlots:o,uploads:0},e.layers.forEach((e,t)=>{this.slots[t].cache===0&&e.frames.forEach((e,n)=>this.putFrame(t,n,n))});let v=e.layers,y=(e,t)=>[...e,...Array(8-e.length).fill(t)];t.uniform1i(this.loc(`uLayerCount`),v.length);let b=v.findIndex(e=>e.kind===`static`&&!e.diffractive&&!e.diffProc&&!e.art&&!e.lens&&!e.float&&!e.glow&&!e.volume&&!e.depthMap&&!e.foilRough&&(e.scale??1)===1);t.uniform1i(this.loc(`uPrintLayer`),b),t.uniform1fv(this.loc(`uDepth`),y(v.map(e=>e.depth),0)),t.uniform1iv(this.loc(`uKind`),y(v.map(e=>({static:0,framesX:1,framesY:2,framesXY:3})[e.kind]),0)),t.uniform1iv(this.loc(`uGridNX`),y(v.map(e=>e.gridNX??1),1)),t.uniform1fv(this.loc(`uSpanY`),y(v.map(e=>e.spanY??1),1)),t.uniform1fv(this.loc(`uShiftY`),y(v.map(e=>e.shiftY??0),0));let x={portrait:1,wings:2,orbit:3,birds:6,dial:7,dawn:8,border:9};t.uniform1iv(this.loc(`uMotion`),y(v.map(e=>e.noaArea?5:e.portraitZones?4:e.motion?x[e.motion]:0),0)),t.uniform4fv(this.loc(`uNoaArea`),v.find(e=>e.noaArea)?.noaArea??[.5,.5,1,1]),t.uniform1iv(this.loc(`uLayerVolume`),y(v.map(e=>e.volume?{true:1,dcg:2,vivid:3,duo:4,kitsune:5,curtain:6}[e.volume.color]??1:0),0)),t.uniform1fv(this.loc(`uDcgNm`),y(v.map(e=>e.volume?.nm??560),560)),t.uniform1fv(this.loc(`uVolOpaque`),y(v.map(e=>+!!e.volume?.opaque),0)),t.uniform1fv(this.loc(`uVolWide`),y(v.map(e=>+((e.volume?.gamut??`wide`)===`wide`)),0)),t.uniform1fv(this.loc(`uVolHaze`),y(v.map(e=>e.volume?.haze??0),0)),t.uniform1fv(this.loc(`uVolGrain`),y(v.map(e=>e.volume?.grain??0),0)),t.uniform1fv(this.loc(`uVolGain`),y(v.map(e=>e.volume?.gain??1.3),1.3)),t.uniform3f(this.loc(`uVolLam`),Le[0],Le[1],Le[2]),t.uniform1f(this.loc(`uVolBW`),25),t.uniform1f(this.loc(`uDcgBW`),90),this.specTemp=-1,t.uniform1iv(this.loc(`uSlice`),y(this.slots.map(e=>e.colorBase),0)),t.uniform1iv(this.loc(`uMatSlice`),y(this.slots.map(e=>e.matBase),-1)),t.uniform1iv(this.loc(`uCache`),y(this.slots.map(e=>e.cache),0)),t.uniform1fv(this.loc(`uArtHolo`),y(v.map(e=>e.art?.holo??0),0)),t.uniform1iv(this.loc(`uArtMap`),y(v.map(e=>+(e.art?.map===`dotmatrix`)),0)),t.uniform1fv(this.loc(`uHasHolo`),y(v.map(e=>e.art||e.diffProc||e.frames[0].mat.some((e,t)=>t%4==2&&e>0)?1:0),0));{let e=new Float32Array(32).fill(-1),n=new Float32Array(32),r=new Float32Array(24),i=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;v.forEach((t,a)=>{let o=t.diffProc;o&&(e.set([o.intensity,o.width,o.specular,o.lambda],a*4),n.set([M(`horizontal`,o.lightAt[0]),M(`vertical`,o.lightAt[1]),+!!o.wide,+!!o.hex],a*4),o.hex&&r.set(o.hex.map(i),a*3))}),t.uniform4fv(this.loc(`uDiffP`),e),t.uniform4fv(this.loc(`uDiffQ`),n),t.uniform3fv(this.loc(`uDiffHex`),r),t.uniform1fv(this.loc(`uDiffSilver`),y(v.map(e=>e.diffSilver?1:e.diffBlackHolo?2:0),0)),t.uniform1fv(this.loc(`uDiffFlat`),y(v.map(e=>+!!e.diffFlat),0)),t.uniform1fv(this.loc(`uFoilRough`),y(v.map(e=>e.foilRough??0),0)),t.uniform1fv(this.loc(`uDiffEnv`),y(v.map(e=>e.diffEnv?e.diffEnvSilver?2:1:0),0));let a={background:1,figure:2,title:3,plain:4};t.uniform1fv(this.loc(`uDiffAccent`),y(v.map(e=>e.diffAccent?a[e.diffAccent]:0),0)),t.uniform1fv(this.loc(`uDiffWin`),y(v.map(e=>e.diffWin??0),0));{let e=new Float32Array(24);v.forEach((t,n)=>{t.diffFoil&&e.set(t.diffFoil,n*3)}),t.uniform3fv(this.loc(`uDiffFoil`),e)}t.uniform1fv(this.loc(`uDiffSpin`),y(v.map(e=>e.diffSpin&&!this.noSpin?1:0),0));{let e=new Float32Array(24).fill(1);v.forEach((t,n)=>{t.diffTint&&e.set(t.diffTint,n*3)}),t.uniform3fv(this.loc(`uDiffTint`),e)}}{let e=new Float32Array(32),n=new Float32Array(32);v.forEach((t,r)=>{t.lens&&(e.set(t.lens.rect,r*4),n.set([t.lens.pitchMm,t.lens.depthMm,+!!t.lens.ortho,t.lens.overlay?2:1],r*4))}),t.uniform4fv(this.loc(`uLensR`),e),t.uniform4fv(this.loc(`uLensP`),n)}{let e=new Float32Array(32);v.forEach((t,n)=>{t.float&&e.set([t.float.depthMm,t.float.width,t.float.gain,1],n*4)}),t.uniform4fv(this.loc(`uFloat`),e)}{let e=new Float32Array(32);v.forEach((t,n)=>{t.glow&&e.set([t.glow.gain,0,0,1],n*4)}),t.uniform4fv(this.loc(`uGlowL`),e)}t.uniform1f(this.loc(`uImgAspect`),r/n),t.uniform1f(this.loc(`uViewDist`),j),t.uniform1f(this.loc(`uPupil`),ne),t.uniform1iv(this.loc(`uFrames`),y(v.map(e=>e.frames.length),1)),t.uniform1fv(this.loc(`uSpan`),y(v.map(e=>e.span),1)),t.uniform1fv(this.loc(`uBlend`),y(v.map(e=>e.blend??(e.snap?.06:.12)),.12)),t.uniform1i(this.loc(`uVolume`),+(e.structure===`volume`)),t.uniform1iv(this.loc(`uDepthSlice`),y(this.depthSlots,-1)),t.uniform1iv(this.loc(`uFlowSlice`),y(this.flowSlots,-1)),t.uniform1iv(this.loc(`uMatBSlice`),y(this.slots.map(e=>e.matBBase),-1)),t.uniform1f(this.loc(`uFlowRange`),Mt),t.uniform1fv(this.loc(`uDepthRange`),y(v.map(e=>e.depthRange??0),0)),t.uniform1fv(this.loc(`uLayerScale`),y(v.map(e=>e.scale??1),1)),t.uniform1fv(this.loc(`uShift`),y(v.map(e=>e.shift??0),0)),t.uniform2f(this.loc(`uCardSize`),e.cardSize[0],e.cardSize[1]),t.uniform1f(this.loc(`uCorner`),e.corner),t.uniform2f(this.loc(`uW0`),e.w0[0],e.w0[1]),t.uniform1f(this.loc(`uPeriodMin`),k),t.uniform1f(this.loc(`uPeriodMax`),2),t.uniform1f(this.loc(`uSpecMin`),380),t.uniform1f(this.loc(`uSpecMax`),780),t.uniform1i(this.loc(`uSpecN`),512)}withMaterial(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,o=this.slots[e].matBase,s=this.scene.layers[e].frames;if(o<0||s.length!==1||t.length!==4*i*a)throw Error(`部位の材質がありません`);let c=e=>{r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o,i,a,1,r.RGBA,r.UNSIGNED_BYTE,e)};c(t);try{return n()}finally{c(s[0].mat)}}putFrame(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,o=this.slots[e],s=this.scene.layers[e].frames[t];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.colorTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.colorBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.color),o.matBase>=0&&(r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.mat)),o.matBBase>=0&&s.matB&&(r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matBTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBBase+n,i,a,1,r.RG,r.UNSIGNED_BYTE,s.matB)),o.slotFrame[n]=t}updateWindows(e){let t=this.gl,n=[];this.framePos=[],this.scene.layers.forEach((t,r)=>{let i=this.slots[r],a=t.frames.length,o=t.kind===`framesY`?e[1]:e[0],s=t.kind===`static`?-1:Math.max(0,Math.min(1,(o-(t.shift??0))/t.span*.5+.5))*(a-1);if(this.framePos.push(s),i.cache===0){n.push(0);return}let c=Jt(s,a,i.cache);for(let e=c;e<c+i.cache;e++){let t=e%i.cache;i.slotFrame[t]!==e&&(this.putFrame(r,e,t),this.stat.uploads++)}i.winStart=c,n.push(c)});let r=this.scene.studio?.frames;if(r){let e=this.scene.layers.findIndex(e=>e.kind===`framesX`&&e.frames.length===r.length),t=e<0?0:Math.round(this.framePos[e]);t!==this.currentPlate&&r[t]&&(this.currentPlate=t,this.extraTexture(10,r[t]))}t.uniform1iv(this.loc(`uWinStart`),[...n,...Array(8-n.length).fill(0)])}stats(){return{...this.stat}}framePositions(){return[...this.framePos]}setSpectrum(e){let t=e.led?-e.temp:e.temp;if(t===this.specTemp)return;let n={temp:e.temp,led:!!e.led},r=this.gl;r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,this.specTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,512,1,0,r.RGBA,r.FLOAT,ke(n,this.p3)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,this.blurTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA16F,512,32,0,r.RGBA,r.FLOAT,je(n,this.p3)),Q(r,r.TEXTURE_2D,r.LINEAR),this.specTemp=t,r.uniformMatrix3fv(this.loc(`uVolInv`),!1,new Float32Array(Be(Ve,this.p3))),r.uniform3fv(this.loc(`uVolWhite`),He(this.p3)),r.uniformMatrix3fv(this.loc(`uSynthInv`),!1,new Float32Array(st(this.p3))),r.uniform1i(this.loc(`uOutP3`),+!!this.p3);let i=this.scene.layers;r.uniform1fv(this.loc(`uDcgNorm`),[...i.map(e=>Ue(e.volume?.nm??560,Ve,this.p3)),...Array(8-i.length).fill(1)])}setColorSpace(e){let t=this.gl,n=e===`display-p3`&&`drawingBufferColorSpace`in t;return n?t.drawingBufferColorSpace=`display-p3`:`drawingBufferColorSpace`in t&&(t.drawingBufferColorSpace=`srgb`),n!==this.p3&&(this.p3=n,this.specTemp=-1),this.p3?`display-p3`:`srgb`}setHdr(e){this.hdr=e}resize(e,t){let n=this.canvas.getBoundingClientRect(),r=t?.getBoundingClientRect();this.frameAspect=r&&n.width&&n.height?n.width/n.height:0,r?.width&&r.height&&n.width&&n.height?(this.frameW=r.width/n.width,this.frameH=r.height/n.height,this.centerX=(r.left-n.left+r.width/2)*2/n.width-1,this.centerY=1-(r.top-n.top+r.height/2)*2/n.height):(this.frameW=this.frameH=1,this.centerX=this.centerY=0);let i=Math.max(1,Math.round(n.width*e)),a=Math.max(1,Math.round(n.height*e));(this.canvas.width!==i||this.canvas.height!==a)&&(this.canvas.width=i,this.canvas.height=a)}setBack(e){let t=this.gl;this.backImg=e,t.deleteTexture(this.backTex),this.backTex=t.createTexture(),this.hasBack=!!e,t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.backTex),e?t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength)):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([30,24,44,255])),Q(t,t.TEXTURE_2D,t.LINEAR),e&&(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR))}setEnv(e){let t=this.gl;this.envImg=e,t.useProgram(this.prog),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envTex),e&&this.loadPanorama(e),this.envOn=!!e,t.uniform1f(this.loc(`uEnvOn`),+!!e)}get hasEnv(){return this.envOn}setScenery(e,t){let n=this.gl;if(!t){this.scenImg.delete(e);return}this.scenImg.set(e,t);let r=this.scenTex.get(e);r||(r=n.createTexture(),this.scenTex.set(e,r)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D,r),this.loadPanorama(t)}loadPanorama(e){let t=this.gl;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}setRelief(e,t=null){let n=this.gl;n.useProgram(this.prog),this.reliefTex&&n.deleteTexture(this.reliefTex),this.reliefTex=n.createTexture(),n.activeTexture(n.TEXTURE9),n.bindTexture(n.TEXTURE_2D,this.reliefTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=e??t;if(r){if(e&&t&&(e.width!==t.width||e.height!==t.height))throw Error(`relief と gloss の画像の大きさが違います`);let i=r.width*r.height;if(e?.fine){let a=new Float32Array(i*2);for(let n=0;n<i;n++)a[n*2]=(e.data[n*4]*256+e.data[n*4+1])/65535,a[n*2+1]=t?t.data[n*4]/255:0;n.texImage2D(n.TEXTURE_2D,0,n.RG16F,r.width,r.height,0,n.RG,n.FLOAT,a)}else{let a=new Uint8Array(i*2);for(let n=0;n<i;n++)a[n*2]=e?e.data[n*4]:0,a[n*2+1]=t?t.data[n*4]:0;n.texImage2D(n.TEXTURE_2D,0,n.RG8,r.width,r.height,0,n.RG,n.UNSIGNED_BYTE,a)}}else n.texImage2D(n.TEXTURE_2D,0,n.RG8,1,1,0,n.RG,n.UNSIGNED_BYTE,new Uint8Array([0,0]));Q(n,n.TEXTURE_2D,n.LINEAR),n.uniform1i(this.loc(`uRelief`),9),n.uniform1f(this.loc(`uReliefOn`),+!!e),n.uniform1f(this.loc(`uReliefDepth`),e?e.depthMm:0),n.uniform1f(this.loc(`uReliefDiff`),e?.diffract??1),n.uniform1f(this.loc(`uCoat`),t?2:+!!e),n.uniform1f(this.loc(`uCoatGain`),t?.gain??1)}setFilm(e){let t=this.gl;t.useProgram(this.prog),t.uniform1f(this.loc(`uFilmOn`),+!!e),t.uniform4f(this.loc(`uFilm`),e?.warpMm??0,e?.rippleMm??0,e?.spacingMm??4,e?.relief??0),t.uniform1f(this.loc(`uFilmGain`),e?.gain??1)}frameAspect=0;frameW=1;frameH=1;centerX=0;centerY=0;extraTexture(e,t){let n=this.gl,r=e===10?this.studioTex??=n.createTexture():e===11?this.rubTex??=n.createTexture():e===13?this.markTex??=n.createTexture():this.revealTex??=n.createTexture();if(n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,r),t&&!(`data`in t)){e===13&&n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t)}finally{e===13&&n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}}else n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,t?.width??1,t?.height??1,0,n.RGBA,n.UNSIGNED_BYTE,t?.data??new Uint8Array(4));Q(n,n.TEXTURE_2D,e===10?n.NEAREST:n.LINEAR)}setStudio(e){let t=this.gl,n=e?.surface??y;this.currentPlate=0,this.extraTexture(10,e),this.markTex||this.extraTexture(13),t.uniform1i(this.loc(`uRubArt`),13),this.rubTex||this.extraTexture(11),this.revealTex||this.extraTexture(12),t.uniform1i(this.loc(`uStudioMap`),10),t.uniform1i(this.loc(`uRub`),11),t.uniform1i(this.loc(`uStudioOn`),+!!e),t.uniform1i(this.loc(`uWhiteBase`),+!!e?.white),t.uniform4i(this.loc(`uFinish`),Object.keys(p).indexOf(n.coat),Object.keys(m).indexOf(n.film),Object.keys(h).indexOf(n.motif),Object.keys(g).indexOf(n.grain)),t.uniform4f(this.loc(`uPattern`),n.size/100,n.angle*Math.PI/180,n.depth/100,n.haze/100),t.uniform4f(this.loc(`uMaterialFX`),n.density/100,n.black/100,n.opacity/100,n.metal===`gold`?2:+(n.metal===`silver`)),t.uniform4f(this.loc(`uFilmFX`),n.filmSize/100,n.filmAngle*Math.PI/180,n.filmHue*Math.PI/180,n.filmPower/100),t.uniform2f(this.loc(`uColorFX`),n.hue*Math.PI/180,n.sparkle/100)}halfHeight(e){let[t,n]=this.scene.cardSize;return Math.max(n/2/Kt/this.frameH,t/2/this.fitW/e/this.frameW)}flatLongEdge(e,t){return Math.max(...this.scene.cardSize)*t/(2*this.halfHeight(e/t))}zoomAt(e,t,n,r,i={...e,x:t,y:n}){let a=this.canvas.getBoundingClientRect();if(!a.width||!a.height)return;let o=this.canvas.width/this.canvas.height,s=2*this.halfHeight(o),c={x:a.left+a.width*(1+this.centerX)/2,y:a.top+a.height*(1-this.centerY)/2};Object.assign(e,vt(i,{x:t,y:n},r,c,{x:s*o/a.width,y:s/a.height},this.scene.cardSize))}pinch(e,t,n,r){let i=t.zoom*Math.hypot(n.x-r.x,n.y-r.y)/t.distance;this.zoomAt(e,(n.x+r.x)/2,(n.y+r.y)/2,i,t)}uvToPixel(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=$(n.Rg,[(e-.5)*r,(.5-t)*i,n.faceZ+xt(2*e-1,n.curl)]),o=n.viewProj,s=o[0]*a[0]+o[4]*a[1]+o[8]*a[2]+o[12],c=o[1]*a[0]+o[5]*a[1]+o[9]*a[2]+o[13],l=o[3]*a[0]+o[7]*a[1]+o[11]*a[2]+o[15];return l<=0?null:[(s/l+1)/2*this.canvas.width,(c/l+1)/2*this.canvas.height]}get sharpHolo(){return!!this.scene.sharpHolo}get cardAspect(){return this.scene.cardSize[0]/this.scene.cardSize[1]}pickClient(e,t){let n=this.canvas.getBoundingClientRect();return!n.width||!n.height?null:this.pickUv((e-n.left)*this.canvas.width/n.width,(t-n.top)*this.canvas.height/n.height)}pickUv(e,t){let n=this.last;if(!n)return null;let r=e/this.canvas.width*2-1,i=1-t/this.canvas.height*2,a=r/n.zoom+n.ox,o=i/n.zoom+n.oy,s=[a*n.aspect/n.f,o/n.f,-1],c=[0,0,n.cameraZ],l=$(n.Rg,[0,0,1]),u=s[0]*l[0]+s[1]*l[1]+s[2]*l[2];if(Math.abs(u)<1e-9)return null;let[d,f]=this.scene.cardSize,p=$(n.inv,c),m=$(n.inv,s),h=(n.faceZ-p[2])/u;for(let e=0;e<3&&n.curl;e++){let e=Math.max(-1,Math.min(1,2*(p[0]+h*m[0])/d));h=(n.faceZ+xt(e,n.curl)-p[2])/u}let g=[p[0]+h*m[0],p[1]+h*m[1]],_=g[0]/d+.5,v=.5-g[1]/f;return _>=0&&_<=1&&v>=0&&v<=1?[_,v]:null}vectorsAt(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=$(n.Rg,[(e-.5)*r,(.5-t)*i,n.faceZ+xt(2*e-1,n.curl)]),o=e=>new Float32Array([e[0]-a[0],e[1]-a[1],e[2]-a[2]]),s=$(n.inv,Zt(o(n.cam))),c=n.infinite?Zt(new Float32Array(n.light)):Zt(o(n.light)),l=$(n.inv,c);return{V:[s[0],s[1],s[2]],L:[l[0],l[1],l[2]],w:[s[0]+l[0],s[1]+l[1]]}}straightPixels(e){for(let t=0;t<e.length;t+=4){let n=e[t+3];if(n>0&&n<255)for(let r=t;r<t+3;r++)e[r]=Math.min(255,Math.round(e[r]*255/n))}return e}readPixel(e,t){let n=new Uint8Array(4);return this.gl.readPixels(Math.round(e),Math.round(t),1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),this.straightPixels(n),[n[0],n[1],n[2],n[3]]}finish(){let e=new Uint8Array(4);this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e)}readPixels(){let e=this.gl,t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),this.straightPixels(t)}drawBody(e,t,n,r,i,a,o,s,c,l){let u=this.gl,d=e.tune??Wt,f=e=>(this.bodyLoc.has(e)||this.bodyLoc.set(e,u.getUniformLocation(this.body,e)),this.bodyLoc.get(e)),[p,m]=this.scene.cardSize,h=e.square?0:this.scene.corner,g=(p/2-h)*Math.abs(n[2])+(m/2-h)*Math.abs(n[5])+h*Math.hypot(n[2],n[5]);if(c){let e=0;for(let t=0;t<=32;t++){let r=2*t/32-1;e=Math.min(e,n[2]*r*p/2+n[8]*xt(r,c))}g=m/2*Math.abs(n[5])-e}u.useProgram(this.body),u.bindVertexArray(null),u.uniformMatrix4fv(f(`vp`),!1,t),u.uniformMatrix3fv(f(`rotation`),!1,n),u.uniform2f(f(`halfSize`),p/2,m/2),u.uniform1f(f(`radius`),h),u.uniform1f(f(`halfDepth`),r),u.uniform1f(f(`curl`),c),u.uniform1f(f(`age`),e.age??0),u.uniform1f(f(`uPeel`),e.peel??-1),u.uniform1f(f(`floorDepth`),g+r*Math.abs(n[8])+18e-5+s),u.uniform1f(f(`cameraZ`),Gt-s),u.uniform3fv(f(`light`),Zt(i)),u.uniform3f(f(`lightRGB`),a[0]*o,a[1]*o,a[2]*o),u.uniform1f(f(`extent`),Math.max(...e.light.extent)),u.uniform1f(f(`ambient`),(d.ambient??e.light.ambient)+.24*(d.room??e.light.room)),u.uniform1f(f(`exposure`),e.exposure),u.uniform1f(f(`lit`),d.lit??1),u.uniform1i(f(`clearFilm`),+!!this.scene.seeThrough),u.uniform1i(f(`glare`),+!d.noGlare),u.uniform1i(f(`hdr`),+!!this.hdr),e.second&&this.revealImage!==e.second&&(this.extraTexture(12,e.second),this.revealImage=e.second),u.uniform1i(f(`linerImage`),12),u.uniform1i(f(`linerStock`),Object.keys(_).indexOf(e.liner??`holo`)),u.uniform1f(f(`linerPower`),Math.min(1,Math.max(0,(e.linerPower??68)/100))),u.uniform1i(f(`hasLiner`),+!!e.second),u.uniform1i(f(`uDouble`),+!!e.second),u.uniform1i(f(`wood`),+!!l),u.uniform1i(f(`shadow`),1),u.drawArrays(u.TRIANGLE_STRIP,0,4),u.uniform1i(f(`shadow`),0),e.second&&e.peel===1||u.drawArraysInstanced(u.TRIANGLE_STRIP,0,354,3),u.bindVertexArray(this.vao),u.useProgram(this.prog)}draw(e,t){let n=this.gl,{width:r,height:i}=this.canvas;n.viewport(0,0,r,i),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT);let a=t&&this.frameAspect?this.frameAspect:r/i,o=e.peel!==void 0&&e.showBody&&!e.ar&&!e.tune?.view;(o||e.rubLocked)&&(e={...e,rot:$t(0,0),geoRot:void 0,flip:0,hold:void 0,zoom:1,pan:[0,0]});let s=o?e.peel:0,c=this.halfHeight(a)*(1+(e.second?.09:.32)*s*s),l=Gt/c,u=this.scene.studio?.surface,d=e.showBody&&!e.ar&&!e.tune?.view?(this.scene.seeThrough?6e-5:14e-5)+(u?.coat===`dome`?62e-5*u.depth/100:0):0,f=yt(this.scene.stock,u?.coat===`dome`?u.depth/100:0),p=d?e.hold:void 0,m=(p?.height??0)*f.lift,h=Gt-m,g=new Float32Array([l/a,0,0,0,0,l,0,0,0,0,2.05/-1.95,-1,0,0,.2/-1.95-2.05/-1.95*h,h]),_=Math.max(1,e.zoom??1),[v,y]=e.pan??[0,0],b=v*l/(a*Gt)-this.centerX/_,x=y*l/Gt-this.centerY/_;d&&t?.(2*c*a/_,2*c/_,-_*b/2,_*x/2);let ee=new Float32Array([_,0,0,0,0,_,0,0,0,0,1,0,-_*b,-_*x,0,1]),S=e.ar?e.ar.viewProj:Xt(ee,g),C=$t(0,e.flip??0),te=p?$t(p.rx*f.lift,p.ry*f.lift):null,w=e=>Yt(te?Yt(te,e):e,C),T=e.ar?e.rot:w(e.rot),E=e.ar?e.rot:e.geoRot?w(e.geoRot):e.tiltGeometry?T:C,D=d||e.ar?e.age??0:0,O=(o?0:e.ar?.005*D:d&&e.bounce?.002+.013*D:0)*this.scene.cardSize[0]*f.flex*Math.min(1,Math.abs(E[8])*6);n.uniform1f(this.loc(`uCurl`),O),n.uniform1f(this.loc(`uAge`),D),n.uniform1f(this.loc(`uPeel`),o?e.peel:-1),n.uniform1i(this.loc(`uDouble`),+!!e.second);let k=E[8]>=0?d:-d,A=new Float32Array([E[0],E[1],E[2],0,E[3],E[4],E[5],0,E[6],E[7],E[8],0,E[6]*k,E[7]*k,E[8]*k,1]),j=Qt(E),ne=Yt(E,Qt(T));n.uniform1i(this.loc(`uHasBack`),+!!this.hasBack),n.uniformMatrix4fv(this.loc(`uViewProj`),!1,S),n.uniform1f(this.loc(`uCorner`),e.square?0:this.scene.corner),n.uniformMatrix4fv(this.loc(`uModel`),!1,A),n.uniformMatrix3fv(this.loc(`uInvRot`),!1,j);let re=e.ar?.room??Tt(e.light.id,e.lightDir);n.uniformMatrix3fv(this.loc(`uRoomRot`),!1,Yt(re,T));let M=e.ar?new Float32Array(e.ar.cam):$(ne,[0,0,h]);n.uniform3fv(this.loc(`uCam`),M);let N=e.light,ie=N.scenery?this.scenTex.get(N.scenery):void 0;n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D,this.envOn&&ie?ie:this.envTex);let P=e.lightDir,F=$(ne,N.infinite?P:[P[0]*N.distance,P[1]*N.distance,P[2]*N.distance-m]);n.uniform3fv(this.loc(`uLight`),F),this.last={cameraZ:h,curl:O,viewProj:S,faceZ:k,Rg:E,inv:j,cam:[M[0],M[1],M[2]],light:[F[0],F[1],F[2]],infinite:!!N.infinite,f:l,aspect:a,zoom:_,ox:b,oy:x};{let e=$(j,Zt(M)),t=$(j,Zt(F)),n=this.scene.w0;this.updateWindows([e[0]+t[0]-n[0],e[1]+t[1]-n[1]])}n.uniform1i(this.loc(`uLightInfinite`),+!!N.infinite);let I=wt(N);n.uniform2fv(this.loc(`uSamples`),I.pts),n.uniform1i(this.loc(`uSampleCount`),I.count),n.uniform2f(this.loc(`uJitter`),I.jitter[0],I.jitter[1]),n.uniform2f(this.loc(`uCell`),I.cell[0],I.cell[1]),n.uniform1f(this.loc(`uLightExtent`),Math.max(...e.light.extent));let L=e.tune??Wt,R=Me({temp:N.temp,led:!!N.led}),z=N.power*L.power;n.uniform3f(this.loc(`uLightRGB`),R[0]*z,R[1]*z,R[2]*z);let B=L.ambient??N.ambient,V=d&&e.bounce?e.bounce:[0,0,0],H=(.065+.5*(1-Math.abs(E[8])))*Math.max(0,P[2])*z;n.uniform3f(this.loc(`uAmbient`),B+H*V[0]*R[0],B+H*V[1]*R[1],B+H*V[2]*R[2]),n.uniform1f(this.loc(`uRoom`),L.room??N.room),e.rub&&this.rubRev!==e.rub.rev&&(this.rubRev<0?this.extraTexture(11,e.rub.canvas):(n.activeTexture(n.TEXTURE11),n.bindTexture(n.TEXTURE_2D,this.rubTex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,n.RGBA,n.UNSIGNED_BYTE,e.rub.canvas)),this.rubRev=e.rub.rev),e.rub?.mark&&this.markImage!==e.rub.mark&&(this.markImage=e.rub.mark,this.extraTexture(13,this.markImage)),n.uniform1i(this.loc(`uRubImage`),+!!e.rub?.mark),n.uniform1i(this.loc(`uRubbing`),+!!e.rub),n.uniform1f(this.loc(`uLit`),L.lit??1),n.uniform1f(this.loc(`uGlowLevel`),L.glowLevel??0),n.uniform1f(this.loc(`uEnvDiffGain`),N.envDiff??1),n.uniform1f(this.loc(`uNoGlare`),+!!L.noGlare),n.uniform1f(this.loc(`uDirectDiffGain`),N.directDiff??1),n.uniform1i(this.loc(`uView`),L.view),n.uniform1i(this.loc(`uSpinAA`),L.spinAA===!1?0:1),n.uniform1i(this.loc(`uTexAA`),L.texAA===!1?0:1),n.uniform1i(this.loc(`uHdr`),+!!this.hdr),n.uniform1f(this.loc(`uSeeThrough`),this.scene.seeThrough&&!this.hdr?1:0),n.uniform1f(this.loc(`uHdrMax`),4),n.uniform1f(this.loc(`uAngleOffset`),L.angleOffset*Math.PI/180),n.uniform1f(this.loc(`uPeriodScale`),L.periodScale),n.uniform1f(this.loc(`uGrain`),L.grain*Math.PI/180),n.uniform1i(this.loc(`uNoBlend`),+!!L.noBlend),n.uniform1f(this.loc(`uOrder2`),L.order2??.13333333333333333),n.uniform1f(this.loc(`uBlaze`),L.blaze??0),n.uniform1f(this.loc(`uMultiplex`),L.multiplex??0),n.uniform1f(this.loc(`uScratch`),Math.max(L.scratch??0,D*.5)),n.uniform1f(this.loc(`uIrid`),L.iridescence??0),n.uniform1f(this.loc(`uFilmNm`),L.filmNm??420),n.uniform1f(this.loc(`uDefect`),L.defect??0);let U=Ie(this.scene.title,L.defect??0);n.uniform2f(this.loc(`uDefectShift`),U[0],U[1]);let W=this.scene.layers.map((e,t)=>L.depths?.[t]??e.depth);n.uniform1fv(this.loc(`uDepth`),[...W,...Array(8-W.length).fill(0)]),this.setSpectrum(N),n.uniform1f(this.loc(`uExposure`),e.exposure),n.uniform1f(this.loc(`uParallax`),e.parallax),n.uniform1f(this.loc(`uSigma`),e.sigma),n.uniform1f(this.loc(`uHoloGain`),e.holoGain*(this.scene.look?.shine??1)),n.uniform1f(this.loc(`uOver`),e.over),n.uniform1f(this.loc(`uCross`),e.cross),n.uniform1f(this.loc(`uDark`),e.darkness);let ae=this.scene.layers.map((t,n)=>e.layerOn[n]===!1?0:1);n.uniform1fv(this.loc(`uOn`),[...ae,...Array(8-ae.length).fill(0)]),d&&(this.drawBody(e,S,E,d,F,R,z,m,O,!!t),h*Math.abs(E[8])<=d)||o&&e.second&&s===1||(o?n.drawArraysInstanced(n.TRIANGLE_STRIP,4,66,32):O?n.drawArrays(n.TRIANGLE_STRIP,4,66):n.drawArrays(n.TRIANGLE_STRIP,0,4))}};function Jt(e,t,n){return Math.max(0,Math.min(t-n,Math.floor(e)-Math.floor((n-1)/2)))}function Yt(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function Xt(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function Zt(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Qt(e){return new Float32Array([e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]])}function $(e,t){return new Float32Array([e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]])}function $t(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float32Array([i,0,-a,a*r,n,i*r,a*n,-r,i*n])}function en(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??`シェーダーの翻訳に失敗`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??`シェーダーのリンクに失敗`);return r}export{M as $,pt as A,de as B,Ye as C,e as Ct,dt as D,qe as E,Ae as F,k as G,H,We as I,z as J,ne as K,V as L,Pe as M,Fe as N,gt as O,Ge as P,L as Q,pe as R,Xe as S,t as St,Je as T,ve as U,le as V,P as W,ie as X,N as Y,R as Z,Qe as _,s as _t,jt as a,E as at,it as b,d as bt,St as c,w as ct,Ct as d,te as dt,y as et,bt as f,m as ft,$e as g,T as gt,et as h,h as ht,Nt as i,a as it,lt as j,mt as k,Et as l,ee as lt,Ke as m,_ as mt,$t as n,f as nt,Dt as o,v as ot,_t as p,g as pt,A as q,Ut as r,o as rt,Pt as s,c as st,qt as t,l as tt,wt as u,p as ut,nt as v,D as vt,at as w,rt as x,i as xt,tt as y,O as yt,fe as z};