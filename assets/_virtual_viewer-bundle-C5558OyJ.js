var e=`(function(){var e=new Set;function t(t){return e.add(t),()=>{e.delete(t)}}function n(){for(let t of[...e])try{t()}catch{}}async function r(e,t,n){let r=!1,i=!1;function a(e){e.preventDefault(),r=!0}function o(e){let n=t(e);if(n.lost)throw Error(\`描画の準備が中断されました\`);return{canvas:e,renderer:n}}e.addEventListener(\`webglcontextlost\`,a);try{try{return o(e)}catch(t){let a=e.getContext(\`webgl2\`);if(!r&&!a?.isContextLost())throw t;i=!0,n(!0),(!a||a.isContextLost())&&await new Promise(t=>{function n(){clearTimeout(r),e.removeEventListener(\`webglcontextrestored\`,n),t()}let r=setTimeout(n,2e3);e.addEventListener(\`webglcontextrestored\`,n)});let s=a&&!a.isContextLost()?e:e.cloneNode(!1),c=o(s);return s!==e&&e.replaceWith(s),c}}finally{e.removeEventListener(\`webglcontextlost\`,a),i&&n(!1)}}function i(e,t){let{notice:n,message:r,action:i}=t,a,o;function s(){clearTimeout(a),clearTimeout(o),n.hidden=i.hidden=!0}function c(e,t){r.textContent=e,i.hidden=!t,n.hidden=!1}e.addEventListener(\`webglcontextlost\`,e=>{e.preventDefault(),s(),a=setTimeout(()=>c(\`描画を復旧しています。しばらくお待ちください。\`,!1),700),o=setTimeout(()=>c(\`復旧に時間がかかっています。\`+t.advice,!0),1e4),t.lost?.()}),e.addEventListener(\`webglcontextrestored\`,()=>{s();try{t.restore()}catch{c(\`描画を復旧できませんでした。\`+t.advice,!0)}})}var a={maker:\`holo\`,easy:{look:\`rainbow\`,split:\`hue\`,back:\`rays\`}},o={blackholo:{name:\`黒ホロ\`,note:\`黒地に虹\`,code:3,tab:\`holo\`,...a,film:[0,0,0]},goldholo:{name:\`金ホロ\`,note:\`金地に虹\`,code:26,tab:\`holo\`,...a,film:[.278,.19,.014]},holo:{name:\`ホロ\`,note:\`銀地に虹\`,code:2,tab:\`holo\`,...a,film:[.065,.068,.075]},prism:{name:\`プリズム\`,note:\`つぶの虹\`,code:1,tab:\`kira\`,maker:\`prism\`,color:!0,white:!0,easy:{prism:\`square\`}},aurora:{name:\`オーロラ\`,note:\`淡い偏光\`,code:10,tab:\`kira\`,maker:\`print\`,base:\`paper\`,white:!0,effect:!0},crystal:{name:\`クリスタル\`,note:\`砕いた宝石\`,code:12,tab:\`kira\`,maker:\`print\`,base:\`paper\`,white:!0,effect:!0},glitter:{name:\`グリッター\`,note:\`大粒のラメ\`,code:13,tab:\`kira\`,maker:\`print\`,base:\`paper\`,color:!0,white:!0,effect:!0},silver:{name:\`銀ツヤ\`,note:\`銀に光る\`,code:4,tab:\`metal\`,maker:\`print\`,base:\`foil\`,white:!0,easy:{relief:\`line\`}},gold:{name:\`金ツヤ\`,note:\`金に光る\`,code:5,tab:\`metal\`,maker:\`print\`,base:\`foil\`,metal:\`gold\`,white:!0,easy:{relief:\`puff\`}},goldmono:{name:\`金一色\`,note:\`一面の金\`,code:7,tab:\`metal\`,maker:\`mono\`,metal:\`gold\`,easy:{relief:\`line\`,etch:\`rays\`}},silvermono:{name:\`銀一色\`,note:\`一面の銀\`,code:6,tab:\`metal\`,maker:\`mono\`,metal:\`silver\`,easy:{relief:\`line\`,etch:\`diamond\`}},mirrorFilm:{name:\`ミラー\`,note:\`鏡面仕上げ\`,code:15,tab:\`metal\`,maker:\`print\`,base:\`foil\`,white:!0,effect:!0},satin:{name:\`サテン\`,note:\`絹のような金属\`,code:16,tab:\`metal\`,maker:\`print\`,base:\`foil\`,color:!0,white:!0,effect:!0,easy:{surface:{metal:\`champagne\`}}},clear:{name:\`透明\`,note:\`透けて光る\`,code:8,tab:\`clear\`,maker:\`clear\`,color:!0,white:!0,easy:{surface:{opacity:60}}},frost:{name:\`フロスト\`,note:\`すりガラス調\`,code:18,tab:\`clear\`,maker:\`clear\`,color:!0,white:!0,effect:!0,easy:{surface:{haze:40}}},pearl:{name:\`パール\`,note:\`真珠の光沢\`,code:11,tab:\`clear\`,maker:\`print\`,base:\`paper\`,color:!0,white:!0,effect:!0,easy:{finish:\`gloss\`}},reflector:{name:\`反射\`,note:\`ライトで輝く\`,code:19,tab:\`clear\`,maker:\`print\`,base:\`paper\`,white:!0,effect:!0},angel:{name:\`星の銀箔\`,note:\`銀地と宝石の枠\`,code:25,tab:\`retro\`,maker:\`retro\`,base:\`foil\`},charm:{name:\`星粒ミント\`,note:\`星と小さな網点\`,code:22,tab:\`retro\`,maker:\`retro\`,base:\`paper\`},devil:{name:\`軌道ポップ\`,note:\`円と外側の色\`,code:23,tab:\`retro\`,maker:\`retro\`,base:\`paper\`},devilGreen:{name:\`軌道ポップ・緑\`,note:\`緑に黄色の丸\`,code:24,maker:\`retro\`,base:\`paper\`},paper:{name:\`紙\`,note:\`光らない\`,code:9,maker:\`print\`,base:\`paper\`,color:!0},matte:{name:\`マット黒\`,note:\`黒のつや消し\`,code:14,maker:\`print\`,base:\`paper\`,white:!0,effect:!0},washi:{name:\`和紙\`,note:\`繊維と金銀箔\`,code:17,maker:\`print\`,base:\`paper\`,color:!0,white:!0,effect:!0},kraft:{name:\`クラフト\`,note:\`素朴な紙肌\`,code:20,maker:\`print\`,base:\`paper\`,white:!0,effect:!0},velvet:{name:\`ベルベット\`,note:\`起毛した布\`,code:21,maker:\`print\`,base:\`paper\`,color:!0,white:!0,effect:!0}},s=Object.keys(o),c=e=>typeof e==\`string\`&&Object.hasOwn(o,e)?o[e]:void 0,l=(e,t)=>Object.fromEntries(s.filter(t=>e(o[t])).map(e=>[e,t(e)]));s.map(e=>({id:e,name:o[e].name,note:o[e].note}));var u=l(()=>!0,e=>o[e].code),d=l(e=>!!e.effect,e=>o[e].code),f=l(e=>!!e.film,e=>o[e].film),p=e=>c(e)?.maker===\`holo\`,m={"stamp:star":\`星\`,"stamp:heart":\`ハート\`,"stamp:crown":\`王冠\`,"stamp:gem":\`宝石\`,"stamp:clover":\`四つ葉\`,"stamp:mystery":\`はてな\`};function h(e){return typeof e==\`string\`&&Object.hasOwn(m,e)}var g={"stamp:star":[\`#a65311\`,\`#ffb42f\`,\`#ffdd6a\`,\`#fff6bd\`],"stamp:heart":[\`#b32556\`,\`#f24e88\`,\`#ff83af\`,\`#ffd7df\`],"stamp:crown":[\`#562aa2\`,\`#9254df\`,\`#c592ff\`,\`#ffe1ff\`],"stamp:gem":[\`#125fa1\`,\`#259eeb\`,\`#64dbf5\`,\`#dbfbff\`],"stamp:clover":[\`#087554\`,\`#1bc48c\`,\`#70ebaa\`,\`#dcffcf\`],"stamp:mystery":[\`#36415e\`,\`#8996b6\`,\`#c1cde1\`,\`#ffffff\`]};function _(e){switch(e){case\`stamp:star\`:return new Path2D(\`M-5 -39 Q0 -50 5 -39 L15 -19 L38 -16 Q50 -15 41 -6 L24 11 L28 34 Q30 46 19 40 L0 30 L-19 40 Q-30 46 -28 34 L-24 11 L-41 -6 Q-50 -15 -38 -16 L-15 -19Z\`);case\`stamp:heart\`:return new Path2D(\`M0 41 C-11 33 -44 10 -44 -13 C-44 -39 -16 -48 0 -28 C16 -48 44 -39 44 -13 C44 10 11 33 0 41Z\`);case\`stamp:crown\`:return new Path2D(\`M-42 -19 Q-43 -25 -38 -22 L-20 -9 L-3 -33 Q0 -38 3 -33 L20 -9 L38 -22 Q43 -25 42 -19 L33 22 L-33 22Z M-28 27 H28 A5 5 0 0 1 28 37 H-28 A5 5 0 0 1 -28 27Z\`);case\`stamp:gem\`:return new Path2D(\`M-26 -33 H26 L46 -10 L0 41 L-46 -10Z\`);case\`stamp:clover\`:{let e=new Path2D,t=new Path2D(\`M1.8 -7 C3 -42 31 -49 31 -31 C49 -31 42 -3 7 -1.8 Q1.5 -1.5 1.8 -7Z\`);for(let n=0;n<4;n++)e.addPath(t,new DOMMatrix().rotate(90*n));return e}case\`stamp:mystery\`:{let e=new Path2D;for(let t=0;t<32;t++){let n=t*Math.PI/16,r=t%2?39:45;e.lineTo(r*Math.cos(n),r*Math.sin(n))}return e.closePath(),e}}}function v(e,t=768){let n=document.createElement(\`canvas\`);n.width=n.height=t;let r=n.getContext(\`2d\`),i=t/110;r.translate(t*.5,t*.535),r.scale(i,i);let[a,o,s,c]=g[e],l=_(e),u=r.createLinearGradient(-24,-39,24,39);for(let[e,t]of[[0,s],[.15,o],[.32,s],[.38,c],[.45,s],[.72,o],[.91,s],[1,o]])u.addColorStop(e,t);if(r.lineJoin=\`round\`,r.lineCap=\`round\`,r.lineWidth=2,r.strokeStyle=a,r.stroke(l),r.fillStyle=u,r.fill(l),r.save(),r.clip(l),r.translate(0,1.15),r.strokeStyle=c,r.lineWidth=2,r.stroke(l),r.translate(0,-2.4),r.strokeStyle=a,r.globalAlpha=.55,r.stroke(l),r.restore(),r.save(),r.scale(.87,.87),r.lineWidth=1.35,r.strokeStyle=c,e===\`stamp:crown\`?r.stroke(new Path2D(\`M-42 -18 L-22 -4 L0 -32 L22 -4 L42 -18 L34 20 H-34Z\`)):r.stroke(l),r.restore(),r.save(),r.globalCompositeOperation=\`destination-out\`,r.fillStyle=\`#000\`,e===\`stamp:gem\`)r.lineWidth=1.8,r.stroke(new Path2D(\`M-42 -10 H42 M-25 -31 L-15 -10 L0 36 L15 -10 L25 -31 M-15 -10 L0 -32 L15 -10\`));else if(e===\`stamp:crown\`){r.fill(new Path2D(\`M0 -14 L8 0 L0 13 L-8 0Z\`));for(let e of[-22,22])r.beginPath(),r.arc(e,6,4,0,Math.PI*2),r.fill()}else e===\`stamp:mystery\`&&(r.lineWidth=8.5,r.stroke(new Path2D(\`M-13 -11 C-13 -27 14 -27 14 -11 C14 1 0 -1 0 10\`)),r.beginPath(),r.arc(0,23,5,0,Math.PI*2),r.fill());if(r.restore(),e===\`stamp:star\`||e===\`stamp:heart\`){r.fillStyle=c;let[t,n]=e===\`stamp:heart\`?[-23,-16]:[-16,-8];r.translate(t,n),r.fill(new Path2D(\`M0 -9 Q1 -1 8 0 Q1 1 0 9 Q-1 1 -8 0 Q-1 -1 0 -9Z\`)),r.beginPath(),r.arc(8,-8,2.1,0,Math.PI*2),r.fill()}return n}function y(e){return h(e)||typeof e==\`string\`&&e.length<=2e6&&/^data:image\\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(e)?e:\`\`}var b={...d,gold:1,silver:2,gloss:3,matte:4,holo:5,white:6,glass:7},x={none:\`なし\`,matte:\`マット\`,gloss:\`光沢\`,dome:\`ぷっくり​樹脂\`,lacquer:\`漆ツヤ\`},S={none:\`なし\`,under:\`絵の​まわり\`,over:\`全体\`,dual:\`2つの虹\`},C={none:\`なし\`,star:\`星\`,heart:\`ハート\`,snow:\`雪の​結晶\`,shards:\`砕け​ガラス\`},w={none:\`なし\`,dot:\`細かい​点\`,dry:\`かすれ\`,fiber:\`紙の​すじ\`,dust:\`ざらざら\`,brush:\`横すじ\`,antique:\`古びた​色\`},T={holo:\`ホロ\`,pearl:\`パール\`,gold:\`金箔\`,silver:\`銀箔\`,paper:\`紙\`};function E(e){return typeof e==\`string\`&&Object.hasOwn(T,e)?e:\`holo\`}var D={filmSize:100,filmAngle:0,filmHue:0,filmPower:55,coat:\`none\`,film:\`none\`,motif:\`none\`,grain:\`none\`,density:100,black:50,opacity:100,metal:\`champagne\`,size:100,angle:0,depth:55,haze:0,hue:0,sparkle:55},O=(e,t,n,r)=>typeof e==\`number\`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,k=(e,t)=>typeof t==\`string\`&&Object.hasOwn(e,t);function A(e){let t=e&&typeof e==\`object\`?e:{};return{filmSize:O(t.filmSize,50,200,O(t.size,50,200,100)),filmAngle:O(t.filmAngle,-90,90,O(t.angle,-90,90,0)),filmHue:O(t.filmHue,0,360,O(t.hue,0,360,0)),filmPower:O(t.filmPower,0,100,O(t.sparkle,0,100,55)),coat:k(x,t.coat)?t.coat:\`none\`,film:k(S,t.film)?t.film:\`none\`,motif:k(C,t.motif)?t.motif:\`none\`,grain:k(w,t.grain)?t.grain:\`none\`,density:O(t.density,40,220,100),black:O(t.black,0,100,50),opacity:O(t.opacity,10,100,100),metal:t.metal===\`silver\`||t.metal===\`gold\`?t.metal:\`champagne\`,size:O(t.size,50,200,100),angle:O(t.angle,-90,90,0),depth:O(t.depth,5,100,55),haze:O(t.haze,0,100,0),hue:O(t.hue,0,360,0),sparkle:O(t.sparkle,0,100,55)}}var j=\`__KM_COIN_ATLAS__\`,M=288,N=5,P=7,F=[[118,251],[116.5,251],[114,250],[112,249],[110,248],[108.5,247],[106.5,247],[104.5,246],[102.5,245],[100,244],[98,244],[95.5,243],[93,243],[91.5,242],[89,242]];function I(e){let n=document.createElement(\`div\`);n.className=\`scratchCoin\`,n.setAttribute(\`aria-hidden\`,\`true\`);let r=document.createElement(\`canvas\`),i=new Image;r.width=r.height=M;let a=r.getContext(\`2d\`);n.append(r),e.append(n);let o=matchMedia(\`(prefers-reduced-motion: reduce)\`),s=!1,c=0,l=0,u=0,d=P,f=P,p=-1,m=0,h=0;function g(){let e=Math.round(d);if(e===p||!i.naturalWidth)return;let[t,o]=F[e];a.clearRect(0,0,M,M),a.drawImage(i,e%N*M,Math.floor(e/N)*M,M,M,0,0,M,M),r.style.transform=\`translate(\`+-100*t/M+\`%,\`+-100*o/M+\`%)\`,p=e,n.classList.add(\`ready\`)}i.onload=g,t(()=>{p=-1,g()}),i.src=j;function _(e){m=0;let t=Math.min(50,Math.max(1,e-h));h=e,e-u>90&&(f=P),d+=(f-d)*(1-Math.exp(-t/48)),o.matches&&(d=f=P),Math.abs(f-d)<.06&&(d=f),g(),(d!==P||f!==P)&&(m=requestAnimationFrame(_))}let v=(t,r,i)=>{let a=e.getBoundingClientRect(),p=performance.now(),v=Math.max(8,p-u),y=((t-c)*.82+(r-l)*.46)/v;f=s&&i&&!o.matches?P+7*Math.tanh(y*1.9):P;let b=t-c,x=r-l,S=Math.hypot(b,x);s&&i&&S>.5&&(C+=(b/S-C)*.5,w+=(x/S-w)*.5,D(t-a.left,r-a.top)&&T()),u=p,c=t,l=r,s=i,n.hidden=!1,n.style.transform=\`translate3d(\`+(t-a.left)+\`px,\`+(r-a.top)+\`px,0)\`,n.classList.toggle(\`pressed\`,i),!m&&f!==d&&(h=p,m=requestAnimationFrame(_)),g()},y=()=>{let t=e.getBoundingClientRect();v(t.left+t.width*.63,t.top+t.height*.51,!1)},b=[],x=document.createElement(\`canvas\`),S=[];x.className=\`scratchLitter\`,x.setAttribute(\`aria-hidden\`,\`true\`),e.insertBefore(x,n);let C=1,w=0;function T(){let t=Math.min(2,devicePixelRatio||1),n=Math.round(e.clientWidth*t),r=Math.round(e.clientHeight*t),i=x.getContext(\`2d\`);x.width!==n||x.height!==r?(x.width=n,x.height=r):(i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,r));for(let e of S)for(let n of[!0,!1])i.setTransform(t,0,0,t,0,0),i.translate(e.x+(n?.5:0),e.y+(n?.9:0)),i.rotate(e.turn),i.fillStyle=n?\`rgba(18,12,24,.38)\`:e.tone,i.beginPath(),i.ellipse(0,0,e.long,e.wide,0,0,7),i.fill()}let E=14;function D(e,t){let n=!1;for(let r of S){let i=r.x-e,a=r.y-t,o=a*C-i*w;if(Math.abs(i*C+a*w)>E*1.1||Math.abs(o)>E*.85)continue;let s=(o<0?-1:1)*E*(.95+.45*Math.random())-o;r.x-=w*s,r.y+=C*s,r.turn+=s*.2,n=!0}return n}function O(){S.length&&(S.length=0,T())}return addEventListener(\`resize\`,O),{move:v,rest:y,hide(){n.hidden=!0,s=!1,cancelAnimationFrame(m),m=0,d=f=P},reset(){for(let e of b)e.remove();b.length=0,O()},chip(t,n,r,i=14){let a=e.getBoundingClientRect(),s=t-a.left,c=n-a.top;E=i,D(s,c);let l=r.match(/\\d+/g),u=l&&!r.startsWith(\`#\`)?l.map(Number):[150,150,158];for(let e=0;e<7;e++){let e=(Math.random()<.5?-1:1)*i*(.86+.75*Math.random()**2),t=i*(Math.random()*1.9-.7),n=Math.random(),r=.42+.4*Math.random();S.push({x:s-w*e+C*t,y:c+C*e+w*t,turn:Math.random()*6.3,long:n>.86?1.6+1.3*Math.random():.5+.8*Math.random(),wide:.4+.35*Math.random(),tone:\`rgb(\`+u.map(e=>Math.round((e*.55+58)*r+12)).join(\`,\`)+\`)\`})}if(S.length>640&&S.splice(0,S.length-640),T(),!o.matches)for(let i=0;i<3;i++){let i=document.createElement(\`i\`);i.className=\`scratchFlake\`,i.setAttribute(\`aria-hidden\`,\`true\`);let o=(Math.random()-.5)*32,s=4+Math.random()*14;i.style.cssText=\`left:\`+(t-a.left)+\`px;top:\`+(n-a.top)+\`px;background:\`+r+\`;width:\`+(1+Math.random()*3)+\`px\`,e.append(i),b.push(i),b.length>54&&b.shift().remove();let c=i.animate([{transform:\`translate(0,0)\`},{transform:\`translate(\`+o+\`px,\`+s+\`px) rotate(\`+o*27+\`deg)\`,opacity:.8,offset:.38},{transform:\`translate(\`+o+\`px,\`+s+\`px) rotate(\`+o*27+\`deg)\`,opacity:0}],{duration:650+Math.random()*470,easing:\`ease-out\`});c.onfinish=()=>i.remove()}}}}var L=32e3,R={lift:.155,rub:.117,scrape:.117,flex:.126,land:.208,cover:.26,card:.231,pocket:.174,peel:1.6};function z(e,t,n){let r=.8,i=Math.min(t,r)-Math.min(e,r);if(!i||n<=0)return;let a=Math.min(1,Math.abs(i)/n),o=Math.max(0,1-Math.abs(2*t/r-1)),s=i<0;return{volume:(s?.014:.032)*Math.sqrt(o*a),rate:(s?.65:.82)+.24*a}}function B(e,t=Math.random){let n=new Float32Array(Math.round(L*R[e]));function r(e,r,i,a,o,s){let c=1-Math.exp(-2*Math.PI*a/L),l=1-Math.exp(-2*Math.PI*o/L),u=0,d=0,f=0,p=Math.floor(e*L);for(let e=p;e<n.length;e++){let a=(e-p)/L,o=t()*2-1;d+=l*(o-d),u+=c*(o-u),f+=l*(d-u-f),n[e]+=s*f*Math.min(1,a/r)*Math.exp(-Math.max(0,a-r)/i)}}function i(e,t,r,i){let a=Math.floor(e*L),o=Math.exp(-1/(L*r)),s=2*Math.PI*t/L,c=2*o*Math.cos(s),l=0,u=-i*Math.sin(s)/o;for(let e=a;e<n.length&&e-a<r*32e3*7;e++){n[e]+=l;let t=c*l-o*o*u;u=l,l=t}}function a(e,r){let i=2*Math.PI*e/L,a=Math.sin(i)/5,o=2*Math.cos(i)/(1+a),s=(1-a)/(1+a),c=0,l=0,u=0,d=0;for(let e=0;e<n.length;e++){let i=t()*2-1,f=a/(1+a)*(i-l)+o*u-s*d,p=e/n.length;n[e]+=r*f*4*p*(1-p),l=c,c=i,d=u,u=f}}function o(e,n,r,a){for(let o=0;o<r;o++){let r=e+t()*n,o=850+t()*2800,s=a*(.25+t()**2);i(r,o,.001+t()*.002,s),i(r+35e-5,o*.42,.0025,s*.53)}}switch(e){case\`peel\`:{let e=0,r=0,i=0,a=0,o=0;for(let s=0;s<n.length;s++){t()<180/32e3&&(a+=.18+.61*t()**2),a*=.991,o+=.064*(Math.min(1,a)-o);let c=2*t()-1;e+=.085*(c-e),r+=.43*(c-r),i+=.35*(r-e-i),n[s]=i*(.32+o)*Math.min(1,s/120)}break}case\`lift\`:r(0,.009,.022,600,4500,.17),r(.016,.009,.029,180,1300,.45),o(.002,.066,16,.089),i(.023,458,.008,.12);break;case\`rub\`:a(380+t()*100,.69),a(980+t()*140,.32),r(0,.037,.024,210,1450,.29),r(.016,.025,.019,1500,4800,.059),o(.013,.055,3,.024);break;case\`scrape\`:a(1180+t()*320,.15),r(0,.012,.05,900,5200,.12),o(.004,.1,19,.17);break;case\`flex\`:r(0,.004,.019,330,2400,.26),i(.004,287,.012,.19),i(.006,582,.005,.096),o(0,.035,7,.087);break;case\`land\`:case\`cover\`:{let n=e===\`cover\`,a=n?110:184;r(0,.004,.029,85,n?880:1950,.67),i(.002,a,.021,.27),i(.003,a*1.63,.013,.16);let s=.014+t()*.012;r(s,.002,.015,460,n?1700:4600,.29),i(s,a*2.48,.009,.084),r(s+.019,.003,.019,170,920,.29),i(s+.02,a*.93,.013,.072),i(s+.006,1830,.019,.026),i(s+.007,2982,.013,.013),n||(o(.008,.048,11,.067),i(s+.032,1728,.014,.021),i(s+.034,2957,.01,.013));break}case\`card\`:r(0,.036,.041,240,1750,.54),r(.021,.024,.024,1100,5800,.21),i(.05,407,.009,.14),i(.103,654,.007,.086),r(.1,.002,.015,440,3200,.22);break;case\`pocket\`:r(0,.021,.029,630,5800,.28),r(.037,.007,.024,320,1900,.34),o(.008,.052,9,.062),i(.048,587,.006,.085)}let s=.01;for(let e=0;e<n.length;e++)n[e]*=Math.min(1,(n.length-1-e)/320),s=Math.max(s,Math.abs(n[e]));for(let e=0;e<n.length;e++)n[e]/=s;return n}var V=e=>\`holo-\`+e,ee={sound:\`M3 9h4l5-4v14l-5-4H3Z M15 9q3 3 0 6 M18 6q6 6 0 12\`,muted:\`M3 9h4l5-4v14l-5-4H3Z M16 10l5 5m0-5-5 5\`,vibration:\`M8 4h8v16H8Z M5 8v8 M2 10v4 M19 8v8 M22 10v4\`,still:\`M8 4h8v16H8Z M3 3l18 18\`},H=new class{enabled={sound:!0,vibration:!0};buttons=[];context;voices=new Set;peelBuffer;peeling;epoch=0;lastPulse=-1/0;lastCard=-1/0;constructor(){this.read(),window.addEventListener(\`storage\`,e=>{(e.key===null||e.key===V(\`sound\`)||e.key===V(\`vibration\`))&&this.read()}),document.addEventListener(\`visibilitychange\`,()=>{document.hidden&&this.stop()}),window.addEventListener(\`pagehide\`,()=>this.stop())}read(){try{for(let e of[\`sound\`,\`vibration\`])this.enabled[e]=localStorage.getItem(V(e))!==\`0\`}catch{}this.enabled.sound||this.stop(),this.sync()}sync(){for(let e of this.buttons){let t=e.dataset.feedback,n=this.enabled[t],r=t===\`sound\`?\`効果音\`:\`振動\`,i=t===\`sound\`?n?\`sound\`:\`muted\`:n?\`vibration\`:\`still\`;e.title=r+(n?\`をオフにする\`:\`をオンにする\`),e.setAttribute(\`aria-label\`,r),e.setAttribute(\`aria-pressed\`,String(n)),e.innerHTML=\`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\`+ee[i]+\`"/></svg>\`,e.classList.contains(\`withLabel\`)&&e.append(r+(n?\` オン\`:\` オフ\`))}}controls(e,t=!1){for(let n of[\`sound\`,\`vibration\`]){if(n===\`vibration\`?typeof navigator.vibrate!=\`function\`:typeof AudioContext!=\`function\`)continue;let r=document.createElement(\`button\`);r.type=\`button\`,r.dataset.feedback=n,t&&r.classList.add(\`withLabel\`),r.addEventListener(\`click\`,()=>{let e=this.enabled[n]=!this.enabled[n];try{localStorage.setItem(V(n),e?\`1\`:\`0\`)}catch{}this.sync(),n===\`sound\`?e?(this.unlock(),this.play(\`flex\`,.16)):this.stop():e&&this.pulse(10)}),this.buttons.push(r),e.append(r)}this.sync()}unlock(){if(this.enabled.sound&&!document.hidden&&typeof AudioContext==\`function\`)try{let e=this.context??=new AudioContext({latencyHint:\`interactive\`});e.state!==\`running\`&&e.resume().catch(()=>{})}catch{}}stop(){this.epoch++,this.peeling=void 0;for(let e of this.voices)e.stop();this.voices.clear()}peel(e,t,n){let r=this.context;if(!r||r.state!==\`running\`||!this.enabled.sound||document.hidden)return;let i=z(e,t,n);if(i?.volume)try{if(!this.peelBuffer){let e=B(\`peel\`);this.peelBuffer=r.createBuffer(1,e.length,L),this.peelBuffer.copyToChannel(e,0)}let e=r.currentTime;if(!this.peeling||e>=this.peeling.until){let t=r.createBufferSource(),n=r.createGain();t.buffer=this.peelBuffer,t.loop=!0,t.playbackRate.value=i.rate,n.gain.value=0,t.connect(n).connect(r.destination),t.onended=()=>{this.voices.delete(t),this.peeling?.source===t&&(this.peeling=void 0)},t.start(0,Math.random()*this.peelBuffer.duration),this.voices.add(t),this.peeling={source:t,gain:n,until:e}}let t=this.peeling;t.source.playbackRate.setTargetAtTime(i.rate,e,.04);let n=t.gain.gain;n.cancelScheduledValues(e),n.setTargetAtTime(i.volume,e,.018),n.setTargetAtTime(0,e+.04,.014),t.until=e+.15,t.source.stop(t.until)}catch{}}play(e,t,n=1,r=0){let i=this.context;if(!(!i||!this.enabled.sound||document.hidden||this.voices.size>=10||i.state===\`closed\`)){if(i.state!==\`running\`){if(e===\`rub\`||e===\`scrape\`)return;let a=performance.now(),o=this.epoch;i.resume().then(()=>{i.state===\`running\`&&o===this.epoch&&performance.now()-a<140&&this.play(e,t,n,r)}).catch(()=>{})}else try{let a=B(e),o=i.createBuffer(1,a.length,L);o.copyToChannel(a,0);let s=i.createBufferSource(),c=i.createGain();if(s.buffer=o,s.playbackRate.value=n*(.96+Math.random()*.08),c.gain.value=t,s.connect(c),r&&i.createStereoPanner){let e=i.createStereoPanner();e.pan.value=r,c.connect(e).connect(i.destination)}else c.connect(i.destination);s.onended=()=>this.voices.delete(s),s.start(),this.voices.add(s)}catch{}}}pulse(e){let t=performance.now();if(!(!this.enabled.vibration||document.hidden||typeof navigator.vibrate!=\`function\`||t-this.lastPulse<75)){this.lastPulse=t;try{navigator.vibrate(e)}catch{}}}card(){let e=performance.now();e-this.lastCard<120||(this.lastCard=e,this.unlock(),this.play(\`card\`,.23),this.pulse(8))}pocket(){this.unlock(),this.play(\`pocket\`,.19),this.pulse(7)}};function te(e,t){let n=document.createElement(\`div\`);n.className=\`peelControls\`,n.hidden=!0,n.innerHTML=\`<button type="button">貼り戻す</button><input type="range" min="0" max="1000" value="0" aria-label="台紙からはがす量"><button type="button">はがす</button>\`;let r=n.querySelector(\`input\`),[i,a]=n.querySelectorAll(\`button\`),o=matchMedia(\`(prefers-reduced-motion: reduce)\`),s=()=>t.dataset.name||\`はがす\`,c=!1,l=0,u=0,d=\`\`,f=1,p,m;function h(e){let t=l;l=Math.max(0,Math.min(1,e)),r.value=String(Math.round(l*1e3)),r.setAttribute(\`aria-valuetext\`,Math.round(l*100)+\`%\`),t<.8&&l>=.8&&H.pulse(7)}function g(e){H.unlock(),o.matches?(p=void 0,h(e),u=l):p={from:l,to:e,t:0}}function _(){c&&(c=!1,p=m=void 0,l=u=0,e.classList.remove(\`peeling\`),n.hidden=!0,t.setAttribute(\`aria-pressed\`,\`false\`),t.lastChild.textContent=s(),t.setAttribute(\`aria-label\`,d))}t.setAttribute(\`aria-pressed\`,\`false\`),t.addEventListener(\`click\`,()=>{c?_():(c=!0,e.classList.add(\`peeling\`),t.setAttribute(\`aria-pressed\`,\`true\`),a.textContent=s(),t.lastChild.textContent=\`完了\`,d=t.getAttribute(\`aria-label\`)??s(),t.setAttribute(\`aria-label\`,\`完了\`),n.hidden=!1,f=+!!o.matches,h(0),g(1))}),i.onclick=()=>g(0),a.onclick=()=>g(1),r.onpointerdown=()=>{p=void 0,H.unlock()},r.oninput=()=>{p=void 0,h(r.valueAsNumber/1e3)};for(let t of[\`pointerdown\`,\`pointermove\`,\`pointerup\`,\`pointercancel\`,\`lostpointercapture\`])e.addEventListener(t,n=>{if(c&&!n.target.closest(\`button,select,input,.galleryDock,.gallerySurfaces\`)){if(n.stopImmediatePropagation(),t===\`pointerdown\`&&n.button===0&&!m)e.setPointerCapture(n.pointerId),p=void 0,m={id:n.pointerId,x:n.clientX,y:n.clientY,from:l},H.unlock();else if(m?.id===n.pointerId){if(t===\`pointermove\`){let t=.95*Math.min(e.clientWidth,e.clientHeight);h(m.from+(m.x-n.clientX+n.clientY-m.y)/t)}else m=void 0}}},!0);for(let t of[\`wheel\`,\`dblclick\`])e.addEventListener(t,e=>{c&&(e.preventDefault(),e.stopImmediatePropagation())},{capture:!0,passive:!1});return{bar:n,close:_,get linerIn(){return f},step(e){if(c){if(f=Math.min(1,f+e/.25),p){let{from:t,to:n}=p,r=p.t=Math.min(1,p.t+e/(.28+1.36*Math.abs(n-t)));h(t+(n-t)*r*r*(3-2*r)),r===1&&(p=void 0)}return u!==l&&(H.peel(u,l,e),u=l),l}}}}var U=e=>Math.tan(e/2*Math.PI/180),ne=[{id:\`room\`,name:\`部屋の明かり（5°）\`,infinite:!1,distance:1.8,extent:[U(5),U(5)],shape:\`disk\`,samples:9,temp:5e3,led:!0,power:1.25,ambient:.3,room:.72},{id:\`window\`,name:\`窓ぎわの光（10°）\`,infinite:!1,distance:1.5,extent:[U(10),U(10)],shape:\`rect\`,samples:9,temp:6e3,power:1.3,ambient:.1,room:.05},{id:\`desk\`,name:\`卓上の LED ライト（3°）\`,infinite:!1,distance:.4,extent:[U(3),U(3)],shape:\`disk\`,samples:1,temp:4e3,led:!0,power:1.5,ambient:.14,room:.3},{id:\`sun\`,name:\`太陽（0.5°）\`,infinite:!0,distance:0,extent:[U(.5),U(.5)],shape:\`disk\`,samples:1,temp:5800,power:1.5,ambient:.28,room:.6,directDiff:3,scenery:\`outdoor\`},{id:\`shop\`,name:\`店内（上方のLED）\`,infinite:!1,distance:2.4,extent:[U(3.4),U(3.4)],shape:\`disk\`,samples:9,temp:4200,led:!0,power:.9,ambient:.62,room:.36,elev:78,directDiff:.34,envDiff:.5},{id:\`cloudy\`,name:\`曇り空（ほぼ全天）\`,infinite:!0,distance:0,extent:[.9,.9],shape:\`rect\`,samples:9,temp:6500,power:1,ambient:.45,room:.75,envDiff:0},{id:\`phone\`,name:\`スマホのライト（0.6°）\`,infinite:!1,distance:.3,extent:[U(.6),U(.6)],shape:\`disk\`,samples:1,temp:5500,led:!0,power:1.5,ambient:.15,room:.35,elev:2}],W=new Map([[\`clearbulb\`,\`desk\`],[\`bulb\`,\`desk\`],[\`spot\`,\`desk\`],[\`tube\`,\`room\`],[\`panel\`,\`room\`],[\`studio\`,\`window\`]]);function re(e){return typeof e==\`string\`?W.get(e)??ne.find(t=>t.id===e)?.id??\`\`:\`\`}function ie(e){let t=new Float32Array(64),n=e.shape===\`disk\`?Math.sqrt(3)/2:1,r=e.extent[0]*n,i=e.extent[1]*n,a=Math.max(1,Math.min(e.samples,32)),o;if(e.shape===\`line\`){for(let e=0;e<a;e++)t[e*2]=((e+.5)/a*2-1)*r,t[e*2+1]=0;o=[r/a,i]}else{let e=Math.max(1,Math.floor(Math.sqrt(a)));a=e*e;for(let n=0;n<e;n++)for(let a=0;a<e;a++){let o=n*e+a;t[o*2]=((a+.5)/e*2-1)*r,t[o*2+1]=((n+.5)/e*2-1)*i}o=[r/e,i/e]}let s=[o[0]*2,o[1]*2],c=Math.max(...e.extent)>.5?1.75:1;return{pts:t,count:a,cell:o,lobe:[o[0]*c,o[1]*c],jitter:s}}function G(e){let[t,n,r]=e;if(r<-.99999999)return[[1,0,0],[0,-1,0]];let i=1/(1+r),a=-t*n*i;return[[1-t*t*i,a,-t],[a,1-n*n*i,-n]]}var ae={room:[1,1.1,1.1,4.6],window:[2,.6,1.1,4.6],desk:[3,.45,.85,4.6],phone:[3,.45,.85,4.6],shop:[4,.6,1,4.6],cloudy:[5,1,1,4.6],sun:[3.4,9,1,4.2]},K={room:.42,window:.42,sun:.42},oe=(e,t=!1)=>t?[3,.9,1,4.6]:ae[e]??ae.desk;function se(e,t,n,r,i){let a=(t,n)=>Math.atan2(t*n,e*Math.hypot(e,t,n));return a(t+r,n+i)-a(t-r,n+i)-a(t+r,n-i)+a(t-r,n-i)}var ce=se(1.19,0,1.15,.9,.106)-.7*se(1.19,0,1.15,.9,.05),le=se(2.35,1.823,.3,.897,.61)-se(2.35,1.8,.3,.045,.61)-se(2.35,1.823,.3,.897,.045)+se(2.35,1.8,.3,.045,.045),q=e=>Math.PI*.04/e,ue=q(ce),de=q(le);function fe(e,t,n=!1){if(e===\`room\`&&!n)return[ue,14,12,.1];if(e===\`window\`&&!n)return[de,8,1.7,.06];let r=.00191/Math.max(1e-8,t*t);return[Math.max(Math.min(26*r,28),4*r),Math.max(9*r,8),Math.max(7*r,1.6),r]}var pe=(e,t,n)=>{let r=Math.PI/9,i=n*Math.cos(r)-t*Math.sin(r),a=t*Math.cos(r)+n*Math.sin(r);return[Math.atan2(e,i),Math.atan2(Math.hypot(e,i),a)]},me=pe(0,1.15,1.19),he=pe(2.35,1.8,.3),ge=[0,Math.PI/4];function _e(e,t){let n=Math.atan2(t[0],t[1]),r=Math.atan2(Math.hypot(t[0],t[1]),t[2]),i=e===\`window\`?he:e===\`room\`?me:e===\`sun\`?ge:null;if(!i)return new Float32Array([1,0,0,0,1,0,0,0,1]);let a=i[0],o=r-i[1],s=Math.cos(n),c=Math.sin(n),l=Math.cos(a),u=Math.sin(a),d=Math.cos(o),f=Math.sin(o);return new Float32Array([l*s+u*d*c,-u*s+l*d*c,f*c,-l*c+u*d*s,u*c+l*d*s,f*s,-u*f,-l*f,d])}function ve(e,t){let n=e*Math.PI/180,r=t*Math.PI/180;return[Math.sin(n)*Math.sin(r),Math.sin(n)*Math.cos(r),Math.cos(n)]}var ye={dir:ve(45,0),gain:.6};function be(e,t){let n=(t[1]+t[2]-e[1]-e[2])*Math.SQRT1_2,r=Math.min(1,Math.abs(n)/.12),i=1-Math.min(1,(1-e[0]*t[0]-e[1]*t[1]-e[2]*t[2])/.27)*(1-r*r*(3-2*r));return n>-1e-6?i*ye.gain:-i}var xe=2048,Se=300,J=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},Y=(e,t,n)=>J(-t-n,-t+n,e)*(1-J(t-n,t+n,e)),Ce=(()=>{let e=20261225,t=()=>(e=e*16807%2147483647)/2147483647,n=[];for(let[e,r,i,a]of[[-92,66,-.35,11],[70,84,-2.5,9],[96,-30,2.7,9],[-86,-58,.35,8]])for(let o=0;o<a;o++){let s=14+o/a*62,c=(o%2?1:-1)*(9+7*t()),l=i+(o%2?.75:-.75)+.5*(t()-.5);n.push({x:e+Math.cos(i)*s-Math.sin(i)*c,y:r+Math.sin(i)*s+Math.cos(i)*c,c:Math.cos(l),s:Math.sin(l),long:15+9*t(),wide:6+4*t(),blur:3.5+6*t()})}return n})();function we(e,t){let n=1;for(let r of Ce){let i=e-r.x,a=t-r.y,o=(i*r.c+a*r.s)/r.long,s=(a*r.c-i*r.s)/r.wide,c=Math.sqrt(o*o+s*s),l=r.blur/r.wide*.9;c<1+l&&(n*=1-.8*(1-J(1-l,1+l,c))*Math.min(1,r.wide/r.blur))}return n}var Te={room:{white:[.815,.745,.658],sky:.58},window:{white:[.768,.73,.716],sky:.3,tint:[.86,.96,1.14],shape:(e,t)=>{let n=e*.848+t*.53,r=t*.848-e*.53;return 1-.9*Math.max(Y(r-41,12,10),Y(n+49,13,10),J(74,98,r))}},desk:{white:[.82,.679,.513],sky:.13,shape:(e,t)=>1-.5*J(58,118,Math.hypot(e,t-14))},sun:{white:[.855,.815,.799],sky:.2,tint:[.72,.9,1.3],shape:we},shop:{white:[.68,.651,.617],sky:.74},cloudy:{white:[.768,.753,.761],sky:.9},phone:{white:[.8,.77,.74],sky:.1,shape:(e,t)=>1-.75*J(40,120,Math.hypot(e,t))}},Ee=Float32Array.from({length:256},(e,t)=>{let n=t/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),De=4096,Oe=Uint8Array.from({length:4097},(e,t)=>{let n=t/De;return Math.round(255*(n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055))}),ke=2048,Ae=6,je=Float32Array.from({length:2049},(e,t)=>{let n=t/ke*Ae;return n<1e-4?1:(1-Math.exp(-n))/n});function Me(e,t,n,r){if(!e.shape)return 1;let i=Math.hypot(t[0],t[1]);if(i<.08)return e.shape(n,r);let a=t[0]/i,o=t[1]/i;return e.shape(n*o-r*a,r*o+n*a)}function Ne(e){let t=Math.max(...e.white),n=-Math.log(1-t)/t/Pe,r=e.tint??[1,1,1],i=e.white.map((t,i)=>t*n*e.sky*r[i]);return{sky:i,key:e.white.map((e,t)=>Math.max(0,e*n-i[t]))}}var Pe=.86;function Fe(e,t){let{sky:n,key:r}=Ne(Te[re(t)]??Te.room),i=e.map((e,t)=>e*(n[t]+r[t])),a=Math.max(...i);return i.map(e=>a>1e-5?e*(1-Math.exp(-a))/a:0)}function Ie(e){let t=8*Math.max(0,e*1e3-.35)/Se;return .96*(1-Math.exp(-((t/.22)**2)))}function Le(e,t){let n=Math.min(e,t);if(!(n>0&&Number.isFinite(e+t)))throw Error(\`写真を読み取れません\`);return{x:(e-n)/2,y:(t-n)/2,side:n,size:Math.min(1536,n)}}var Re=.34;function ze(e,t,n,r,i,a){let o=re(i)||\`room\`,s=ne.find(e=>e.id===o),c=Te[o],l=s.infinite?0:1e3*s.distance,u=Math.max(...s.extent),d=160/n,{sky:f,key:p}=Ne(c),m=Math.max(.2,a[2]),h=new Float32Array(59049),g=new Uint8ClampedArray(26244),_=Math.max(...c.white),v=Math.max(...f.map((e,t)=>e+p[t]));for(let e=0;e<81;e++)for(let t=0;t<81;t++){let n=(t/80-.5)*160,r=(.5-e/80)*160,i=(e*81+t)*9,o=a[0],s=a[1],u=m,d=1/m;if(l){let e=a[0]*l-n,t=a[1]*l-r,i=m*l,c=Math.hypot(e,t,i);d*=(l/c)**2,o=e/c,s=t/c,u=i/c}let y=Me(c,a,n,r);d*=y;let b=Math.hypot(n,r,Se),x=o-n/b,S=s-r/b,C=u+Se/b,w=Math.hypot(x,S,C),T=(Se/b)**4;h[i]=o*d*T,h[i+1]=s*d*T,h[i+2]=u*d*T,h[i+3]=x/w,h[i+4]=S/w,h[i+5]=C/w,h[i+6]=T*(1+.1*(n*a[0]+r*a[1])/80),h[i+7]=d*u*T;let E=Math.max(...f.map((e,t)=>e+p[t]*y))/v,D=Math.min(1,(1-Math.exp(-E*-Math.log(1-_)))/_)**(1/2.2),O=Math.round(255*(1-Re*(1-D)));h[i+8]=255/O,g.set([O,O,O,255],(e*81+t)*4)}let y=r.depth/255,b=y/(2*d),x=Math.hypot(a[0],a[1]),S=x>.08&&c.sky<.88&&y>0?[1.5,3,6,10].map(e=>({x:Math.round(a[0]/x*e),y:Math.round(-a[1]/x*e),rise:e*d*m/x/y,blur:Math.max(4,e*d*(u*1.6+.03)/y)})):[],C=Math.min(1,r.rough+u*.5),w=C**4+1e-4,T=Math.min(1,(r.rough/C)**2*1.5),E=2048,D=Float32Array.from({length:2049},(e,t)=>{let n=t/E*(w-1)+1;return .01*r.gloss*w/(n*n)*T}),O=.03*r.gloss;return{cast:{size:81,data:g},tile(r,i,a,o,s){let c=new Float32Array(9),l=new Float32Array(9);for(let u=a;u<a+s;u++){let s=(u+.5)/n*80,d=Math.min(79,s|0),m=s-d,g=(u>0?u-1:u)*n,_=(u<n-1?u+1:u)*n,v=-1,y=(u-a)*o*4;for(let a=i;a<i+o;a++,y+=4){let i=(a+.5)/n*80,o=Math.min(79,i|0);if(o!==v){v=o;let e=(d*81+o)*9,t=e+729,r=i-o;for(let i=0;i<9;i++){let a=h[e+i]+(h[t+i]-h[e+i])*m,o=h[e+9+i]+(h[t+9+i]-h[e+9+i])*m;l[i]=(o-a)*80/n,c[i]=a+(o-a)*r}}else for(let e=0;e<9;e++)c[e]+=l[e];let s=u*n+a,x=t[s],C=t[a>0?s-1:s],w=t[a<n-1?s+1:s],T=t[_+a],k=t[g+a],A=(C-w)*b,j=(T-k)*b,M=1/Math.sqrt(1+A*A+j*j),N=(A*c[0]+j*c[1]+c[2])*M,P=1;N<0&&(N=0);for(let e of S){let r=a+e.x,i=u+e.y;if(r<0||r>=n||i<0||i>=n)continue;let o=(t[i*n+r]-x-e.rise)/e.blur;o>-1&&(P*=o>=1?0:.5-.5*o)}N*=P;let F=(A*c[3]+j*c[4]+c[5])*M,I=F>0?D[F*F*E|0]*c[7]*P:0,L=Math.min(1,Math.max(0,(C+w+k+T-4*x)*b)),R=c[6]*(1-.23*L),z=s*4,B=Ee[e[z]]*(f[0]*R+p[0]*N)+p[0]*I+f[0]*O,V=Ee[e[z+1]]*(f[1]*R+p[1]*N)+p[1]*I+f[1]*O,ee=Ee[e[z+2]]*(f[2]*R+p[2]*N)+p[2]*I+f[2]*O,H=B>V?B>ee?B:ee:V>ee?V:ee,te=(H>=Ae?1/H:je[ke/Ae*H|0])*De,U=c[8];r[y]=Oe[B*te|0]*U,r[y+1]=Oe[V*te|0]*U,r[y+2]=Oe[ee*te|0]*U,r[y+3]=255}}}}}function Be(e,t){let n=[0,0,0],r=0;for(let i=t*.35|0;i<t*.65;i+=7)for(let a=t*.35|0;a<t*.65;a+=7,r++)for(let r=0;r<3;r++)n[r]+=Ee[e[(i*t+a)*4+r]];return n.map(e=>e/Math.max(1,r))}function Ve(e,t,n,r){let i=[];for(let a=0;a<e;a+=t)for(let o=0;o<e;o+=t){let s=Math.min(t,e-o),c=Math.min(t,e-a),l=Math.abs((o+s/2)/e*2-1),u=Math.abs((a+c/2)/e*2-1),d=t/e;i.push({x:o,y:a,w:s,h:c,seen:l-d<n&&u-d<r,far:Math.max(l/Math.max(.05,n),u/Math.max(.05,r))})}return i.sort((e,t)=>e.far-t.far)}var He=128,Ue=(e,t,n)=>t?n?Math.max(4,.15*e):Math.max(7,.4*e):Math.max(12,.5*e),We=(e,t,n)=>!e||t>=8&&!n,Ge=\`local-photo\`;async function Ke(e,t){let n=new Image;n.src=e,await n.decode();let r=document.createElement(\`canvas\`),i=t===\`photo\`?Le(n.naturalWidth,n.naturalHeight):void 0,a=typeof t==\`number\`?t:i?.size;r.width=a??n.naturalWidth,r.height=a??n.naturalHeight;try{let e=r.getContext(\`2d\`,{willReadFrequently:!0});return e.imageSmoothingQuality=\`high\`,i?(e.fillStyle=\`#888\`,e.fillRect(0,0,r.width,r.height),e.drawImage(n,i.x,i.y,i.side,i.side,0,0,r.width,r.height)):e.drawImage(n,0,0,r.width,r.height),e.getImageData(0,0,r.width,r.height)}finally{r.width=r.height=0}}async function qe(e){if(!/^image\\/(png|jpeg|webp|avif|heic|heif)$/i.test(e.type))throw Error(\`写真の形式が違います\`);let t=URL.createObjectURL(e);try{let{width:e,data:n}=await Ke(t,\`photo\`);return{picture:{id:Ge,size:e,color:n,relief:new Uint8Array(e*e)},surface:{id:Ge,name:\`写真\`,depth:0,gloss:0,rough:1,mean:Be(n,e)}}}finally{URL.revokeObjectURL(t)}}function Je(e,t,n,r,i){let a=document.createElement(\`div\`),o=document.createElement(\`div\`),s=document.createElement(\`canvas\`);a.className=\`deskSheet\`,o.className=\`galleryCast\`,o.setAttribute(\`aria-hidden\`,\`true\`),o.append(s);let c=document.createElement(\`div\`),l=document.createElement(\`canvas\`);c.className=\`frostPane\`,c.hidden=!0,c.append(l);let u=document.createElement(\`div\`);u.className=\`deskFine\`,t.append(a,u,c);let d={id:\`\`,light:\`room\`,azim:0,elev:45},f=\`\`,p,m=\`\`,h=\`\`,g,_,v=0,y=!1,b=!1,x=!1,S=0,C=1,w=!1,T=.4,E=.8,D=()=>g??n.list.find(e=>e.id===d.id);function O(){let e=D(),n=e?Fe(e.mean,d.light).map(e=>Math.round(255*e**(1/2.2))):null;t.style.backgroundColor=n?\`rgb(\${n.join()})\`:\`\`}async function k(e){if(m!==e.id){m=e.id,i(e.id);try{let[t,r]=await Promise.all([Ke(n.picture(e.id,\`color\`)),Ke(n.picture(e.id,\`relief\`),xe)]);if(m!==e.id||!y)return;if(t.width!==2048)throw Error(\`面の絵の大きさが違います\`);let i=xe*xe,a=new Uint8Array(i);for(let e=0;e<i;e++)a[e]=r.data[e*4];p={id:e.id,size:t.width,color:t.data,relief:a},h=\`\`,M()}catch{m===e.id&&y&&(F(),h=e.id,r())}finally{m===e.id&&(m=\`\`,i(\`\`))}}}function A(e){let t=!0;for(let n=0;n<e.data.length&&t;n+=4)t=e.data[n]>252;o.classList.toggle(\`none\`,t),s.width=s.height=e.size,t||s.getContext(\`2d\`).putImageData(new ImageData(e.data,e.size,e.size),0,0)}function j(e,t){let n=e,r=Math.min(512,Math.max(80,Math.floor(e.width/2)));for(let i=e.width;i>80;){i=Math.max(i>r?r:80,Math.floor(i/2));let a=i===r?t:document.createElement(\`canvas\`),o=a.getContext(\`2d\`);a.width=a.height=i,o.imageSmoothingQuality=\`high\`,o.drawImage(n,0,0,i,i),n!==e&&n!==t&&(n.width=n.height=0),n=a}let i=l.getContext(\`2d\`);l.width=l.height=320,i.imageSmoothingQuality=\`high\`,i.drawImage(n,0,0,320,320),n!==e&&n!==t&&(n.width=n.height=0)}function M(e=!1){let r=D();if(v++,!y||!r||p?.id!==r.id&&(h===r.id||(k(r),r=e&&_&&p?n.list.find(e=>e.id===p.id):void 0,!r))||!p)return;w=!0;let i=v,a=p,o=a.size,s=ze(a.color,a.relief,o,r,d.light,ve(d.elev,d.azim)),c=document.createElement(\`canvas\`),l=document.createElement(\`canvas\`);l.width=l.height=0,c.width=c.height=o;let u=c.getContext(\`2d\`,{alpha:!1}),f=Ve(o,He,T,E);u.fillStyle=t.style.backgroundColor,u.fillRect(0,0,o,o);let m=0,g=!1,x=0,S=(e=0)=>{if(i!==v){g||(c.width=c.height=0);return}let t=x&&e?Math.min(400,e-x):0;x=e;let n=performance.now()+Ue(t,b,g);do{let e=f[m++],t=u.createImageData(e.w,e.h);s.tile(t.data,e.x,e.y,e.w,e.h),u.putImageData(t,e.x,e.y)}while(m<f.length&&performance.now()<n);!g&&(m>=f.length||!f[m].seen)?(g=!0,P(c,l,s.cast)):m>=f.length&&j(c,l),m<f.length&&requestAnimationFrame(S)};S()}function N(e){e.remove();for(let t of e.querySelectorAll(\`canvas\`))t.width=t.height=0}function P(e,t,n){let r=_;w=!1,_=document.createElement(\`div\`),t.className=\`deskFocus\`,_.append(e,t),a.append(_),j(e,t),A(n),r&&(_.animate([{opacity:0},{opacity:1}],{duration:260,easing:\`ease-out\`}),setTimeout(()=>N(r),280))}function F(){for(v++,w=!1;a.firstElementChild;)N(a.firstElementChild);_=void 0,l.width=l.height=0,o.classList.add(\`none\`)}function I(){F(),p=void 0,g&&(g=void 0,d={...d,id:\`\`},t.classList.remove(\`real\`),O()),C=1,t.style.filter=\`\`,m=h=\`\`,i(\`\`)}let L=\`\`;return{cast:o,select(e,n){(n||d.id!==e||h===e)&&(h===e&&(h=\`\`),g&&!n&&(F(),p=void 0),g=n?.surface,n&&(p=n.picture),m&&p?.id===e&&(m=\`\`,i(\`\`)),d={...d,id:e},t.classList.toggle(\`real\`,!!D()),D()||I(),O(),M())},light(e,t,n,r){b=r;let i=Math.abs(((t-d.azim)%360+540)%360-180),a=e+\`/\`+Math.round(n/4);We(a===f,i,w)&&(f=a,d={...d,light:e,azim:t,elev:n},O(),M(!0))},project(n,r,i,o,s,c=0,l=1,d=!1){let f=d?Math.round(Math.max(.75,Math.min(1.25,l))**(1/2.2)*1e3)/1e3:1;f!==C&&(C=f,t.style.filter=f===1?\`\`:\`brightness(\${f})\`);let p=d?Math.round(Ie(c)*64)/64:0,m=Math.max(n,r),h=160/1e3,g=Math.max(h,n*(1+2*Math.abs(i)),r*(1+2*Math.abs(o)))/m,_=[\`\${(100*i).toFixed(3)}cqw\`,\`\${(100*o).toFixed(3)}cqh\`],v=\`translate(\${_}) scale(\${g.toFixed(5)})\`;if(v===L&&p===S)return;S!==p&&(S=p,a.style.setProperty(\`--defocus\`,String(S))),v!==L&&e.style.setProperty(\`--desk\`,v),L=v,T=Math.min(1,n*(1+2*Math.abs(i))/h),E=Math.min(1,r*(1+2*Math.abs(o))/h);let y=Math.max(0,Math.min(1,(s-1.6)/1.4));u.style.opacity=(y*.5*(1-S)).toFixed(2),y&&(u.style.backgroundPosition=_.join(\` \`)),y&&!x&&(x=!0,u.style.backgroundImage=\`url(\${Ye()})\`)},redraw(){M()},open(e){y!==e&&(y=e,e?M():I())},get real(){return!!D()},get behind(){let e=D();return e&&Fe(e.mean,d.light)},get bounce(){return D()?.mean}}}function Ye(){let e=document.createElement(\`canvas\`),t=e.getContext(\`2d\`),n=t.createImageData(e.width=256,e.height=256),r=20261225,i=()=>(r=r*16807%2147483647)/2147483647,a=Float32Array.from({length:65536},()=>i()+i()-1);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=(n,r)=>a[(e+r+256)%256*256+(t+n+256)%256],i=.5*r(0,0)+.18*(r(1,0)+r(-1,0)+r(0,1)+r(0,-1)),o=(e*256+t)*4;n.data[o]=n.data[o+1]=n.data[o+2]=128+150*i,n.data[o+3]=255}return t.putImageData(n,0,0),e.toDataURL()}var Xe=\`.galleryFloor,.gallerySurfaces,.galleryDock,.galleryCast{display:none}#stage.viewing{--gt:calc(74px + env(safe-area-inset-top));--gb:calc(154px + env(safe-area-inset-bottom));--glass:#181520e0;--shine:#fae2b6;isolation:isolate;overflow:hidden}#stage.viewing .galleryFloor{isolation:isolate;pointer-events:none;background:radial-gradient(at 50% 38%,#332c4a,#0d0b14);display:block;position:absolute;inset:0;overflow:hidden;container-type:size}#stage.viewing .galleryFloor.real{background-image:none}.deskSheet,.deskFine,.frostPane,.galleryCast{pointer-events:none;position:absolute;inset:0}.galleryFloor:not(.real) :is(.deskSheet,.deskFine){display:none}.deskSheet,.frostPane canvas,.galleryCast canvas{transform:var(--desk)}.deskSheet>div{position:absolute;inset:0}.deskFocus{opacity:var(--defocus,0)}.deskSheet canvas,.frostPane canvas,.galleryCast canvas{width:max(100cqw,100cqh);max-width:none;height:max(100cqw,100cqh);margin:calc(max(100cqw,100cqh)/-2) 0 0 calc(max(100cqw,100cqh)/-2);position:absolute;top:50%;left:50%}.deskFine{opacity:0;mix-blend-mode:soft-light;background-size:128px}#stage.viewing .galleryCast{z-index:2;mix-blend-mode:multiply;display:block;overflow:hidden;container-type:size}#stage.viewing .galleryCast canvas{--s:calc(1.0125*max(100cqw,100cqh));width:var(--s);height:var(--s);margin:calc(-.5*var(--s)) 0 0 calc(-.5*var(--s))}#stage.viewing:is(.off,.lightsoff) .galleryCast,#stage.viewing .galleryCast.none{display:none}body:not(.ar) #stage.viewing>:is(#view,#glowView,#hdrView){width:100%;height:100%;top:0;left:0}.galleryFrame{display:none}#stage.viewing .galleryFrame{pointer-events:none;left:0;top:var(--gt);height:calc(100% - var(--gt) - var(--gb));width:100%;display:block;position:absolute}#stage.viewing :is(.galleryDock,.gallerySurfaces,.galleryZoom,#showPanel,#lightsBtn){z-index:4;box-sizing:border-box;background:var(--glass);color:#fff;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid #ffffff2e;margin:0;position:absolute;box-shadow:inset 0 1px #ffffff13,0 4px 16px #08071426}#stage.viewing .gallerySurfaces{top:calc(12px + env(safe-area-inset-top));border-radius:30px;padding:3px;display:flex;left:50%;transform:translate(-50%)}#stage.viewing :is(.galleryDock,.gallerySurfaces) button{box-sizing:border-box;cursor:pointer;box-shadow:none;color:#f7f3ff;white-space:nowrap;background:0 0;border:0;border-radius:14px;justify-content:center;align-items:center;gap:5px;width:auto;min-height:44px;margin:0;padding:0 8px;font:600 13px system-ui,sans-serif;transition:background-color .15s;display:flex}@media (hover:hover){#stage.viewing :is(.galleryDock,.gallerySurfaces) button:hover{background:#ffffff13}}#stage.viewing .gallerySurfaces button{border-radius:22px;min-width:46px;font-size:12px}.galleryAgeBox{margin:0 0 0 3px;display:flex;position:relative}.galleryAgeBox:before{content:"古さ";z-index:1;top:5px;left:var(--pad,8px);color:#efcf95;pointer-events:none;font:600 11px/1 system-ui,sans-serif;position:absolute}.galleryAge{appearance:none;cursor:pointer;box-sizing:border-box;padding:14px 16px 0 var(--pad,8px);color:#fff1d9;background:linear-gradient(45deg,#0000 50%,#efcf95 50%) right 11px center/4px 4px no-repeat,linear-gradient(135deg,#efcf95 50%,#0000 50%) right 7px center/4px 4px no-repeat,#ffffff0c;border:1px solid #ffffff2e;border-radius:24px;width:66px;min-height:44px;margin:0;font:600 12px/1.2 system-ui}.galleryAge option{color:#fff;background:#221f2d}.galleryPick{grid-template-columns:46px minmax(0,1fr);gap:0 5px;display:grid}.galleryTabs{border-right:1px solid #ffffff26;grid-auto-rows:minmax(0,1fr);gap:1px;padding-right:4px;display:grid}#stage.viewing .galleryTabs button{color:#cfc8dc;flex-direction:column;gap:2px;min-height:46px;padding:0;font-size:11px}#stage.viewing .galleryTabs button[aria-selected=true]{color:#fff;background:#ffffff1f}.galleryDesks img,.galleryDesks i{box-sizing:border-box;object-fit:cover;border:1px solid #ffffff3d;border-radius:7px;width:calc(100% - 8px);max-width:58px;height:26px;display:block}.galleryDesks i{background:linear-gradient(160deg,#332c4a,#0d0b14)}.galleryDesks [aria-pressed=true] :is(img,i){border-color:#0000;outline:2px solid #ffd795}.galleryDesks [aria-busy=true] :is(img,i){animation:.8s ease-in-out .35s infinite alternate deskWait}@keyframes deskWait{to{opacity:.3}}#stage.viewing :is(.galleryDock,.gallerySurfaces) button[aria-pressed=true]{color:var(--shine);background:#ffe6af22;box-shadow:inset 0 0 0 1px #ffd79575}#stage.viewing .galleryDesks button[aria-pressed=true]{box-shadow:none;background:0 0}#stage.viewing :is(.galleryDock,.gallerySurfaces) button:focus-visible{outline-offset:-2px;outline:2px solid #fff4c5}#stage.viewing .galleryDock{bottom:calc(12px + env(safe-area-inset-bottom));border-radius:24px;width:min(100% - 24px,460px);padding:7px 8px 4px;display:block;left:50%;transform:translate(-50%)}.galleryActions{border-top:1px solid #ffffff26;justify-content:center;align-items:center;margin-top:6px;padding-top:3px;display:flex}#stage.viewing .galleryDock button{flex:1;padding:0 2px}#stage.viewing :is(.galleryLights,.galleryDesks){grid-template-columns:repeat(5,minmax(0,1fr));align-content:start;gap:1px 0;display:grid}#stage.viewing :is(.galleryLights,.galleryDesks)[hidden]{display:none}#stage.viewing .galleryLights{grid-template-columns:repeat(3,minmax(0,1fr))}#stage.viewing .galleryLights:has([data-id=phone]){grid-template-columns:repeat(12,minmax(0,1fr))}#stage.viewing .galleryLights:has([data-id=phone]) button{grid-column:span 4}#stage.viewing .galleryLights:has([data-id=phone]) button:nth-child(n+4){grid-column:span 3}#stage.viewing :is(.galleryLights,.galleryDesks) button{letter-spacing:-.04em;white-space:normal;word-break:keep-all;overflow-wrap:anywhere;flex-direction:column;gap:2px;min-width:0;min-height:46px;padding:0;font-size:11.5px;line-height:1.2}#stage.viewing .galleryDesks .galleryPhoto{border:1px dashed #ffffff4d;border-radius:11px;flex-direction:row;grid-column:span 2;gap:4px;margin:0 3px}#stage.viewing .galleryDesks .galleryPhoto[aria-pressed=true]{color:var(--shine);background:#ffd79512;border:2px solid #ffd795}#stage.viewing .galleryDock button:disabled{opacity:.45}#stage.viewing .galleryDock button[hidden]{display:none}.galleryDock svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;stroke-linejoin:round;flex:none;width:19px;height:19px}:is(.galleryLights,.galleryTabs) svg{width:21px;height:21px}.galleryDock p{background:var(--glass);text-align:center;text-wrap:balance;white-space:pre-line;color:#f0ebf8;pointer-events:none;border-radius:12px;width:max-content;max-width:100%;margin:0;padding:8px 13px;font:500 12.5px/1.45 system-ui,sans-serif;position:absolute;bottom:calc(100% + 8px);left:50%;transform:translate(-50%)}.galleryDock p:is(:empty,[hidden]){display:none}#stage.viewing #showPanel,#stage.viewing #lightsBtn{top:calc(16px + env(safe-area-inset-top));opacity:1;cursor:pointer;white-space:nowrap;border-radius:26px;width:auto;min-height:44px;padding:0 13px;font-size:13px;bottom:auto}#stage.viewing #showPanel{right:calc(12px + env(safe-area-inset-right))}#stage.viewing #lightsBtn{left:calc(12px + env(safe-area-inset-left))}#stage.viewing #lightsBtn.on{color:#251e37;background:#fff}#stage.viewing #lightsBtn .ic{height:auto}#stage.viewing #lightsBtn .lb{display:none}#stage.viewing #toast{bottom:var(--gb)}@media (max-width:540px){:is(#stage.viewing:has(#showPanel) .gallerySurfaces,#stage.viewing:has(#lightsBtn:not([hidden])) .gallerySurfaces){left:10px;transform:none}#stage.viewing:has(#lightsBtn:not([hidden])) .gallerySurfaces{left:66px}#stage.viewing .gallerySurfaces button{padding:0 6px}}@media (max-width:365px){#stage.viewing .gallerySurfaces button{gap:3px;min-width:42px;padding:0 4px;font-size:11px}#stage.viewing #showPanel{padding:0 9px;right:6px}#stage.viewing .galleryDock{width:calc(100% - 12px);padding-inline:5px}#stage.viewing :is(.galleryLights,.galleryDesks) button{letter-spacing:-.06em;font-size:10.5px}.galleryPick{grid-template-columns:40px minmax(0,1fr);gap:0 3px}#stage.viewing .galleryTabs button{font-size:10.5px}#stage.viewing:has(#showPanel):has(#lightsBtn:not([hidden])) .gallerySurfaces{left:57px}#stage.viewing #lightsBtn{left:6px}}@media (max-height:510px) and (min-width:510px){#stage.viewing{--gt:0px;--gb:0px}#stage.viewing .galleryDock{bottom:50%;left:auto;right:calc(8px + env(safe-area-inset-right));width:188px;padding:5px;transform:translateY(50%)}#stage.viewing .gallerySurfaces{flex-direction:column;top:50%;left:calc(8px + env(safe-area-inset-left))!important;transform:translateY(-50%)!important}#stage.viewing .gallerySurfaces .galleryAgeBox{margin:0}#stage.viewing:has(#lightsBtn:not([hidden])) .gallerySurfaces{gap:0}#stage.viewing:has(#lightsBtn:not([hidden])) .gallerySurfaces button{min-height:32px}#stage.viewing:has(#lightsBtn:not([hidden])) .galleryAge{min-height:36px}#stage.viewing .gallerySurfaces button{min-height:37px}.galleryPick{display:block}.galleryTabs{border:0;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;gap:2px;padding:0 0 4px}#stage.viewing .galleryTabs button{flex-direction:row;min-height:34px}.galleryTabs svg{width:16px;height:16px}#stage.viewing .galleryActions{display:grid}#stage.viewing :is(.galleryLights,.galleryDesks){touch-action:pan-y;overscroll-behavior:contain;overflow:hidden auto}#stage.viewing :is(.galleryLights,.galleryDesks) button{gap:1px;font-size:11px}#stage.viewing .galleryDesks{padding-top:3px}#stage.viewing .galleryDock p{max-width:min(250px,36vw);margin:0 12px 0 0;bottom:0;left:auto;right:100%;transform:none}#stage.viewing #showPanel{top:6px;right:auto;left:calc(8px + env(safe-area-inset-left))}#stage.viewing #lightsBtn{top:auto;bottom:6px}#stage.viewing .galleryFrame{left:calc(102px + env(safe-area-inset-left))}}@media (max-width:500px){#stage.viewing .galleryActions button{flex-direction:column;gap:2px;font-size:11px}#stage.viewing .galleryActions svg{width:18px;height:18px}}#stage.viewing.panning #view{cursor:grab}#stage.viewing.panning #view:active{cursor:grabbing}#stage.viewing .galleryZoom:not([hidden]){color:#fff;border-radius:28px;align-items:center;gap:2px;padding:3px;display:flex;bottom:calc(100% + 8px);left:50%;transform:translate(-50%)}#stage.viewing .galleryZoom span{font-variant-numeric:tabular-nums;text-align:center;min-width:42px;font:600 14px system-ui}#stage.viewing .galleryZoom button{border-radius:25px;flex:none;min-width:44px;font-size:18px}#stage.viewing .galleryZoom button[aria-pressed]{padding:0 12px;font-size:13px}@media (max-height:510px) and (min-width:510px){#stage.viewing .galleryZoom:not([hidden]){gap:0;bottom:0;left:-8px;transform:translate(-100%)}#stage.viewing .galleryActions button{min-height:36px}#stage.viewing .galleryActions button:last-child:nth-child(odd){grid-column:1/-1}#stage.viewing .galleryZoom button[aria-pressed]{padding:0 7px}}#stage.viewing.unobstructed :is(.galleryDock,.gallerySurfaces,#showPanel,#lightsBtn){visibility:hidden;pointer-events:none}#stage.viewing .galleryTools{background:var(--glass);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid #ffffff2e;border-radius:26px;padding:3px;display:flex;position:absolute;bottom:calc(100% + 9px);left:50%;transform:translate(-50%);box-shadow:0 4px 16px #08071426}#stage.viewing .galleryTools button{border-radius:22px;gap:6px;min-width:84px}#stage.viewing .galleryTools .galleryAR{min-width:70px}#stage.viewing .galleryTools button svg{width:19px;height:19px}:is(#stage.viewing .galleryDock:has(.galleryZoom:not([hidden])) .galleryTools,#stage.viewing.peeling .galleryActions){display:none}#stage.viewing .galleryPick.lone{display:block}#stage.viewing .galleryPick.lone .galleryTabs{display:none}#stage.viewing.peeling{cursor:grab}#stage.viewing.peeling:active{cursor:grabbing}#stage.viewing .peelControls:not([hidden]){border-top:1px solid #ffffff26;align-items:center;gap:6px;margin-top:6px;padding-top:3px;display:flex}#stage.viewing .peelControls button{min-width:66px;color:var(--shine);flex:none;font-size:12px}.peelControls input{accent-color:#f5d596;touch-action:none;cursor:pointer;flex:1;min-width:0;height:42px}#stage.viewing:is(.peeling,.rubbing) :is(.galleryPick,.galleryAR){display:none}#stage.viewing.peeling .peelControls{border-top:0;margin-top:0;padding-top:0}@media (min-height:511px),(max-width:509px){#stage.viewing .galleryDesks.hasPhoto{grid-template-columns:repeat(6,minmax(0,1fr))}#stage.viewing .galleryDesks.hasPhoto button{font-size:clamp(10px,2.95vw,11.5px)}#stage.viewing{--gb:calc(178px + env(safe-area-inset-bottom))}#stage.viewing .galleryDock{grid-template-columns:minmax(0,1fr) auto;padding:5px 6px 4px;display:grid}#stage.viewing .galleryDock>.peelControls,#stage.viewing .galleryDock>.galleryPick{grid-column:1/-1}#stage.viewing :is(.galleryActions,.peelControls){margin-top:4px;padding-top:3px}#stage.viewing .galleryTools{box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;background:0 0;border:0;border-top:1px solid #ffffff26;border-radius:0;align-items:center;margin-top:4px;padding:3px 0 0;position:static;transform:none}#stage.viewing .galleryTools :is(button,.galleryAR){flex:none;min-width:0;padding:0 6px}#stage.viewing .galleryDock:has(.galleryZoom:not([hidden])) .galleryTools{display:flex}#stage.viewing .galleryDock:has(.galleryZoom:not([hidden])) .galleryTools>*{visibility:hidden}#stage.viewing:has(.galleryZoom:not([hidden])) #toast{bottom:calc(var(--gb) + 58px)}#stage.viewing:is(.peeling,.rubbing) .galleryTools{order:2;grid-column:1/-1;justify-content:center}#stage.viewing:is(.peeling,.rubbing) .galleryTools button{flex-direction:row;width:auto;min-width:104px;padding-inline:18px;font-size:13px}#stage.viewing.rubbing .galleryDock:after{order:1;grid-column:1/-1}}@media (max-width:500px){#stage.viewing:not(.peeling,.rubbing) .galleryTools :is(button,.galleryAR){width:clamp(42px,12.6vw,58px);padding:0}#stage.viewing:not(.peeling,.rubbing) .galleryTools button{flex-direction:column;gap:2px;font-size:11px}#stage.viewing .galleryTools button svg{width:18px;height:18px}}@media (pointer:coarse){#stage .galleryAge{width:78px;padding-right:15px;font-size:16px}}@media (display-mode:standalone){#stage.viewing .galleryFloor:after{content:"";height:calc(env(safe-area-inset-top) + 18px);background:linear-gradient(#0009,#0000);position:absolute;inset:0 0 auto}}#stage.viewing .gallerySurfaces [data-feedback]{min-width:40px;padding:0}#stage.viewing .gallerySurfaces [data-feedback][aria-pressed=true]{box-shadow:none;color:#f7f3ff;background:0 0}#stage.viewing .gallerySurfaces [data-feedback][aria-pressed=false]{opacity:.62}.gallerySurfaces [data-feedback] svg{fill:none;stroke:currentColor;stroke-width:1.75px;stroke-linecap:round;stroke-linejoin:round;width:19px;height:19px}#stage.viewing.unobstructed:before{content:"もう一度タップで操作を表示";z-index:4;inset:auto auto calc(16px + env(safe-area-inset-bottom)) 50%;box-sizing:border-box;background:var(--glass);color:#fff;text-align:center;pointer-events:none;border-radius:20px;width:max-content;max-width:calc(100% - 24px);height:auto;padding:8px 16px;font:500 13px/1.3 system-ui,sans-serif;animation:3s forwards galleryTip;position:absolute;transform:translate(-50%)}@keyframes galleryTip{0%,75%{opacity:1}to{opacity:0}}@media (max-height:510px) and (min-width:510px){#stage.viewing .galleryTools{-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;background:0 0;border:none;border-top:1px solid #ffffff26;border-radius:0;padding:0;position:static;transform:none}#stage.viewing .galleryTools button,#stage.viewing .galleryTools .galleryAR{gap:3px;min-width:0;min-height:37px;font-size:12px}#stage.viewing .galleryDock button{min-height:32px}#stage.viewing :is(.galleryLights,.galleryDesks) button{min-height:42px}#stage.viewing .peelControls:not([hidden]){flex-direction:column}#stage.viewing .peelControls input{flex:none;width:100%;height:32px}#stage.viewing :is(.galleryLights,.galleryDesks){grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;min-height:min(186px,100dvh - 184px);max-height:calc(100dvh - 184px)}#stage.viewing .galleryActions{grid-template-columns:repeat(6,minmax(0,1fr));margin-top:4px}#stage.viewing .galleryActions button{flex-direction:column;grid-column:span 2;gap:1px;min-height:40px;font-size:11px}#stage.viewing .galleryActions button:nth-child(4):nth-last-child(2){grid-column:2/span 2}#stage.viewing .galleryActions button:last-child:nth-child(odd){grid-column:span 2}#stage.viewing .galleryActions svg{width:17px;height:17px}#stage.viewing .galleryTools{margin-top:4px;padding-top:3px}#stage.viewing .galleryTools :is(button,.galleryAR){flex-direction:row;min-height:36px;font-size:12px}#stage.viewing .galleryFrame{width:calc(100% - 304px - env(safe-area-inset-left) - env(safe-area-inset-right))}#stage.viewing #toast{max-width:calc(100% - 300px - env(safe-area-inset-left) - env(safe-area-inset-right));left:calc(50% - 58px)}}#stage .frostPane[hidden]{display:none}#stage.viewing.rubbing .galleryActions{display:none!important}#stage.viewing.rubbing .galleryDock:after{content:"コインでこすって、下の絵を見てみよう";text-align:center;color:#e7dceb;padding:8px 0 6px;font-size:12px;display:block}#stage.viewing.rubbing .galleryTools{border-top:0;margin-top:0}#stage.rubbing .galleryAR{display:none}#stage.viewing .galleryTools button[aria-pressed=true]{color:#fff;box-shadow:none;background:#564395}#stage.viewing.rubbing #view,#stage.viewing.rubbing{cursor:none;touch-action:none}.scratchCoin,.scratchFlake{z-index:3;pointer-events:none;-webkit-user-select:none;user-select:none;position:absolute}.scratchLitter{z-index:2;pointer-events:none;width:100%;height:100%;position:absolute;inset:0}#stage:is(.off,.lightsoff) .scratchLitter{opacity:.25}.scratchCoin{aspect-ratio:1;will-change:transform;--metal:brightness(1);width:clamp(92px,26vmin,134px);top:0;left:0}.galleryFloor[data-light=window]~.scratchCoin{--metal:brightness(1.08) saturate(.87)}.galleryFloor[data-light=desk]~.scratchCoin{--metal:sepia(.21) brightness(.95)}.galleryFloor[data-light=sun]~.scratchCoin{--metal:brightness(1.12) contrast(1.12) sepia(.09)}.galleryFloor[data-light=studio]~.scratchCoin{--metal:contrast(1.09) saturate(1.12)}#stage:is(.off,.lightsoff) .scratchCoin{--metal:brightness(.52)}.scratchCoin canvas{width:100%;height:auto;filter:var(--metal) drop-shadow(3px 9px 5px #120d1a61);display:block;position:absolute;top:-5%;left:0}.scratchCoin.pressed canvas{filter:var(--metal) drop-shadow(2px 4px 3px #100c1666);top:0}.scratchCoin:before{content:"";opacity:.4;background:radial-gradient(#120b168f,#0000 70%);width:53%;height:11%;position:absolute;top:-5%;left:-23%}.scratchCoin.pressed:before{opacity:1}.scratchCoin:not(.ready):after{content:"";background:#ffffff21;border-radius:50%;width:24%;height:24%;position:absolute;top:-12%;left:-12%;box-shadow:0 0 0 2px #fff,0 1px 6px #161125}.scratchFlake{border-radius:30% 65%;height:2px;box-shadow:0 1px 1px #220f2366,inset 0 1px #ffffff73}#stage:not(.rubbing) :is(.scratchCoin,.scratchFlake,.scratchLitter),.scratchCoin[hidden]{display:none}.galleryQuick{border-top:1px solid #ffffff26;grid-column:1/-1;align-items:center;gap:6px;margin-top:4px;padding:4px 0 0;display:flex}#stage.viewing:is(.peeling,.rubbing) .galleryQuick{display:none}#stage.viewing .galleryQuick button{border-radius:13px;gap:6px;min-height:44px}#stage.viewing #galleryFind{color:var(--shine);background:#e9be691a;flex:1.4}#stage.viewing #galleryShot{color:#f0eaff;background:#b196ff26}@media (hover:hover){#stage.viewing #galleryFind:hover{background:#e9be6938}#stage.viewing #galleryShot:hover{background:#b196ff45}}.galleryRate{color:#e3dff0;white-space:nowrap;border-radius:13px;justify-content:center;align-items:center;gap:5px;margin:0;padding:0 8px;font:600 11px/1.15 system-ui,sans-serif;display:flex;position:relative;box-shadow:inset 0 0 0 1px #ffffff24}.galleryRate:after{content:"";pointer-events:none;border:1.5px solid;border-width:0 1.5px 1.5px 0;width:5px;height:5px;transform:translateY(-2px)rotate(45deg)}.galleryRate:focus-within{outline-offset:-2px;outline:2px solid #fff4c5}#stage.viewing .galleryRate select{appearance:none;min-height:44px;box-shadow:none;font-variant-numeric:tabular-nums;color:#fff;cursor:pointer;text-align:center;background:0 0;border:none;outline:none;width:auto;min-width:0;margin:0;padding:0;font:600 14px/1.2 system-ui,sans-serif}#stage.viewing .galleryRate option{color:#fff;background:#221f2d}@media (pointer:coarse){#stage.viewing .galleryRate select{font-size:16px}}.galleryRate:has(:disabled){opacity:.45}@media (min-height:511px),(max-width:509px){#stage.viewing:has(.galleryQuick){--gb:calc(231px + env(safe-area-inset-bottom))}}@media (max-width:385px),(max-height:510px) and (min-width:510px){.galleryRate{flex-direction:column;align-items:flex-start;gap:1px;padding:3px 19px 3px 9px;font-size:10px}.galleryRate:after{position:absolute;top:50%;right:9px}#stage.viewing .galleryRate select{min-height:21px}#stage.viewing .galleryQuick button{gap:4px;font-size:12px}}@media (max-height:510px) and (min-width:510px){.galleryQuick{gap:2px}#stage.viewing .galleryQuick button{flex-direction:column;gap:1px;min-height:40px;font-size:11px}#stage.viewing .galleryQuick button svg{width:16px;height:16px}#stage.viewing #galleryFind{min-width:57px;padding:0}.galleryRate{align-items:center;padding:2px 3px;font-size:10px}.galleryRate:after{content:none}#stage.viewing .galleryDock:has(.galleryQuick) :is(.galleryLights,.galleryDesks){min-height:clamp(42px,100dvh - 235px,186px);max-height:max(42px,100dvh - 235px)}}\`,Ze=[{id:\`room\`,name:\`部屋\`,note:\`天井の明かり\`},{id:\`window\`,name:\`窓ぎわ\`,note:\`広くやわらかく\`},{id:\`desk\`,name:\`卓上ライト\`,note:\`近くから照らす\`},{id:\`sun\`,name:\`太陽\`,note:\`強い直射光\`},{id:\`shop\`,name:\`店内\`,note:\`高い位置から\`},{id:\`cloudy\`,name:\`曇り空\`,note:\`影が淡い\`},{id:\`phone\`,name:\`スマホのライト\`,short:\`スマホ\`,note:\`正面から照らす\`}],Qe={id:\`plain\`,name:\`無地\`},$e=[.012,.009,.022],et={room:\`M4 10a8 8 0 0 1 16 0Z M12 2V1 M12 14v5 M6 14l-2 4 M18 14l2 4\`,window:\`M3 3h18v18H3Z M12 3v18 M3 11h18\`,desk:\`M4 21h12 M9 21l-5-9 8-7 3 3 M12 10l5-5 5 6-6 5Z M16 19h.1 M20 17l1 2\`,sun:\`M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2\`,shop:\`M3 10l2-7h14l2 7M3 10q2 4 6 0 3 4 6 0 4 4 6 0M5 12v9h14v-9M10 21v-6h4v6\`,cloudy:\`M6 19a4 4 0 0 1-1-8 7 7 0 0 1 14 0 4 4 0 0 1-1 8Z\`,phone:\`M7 4h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2 M10 19h4 M9 8v.1 M5 1l1 1 M1 5l1 1\`,peel:\`M20 12V4H4v16h8M20 12l-8 8v-8Z M8 8h5\`,scratch:\`M15 8a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M9 5v6 M4 20h4 M11 20h10 M15 16h6\`,ar:\`M3 8V4a1 1 0 0 1 1-1h4 M16 3h4a1 1 0 0 1 1 1v4 M21 16v4a1 1 0 0 1-1 1h-4 M8 21H4a1 1 0 0 1-1-1v-4 M6 9l6-3 6 3v6l-6 3-6-3Z M6 9l6 3 6-3 M12 12v6\`,zoom:\`M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M6 10h8 M10 6v8\`,fit:\`M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6\`,play:\`M7 4l13 8-13 8Z\`,pause:\`M8 5v14 M16 5v14\`,front:\`M5 8V5h4 M15 5h4v3 M19 16v3h-4 M9 19H5v-3 M9 12h6 M12 9v6\`,lightPose:\`M11 3c0 6 2 8 8 8-6 0-8 2-8 8 0-6-2-8-8-8 6 0 8-2 8-8Z M19 3v4 M17 5h4 M5 17v4 M3 19h4\`,camera:\`M3 7h4l2-3h6l2 3h4v13H3Z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0\`,flip:\`M3 10c1-7 17-7 18 0 M17 8l4 3 1-5 M21 14c-1 7-17 7-18 0 M7 16l-4-3-1 5\`,sensor:\`M9 4l9 3-4 13-9-3Z M4 4L2 9 M20 20l2-5\`,back:\`M3 5h18v14H3Z M3 16l5-5 4 4 3-3 6 6 M16 9h.1\`};function tt(e){return\`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="\`+(et[e]??et.sun)+\`"/></svg>\`}function nt(e){let t=null;try{t=localStorage.getItem(\`holo-gallery-surface\`)}catch{}let n=[...e,Qe].map(e=>e.id);return t&&n.includes(t)?t:n[0]}function rt(e,t){let n=document.createElement(\`style\`);n.textContent=Xe,document.head.append(n);let r=document.createElement(\`div\`);r.className=\`galleryFrame\`,r.setAttribute(\`aria-hidden\`,\`true\`);let i=document.createElement(\`div\`);i.className=\`galleryFloor\`,i.setAttribute(\`aria-hidden\`,\`true\`);let a=Je(e,i,t.desks,()=>t.notice?.(\`背景の絵を読めませんでした。つながりを確かめて、もう一度えらんでください\`),e=>{for(let t of m.children)t.setAttribute(\`aria-busy\`,String(t.dataset.surface===e))}),o=(e,n,r,i,o=0,s=1,c=!1)=>a.project(e,n,r,i,t.view.zoom,o,s,c),s=document.createElement(\`div\`),c=document.createElement(\`div\`);s.className=\`gallerySurfaces\`,s.setAttribute(\`role\`,\`group\`),s.setAttribute(\`aria-label\`,\`見え方と音\`),c.className=\`galleryDock\`;let l=document.createElement(\`div\`),u=document.createElement(\`div\`);l.className=\`galleryLights\`,l.id=\`lights\`,l.setAttribute(\`role\`,\`group\`),l.setAttribute(\`aria-label\`,\`明かり\`),u.className=\`galleryActions\`;let d=(e,t)=>{let n=document.createElement(\`button\`);return n.type=\`button\`,n.textContent=e,n.addEventListener(\`click\`,t),n},f=document.createElement(\`div\`),p=document.createElement(\`div\`),m=document.createElement(\`div\`);f.className=\`galleryPick\`,p.className=\`galleryTabs\`,p.setAttribute(\`role\`,\`tablist\`),m.className=\`galleryDesks\`,m.id=\`desks\`,m.setAttribute(\`role\`,\`group\`),m.setAttribute(\`aria-label\`,\`背景\`);let h,g=0,_=(e,t)=>{g++,h=e,i.dataset.surface=e===Qe.id?e:\`real\`,a.select(e===Qe.id?\`\`:e,t);for(let t of m.children){let n=t.dataset.surface===e;t.setAttribute(\`aria-pressed\`,String(n)),n&&!m.hidden&&t.scrollIntoView({block:\`nearest\`,inline:\`nearest\`})}};for(let e of[...t.desks.list,Qe]){let n=d(e.short??e.name,()=>{if(_(e.id),t.remember)try{localStorage.setItem(\`holo-gallery-surface\`,e.id)}catch{}});n.dataset.surface=e.id,n.setAttribute(\`aria-label\`,e.name);let r=document.createElement(e===Qe?\`i\`:\`img\`);r instanceof HTMLImageElement&&(r.alt=\`\`,r.decoding=\`async\`,r.src=t.desks.thumb(e.id)),n.prepend(r),m.append(n)}if(t.remember){let n=document.createElement(\`input\`);n.type=\`file\`,n.accept=\`image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif\`,n.hidden=!0;let r=d(\`写真を使う\`,()=>n.click());r.dataset.surface=Ge,r.className=\`galleryPhoto\`,r.setAttribute(\`aria-label\`,\`端末の写真を今回の鑑賞の背景に使う\`),r.insertAdjacentHTML(\`afterbegin\`,tt(\`back\`)),n.onchange=async()=>{let i=n.files?.[0];if(n.value=\`\`,!i)return;let a=++g;r.disabled=!0;try{let n=await qe(i);if(a!==g||!e.classList.contains(\`viewing\`))return;_(Ge,n),t.notice?.(\`写真は今回の鑑賞だけで使います。保存や書き出しには含まれません\`)}catch{a===g&&t.notice?.(\`写真を読み込めませんでした。JPEGかPNGの写真を選んでください\`)}finally{r.disabled=!1}},m.classList.add(\`hasPhoto\`),m.append(r),f.append(n)}let v=()=>{for(let e of m.querySelectorAll(\`img\`))if(e.complete&&!e.naturalWidth){let t=e.src;e.removeAttribute(\`src\`),e.src=t}};addEventListener(\`online\`,v);let y=e=>{e===\`back\`&&v();for(let t of p.children)t.setAttribute(\`aria-selected\`,String(t.dataset.tab===e));l.hidden=e!==\`light\`,m.hidden=e!==\`back\`,(e===\`back\`?m:l).querySelector(\`[aria-pressed=true]\`)?.scrollIntoView({block:\`nearest\`,inline:\`nearest\`})};for(let[e,t,n]of[[\`light\`,\`明かり\`,\`lights\`],[\`back\`,\`背景\`,\`desks\`]]){let r=d(t,()=>y(e));r.dataset.tab=e,r.setAttribute(\`role\`,\`tab\`),r.setAttribute(\`aria-controls\`,n),r.insertAdjacentHTML(\`afterbegin\`,tt(e===\`light\`?\`sun\`:\`back\`)),p.append(r)}y(\`light\`),t.desks.list.length||f.classList.add(\`lone\`),f.append(p,l,m);let b=document.createElement(\`select\`);b.className=\`galleryAge\`,b.setAttribute(\`aria-label\`,\`シールの古さ\`);for(let[e,t]of[[\`新品\`,\`0\`],[\`使用感\`,\`.42\`],[\`年代物\`,\`1\`]])b.add(new Option(e,t));let x=document.createElement(\`div\`);x.className=\`galleryAgeBox\`,x.append(b),s.append(x);for(let e of Ze){let n=d((\`short\`in e?e.short:e.name).replace(/ライト$/,\`​ライト\`),()=>t.light(e.id));n.dataset.id=e.id,n.setAttribute(\`aria-label\`,e.name),n.insertAdjacentHTML(\`afterbegin\`,tt(e.id)),l.append(n)}let S=\`\`,C=\`\`,w=\`\`,T=l.querySelector(\`[data-id="phone"]\`),E=e=>{e?T.parentElement||(l.append(T),S=\`\`):T.remove()};E(t.phoneLight);let D=d(\`自動\`,t.auto),O=document.createElement(\`div\`);O.className=\`galleryQuick\`;let k=document.createElement(\`select\`),A=d(\`光る角度へ\`,()=>t.quick?.find());if(t.quick){A.id=\`galleryFind\`,A.insertAdjacentHTML(\`afterbegin\`,tt(\`lightPose\`)),O.append(A);let e=t.quick.shoot;if(e){let t=d(\`撮影\`,async()=>{t.disabled=!0;try{await e()}finally{t.disabled=!1}});t.id=\`galleryShot\`,t.title=\`この瞬間を撮影\`,t.setAttribute(\`aria-label\`,\`この瞬間を撮影してPNGで保存\`),t.insertAdjacentHTML(\`afterbegin\`,tt(\`camera\`)),O.append(t)}let n=document.createElement(\`label\`);n.className=\`galleryRate\`,n.append(\`自動の速さ\`),k.id=\`gallerySpeed\`;for(let e of[.5,.75,1,1.5])k.add(new Option(e+\`×\`,String(e)));k.value=\`1\`,n.append(k),O.append(n)}let{front:j,flip:M,sensor:N,message:P}=t;j.innerHTML=tt(\`front\`)+\`正面\`,j.setAttribute(\`aria-label\`,\`正面に戻して拡大を解除\`),N.innerHTML=tt(\`sensor\`)+\`傾き操作\`,N.setAttribute(\`aria-label\`,\`傾き操作（スマホを傾けて見る）\`),M.addEventListener(\`click\`,()=>H.card());let{view:F}=t,I=!0,L=\`\`,R=document.createElement(\`div\`);R.className=\`galleryZoom\`,R.setAttribute(\`role\`,\`group\`),R.setAttribute(\`aria-label\`,\`拡大表示\`);let z=document.createElement(\`span\`),B=e=>{t.pause(),F.zoom=Math.max(1,Math.min(4,e)),F.zoom===1&&(F.pan=[0,0])},V=d(\`\`,()=>B(F.zoom>1?1:2));V.className=\`magnify\`;let ee=d(\`−\`,()=>B(Math.ceil(F.zoom*2-1)/2)),U=d(\`＋\`,()=>B(Math.floor(F.zoom*2+1)/2));ee.setAttribute(\`aria-label\`,\`縮小\`),U.setAttribute(\`aria-label\`,\`さらに拡大\`);let ne=d(\`移動\`,()=>{I=!0}),W=d(\`傾ける\`,()=>{I=!1});R.append(ee,z,U,ne,W);let re=d(\`AR\`,t.openAR);re.className=\`galleryAR\`,re.setAttribute(\`aria-label\`,\`ARで床や壁に貼る\`),re.insertAdjacentHTML(\`afterbegin\`,tt(\`ar\`));let ie=document.createElement(\`button\`);ie.type=\`button\`,ie.innerHTML=tt(\`peel\`)+\`はがす\`;let G=te(e,ie),ae=document.createElement(\`div\`);if(ae.className=\`galleryTools\`,ae.append(ie,re),u.append(D,j,M,N,V),H.controls(s),c.append(f,u,G.bar,ae,R),t.quick&&f.after(O),P){let e=0;c.append(P),new MutationObserver(()=>{P.hidden=!1,clearTimeout(e),e=window.setTimeout(()=>{P.hidden=!0},1800+(P.textContent??\`\`).length*110)}).observe(P,{childList:!0,characterData:!0,subtree:!0})}for(let e of[s,c])for(let t of[\`pointerdown\`,\`pointermove\`,\`dblclick\`,\`wheel\`])e.addEventListener(t,e=>e.stopPropagation());e.prepend(i,r),e.append(a.cast,s,c);let K,oe=()=>e.classList.remove(\`unobstructed\`);return e.addEventListener(\`pointerdown\`,t=>{K=void 0,!e.classList.contains(\`viewing\`)||F.zoom<=1||!t.isPrimary||t.button!==0||t.target.closest(\`button\`)||(K={id:t.pointerId,x:t.clientX,y:t.clientY,at:performance.now()})}),e.addEventListener(\`pointermove\`,e=>{K&&Math.hypot(e.clientX-K.x,e.clientY-K.y)>6&&(K=void 0)}),e.addEventListener(\`pointercancel\`,()=>{K=void 0}),e.addEventListener(\`pointerup\`,t=>{K?.id===t.pointerId&&F.zoom>1&&performance.now()-K.at<330&&Math.hypot(t.clientX-K.x,t.clientY-K.y)<=6&&e.classList.toggle(\`unobstructed\`),K=void 0}),document.addEventListener(\`keydown\`,e=>{(e.key===\`Tab\`||e.key===\`Escape\`)&&oe()}),{frame:r,setPhoneLight:E,arButton:re,peel:G,get speed(){return Number(k.value)||1},get projectDesk(){return a.real?o:void 0},setAR(e){e?e.append(x):s.prepend(x),this.show(!e)},redraw:a.redraw,get panning(){return F.zoom>1&&I},get age(){return Number(b.value)},get plain(){return $e},get privatePhoto(){return h===Ge},get surface(){return h===\`local-photo\`?Ge+g:h},get bounce(){return a.bounce??[0,0,0]},get behind(){return a.behind??$e},show(n){e.classList.toggle(\`viewing\`,n),a.open(n),n||(g++,h===\`local-photo\`&&(h=void 0),G.close(),oe(),K=void 0,e.classList.remove(\`panning\`),L=\`\`),n&&!h&&_(t.remember?nt(t.desks.list):(t.desks.list[0]??Qe).id)},sync(n,r,o,s,c,u){if(t.quick){let e=t.quick.canFind();A.hidden===e&&(A.hidden=!e)}let d=F.zoom>1;(!d||u)&&(I=!0);let f=[d,F.zoom.toFixed(2),I,u].join(\`/\`);if(L!==f){L=f,d||oe(),R.hidden=!d;let t=d?\`全体\`:\`拡大\`;V.textContent!==t&&(V.innerHTML=tt(d?\`fit\`:\`zoom\`)+t),z.textContent=F.zoom.toFixed(1)+\`×\`,U.disabled=F.zoom>=4,ne.setAttribute(\`aria-pressed\`,String(I)),W.setAttribute(\`aria-pressed\`,String(!I)),W.disabled=u,e.classList.toggle(\`panning\`,d&&I)}if(S!==n){S=n,i.dataset.light=n;for(let t of l.children){let r=t.dataset.id===n;t.setAttribute(\`aria-pressed\`,String(r)),r&&e.classList.contains(\`viewing\`)&&t.scrollIntoView({block:\`nearest\`,inline:\`nearest\`})}}a.light(n,r,o,s||u);let p=s+\`-\`+u;C!==p&&(C=p,D.innerHTML=s?tt(\`pause\`)+\`停止\`:tt(\`play\`)+\`自動\`,D.setAttribute(\`aria-label\`,s?\`自動の傾きを停止\`:\`自動で傾ける\`),D.disabled=u,k.disabled=u,N.setAttribute(\`aria-pressed\`,String(u))),w!==String(c)&&(w=String(c),M.innerHTML=tt(\`flip\`)+(c?\`表へ\`:\`裏返す\`))}}}function it(e,n,r){let i=document.createElement(\`canvas\`);i.width=i.height=512;let a=i.getContext(\`2d\`),o={canvas:i,rev:0},s,c=\`\`,l,u=new Uint8Array(4096);function d(e){if(c===e||(c=e,o.mark=void 0,l=void 0,D(),!e))return;let t=e=>{l=e.getContext(\`2d\`).getImageData(0,0,e.width,e.height),o.mark=e,o.rev++,r()};if(h(e)){t(v(e));return}let n=new Image;n.onload=()=>{if(e!==c)return;let r=document.createElement(\`canvas\`),i=r.getContext(\`2d\`);r.width=n.naturalWidth,r.height=n.naturalHeight,i.drawImage(n,0,0),t(r)},n.onerror=()=>{e===c&&(c=\`\`,r())},n.src=e}t(()=>{let e=c;e?(c=\`\`,d(e)):D()});function f(){let t=e.querySelector(\`#view\`),r=n.uvToPixel(0,.5),i=n.uvToPixel(1,.5);return r&&i?Math.hypot(i[0]-r[0],i[1]-r[1])*t.clientWidth/t.width*21.5/512:14}function p(e,t){let r=l?n.cardAspect*l.height/l.width:1,i=\`\`,a=Math.floor(e/8),o=Math.floor(t/8);for(let n=o-3;n<=o+3;n++)for(let o=a-3;o<=a+3;o++)if(!(o<0||o>=64||n<0||n>=64||u[o+64*n]||(8*o+4-e)**2+(8*n+4-t)**2>484)){if(l){let e=((o+.5)/64-.5)*Math.max(1,r)+.5,t=((n+.5)/64-.5)*Math.max(1,1/r)+.5;if(e<0||e>=1||t<0||t>=1)continue;let a=4*(Math.floor(e*l.width)+l.width*Math.floor(t*l.height)),s=l.data;if(s[a+3]<48)continue;i=\`rgb(\`+s[a]+\`,\`+s[a+1]+\`,\`+s[a+2]+\`)\`}else i=\`#d4d4dc\`;u[o+64*n]=1}return i}let m=!1,g=!1,_=-1,y=null,b=0,x,S=0,C=0,w=document.createElement(\`button\`),T=document.createElement(\`button\`);w.type=T.type=\`button\`,T.textContent=\`全部戻す\`,w.id=\`scratchToggle\`;function E(){m=!1,_=-1,y=null,w.innerHTML=tt(\`scratch\`)+\`削る\`,w.setAttribute(\`aria-pressed\`,\`false\`),T.hidden=!0,s?.hide(),s?.reset(),e.classList.remove(\`rubbing\`),r()}function D(){u.fill(0),s?.reset(),C=0,a.fillStyle=\`#000\`,a.fillRect(0,0,512,512),o.rev++,r()}w.onclick=()=>{m?E():(m=!0,w.textContent=\`完了\`,w.setAttribute(\`aria-pressed\`,\`true\`),T.hidden=!1,e.classList.add(\`rubbing\`),s??=I(e),s.rest(),r())},T.onclick=D;for(let t of[\`pointerdown\`,\`pointermove\`,\`pointerup\`,\`pointercancel\`,\`lostpointercapture\`])e.addEventListener(t,i=>{if(!m||i.target.closest(\`button,.galleryDock,.gallerySurfaces,select,input\`)||(i.stopImmediatePropagation(),t===\`pointerdown\`&&_===-1&&(_=i.pointerId,S=performance.now(),C=0,e.setPointerCapture(_),H.unlock()),_===-1&&t===\`pointermove\`&&i.pointerType===\`mouse\`&&s?.move(i.clientX,i.clientY,!1),i.pointerId!==_))return;if(t!==\`pointerdown\`&&t!==\`pointermove\`){_=-1,y=null,s?.hide();return}if(s?.move(i.clientX,i.clientY,!0),c&&!o.mark)return;let l=n.pickClient(i.clientX,i.clientY);if(!l){y=null;return}let[u,d]=l.map(e=>512*e),[h,g]=y??[u+.01,d],v=Math.hypot(u-h,d-g),x=performance.now(),w=Math.min(1,v/(x-S+8));if(y&&v<1.4)return;a.lineCap=\`round\`,a.beginPath(),a.moveTo(h,g),a.lineTo(u,d),a.strokeStyle=\`rgba(255,255,255,.39)\`,a.lineWidth=52,a.stroke(),a.strokeStyle=\`#fff\`,a.lineWidth=43,a.stroke(),a.fillStyle=\`rgba(255,255,255,.74)\`;for(let e=0;e<Math.min(96,15+v);e++){let t=e*2.4,n=Math.random(),r=22+7*Math.random();a.fillRect(h+(u-h)*n+Math.sin(t)*r,g+(d-g)*n+Math.cos(t)*r,1+Math.random()*2,1.5)}let T=\`\`,E=Math.max(1,Math.ceil(v/8));for(let e=1;e<=E;e++)T=p(h+(u-h)*e/E,g+(d-g)*e/E)||T;y=[u,d],S=x,o.rev++,r(),T&&(C+=v,C>10&&x-b>71&&(b=x,C=0,s?.chip(i.clientX,i.clientY,T,f()),H.play(\`scrape\`,.058+.066*w,.94+.26*w,(u/512-.5)*.48),H.pulse(3)))},!0);return{setMark:d,show(t,n){d(n.scratchPad?n.scratchArt:\`\`);let i=e.querySelector(\`.galleryFloor .frostPane\`);if(i&&(i.hidden=!0),E(),g=t&&n.scratchPad,x=void 0,!t){n.scratchPad&&D();return}let a=e.querySelector(\`.galleryTools\`);if(!a)return;let o=a.querySelector(\`button\`);if(a.append(w,T),w.hidden=!g,o.hidden=g,o.dataset.name=n.second?\`めくる\`:\`はがす\`,o.lastChild.textContent=o.dataset.name,o.setAttribute(\`aria-label\`,n.second?\`ダブルシールをめくる\`:\`台紙からはがす\`),g&&D(),n.second){let t=new Image;t.onload=()=>{e.classList.contains(\`viewing\`)&&n.second===t.src&&(x=t,r())},t.src=n.second}},frost(t,r){let i=e.querySelector(\`.galleryFloor .frostPane\`);if(!i)return;if(t==null||!i.closest(\`.real\`)){i.hidden=!0;return}let a=e.querySelector(\`#view\`),o=Array.from({length:48},(e,t)=>{let r=t%12/12,[i,a]=[[r,0],[1,r],[1-r,1],[0,1-r]][t/12|0];return n.uvToPixel(i,a)});o.some(e=>!e)?i.hidden=!0:(i.style.clipPath=\`polygon(\`+o.map(e=>(e[0]/a.width*100).toFixed(2)+\`% \`+(100-e[1]/a.height*100).toFixed(2)+\`%\`).join(\`,\`)+\`)\`,i.style.opacity=String((.7+.003*t)*r/100),i.hidden=!1)},get second(){return x},get locked(){return m},get rub(){return o.mark||g&&!c?o:void 0},start(t){t?e.querySelector(\`.galleryTools button\`)?.click():g&&w.click()}}}var at=[1,0,0,0,1,0,0,0,1],ot=(e,t)=>[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]],st=(e,t)=>[e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]],ct=(e,t)=>{let n=Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[r*3]*t[i]+e[r*3+1]*t[3+i]+e[r*3+2]*t[6+i];return n},lt=e=>[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]],ut=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],dt=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],X=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],ft=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function pt(e){let t=Math.hypot(e[0],e[1],e[2]),n=t<1e-8?1:Math.sin(t)/t,r=t<1e-8?.5:(1-Math.cos(t))/(t*t),[i,a,o]=e;return[1-r*(a*a+o*o),r*i*a-n*o,r*i*o+n*a,r*i*a+n*o,1-r*(i*i+o*o),r*a*o-n*i,r*i*o-n*a,r*a*o+n*i,1-r*(i*i+a*a)]}var mt=e=>[(e[7]-e[5])/2,(e[2]-e[6])/2,(e[3]-e[1])/2];function ht(e,t){let[n,r,i,a]=e,o=[1-2*(i*i+a*a),2*(r*i-n*a),2*(r*a+n*i),2*(r*i+n*a),1-2*(r*r+a*a),2*(i*a-n*r),2*(r*a-n*i),2*(i*a+n*r),1-2*(r*r+i*i)],s=-t*Math.PI/180,c=Math.cos(s),l=Math.sin(s);return ct([1,0,0,0,0,1,0,-1,0],ct(o,[c,-l,0,l,c,0,0,0,1]))}var gt=(e,t,n)=>[(t-e.cx)/e.f,-(n-e.cy)/e.f,-1];function _t(e,t,n){let r=st(t.R,X(n,t.C,-1)),i=-r[2];return i<.02?null:[e.cx+e.f*r[0]/i,e.cy-e.f*r[1]/i]}function vt(e,t,n,r,i,a=6){let o=ot(t.R,gt(e,r,i)),s=ut(o,n.n);if(s>-.08)return null;let c=ut(X(n.p,t.C,-1),n.n)/s;return c>.02&&c<a?X(t.C,o,c):null}function yt(e,t,n=\`auto\`){let r=ft(t),i=n===\`auto\`?r[1]<-.5?\`floor\`:\`wall\`:n,a=ot(e.R,[0,0,-1]),o=ot(e.R,[0,1,0]),s=Math.hypot(a[0],a[2])>.3?[a[0],0,a[2]]:[o[0],0,o[2]];Math.hypot(s[0],s[2])<.001&&(s=[0,0,-1]),s=ft(s);let c=r;i===\`floor\`&&c[1]>-.2&&(c=ft([r[0],-.2,r[2]])),i===\`wall\`&&ut(c,s)<.2&&(c=ft(X(c,s,.2-ut(c,s))));let l=X(e.C,c),u=i===\`floor\`?[0,1,0]:[-s[0],0,-s[2]],d=i===\`floor\`?s:[0,1,0];return{kind:i,plane:{n:u,p:l},axes:[dt(d,u),d,u]}}var bt=class{log=[];err=new Float64Array(13);turned=0;lag=70;push(e,t){this.log.push({t:e,R:t}),this.log.length>60&&this.log.shift()}get last(){return this.log[this.log.length-1]?.R??null}at(e){let t=this.log;if(!t.length)return null;let n=t.length-1;for(;n>0&&t[n].t>e;)n--;let r=t[n],i=t[n+1];if(!i||e<=r.t)return r.R;let a=mt(ct(lt(r.R),i.R)),o=Math.min(1,(e-r.t)/Math.max(1,i.t-r.t));return ct(r.R,pt([a[0]*o,a[1]*o,a[2]*o]))}now(e){return this.at(e-this.lag)}learn(e,t,n,r){let i=mt(ct(lt(t),r)),a=Math.hypot(...i);if(a<.004||n-e>120)return;for(let t=0;t<this.err.length;t++){let r=this.at(e-t*15),a=this.at(n-t*15);if(!r||!a)return;let o=mt(ct(lt(r),a));this.err[t]=this.err[t]*.985+Math.hypot(o[0]-i[0],o[1]-i[1],o[2]-i[2])**2}if(this.turned+=a,this.turned<.5)return;let o=0;for(let e=1;e<this.err.length;e++)this.err[e]<this.err[o]&&(o=e);this.lag+=(o*15-this.lag)*.1}};function xt(e,t=4){let n=[e];for(let e=1;e<t;e++){let t=n[e-1],r=t.w>>1,i=t.h>>1,a=new Float32Array(r*i);for(let e=0;e<i;e++)for(let n=0;n<r;n++){let i=e*2*t.w+n*2;a[e*r+n]=(t.d[i]+t.d[i+1]+t.d[i+t.w]+t.d[i+t.w+1])*.25}n.push({w:r,h:i,d:a})}return n}function St(e,t,n,r){let i=1/(1<<t),a=e[t],o=(n+.5)*i-.5,s=(r+.5)*i-.5;o=o<0?0:o>a.w-1.001?a.w-1.001:o,s=s<0?0:s>a.h-1.001?a.h-1.001:s;let c=o|0,l=s|0,u=o-c,d=s-l,f=l*a.w+c;return(a.d[f]*(1-u)+a.d[f+1]*u)*(1-d)+(a.d[f+a.w]*(1-u)+a.d[f+a.w+1]*u)*d}function Ct(e,t,n,r=[]){let{w:i,h:a,d:o}=e,s=Math.max(n*1.4,18),c=new Float32Array(i*a),l=new Float32Array(i*a),u=new Float32Array(i*a);for(let e=1;e<a-1;e++)for(let t=1;t<i-1;t++){let n=e*i+t,r=(o[n+1]-o[n-1])/2,a=(o[n+i]-o[n-i])/2;c[n]=r*r,l[n]=r*a,u[n]=a*a}let d=[];for(let e=12;e<a-12;e+=2)for(let t=12;t<i-12;t+=2){let n=0,r=0,a=0;for(let o=-3;o<=3;o++)for(let s=-3;s<=3;s++){let d=(e+o)*i+t+s;n+=c[d],r+=l[d],a+=u[d]}let o=(n+a)/2-Math.sqrt(((n-a)/2)**2+r*r);o>10&&d.push({x:t,y:e,s:o,k:Math.floor(t/s)+1e3*Math.floor(e/s)})}d.sort((e,t)=>t.s-e.s);let f=[],p=new Map;for(let e of[1,3])for(let i of d){if(f.length>=t)break;if((p.get(i.k)??0)>=e)continue;let a=([e,t])=>(e-i.x)**2+(t-i.y)**2>=n*n;r.every(a)&&f.every(a)&&(f.push([i.x,i.y]),p.set(i.k,(p.get(i.k)??0)+1))}return f}var wt=7,Tt=20,Et=1681,Dt=new Float32Array(Et),Ot=new Float32Array(Et),kt=new Float32Array(Et),At=new Float32Array(1849);function jt(e,t,n,r,i,a,o,s=wt){let c=(2*s+1)**2,l=s>wt,u=Math.sqrt(Math.abs(r[0]*r[3]-r[1]*r[2]));if(!(u>.2&&u<5))return null;let{w:d,h:f}=i[0];for(let p=Math.min(2,i.length-1);p>=0;p--){let m=1<<p,h=Math.max(0,Math.min(e.length-1,Math.round(Math.log2(u*m)))),g=2*s+3;for(let i=0;i<g;i++)for(let a=0;a<g;a++){let o=(a-s-1)*m,c=(i-s-1)*m;At[i*g+a]=St(e,h,t+r[0]*o+r[1]*c,n+r[2]*o+r[3]*c)}let _=0,v=0;for(let e=0;e<=2*s;e++)for(let t=0;t<=2*s;t++,v++){let n=(e+1)*g+t+1;Dt[v]=At[n],Ot[v]=(At[n+1]-At[n-1])/2,kt[v]=(At[n+g]-At[n-g])/2,_+=Dt[v]}_/=c;let y=0,b=0,x=0,S=0;for(let e=0;e<c;e++)Dt[e]-=_,y+=Dt[e]*Dt[e],b+=Ot[e]*Ot[e],x+=Ot[e]*kt[e],S+=kt[e]*kt[e];let C=b*S-x*x;if(C<.001*c||y<c*1.2){if(p===0)return null;continue}let w=Math.sqrt(y),T=0;for(let e=0;e<10;e++){if(a<5||o<5||a>d-6||o>f-6)return null;let e=0,t=0,n=0,r=0,l=0;v=0;for(let t=-s;t<=s;t++)for(let n=-s;n<=s;n++,v++){let r=St(i,p,a+n*m,o+t*m);At[v]=r,e+=r}e/=c;for(let t=0;t<c;t++)At[t]-=e,r+=At[t]*At[t],l+=At[t]*Dt[t];let u=w/Math.sqrt(r+1e-6);T=l/(w*Math.sqrt(r+1e-6));for(let e=0;e<c;e++){let r=At[e]*u-Dt[e];t+=r*Ot[e],n+=r*kt[e]}let h=-(S*t-x*n)/C,g=-(b*n-x*t)/C;if(a+=Math.max(-3,Math.min(3,h))*m,o+=Math.max(-3,Math.min(3,g))*m,Math.abs(h)+Math.abs(g)<.03)break}if(p===0){let e=c*Math.min(1,2*(b+S)/2/y),t=(l?5:4)/Math.sqrt(Math.max(4,e)),n=l?y/c<30?.14:.45:Math.max(.35,Math.min(.75,.85*(y/c-3)/(y/c)));if(T<Math.max(n,Math.min(.8,t)))return null}}return[a,o]}function Mt(e,t){let n=(n,r,i,a,o)=>{let s=e[n],c=t[n],{w:l,h:u}=s,d={x:r,y:i,s:-1,s0:-1};for(let e=i-o;e<=i+o;e++)for(let t=r-a;t<=r+a;t++){let n=Math.max(0,-t),r=Math.min(l,l-t),i=Math.max(0,-e),a=Math.min(u,u-e),o=(r-n)*(a-i);if(r-n<l*.45||a-i<u*.45)continue;let f=0,p=0,m=0,h=0,g=0;for(let o=i;o<a;o++)for(let i=n,a=o*l+n,u=(o+e)*l+n+t;i<r;i++,a++,u++){let e=s.d[a],t=c.d[u];f+=e,p+=t,m+=e*e,h+=t*t,g+=e*t}let _=m-f*f/o,v=h-p*p/o,y=_>o&&v>o?(g-f*p/o)/Math.sqrt(_*v):-1;t===0&&e===0&&(d.s0=y),y>d.s&&(d={x:t,y:e,s:y,s0:d.s0})}return d},r=Math.min(3,e.length-1),i=e[r].w,a=e[r].h,o=n(r,0,0,Math.floor(i*.5),Math.floor(a*.4));if(o.s<.6)return null;let s=n(r-1,o.x*2,o.y*2,2,2),c=1<<r-1;return[s.x*c,s.y*c,o.s]}var Nt=64;function Pt(e,t,n,r,i){let a=2.2*(1<<t),o=Math.cos(i),s=Math.sin(i),c=new Float32Array(Nt),l=5*a;if(n<l||r<l||n>e[0].w-l||r>e[0].h-l)return null;let u=0;for(let i=0,l=0;i<8;i++)for(let d=0;d<8;d++,l++){let f=(d-3.5)*a,p=(i-3.5)*a;c[l]=St(e,t+1<e.length?t+1:t,n+o*f-s*p,r+s*f+o*p),u+=c[l]}u/=Nt;let d=0;for(let e=0;e<Nt;e++)c[e]-=u,d+=c[e]*c[e];if(d<384)return null;d=1/Math.sqrt(d);for(let e=0;e<Nt;e++)c[e]*=d;return c}var Ft=e=>{let t=st(e,[0,1,0]);return Math.hypot(t[0],t[1])<.2?0:Math.atan2(t[0],t[1])},It=Math.PI/180,Lt=4,Rt=9,zt=110,Bt=12,Vt=class{pose;plane;k;kfs=[];gyro;yaw=0;vel=[0,0,0];sinceKf=0;lost=0;prev=null;tick=0;seen=[];constructor(e,t,n,r,i){this.k=e,this.plane=t,this.pose=n,this.gyro=i,this.addKey(xt(r),i,[])}world(e){return this.yaw?ct(pt([0,this.yaw,0]),e):e}place(e){e.P=X(e.kf.pose.C,ot(e.kf.pose.R,gt(this.k,e.x,e.y)),1/e.rho)}addKey(e,t,n,r=!1){let i=e[0],a=Math.max(9,Math.hypot(i.w,i.h)/36),o={pyr:e,pose:this.pose,gyro:t?this.world(t):null,marks:[],feats:null,temp:r};for(let e of n)e.m.obs.set(o,[e.u,e.v]);let s=n.map(e=>-st(this.pose.R,X(e.m.P,this.pose.C,-1))[2]).filter(e=>e>.05).sort((e,t)=>e-t),c=s.length?s[s.length>>1]:1,l=Math.max(0,90-n.length);for(let[e,t]of Ct(i,l,a,n.map(e=>[e.u,e.v]))){let n=vt(this.k,this.pose,this.plane,e,t,5),r=n?-st(this.pose.R,X(n,this.pose.C,-1))[2]:0,i=r>.05?1/r:0,a=i||1/c,s={kf:o,x:e,y:t,rho:a,rho0:i,sr:a*(this.kfs.length?.25:.12),P:[0,0,0],obs:new Map,bad:0,hits:0};this.place(s),o.marks.push(s)}if(this.kfs.length>=Bt){let[e]=this.kfs.splice(1,1);for(let t of this.kfs)for(let n of t.marks)n.obs.delete(e)}this.kfs.push(o),this.sinceKf=0}update(e,t){let n=this.k,r=xt(e);this.sinceKf++,this.tick++;let i=t&&this.gyro?ct(lt(this.gyro),t):at;t&&(this.gyro=t);let a={R:ct(this.pose.R,i),C:X(this.pose.C,this.vel,.7)},o=this.measure(r,a,t),s=null;if(!o.sol&&this.prev&&this.lost<8){let e=this.coarse(r,a);if(e){let n=this.measure(r,e.pose,t);n.sol?(o=n,a=e.pose):e.score>.85&&(s=e.pose.C)}}let c=this.kfs.some(e=>e.temp),l=!!o.sol&&o.sol.inliers<30&&this.tick%5==0;if(!o.sol&&(this.lost<2||this.tick%2==0)||c&&this.tick%8==0||l){let e=this.recall(r,a)??(o.sol?null:this.rough(r,a));if(e){let n=this.measure(r,e,t,!0);n.sol&&(!l||n.sol.inliers>o.sol.inliers*1.4)&&(o=n,a=e,this.vel=[0,0,0],c&&(this.kfs=this.kfs.filter(e=>!e.temp)))}}let u=this.lost>0||o.jumped,d=\`weak\`,f=0;this.seen=[];let{obs:p,miss:m,sol:h}=o;if(h){let e=X(h.pose.C,this.pose.C,-1);this.vel=u?[0,0,0]:X([this.vel[0]*.5,this.vel[1]*.5,this.vel[2]*.5],e,.5),this.lost=0,this.pose=h.pose,f=h.inliers,d=\`good\`;let i=[];for(let e of p){let t=_t(n,this.pose,e.m.P),r=t?Math.hypot(t[0]-e.u,t[1]-e.v):99;r<2.5?(e.m.bad=Math.max(0,e.m.bad-1),e.m.hits++,i.push(e)):e.m.bad+=.7,r<5&&this.seen.push({u:e.u,v:e.v,on:e.m.rho0>0&&Math.abs(e.m.rho/e.m.rho0-1)<.08})}if(p.length>m.length)for(let e of m)e.bad+=.5;if(t){let e=ct(this.pose.R,lt(this.world(t)));this.yaw+=.02*Math.max(-.1,Math.min(.1,Math.atan2(e[2]-e[6],e[0]+e[8])))}let a=this.kfs[this.kfs.length-1],s=Math.hypot(...X(this.pose.C,a.pose.C,-1)),c=Math.hypot(...mt(ct(lt(a.pose.R),this.pose.R))),l=t?Lt:Rt;i.length>=l&&(this.sinceKf>5&&(s>.09||c>14*It)||i.length<25&&this.sinceKf>(o.visible<30?1:8))&&(this.addKey(r,t,p.filter(e=>{let t=_t(n,this.pose,e.m.P);return!!t&&Math.hypot(t[0]-e.u,t[1]-e.v)<14}),a.temp),this.bundle(),this.pose=this.kfs[this.kfs.length-1].pose)}else{let e=ct(this.pose.R,i);if(t&&this.lost>5){let n=mt(ct(lt(e),this.world(t)));e=Ht(ct(e,pt([n[0]*.05,n[1]*.05,n[2]*.05])))}this.pose={R:e,C:s??this.pose.C},this.vel=[0,0,0],this.lost++,this.lost>30&&this.lost%10==0&&p.length<5&&(this.addKey(r,t,[],!0),this.lost=9)}return this.prev={pyr:r,pose:this.pose,good:d===\`good\`},{pose:this.pose,inliers:f,state:d}}coarse(e,t){let n=this.k,r=this.prev,i=Mt(r.pyr,e);if(!i)return null;let a=e[0],o=a.w/2-i[0]/2,s=a.h/2-i[1]/2,c=vt(n,r.pose,this.plane,o,s,8),l=c&&_t(n,t,c);if(!c||!l)return null;let u=i[0]-(l[0]-o),d=i[1]-(l[1]-s);if(Math.hypot(u,d)<5)return null;let f=-st(t.R,X(c,t.C,-1))[2];return{pose:{R:t.R,C:X(t.C,ot(t.R,[-u*f/n.f,d*f/n.f,0]))},score:i[2]}}measure(e,t,n,r=!1){let i=this.k,a=e[0],o=[];for(let e of this.kfs)for(let n of e.marks){if(n.bad>=8){r||(n.bad-=.1);continue}let e=_t(i,t,n.P);e&&e[0]>6&&e[1]>6&&e[0]<a.w-7&&e[1]<a.h-7&&o.push({m:n,q:e})}o.sort((e,t)=>e.m.bad-Math.min(6,e.m.hits)*.5-(t.m.bad-Math.min(6,t.m.hits)*.5));let s=[],c=[];for(let{m:n,q:r}of o.slice(0,zt)){let i=this.warp(n,t,r,n.kf.pose,n.x,n.y),a=i&&jt(n.kf.pyr,n.x,n.y,i,e,r[0],r[1]);a?s.push({m:n,u:a[0],v:a[1]}):c.push(n)}let l=n?Lt:Rt,u=()=>{if(s.length<l)return null;let e=this.solve(s,t,n),i=r||this.lost>0?Math.max(l+3,s.length*.55):Math.max(l,s.length*(s.length<12?.6:.35));return e&&e.inliers>=i?e:null},d=s.length>=14?u():null,f=this.prev;if(!d&&f&&f.good&&!r){let n=new Set(c);for(let{m:r,q:c}of o.slice(0,zt)){if(!n.has(r))continue;let o=_t(i,f.pose,r.P);if(!o||o[0]<8||o[1]<8||o[0]>a.w-9||o[1]>a.h-9)continue;let l=this.warp(r,t,c,f.pose,o[0],o[1]),u=l&&jt(f.pyr,o[0],o[1],l,e,c[0],c[1]);u&&s.push({m:r,u:u[0],v:u[1]})}d=s.length>=10?u():null}if(!d){let n=s.map(e=>[e.u,e.v]),r=(Math.hypot(a.w,a.h)/12)**2,i=0;for(let{m:c,q:l}of o){if(i>=24)break;if(l[0]<Tt||l[1]<Tt||l[0]>a.w-Tt||l[1]>a.h-Tt||n.some(e=>(e[0]-l[0])**2+(e[1]-l[1])**2<r))continue;n.push(l),i++;let o=this.warp(c,t,l,c.kf.pose,c.x,c.y),u=o&&jt(c.kf.pyr,c.x,c.y,o,e,l[0],l[1],Tt);u&&s.push({m:c,u:u[0],v:u[1]})}d=u()}return{obs:s,miss:c,sol:d,visible:o.length,jumped:r}}recall(e,t){let n=this.k,r=e[0],i=[];for(let e of this.kfs)if(!e.temp){if(!e.feats){let t=Ft(e.pose.R);e.feats=[];for(let n of e.marks)for(let r of[0,1,2]){let i=Pt(e.pyr,r,n.x,n.y,t);i&&e.feats.push({m:n,v:i})}}for(let t of e.feats)i.push(t)}if(i.length<20)return null;let a=Ft(t.R),o=[];for(let[s,c]of Ct(r,110,8))for(let r of[0,1]){let l=Pt(e,r,s,c,a);if(!l)continue;let u=-1,d=-1,f=null;for(let e of i){let t=0;for(let n=0;n<Nt;n++)t+=l[n]*e.v[n];t>u?(f&&Math.hypot(...X(f.m.P,e.m.P,-1))>.05&&(d=u),u=t,f=e):t>d&&f&&Math.hypot(...X(f.m.P,e.m.P,-1))>.05&&(d=t)}f&&u>.8&&1-u<.8*(1-d)&&o.push({P:f.m.P,x:s,y:c,d:ot(t.R,gt(n,s,c))})}if(o.length<6)return null;let s={n:0,C:t.C},c=Math.min(400,o.length*(o.length-1));for(let e=0;e<c;e++){let r=o[e*7%o.length],i=o[(e*13+1+Math.floor(e/o.length))%o.length];if(r===i||Math.hypot(r.x-i.x,r.y-i.y)<12)continue;let a=X(r.P,i.P,-1),c=ut(r.d,r.d),l=ut(i.d,i.d),u=ut(r.d,i.d),d=c*l-u*u;if(d<1e-5)continue;let f=ut(a,r.d),p=ut(a,i.d),m=(l*f-u*p)/d,h=(u*f-c*p)/d;if(!(m>.05&&h>.05))continue;let g=X(r.P,r.d,-m),_=X(i.P,i.d,-h);if(Math.hypot(...X(g,_,-1))>.15)continue;let v=X([g[0]/2,g[1]/2,g[2]/2],_,.5),y=0;for(let e of o){let r=_t(n,{R:t.R,C:v},e.P);r&&Math.hypot(r[0]-e.x,r[1]-e.y)<12&&y++}y>s.n&&(s={n:y,C:v})}return s.n>=Math.max(5,o.length*.2)?{R:t.R,C:s.C}:null}rough(e,t){if(this.lost%3!=1)return null;let n=this.relocate(e,t.R);return n?{R:t.R,C:n}:null}warp(e,t,n,r,i,a){let o=this.k,s=e.rho0>0&&Math.abs(e.rho/e.rho0-1)<.08?{n:this.plane.n,p:e.P}:{n:ot(e.kf.pose.R,[0,0,1]),p:e.P},c=vt(o,t,s,n[0]+4,n[1],12),l=vt(o,t,s,n[0],n[1]+4,12);if(!c||!l)return null;let u=_t(o,r,c),d=_t(o,r,l);return u&&d?[(u[0]-i)/4,(d[0]-i)/4,(u[1]-a)/4,(d[1]-a)/4]:null}bundle(){let e=this.k,t=this.kfs,n=t.length,r=6*(n-1),i=new Map(t.map((e,t)=>[e,t]));if(n<2)return;let a=t.flatMap(e=>e.marks).filter(e=>e.obs.size>0),o=t.map(e=>e.pose),s=a.map(e=>[e.rho,e.sr]);for(let s=0;s<8;s++){let c=new Float64Array(r*r),l=new Float64Array(r),u=[],d=s<4?14:5;for(let t of a){let n=i.get(t.kf),a=t.kf.pose.R,o=gt(e,t.x,t.y),s=ot(a,o),f=new Float64Array(r),p=1/(.6*t.rho)**2*.02,m=0;if(t.rho0>0){let e=(t.rho/t.rho0-1)/.16;if(Math.abs(e)<1){let n=(1-e*e)**2/(.03*t.rho0)**2;p+=n,m+=n*(t.rho-t.rho0)}}for(let[u,[h,g]]of t.obs){let _=i.get(u);if(_===void 0)continue;let v=u.pose.R,y=st(v,X(X(t.kf.pose.C,s,1/t.rho),u.pose.C,-1)),b=-y[2];if(b<.03)continue;let x=e.cx+e.f*y[0]/b-h,S=e.cy-e.f*y[1]/b-g,C=Math.hypot(x,S)/d;if(C>=1)continue;let w=(1-C*C)**2/.6,T=t=>e.f*t[0]/b+e.f*y[0]*t[2]/(b*b),E=t=>-(e.f*t[1])/b-e.f*y[1]*t[2]/(b*b),D=[],O=[],k=[],A=(e,t)=>{D.push(e),O.push(T(t)),k.push(E(t))};if(_>0){let e=6*(_-1);A(e,[0,y[2],-y[1]]),A(e+1,[-y[2],0,y[0]]),A(e+2,[y[1],-y[0],0]),A(e+3,[-1,0,0]),A(e+4,[0,-1,0]),A(e+5,[0,0,-1])}if(n>0){let e=6*(n-1),r=ct(lt(v),a);[[1,0,0],[0,1,0],[0,0,1]].forEach((n,i)=>{let a=ot(r,dt(n,o));A(e+i,[a[0]/t.rho,a[1]/t.rho,a[2]/t.rho]),A(e+3+i,ot(r,n))})}let j=st(v,s),M=[-j[0]/(t.rho*t.rho),-j[1]/(t.rho*t.rho),-j[2]/(t.rho*t.rho)],N=T(M),P=E(M);p+=w*(N*N+P*P),m+=w*(N*x+P*S);for(let e=0;e<D.length;e++){let t=D[e],n=w*O[e],i=w*k[e];l[t]+=n*x+i*S,f[t]+=n*N+i*P;for(let e=0;e<D.length;e++)c[t*r+D[e]]+=n*O[e]+i*k[e]}}for(let e=0;e<r;e++){if(!f[e])continue;let t=f[e]/p;l[e]-=t*m;for(let n=0;n<r;n++)f[n]&&(c[e*r+n]-=t*f[n])}u.push({m:t,h:f,br:m,hr:p})}for(let e=1;e<n;e++){let n=6*(e-1),i=t[e];if(i.gyro){let e=mt(ct(lt(i.gyro),i.pose.R)),t=1/(1.5*It)**2;for(let i=0;i<3;i++)c[(n+i)*r+n+i]+=t,l[n+i]+=t*e[i]}for(let e=0;e<6;e++)c[(n+e)*r+n+e]*=1.001;let a=st(i.pose.R,X(i.pose.C,o[e].C,-1)),s=1/.08**2;for(let e=0;e<3;e++)c[(n+3+e)*r+n+3+e]+=s,l[n+3+e]+=s*a[e]}for(let e=0;e<r;e++)l[e]=-l[e];let f=Ut(c,l,r);if(!f)return;let p=0;for(let e=1;e<n;e++){let n=6*(e-1),r=t[e].pose,i=Ht(ct(r.R,pt([f[n],f[n+1],f[n+2]])));t[e].pose={R:i,C:X(r.C,ot(r.R,[f[n+3],f[n+4],f[n+5]]))};for(let e=0;e<6;e++)p=Math.max(p,Math.abs(f[n+e]))}for(let{m:e,h:t,br:n,hr:i}of u){let a=n;for(let e=0;e<r;e++)t[e]&&(a+=t[e]*f[e]);e.rho=Math.max(.12,Math.min(8,e.rho-Math.max(-.35*e.rho,Math.min(.35*e.rho,a/i)))),e.sr=Math.min(.5*e.rho,1/Math.sqrt(i))}if(p<1e-4)break}t.some((e,t)=>Math.hypot(...X(e.pose.C,o[t].C,-1))>.35)&&(t.forEach((e,t)=>{e.pose=o[t]}),a.forEach((e,t)=>{[e.rho,e.sr]=s[t]}));for(let e of t)for(let t of e.marks)this.place(t);for(let n of t)n.marks=n.marks.filter(t=>{if(!t.obs.size)return!0;let n=0,r=0;for(let[a,[o,s]]of t.obs){if(!i.has(a))continue;n++;let c=_t(e,a.pose,t.P);(!c||Math.hypot(c[0]-o,c[1]-s)>4)&&r++}return r*2<=n})}relocate(e,t){let n=this.k,r=e[0],i=e.length-1,a=this.plane.n,o=ft(Math.abs(a[1])>.9?dt([0,0,1],a):dt([0,1,0],a)),s=dt(a,o),c=r.h>500||r.w>500?22:16,l=[];for(let a=12;a<r.h-8;a+=c)for(let o=12;o<r.w-8;o+=c)l.push({d:ot(t,gt(n,o,a)),v:St(e,i,o,a)});let u=null;for(let e of this.kfs.length>1?[this.kfs[0],this.kfs[this.kfs.length-1]]:this.kfs){let t=t=>{let o=ut(X(this.plane.p,t,-1),a),s=0,c=0,u=0,d=0,f=0,p=0;for(let m of l){let l=ut(m.d,a);if(l>-.08)continue;let h=o/l;if(!(h>.05&&h<6))continue;let g=_t(n,e.pose,X(t,m.d,h));if(!g||g[0]<2||g[1]<2||g[0]>r.w-3||g[1]>r.h-3)continue;let _=St(e.pyr,i,g[0],g[1]);s++,c+=m.v,u+=_,d+=m.v*m.v,f+=_*_,p+=m.v*_}if(s<l.length*.3||s<40)return-1;let m=d-c*c/s,h=f-u*u/s;return m<s*2||h<s*2?-1:(p-c*u/s)/Math.sqrt(m*h)},c=this.pose.C,d=ut(X(c,this.plane.p,-1),a),f={s:-1,C:c},p=e=>{let n=t(e);n>f.s&&(f={s:n,C:e})};for(let e of[.75,1,1.3])for(let t=-6;t<=6;t++)for(let n=-6;n<=6;n++)p(X(X(X(c,a,d*(e-1)),o,t*.1),s,n*.1));for(let e=.06;e>.006;e/=2)for(let t=0;t<4;t++){let t=f.C;for(let n of[o,s,a])p(X(t,n,e)),p(X(t,n,-e));if(f.C===t)break}(!u||f.s>u.s)&&(u=f)}return u&&u.s>.6?u.C:null}solve(e,t,n){let r=this.k,i=t.R,a=t.C,o=n?1/It:1/(6*It),s=1/(1.5*It),c=1/(2*It),l=1/(e.length<16?.1:.15),u=n?this.world(n):null,d=u?st(u,[0,1,0]):null,f=e.map(({m:e})=>{let n=_t(r,t,e.P),i=_t(r,t,X(e.kf.pose.C,ot(e.kf.pose.R,gt(r,e.x,e.y)),1/Math.max(.1,e.rho-e.sr)));return n&&i?Math.min(30,Math.hypot(n[0]-i[0],n[1]-i[1])):30}),p=0;for(let n=0;n<8;n++){let m=new Float64Array(36),h=new Float64Array(6),g=(e,t,n)=>{for(let r=0;r<6;r++){let i=e[r]*n;if(i){h[r]-=i*t;for(let t=0;t<6;t++)m[r*6+t]+=i*e[t]}}};p=0;let _=n<3?6:2.5;for(let t=0;t<e.length;t++){let n=e[t],o=st(i,X(n.m.P,a,-1)),s=-o[2];if(s<.02)continue;let c=r.cx+r.f*o[0]/s-n.u,l=r.cy-r.f*o[1]/s-n.v,u=Math.hypot(c,l);u<2.5&&p++;let d=u/(_*2);if(d>=1)continue;let m=(1-d*d)**2/(.25+.25*f[t]*f[t]),h=(e,t,n)=>[r.f*e/s+r.f*o[0]*n/(s*s),-(r.f*t)/s-r.f*o[1]*n/(s*s)],v=[],y=[];for(let e of[[0,o[2],-o[1]],[-o[2],0,o[0]],[o[1],-o[0],0],[-1,0,0],[0,-1,0],[0,0,-1]]){let[t,n]=h(e[0],e[1],e[2]);v.push(t),y.push(n)}g(v,c,m),g(y,l,m)}let v=mt(ct(lt(t.R),i));for(let e=0;e<3;e++){let t=[0,0,0,0,0,0];t[e]=1,g(t,v[e],o*o)}if(u){let e=mt(ct(lt(u),i));for(let t=0;t<3;t++){let n=[0,0,0,0,0,0];n[t]=1,g(n,e[t],c*c)}}let y=st(i,X(a,t.C,-1));for(let e=0;e<3;e++){let t=[0,0,0,0,0,0];t[3+e]=1,g(t,y[e],l*l)}if(d){let e=st(i,[0,1,0]);g([0,-e[2],e[1],0,0,0],e[0]-d[0],s*s),g([e[2],0,-e[0],0,0,0],e[1]-d[1],s*s),g([-e[1],e[0],0,0,0,0],e[2]-d[2],s*s)}let b=Ut(m,h,6);if(!b)return null;if(i=ct(i,pt([b[0],b[1],b[2]])),a=X(a,ot(i,[b[3],b[4],b[5]])),Math.abs(b[0])+Math.abs(b[1])+Math.abs(b[2])+Math.abs(b[3])+Math.abs(b[4])+Math.abs(b[5])<1e-6)break}return!(ut(X(a,this.plane.p,-1),this.plane.n)>.02)||Math.hypot(...X(a,t.C,-1))>.35?null:{pose:{R:Ht(i),C:a},inliers:p}}};function Ht(e){let t=ft([e[0],e[3],e[6]]),n=[e[1],e[4],e[7]];n=ft(X(n,t,-ut(t,n)));let r=dt(t,n);return[t[0],n[0],r[0],t[1],n[1],r[1],t[2],n[2],r[2]]}function Ut(e,t,n){let r=new Float64Array(n*n);for(let t=0;t<n;t++)for(let i=0;i<=t;i++){let a=e[t*n+i];for(let e=0;e<i;e++)a-=r[t*n+e]*r[i*n+e];if(t===i){if(a<=1e-12)return null;r[t*n+t]=Math.sqrt(a)}else r[t*n+i]=a/r[i*n+i]}let i=new Float64Array(n);for(let e=0;e<n;e++){let a=t[e];for(let t=0;t<e;t++)a-=r[e*n+t]*i[t];i[e]=a/r[e*n+e]}for(let e=n-1;e>=0;e--){let t=i[e];for(let a=e+1;a<n;a++)t-=r[a*n+e]*i[a];i[e]=t/r[e*n+e]}return i}var Wt=25,Gt=12,Kt=10,qt=.004,Jt=Float32Array.from({length:256},(e,t)=>(t/255)**2.2),Yt=(e,t,n)=>Math.max(t,Math.min(n,e)),Xt=(e,t,n)=>{let r=Yt((n-e)/(t-e),0,1);return r*r*(3-2*r)},Zt=(e,t)=>{let n=Float32Array.from(e).sort();return n.length?n[Math.round((n.length-1)*t)]:0};function Qt(e,t,n){let r=Math.max(1,Math.round(t/Kt)),i=Math.max(1,Math.round(n/Kt)),a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Uint16Array(a),f=Uint16Array.from({length:t},(e,n)=>Math.min(r-1,Math.floor(n*r/t)));for(let a=0,p=0;a<n;a++){let m=Math.min(i-1,Math.floor(a*i/n))*r;for(let n=0;n<t;n++,p+=4){let t=m+f[n],r=Jt[e[p]],i=Jt[e[p+1]],a=Jt[e[p+2]],h=.2126*r+.7152*i+.0722*a;o[t]+=h,l[t]+=h*h,s[t]+=r,c[t]+=a,u[t]+=r+i+a,d[t]++}}for(let e=0;e<a;e++){let t=1/(d[e]||1),n=o[e]*t,r=Math.max(0,l[e]*t-n*n),i=u[e]+1e-6;o[e]=n,l[e]=Math.sqrt(r)/(n+qt),s[e]/=i,c[e]/=i}return{w:r,h:i,d:o,r:s,b:c,fine:l}}function $t(e){let t=0;for(let n of e.d)t+=n;return Yt(Math.sqrt(Math.min(1,t/e.d.length/.16)*Math.min(1.1,Zt(e.d,.96)*1.15/.8)),.05,1)}function en(e,t,n,r){let i=Yt(n/Kt-.5,0,t.w-1),a=Yt(r/Kt-.5,0,t.h-1),o=Math.floor(i),s=Math.floor(a),c=Math.min(t.w-1,o+1),l=Math.min(t.h-1,s+1),u=i-o,d=a-s;return(e[s*t.w+o]*(1-u)+e[s*t.w+c]*u)*(1-d)+(e[l*t.w+o]*(1-u)+e[l*t.w+c]*u)*d}function tn(e,t,n){let r=new Float32Array(Wt);for(let i=0,a=0;i<5;i++)for(let o=0;o<5;o++,a++){let s=n((o+.5)/5,(i+.5)/5);if(!s)return null;r[a]=en(e,t,s[0],s[1])}return r}function nn(e,t){let n=tn(e.d,e,t),r=n&&tn(e.r,e,t),i=n&&tn(e.b,e,t),a=n&&tn(e.fine,e,t);if(!n||!r||!i||!a)return null;let o=n.map(e=>Math.log(e+qt)),s=0,c=0,l=0,u=0;for(let e=0;e<Wt;e++){let t=e%5-2,n=Math.floor(e/5)-2;s+=o[e]/Wt,c+=o[e]*t,l+=o[e]*n,u+=t*t}c=Yt(c/u,-.35,.35),l=Yt(l/u,-.35,.35);let d=Zt(r,.5),f=Zt(i,.5),p=Zt(r.map((e,t)=>Math.hypot(e-d,i[t]-f)),.8),m=(1-Xt(.1,.24,Zt(a,.5)))*(1-Xt(.02,.06,p)),h=[];for(let t=0;t<e.d.length;t++)Math.hypot(e.r[t]-d,e.b[t]-f)<.035&&h.push(e.d[t]);let g=Math.exp(s),_=h.length>e.d.length*.08?Zt(h,.8)+qt:g,v=$t(e)*Yt(Math.sqrt(g/_),.6,1),y=new Float32Array(Wt);for(let e=0;e<Wt;e++){let t=e%5-2,n=Math.floor(e/5)-2,r=c*t+l*n;y[e]=Yt(v*Math.exp(r+(o[e]-s-r)*m),.03,1)}let b=Math.hypot(c,l),x=b>1e-4?Math.min(1,b/.06)/b:0;return{grid:y,dark:[-c*x,-l*x]}}var rn=class{grid=new Float32Array(Wt).fill(1);dark=[0,0];base=null;seen=0;free(){this.base=null,this.seen=0}step(e,t,n){if(!n&&this.base&&this.free(),this.base){let n=tn(e.d,e,t);if(!n)return;for(let e=0;e<Wt;e++)this.near(e,Yt(this.base.T[e]*(n[e]+qt)/(this.base.L[e]+qt),.03,1),.3);return}let r=nn(e,t);if(!r)return;let i=this.seen++?.15:1;for(let e=0;e<Wt;e++)this.near(e,r.grid[e],i);if(this.dark[0]+=(r.dark[0]-this.dark[0])*i,this.dark[1]+=(r.dark[1]-this.dark[1])*i,n&&this.seen>12){let n=tn(e.d,e,t);n&&(this.base={L:n,T:this.grid.slice()})}}get mid(){return this.grid[Gt]}near(e,t,n){this.grid[e]+=(t-this.grid[e])*n}},an=Math.PI/180;function on(e,t,n){let r=t*an/2,i=n*an/2,a=e*an/2,o=Math.cos(r),s=Math.cos(i),c=Math.cos(a),l=Math.sin(r),u=Math.sin(i),d=Math.sin(a);return[o*s*c-l*u*d,l*s*c-o*u*d,o*u*c+l*s*d,o*s*d+l*u*c]}function sn(e,t){return[e[0]*t[0]-e[1]*t[1]-e[2]*t[2]-e[3]*t[3],e[0]*t[1]+e[1]*t[0]+e[2]*t[3]-e[3]*t[2],e[0]*t[2]-e[1]*t[3]+e[2]*t[0]+e[3]*t[1],e[0]*t[3]+e[1]*t[2]-e[2]*t[1]+e[3]*t[0]]}var cn=e=>[e[0],-e[1],-e[2],-e[3]];function ln(e){let t=Math.hypot(e[0],e[1],e[2],e[3])||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]}function un(e,t,n){let r=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],i=t;if(r<0&&(r=-r,i=[-t[0],-t[1],-t[2],-t[3]]),r>.9995)return ln([e[0]+(i[0]-e[0])*n,e[1]+(i[1]-e[1])*n,e[2]+(i[2]-e[2])*n,e[3]+(i[3]-e[3])*n]);let a=Math.acos(r),o=Math.sin(a),s=Math.sin((1-n)*a)/o,c=Math.sin(n*a)/o;return[e[0]*s+i[0]*c,e[1]*s+i[1]*c,e[2]*s+i[2]*c,e[3]*s+i[3]*c]}function dn(e){let t=-e*an/2;return[Math.cos(t),0,0,Math.sin(t)]}function fn(e){let[t,n,r,i]=e;t<0&&(t=-t,n=-n,r=-r,i=-i);let a=2*Math.acos(Math.min(1,t)),o=Math.sqrt(Math.max(0,1-t*t));return o<1e-8?[n*2,r*2,i*2]:[n/o*a,r/o*a,i/o*a]}var pn=class{holdReference=!1;base=null;lastT=0;last=null;recenter;dead;limit;constructor(e={}){this.recenter=e.recenterSec??4,this.dead=(e.deadbandDeg??.05)*an,this.limit=(e.limitDeg??30)*an}reset(){this.base=null,this.last=null}update(e,t,n,r,i){return this.updateQuaternion(on(e,t,n),r,i)}updateQuaternion(e,t,n){let r=sn(e,dn(t));this.base||(this.base=r,this.lastT=n);let i=Math.max(0,Math.min(1,(n-this.lastT)/1e3));this.lastT=n,!this.holdReference&&this.recenter>0&&i>0&&(this.base=un(this.base,r,1-Math.exp(-i/this.recenter)));let a=fn(sn(cn(this.base),r)),o={rx:Math.max(-this.limit,Math.min(this.limit,a[0])),ry:Math.max(-this.limit,Math.min(this.limit,a[1]))};return this.last&&Math.abs(o.rx-this.last.rx)<this.dead&&Math.abs(o.ry-this.last.ry)<this.dead?null:(this.last=o,o)}},mn=400,hn=66,gn=.5;function _n(e,t){let n=[0,0],r=1/0;for(let i of[1,-1]){let a=t[0]-e[0],o=i*t[1]-e[1],s=Math.hypot(a,o);if(s<=.9){n=[a,o],r=s;break}s<r&&(n=[a,o],r=s)}let i=r>.9?.9/r:1,a=n[0]*i,o=n[1]*i;return[a,o,Math.sqrt(Math.max(0,1-a*a-o*o))]}function vn(e,t,n,r,i,a){let[o,s,c]=n,l=e.R,u=X(e.C,t,-1).map(e=>e/r),d=st(l,u).map(e=>-e),f=[l[0],l[1],l[2],l[3],l[4],l[5],l[6],l[7],l[8]],p=new Float32Array(16);for(let e=0;e<4;e++){let t=e<3?f[e*3]:d[0],n=e<3?f[e*3+1]:d[1],r=e<3?f[e*3+2]:d[2];p[e*4]=i*t,p[e*4+1]=a*n,p[e*4+2]=-1.0010005002501252*r+(e===3?-.020010005002501254:0),p[e*4+3]=-r}return{rot:new Float32Array([...o,...s,...c]),cam:u,viewProj:p}}var yn=class{o;stream=null;video=document.createElement(\`video\`);small=document.createElement(\`canvas\`);smallCtx=this.small.getContext(\`2d\`,{willReadFrequently:!0});gyros=new bt;gyro=null;frameAt=0;probe=null;marks=0;ghost=0;tracker=null;pose={R:at,C:[0,0,0]};gray=null;spot=null;size=0;angle=0;light=[0,.7,.7];shade=new rn;dim=null;lastTime=-1;weak=0;kind=\`auto\`;ptrs=new Map;gest=null;get hasTilt(){return this.gyros.last!==null}seq=0;placed=!1;stopped=!1;constructor(e){this.o=e,this.video.playsInline=!0,this.video.muted=!0,window.addEventListener(\`deviceorientation\`,this.onTilt),document.addEventListener(\`visibilitychange\`,this.onShow);for(let t of[\`pointerdown\`,\`pointermove\`,\`pointerup\`,\`pointercancel\`])e.ui.addEventListener(t,this.onPointer);e.ui.addEventListener(\`wheel\`,this.onWheel,{passive:!1})}async start(){let e=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:\`environment\`},width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}});if(this.stopped)for(let t of e.getTracks())t.stop();else this.stream=e,e.getVideoTracks()[0]?.addEventListener(\`ended\`,()=>{this.stopped||this.o.message(\`カメラが止まりました。いちど終わって、開き直してください\`)}),this.video.srcObject=e,await this.video.play(),this.hint()}stop(){this.stopped=!0;for(let e of this.stream?.getTracks()??[])e.stop();this.stream=null,this.video.srcObject=null,window.removeEventListener(\`deviceorientation\`,this.onTilt),document.removeEventListener(\`visibilitychange\`,this.onShow);for(let e of[\`pointerdown\`,\`pointermove\`,\`pointerup\`,\`pointercancel\`])this.o.ui.removeEventListener(e,this.onPointer);this.o.ui.removeEventListener(\`wheel\`,this.onWheel),this.o.camCanvas.width=this.o.camCanvas.height=1}setKind(e){this.kind=e,this.placed||this.seq++}place(){!this.placed&&this.gray&&this.spot&&(this.tracker=new Vt(this.intr(),this.spot.plane,this.pose,this.gray,this.gyro),this.placed=!0,this.weak=0,this.relight(),this.probe=null,this.o.message(this.marks<8?\`目印が少ない所です。動くとずれることがあります\`:\`2 本指で大きさ・1 本指で場所。歩いて見てください\`,6e3),this.o.changed())}again(){this.tracker=null,this.probe=null,this.placed=!1,this.shade.free(),this.ghost=0,this.pose={R:this.baseR(),C:[0,0,0]},this.angle=0,this.hint(),this.o.changed()}step(e,t){let n=this.video,r=n.videoWidth,i=n.videoHeight;if(!r||!i||n.readyState<2)return null;let a=mn/Math.max(r,i),o=Math.max(16,Math.round(r*a)),s=Math.max(16,Math.round(i*a));(this.small.width!==o||this.small.height!==s)&&(this.small.width=o,this.small.height=s,this.placed&&(this.again(),this.o.message(\`画面の向きが変わりました。もう一度貼ってください\`)),this.lastTime=-1,this.size=0);let c=n.currentTime!==this.lastTime;if(c){this.lastTime=n.currentTime;let e=this.frameAt,t=performance.now(),r=this.pose.R,i=this.weak===0;if(this.frameAt=t,this.gyro=this.gyros.now(t),this.grab(o,s),this.tracker){let n=this.tracker.update(this.gray,this.gyro);this.pose=n.pose;let a=this.weak;this.weak=n.state===\`weak\`?this.weak+1:0,this.marks+=(n.inliers-this.marks)*.15,i&&!this.weak&&n.inliers>=20&&this.gyros.learn(e,r,t,n.pose.R),this.ghost=Math.max(0,Math.min(1,this.ghost+(this.weak>6?.12:-.2))),this.weak===12?this.o.message(\`目印を見失いました。貼った所と、まわりの物を映してください\`):a>=12&&!this.weak&&this.o.message(\`\`)}else this.pose={R:this.baseR(),C:[0,0,0]},this.tryOut();this.seq++}if(!this.tracker){let e=yt(this.pose,ot(this.pose.R,[0,0,-1]),this.kind);this.spot={kind:e.kind,plane:e.plane,axes:e.axes,center:e.plane.p}}let l=this.spot,u=this.o.card(),d=this.cover(e,t);this.size||=gn*Math.min(e,t)/d/this.intr().f,this.placed||this.relight();let f=this.size/Math.max(...u.size),p=this.intr().f*d,m=this.axes(),h=vn(this.pose,l.center,m,f,2*p/e,2*p/t);if(c&&this.dim&&!this.weak){let e=this.intr(),[t,n]=u.size;this.shade.step(this.dim,(r,i)=>_t(e,this.pose,X(X(l.center,m[0],(r-.5)*t*f),m[1],(i-.5)*n*f)),this.placed&&!this.ptrs.size)}this.paint(e,t,u);let g=l.axes,_=l.kind===\`floor\`?X([0,0,0],g[1],-1):g[2],v=-Math.atan2(_[0],_[2]),y=Math.cos(v),b=Math.sin(v),x=ft(X(this.pose.C,l.center,-1)),S=this.o.lightAtEye()?x:ft(X(X([m[0][0]*this.light[0],m[0][1]*this.light[0],m[0][2]*this.light[0]],m[1],this.light[1]),m[2],this.light[2]));return{...h,room:new Float32Array([y,0,-b,0,1,0,b,0,y]),lightDir:S,shade:this.shade.grid}}tryOut(){let e=this.probe;if(!e||e.n>30){let e=yt(this.pose,ot(this.pose.R,[0,0,-1]),this.kind);this.probe={tr:new Vt(this.intr(),e.plane,this.pose,this.gray,this.gyro),n:0};return}e.n++;let t=e.tr.update(this.gray,this.gyro);this.marks+=((t.state===\`good\`?t.inliers:0)-this.marks)*.1}hint(){this.o.message(\`床か壁に向けて「ここに貼る」（壁は正面から）\`)}intr(){let e=this.small.width,t=this.small.height;return{f:Math.max(e,t)/2/Math.tan(hn/2*Math.PI/180),cx:(e-1)/2,cy:(t-1)/2}}cover(e,t){return Math.max(e/this.small.width,t/this.small.height)}baseR(){return this.gyro??this.gyros.last??(this.kind===\`floor\`?pt([-50*Math.PI/180,0,0]):at)}axes(){let[e,t,n]=this.spot.axes,r=Math.cos(this.angle),i=Math.sin(this.angle),a=[0,0,0];return[X(X(a,e,r),t,i),X(X(a,e,-i),t,r),n]}relight(){let e=this.axes(),t=ft(X(this.pose.C,this.spot.center,-1));this.light=_n([ut(t,e[0]),ut(t,e[1]),ut(t,e[2])],this.o.card().w0)}grab(e,t){this.smallCtx.drawImage(this.video,0,0,e,t);let n=this.smallCtx.getImageData(0,0,e,t).data,r=new Float32Array(e*t);for(let e=0,t=0;e<r.length;e++,t+=4)r[e]=n[t]*.299+n[t+1]*.587+n[t+2]*.114;this.gray={w:e,h:t,d:r},this.dim=Qt(n,e,t)}paint(e,t,n){let r=this.o.camCanvas,i=Math.min(2,window.devicePixelRatio||1),a=Math.round(e*i),o=Math.round(t*i);(r.width!==a||r.height!==o)&&(r.width=a,r.height=o);let s=r.getContext(\`2d\`,{alpha:!1}),c=this.video,l=Math.max(a/c.videoWidth,o/c.videoHeight),u=c.videoWidth*l,d=c.videoHeight*l;if(s.drawImage(c,(a-u)/2,(o-d)/2,u,d),n.seeThrough)return;let f=this.cover(a,o),p=this.intr(),[m,h]=this.axes(),g=this.spot.center,_=this.size/Math.max(...n.size)/2,v=[];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=_t(p,this.pose,X(X(g,m,e*n.size[0]*_),h,t*n.size[1]*_));if(!r)return;v.push([(r[0]-p.cx)*f+a/2,(r[1]-p.cy)*f+o/2])}let[y,b]=this.shade.dark,x=Math.hypot(y,b),S=Math.hypot(this.light[0],this.light[1])||1,C=y-this.light[0]/S*(1-x),w=b-this.light[1]/S*(1-x),T=Math.hypot(C,w)||1,E=[v[1][0]-v[0][0],v[1][1]-v[0][1]],D=[v[3][0]-v[0][0],v[3][1]-v[0][1]],O=Math.max(Math.hypot(E[0],E[1]),Math.hypot(D[0],D[1])),k=Math.max(1.1,Math.min(4,O/i*.0085))*i/(O||1);s.save(),s.shadowColor=\`rgba(0,0,0,\${(this.placed?.3:.2)+.25*this.shade.mid})\`,s.shadowBlur=k*O*1.3,s.shadowOffsetX=(C*E[0]+w*D[0])/T*k,s.shadowOffsetY=(C*E[1]+w*D[1])/T*k,s.fillStyle=\`rgba(0,0,0,0.6)\`,s.globalAlpha=1-.7*this.ghost,s.beginPath(),v.forEach(([e,t],n)=>n?s.lineTo(e,t):s.moveTo(e,t)),s.closePath(),s.fill(),s.restore()}onTilt=e=>{if(e.beta===null||e.gamma===null)return;let t=screen.orientation?.angle??Number(window.orientation??0);this.gyros.push(performance.now(),ht(on(e.alpha??0,e.beta,e.gamma),t))};onShow=()=>{!document.hidden&&!this.stopped&&this.video.play().catch(()=>{})};onPointer=e=>{if(e.stopPropagation(),e.target.closest(\`button,select\`))return;let t=this.o.stage.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top;if(e.type===\`pointerdown\`){this.o.ui.setPointerCapture?.(e.pointerId),this.ptrs.set(e.pointerId,{x:n,y:r}),this.gest=null;return}let i=this.ptrs.get(e.pointerId);if(!i)return;if(e.type!==\`pointermove\`){this.ptrs.delete(e.pointerId),this.gest&&this.placed&&this.relight(),this.gest=null;return}let a={...i};if(i.x=n,i.y=r,this.spot){if(this.ptrs.size===1&&this.placed){let e=this.ground(a.x,a.y,t),i=this.ground(n,r,t);e&&i&&(this.spot.center=X(this.spot.center,X(i,e,-1)),this.seq++)}else if(this.ptrs.size===2){let[e,t]=[...this.ptrs.values()],n=Math.hypot(t.x-e.x,t.y-e.y),r=Math.atan2(t.y-e.y,t.x-e.x);if(!this.gest)this.gest={d:n,a:r,size:this.size,angle:this.angle};else if(n>10&&this.gest.d>10){this.resizeTo(this.gest.size*n/this.gest.d);let e=r-this.gest.a;e=Math.atan2(Math.sin(e),Math.cos(e)),this.angle=this.gest.angle-e,this.seq++}}}};onWheel=e=>{e.preventDefault(),e.stopPropagation(),this.resizeTo(this.size*Math.exp(-e.deltaY*.0015))};resizeTo(e){this.size&&(this.size=Math.max(.03,Math.min(2.5,e)),this.shade.free(),this.seq++)}ground(e,t,n){let r=this.cover(n.width,n.height),i=this.intr();return vt(i,this.pose,this.spot.plane,(e-n.width/2)/r+i.cx,(t-n.height/2)/r+i.cy,8)}},bn=\`#arCam{width:100%;height:100%;display:block;position:absolute;inset:0}#arUi{z-index:6;touch-action:none;position:absolute;inset:0}#arUi[hidden],#arCam[hidden]{display:none}.arbar{left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom));pointer-events:none;padding:0 max(12px, env(safe-area-inset-right)) 0 max(12px, env(safe-area-inset-left));flex-direction:column;align-items:center;gap:12px;display:flex;position:absolute}.arbar button{cursor:pointer;color:#fff;pointer-events:auto;min-height:48px;font-family:inherit}.arrow{justify-content:center;align-self:stretch;gap:10px;display:flex}.arbar .stagebtn{background:#1c182cdb;border:1px solid #ffffff40;border-radius:99px;width:auto;padding:9px 14px;font-size:14px}.arbar .stagebtn[hidden]{display:none}#arClose{flex:none;width:48px;padding:0;font-size:17px}.arbar .primary{background:#6a4ee0f2;border-color:#a898ff;padding-inline:24px;font-size:16px;font-weight:700}#arMsg{text-wrap:balance;text-align:center;color:#fff;text-shadow:0 1px 4px #000,0 0 10px #000000b3;margin:0;font-size:14px;line-height:1.5}#arMsg:empty{display:none}#arMarks{color:#ffb3a8;font-variant-numeric:tabular-nums;background:#141020bf;border-radius:999px;margin:0;padding:4px 12px;font-size:12px}#arMarks[data-lv=good]{color:#a8f0b4}#arMarks[data-lv=soso]{color:#ffd27a}#arMarks:empty{display:none}#arKind{pointer-events:auto;background:#141020bf;border-radius:999px;display:inline-flex;overflow:hidden}#arKind[hidden]{display:none}#arKind button{color:#cfc8e6;background:0 0;border:none;border-radius:0;width:auto;margin:0;padding:0 16px;font-size:14px;font-weight:500}#arKind button[aria-pressed=true]{color:#fff;background:#6a4fe0}body.ar #stage{z-index:60;background:#000;width:100%;height:100dvh;position:fixed;inset:0}body.ar #stage:after,body.ar :is(#lightsBtn,#hint,#compareMark,#srcOverlay,#showPanel,#panel){display:none}body.ar #toast{bottom:calc(200px + env(safe-area-inset-bottom))}@media (max-height:480px){.arbar{width:min(300px,46vw);left:auto}#arMsg{font-size:13px}.arrow{flex-wrap:wrap}}#arUi .galleryAgeBox{top:calc(14px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));--pad:16px;margin:0;position:absolute}#stage #arUi .galleryAge{-webkit-backdrop-filter:blur(16px);background-color:#181520e0;width:98px;font-size:16px;box-shadow:0 3px 12px #0003}\`;function xn(e,t){return{...e,rot:t.rot,flip:0,zoom:1,pan:[0,0],geoRot:void 0,tiltGeometry:!0,showBody:!1,hold:void 0,bounce:void 0,behind:[.2,.17,.14],lightDir:t.lightDir,ar:{viewProj:t.viewProj,cam:t.cam,room:t.room,shade:t.shade}}}function Sn(e){let{stage:t,toast:n}=e,r=e=>t.querySelector(\`#\`+e),i=r(\`view\`),a=r(\`glowView\`),o=document.createElement(\`style\`);o.textContent=bn,document.head.append(o),t.insertAdjacentHTML(\`afterbegin\`,\`<canvas id="arCam" hidden></canvas>\`),t.insertAdjacentHTML(\`beforeend\`,\`
  <div id="arUi" hidden>
    <div class="arbar">
      <p id="arMsg" role="status" aria-live="polite"></p>
      <p id="arMarks" aria-live="off"></p>
      <span id="arKind" role="group" aria-label="貼る所"><button type="button" data-kind="auto" aria-pressed="true">自動</button><button type="button" data-kind="floor" aria-pressed="false">床</button><button type="button" data-kind="wall" aria-pressed="false">壁</button></span>
      <div class="arrow">
        <button id="arClose" class="stagebtn" type="button" aria-label="AR をおわる">✕</button>
        <button id="arPlace" class="stagebtn primary" type="button">ここに貼る</button>
        <button id="arAgain" class="stagebtn" type="button" hidden>貼り直す</button>
        <button id="arShot" class="stagebtn primary" type="button" hidden>📷 写真にとる</button>
      </div>
    </div>
  </div>
  \`);let s=r(\`arUi\`),c=r(\`arCam\`),l=null,u,d=0,f=(e,t=0)=>{r(\`arMsg\`).textContent=e,clearTimeout(d),t&&(d=window.setTimeout(()=>{r(\`arMsg\`).textContent=\`\`},t))},p=\`\`;function m(e){let t=Math.round(e.marks),n=t>=16?\`good\`:t>=6?\`soso\`:\`bad\`,a=\`\${e.placed?\`\`:n===\`good\`?\`貼りやすい場所・\`:n===\`soso\`?\`少しずれるかも・\`:\`模様や物が映る所へ・\`}目印 \${t}\`,o=e.ghost>0?(1-.7*e.ghost).toFixed(2):\`\`,s=\`\${a}|\${o}|\${n}\`;if(s===p)return;p=s;let c=r(\`arMarks\`);c.textContent=a,c.dataset.lv=n,i.style.opacity=o}function h(){let t=!!l?.placed;r(\`arPlace\`).hidden=t,r(\`arKind\`).hidden=t,r(\`arAgain\`).hidden=!t,r(\`arShot\`).hidden=!t||!e.photo}async function g(o){if(l)return;if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){n(\`この開き方ではカメラを使えません。https のページで開くと使えます\`,4200);return}if(e.prepare&&!e.prepare())return;let d=window.DeviceOrientationEvent,p=d?.requestPermission?d.requestPermission().catch(()=>\`denied\`):Promise.resolve(\`granted\`);u=o,u?.setAR(s);let m=new yn({stage:t,camCanvas:c,ui:s,message:f,changed:h,card:e.card,lightAtEye:e.lightAtEye});l=m,e.session(m),document.body.classList.add(\`ar\`),s.hidden=c.hidden=!1,i.style.visibility=a.style.visibility=\`hidden\`,v(\`auto\`),h(),f(\`カメラを始めています…\`),r(\`arClose\`).focus({preventScroll:!0});try{if(await p,l!==m||(await m.start(),l!==m))return;i.style.visibility=a.style.visibility=\`\`,window.setTimeout(()=>{l===m&&!m.hasTilt&&!m.placed&&f(\`傾きセンサーなしです。床か壁をえらびます\`)},900)}catch(e){if(l!==m)return;_();let t=e.name;n(t===\`NotAllowedError\`?\`カメラの許可がもらえませんでした。ブラウザの設定でカメラを許可すると使えます\`:t===\`NotFoundError\`||t===\`OverconstrainedError\`?\`カメラが見つかりません\`:\`カメラを始められませんでした\`,4200)}}function _(){l&&(l.stop(),l=null,e.session(null),document.body.classList.remove(\`ar\`),s.hidden=c.hidden=!0,i.style.opacity=\`\`,p=\`\`,i.style.visibility=a.style.visibility=\`\`,u?.setAR(null),(u?.arButton??e.back)?.focus({preventScroll:!0}),u=void 0)}function v(e){l?.setKind(e);for(let t of document.querySelectorAll(\`#arKind button\`))t.setAttribute(\`aria-pressed\`,String(t.dataset.kind===e))}r(\`arClose\`).addEventListener(\`click\`,_),r(\`arPlace\`).addEventListener(\`click\`,()=>l?.place()),r(\`arAgain\`).addEventListener(\`click\`,()=>l?.again());for(let e of document.querySelectorAll(\`#arKind button\`))e.addEventListener(\`click\`,()=>v(e.dataset.kind));return window.addEventListener(\`keydown\`,e=>{l&&e.key===\`Escape\`&&(e.preventDefault(),e.stopPropagation(),_())},!0),window.addEventListener(\`pagehide\`,_),{open:g,arStatus:m,arCam:c,get age(){return u?.age??0}}}function Cn(e,t,n){return{...e,x:(t.x+n.x)/2,y:(t.y+n.y)/2,distance:Math.max(1,Math.hypot(t.x-n.x,t.y-n.y))}}function wn(e,t,n,r,i,a){let o=Math.max(1,Math.min(4,n));if(o===1)return{zoom:1,pan:[0,0]};let s=n=>i[n]*((e[n]-r[n])/e.zoom-(t[n]-r[n])/o),c=(e,t)=>Math.max(-t/2,Math.min(t/2,e));return{zoom:o,pan:[c(e.pan[0]+s(\`x\`),a[0]),c(e.pan[1]-s(\`y\`),a[1])]}}function Tn(e,t=0){let n=e===\`paper\`||e===\`washi\`||e===\`kraft\`,r=e===\`clear\`||e===\`frost\`,i=e===\`mirrorFilm\`||e===\`reflector\`;return{flex:(r?.45:n?1.23:i?.72:1)/(1+2.6*t),lift:(r?1.12:n?1.05:i?.93:1)/(1+.49*t)}}var En=class{x=0;y=0;contactX=0;contactY=0;back=!1;held=!1;lift=0;speed=0;lean=0;angular=0;bend=0;rate=0;take(e,t){this.held=!!e,e&&(this.back=t,this.x=e[0]*2-1,this.y=1-e[1]*2)}step(e,t,n,r=!1){if(t&&n||(this.held=!1),n||(this.speed=this.lift=this.lean=this.angular=0),n&&r||(this.bend=this.rate=0),!this.held&&!this.lift&&!this.lean&&!this.bend)return;let i=r&&this.lift?1-Math.exp(-Math.min(e,.1)*29):1;this.contactX+=(this.x-this.contactX)*i,this.contactY+=(this.y-this.contactY)*i;for(let t=Math.min(e,.1);t>0;t-=1/120){let e=Math.min(t,1/120);this.speed+=((Number(this.held)-this.lift)*410-37*this.speed)*e,this.lift+=this.speed*e,this.angular+=((this.lift-this.lean)*315-25*this.angular)*e,this.lean+=this.angular*e,r&&(this.rate+=((this.lift+.036*this.speed-this.bend)*760-24*this.rate)*e,this.bend+=this.rate*e)}if((!r||Math.abs(Number(this.held)-this.bend)<.001&&Math.abs(this.rate)<.02&&Math.abs(this.x-this.contactX)+Math.abs(this.y-this.contactY)<1e-4)&&Math.abs(Number(this.held)-this.lift)+Math.abs(Number(this.held)-this.lean)<6e-4&&Math.abs(this.angular)+Math.abs(this.speed)<.012){if(this.lift=this.lean=Number(this.held),this.bend=Number(r&&this.held),this.speed=this.angular=this.rate=0,!this.held)return;this.contactX=this.x,this.contactY=this.y}let a={height:.0048*this.lift,rx:.039*this.contactY*this.lean,ry:(this.back?.054:-.054)*this.contactX*this.lean};return r?{...a,contactX:this.contactX,contactY:this.contactY,flex:Math.max(-.06,Math.min(1.1,this.bend))}:a}};function Dn(e,t){return t*e*e*(.8+.2*e)}function On(e,t,n,r,i,a=!1){let o=Math.SQRT1_2,s=(e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)},c=s(.8,1),l=Math.min(1,1.25*i)-.5,u=Math.max(0,o*(e+n*l+t+r*l)),d=o*(n+r)*.235,f=Math.min(.98-.55*s(.46,.84)-.26*c,u/d),p=Math.max(0,u-f*d),m=u-d*Math.sin(f)-p*Math.cos(f),h=d*(1-Math.cos(f))+p*Math.sin(f),g=Math.min(n,r)*c,_=o*(m+.18*g),v=a?s(.68,1):0;return[e-_-n*1.16*v,t-_-r*.62*v,h+.052*g]}var kn=Math.PI/180,An=class{start;elapsed=0;phase=0;sweep;reset(){this.start=void 0}step(e,t,n,r=1,i){let a=i===\`curtain\`||i===\`duo\`,o=typeof i==\`object\`?i.shop:0,s=a?-1:i===\`rainbow\`?-2.25:0,c=o?3.4:i===\`vivid\`?4.2:a?3.1:i===\`rainbow\`?3.5:n?18:9;if(!this.start||this.sweep!==i)return this.sweep=i,this.start={...t},this.elapsed=0,this.phase=Math.asin(Math.max(-1,Math.min(1,(t.ry/kn-s)/c))),{...t};this.elapsed+=Math.max(0,Math.min(.1,e))*r;let l=this.elapsed,u=this.phase+l*(n?.6:.65)+.13*Math.sin(.75*l)-.041*Math.sin(1.44*l),d=Math.sin(u-.15*Math.sin(2*u)),f=Math.sin(1.83*l+.21*Math.sin(.51*l)),p=3.4*Math.sin(.86*l+.25*Math.sin(.55*l))*(.65+.35*d*d)+.42*d+.13*f+.036*Math.sin(6.9*l),m=s+c*d+(.16*f+.047*Math.sin(7.8*l))*(1-d*d),h=Math.min(1,l/(.7+Math.min(1,Math.hypot(this.start.rx+o*kn,this.start.ry)/.5))),g=h*h*(3-2*h);return{rx:this.start.rx+((p*(a?.32:i===\`vivid\`?.5:o?.65:1)-o)*kn-this.start.rx)*g,ry:this.start.ry+(m*kn-this.start.ry)*g}}};function jn({data:e,width:t,height:n}){let r=t*n,i=new Uint8Array(r),a=new Uint8Array(r),o=0;for(let t=0,n=0;t<r;t++,n+=4){let r=e[n],a=e[n+1],s=e[n+2],c=Math.max(r,a,s);if(!e[n+3]||r<45||r<a-15)continue;let l=r-.68*a-.32*s,u=Math.min(r,a)-s,d=r-a>.41*c&&r-s>-.07*c,f=l>.342*c&&r-s>.185*c||d||u>.34*c&&r>.94*c&&r>102,p=l>.2*c&&r-s>.09*c||r-a>.3*c&&r-s>-.14*c||u>.22*c&&r>.91*c;(f||p)&&(i[t]=f?2:1,o++)}if(!o)return a;let s=Math.max(1,Math.round(r*5e-6)),c=new Int32Array(o),l=0,u=0,d=e=>{i[e]&&(i[e]===2&&u++,i[e]=0,c[l++]=e)};for(let n=0;n<r;n++)if(i[n]){l=0,u=0,d(n);for(let e=0;e<l;e++){let n=c[e],i=n%t;i&&d(n-1),i+1<t&&d(n+1),n>=t&&d(n-t),n<r-t&&d(n+t)}if(!(u<l*.18)){if(l<s){let t=!1;for(let n=0;n<l;n++){let r=c[n]*4;if(e[r]>138&&e[r]-Math.min(e[r+1],e[r+2])>105){t=!0;break}}if(!t)continue}for(let t=0;t<l;t++)a[c[t]]=e[4*c[t]+3]}}return a}var Mn=.2;function Nn(e,t){if(Array.isArray(e)&&e.length===t){for(let t of e)if(!Number.isFinite(t)||Math.abs(t)>2.5)return;return e}}function Pn(e){return{rainbow:e.layers.findIndex(e=>e.depthMap&&!e.motion&&e.kind===\`static\`&&(e.diffAccent===\`figure\`||e.diffAccent===\`plain\`)),volume:e.layers.findIndex(e=>e.volumeRelief&&e.depthMap)}}var Fn={flat:{shop:14},relief:{shop:24},volume:{shop:30}};function In(e){return e.layers.some(e=>e.volumeRelief)?Fn.relief:e.layers.some(e=>e.volume)?Fn.volume:Fn.flat}function Ln(e,t){if(p(e.stock)&&!e.layers.some(e=>e.kind!==\`static\`||e.motion||e.volume?.color===\`kitsune\`)){if(t===\`shop\`)return In(e);if(e.layers.some(e=>e.volume?.color===\`curtain\`))return t===\`sun\`?\`curtain\`:void 0;if(t===\`sun\`&&e.layers.some(e=>e.volume?.color===\`duo\`))return\`duo\`;if(t!==\`phone\`&&e.layers.some(e=>e.volume?.color===\`vivid\`||e.volume?.color===\`duo\`))return\`vivid\`;if(t===\`window\`&&Pn(e).rainbow>=0)return\`rainbow\`}}var Rn=3.5,zn=.3,Bn=2/1e3/zn,Vn=[0,Math.SQRT1_2,Math.SQRT1_2];function Hn(e,t){let n=t*Math.PI/180,[,r,i]=Vn;return e===\`horizontal\`?-(1+i)*Math.sin(n):Math.sin(n)+r*(Math.cos(n)-1)+i*Math.sin(n)}function Un(e,t,n){let r=(e-.5)*n[0],i=(.5-t)*n[1],a=Math.hypot(r,i,zn);return[-r/a,-i/a]}var Wn=class{color;mat;width;height;constructor(e,t){this.width=e,this.height=t,this.color=new Uint8Array(e*t*4),this.mat=new Uint8Array(e*t*4)}set(e,t,n,r,i,a,o){let s=e*4;this.color[s]=Yn(t[0]),this.color[s+1]=Yn(t[1]),this.color[s+2]=Yn(t[2]),this.color[s+3]=Yn(n);let c=r%Math.PI;c<0&&(c+=Math.PI),this.mat[s]=Math.round(c/Math.PI*255),this.mat[s+1]=Yn((i-Mn)/1.8),this.mat[s+2]=Yn(a),this.mat[s+3]=Yn(o)}frame(){return{color:this.color,mat:this.mat}}},Gn=e=>e.layers.some(e=>e.kind===\`framesX\`&&e.frames.length>3),Kn=e=>e.layers.some(e=>e.volume?.color===\`kitsune\`),qn=e=>Gn(e)||Kn(e)||e.layers.some(e=>e.motion===\`portrait\`||e.volume?.color===\`curtain\`);function Jn(e,t){return e.stock===\`reflector\`||!!e.studio?.retro||e.layers.some((e,n)=>!!e.float&&t?.[n]!==!1)}function Yn(e){return Math.max(0,Math.min(255,Math.round(e*255)))}var Xn=e=>e.stock?p(e.stock):e.layers.some(e=>!!e.volume||(e.diffSilver||e.diffBlackHolo)&&!e.diffEnvSilver),Zn=440/48,Qn=[14.6,29.8,.7];function $n(e){return!Array.isArray(e)||e.length!==3||!e.every(e=>typeof e==\`number\`&&Number.isFinite(e))?Qn:[Math.max(0,Math.min(200,e[0])),Math.max(0,Math.min(200,e[1])),Math.max(-3,Math.min(3,e[2]))]}var Z={grid:1.035,bubble:[2.1,1.82,.525,.62,1],flow:[1.02,18.4,.4,.3],link:[.47,.55,.14,.23],shard:[5,.8],bigfan:[25.4,7,3,14.2,36,.15],grain:[1.7,2.3,.15,.27],tri:[6.29,6.3,1.95]},er=[\`kinematic\`,\`radial\`,\`glitter\`,\`linear\`,\`art\`,\`lens\`,\`concentric\`,\`colordots\`,\`burst\`,\`prism-square\`,\`prism-checker\`,\`prism-tri\`,\`prism-fan\`,\`prism-bubble\`,\`prism-cross\`,\`prism-star\`,\`prism-stripe\`,\`prism-crack\`,\`prism-sand\`,\`prism-rainbow\`,\`prism-fanrev\`,\`prism-bigfan\`,\`prism-bigtri\`,\`prism-grid\`,\`prism-flowv\`];function tr(e){return er.includes(e)}function Q(e,t){let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function nr(e,t,n,r=4){return(Q(Math.floor(e/r)+911,Math.floor(t/r)+37)-.5)*n}var rr=[[0,640],[1/12,605],[1/6,578],[1/3,530],[1/2,492],[2/3,462],[.78,440],[.92,420],[.93,645],[1,640]];function ir(e){for(let t=1;t<rr.length;t++){let[n,r]=rr[t];if(e<=n){let[i,a]=rr[t-1];return a+(r-a)*(e-i)/(n-i)}}return 640}var ar=.08;function or(e,t,n,r,i,a,o=[0,Math.SQRT1_2]){let s=Math.hypot(o[0],o[1]),c=440/a,l=Math.max(e,t,n),u=Math.min(e,t,n),d=.2126*e+.7152*t+.0722*n,f=l>0?(l-u)/l:0,p=0;if(l>u){let r=l-u;p=l===e?((t-n)/r+6)%6:l===t?(n-e)/r+2:(e-t)/r+4,p/=6}let m=Math.floor(r*c),h=Math.floor(i*c),g=Q(m+17,h+5)<Math.min(1,f*2.5)?ir(p):[615,540,465][Math.floor(Q(m+3,h+29)*3)%3],_=Math.asin(Math.min(1,ar*Math.sqrt(-Math.log(Math.max(d,.003)))/s)),v=Q(m+101,h+7)<.5?-1:1;return{angle:Math.atan2(-o[1],o[0])+v*_,period:g/(1e3*s)}}function sr(e,t,n,r,i,a){let o=440/a,s=Math.max(e,t,n),c=Math.min(e,t,n),l=.2126*e+.7152*t+.0722*n,u=s>0?(s-c)/s:0,d=0;if(s>c){let r=s-c;d=s===e?((t-n)/r+6)%6:s===t?(n-e)/r+2:(e-t)/r+4,d/=6}let f=Math.min(1,u*2.5),p=d*Math.PI,m=(.15+l*.7)*Math.PI,h=p-m;h-=Math.PI*Math.round(h/Math.PI);let g=m+h*f+nr(r*o,i*o,.2,2),_=l*1.7+d*.6+.13;return{angle:g,period:.62+.4*(_-Math.floor(_))}}var cr=7.6,lr={"prism-square":[1,cr,0],"prism-grid":[7,0,0],"prism-checker":[1,cr,1],"prism-tri":[6,0,0],"prism-bigtri":[10,0,0],"prism-fan":[3,28.9,0],"prism-fanrev":[3,28.9,1],"prism-bigfan":[11,0,0],"prism-bubble":[8,0,0],"prism-rainbow":[9,0,0],"prism-flowv":[9,0,1],"prism-sand":[12,0,0]},ur=[1,.86,1.12,.93,1.2,.8,1.06,.97],dr=ur.map(e=>1+(e-1)*.64),fr=.155,pr=540/(1e3*Math.SQRT1_2);function mr(e,t,n,r,i=!1){let a=Math.atan2(t,e),o=i?0:(n%7+7)%7*.13,s=Math.floor((a/(2*Math.PI)+.5)*32+o),c=((s+.5-o)/32-.5)*2*Math.PI,l=ur[((s+n)%8+8)%8],u=i?dr[s%8]+(l-1)*fr:l;return{angle:c+r,period:pr*u}}var hr=Math.PI/2,gr=e=>(e%2+2)%2,_r=(e,t)=>.5+.5*Math.sin(e*.083+t*.121+1.3);function vr(e,t){let[n,r]=Z.shard,i=(e,t)=>[(e+r*Q(e+211,t+97))*n,(t+r*Q(t+59,e+331))*n],a=(e,t,n,r)=>(t[0]-e[0])*(r-e[1])-(t[1]-e[1])*(n-e[0]),o=Math.floor(e/n),s=Math.floor(t/n),c=i(o,s),l=e<c[0]?[i(o-1,s),c]:[c,i(o+1,s)],u=t<c[1]?[i(o,s-1),c]:[c,i(o,s+1)];a(l[0],l[1],e,t)<0&&s--,a(u[0],u[1],e,t)>0&&o--;let d=i(o,s),f=i(o+1,s),p=i(o+1,s+1),m=i(o,s+1),h=a(d,p,f[0],f[1])<0&&a(d,p,m[0],m[1])>0,g=a(f,m,d[0],d[1])>0&&a(f,m,p[0],p[1])<0;return h&&g&&Q(o+17,s+401)<.18?[o,s,0]:h&&(!g||Q(o+71,s+13)<.5)?[o,s,a(d,p,e,t)<0?1:2]:[o,s,a(f,m,e,t)>0?3:4]}function yr(e,t){let[n,r,i,a,o]=Z.bigfan,s=e-6.4,c=t-11.8,l=Math.floor(c/n),u=Math.floor(s/n+.5),d=s-u*n,f=c-l*n,p=Math.hypot(d,f),m=Math.min(o-1,Math.floor(Math.atan2(f,d)*o/Math.PI));return[u,l,m,p<r+i*Q(m+9,u+5+7*l)?0:p<a?1:2]}function br(e,t,n,r){if(e===6){let[e,t,i]=Z.tri,a=Math.floor(n/e),o=gr(a)===1,s=o?e-(n-a*e):n-a*e,c=Math.floor(r/t),l=r-(c+.5)*t,u=Math.abs(l)<(1-s/e)*t/2,d=u?i:e-i,f=u?(c+.5)*t:(l>0?c+1:c)*t;return{angle:Math.atan2(r-f,o?d-s:s-d),period:pr}}if(e===7){let e=gr(Math.floor(r/Z.grid))===0,t=gr(Math.floor(n/Z.grid))===0;return e?{angle:hr,period:t?.86:.8,eff:1}:{angle:0,period:.8,eff:+!!t}}if(e===8){let[e,t,i,a,o]=Z.bubble,s=Math.floor(r/t),c=1e9,l=0,u=0;for(let i=s;i<=s+1;i++){let a=gr(i)*e*.5,o=Math.floor((n-a)/e+.5),s=Math.hypot(n-o*e-a,r-i*t);s<c&&(c=s,l=o,u=i)}return c>o||c>i&&c<a?{angle:hr,period:.8,eff:0}:xr(l,u,c<i?0:1,n,r)}if(e===9){let[e,i,a,o]=Z.flow,[s,c,l,u]=Z.link,d=t?r:n,f=t?n:r,p=Math.floor(d/e),m=Math.floor(f/e),h=Math.cos(o),g=Math.sin(o);for(let t of[m,f/e-m<.5?m-1:m+1]){let n=d-(p+.5)*e,r=f-(t+.5)*e,o=n*h+r*g,m=r*h-n*g;if(Math.hypot(o/s,m/c)<1&&Math.hypot(o/l,m/u)>1)return Sr(p,t,e/i,a)}return{angle:hr,period:.8,eff:0}}if(e===10){let[e,t,i]=vr(n,r);return{angle:Q(e*5+i+5,t+71)*Math.PI,period:.7+.24*Q(t+19,e*5+i+23),eff:Q(e*5+i+41,t+7)<.2?.1:.55+.45*Q(e+3,t*5+i+61)}}if(e===11){let[e,t,i,a]=yr(n,r);return{angle:(i+.5)*Math.PI/Z.bigfan[4]+a*.5,period:pr*(1+.05*Math.sin(i*.9+e*2.3+t*4.1+a*1.7)),eff:.45+.4*Q(i+60,e+5*t+11*a)}}let[i,a,o,s]=Z.grain,c=.76+.07*_r(n,r);for(let[e,t]of[[i,0],[a,50]]){let i=Math.floor(n/e),a=Math.floor(r/e);if(Q(i+7+t,a+3)<.25)continue;let l=n-(i+.2+.6*Q(i+t,a))*e,u=r-(a+.2+.6*Q(a+31,i+17+t))*e,d=o*(.6+.8*Q(i+1+t,a+60)),f=s*(.7+.6*Q(a+11,i+43+t));if(Math.hypot((l+.25*u)/d,u/f)<1)return{angle:hr+(Q(i+13+t,a+29)-.5)*1.5,period:c+(Q(a+53,i+37+t)-.5)*.12,eff:1}}return{angle:hr,period:c,eff:.025}}function xr(e,t,n,r,i){let a=Q(t+53,e+37+40*n);return{angle:hr+(Q(e+13+40*n,t+29)-.5)*1.3,period:.7+.08*_r(r,i)+(a<.24?.17:.07*(a-.6)),eff:1}}function Sr(e,t,n,r){let i=(e+.5)*n+t*r,a=i-Math.floor(i);return{angle:hr+(Q(t+5,7)-.5)*.7+(Q(e+3,t+11)-.5)*.12,period:.6+.5*a,eff:1}}function Cr(e,t,n,r={}){let i=440/t,[a,o]=r.center??[.5,.42],s=a*t,c=o*n,l=Math.hypot(Math.max(s,t-s),Math.max(c,n-c))*i;if(r.film&&e.startsWith(\`prism-\`)){let{size:i,cut:a}=r.film,o=Cr(e,440,440),s=a[2]*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=i[0]*1e3*Zn,d=i[1]*1e3*Zn,f=220+a[0]*Zn,p=220+a[1]*Zn;return(e,r)=>{let i=(e/t-.5)*u,a=(r/n-.5)*d,m=o(i*c-a*l+f,i*l+a*c+p);return{...m,angle:m.angle-s}}}switch(e){case\`kinematic\`:return(e,t)=>{let n=e*i,r=t*i,a=n*.025+r*.012,o=n*.06-r*.03,s=r*.09+2.2*Math.sin(a)+.8*Math.sin(o),c=2.2*.025*Math.cos(a)+.048*Math.cos(o),l=.09+2.2*.012*Math.cos(a)-.024*Math.cos(o),u=s*.5-Math.floor(s*.5)<.1;return{angle:Math.atan2(l,c)+nr(n,r,.35),period:u?.98:.8}};case\`radial\`:return(e,t)=>{let n=(e-s)*i,r=(t-c)*i,a=Math.hypot(n,r);return{angle:Math.atan2(r,n)+nr(e*i,t*i,.3),period:.65+.35*Math.min(1,a/l)}};case\`glitter\`:return(e,t)=>{let n=Math.floor(e*i/3),r=Math.floor(t*i/3);return{angle:Q(n,r)*Math.PI,period:.6+.45*Q(r+101,n+7)}};case\`linear\`:return(e,n)=>({angle:Math.PI/2+nr(e*i,n*i,.12),period:.7+e/t*.3});case\`lens\`:case\`concentric\`:{let e=(r.radius??.2)*440;return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=Math.max(1,Math.hypot(r,a));return{angle:Math.atan2(a,r),period:Math.min(2,Math.max(.5,.85*e/o))}}}case\`burst\`:{let e=Array.from({length:97},(e,t)=>(t+(t>0&&t<96?(Q(t,71)-.5)*.7:0))/96);return(t,n)=>{let r=(t-s)*i,a=(n-c)*i,o=(Math.atan2(a,r)/(2*Math.PI)+1)%1,l=Math.floor(o*96);return o<e[l]?l=Math.max(0,l-1):l+1<=96&&o>=e[l+1]&&(l=Math.min(95,l+1)),{angle:Math.PI/2+(Q(l,13)-.5)*2+nr(t*i,n*i,.012),period:.6+.45*Q(l,29)}}}case\`prism-square\`:{let e=440/cr;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return mr(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,0,!0)}}case\`prism-checker\`:{let e=440/cr;return(t,n)=>{let r=t*i,a=n*i,o=Math.floor(r/e),s=Math.floor(a/e);return mr(r-(o+.5)*e,a-(s+.5)*e,o*7+s*13,((o+s)%2+2)%2==0?0:Math.PI/2)}}case\`prism-tri\`:case\`prism-grid\`:case\`prism-bubble\`:case\`prism-rainbow\`:case\`prism-flowv\`:case\`prism-bigtri\`:case\`prism-bigfan\`:case\`prism-sand\`:{let[t,,n]=lr[e],r=i/Zn;return(e,i)=>br(t,n>.5,e*r,i*r)}case\`prism-fan\`:case\`prism-fanrev\`:{let r=lr[e][1],a=r,o=e===\`prism-fanrev\`;return(e,s)=>{let c=e*i,l=o?440*n/t-s*i:s*i,u=Math.floor(l/a),d=(()=>{for(let e=u+2;e>=u-1;e--){let t=(e%2+2)%2==0?0:r,n=Math.round((c-t)/(2*r)),i=n*2*r+t,o=e*a;if(Math.hypot(c-i,l-o)<=r)return mr(c-i,l-o,n*7+e*13,0)}return mr(c,l-u*a,u,0)})();return o?{angle:-d.angle,period:d.period}:d}}case\`prism-cross\`:return(e,t)=>{let n=Math.floor(e*i/30),r=Math.floor(t*i/30),a=Math.abs(e*i/30-n-.5),o=Math.abs(t*i/30-r-.5),s=.2*(1-1.5*Math.max(a,o)),c=.68+.3*Q(n+3,r+11);return o<s?{angle:Math.PI/2+(Q(n+21,r+4)-.5)*.9,period:c}:a<s?{angle:Math.PI/2+(Q(r+8,n+33)-.5)*.9,period:.68+.3*Q(r+14,n+6)}:{angle:Math.PI/2+(((n+r)%2+2)%2==0?.5:-.5),period:.95}};case\`prism-star\`:return(e,t)=>{let n=Math.floor(e*i/32),r=Math.floor(t*i/32),a=e*i/32-n-.5,o=t*i/32-r-.5,s=Math.hypot(a,o),c=Math.PI/5,l=Math.atan2(o,a)+Math.PI/2+Q(n,r)*1.2,u=Math.abs(((l+c)/(2*c)%1+1)%1*2*c-c);return s<.42*(.42*Math.sin(c)/(Math.cos(u)*.42*Math.sin(c)-Math.sin(u)*(.42*Math.cos(c)-1)))?{angle:Math.PI/2+(Q(n+9,r)-.5)*.5,period:.66+.34*Q(r+2,n+5)}:{angle:Math.PI/2+(Q(n+41,r+13)-.5)*1.2,period:.9}};case\`prism-stripe\`:return(e,t)=>{let n=Math.floor((e*i+t*i)/14);return{angle:Math.PI/2+((n%2+2)%2==0?.35:-.35)+(Q(n,3)-.5)*.4,period:.64+.4*Q(n,17)}};case\`prism-crack\`:return(e,t)=>{let n=e*i,r=t*i,a=Math.floor(n/30),o=Math.floor(r/30),s=1e9,c=0,l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let i=a+t,u=o+e,d=Math.hypot(n-(i+Q(i,u))*30,r-(u+Q(u+31,i+17))*30);d<s&&(s=d,c=i,l=u)}return{angle:Math.PI/2+(Q(c+5,l+71)-.5)*1.3,period:.62+.42*Q(l+19,c+23)}};case\`colordots\`:{let e=((r.flow??0)+90)*Math.PI/180;return(t,n)=>{let r=Math.floor(t*i/2),a=Math.floor(n*i/2);return{angle:e+(Q(r+7,a+3)-.5)*.24,period:.62+.4*Q(a+41,r+13)}}}}}function wr(e,t,n,r){let i=(e-t)/(e<t?n:r);return Math.exp(-.5*i*i)}function Tr(e){return[1.056*wr(e,599.8,37.9,31)+.362*wr(e,442,16,26.7)-.065*wr(e,501.1,20.4,26.2),.821*wr(e,568.8,46.9,40.5)+.286*wr(e,530.9,16.3,31.1),1.217*wr(e,437,11.8,36)+.681*wr(e,459,26,13.8)]}function Er([e,t,n]){return[3.2406*e-1.5372*t-.4986*n,-.9689*e+1.8758*t+.0415*n,.0557*e-.204*t+1.057*n]}function Dr(e,t){let n=e*1e-9;return 3741771852e-25/(n**5*(Math.exp(.01438776877/(n*t))-1))}var Or=(()=>{let e=0;for(let t=380;t<=780;t+=1)for(let n of Er(Tr(t)))e=Math.max(e,n);return e})(),kr=.6,Ar=e=>typeof e==\`number\`?{temp:e}:e;function jr(e,t){let n=Math.max(0,Math.min(1,(t-3e3)/3500)),r=590-40*n,i=e<r?50:62;return(.4+1.4*n)*Math.exp(-.5*((e-450)/10)**2)+Math.exp(-.5*((e-r)/i)**2)}var Mr=new Map;function Nr(e){let t=Ar(e);if(!t.led)return zr(t.temp);let n=Mr.get(t.temp);if(!n){let e=0,r=0,i=0;for(let n=380;n<=780;n+=2){let a=jr(n,t.temp),[o,s,c]=Tr(n);e+=o*a,r+=s*a,i+=c*a}let a=Er([e,r,i]).map(e=>Math.max(0,e)),o=Math.max(...a);n=[a[0]/o,a[1]/o,a[2]/o],Mr.set(t.temp,n)}return n}function Pr(e,t){if(!t.led){let n=(Dr(e,t.temp)/Dr(560,t.temp))**.4;return[n,n,n]}let n=jr(e,t.temp)/jr(560,t.temp),r=Nr(t);return[n/Math.max(r[0],.05)**kr,n/Math.max(r[1],.05)**kr,n/Math.max(r[2],.05)**kr]}function Fr(e,t=!1){let n=new Float32Array(2048),r=Ar(e);for(let e=0;e<512;e++){let i=380+400*e/511,a=Er(Tr(i)),o=Pr(i,r);for(let r=0;r<3;r++)n[e*4+r]=(t?a[r]:Math.max(0,a[r]))*o[r]/Or;n[e*4+3]=1}return n}function Ir(e,t,n=!1){if(e<380||e>780)return[0,0,0];let r=Er(Tr(e)),i=Pr(e,Ar(t)),a=(e,t)=>(n?e:Math.max(0,e))*i[t]/Or;return[a(r[0],0),a(r[1],1),a(r[2],2)]}function Lr(e,t=!1){let n=1201,r=new Float64Array(3606);for(let i=0;i<n;i++){let n=Ir(i,e,t);for(let e=0;e<3;e++)r[(i+1)*3+e]=r[i*3+e]+n[e]}let i=(e,t)=>{let i=Math.max(0,Math.min(n,e)),a=Math.floor(i),o=i-a,s=r[a*3+t];return s+(r[Math.min(n,a+1)*3+t]-s)*o},a=new Float32Array(65536);for(let e=0;e<32;e++){let t=e/31,n=Math.max(1,400*t*t);for(let t=0;t<512;t++){let r=300+600*t/511,o=(e*512+t)*4;for(let e=0;e<3;e++)a[o+e]=(i(r+n/2+.5,e)-i(r-n/2+.5,e))/n;a[o+3]=1}}return a}function Rr(e){let t=Nr(e);return[t[0]**.4,t[1]**.4,t[2]**.4]}function zr(e){let t=0,n=0,r=0;for(let i=380;i<=780;i+=2){let a=Dr(i,e),[o,s,c]=Tr(i);t+=o*a,n+=s*a,r+=c*a}let i=Er([t,n,r]).map(e=>Math.max(0,e)),a=Math.max(...i);return[i[0]/a,i[1]/a,i[2]/a]}var Br={lowNm:400,highNm:700,bands:16,pitchSwing:.095,alignment:Math.SQRT1_2,spread:.106};function Vr(e,t){let n=2166136261;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619)>>>0;let r=(n&65535)/65535*Math.PI*2,i=(.4+.6*((n>>>16)/65535))*.0015*t;return[Math.cos(r)*i,Math.sin(r)*i]}var Hr=[638,532,462];function Ur(e,t,n,r=!1){let i=[0,0,0],a=Math.max(1,Math.round(t));for(let o=0;o<a;o++){let s=Ir(e-t/2+(o+.5)*t/a,n,r);i[0]+=s[0]/a,i[1]+=s[1]/a,i[2]+=s[2]/a}return i}function Wr(e){let[t,n,r,i,a,o,s,c,l]=e,u=a*l-o*c,d=-(i*l-o*s),f=i*c-a*s,p=t*u+n*d+r*f;return Math.abs(p)<1e-12?null:[u/p,(r*c-n*l)/p,(n*o-r*a)/p,d/p,(t*l-r*s)/p,(r*i-t*o)/p,f/p,(n*s-t*c)/p,(t*a-n*i)/p]}function Gr(e,t=!1){let n=Hr.map(n=>Ur(n,25,e,t));return Wr([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}var Kr=6500;function qr(e=!1){let t=Gr(Kr,e);return[t[0]+t[3]+t[6],t[1]+t[4]+t[7],t[2]+t[5]+t[8]]}function Jr(e,t,n=!1){let r=Ur(e,90,t,n);return 1/Math.max(1e-6,.2126*r[0]+.7152*r[1]+.0722*r[2])}var Yr={slope:.1,efficiency:.15,micro:.07,grain:.56,backSlope:.48,backEfficiency:.55},Xr={center:[-.073,0,.05],narrow:[164,287,174],wide:[64,126,74],back:[.65,.66],suppress:.48,title:[.49,.69],part:.44,rate:[13,7],neutral:550,range:105},Zr={slope:.36,relief:.26,shoulder:.036,core:.013,grain:.23,scatter:.055,diffuse:.037},Qr={core:.79,wing:.31,offset:.708,limit:.0115},$r=[\`direction\`,\`period\`,\`efficiency\`,\`width\`,\`specular\`,\`emission\`,\`height\`],ei=.02,ti=[620,540,460],ni={grating:0,black:1,zero:2,mirror:3,glitter:4};function ri(e,t,n){return(e>=0?e%7+1:0)<<5|(n&7)<<2|t&3}var ii=.8,ai=.05,oi=1.3,si=.005,ci={};function li(e=!1){let t=e?\`s\`:\`c\`;if(!ci[t]){let n=ti.map(t=>Ur(t,8,6500,e));ci[t]=Wr([...n[0],...n[1],...n[2]])??[1,0,0,0,1,0,0,0,1]}return ci[t]}var ui=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function di(e){let t=e.map(ui),n=li(),r=[0,1,2].map(e=>Math.max(0,n[e]*t[0]+n[3+e]*t[1]+n[6+e]*t[2])),i=r[0]+r[1]+r[2];return i<=1e-6?null:[r[0]/i,r[1]/i,r[2]/i]}function fi(e){let t=/^#([0-9a-f]{6})$/i.exec(e.trim());if(!t)return null;let n=parseInt(t[1],16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function pi(e,t){let n=[],r=e.width*e.height,i=Math.max(1,Math.floor(r/2e4));for(let t=0;t<r;t+=i)e.data[t*4+3]<128||n.push([e.data[t*4]/255,e.data[t*4+1]/255,e.data[t*4+2]/255]);if(n.length===0)return[[.5,.5,.5]];let a=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],o=[...n].sort((e,t)=>a(e)-a(t)),s=Array.from({length:t},(e,n)=>[...o[Math.floor((n+.5)/t*o.length)]]);for(let e=0;e<12;e++){let e=s.map(()=>[0,0,0,0]);for(let t of n){let n=0,r=1e9;s.forEach((e,i)=>{let a=(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2;a<r&&(r=a,n=i)});let i=e[n];i[0]+=t[0],i[1]+=t[1],i[2]+=t[2],i[3]++}s=s.map((t,n)=>e[n][3]>0?[e[n][0]/e[n][3],e[n][1]/e[n][3],e[n][2]/e[n][3]]:t)}return s.sort((e,t)=>a(t)-a(e))}function mi(e){let t=[620,580,540,500,470,440],n=e.length;return e.map((e,r)=>{let i=Math.max(...e),a=Math.min(...e),o=i>0?(i-a)/i:0,s=.2126*e[0]+.7152*e[1]+.0722*e[2],c=e[0]>=e[1]&&e[1]>=e[2]&&o>.08&&o<.55&&s>.55,l=n>1?-20+40*r/(n-1):0;return c?{match:r,color:\`art\`,lightAt:[0,0],wide:!0,width:.25,intensity:1}:{match:r,color:t[r%t.length],lightAt:[l,0],width:.08,intensity:1}})}function hi(e){let t=e.maps??{};if(Object.values(t).some(e=>e!==void 0&&e!==\`\`)||e.parts&&e.parts.length)return null;let n=e.default??{};if(n.color===\`rainbow\`||n.structure&&n.structure!==\`grating\`)return null;let r=typeof n.color==\`string\`&&n.color!==\`art\`?fi(n.color):null;return typeof n.color==\`string\`&&n.color!==\`art\`&&!r?null:{intensity:n.intensity??1,width:n.wide?Math.max(n.width??.25,.22):n.width??.08,specular:n.specular??0,lambda:typeof n.color==\`number\`?n.color:0,hex:r,wide:!!n.wide,lightAt:n.lightAt??[0,0]}}function gi(e){let t=Math.max(e[0],e[1],e[2]);return Math.max(0,Math.min(1,(t-.06)/.44))**.8}var _i=e=>Math.max(0,Math.min(255,Math.round(e*255))),vi=e=>e.wide?Math.max(e.width??.25,.22):e.width??.08;function yi(e,t,n,r,i,a){let{W:o,H:s,cardSize:c,frameW:l}=a,u=new Uint8Array(o*s*4),d=new Uint8Array(o*s*2),f=new Uint8Array(t.data),p={color:\`art\`,lightAt:[0,0],intensity:1,width:.08,wide:!1,specular:0,...e.default},{direction:m,period:h,efficiency:g,width:_}=n;if(!r&&!i&&!e.parts?.length&&typeof p.color==\`number\`&&(p.structure??\`grating\`)===\`grating\`&&!n.emission&&!n.specular&&!n.height&&m&&h&&g&&[t,m,h,g,_].every(e=>!e||e.data.length===o*s*4)){let e=_i(p.specular??0),t=_i((vi(p)-ei)/.38),n=ri(-1,p.wide?2:0,ni.grating);for(let r=0,i=0;r<u.length;r+=4,i+=2){if(!f[r+3])continue;let a=m.data[r];u[r]=a===255?0:a,u[r+1]=h.data[r],u[r+2]=g.data[r],u[r+3]=e,d[i]=_?_.data[r]:t,d[i+1]=n}return{matA:u,matB:d,color:f}}let v=e.parts??(i?mi(i):[]),y=new Map;v.forEach((e,t)=>{if(typeof e.match==\`string\`){let n=fi(e.match);n&&y.set(Math.round(n[0]*255)<<16|Math.round(n[1]*255)<<8|Math.round(n[2]*255),t)}});let b=[...y.entries()].map(([e,t])=>({r:e>>16,g:e>>8&255,b:e&255,j:t})),x=e=>{let t=y.get(e);if(t!==void 0)return t;let n=e>>16,r=e>>8&255,i=e&255,a=-1,o=3601;for(let e of b){let t=(n-e.r)**2+(r-e.g)**2+(i-e.b)**2;t<o&&(o=t,a=e.j)}return y.set(e,a),a},S=new Map;v.forEach((e,t)=>{typeof e.match==\`number\`&&S.set(e.match,t)});let C=new Map,w=(t,n)=>{if(!C.has(t)){let r=n.pattern&&tr(n.pattern)&&n.pattern!==\`art\`?n.pattern:null;C.set(t,r?Cr(r,o,s,{center:n.center,flow:n.flow,radius:n.radius,...e.prismFoil||e.squareFoil?{film:{size:c,cut:$n(e.cut)}}:{}}):null)}return C.get(t)},T=v.map(e=>({...p,...e})),E=(e,t)=>e?e.data[t*4]/255:-1,D=[p,...T].some(e=>e.structure===\`mirror\`&&e.bar),O=new Map,k=(e,t)=>{if(r){let t=e*4;return r.data[t+3]>=128?x(r.data[t]<<16|r.data[t+1]<<8|r.data[t+2]):-1}if(i){let e=0,n=1e9;return i.forEach((r,i)=>{let a=(t[0]-r[0])**2+(t[1]-r[1])**2+(t[2]-r[2])**2;a<n&&(n=a,e=i)}),S.get(e)??-1}return-1};if(D)for(let e=0;e<o*s;e++){if(t.data[e*4+3]===0)continue;let n=k(e,[t.data[e*4]/255,t.data[e*4+1]/255,t.data[e*4+2]/255]),r=e%o,i=Math.floor(e/o),a=O.get(n)??[r,i,r,i];O.set(n,[Math.min(a[0],r),Math.min(a[1],i),Math.max(a[2],r),Math.max(a[3],i)])}let A=c[0]*1e3/o,j=!!(e.prismFoil||e.squareFoil)&&!e.maps&&!e.parts,M=n.height,N=null,P=0,F=0;for(let e=0;e<s;e++)for(let r=0;r<o;r++){let i=e*o+r;if(t.data[i*4+3]/255<=0)continue;let a=[t.data[i*4]/255,t.data[i*4+1]/255,t.data[i*4+2]/255],m=k(i,a),h=m>=0?T[m]:p,g=h.structure??\`grating\`;if(g!==\`grating\`){let t=i*4,a=0,p=0,_=h.intensity??1,v=0,y=0;if(g===\`black\`||g===\`zero\`){let t=Un((r+.5)/o,(e+.5)/s,c),n=g===\`black\`?Math.atan2(-(l[1]+t[1]),l[0]+t[0]):(h.gratingAngle??0)*Math.PI/180;n%=Math.PI,n<0&&(n+=Math.PI);let i=h.period??(g===\`black\`?.25:.38);a=n/Math.PI,p=(i-Mn)/(2-Mn),g===\`black\`?v=h.reflectance??.05:(_=h.intensity??.8,v=((h.nEff??1.8)-oi)/.9999999999999998)}else if(g===\`mirror\`){let n=0,i=0;if(h.bar){let t=O.get(m)??[0,0,o-1,s-1],a=(t[0]+t[2])/2,l=(t[1]+t[3])/2,u=(h.bar.angle??0)*Math.PI/180,d=-Math.sin(u),f=Math.cos(u),p=(r-a)*A,g=-(e-l)*A,_=(p*d+g*f)/((h.bar.radius??.15)*c[0]*1e3);n=_*d,i=_*f}else if(M){let t=(e,t)=>M.data[(Math.min(s-1,Math.max(0,t))*o+Math.min(o-1,Math.max(0,e)))*4]/255*(h.relief??1),a=(t(r+1,e)-t(r-1,e))/(2*A),c=(t(r,e+1)-t(r,e-1))/(2*A);n=-a,i=c}if(a=.5+Math.max(-1,Math.min(1,n/ii))/2,p=.5+Math.max(-1,Math.min(1,i/ii))/2,_=h.reflectance??.9,v=((h.spread??.03)-si)/.145,h.color!==void 0&&h.color!==\`rainbow\`&&typeof h.color!=\`number\`){y|=1;let e=h.color===\`art\`?null:fi(h.color);if(e)for(let n=0;n<3;n++)f[t+n]=Math.round(e[n]*255)}}else a=((h.flake??.25)-ai)/.5499999999999999,p=((h.period??.9)-Mn)/(2-Mn);let b=E(n.efficiency,i);b>=0&&(_=b);let x=E(n.emission,i);x>=0&&(_*=x),u[t]=_i(a),u[t+1]=_i(p),u[t+2]=_i(_),u[t+3]=_i(v),d[i*2]=_i(((h.width??.08)-ei)/.38),d[i*2+1]=ri(m,y,ni[g]);continue}let _=Un((r+.5)/o,(e+.5)/s,c);if(h!==N){let e=h.lightAt??[0,0];N=h,P=Hn(\`horizontal\`,e[0]),F=Hn(\`vertical\`,e[1])}let v=[l[0]+P+_[0],l[1]+F+_[1]],y=Math.hypot(v[0],v[1]),b=Math.floor(r*440/o),x=Math.floor(e*440/o),S=Q(b+101,x+7),C=Math.atan2(-v[1],v[0]),D=540,I=1,L=0,R=0,z=null,B=h.color===\`rainbow\`&&m>=0?w(m,h):h.color===\`rainbow\`&&h.pattern?w(-1,h):null;if(B){let t=B(r,e);if(C=t.angle,L=t.period,j||(I*=t.eff??1),h.achromatic&&(z=di([1,1,1]),z)){R|=1;for(let e=0;e<3;e++)f[i*4+e]=255}}else if(typeof h.color==\`number\`)D=h.color;else{let e=h.color===\`art\`||h.color===void 0?null:fi(h.color);if(z=di(e??a),z?R|=1:I=0,e)for(let t=0;t<3;t++)f[i*4+t]=Math.round(e[t]*255)}L||=D/(1e3*Math.max(.05,y)),h.wide&&(R|=2),C+=(S-.5)*.012;let V=(h.intensity??1)*gi(a)*I,ee=vi(h),H=h.specular??0,te=E(n.direction,i);te>=0&&(C=te*Math.PI);let U=E(n.period,i);U>=0&&(L=Mn+U*(2-Mn)),(te>=0||U>=0)&&(R&=-2,z=null);let ne=E(n.efficiency,i);ne>=0&&(V=ne);let W=E(n.width,i);W>=0&&(ee=ei+W*.38);let re=E(n.specular,i);re>=0&&(H=re);let ie=E(n.emission,i);ie>=0&&(V*=ie);let G=C%Math.PI;G<0&&(G+=Math.PI);let ae=i*4;u[ae]=Math.round(G/Math.PI*255),u[ae+1]=_i((L-Mn)/(2-Mn)),u[ae+2]=_i(V),u[ae+3]=_i(H),d[i*2]=_i((ee-ei)/.38),d[i*2+1]=ri(m,R,ni.grating)}return{matA:u,matB:d,color:f}}function bi(e,t,n,r,i=3){if(r<1)return e;let a=new Float32Array(t*n),o=2*r+1;for(let s=0;s<i;s++){for(let i=0;i<n;i++){let n=i*t,s=0;for(let i=-r;i<=r;i++)s+=e[n+Math.min(t-1,Math.max(0,i))];for(let i=0;i<t;i++)a[n+i]=s/o,s+=e[n+Math.min(t-1,i+r+1)]-e[n+Math.max(0,i-r)]}for(let i=0;i<t;i++){let s=0;for(let e=-r;e<=r;e++)s+=a[Math.min(n-1,Math.max(0,e))*t+i];for(let c=0;c<n;c++)e[c*t+i]=s/o,s+=a[Math.min(n-1,c+r+1)*t+i]-a[Math.max(0,c-r)*t+i]}}return e}function xi(e,t,n,r,i){let a=new Float32Array(r*i),o=t/r,s=n/i;for(let n=0;n<i;n++)for(let i=0;i<r;i++){let c=0,l=0,u=Math.floor(i*o),d=Math.max(u+1,Math.floor((i+1)*o)),f=Math.floor(n*s),p=Math.max(f+1,Math.floor((n+1)*s));for(let n=f;n<p;n++)for(let r=u;r<d;r++){let i=(n*t+r)*4,a=e[i+3]/255,o=(.2126*e[i]+.7152*e[i+1]+.0722*e[i+2])/255;c+=(o*.7+.3)*a,l++}a[n*r+i]=c/l}return Si({w:r,h:i,v:a},1)}var Si=(e,t)=>({w:e.w,h:e.h,v:bi(Float32Array.from(e.v),e.w,e.h,t,2)});function Ci(e){let t=Math.max(1,Math.floor(e.w/2)),n=Math.max(1,Math.floor(e.h/2)),r=new Float32Array(t*n);for(let i=0;i<n;i++)for(let n=0;n<t;n++){let a=Math.min(e.w-1,n*2),o=Math.min(e.h-1,i*2),s=Math.min(e.w-1,a+1),c=Math.min(e.h-1,o+1);r[i*t+n]=(e.v[o*e.w+a]+e.v[o*e.w+s]+e.v[c*e.w+a]+e.v[c*e.w+s])/4}return{w:t,h:n,v:r}}function wi(e,t,n){let r=Math.min(e.w-1.001,Math.max(0,t)),i=Math.min(e.h-1.001,Math.max(0,n)),a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*e.w+a;return(e.v[l]*(1-s)+e.v[l+1]*s)*(1-c)+(e.v[l+e.w]*(1-s)+e.v[l+e.w+1]*s)*c}function Ti(e,t,n,r){let i=new Float64Array((t+1)*(n+1));for(let r=0;r<n;r++){let n=0;for(let a=0;a<t;a++)n+=e[r*t+a],i[(r+1)*(t+1)+a+1]=i[r*(t+1)+a+1]+n}let a=new Float32Array(t*n);for(let e=0;e<n;e++){let o=Math.max(0,e-r),s=Math.min(n,e+r+1);for(let n=0;n<t;n++){let c=Math.max(0,n-r),l=Math.min(t,n+r+1);a[e*t+n]=i[s*(t+1)+l]-i[o*(t+1)+l]-i[s*(t+1)+c]+i[o*(t+1)+c]}}return a}function Ei(e,t,n={}){let r=n.levels??4,i=n.iterations??4,a=n.radius??3,o=[e],s=[t];for(let e=1;e<r;e++)o.push(Ci(o[e-1])),s.push(Ci(s[e-1]));let c=new Float32Array(o[r-1].w*o[r-1].h*2);for(let e=r-1;e>=0;e--){let t=o[e],n=s[e],{w:l,h:u}=t;if(e<r-1){let t=o[e+1],n=new Float32Array(l*u*2);for(let e=0;e<u;e++)for(let r=0;r<l;r++){let i=Math.min(t.w-1,Math.floor(r/2)),a=Math.min(t.h-1,Math.floor(e/2));n[(e*l+r)*2]=c[(a*t.w+i)*2]*2,n[(e*l+r)*2+1]=c[(a*t.w+i)*2+1]*2}c=n}for(let e=0;e<i;e++){let e=l*u,r=new Float32Array(e),i=new Float32Array(e),o=new Float32Array(e),s=new Float32Array(e),d=new Float32Array(e);for(let e=0;e<u;e++)for(let a=0;a<l;a++){let u=e*l+a,f=c[u*2],p=c[u*2+1],m=wi(n,a+f,e+p),h=(wi(t,a+1,e)-wi(t,a-1,e)+wi(n,a+f+1,e+p)-wi(n,a+f-1,e+p))/4,g=(wi(t,a,e+1)-wi(t,a,e-1)+wi(n,a+f,e+p+1)-wi(n,a+f,e+p-1))/4,_=m-t.v[u];r[u]=h*h,i[u]=h*g,o[u]=g*g,s[u]=h*_,d[u]=g*_}let f=Ti(r,l,u,a),p=Ti(i,l,u,a),m=Ti(o,l,u,a),h=Ti(s,l,u,a),g=Ti(d,l,u,a),_=new Float32Array(e*2);for(let t=0;t<e;t++){let e=f[t]+1e-4,n=p[t],r=m[t]+1e-4,i=e*r-n*n,a=0,o=0;i>1e-9&&(a=-(r*h[t]-n*g[t])/i,o=-(-n*h[t]+e*g[t])/i),a=Math.max(-2,Math.min(2,a)),o=Math.max(-2,Math.min(2,o)),_[t*2]=c[t*2]+a,_[t*2+1]=c[t*2+1]+o}let v=new Float32Array(e*2);for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=0,r=0,i=0;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=Math.min(l-1,Math.max(0,t+o)),c=Math.min(u-1,Math.max(0,e+a));n+=_[(c*l+s)*2],r+=_[(c*l+s)*2+1],i++}v[(e*l+t)*2]=n/i,v[(e*l+t)*2+1]=r/i}c=v}}return c}var Di=.25;function Oi(e,t,n,r){let i=new Uint8Array(n*r*4),a=(e,t)=>Math.max(0,Math.min(255,Math.round((e/t/(2*Di)+.5)*255)));for(let o=0;o<n*r;o++)i[o*4]=a(e[o*2],n),i[o*4+1]=a(e[o*2+1],r),i[o*4+2]=a(t[o*2],n),i[o*4+3]=a(t[o*2+1],r);return i}function ki(e,t){let{w:n,h:r}=e,i=.042*Math.min(n,r),a=(e,t)=>{let a=Ei(e,t,{levels:Math.max(1,Math.min(3,Math.floor(Math.log2(Math.min(n,r)))-2)),radius:4});for(let e=0;e<a.length;e+=2){let t=Math.hypot(a[e],a[e+1]),n=i/Math.hypot(i,t);a[e]*=n,a[e+1]*=n}return a};return Oi(a(e,t),a(t,e),n,r)}function Ai(e){let t=parseInt(e.slice(1),16),n=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[n(t>>16&255)**2,n(t>>8&255)**2,n(t&255)**2]}var ji={"#ffc857":.62,"#ff5a5a":.5};function Mi(e){return ji[e.toLowerCase()]??0}function Ni(e){let t=[],n=e=>{throw Error(\`card.json: \${e}\`)};typeof e==\`object\`&&e||n(\`中身がオブジェクトではありません\`);let r=e;r.stock===void 0||typeof r.stock==\`string\`&&Object.hasOwn(u,r.stock)||n(\`stock に指定した素材がありません\`),r.foilFinish!==void 0&&r.foilFinish!==\`soft\`&&r.foilFinish!==\`facet\`&&n(\`foilFinish は soft または facet\`),r.sharpHolo!==void 0&&typeof r.sharpHolo!=\`boolean\`&&n(\`sharpHolo は true または false\`),r.version!==1&&n(\`version は 1 だけ読めます（\${String(r.version)}）\`),r.structure!==void 0&&r.structure!==\`emboss\`&&r.structure!==\`volume\`&&n(\`structure は emboss か volume\`),r.renderMode!==void 0&&r.renderMode!==\`classic\`&&r.renderMode!==\`diffractive\`&&n(\`renderMode は classic か diffractive\`);let i=r.size;i&&Array.isArray(i.px)&&i.px.length===2||n(\`size.px（[幅, 高さ]）がありません\`);let[a,o]=i.px;if(a>0&&o>0||n(\`size.px が正しくありません\`),i.widthMm>0&&i.heightMm>0||n(\`size.widthMm / heightMm がありません\`),Array.isArray(r.layers)&&r.layers.length!==0||n(\`layers がありません\`),r.relief!==void 0){let e=r.relief;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`relief.map（高さの画像）がありません\`),e.depthMm!==void 0&&!(typeof e.depthMm==\`number\`&&e.depthMm>=0&&e.depthMm<=2)&&n(\`relief.depthMm は 0〜2（mm）\`);let t=e.diffract;t!==void 0&&!(typeof t==\`number\`&&t>=0&&t<=1)&&n(\`relief.diffract は 0〜1\`)}if(r.film!==void 0){let e=r.film;typeof e==\`object\`&&e||n(\`film は {warpMm, rippleMm, spacingMm, relief, gain}\`);for(let[t,r,i]of[[\`warpMm\`,0,2],[\`rippleMm\`,0,.1],[\`spacingMm\`,.2,50],[\`relief\`,0,1],[\`gain\`,0,5]]){let a=e[t];a!==void 0&&!(typeof a==\`number\`&&a>=r&&a<=i)&&n(\`film.\${t} は \${r}〜\${i}\`)}}if(r.studio!==void 0){let e=r.studio;e&&typeof e.map==\`string\`&&e.map||n(\`部分加工の画像がありません\`),e?.frames===void 0||Array.isArray(e.frames)&&e.frames.length&&!e.frames.some(e=>typeof e!=\`string\`||!e)||n(\`部分加工のコマが不正です\`),e?.tint!==void 0&&!(typeof e.tint==\`number\`&&e.tint>=0&&e.tint<1)&&n(\`studio.tint（膜の濃さ）は 0〜1\`)}if(r.gloss!==void 0){let e=r.gloss;typeof e==\`object\`&&e&&typeof e.map==\`string\`&&e.map||n(\`gloss.map（ツヤの所の画像）がありません\`);let t=e.gain;t!==void 0&&!(typeof t==\`number\`&&t>=0&&t<=5)&&n(\`gloss.gain は 0〜5\`)}r.shine!==void 0&&!(typeof r.shine==\`number\`&&r.shine>=0&&r.shine<=5)&&n(\`shine は 0〜5\`);let s=r.layers;return s.length>8&&n(\`層は 8 枚までです（\${s.length} 枚）\`),s.forEach((e,r)=>{e&&typeof e==\`object\`||n(\`layers[\${r}] が { } ではありません\`);let i=\`layers[\${r}]「\${e.name??\`\`}」\`;if(Array.isArray(e.frames)&&!e.frames.length&&n(\`\${i}: frames が空です\`),!e.image&&!(Array.isArray(e.frames)&&e.frames.length>0)&&n(\`\${i}: image か frames が要ります\`),e.image&&e.frames&&t.push(\`\${i}: image と frames の両方があるので frames を使います\`),e.grid?(Array.isArray(e.grid)&&e.grid.length===2&&e.grid[0]>=1&&e.grid[1]>=1||n(\`\${i}: grid は [横の枚数, 縦の枚数]\`),e.frames&&e.frames.length===e.grid[0]*e.grid[1]||n(\`\${i}: grid \${e.grid?.join(\`×\`)} と frames の枚数（\${e.frames?.length??0}）が合いません\`)):e.frames&&e.frames.length>1&&e.switch!==\`horizontal\`&&e.switch!==\`vertical\`&&n(\`\${i}: frames には switch（horizontal / vertical）が要ります\`),e.structure!==void 0&&e.structure!==\`emboss\`&&e.structure!==\`volume\`&&n(\`\${i}: structure は emboss か volume\`),e.renderMode!==void 0&&e.renderMode!==\`classic\`&&e.renderMode!==\`diffractive\`&&n(\`\${i}: renderMode は classic か diffractive\`),e.holo&&(e.holo.mask||n(\`\${i}: holo.mask がありません\`),tr(e.holo.pattern)||t.push(\`\${i}: 模様「\${e.holo.pattern}」はまだありません。glitter で代わりに描きます（使える模様: \${er.join(\`, \`)}）\`)),e.foil&&!e.foil.mask&&n(\`\${i}: foil.mask がありません\`),e.lens){let t=e.lens;e.image||n(\`\${i}: lens には image（レンズの範囲）が要ります\`),t.icon||n(\`\${i}: lens.icon（小さな絵）がありません\`),Array.isArray(t.iconRect)&&t.iconRect.length===4&&t.iconRect[2]>0&&t.iconRect[3]>0||n(\`\${i}: lens.iconRect は [x, y, 幅, 高さ]（px）\`),t.pitch>0||n(\`\${i}: lens.pitch（絵の並びの間隔 mm）は 0 より大きく\`),typeof t.depth!=\`number\`&&n(\`\${i}: lens.depth（見かけの奥行き mm）は数\`)}if(e.float){e.image||n(\`\${i}: float には image（浮かぶ絵）が要ります\`);for(let t of[\`depth\`,\`width\`,\`gain\`])e.float[t]!==void 0&&typeof e.float[t]!=\`number\`&&n(\`\${i}: float.\${t} は数\`);e.float.width!==void 0&&!(e.float.width>0)&&n(\`\${i}: float.width は 0 より大きく\`)}e.glow&&(!e.image&&!e.frames?.length&&n(\`\${i}: glow には image か frames（光る形）が要ります\`),e.glow.gain!==void 0&&!(typeof e.glow.gain==\`number\`&&e.glow.gain>=0)&&n(\`\${i}: glow.gain は 0 以上の数\`));let a=e.frames?.length??1;e.foil?.masks&&(!Array.isArray(e.foil.masks)||e.foil.masks.length!==a)&&n(\`\${i}: foil.masks は frames と同じ枚数（\${a}）\`),e.diffraction?.frameMaps&&(!Array.isArray(e.diffraction.frameMaps)||e.diffraction.frameMaps.length!==a||e.diffraction.frameMaps.some(e=>!e||typeof e!=\`object\`))&&n(\`\${i}: diffraction.frameMaps は frames と同じ枚数（\${a}）\`),e.noaArea&&(!Array.isArray(e.noaArea)||e.noaArea.length!==4||!e.noaArea.every(Number.isFinite)||e.noaArea[2]<=0||e.noaArea[3]<=0||e.motion!==\`portrait\`||!e.depthMap)&&n(\`\${i}: 立体原画の配置と深度を確認してください\`),e.angles&&!(Array.isArray(e.angles)&&e.angles.length===2&&e.angles[0]!==e.angles[1])&&n(\`\${i}: angles は [最初の絵の角度, 最後の絵の角度]（度）\`),e.holo?.map&&e.holo.map!==\`hue\`&&e.holo.map!==\`dotmatrix\`&&n(\`\${i}: holo.map は hue か dotmatrix\`),e.foil?.color&&t.push(\`\${i}: foil.color は今は使いません（絵の色をそのまま箔の色にします）\`)}),{card:r,warnings:t}}var Pi=[];function Fi(...e){let[t,n,r,i,a,o]=e,s=!i&&!a&&Object.keys(r).length===0&&n.data.length===o.W*o.H*4;if(s){let e=n.data;for(let t=0;t<e.length;t++)if(e[t]!==255){s=!1;break}}if(!s)return yi(...e);let c=JSON.stringify([t,o]),l=Pi.findIndex(e=>e.key===c);if(l>=0){let e=Pi.splice(l,1)[0];return Pi.unshift(e),e.baked}let u=yi(...e);return Pi.unshift({key:c,baked:u}),Pi.length=Math.min(Pi.length,2),u}var Ii=.4,Li=.12,Ri=e=>!e.stock||e.relief?.fine===!0&&p(e.stock)?0:e.stock===\`goldmono\`||e.stock===\`silvermono\`?Li:Ii;function zi(e,t){let[n,r]=e.size.px,i=(e,i=!1)=>{let a=t.get(e);if(!a)throw Error(\`画像「\${e}」がありません\`);if(!i&&(a.width!==n||a.height!==r))throw Error(\`画像「\${e}」の大きさが \${a.width}×\${a.height} です（\${n}×\${r} にそろえる）\`);return a},a=[e.size.widthMm/1e3,e.size.heightMm/1e3],o=e.layers.map(t=>{if(t.lens){let e=i(t.image),a=i(t.lens.icon),[o,s,c,l]=t.lens.iconRect;return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array},{color:new Uint8Array(a.data),mat:new Uint8Array}],lens:{rect:[o/n,s/r,c/n,l/r],pitchMm:t.lens.pitch,depthMm:t.lens.depth,ortho:!!t.lens.ortho,overlay:!!t.lens.overlay}}}if(t.glow){let e=t.frames??[t.image],n=.45,r=0;if(e.length>1&&t.angles){let[e,i]=t.angles.map(e=>Hn(\`horizontal\`,e));n=(i-e)/2,r=(i+e)/2}return{name:t.name,depth:0,kind:e.length>1?\`framesX\`:\`static\`,span:n,snap:!1,shift:r,frames:e.map(e=>({color:new Uint8Array(i(e).data),mat:new Uint8Array})),glow:{gain:t.glow.gain??1}}}if(t.float){let e=i(t.image);return{name:t.name,depth:0,kind:\`static\`,span:1,snap:!0,shift:0,frames:[{color:new Uint8Array(e.data),mat:new Uint8Array}],float:{depthMm:t.float.depth??-15,width:t.float.width??.12,gain:t.float.gain??1.2},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{}}}let o=t.frames??[t.image],s=t.holo&&t.holo.mask!==\`alpha\`?i(t.holo.mask):null,c=t.foil&&t.foil.mask!==\`alpha\`?i(t.foil.mask):null,l=t.holo?tr(t.holo.pattern)?t.holo.pattern:\`glitter\`:null,u=l===\`art\`,d=l&&l!==\`art\`?Cr(l,n,r,{center:t.holo.center,flow:t.holo.flow,radius:t.holo.radius}):null,f=t.holo?t.holo.strength??1:0,p=t.foil?t.foil.strength??1:0,m=new Float32Array(n*r),h=new Float32Array(n*r).fill(1);if(d)for(let e=0,t=0;e<r;e++)for(let r=0;r<n;r++,t++){let n=d(r,e);m[t]=n.angle,h[t]=n.period}let g=t.holo?.map??\`hue\`,_=(t.renderMode??e.renderMode)===\`diffractive\`,v=!_&&u&&t.holo.mask===\`alpha\`&&!t.foil,y=t.diffraction??{},b={};if(_)for(let e of $r)y.maps?.[e]&&(b[e]=i(y.maps[e]));let x=_&&y.maps?.parts&&y.maps.parts!==\`auto\`?i(y.maps.parts):null,S=_&&y.maps?.parts===\`auto\`?pi(i(o[0]),y.autoParts??6):null,C=t.grid?\`framesXY\`:o.length>1?t.switch===\`horizontal\`?\`framesX\`:\`framesY\`:\`static\`,w=t.snap??o.length<=3,T=t.span??(w?.6:.45),E=t.shift??(w?.25:0);if(t.angles){let e=t.switch===\`vertical\`&&!t.grid?\`vertical\`:\`horizontal\`,[n,r]=t.angles.map(t=>Hn(e,t));T=(r-n)/2,E=(r+n)/2}let D=.45,O=0;if(t.grid&&t.anglesY){let[e,n]=t.anglesY.map(e=>Hn(\`vertical\`,e));D=(n-e)/2,O=(n+e)/2}let k=y;if(_&&o.length>1&&C!==\`framesY\`&&y.default?.width===void 0){let e=C===\`framesXY\`?t.grid[0]:o.length,n=Math.abs(T)/Math.max(1,e-1);k={...y,default:{...y.default,width:Math.min(.35,Math.max(.08,.8*n))}}}let A=_?hi(k):null,j=[0,Math.SQRT1_2],M=e=>{if(C===\`static\`)return j;if(C===\`framesXY\`){let n=t.grid[0],r=t.grid[1],i=e%n,a=Math.floor(e/n);return[j[0]+E+T*(n>1?2*i/(n-1)-1:0),j[1]+O+D*(r>1?2*a/(r-1)-1:0)]}let n=o.length-1,r=E+T*(n>0?2*e/n-1:0);return C===\`framesX\`?[j[0]+r,j[1]]:[j[0],j[1]+r]},N=v&&C===\`static\`&&!t.motion&&t.image===\`figure.png\`&&t.depthMap===\`holo_depth.png\`&&(t.structure??e.structure)===\`volume\`&&(t.volume?.color===\`vivid\`||t.volume?.color===\`duo\`||t.volume?.color===\`curtain\`),P=o.map((e,o)=>{let l=M(o),d=i(e);if(v){let e=new Uint8Array(d.data);if(N)for(let t=0;t<e.length;t+=4){if(e[t+3]===255)continue;let n=e[t+3]/255;for(let r=0;r<3;r++)e[t+r]=Math.round(e[t+r]*n)}return{color:e,mat:new Uint8Array}}if(A)return{color:new Uint8Array(d.data),mat:new Uint8Array};if(_){let e=y.frameMaps?.[o],t=e?{...b}:b;if(e)for(let n of $r)e[n]&&(t[n]=i(e[n]));let s=Fi(k,d,t,x,S,{W:n,H:r,cardSize:a,frameW:l});return{color:s.color,mat:s.matA,matB:s.matB}}let C=new Wn(n,r),w=d.data,T=t.foil?.masks?i(t.foil.masks[o]):c;for(let e=0;e<n*r;e++){let i=w[e*4+3]/255;if(i<=0)continue;let o=t.holo?(s?s.data[e*4]/255:+(i>0))*f:0,c=t.foil?(T?T.data[e*4]/255:1)*p:0;t.foil?.sheen&&T&&!t.holo&&(o=c*T.data[e*4+1]/255,c-=o);let d=o+c;d>1&&(o/=d,c/=d);let _=w[e*4]/255,v=w[e*4+1]/255,y=w[e*4+2]/255;if(u){let t;if(g===\`dotmatrix\`){let i=e%n,o=Math.floor(e/n),s=Un((i+.5)/n,(o+.5)/r,a);t=or(_,v,y,i,o,n,[l[0]+s[0],l[1]+s[1]])}else t=sr(_,v,y,e%n,Math.floor(e/n),n);C.set(e,[_,v,y],i,t.angle,t.period,o,c)}else C.set(e,[_,v,y],i,m[e],h[e],o,c)}return C.frame()}),F=t.blend??(w?.06:.12);C===\`framesY\`&&(e.structure??\`emboss\`)===\`emboss\`&&(F=Math.min(F,.06));let I;if(t.morph&&P.length>1){let e=Math.round(n/4),i=Math.round(r/4),a=P.map(t=>xi(t.color,n,r,e,i));I=[];for(let n=0;n+1<a.length;n++)t.motion===\`portrait\`?I.push(ki(a[n],a[n+1])):I.push(Oi(Ei(a[n],a[n+1]),Ei(a[n+1],a[n]),e,i))}let L;if(t.portraitZones&&t.depthMap&&t.motion===\`portrait\`){let e=i(t.portraitZones).data;L=[new Uint8Array(n*r),new Uint8Array(n*r)];for(let t=0;t<n*r;t++)L[0][t]=e[t*4],L[1][t]=e[t*4+1]}let R;if(t.depthMap){let e=i(t.depthMap);if(R=new Uint8Array(n*r),t.noaArea&&t.motion===\`portrait\`){L=[new Uint8Array(n*r),new Uint8Array(n*r)];for(let t=0;t<n*r;t++)R[t]=e.data[4*t+1],L[0][t]=e.data[4*t],L[1][t]=e.data[4*t+2]}else for(let t=0;t<n*r;t++)R[t]=e.data[t*4]}let z=_&&t.diffraction?.film===\`silver\`&&(t.diffraction.prismFoil===!0||t.diffraction.squareFoil===!0),B=t.diffraction?.default?.pattern??\`\`;return{name:t.name,depth:t.depth??0,kind:C,frames:P,span:T,snap:w,shift:E,blend:F,...t.motion?{motion:t.motion}:{},...t.noaArea&&R?{noaArea:t.noaArea}:{},...v?{art:{holo:f,map:g}}:{},...R?{depthMap:R,depthRange:t.depthRange??1}:{},...N?{volumeRelief:N}:{},...N&&t.volume?.color===\`duo\`?{duoCoverage:jn(i(\`figure.png\`))}:{},...L?{portraitZones:L}:{},...typeof t.scale==\`number\`&&t.scale>1?{scale:Math.min(2,t.scale)}:{},...I?{flows:I}:{},...t.grid?{gridNX:t.grid[0],spanY:D,shiftY:O}:{},...t.structure?{structure:t.structure}:{},..._?{diffractive:!0}:{},...A?{diffProc:A}:{},..._&&t.diffraction?.film===\`silver\`?{diffSilver:!0}:{},..._&&t.diffraction?.film===\`blackholo\`?{diffBlackHolo:!0}:{},...z&&lr[B]?{diffFoil:lr[B],filmCut:$n(t.diffraction.cut)}:{},...z&&lr[B]&&!t.diffraction.maps&&!t.diffraction.parts?{diffSpin:!0}:{},...z?{diffEnv:!0,diffEnvSilver:!0}:{},..._&&(t.diffraction?.film===\`silver\`||t.diffraction?.film===\`blackholo\`)&&t.diffraction.env===!0?{diffEnv:!0}:{},..._&&t.diffraction?.design===\`flat\`?{diffFlat:!0}:{},...t.foil&&typeof t.foil.rough==\`number\`&&t.foil.rough>0?{foilRough:Math.min(1,t.foil.rough)}:{},..._&&y.accent?{diffAccent:y.accent}:{},..._&&typeof t.diffraction?.window==\`number\`?{diffWin:Math.max(.1,Math.min(.9,t.diffraction.window))}:{},..._&&typeof t.diffraction?.tint==\`string\`&&/^#[0-9a-f]{6}$/i.test(t.diffraction.tint)?{diffTint:Ai(t.diffraction.tint),diffLive:Mi(t.diffraction.tint)}:{},...(t.structure??e.structure)===\`volume\`?{volume:{color:t.volume?.color??\`true\`,nm:t.volume?.nm??560,opaque:t.volume?.opaque??!1,gamut:t.volume?.gamut??\`wide\`,haze:t.volume?.haze??.05,grain:t.volume?.grain??.25,gain:t.volume?.gain??1.6}}:{}}}),s=e=>({width:e.width,height:e.height,data:e.data});return{title:e.title,...e.studio?{studio:{...s(i(e.studio.map)),frames:e.studio.frames?.map(e=>s(i(e))),surface:A(e.studio.surface),white:e.studio.white!==!1,retro:e.studio.retro===!0,...e.studio.tint?{tint:e.studio.tint}:{}}}:{},...e.stock?{stock:e.stock}:{},...e.foilFinish?{foilFinish:e.foilFinish}:{},...e.sharpHolo&&p(e.stock)?{sharpHolo:!0}:{},look:{darkness:e.darkness,over:e.over,light:e.light,lightElev:e.lightElev,...e.shine===void 0?{}:{shine:e.shine}},structure:e.structure??\`emboss\`,flowSize:[Math.round(n/4),Math.round(r/4)],...e.back?{back:s(i(e.back,!0))}:{},...e.relief?{relief:{...s(i(e.relief.map)),depthMm:e.relief.depthMm??.2,...e.relief.fine===!0?{fine:!0}:{},...e.relief.diffract===void 0?{}:{diffract:e.relief.diffract},spanMm:Ri(e)}}:{},...e.film?{film:{warpMm:e.film.warpMm??0,rippleMm:e.film.rippleMm??0,spacingMm:e.film.spacingMm??4,relief:e.film.relief??0,gain:e.film.gain??1}}:{},...e.gloss?{gloss:{...s(i(e.gloss.map)),gain:e.gloss.gain??1}}:{},...e.seeThrough===!0?{seeThrough:!0}:{},width:n,height:r,cardSize:[e.size.widthMm/1e3,e.size.heightMm/1e3],corner:.003,w0:[0,Math.SQRT1_2],layers:o}}var Bi=.9;function Vi(e,t){let n=t.width,r=t.height,i=(t,i)=>{e.globalCompositeOperation=t,e.fillStyle=i,e.fillRect(0,0,n,r)};e.globalCompositeOperation=\`copy\`,e.drawImage(t,0,0),i(\`destination-over\`,\`#000\`),i(\`color\`,\`#808080\`),i(\`color-burn\`,\`rgb(25,25,25)\`),e.globalCompositeOperation=\`multiply\`,e.drawImage(t,0,0),e.globalCompositeOperation=\`source-over\`}var Hi=(e,t)=>Math.max(1,Math.min(e,t)/132),Ui=()=>document.createElement(\`canvas\`),Wi=()=>({halves:[],small:Ui(),hot:Ui(),tiny:Ui(),soft:Ui(),glow:Ui()});function Gi(e,t,n){let r=e.getContext(\`2d\`);return e.width!==t||e.height!==n?(e.width=t,e.height=n):(r.globalAlpha=1,r.globalCompositeOperation=\`source-over\`,r.clearRect(0,0,t,n)),r}function Ki(e,t){let n=Hi(e.width,e.height),r=(e,t)=>Math.max(4,Math.round(e/t)),i=r(e.width,n),a=r(e.height,n),o=r(e.width,n*3),s=r(e.height,n*3),c=e;for(let e=0;c.width>2*i&&c.height>2*a;e++){let n=t.halves[e]??=Ui(),r=Math.ceil(c.width/2),i=Math.ceil(c.height/2);Gi(n,r,i).drawImage(c,0,0,r,i),c=n}Gi(t.small,i,a).drawImage(c,0,0,i,a),Vi(Gi(t.hot,i,a),t.small),Gi(t.tiny,o,s).drawImage(t.hot,0,0,o,s);let l=Gi(t.soft,o,s);l.globalCompositeOperation=\`lighter\`,l.globalAlpha=.25;for(let[e,n]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])l.drawImage(t.tiny,e,n);l.globalAlpha=1,l.globalCompositeOperation=\`source-over\`}function qi(e,t){let n=Wi();return()=>{Ki(e,n);let r=n.small.width,i=n.small.height,a=Gi(t,r,i);a.drawImage(n.soft,0,0,r,i),a.globalCompositeOperation=\`destination-in\`,a.drawImage(n.small,0,0),a.globalCompositeOperation=\`source-over\`}}var Ji=\`
uniform sampler2D uStudioMap, uStudioOdd;     // 部分加工の地図（動くシールは、偶数番目と奇数番目のコマ）
uniform float uPlate;                         // 奇数番目のコマの割合（1 枚の絵は 0）
uniform sampler2D uRub, uRubArt;
uniform bool uRubImage;
uniform bool uStudioOn, uRubbing, uWhiteBase;
uniform ivec4 uFinish; // コート、ホロの位置、模様、表面
uniform vec4 uPattern; // 倍率、回転、樹脂厚、曇り
uniform vec4 uMaterialFX; // 虹の密度、黒の深さ、膜の濃さ、サテンの色
uniform vec4 uFilmFX;
uniform vec2 uColorFX; // 色相、光量
vec2 gSlope=vec2(0.);         // 面の反り（finishPrint が入れる）
vec3 gLight=vec3(0.,0.,1.);   // 主な灯りの向き（面の座標）
vec3 opal(float x){return .52+.48*cos(x+vec3(0.,4.189,2.094));}
bool gNamed=false;            // 加工の付いた名前の所（plateAt が入れる）
// 部分加工の地図（R 刷った範囲、G 加工の番号、B 強さ。A は、加工の付いた名前の所だけ 254）。コマの替わり目では、絵と同じ割合で混ぜる。番号の違う所は、強い方の加工を、その割合の強さで
vec3 plateAt(vec2 uv){
  ivec2 size=textureSize(uStudioMap,0);
  vec4 a=texelFetch(uStudioMap,clamp(ivec2(uv*vec2(size)),ivec2(0),size-1),0);
  gNamed=abs(a.a*255.-254.)<.5;
  if(uPlate<=0.)return a.rgb;
  size=textureSize(uStudioOdd,0);
  vec4 b=texelFetch(uStudioOdd,clamp(ivec2(uv*vec2(size)),ivec2(0),size-1),0);
  if(uPlate>=.5)gNamed=abs(b.a*255.-254.)<.5;
  if(uPlate>=1.)return b.rgb;
  float r=mix(a.r,b.r,uPlate);
  if(abs(a.g-b.g)<.002)return vec3(r,a.g,mix(a.b,b.b,uPlate));
  a.b*=1.-uPlate;b.b*=uPlate;
  return vec3(r,a.b>b.b?a.gb:b.gb);
}
mat2 patternRotation(){
  float a=uPattern.y;
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
float decal(vec2 pos,int id){
  vec2 p=fract(pos)-.5;
  float r=length(p), a=atan(p.y,p.x+.00001);
  if(id==1){
    // 星: まっすぐな辺と、とがった 5 つの角（波の式で描いていた間は、角が丸く、花やヒトデに見えた）
    float b=abs(mod(a+2.1991,1.2566)-.6283);
    return 1.-smoothstep(-.012,.012,dot(r*vec2(cos(b),sin(b))-vec2(.385,0.),vec2(.4426,.8967)));
  }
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
// ラメの粒（いびつなます）。返すのは、粒ごとの乱数
float flakeSeed(vec2 p){
  vec2 origin=floor(p); float best=10., seed=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 cell=origin+vec2(i,j); float h=hash12(cell);
    vec2 diff=cell+.12+.76*vec2(h,hash12(cell+14.7))-p;
    float d=dot(diff,diff); if(d<best){best=d;seed=h;}
  }
  return seed;
}
// 割れガラスのかけら: いびつなますを、さらに 2 本の直線で切る（とがった大小のかけら）。返すのは、かけらごとの乱数 2 つ
vec2 crackCell(vec2 p){
  vec2 origin=floor(p),id=origin,off=vec2(0.); float best=10.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    vec2 cell=origin+vec2(i,j), diff=cell+vec2(hash12(cell),hash12(cell+14.7))-p;
    float d=dot(diff,diff); if(d<best){best=d;id=cell;off=diff;}
  }
  float t1=hash12(id+3.1)*6.283, t2=t1+.7+1.6*hash12(id+7.9);
  float s1=step(.36*(hash12(id+5.3)-.5),dot(off,vec2(cos(t1),sin(t1))));
  float s2=step(.36*(hash12(id+9.7)-.5),dot(off,vec2(cos(t2),sin(t2))));
  vec2 k=id+vec2(17.*s1,31.*s2);
  return vec2(hash12(k+1.3),hash12(k+22.9));
}
// かけら・柄の溝の間隔（µm）は 3 通りだけ。近くで光る物どうしは似た色になり、傾けると別の組が光る。turn（0〜3）で組をずらす = 「光の色」
float grooveOf(float r,float turn){return .62*pow(1.45,mod(floor(3.*r)+turn,3.));}
// 溝のある膜が返す回折光: 主な灯りは、ほかのホロと同じ式。部屋の灯りは、5 つの波長が来る向きを 1 か所ずつ引く（envDiffract の軽い版）。
// a = 溝の向き、d = 間隔（µm）、s = 光る角度の幅。cross > 0 は、かけらや柄（別の向きの溝も持ち、部屋のほかの灯りでも光る）。灯りの向きと合わない所は 0 になる
vec3 grooveLight(vec2 w,vec3 V,float a,float d,float s,float cross){
  gWin=0.; gSoftBand=false;
  // 曇り空でも、空には明るい所がある。広がりを抑えて、淡い色を残す（実物の大きい灯りで、彩度 .33）
  vec2 e1=vec2(min(gExtent,.13),0.),e2=e1.yx;
  vec3 o=gratingSig(w,a,d,e1,e2,s);
  if(cross>0.)o+=cross*gratingSig(w,a+1.047,d,e1,e2,s);
  o*=gIncident*uLit;
  if(cross>0.&&uEnvOn>.5&&uMirror.x<4.5){
    vec2 k=vec2(cos(a),-sin(a)),g=vec2(-k.y,k.x);
    float vk=dot(V.xy,k),vg=dot(V.xy,g);
    vec3 acc=vec3(0.),all=vec3(0.);
    for(int j=0;j<5;j++){
      float lam=440.+54.*float(j),sn=lam/(d*1000.),e=0.;
      vec3 sc=max(spec(lam),vec3(0.)); all+=sc;
      for(int m=0;m<2;m++){
        float lk=(m==0?sn:-sn)-vk,r2=lk*lk+vg*vg;
        if(r2<.96)e+=max(dot(envRoom(gFrame*vec3(lk*k-vg*g,sqrt(1.-r2)),3.),sc)/(sc.r+sc.g+sc.b)-1.,0.);
      }
      acc+=sc*e;
    }
    o+=acc/all*(.15+.42*uRoom)*uEnvDiffGain*uLit;
  }
  return o;
}
// 割れガラスの 1 画素。rgb = かけらの虹、a = 銀の地の濃淡。ふちの画素では、両側のかけらを半分ずつ混ぜる
vec4 crackLight(vec2 p,float px,vec2 w,vec3 V,float turn){
  vec4 sum=vec4(0.); vec2 first=vec2(0.); float n=0.;
  for(int i=0;i<2;i++){
    vec2 r=crackCell(p+(i==0?1.:-1.)*px*vec2(.27,.12));
    if(i==1&&distance(r,first)<1e-4)break;
    first=r; n+=1.;
    // 2 割は、溝の無いただの銀のかけら
    vec3 beam=fract(r.x*57.3+r.y*13.1)<.2?vec3(0.):grooveLight(w,V,r.x*3.14159,grooveOf(r.y,turn),.12,.6);
    sum+=vec4(beam,.45+.55*fract(r.y*7.3+r.x*3.1));
  }
  return sum/n;
}
// 筋の入った金属（サテン・ブラッシュ）: 筋は横に走るので、映り込みは筋と直角（縦）にだけ長く伸びる。灯りや窓の形は残らない
vec2 brushedLamp(vec3 V,vec2 w,vec2 slope,float tip){
  vec2 d=patternRotation()*vec2(0.,1.); float a=0.,n=0.;     // 模様の座標は下向き、w は上向きなので、逆の行列でなくこのまま掛ける
  for(int i=-4;i<=4;i++){
    float t=float(i)*.25,k=exp(-2.2*t*t); vec2 o=d*t*.36;
    a+=k*lampGlow(w-o*tip,gFrame*reflect(-V,normalize(vec3(slope+o,1.))),widen(.12)); n+=k;
  }
  float side=dot(w,vec2(d.y,-d.x));     // 負の数の pow は結果が決まっていない（真っ黒になる端末がありうる）
  return vec2(a/n,exp(-side*side*16.));
}
vec3 gStockFlare=vec3(0.);   // stockLight が返す、映った灯り（c と同じ割合で混ぜる）
float gTop=1.;               // 表面の膜に映った灯り（topLamp）を残す割合。つやの無い加工の上では 0
vec3 stockLight(int id,vec3 base,vec2 pos,vec2 w,vec3 env,vec3 lit,float power,vec3 eye,float retro,float aa,vec2 optical){
  float viewZ=clamp(eye.z,0.,1.);
  float amount=optical.y, hue=optical.x;
  float shine=power*exp(-dot(w,w)*8.);
  float drift=dot(w,vec2(4.,6.))+dot(pos,vec2(.07,.04));
  float grain=filmNoise(pos*5.3);
  vec3 rainbow=opal(hue+drift);
  gStockFlare=vec3(0.);
  float glare=1.-uNoGlare, tip=eye.z+gLight.z;
  vec3 mirrorDir=gFrame*reflect(-eye,normalize(vec3(gSlope,1.)));
  if(id==1||id==2||id==15){
    vec3 tint=id==1?vec3(1.,.59,.13):vec3(.91,.955,1.);
    if(id==15){
      // 銀箔より平らな蒸着膜。面のたわみだけを反射像に残す。
      // 反りとゆるい波（貼ったミラーのシールは真っ平らではない）。傾き（surfaceNoise.yz）は、ます目の線で 0 になり、灯りが四角く角張る
      vec2 sway=.0030*pos*vec2(1.,-1.)+.012*sin(pos.yx*.10+vec2(.6,1.9))+.0035*vec2(filmNoise(pos*.07),filmNoise(pos*.07+31.7));
      vec3 ray=gFrame*reflect(-eye,normalize(vec3(sway,1.)));
      vec3 sharp=env;
      // 鏡に近いので、部屋の物の形も映る（灯りは式の形で描くので、絵の側は抑える）
      if(uEnvOn>.5&&uMirror.x<4.5&&uNoGlare<.5)sharp=uMirror.z*min(envRoom(ray,1.),vec3(uMirror.y))*uLit*(.3+.65*uRoom);
      vec2 wm=eye.xy+gLight.xy-sway*tip;
      vec2 l=lampsAt(wm,ray,widen(.009));
      gStockFlare=tint*uLightRGB*glare*lampLevel(uLamp.y,40.)*1.3*(l.x+.8*l.y);
      vec3 seen=mix(env,sharp,.92);
      // 部屋の中でも、暗い家具や廊下の映る所は黒く沈み、明るい壁は白に近い
      float n=mirrorPatch(ray);
      // 映り込みを切った時は空や家具の擬似的な明暗も足さず、弱い拡散反射だけ残す。
      if(uNoGlare>.5)seen=.76*min(seen,vec3(.62*uLit));
      else seen=outdoors()?outdoorPatch(ray,seen/max(uLit,.001),n)*uLit:seen*mix(.17,1.35,smoothstep(-.45,.5,n));
      return tint*(.012*lit+seen*1.2);
    }
    vec2 cp=mat2(.94,.34,-.34,.94)*pos;
    // しわは、灯りのぼけの幅よりずっと浅く（深いと、映った帯がかすれた細切れになった）
    vec2 crease=.0075*vec2(filmNoise(cp*vec2(.7,1.3)+3.7),filmNoise(cp*vec2(.6,1.5)+41.3));
    vec2 fw=w+crease+.003*grain;
    vec3 ray=gFrame*reflect(-eye,normalize(vec3(gSlope-.5*(crease+.003*grain),1.)));
    vec2 l=lampsAt(fw,ray,widen(.035));
    gStockFlare=pow(tint,vec3(.6))*uLightRGB*glare*lampLevel(uLamp.y,40.)*(l.x+.6*l.y);
    // 金属なので、明るさは映り込みで決まる（紙のような地の明るさは、ごく少しだけ。灯りが外れると焦げ茶まで沈み、映ると白へ寄る）
    vec3 metal=(.10*lit+env*1.3+shine*.14)*(.96+.05*grain);
    vec3 tone=id==1?vec3(1.,.63,.17):tint;
    return metal*mix(tone,vec3(1.),.5*smoothstep(.7,2.,dot(metal,vec3(.3,.6,.1))));
  }
  if(id==3){
    gStockFlare=uLightRGB*filmLamp(w,mirrorDir,widen(.011));
    return base+env*.055+shine*.03;      // 映る部屋は「表面」の光沢と同じ 5% ほど
  }
  if(id==4)return base*.79+.033*lit;
  if(id==5){
    // 虹の箔: 地は銀、虹は灯りの向きが合った所の帯
    vec2 l=lampsAt(w,mirrorDir,widen(.035));
    gStockFlare=uLightRGB*glare*lampLevel(uLamp.y,40.)*(l.x+.6*l.y);
    return vec3(.91,.955,1.)*(.10*lit+env*.86)+1.5*grooveLight(w,eye,1.5708,.8,.30,0.);
  }
  if(id==6)return base;
  if(id==10){
    // うすい膜の色は、見る向きで決まる。平らな 1 枚に出るのは 2〜3 色までで、傾けると面ごと色が動く
    float phase=hue+dot(w,vec2(2.6,3.8))+dot(pos,vec2(.007,.012))+.30*filmNoise(pos*.056)+6.*(1.-viewZ);
    float fold=filmNoise(pos*.092+4.);
    vec3 interference=mix(opal(phase+.22*fold),opal(phase*1.37+1.57),.24);
    gStockFlare=uLightRGB*filmLamp(w,mirrorDir,widen(.03))*(.6+.8*interference);
    return lit*vec3(.36,.46,.54)+(.20*lit+.75*env+power*amount*(.25+1.5*exp(-1.6*dot(w,w))))*interference+shine*(.12+.28*interference);
  }
  if(id==11){
    float nacre=filmNoise(pos*.81);
    float veil=exp(-3.1*dot(w,w));
    vec3 iridescence=opal(hue+drift*.67+.32*nacre+3.7*(1.-viewZ));
    return (.62+.043*grain+.024*nacre)*lit*vec3(1.,.919,.843)+
      (.055*lit+power*(.035+.88*veil))*(.52+.48*iridescence)*(.28+amount)+(.082+.023*grain)*env;
  }
  if(id==12){
    // 割れガラス: 銀の箔に、向きの違う溝のかけら。灯りの向きと合ったかけらだけが虹に光り、残りは部屋を映す銀のまま
    vec4 crack=crackLight(pos*.19,aa/uPattern.x*.19,w,eye,.4775*hue);
    float tone=crack.a;
    vec2 l=lampsAt(w,mirrorDir,widen(.02));
    gStockFlare=uLightRGB*glare*lampLevel(uLamp.y,40.)*tone*(l.x+.6*l.y);
    vec3 beam=(.9+2.6*amount)*crack.rgb;
    return vec3(.91,.955,1.)*(.05*lit+env*(.25+tone))+
           foilReturn(beam,.26,1.-smoothstep(.125,.5,gExtent));
  }
  if(id==13){
    // 粒は小さな鏡。向きは面のまわりに散っていて（まんなかほど多い）、灯りを返す向きの粒だけが白く光る。1 粒に面が何枚もあるので、1° ほど傾けると別の粒に替わる。
    // 照り返しに近いほど、光る粒が多い。光っていない粒は、部屋の明暗を映す銀
    float seed=flakeSeed(pos*1.58), a=seed*6.283, resolved=1.-smoothstep(.16,.5,aa/uPattern.x);
    // 一粒の中の4面を粒の番号だけで決める。光源の大きさや目の位置が変わっても面は固定。
    vec2 axis=vec2(cos(a),sin(a));
    vec3 mainRay=mirrorDir;
    float spark=0., wide=widen(outdoors()?.062:.034);
    for(int j=0;j<4;j++){
      float r=.31*sqrt(-log(1.-.985*fract(seed*91.+float(j)*.25)));
      vec2 face=axis*r;
      vec3 ray=gFrame*reflect(-eye,normalize(vec3(face,1.)));
      if(j==0)mainRay=ray;
      vec2 l=lampsAt(w+(gSlope-face)*tip,ray,wide);
      spark+=.25*(l.x+.5*l.y);
      axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
    }
    // 画素より細かい粒は、上と同じ傾き分布を光源の面積で積分した近似に移る。
    float solid=uMirror.x<1.5?.05:uMirror.x<2.5?.20:gExtent>.5?0.:PI*gExtent*gExtent;
    // 窓のような面光源では多くの粒が同時に光る。同じ照度なら光る面積と輝度は反比例する。
    float radiance=.44/max(1.e-6,solid);
    vec2 halfSlope=(eye.xy+gLight.xy)/max(.1,tip);
    float density=exp(-dot(halfSlope,halfSlope)/(.31*.31))/(PI*.31*.31);
    float mean=solid*density/max(1.,tip*tip);
    spark=mix(mean,spark,resolved)*(.45+1.1*fract(seed*71.));
    vec3 tint=mix(vec3(1.),opal(hue),smoothstep(0.,.5,hue)*.7);
    // 向きの合った大粒の光だけ強める。細かい粒を平均した遠景と曇天は持ち上げない。
    float clear=resolved*(1.-smoothstep(.125,.5,gExtent));
    gStockFlare=pow(clamp(base/(lit+.01),.02,1.)*tint,vec3(.5))*gIncident*(.4+1.1*amount)*radiance*(.70+.34*clear)*spark;
    vec3 room=uEnvOn>.5&&uMirror.x<4.5?envMirror(mainRay,3.)*uLit*(.3+.65*uRoom):env;
    return tint*mix(.6,.25+.75*fract(seed*37.),resolved)*(.13*lit+.62*room);
  }
  if(id==14)return (.011+.005*grain+.024*(1.-viewZ))*lit+.015*shine;
  if(id==16){
    float brush=filmNoise(pos*vec2(.3,9.));
    vec2 streak=brushedLamp(eye,w,gSlope,tip);
    float glow=.35*streak.y;
    vec3 metal=uMaterialFX.w>1.5?vec3(1.,.57,.16):uMaterialFX.w>.5?vec3(.82,.89,1.):vec3(1.,.796,.566);
    return metal*(.83+.17*opal(hue)+.17*(1.-opal(0.)))*(lit*(.34+.064*brush)+.30*env+power*(.13+glow*(.45+amount))+uLit*uLightRGB*glare*36.*streak.x*(1.+.12*brush));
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
  if(id==19){
    // 反射（再帰反射）: 平らな灰色の上に、表面の膜のうすい映り込みと、灯りの細い帯（灯りが映る向きの時だけ）
    gStockFlare=uLightRGB*filmLamp(w,mirrorDir,widen(.011));
    return lit*vec3(.39,.43,.48)*(.96+.07*grain)*.84+.10*env+power*retro*(.61+amount*1.52)*(.95+.23*grain);
  }
  if(id==21){
    float nap=filmNoise(pos*vec2(7.,1.4));
    return (.25+.75*opal(hue+4.7))*lit*(.044+.18*pow(1.-viewZ,1.3)+.028*nap+.067*smoothstep(-.6,.7,w.y+nap*.47));
  }
  return base;
}
vec3 finishPrint(vec3 c,vec2 uv,vec2 mm,vec3 V,vec3 L,vec3 env,vec2 slope,float aa,vec2 lens,inout float cover){
  vec3 mask=plateAt(uv);
  vec2 pos=patternRotation()*(mm-uCardSize*500.)/uPattern.x;
  vec2 w=V.xy+L.xy-slope*(V.z+L.z);
  // 再帰反射は光源と視線が近いと強い。正面で強く、斜入射では受光面積が小さくなる。
  float retro=exp(-320.*max(0.,1.-dot(V,L)))*max(0.,L.z)*smoothstep(.1,.78,V.z);
  float power=dot(gIncident,vec3(.3,.6,.1))*uLit;
  float glare=1.-uNoGlare, tip=V.z+L.z;
  vec3 mirrorDir=gFrame*reflect(-V,normalize(vec3(slope,1.)));
  gSlope=slope; gLight=L;
  vec3 lit=(uAmbient+gIncident*(.12+.73*max(0.,L.z)))*uLit;
  vec3 room=env*uLit*(.3+.65*uRoom);
  float background=1.-mask.r;
  // 白版の無い所は、絵の下の素材が透ける。部分加工「下を透かす」(7) は、そこだけ白版を抜いて、もっと透かす
  float open=abs(mask.g*255.-7.)<.5?mask.b:0., bare=uWhiteBase?open:1.;
  bool sheeted=abs(mask.g*255.-6.)<.5;
  // 白をひいた絵は、刷りの濃さから出した割合のまま（動くシールの地図は、コマの替わり目の真ん中でぱっと替わる。地図で決めると、混ざっている間の片側だけ、膜の色が抜けた）。
  // 白をひかない絵と、「下を透かす」「白引き」の所だけ、地図で決める。濃く刷った所では、白版が少しでも抜けていれば、そこを抜ける光は全部インクを通る（抜いた割合で染めると、
  // 途中の強さだけ白っぽく浮いた）。白を足した所のわずかなすき間も同じ（足した割合で染めると、輪郭の内側に白い線が出た）。ぼけた影や光のような薄い所は、抜いた割合のまま（全部染めると、黒くつぶれた）
  if(!uWhiteBase||open>0.||sheeted){
    float thru=sheeted?bare*(1.-mask.b):bare;
    gBare=mix(mix(thru,min(1.,bare*20.),smoothstep(.9,1.,mask.r)),1.,background);
  }
  // フロストは、白をひかない時と同じ割合だけ透かす（暗い膜の色が、うしろの光にも掛かって、灰色に沈んだ）
  float material=background+mask.r*mix(uWhiteBase?0.:.36,uStock==18?.36:.88,open);
  if(mask.g>.99)material=0.;
  if(sheeted)material*=1.-mask.b;
  float grain=filmNoise(pos*3.);
  bool holoStock=uHoloGround.w>.5;
  if(holoStock&&uMaterialFX.x!=1.){
    float phase=dot(w,vec2(7.,11.))+dot(pos,vec2(.23,.48))*uMaterialFX.x;
    float density=abs(uMaterialFX.x-1.);
    c=mix(c,c*(.56+.79*opal(phase))+power*.23*opal(phase),clamp(density*1.4,0.,1.));
  }
  if(holoStock)c*=mix(1.,exp2((.5-uMaterialFX.y)*3.),1.-smoothstep(.18,1.2,max(c.r,max(c.g,c.b))));
  if(uStock>=10 && uStock<=21){
    vec3 s=stockLight(uStock,c,pos,w,room,lit,power,V,retro,aa,uColorFX);
    // 色付きのサテンは、銀に掛かった膜の色（下の箔の明るさでは薄まらない）。黒を選んだ時（uTint が .3。ほかの色は .4）だけは、暗くする（明るさをそろえるだけだと、黒が白になった）。
    // 黒かどうかを、ここの色 c から見分けると、光る星・薄い白引き・映った灯りのような白っぽい所まで、灰色に沈んだ
    if(uStock==16&&uTint>0.){
      vec3 dye=c/max(.001,max(c.r,max(c.g,c.b)));
      float hue=uTint<.35?0.:1.;
      s*=mix(vec3(1.),dye*mix(.25,1.,hue),background*mix(1.,.8,hue));
    }
    else if(uStock==16||uStock==11||uStock==13||uStock==17||uStock==21)s*=mix(vec3(1.),clamp(c/(lit+.01),.08,1.),background*(uStock==13?.95:.7));     // 色付きのラメは、粒そのものが染まっている（.7 では、桃がくすんだ茶色に見えた）
    // 色付きのフロスト: 膜の色の上に、同じ色に染まった曇りを足す（曇りだけで塗りつぶすと、どの色を選んでも灰色になった）
    if(uStock==18&&uTint>0.)s=c+s*mix(vec3(1.),clamp(c/(uTint*(lit+.01)),.05,1.),.8);
    // 全面写真の黒や輪郭は素材で塗りつぶさず、下地の光をインクで減衰させる。
    if(bare>0.&&mask.r>0.)s*=mix(vec3(1.),clamp(c/(lit+.02),.052,1.),mask.r);     // 「下を透かす」の途中の強さでも、透けて返る光は全部インクを通る（抜いた割合で弱めると、白っぽくかすんだ）
    c=mix(c,overlaid(s),material);
    gFlare=mix(gFlare,gStockFlare,smoothstep(.03,1.,material));     // 絵の透明度の 1〜2% のむらから漏らさない
    // 曇った膜は、光を散らすだけで吸わない。さえぎる割合は、往復で散る分 1 − (1 − 白さ)² だけ（.31 だった間は、白い机の上で灰色に沈んだ）
    if(uStock==18)cover=max(cover,material*(.15+.35*uPattern.w));
    if(uStock==19)gFlare=max(gFlare,uLightRGB*filmLamp(w,mirrorDir,widen(.011)));     // 反射シートは、印刷の上まで膜がかかっている
  }
  if(uStock==17||uStock==20){
    float soak=uStock==17?.06:.15;
    vec2 fibers=mat2(.84,.54,-.54,.84)*pos;
    float strand=filmNoise(fibers*vec2(.58,7.4));
    float pulp=uStock==17?.056*strand:.043*strand+.055*filmNoise(pos*vec2(3.,.37));
    c*=1.+mask.r*(.043*grain+pulp-vec3(.18,.48,.88)*soak);
  }
  // 部分加工の白引きで刷った白は、膜の曇りや薄さに関わらず、白いまま
  float laid=sheeted?mask.b:0.;
  if(uStock==8){
    c=mix(c,overlaid(.59*lit*vec3(.84,.93,1.)),uPattern.w*background*(1.-laid));
    cover=max(cover,background*mix(uPattern.w*.84,1.,laid));
  }
  if((uStock==8||uStock==18)&&uMaterialFX.z<1.){
    float opacity=mix(1.,uMaterialFX.z,background*(1.-smoothstep(0.,.5,laid)));
    c*=pow(opacity,2.2);cover*=opacity;gFlare*=opacity;gTop*=opacity;
  }
  int film=uFinish.y, motif=uFinish.z;
  if(film!=0||motif!=0){
    float ca=cos(uFilmFX.y),sa=sin(uFilmFX.y);
    vec2 fp=mat2(ca,sa,-sa,ca)*(mm-uCardSize*500.)/uFilmFX.x;
    float area=film==2||film==3?1.:background;
    // 透明なホロの膜: 絵の色は変えず、光だけを上に足す。光るのは灯りの向きが合った所だけで、傾けると入れ替わる
    float some=smoothstep(0.,.1,uFilmFX.w);        // 強さ 0 では、膜ごと消す
    float turn=.4775*uFilmFX.z,k=area*some,a,d,s=.17,twin=.6;
    if(motif!=0&&motif!=4){
      // 星・ハート・雪: 1 つずつ、大きさ・場所・溝の向きが違う
      vec2 q=fp/5.2,cell=floor(q); float big=.62+.46*hash12(cell+31.7);
      // ずらす幅は、大きい柄ほど小さく（ますからはみ出すと、先が真っすぐ切れる）
      vec2 p=(q-cell-.5-2.*max(0.,min(.17,.5-.41*big))*(vec2(hash12(cell+5.1),hash12(cell+8.9))-.5))/big;
      k*=max(abs(p.x),abs(p.y))<.5?decal(p+.5,motif):0.;
      a=hash12(cell+2.7)*3.14159;d=grooveOf(hash12(cell+19.3),turn);
    }else if(motif==0){
      // 柄の無い膜: 溝は横向き。虹は横に渡る 1 本の帯になり、傾けると上下に動く。二重ホロの絵の所は、別の向きの溝
      a=1.5708-uFilmFX.y;d=.8*(1.+.22*sin(uFilmFX.z));s=.30;twin=0.;
      if(film==3&&mask.r>.5){a+=.5;d*=1.4;}
    }
    if(k>0.){
      // 銀の上では光が 2 度通るので強く、印刷の上では、白い所でうっすら・黒い所ではっきり見える強さ
      float level=mix(motif!=0?.35+3.*uFilmFX.w:.15+1.3*uFilmFX.w,.06+.62*uFilmFX.w,film==2||film==3?mask.r:0.);
      vec3 beam=motif==4?crackLight(fp*.19,aa/uFilmFX.x*.19,w,V,turn).rgb:grooveLight(w,V,a,d,s,twin);
      c=c*(1.-.06*k)+k*level*beam;
      cover=max(cover,.06*k);
    }
    gFlare=max(gFlare,area*some*uLightRGB*filmLamp(w,mirrorDir,widen(.02)));
  }
  int grainId=uFinish.w;
  // 地の箔が見えている所。ホロ・黒ホロ・金一色・銀一色は、絵も箔の中にある（インクで隠れる所が無い）ので、絵の所も箔。
  // 全面の写真や、白をひかない絵も、インクを通して下の箔が見えている（入れないと、写真では「横すじ」を選んでも何も変わらない）。部分加工の「白引き」で白を足した所は、見えない
  float ground=holoStock||uStock==6||uStock==7?1.:min(1.,background+(mask.g>.99||gNamed?0.:mask.r*bare*(sheeted?1.-mask.b:1.)));
  if(grainId==1)c*=1.+.33*cos(pos.x*12.)*cos(pos.y*12.)*(1.-smoothstep(.1,.32,aa));
  if(grainId==2){
    // かすれ: 箔やインクの欠けた所は紙の色。灯りも映らない
    float bare=smoothstep(.38,.82,grain+.22*filmNoise(pos*.91));
    c=mix(c,lit*vec3(.95,.86,.7),.57*bare);
    float ink=1.-smoothstep(0.,.75,bare);
    gFlare*=ink;gTop*=ink;
  }
  if(grainId==3)c*=1.+.17*filmNoise(pos*vec2(.45,5.))+.09*grain;
  if(grainId==4)c=c*(.78+.15*grain)+.08*lit;
  if(grainId==5){
    // ブラッシュ: 下の箔に映った灯りも、筋と直角に伸ばす
    float line=filmNoise(pos*vec2(.31,6.5));
    vec2 streak=brushedLamp(V,w,slope,tip);
    // 金の箔・色のフィルムのプリズムでは、筋もその色
    vec3 tone=uStock==5||uStock==7?pow(vec3(1.,.59,.13),vec3(.6)):gFilmTint;
    // その絵が箔の濃淡でできている素材では、筋にも下の明るさを掛ける（掛けないと、顔も名前も白い影絵になった）。ホロと透明の表面の筋は弱くする
    if(holoStock||uStock==6||uStock==7||uStock==8)tone*=clamp((uStock==6||uStock==7?1.8:1.)*c/(lit+.02),.05,1.)*(holoStock||uStock==8?.3:1.);
    // 全面の写真や、白をひかない絵では、筋の光も、刷ったインクを通って返る（掛けないと、絵いちめんが灰色にかすんだ）
    else tone*=mix(vec3(1.),clamp(c/(lit+.02),.02,1.),mask.r);
    c=c*mix(1.,.88+.18*line,ground)+.10*power*streak.y*tone*ground;      // 筋があるのは箔の面。刷った絵の上に出すと、顔に横線が入り、黒が灰色に浮いた
    gFlare=mix(gFlare*.2,uLightRGB*glare*30.*streak.x*(1.+.15*line)*tone,ground);
  }
  if(grainId==6){
    // いぶし: 黒ずみは、映った灯りも往復 2 回さえぎる。黒ずむのは地の金属で、その上に刷ったインクは少しくすむだけ（同じ濃さでは、顔と名前がしみで汚れた）
    // むらは、ます目の向きを変えて重ね、大きなしみは場所もゆらす（1 つの向きだと、しみが四角い島に並び、ふちがモザイクに見えた）
    mat2 turn=mat2(.8,.6,-.6,.8),back=mat2(.6,-.8,.8,.6);
    vec2 drift=pos*.45+.45*vec2(filmNoise(pos*.24+7.1),filmNoise(back*pos*.22+19.3));     // ゆらしすぎると、模様が折り返して輪になる
    float blot=.78*filmNoise(turn*drift)+.52*filmNoise(back*drift*1.6+5.7);
    float clear=smoothstep(-.6,.48,blot+.2*filmNoise(turn*pos*1.7)+.14*filmNoise(back*pos*3.9)+.4*length(slope));
    float under=holoStock||uStock==6||uStock==7?1.:1.-.5*mask.r;     // 全面の写真では、インクが金属を空気から守るので、半分の濃さ（同じ濃さでは、写真の顔がしみで汚れた）
    vec3 soot=mix(vec3(.27,.24,.2),vec3(.98,.86,.67),mix(.65+.35*clear,clear,ground*under));
    c*=soot;gFlare*=soot*soot;gTop*=dot(soot*soot,vec3(.333));
  }
  int coat=uFinish.x;
  if(coat==1){
    // マット: 灯りの形は消え、ふちの無い広い明るみになる（広げるのは gSoft）
    c=c*.84+lit*.028;
    gFlare=.6*gFlare+uLightRGB*glare*5.*lampGlow(w,mirrorDir,widen(.12));
  }
  if(coat==2||coat==4){
    // なめらかな膜が返すのは、映る部屋の 5% ほど。前は光沢 13%・漆 27% で、黒い絵が灰色に浮いた（実物の漆は、灯りの外が真っ黒）
    c=c*(coat==4?.93:1.)+room*(coat==4?.075:.055);
    gFlare=max(gFlare,uLightRGB*filmLamp(w,mirrorDir,widen(.011)));
  }
  if(coat==3){
    vec2 wh=w-lens*(L.z+V.z);
    vec3 n=normalize(vec3(slope+lens,1.));
    float f=.042+.958*pow(1.-clamp(dot(n,V),0.,1.),5.);
    vec3 r=gFrame*reflect(-V,n);
    vec3 reflection=uEnvOn>.5?envMirror(r,.4):vec3(min(roomEnv(r),.6));
    float edge=length(lens);
    float rim=smoothstep(.015,.25,edge);
    gFlare=max(gFlare*(1.-.32*edge),uLightRGB*f/.045*mix(.42,1.14,rim)*filmLamp(wh,r,widen(.014+.10*edge)));
    c=c*(1.-.32*edge)+f*mix(.42,1.14,rim)*reflection*uLit*uRoom*2.8+
      power*(.11+.4*max(0.,dot(normalize(vec3(lens,1.)),L)))*edge;
  }
  int id=int(mask.g*255.+.5);
  if(mask.b>0.&&id!=6&&id!=7){
    vec3 effect=stockLight(id,c,pos,w,room,lit,power,V,retro,aa,uColorFX);
    if(id==13)effect=.74*c+.85*effect*mix(vec3(1.),clamp(c/(lit+.01),.08,1.),.8);     // 絵の上のラメは、透明な樹脂に混ぜた粒。絵の色はそのまま見える
    else if(id==18)effect=.8*c+.12*lit*vec3(.88,.95,1.);     // 絵の上の曇った膜: 絵は見えたまま、白くかすむ（素材のフロストは、暗い机が透ける膜）
    else if(id!=3&&id!=4)effect=overlaid(effect);            // ツヤとマットは、下の色（重ねた加工も入っている）をそのまま使う
    float transfer=mask.b;
    if(id==1||id==2){
      transfer=smoothstep(0.,.6,transfer);     // 箔は、下の絵が透けない
      float chip=smoothstep(.65,.94,grain+.28*filmNoise(pos*1.3));
      transfer*=1.-chip*.85*uAge;
    }
    c=mix(c,effect,transfer);
    // 境目の画素は、箔の地と絵が半分ずつ。背景に塗った加工なら、その地は全部塗られているので、下の箔のまぶしい灯りを残さない（残すと、絵の輪郭に白い線が出た）
    float put=smoothstep(.03,1.,transfer);
    float hidden=transfer<=background+.002?min(1.,transfer/max(background,.02))*step(.03,transfer):transfer;
    if(id==3)gFlare=max(gFlare,gStockFlare*put);                 // ツヤは透明な膜。下の箔に映った灯りは、そのまま見える
    else gFlare=gFlare*(1.-smoothstep(.03,1.,hidden))+gStockFlare*put;
    if(id==4||id==14||(id>=17&&id<=21))gTop*=1.-transfer;        // つやの無い加工は、表面の膜の上に重ねた物
    // 透明なシールで、うしろを隠す割合。ツヤ・マット・フロストは薄い膜、ラメは粒のすき間が透ける（全部隠すと、透けない灰色の板になった）
    cover=max(cover,transfer*(id==3?.06:id==4?.10:id==13?.35:id==18?.18:1.));
  }
  return c;
}
\`,Yi=\`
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
uniform vec4 uFlex;
float sheetHeight(vec2 q, float h) {
  vec2 d=q-uFlex.xy;
  return curlHeight(q.x,h)-uFlex.z*dot(d*d,vec2(.56,.44))+uFlex.w*d.x*d.y;
}
vec2 sheetSlope(vec2 q, float h, vec2 size) {
  vec2 d=q-uFlex.xy;
  return vec2(curlSlope(q.x,h,size.x),0.)+2.*(2.*uFlex.z*d*vec2(.56,.44)-uFlex.w*d.yx)/size;
}
\`,Xi=\`#version 300 es
\${Yi}
uniform float uCurl;
in vec2 aPos;
uniform mat4 uModel;
uniform mat4 uViewProj;
uniform vec2 uCardSize;
out vec2 vUv;
out vec3 vWorld;
void main() {
  vec2 uv = aPos;
  if (uPeel >= 0. || uFlex.z != 0.)
    uv.y = (uv.y+.5+float(gl_InstanceID))/float(32)-.5;
  vec3 pos = uPeel >= 0. ? peelAt(uv*uCardSize,uCardSize) : vec3(uv*uCardSize,sheetHeight(2.*uv,uCurl));
  vec4 w = uModel * vec4(pos,1.);
  vWorld = w.xyz;
  vUv = vec2(uv.x + 0.5, 0.5 - uv.y);
  gl_Position = uViewProj * w;
}
\`,Zi=\`
vec4 sourceRay(vec3 source, vec3 pointOnSheet, float distance0) {
  vec3 deltaL = distance0 > 0. ? source - pointOnSheet : source;
  float invD = inversesqrt(max(dot(deltaL,deltaL),1e-8));
  return vec4(deltaL*invD, distance0 > 0. ? distance0*invD : 1.);
}
\`,Qi=\`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DArray;
in vec2 vUv;
in vec3 vWorld;
out vec4 outColor;
\${Yi}
uniform float uCurl, uAge;
uniform vec4 uGallery;
uniform vec2 uWearSeed;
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
\${Zi}
uniform float uReplay;
uniform vec4 uRoomLamp;
uniform vec2 uSamples[32];
uniform int uSampleCount;
uniform vec2 uJitter;
uniform float uLightExtent;
uniform vec2 uCell;
uniform sampler2D uSpecBlur;
uniform int uPrintLayer;
uniform vec4 uHoloGround;
uniform int uStock;
uniform float uRoom;
const float HOLO_ENV_PER_ROOM = 1.0167;
const float HOLO_ROOM_MAX = 0.05;
uniform sampler2D uEnv;
uniform float uEnvOn;
uniform vec4 uMirror;
uniform vec4 uLamp;
uniform sampler2D uRelief;
uniform float uReliefOn;
uniform float uReliefDepth;
uniform float uReliefSpan;
uniform float uReliefDiff;
uniform float uFilmOn;
uniform vec4 uFilm;
uniform float uFilmGain;
uniform float uNoGlare;
uniform float uEnvDiffGain;
uniform float uDirectDiffGain;
uniform float uLinerIn;
uniform float uTint;
uniform vec3 uBehind;
uniform float uSeeThrough;
uniform float uCoat;
uniform vec3 uLightRGB;
uniform vec4 uEmitterX;
uniform vec3 uEmitterY;
vec3 gIncident;
float gExtent;
uniform vec3 uAmbient;
uniform vec2 uW0;
uniform vec2 uCardSize;
uniform float uCorner;
uniform float uParallax;
uniform float uSigma;
uniform float uPeriodMin;
uniform float uPeriodMax;
uniform float uExposure;
uniform int uArShaded;
uniform float uArShade[25];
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
uniform int uVolumePlane;
uniform int uDuoSlice;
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
uniform float uFoilTop;
uniform float uFoilRough[8];
uniform float uDiffEnv[8];
uniform int uSpinAA;
uniform float uDiffSpin[8];
uniform vec3 uDiffFoil[8];
uniform vec4 uFilmCut[8];
uniform vec4 uDiffTint[8];
uniform mat3 uSynthInv;
uniform vec4 uLensR[8];
uniform vec4 uFloat[8];
uniform vec4 uGlowL[8];
uniform float uLit;
uniform float uGlowLevel;
uniform vec4 uLensP[8];
uniform float uPupil;
uniform int uOutP3;
vec3 sharedGamut(vec3 encoded, mat3 p3){
  if(uOutP3 < 2) return encoded;
  vec3 q=mix(encoded/12.92,pow((encoded+.055)/1.055,vec3(2.4)),step(vec3(.04045),encoded));
  vec3 z=clamp((uOutP3==2?p3:inverse(p3))*q,0.,1.);
  return mix(12.92*z,1.055*pow(z,vec3(1./2.4))-.055,step(vec3(.0031308),z));
}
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
  if (uMirror.x < .5) return uNoGlare < .5 ? envRoom(R, lod) : min(envRoom(R, max(lod, 5.)), vec3(.6));
  if (uMirror.x > 4.5) {
    float y = normalize(R).y, up = smoothstep(-.12, .14, y);
    return mix(vec3(.17,.165,.155), vec3(.95,1.,1.06)*(.72+.36*max(0.,y)), up);
  }
  vec3 room = envRoom(R, max(lod, uNoGlare > .5 ? 5. : uMirror.w));
  float cap = uNoGlare > .5 ? min(uMirror.y, .6) : uMirror.y;
  return uMirror.z * cap * (1. - exp(-room/cap));
}
vec3 envEven(vec3 R, float lod) {
  R = normalize(R);
  vec3 a = .0031*exp2(lod) * normalize(cross(abs(R.y) > .9 ? vec3(1.,0.,0.) : vec3(0.,1.,0.), R)), b = cross(R, a);
  return .25*(envMirror(R+a+b, lod) + envMirror(R+a-b, lod) + envMirror(R-a+b, lod) + envMirror(R-a-b, lod));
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
vec3 envDiffract(vec3 V, mat3 TBN, float ang, float dUm, float sig, float win, float lod, bool roomFilm) {
  vec2 k = vec2(cos(ang), -sin(ang));
  vec2 g = vec2(-k.y, k.x);
  float vk = dot(V.xy, k), vg = dot(V.xy, g);
  vec3 acc = vec3(0.0), wsum = vec3(0.0);
  const int bands = \${Br.bands};
  bool integrated = roomFilm && win <= 0.;
  int nl = integrated ? bands : (win > 0. ? 6 : 8);
  float dl = integrated ? \${(Br.highNm-Br.lowNm).toFixed(1)} / float(bands) : 280. / float(nl-1);
  if (integrated) lod = 3.12;
  for (int j = 0; j < bands; j++) {
    if (j >= nl) break;
    float lam = integrated ? \${Br.lowNm.toFixed(1)} + dl * (float(j) + .5) : 410. + dl * float(j);
    vec3 sc = max(integrated ? specBlur(lam, dl) : spec(lam), vec3(0.));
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
        if (integrated) {
          if (r2 >= .998) continue;
          wt *= 1. - smoothstep(.925, .998, r2);
        } else if (r2 > .98) continue;
        vec3 Ld = vec3(lk * k + lg * g, sqrt(1.0 - r2));
        vec3 Rr = uRoomRot * (TBN * Ld);
        vec3 env = uEnvOn > 0.5 ? envRoom(Rr, lod) : vec3(roomEnv(Rr));
        float energy = max(dot(env, sc) / scs - ENV_DIFF_FLOOR, 0.0);
        e += wt * energy * ENV_DIFF_LAMP;
      }
    }
    acc += sc * e;
  }
  return (integrated ? 1.36 : 1.) * acc / max(wsum, vec3(1e-4));
}
float lobe(vec2 w, float s, vec2 dW1, vec2 dW2) {
  float s2 = s * s;
  float se = s2 + (dot(dW1, dW1) + dot(dW2, dW2) + 2.0 * uPupil * uPupil) / 3.0;
  return exp(-dot(w, w) / se) * (s2 / se);
}
float rect(vec2 x, vec2 h, vec2 k) {
  x = abs(x)/k; h /= k;
  if (x.x - h.x > max(x.y - h.y, 0.)) { x = x.yx; h = h.yx; }
  float a = x.y + h.y, b = x.y - h.y, Y = .5*(a*inversesqrt(1. + a*a) - b*inversesqrt(1. + b*b));
  float d = max(b, 0.), m = 1. + d*d, z = min(m*sqrt(m)*Y/h.y, 1.);
  vec2 u = vec2(x.x + h.x, x.x - h.x), v = u*u/m;
  v *= sqrt(mix(.5 + .5/(m*m), 2.628, z*sqrt(z)) + 1.388*z*z*v);
  v = sign(u)*sqrt(v/(1. + v));
  return .5*Y*(v.x - v.y);
}
float disc(float d2, float a, float k) {
  float e = 4.*a*a*k*k, p = d2 + k*k - a*a, s = sqrt(p*p + e);
  return p > 0. ? .5*e/(s*(s + p)) : .5*(1. - p/s);
}
vec2 spreadOn(vec2 d, float c) { d = normalize(d + 1e-5); return sqrt(d*d/(c*c) + d.yx*d.yx); }
float tubes(vec2 p, vec2 k) { return rect(p, vec2(.9, .106), k) - .7*rect(p, vec2(.9, .05), k); }
vec3 roomLamps(vec3 R, float soft) {
  R = normalize(R);
  float up = .9397*R.y + .3420*R.z, fw = .9397*R.z - .3420*R.y;
  vec3 o = vec3(0.);
  if (up > .002 && uMirror.x < 1.5) {
    float t = 1.19/up;
    vec2 p = t*vec2(R.x, fw), k = (soft*t + .002)*spreadOn(vec2(R.x, fw), up);
    vec3 z = p.y - vec3(1.15, 2.75, -1.);
    o.xy = vec2(tubes(vec2(p.x, z.x), k), tubes(vec2(p.x, z.y), k) + tubes(vec2(p.x, z.z), k));
  }
  if (R.x > .002) {
    float t = 2.35/R.x;
    vec2 p = t*vec2(fw, up) - vec2(1.8, .3), q = p - vec2(.023, 0.), k = (soft*t + .002)*spreadOn(vec2(fw, up), R.x);
    o.z = max(0., rect(q, vec2(.897, .61), k) - rect(p, vec2(.045, .61), k) - rect(q, vec2(.897, .045), k) + rect(p, vec2(.045), k));
  }
  return o;
}
vec3 gLamp;
vec3 gLampCenter;
mat3 gFrame = mat3(1.);
vec2 lampShape(vec2 w, vec3 R, float soft, vec2 axis) {
  R = normalize(R);
  vec3 offset = R - gLamp;
  if (uMirror.x > .5 && uMirror.x < 2.5) {
    float scale = uLightExtent/gExtent;
    vec3 o = roomLamps(gLampCenter + offset*scale,soft*scale);
    return uMirror.x < 1.5 ? vec2(o.x, o.y + .6*o.z) : vec2(o.z, 0.);
  }
  if (uLightExtent > .5) return vec2(0.);
  if (uLightExtent > .065) return vec2(rect(w, vec2(gExtent), vec2(soft)), 0.);
  vec2 tangent = (transpose(gFrame)*offset).xy;
  float d2 = dot(offset,offset) + dot(tangent*tangent,axis*axis-1.);
  float q2 = 1.+gExtent*gExtent;
  float a = gExtent*sqrt(2./(q2+sqrt(q2)));
  vec2 o = vec2(disc(d2, a, soft), 0.);
  if (uMirror.x > 3.5 && uMirror.x < 4.5) {
    if (R.y > .2) {
      vec2 q = .9*(R.xz/R.y - gLamp.xz/max(.2, gLamp.y)), g = fract(q + .5) - .5;
      float far = max(abs(q.x), abs(q.y));
      o.y = step(.5, far)*(1. - smoothstep(1.2, 1.9, far))*(1. - smoothstep(.06, .16, soft))*disc(dot(g, g), .036, .9*soft/(R.y*R.y));
    }
  }
  return o;
}
vec2 lampsAt(vec2 w, vec3 R, float soft) { return lampShape(w,R,soft,vec2(1.)); }
float gSoft = 0.;
float widen(float s) { return sqrt(s*s + gSoft*gSoft); }
float lampGlow(vec2 w, vec3 R, float soft) { return uLamp.w*lampsAt(w, R, soft).x; }
float lampLevel(float level, float matte) { return mix(level, matte*uLamp.w, smoothstep(.06, .16, gSoft)); }
vec3 groundThroughFilm(vec3 ground, vec3 image) {
  return ground / (1. + 3.5*max(image.r,max(image.g,image.b)));
}
float filmLamp(vec2 w, vec3 R, float soft) {
  vec2 l = lampsAt(w, R, soft);
  return (1. - uNoGlare)*lampLevel(uLamp.x, 6.)*(l.x + .4*l.y);
}
vec3 lampTint(vec3 t) {
  vec3 c = pow(max(t, vec3(1e-4)), vec3(.4));
  if (t.b <= t.g*1.05) c.b *= mix(1., mix(.4, 1., smoothstep(0., .3, t.g)), smoothstep(.1, .6, t.r - t.g));
  return c;
}
vec3 gFlare = vec3(0.);
vec4 gOver = vec4(0.);
vec3 gEmit = vec3(0.);
vec3 overlaid(vec3 ground) { return ground*(1. - gOver.a) + gOver.rgb*uLit + gEmit; }
float gBare = 1.;
vec3 gFilmTint = vec3(1.);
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
float arShade(vec2 uv) {
  vec2 p = clamp(uv, 0., 1.)*5. - .5, b = floor(p + .5), f = p - b;
  vec3 wx = vec3(.5*(.5-f.x)*(.5-f.x), .75-f.x*f.x, .5*(.5+f.x)*(.5+f.x)), wy = vec3(.5*(.5-f.y)*(.5-f.y), .75-f.y*f.y, .5*(.5+f.y)*(.5+f.y));
  float s = 0.;
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) {
    ivec2 k = clamp(ivec2(b) + ivec2(i-1, j-1), 0, 4);
    s += wx[i]*wy[j]*uArShade[k.y*5 + k.x];
  }
  return s;
}
float mirrorPatch(vec3 R) {
  if (uNoGlare > .5) return .06;
  R = normalize(R);
  vec2 a = 4.4*vec2(R.x + .28*R.z, R.y - .38*R.z) + vec2(-11.1, 27.93);
  return filmNoise(a) + .24*filmNoise(mat2(.8,.6,-.6,.8)*a*1.9 + vec2(17.1, 8.7));
}
bool outdoors() { return uMirror.x > 3.3 && uMirror.x < 3.5; }
vec3 outdoorPatch(vec3 R, vec3 room, float n) {
  vec3 clear = mix(room, vec3(dot(room, vec3(.2126,.7152,.0722))), .5), above = mix(clear*.5, vec3(1.02, 1., .97)*1.6, smoothstep(-.62, 1.02, n));
  vec3 seen = mix(room*mix(.30, 1.75, smoothstep(-.72, .72, n)), above, smoothstep(.04, .30, normalize(R).y));
  float near = max(0., dot(normalize(R), vec3(0., .70710678, .70710678)));
  return seen + (1. - uNoGlare)*vec3(1.02, 1., .95)*(.62*pow(near, 7.) + 1.5*pow(near, 60.));
}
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
vec2 reliefRing(vec2 r) {
  const float q = .7071;
  float a = texture(uRelief,vUv+vec2(r.x,0.)).r-texture(uRelief,vUv-vec2(r.x,0.)).r;
  float b = texture(uRelief,vUv+vec2(0.,r.y)).r-texture(uRelief,vUv-vec2(0.,r.y)).r;
  float c = texture(uRelief,vUv+q*r).r-texture(uRelief,vUv-q*r).r;
  float d = texture(uRelief,vUv+q*vec2(r.x,-r.y)).r-texture(uRelief,vUv-q*vec2(r.x,-r.y)).r;
  return .25*vec2(a+q*(c+d),b+q*(c-d));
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
    sp = gIncident * mt.a * 1.2 * lobe(w, 0.06, dW1, dW2);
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
    sp = gIncident * 0.08 * lob;
  } else if (st == 3) {
    vec2 s = (mt.rg - 0.5) * 2.0 * 0.8;
    vec2 wt = (L.z + V.z) * s;
    float spr = mix(0.005, 0.15, mt.a);
    sp = gIncident * (tint ? tgt : vec3(1.0)) * mt.b * 1.2 * lobe(w - wt, spr, dW1, dW2);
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
const float SPIN_SCALES[8] = float[8](\${ur.map(e=>e.toFixed(5)).join(\`,\`)});
const float SQUARE_SCALES[8] = float[8](\${dr.map(e=>e.toFixed(5)).join(\`,\`)});
bool squarePrint(vec3 f) { return f.x == 1.0 && abs(f.y - \${cr.toFixed(1)}) < .05 && f.z == 0.0; }
const float FILM_PX = \${(Zn*1e3).toFixed(4)}, FILM_MM = \${Zn.toFixed(6)};
vec2 filmAt(vec2 uv, vec4 cut) {
  vec2 q = (uv - .5) * uCardSize * FILM_PX;
  return vec2(q.x*cut.z - q.y*cut.w, q.x*cut.w + q.y*cut.z) + 220. + cut.xy;
}
vec3 spinSeg(float k, float k7, float key, float turn, float flip, vec2 ij, bool square) {
  float mid = ((k + 0.5 - k7 * 0.13) / 32.0 - 0.5) * 2.0 * PI;
  float pitch = SPIN_SCALES[int(mod(k + key, 8.0))];
  if (square) pitch = SQUARE_SCALES[int(mod(k, 8.0))] + (pitch - 1.0) * \${fr};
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
  } else {
    float R = f.y, rowH = R;
    flip = f.z;
    vec2 P = vec2(B.x, flip > 0.5 ? 440.0 - B.y : B.y);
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
vec3 prismFilm(vec3 incident, vec3 surface, vec3 tint, vec3 rainbow, float live) {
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
  if (live > 0.) {
    float warm = smoothstep(.02,.30,tint.g);
    colored *= vec3(1.,mix(1.+.12*glint,1.24,warm),mix(1.-.35*glint,1.,warm));
    float hot = max(rainbow.r,max(rainbow.g,rainbow.b));
    vec3 hue = mix(max(rainbow,vec3(0.))/max(.001,hot),vec3(1.),.16);
    vec3 pass = sqrt(sqrt(tint))*vec3(1.,mix(.52,1.25,warm),mix(.3,1.15,warm));
    vec3 spill = vec3(1.,mix(.17,.97,warm),mix(.12,.82,warm));
    vec3 lit = hot*mix(hue*pass,spill*dot(hue,vec3(.30,.56,.14)),.62*smoothstep(.6,3.,hot));
    vec3 raw = max(rainbow,vec3(0.));
    float keep = smoothstep(.10,.52,mix(dot(hue,pass)/(hue.r+hue.g+hue.b),dot(raw,sqrt(tint))/max(.001,raw.r+raw.g+raw.b),warm));
    colored = mix(colored,max(colored*.5,lit+surface*mix(tint,vec3(1.),.60)),live*keep*smoothstep(.12,.60,hot));
  }
  return mix(original,colored,dye);
}
vec2 squareGroove(vec2 B, float cells, float rippleX, float foot, bool roomFilm) {
  vec2 grid = B/440.*cells;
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
  return vec2(angle, \${pr.toFixed(7)} * ((roomFilm ? 1. : mix(1.,pitch,.18))+variation));
}
bool prismCell(vec2 B, vec3 f, out vec2 p, out float size) {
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
  if (mode == 3) {
    float R = f.y, rowH = R;
    float vy = f.z > 0.5 ? 440.0 - B.y : B.y;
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
  return false;
}
float inside(float d, float e) { return clamp(.5 - d/e, 0., 1.); }
float stripe(float x, float h, float e) {
  float w = max(e/(2.*h), 1e-4);
  vec2 t = x/(2.*h) + vec2(-.5,.5)*w, a = floor(t)*.5 + min(fract(t), vec2(.5));
  return clamp((a.y-a.x)/w, 0., 1.);
}
const float VOLUME_WINDOW = .235, VOLUME_FAINT = .05;
float gateErf(float x) {
  return tanh(clamp(x*(1.128379+.102*x*x),-9.,9.));
}
float gateLine(float d, float halfWidth) {
  float z=sqrt(1250.)*d, h=sqrt(1250.)*halfWidth;
  if(h>.35)return .44311346*(gateErf(z+h)-gateErf(z-h))/h;
  float a=inversesqrt(1.+(2./3.)*h*h);
  return a*exp(-z*z*a*a);
}
float cross2(vec2 a, vec2 b) { return a.x*b.y - a.y*b.x; }
float filmDrift(vec2 p) { return .5 + .5*sin(p.x*.083 + p.y*.121 + 1.3); }
float triAt(vec2 p, out vec2 cp, out vec2 n) {
  const vec3 T = vec3(\${Z.tri.map(e=>e.toFixed(3)).join(\`,\`)});
  float b = floor(p.x/T.x), a = p.x - b*T.x;
  bool flip = mod(b,2.) > .5;
  if (flip) a = T.x - a;
  float k = floor(p.y/T.y), dy = p.y - (k+.5)*T.y, half0 = .5*T.y, slope = half0/T.x, len = sqrt(1.+slope*slope);
  float side = ((1.-a/T.x)*half0 - abs(dy))/len, wall = a, s = 1.;
  vec2 c = vec2(T.z, (k+.5)*T.y);
  if (side < 0.) { c = vec2(T.x-T.z, (dy > 0. ? k+1. : k)*T.y); side = -side; wall = T.x - a; s = -1.; }
  cp = vec2(a-c.x, p.y-c.y)/half0;
  n = side < wall ? s*vec2(slope,dy > 0. ? 1. : -1.)/len : vec2(-s,0.);
  if (flip) { cp.x = -cp.x; n.x = -n.x; }
  return min(side,wall);
}
vec2 triGroove(vec2 cp, float ripple) {
  float away = length(cp);
  return vec2((away > 1e-5 ? atan(cp.y,cp.x) : 0.)+.046*(1.-2.*min(1.,away))+.009*ripple, \${pr.toFixed(7)}*(1.+.009*ripple));
}
vec2 shardPoint(vec2 k) { ivec2 q = ivec2(k); return (k + \${Z.shard[1].toFixed(3)}*vec2(hashI(q.x+211,q.y+97),hashI(q.y+59,q.x+331)))*\${Z.shard[0].toFixed(3)}; }
vec3 shardAt(vec2 p, out float near, out vec2 n) {
  vec2 k = floor(p/\${Z.shard[0].toFixed(3)}), o = shardPoint(k), q, t;
  if (p.x < o.x) { q = shardPoint(k-vec2(1.,0.)); t = o; } else { q = o; t = shardPoint(k+vec2(1.,0.)); }
  bool above = cross2(t-q,p-q) < 0.;
  if (p.y < o.y) { q = shardPoint(k-vec2(0.,1.)); t = o; } else { q = o; t = shardPoint(k+vec2(0.,1.)); }
  if (cross2(t-q,p-q) > 0.) k.x -= 1.;
  if (above) k.y -= 1.;
  vec2 A = shardPoint(k), B = shardPoint(k+vec2(1.,0.)), C = shardPoint(k+1.), D = shardPoint(k+vec2(0.,1.));
  bool ac = cross2(C-A,B-A) < 0. && cross2(C-A,D-A) > 0., bd = cross2(D-B,A-B) > 0. && cross2(D-B,C-B) < 0.;
  ivec2 id = ivec2(k);
  float part = 0.;
  vec2 v[4] = vec2[4](A,B,C,D);
  if (!(ac && bd && hashI(id.x+17,id.y+401) < .18)) {
    if (ac && (!bd || hashI(id.x+71,id.y+13) < .5)) {
      if (cross2(C-A,p-A) < 0.) { part = 1.; v[3] = C; } else { part = 2.; v[1] = C; v[2] = D; v[3] = D; }
    } else if (cross2(D-B,p-B) > 0.) { part = 3.; v[2] = D; v[3] = D; } else { part = 4.; v[0] = B; v[1] = C; v[2] = D; v[3] = D; }
  }
  near = 1e3; n = vec2(1.,0.);
  for (int i = 0; i < 4; i++) {
    vec2 a = v[i], d = v[(i+1)&3]-a;
    float len = length(d);
    if (len < 1e-3) continue;
    float away = abs(cross2(d,p-a))/len;
    if (away < near) { near = away; n = vec2(d.y,-d.x)/len; }
  }
  return vec3(k,part);
}
vec3 shardGroove(vec3 c) {
  int i = int(c.x), j = int(c.y), k = i*5+int(c.z);
  return vec3(hashI(k+5,j+71)*PI, .7+.24*hashI(j+19,k+23), hashI(k+41,j+7) < .2 ? .1 : .55+.45*hashI(i+3,j*5+int(c.z)+61));
}
vec4 rayAt(vec2 p, out float near, out vec2 n) {
  const float T = \${Z.bigfan[0].toFixed(3)}, N = \${Z.bigfan[4].toFixed(1)};
  vec2 q = p - vec2(6.4,11.8);
  float j = floor(q.y/T), i = floor(q.x/T+.5);
  vec2 d = vec2(q.x-i*T, q.y-j*T);
  float r = max(length(d),1e-4), f = clamp(atan(d.y,d.x)*N/PI, 0., N-.0001), k = floor(f), fr = f-k;
  float lim = \${Z.bigfan[1].toFixed(3)}+\${Z.bigfan[2].toFixed(3)}*hashI(int(k)+9,int(i)+5+7*int(j)), arc = \${Z.bigfan[3].toFixed(3)};
  float ring = r < lim ? 0. : r < arc ? 1. : 2.;
  vec2 out0 = d/r, across = vec2(-out0.y,out0.x);
  near = r*sin(min(fr,1.-fr)*PI/N); n = fr < .5 ? -across : across;
  float to = r-lim; if (abs(to) < near) { near = abs(to); n = to < 0. ? out0 : -out0; }
  to = r-arc; if (abs(to) < near) { near = abs(to); n = to < 0. ? out0 : -out0; }
  to = .5*T-abs(d.x); if (to < near) { near = to; n = vec2(sign(d.x),0.); }
  return vec4(i,j,k,ring);
}
vec3 rayGroove(vec4 c) {
  return vec3((c.z+.5)*PI/\${Z.bigfan[4].toFixed(1)}+.5*c.w, \${pr.toFixed(7)}*(1.+.05*sin(c.z*.9+c.x*2.3+c.y*4.1+c.w*1.7)), .45+.4*hashI(int(c.z)+60,int(c.x)+5*int(c.y)+11*int(c.w)));
}
void foilAt(vec3 f, vec2 p, float e, out vec3 ga, out vec3 gb, out float dark) {
  ga = vec3(.5*PI,.8,0.); gb = ga; dark = 1.;
  if (f.x < 7.5) {
    float h = stripe(p.y,\${Z.grid.toFixed(3)},e), v = stripe(p.x,\${Z.grid.toFixed(3)},e);
    ga = vec3(.5*PI, .8+.06*v, h); gb = vec3(0.,.8+.06*h,v);
  } else if (f.x < 8.5) {
    float j0 = floor(p.y/\${Z.bubble[1].toFixed(3)}), best = 1e9;
    ivec2 id = ivec2(0);
    for (int m = 0; m < 2; m++) {
      float j = j0+float(m), off = mod(j,2.)*\${(Z.bubble[0]/2).toFixed(3)}, i = floor((p.x-off)/\${Z.bubble[0].toFixed(3)}+.5);
      float d = length(vec2(p.x-i*\${Z.bubble[0].toFixed(3)}-off, p.y-j*\${Z.bubble[1].toFixed(3)}));
      if (d < best) { best = d; id = ivec2(i,j); }
    }
    vec2 g[2];
    for (int z = 0; z < 2; z++) {
      float h = hashI(id.y+53,id.x+37+40*z);
      g[z] = vec2(.5*PI+(hashI(id.x+13+40*z,id.y+29)-.5)*1.3, .7+.08*filmDrift(p)+(h < .24 ? .17 : .07*(h-.6)));
    }
    ga = vec3(g[0], inside(best-\${Z.bubble[2].toFixed(3)},e));
    gb = vec3(g[1], inside(best-\${Z.bubble[4].toFixed(3)},e)*inside(\${Z.bubble[3].toFixed(3)}-best,e));
  } else if (f.x < 9.5) {
    if (f.z > .5) p = p.yx;
    const float S = \${Z.flow[0].toFixed(3)};
    float i = floor(p.x/S), j = floor(p.y/S);
    const vec2 cs = vec2(\${Math.cos(Z.flow[3]).toFixed(6)},\${Math.sin(Z.flow[3]).toFixed(6)});
    vec3 g[2];
    for (int m = 0; m < 2; m++) {
      float k = m == 0 ? j : (p.y/S-j < .5 ? j-1. : j+1.), t = fract((i+.5)*\${(Z.flow[0]/Z.flow[1]).toFixed(6)}+k*\${Z.flow[2].toFixed(3)});
      vec2 a = p-vec2(i+.5,k+.5)*S, q = vec2(dot(a,cs), a.y*cs.x-a.x*cs.y), o = vec2(\${Z.link[0].toFixed(3)},\${Z.link[1].toFixed(3)}), h = vec2(\${Z.link[2].toFixed(3)},\${Z.link[3].toFixed(3)});
      float lo = length(q/o), li = length(q/h);
      float w = inside((lo-1.)*lo/max(length(q/(o*o)),1e-3),e)*(1.-inside((li-1.)*li/max(length(q/(h*h)),1e-3),e));
      g[m] = vec3(.5*PI+(hashI(int(k)+5,7)-.5)*.7+(hashI(int(i)+3,int(k)+11)-.5)*.12, .6+.5*t, w);
    }
    ga = g[0]; gb = vec3(g[1].xy, g[1].z*(1.-g[0].z));
  } else if (f.x < 11.5) {
    bool ray = f.x > 10.5;
    float near, t; vec2 n, m;
    ga = ray ? rayGroove(rayAt(p,near,n)) : shardGroove(shardAt(p,near,n));
    float other = clamp(.5-near/e,0.,.5);
    if (other > 0.) {
      vec2 over = p+n*(near+.02+.05*e);
      gb = ray ? rayGroove(rayAt(over,t,m)) : shardGroove(shardAt(over,t,m));
      gb.z *= other; ga.z *= 1.-other;
    }
    if (ray) {
      float y = abs(mod(p.y-11.8+\${(Z.bigfan[0]/2).toFixed(3)},\${Z.bigfan[0].toFixed(3)})-\${(Z.bigfan[0]/2).toFixed(3)});
      dark = 1.-.38*clamp((.5*\${Z.bigfan[5].toFixed(3)}+.5*e-y)/e,0.,min(1.,\${Z.bigfan[5].toFixed(3)}/e));
      ga.z *= dark; gb.z *= dark;
    }
  } else {
    float base = .76+.07*filmDrift(p);
    ga = vec3(.5*PI,base,.025);
    for (int m = 0; m < 2; m++) {
      float c = m == 0 ? \${Z.grain[0].toFixed(3)} : \${Z.grain[1].toFixed(3)};
      int z = 50*m;
      ivec2 q = ivec2(floor(p/c));
      if (hashI(q.x+7+z,q.y+3) < .25) continue;
      vec2 a = p-(vec2(q)+.2+.6*vec2(hashI(q.x+z,q.y),hashI(q.y+31,q.x+17+z)))*c;
      vec2 size = vec2(\${Z.grain[2].toFixed(3)},\${Z.grain[3].toFixed(3)})*vec2(.6+.8*hashI(q.x+1+z,q.y+60),.7+.6*hashI(q.y+11,q.x+43+z));
      a.x += .25*a.y;
      float l = length(a/size), w = inside((l-1.)*l/max(length(a/(size*size)),1e-3),e);
      if (w > 0.) { gb = vec3(.5*PI+(hashI(q.x+13+z,q.y+29)-.5)*1.5, base+(hashI(q.y+53,q.x+37+z)-.5)*.12, w); ga.z = .025*(1.-w); }
    }
  }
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
  vec3 spectrum = max(specBlur(nm, 38.0 + 120.0 * gExtent), vec3(0.0));
  spectrum /= max(0.12, max(spectrum.r, max(spectrum.g, spectrum.b)));
  float luminance = dot(spectrum, vec3(0.2126, 0.7152, 0.0722));
  fringe = (spectrum - vec3(luminance)) * band * visible * center;
}
vec3 foilReturn(vec3 beam, float soften, float focus) {
  vec3 p=max(beam,vec3(0.));
  float peak=max(p.r,max(p.g,p.b));
  float blue=max(0.,p.b-max(p.g,p.r))/max(.001,peak);
  float spread=soften+(.28*blue+.18*smoothstep(.65,2.6,peak))*(1.-soften);
  float gray=dot(p,vec3(.25,.55,.20));
  float core=focus*smoothstep(.19,1.45,peak);
  return mix(beam,vec3(gray),spread)+(.16*peak+.24*gray)*core;
}
vec3 displayReplay(vec3 light, float broad, bool background) {
  float peak=max(light.r,max(light.g,light.b));
  if(peak<=0.)return vec3(0.);
  float low=min(light.r,min(light.g,light.b));
  float gray=max(.16*peak,dot(max(light,vec3(0.)),vec3(.213,.715,.072)));
  float blue=max(0.,light.b-max(light.g,light.r))/peak;
  float floorLevel=(.007+.012*broad+.053*blue+(background?.015:0.))*peak;
  float weight=clamp((floorLevel-low)/max(.0001,gray-low),0.,1.);
  float wash=.035+.078*broad+.106*blue+(background?.045:0.);
  return mix(light,vec3(gray),mix(weight,1.,wash));
}
float figureDepth(float base, float localZ) {
  return base-.94+1.62*localZ+.397*smoothstep(.19,.335,localZ);
}
float recede(float depth, float z, float amount) {
  return depth-amount*clamp(-depth,0.,1.1)*(1.-smoothstep(.12,.26,z));
}
vec2 imageReturn(float miss, float vertical, float focus, float extent, float u) {
  float spread=min(.19,extent);
  float broad=smoothstep(.005,.155,spread);
  float width=inversesqrt(.00152+.27*spread*spread);
  float along=(miss+.026*(u-.5))*width;
  float crossway=vertical*.52*width;
  float center=exp(-along*along-crossway*crossway);
  float shoulder=.060+.22*broad+.22*focus*focus;
  float gain=shoulder+(2.43-1.60*broad)*center;
  float split=along*center*(.55-.34*broad);
  return vec2(gain,split);
}
vec3 volumeReturn(vec2 look, float v, float z, vec2 slope, float cone, float broad, float beam) {
  float d=look.x+.51*look.y+.047*(v-.5)-.15*z+dot(slope,vec2(.006,-.009));
  float spread=min(.19,cone);
  float wide=\${Zr.shoulder}*\${Zr.shoulder}+.19*spread*spread;
  float narrow=\${Zr.core}*\${Zr.core}+.13*spread*spread;
  float shoulder=exp(-(d*d+.24*look.y*look.y)/wide);
  float core=exp(-(d*d+.035*look.y*look.y)/narrow)*beam*(1.-.65*broad);
  float gain=.42+.28*broad+1.12*shoulder*(1.-.37*broad)+1.15*core;
  float split=.22*d*inversesqrt(wide+d*d);
  return vec3(gain,split,.27*shoulder+.73*core);
}
float imageGain(vec3 light, float gain, float record) {
  float peak=max(light.r,max(light.g,light.b));
  float bright=smoothstep(.013,.18,record);
  float headroom=1./(1.+1.38*max(0.,peak-.48));
  return min(1.,gain)+max(0.,gain-1.)*bright*headroom;
}
vec3 filmResponse(vec2 mm, vec2 ripple, float footprint, float broad, float miss,
                  float vertical, vec2 slope, float z, float beam, float detail) {
  vec2 at=mat2(.8,.6,-.6,.8)*mm;
  vec3 domain=surfaceNoise(at*vec2(.63,1.08)+.31*ripple+vec2(9.2,2.6));
  float small=filmNoise((mat2(.96,-.28,.28,.96)*mm)*vec2(2.06,2.85)+.15*domain.yz);
  float medium=1.-smoothstep(.19,.46,footprint);
  float fine=1.-smoothstep(.073,.224,footprint);
  float relief=.37*domain.x+.14*ripple.x+.15*fine*small+.08*z;
  float phase=6.2831853*(relief+4.4*miss+1.35*vertical);
  float wave=sin(phase), side=cos(phase);
  float weight=beam*medium*(1.-.66*broad)*(.36+.64*detail);
  float local=miss+.035*domain.x+.023*small+.014*domain.y+dot(slope,vec2(.051,-.029));
  float spot=exp(-local*local*mix(3800.,380.,broad));
  float islands=smoothstep(.05,.73,.83*small+.32*domain.x+.085*domain.z);
  return weight*vec3(.175*wave,.091*side,fine*spot*islands*(.20+1.20*smoothstep(.06,.89,detail)));
}
vec3 throughFilm(vec3 light, float record, vec3 response) {
  float peak=max(light.r,max(light.g,light.b));
  float strength=smoothstep(.014,.19,record)/(1.+.62*max(0.,peak-.48));
  vec3 change=vec3(response.x+1.80*response.z)+response.y*vec3(1.,-.18,-1.);
  vec3 core=vec3(.40,.47,.54)*min(peak,1.)*response.z;
  return light+strength*(light*change+core);
}
vec3 depthProfile(vec2 p, float slice, vec2 span) {
  vec2 dx=vec2(span.x,0.), dy=vec2(0.,span.y);
  vec2 hi=vec2(texture(uDepthTex,vec3(p+dx,slice)).r, texture(uDepthTex,vec3(p-dy,slice)).r);
  vec2 lo=vec2(texture(uDepthTex,vec3(p-dx,slice)).r, texture(uDepthTex,vec3(p+dy,slice)).r);
  vec2 shoulder=max(hi,lo);
  return vec3(hi-lo,texture(uDepthTex,vec3(p,slice)).r-min(shoulder.x,shoulder.y));
}
vec2 contourReplay(float crown, vec2 slope, float miss, float vertical, float z, float broad, float footprint) {
  float form=1.-smoothstep(.16,.26,z);
  float fine=1.-smoothstep(.16,.46,footprint);
  vec2 face=(.65+.21*fine)*slope;
  float curved=max(smoothstep(.08,.61,length(face)),.82*fine*smoothstep(.006,.035,crown));
  vec2 offset=vec2(miss-.063*z,vertical)+vec2(.066*face.x-.019*face.y,.078*face.y);
  float width=.000185+.0025*broad+.0043*footprint*footprint;
  float dist=dot(offset*vec2(1.,.097),offset)/width;
  float skirt=exp(-.25*dist);
  float line=skirt*(.28+.72*skirt*skirt*skirt);
  float run=curved*line*(1.-.68*broad)*form;
  vec2 away=vec2(miss-.090*z,vertical*.65);
  float fall=smoothstep(.036+.024*broad,.109+.060*broad,length(away)-.046*z);
  return vec2(run,fall*form*(1.-.65*run));
}
vec3 fadeReplay(vec3 light, float dim) {
  vec3 cool=dot(light,vec3(.213,.715,.072))*vec3(.72,.87,1.);
  return mix(light,cool,.56*dim)*(1.-.77*dim);
}
float directedReplay(float direction, vec2 ray) {
  float a=(direction-.5)*PI+uAngleOffset;
  if(abs(a)<.035)return 0.;
  float off=ray.x*cos(a)-(ray.y+uW0.y)*sin(a);
  return smoothstep(.035,.24,abs(a))*(1.-smoothstep(.045,.245,abs(off)))*
    (1.-smoothstep(.25,.46,abs(ray.y)));
}
\${Ji}
void main() {
  float foot = max(fwidth(vUv.x) * 440.0, fwidth(vUv.y) * 440.0 * uImgAspect);
  float filmFoot = foot * uCardSize.x / .048;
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
  bool mint = stock && uStock == \${u.charm};
  bool vintage = stock && (uStock == \${u.devil} || uStock == \${u.devilGreen});
  bool paper = vintage || (stock && uStock == \${u.paper});
  bool clearStock = stock && (uStock == \${u.clear} || uStock == \${u.frost});
  bool prism = stock && uStock == \${u.prism};
  bool fanBase = prism && gl_FrontFacing && uDiffFoil[0].x == 3.;
  bool triBase = prism && gl_FrontFacing && uDiffFoil[0].x == 6.;
  bool shapedBase = fanBase || triBase || (prism && gl_FrontFacing && squarePrint(uDiffFoil[0]));
  bool untinted = all(greaterThan(uDiffTint[0].rgb,vec3(.96)));
  bool bareSquare = shapedBase && !fanBase && !triBase && untinted;
  bool fanLight = fanBase || bareSquare;
  bool silverEdges = (bareSquare || (fanBase && uDiffFoil[0].z==0. && untinted)) && uOn[0]>.5;
  bool rainbow = stock && uHoloGround.w > .5;
  bool gold = stock && (uStock == \${u.gold} || uStock == \${u.goldmono});
  bool angel = stock && uStock == \${u.angel};
  bool metal = angel || gold || (stock && (uStock == \${u.silver} || uStock == \${u.silvermono}));
  bool engraved = stock && (uStock == \${u.goldmono} || uStock == \${u.silvermono});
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
  vec2 bow = sheetSlope(vec2(2.*vUv.x-1.,1.-2.*vUv.y),uCurl,uCardSize);
  if (uPeel >= 0.) {
    float d = peeledLength(p*vec2(1.,-1.),uCardSize);
    bow = -pullAxis*tan(min(peelAngle(),d/(dot(pullAxis,uCardSize)*.235)));
  }
  float worn = 0.;
  if (uAge > 0.) {
    vec2 margin = min(vUv,1.-vUv)*uCardSize*1000.;
    float dist = min(margin.x,margin.y);
    float corner = 1.-smoothstep(.2,4.,length(margin));
    vec2 at = mm + uWearSeed;
    float rough = filmNoise(at*2.9) + .35*fine*filmNoise(at*10.);
    float width = (.11+.33*uAge+.87*corner)*(.88+.37*rough);
    if (rainbow || metal) width *= .7 + 2.6*smoothstep(-.25,.55,filmNoise(at*.09+vec2(3.7,9.1)));
    worn = uAge*(1.-smoothstep(.0,max(.055,width),dist)) * clamp(.42+rough*.65+corner*.46,0.,1.);
  }
  vec3 V = uInvRot * normalize(uCam - vWorld);
  vec4 rayAt = sourceRay(uLight,vWorld,uLightInfinite == 1 ? 0. : uEmitterX.w);
  vec3 Lw = rayAt.xyz;
  float angularScale = rayAt.w;
  gIncident = uLightRGB*(angularScale*angularScale);
  gExtent = uLightExtent*angularScale;
  if (!gl_FrontFacing) {
    vec3 Lb = uInvRot * Lw;
    vec3 col = uHasBack == 1 ? pow(texture(uBack, vec2(1.0 - vUv.x, vUv.y), -0.8).rgb, vec3(2.2)) : vec3(0.015, 0.01, 0.025);
    if (backing) {
      col *= 1.+.057*fleck;
      Lb.z += dot(Lb.xy,textureTilt);
    }
    Lb.z += dot(Lb.xy,bow);
    col *= 1.-uAge*vec3(.018,.095,.245);
    col = mix(col,vec3(.79,.63,.4),.52*worn);
    vec2 wb = V.xy + Lb.xy - bow*(V.z+Lb.z);
    vec3 c = col * (gIncident * max(-Lb.z, 0.0) + vec3(uAmbient + uRoom * 0.15)) + gIncident * 0.04 * exp(-dot(wb, wb) / 0.02);
    c = vec3(1.0) - exp(-c * uExposure * uLit);
    outColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  bool depthHolo = rainbow && uHoloPlane>=0;
  mat3 TBN = mat3(1.0);
  vec2 gRel = vec2(0.0);
  if (uReliefOn > 0.5) {
    if (uReliefSpan > 0. && !depthHolo) {
      vec2 far = max(pixelMm, vec2(uReliefSpan)), near = max(pixelMm, vec2(.42*uReliefSpan)), mm1 = 1000.*uCardSize;
      gRel = uReliefDepth * (.6*reliefRing(far/mm1)/far + .4*reliefRing(near/mm1)/near) * vec2(-1.,1.);
    } else {
      vec2 ts = 1.0 / vec2(textureSize(uRelief, 0));
      if(depthHolo)ts=max(ts,min(vec2(.012),max(pixelMm,vec2(.115))/(1000.*uCardSize)));
      float hx = texture(uRelief, vUv + vec2(ts.x, 0.0)).r - texture(uRelief, vUv - vec2(ts.x, 0.0)).r;
      float hy = texture(uRelief, vUv + vec2(0.0, ts.y)).r - texture(uRelief, vUv - vec2(0.0, ts.y)).r;
      vec2 mm2 = 2.0 * ts * uCardSize * 1000.0;
      gRel = vec2(-uReliefDepth * hx / mm2.x, uReliefDepth * hy / mm2.y);
    }
  }
  if (uReliefOn > .5 || uCurl > 0. || uFlex.z != 0. || uPeel >= 0.) {
    vec2 incline=gRel*uReliefDiff;
    if(depthHolo)incline*=inversesqrt(1.+dot(incline,incline)*900.);
    vec3 n = normalize(vec3(bow + incline, 1.0));
    vec3 t = normalize(vec3(n.z, 0.0, -n.x));
    TBN = mat3(t, cross(n, t), n);
  }
  float swing = uReliefOn > .5 ? min(.5, length(vec3(length(dFdx(gRel)), length(dFdy(gRel)), .14*length(gRel)))) : 0.;
  float swingLod = swing > 0. ? log2(max(1., 326.*swing)) : 0.;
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
  vec3 e1 = uEmitterX.xyz*angularScale, e2 = uEmitterY*angularScale;
  vec3 de1 = e1 - Lw*dot(e1,Lw), de2 = e2 - Lw*dot(e2,Lw);
  vec2 jit = vec2(hash12(vUv * 2048.0), hash12(vUv.yx * 2048.0 + 17.0));
  vec2 dW1 = (toLocal * (uInvRot * de1)).xy * uCell.x;
  vec2 dW2 = (toLocal * (uInvRot * de2)).xy * uCell.y;
  vec3 scr = uScratch > 0.0 ? scratchAt(mm + uWearSeed, foot * 0.125) : vec3(0.0);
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
  vec2 bend = cuv * 0.14 + 0.005 * vec2(sin(vUv.y * 4.0 + 1.3), sin(vUv.x * 3.5 + 0.4));
  float fibre = 0.0;
  vec2 ripple = vec2(0.0), grain = vec2(0.0);
  if (stock) {
    fibre = fine * filmNoise(mm * vec2(1.8,5.4)) + .35 * filmNoise(mm*1.35);
    ripple = vec2(filmNoise(mm*.145),filmNoise(mm*.173+31.7));
    grain = vec2(.0005,clearStock ? .00045 : .0016)*fibre + textureTilt;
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
  gLamp = normalize(uRoomRot * (uInvRot * Lw));
  gLampCenter = uRoomRot * (uInvRot * cross(uEmitterX.xyz,uEmitterY));
  vec3 Rroom = uRoomRot * (TBN * reflect(-V, nFoil));
  vec3 envFoil = uEnvOn < .5 ? vec3(min(roomEnv(Rroom), uNoGlare > .5 || stock ? .6 : 9.)) :
                 stock ? envEven(Rroom, max(uMirror.w, swingLod)) : envMirror(Rroom, max(0.3, swingLod));
  float roomPatch=0.;
  if (stock) {
    float n=mirrorPatch(Rroom);
    roomPatch=smoothstep(-.58,.62,n);
    envFoil=outdoors() ? outdoorPatch(Rroom,envFoil,n) : envFoil*mix(.55,1.34,roomPatch);
  }
  float rough = 2.*swing;
  vec3 Lmid = toLocal*(uInvRot*Lw);
  vec2 central = V.xy + Lmid.xy;
  float tip = V.z + Lmid.z;
  gFrame = uRoomRot*TBN;
  float finishSoftness = uStudioOn && stock ? (uFinish.x==1 ? .28 : uFinish.w==4 ? .15 : 0.) : 0.;
  gSoft = max(rough, finishSoftness);
  float glare = 1.0 - uNoGlare;
  vec3 inkRoom = vec3(0.);
  vec2 inkNormal = inkTilt+.26*bend;
  if (printed && !clearStock && uFilmOn < .5 && varnish < 1. && uEnvOn > .5 && uNoGlare < .5) {
    vec3 Ri = gFrame * reflect(-V,normalize(vec3(inkNormal,1.)));
    vec3 near = envMirror(Ri, swingLod) + 20.*uLightRGB*lampGlow(central-inkNormal*tip, Ri, widen(paper ? .22 : .09));
    inkRoom = uRoom * (paper ? .23 : .56) * near / (.35+near);
  }
  vec3 silverRoom = vec3(min(uRoom, HOLO_ROOM_MAX) * .85);
  vec3 soft=envFoil;
  vec3 Reven = gFrame * reflect(-V, normalize(vec3(bend - grain, 1.)));
  vec2 wEven = central - (bend - grain)*tip;
  if (rainbow) {
    silverRoom *= .22 + 1.18 * soft/(soft+.32);
  }
  float prismLamp = 0.;
  if (prism && glare > 0.) {
    vec2 l = lampsAt(wEven, Reven, widen(.04));
    prismLamp = lampLevel(uLamp.z, 25.)*(l.x + .45*l.y);
    if (shapedBase) { vec3 near = soft + uLightRGB*min(8., 2.*prismLamp); inkRoom += .95*near/(1.+.32*near); }
  }
  float topLamp = 0.;
  bool roomLight=uMirror.x>.5 && uMirror.x<1.5;
  bool roomHolo=depthHolo && roomLight;
  bool roomFilm=roomLight && shapedBase && untinted && uOn[0]>.5;
  bool roomPrism=roomFilm && finishSoftness==0.;
  float facetWeight=0.;
  if(roomPrism){
    float gain=sqrt(clamp(uHoloGain/\${Rn.toFixed(1)},0.,1.));
    facetWeight=gain*(triBase ? .55 : 1.)*(1.-smoothstep(.55,2.4,prismLamp));
  }
  float roomPanel=0., groundMirror=1.;
  vec3 surfaceReturn=vec3(0.);
  bool slick = (vintage || mint) && varnish < .004 && uFinish.x == 0;
  float glass = 0.;
  if (stock && uStudioOn && gl_FrontFacing) {
    vec2 plate = plateAt(printUv).gb;
    if (abs(plate.x*255. - 7.) < .5) glass = plate.y;
  }
  if (stock && glare > 0. && uView == 0 && (rainbow || uFilmOn > .5 || varnish > .004 || slick)) {
    float gain = 1., wide = .011;
    vec2 wt; vec3 Rt;
    if (uFilmOn > .5) {
      vec3 Vf = toFilm*V0;
      wt = Vf.xy + (toFilm*(uInvRot*Lw)).xy;
      Rt = uRoomRot*reflect(-V0, transpose(toFilm)[2]);
      gain = (1.-.38*haze)*uFilmGain*(.04 + .96*pow(1.-clamp(Vf.z,0.,1.),5.))/.045;
    } else {
      vec2 sag = rainbow ? (depthHolo ? .137 : .15)*cuv + .0045*ripple : clearStock ? bend + .28*inkEdge : metal ? bend - grain + .3*inkEdge : .52*bend + .13*textureTilt + .46*inkEdge;
      wt = central - sag*tip;
      Rt = gFrame*reflect(-V, normalize(vec3(sag, 1.)));
      if (!rainbow) gain = (slick ? .8 : min(varnish, 1.))*(.04 + .96*pow(1.-clamp(V.z,0.,1.),5.))/.045;
      if (uCoat > .5 && uCoat < 1.5) gain *= .32;
      if (slick) wide = .04;
      gain /= 1. + 9.*length(gRel);
      if (uStock == \${u.frost}) { gain *= .35; wide = .25; }
      if (engraved && uFinish.x==0) gain = 0.;
      if (uStudioOn && uFinish.x==3) gain = 0.;
    }
    float glossWidth = wide+.05*haze;
    topLamp = gain*filmLamp(wt,Rt,widen(glossWidth));
    bool mirrorFilm=rainbow && uFilmOn<.5 && varnish<.004;
    if(gain>0. && (mirrorFilm || uGallery.w>.5)){
      float halo=gain*filmLamp(wt,Rt,widen(glossWidth+.046));
      if(mirrorFilm){
        float n=mirrorPatch(Rt);
        vec3 room=uEnvOn>.5 ? envMirror(Rt,4.2) : vec3(min(roomEnv(Rt),.6));
        room=outdoors() ? outdoorPatch(Rt,room,n) : room*mix(.56,1.23,smoothstep(-.77,.8,n));
        float down=1.-smoothstep(-.62,-.03,Rt.y);
        if(uGallery.w>.5) room=mix(room,.32*uGallery.rgb,down*.55);
        float f=.04+.96*pow(1.-clamp(V.z,0.,1.),5.);
        float luma=dot(room,vec3(.213,.715,.072));
        vec3 silver=mix(vec3(luma),room,.54);
        surfaceReturn=glare*min(.19,f)*(.27+.87*uRoom)*silver/(.58+silver);
        float diffuse=smoothstep(.008,.052,gExtent);
        if(roomHolo){
          float up=.9397*Rt.y+.3420*Rt.z;
          float fw=.9397*Rt.z-.3420*Rt.y;
          float softness=.10+.95*widen(gExtent);
          float edge=up-.69*Rt.x-.41*fw+.042*n;
          float ceiling=smoothstep(-softness,softness,edge)*
            (1.-.39*smoothstep(.20,.43,Rt.x+.37*up+.05*n));
          float low=-up-.142*fw-.24*Rt.x;
          float table=smoothstep(-.08,.05,low)*(1.-smoothstep(.035,.166,low));
          float bounce=table*smoothstep(-.22,.086,Rt.x+.05*n);
          roomPanel=glare*clamp((.94*ceiling+.32*bounce)*(.44+1.20*luma),0.,1.);
          surfaceReturn*=.61;
          surfaceReturn+=mix(vec3(1.),silver/(.08+luma),.66)*roomPanel*min(.085,f)*(.7+1.9*uRoom);
        }
        if(depthHolo){
          groundMirror=.13+smoothstep(.15,.57,luma)+.63*roomPanel;
        }
        topLamp=mix(topLamp,halo,.082+.54*diffuse)/(1.+.13*diffuse*topLamp);
      }
      surfaceReturn+=uLightRGB*(.079*halo/(1.+halo));
    }
  }
  if (stock && glare <= 0. && uView == 0 && depthHolo && uFilmOn < .5 && varnish < .004) {
    vec3 Rt = gFrame*reflect(-V, normalize(vec3(.137*cuv + .0045*ripple, 1.)));
    vec3 room = uEnvOn>.5 ? envMirror(Rt,4.2) : vec3(min(roomEnv(Rt),.6));
    if (uMirror.x > 3.2) room = vec3(mix(.28,.45,smoothstep(-.8,.8,normalize(Rt).y)));
    groundMirror = .13+smoothstep(.15,.57,dot(room,vec3(.213,.715,.072)));
    groundMirror += roomHolo ? .36 : .17;
  }
  vec2 rainbowBow = cuv*vec2(.026,.038);
  vec2 slope = rainbow ? rainbowBow + .004*ripple + vec2(0.,.0025)*fibre :
               prism ? cuv*.052 + .008*ripple : vec2(0.);
  if (shapedBase) slope += (fanLight ? .085 : .064)*cuv.yx + vec2(.016,-.011)*(cuv.x*cuv.y);
  if (prism || rainbow) slope += textureTilt*.17;
  float visibility = rainbow ? smoothstep(.04,.68,V.z) : 1.;
  vec3 sum = vec3(0.0), flareSum = vec3(0.0);
  vec2 foilLamp = vec2(0.); float lineLamp = 0.;
  if (stock && glare > 0. && uView == 0) {
    vec2 axis = metal ? (gold ? vec2(1.12,1./1.12) : vec2(1.22,1./1.22)) : vec2(1.);
    for (int k = 0; k < 2; k++) {
      if (k == 0 ? prism || rainbow : uFoilTop <= 0.) continue;
      float fr = k == 0 ? 0. : uFoilTop;
      if (metal) fr = clamp(max(fr,(angel ? .32 : gold ? .24 : .075) + (engraved ? .08 : 0.)) + .032*fleck + .048*fibre + .31*haze,0.,1.);
      vec2 foilSlope = bend;
      if (metal) foilSlope.y += (.003+.004*fr)*fibre;
      vec2 wm = central - foilSlope*tip;
      vec3 foilRay = metal ? gFrame*reflect(-V,normalize(vec3(foilSlope,1.))) : Rroom;
      if (engraved) {
        float level = lampLevel(uLamp.y, 40.);
        vec2 l = lampShape(wm*axis, foilRay, widen(.075),axis);
        foilLamp = vec2(level*(l.x + .7*l.y));
        l = lampShape(wm*axis, foilRay, widen(.018),axis);
        lineLamp = level*(l.x + .7*l.y);
        break;
      }
      vec2 l = lampShape(wm*axis, foilRay, widen(mix(.018, .12, fr)),axis);
      foilLamp[k] = lampLevel(uLamp.y, 40.)*(l.x + .7*l.y);
    }
  }
  vec3 emitSum = vec3(0.0);
  float opaSum = 0.0;
  vec3 envDifL[8] = vec3[8](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 spinGA[8] = vec3[8](vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0)), spinGB[8] = spinGA;
  float fanRadius = 0., fanEdge = 0., fanSize = 1.;
  float foilDark = 1.;
  vec2 triPoint = vec2(0.);
  vec4 texMX[8]; vec2 texBX[8];
  float texWX[8] = float[8](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  vec2 aaCenter=vec2(0.);
  float texKey[8] = float[8](-1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0, -1.0);
  vec3 noaEye = uInvRot * normalize(uCam);
  float portraitAngle = noaEye.x * 1.70710678;
  float holoTilt = 0., envelope = 1., holoBend = 0.;
  if (rainbow) {
    vec2 holoView = depthHolo ? (noaEye.xy + (uInvRot*normalize(uLight)).xy-uW0)*.58578644 : noaEye.xy;
    holoTilt = dot(holoView,vec2(1.,.7));
    vec2 areaOffset = vUv - vec2(.5,.40) + holoView*vec2(2.1,4.4);
    float sourceWidth = smoothstep(.012,.13,gExtent);
    float arcY = areaOffset.y + .19*areaOffset.x + .28*areaOffset.x*areaOffset.x;
    float focus = .65*areaOffset.x*areaOffset.x + 1.38*arcY*arcY;
    envelope = mix(.012,.19,sourceWidth) + .78*exp(-focus*mix(7.2,2.8,sourceWidth));
    holoBend = (vUv.x-.5)*(.052 + .38*holoView.x + .054*(vUv.x-.5));
    if(depthHolo)envelope = mix(.027,.168,sourceWidth) + .85*exp(-focus*mix(2.70,1.94,sourceWidth));
    if(outdoors())envelope = .13 + .85*exp(-focus*.95);
  }
  vec2 plateStep=vec2(0.), artStep=vec2(0.), figureShift=vec2(0.);
  float localZ=0., figureZ=0.;
  if(depthHolo || uVolumePlane>=0){
    vec2 sight=V0.xy*vec2(1.,-1.)/max(.62,V0.z)+(vUv-.5)*uCardSize/uViewDist;
    if(depthHolo)sight.y=0.;
    plateStep=sight*uParallax/uCardSize;
    float run=length(plateStep);
    float overrun=max(0.,run-.019);
    plateStep*=(min(run,.019)+overrun/(1.+overrun/.007))/max(1e-8,run);
    artStep=plateStep*smoothstep(vec2(0.),vec2(.102),min(vUv,1.-vUv));
    int j=depthHolo ? uHoloPlane : uVolumePlane;
    vec2 origin=printUv+shiftUv*uHasHolo[j];
    float retreat=0.;
    if(uFlowSlice[j]==-2){
      retreat=.235*smoothstep(.043,.148,length(sight))*min(1.,.010/max(.0001,length(plateStep)));
    }
    figureShift=artStep*recede(figureDepth(uDepth[j],0.),0.,retreat);
    for(int it=0;it<2;it++){
      float h=texture(uDepthTex,vec3(origin+figureShift,float(uDepthSlice[j]))).r;
      localZ=(h-.5)*uDepthRange[j];
      figureZ=recede(figureDepth(uDepth[j],localZ),localZ,retreat);
      figureShift=artStep*figureZ;
    }
  }
  vec3 focusPlanes=vec3(1.), replayPlanes=vec3(1.);
  float partSweep=0.;
  float crown=0.;
  float stamp=0.;
  float softLight=0., field=0., surfaceWash=0., fieldGain=0.;
  vec2 centerRay = central-uW0;
  if(depthHolo){
    float streak=filmNoise(mm*vec2(.32,1.48)+vec2(4.7,19.));
    stamp=.52*streak+.31*ripple.x+.17*fibre;
    softLight=smoothstep(.004,.11,gExtent);
    float rim=smoothstep(.035,.72,envelope);
    field=clamp(envelope*mix(.57+.22*softLight,1.12,rim),0.,1.);
    if(roomHolo){
      float core=topLamp/(.34+topLamp);
      surfaceWash=clamp(.20*roomPanel+.70*core,0.,1.);
    }else{
      float veil=length(central-slope*1.6);
      surfaceWash=glare*(1.-smoothstep(.035,.25+.45*gExtent,veil));
    }
    fieldGain=pow(field,1.22)*(1.-.78*surfaceWash);
  }
  vec3 metalReturn=vec3(0.);
  float scatterReturn=0.;
  vec3 ground=rainbow ? uHoloGround.rgb*(.72*gIncident*max(Lmid.z,0.)+.24*uAmbient+.11*uRoom) : vec3(0.);
  if(depthHolo){
    ground*=.09+.91*groundMirror;
    float roomLevel=dot(soft,vec3(.213,.715,.072));
    float shine=roomLevel/(.44+roomLevel);
    float broad=glare*(1.-smoothstep(.14,.61+.62*gExtent,length(wEven)));
    float grainGain=1.+\${Yr.grain}*(.083*stamp+.064*fine*fibre);
    float reflection=glare*(.20+.80*roomPatch)*(.55+.7*shine);
    scatterReturn=broad*broad*(1.-.76*surfaceWash)*grainGain*(.145+.225*field);
    metalReturn=(.0006+.003*reflection+.016*broad)*gIncident*max(0.,Lmid.z)*grainGain;
  }
  float noaTilt=clamp(-portraitAngle/.47055,-1.,1.);
  vec2 portraitRay = V0.xy + (uInvRot * Lw).xy - uW0;
  vec2 volumeSlope=vec2(0.);
  float emulsion=0.;
  if (uVolumePlane>=0) {
    emulsion=.37*fibre+.24*fine*filmNoise(mm*vec2(8.6,10.3));
    int j=uVolumePlane;
    vec2 origin=printUv+shiftUv*uHasHolo[j];
    vec2 span=clamp(.0008/uCardSize,vec2(.010),vec2(.04));
    vec3 profile=depthProfile(origin+figureShift,float(uDepthSlice[j]),span);
    vec2 slopeZ=profile.xy;
    crown=profile.z;
    volumeSlope=slopeZ*inversesqrt(.0225+dot(slopeZ,slopeZ));
  }
  float clearImage=0., innerGleam=0.;
  vec2 imageOrder=vec2(1.,0.);
  float volumeShine=0.;
  vec3 microLight=vec3(0.), insideLight=vec3(0.);
  float behindLoss=0.;
  vec2 contour=vec2(0.);
  int imagePlane=depthHolo ? uHoloPlane : uVolumePlane;
  bool galleryVolume=uGallery.w>.5 && rainbow && uVolumePlane>=0 && uView==0;
  float imageSpread=0.;
  if(depthHolo || uVolumePlane>=0){
    vec2 localRay=portraitRay;
    if(uVolumePlane>=0 && uRoomLamp.w>0.)localRay=V0.xy+(uInvRot*uRoomLamp.xyz).xy-uW0;
    if(uGallery.w>.5){
      vec3 lamp=uVolumePlane>=0 && uRoomLamp.w>0. ? uRoomLamp.xyz : Lw;
      localRay-=bow*(V0.z+(uInvRot*lamp).z);
    }
    vec2 look=localRay*.58578644;
    if(outdoors())look*=uVolumePlane>=0 ? vec2(.62,.80) : vec2(.70,1.);
    else if(uVolumePlane>=0)look.x*=.80;
    vec2 gradient=depthHolo ? vec2(0.) : \${Zr.slope}*volumeSlope;
    float reliefZ=depthHolo ? 0. : \${Zr.relief}*localZ;
    float cone=gExtent;
    if(galleryVolume){
      float width=min(.15,gExtent);
      float diffuse=smoothstep(.004,.045,width)*(1.-smoothstep(.045,.150,width));
      cone+=.048*diffuse;
    }
    float broad=smoothstep(.005,.155,cone);
    float incidence=look.x+.24*look.y+.032*(vUv.y-.5);
    vec3 miss=incidence-vec3(-.096,.265*reliefZ,.068);
    miss.y+=dot(gradient,vec2(.026,.016));
    if(depthHolo)miss*=vec3(.90,.82,.82);
    focusPlanes=exp(-miss*miss*mix(106.,46.,broad));
    vec3 radius=vec3(.262,.222,.198)+broad*.078;
    if(depthHolo)radius+=vec3(.025,.030,.027);
    vec3 offset=vec3(look.x)-vec3(-.048,.14*reliefZ,.036);
    offset.y+=dot(gradient,vec2(.016,.008));
    vec3 dist2=offset*offset+.72*look.y*look.y;
    vec3 aperture=1.-smoothstep(.18*radius*radius,radius*radius,dist2);
    replayPlanes=aperture*(.21+.86*focusPlanes);
    if(depthHolo){
      vec3 band=.56+.52*focusPlanes;
      replayPlanes=mix(band,replayPlanes,.10)*(1.-(outdoors() ? smoothstep(.17,.36,abs(look.y)) : smoothstep(.145,.29,abs(look.y))));
    }
    if(depthHolo)replayPlanes*=1.-smoothstep(.186,.315,abs(look.x));
    float inBeam=1.-smoothstep(.050+.045*broad,.184+.052*broad,abs(look.y));
    clearImage=focusPlanes.y*focusPlanes.y*aperture.y*inBeam;
    if(depthHolo){
      clearImage*=field*(1.-surfaceWash);
      imageOrder=imageReturn(miss.y,look.y,focusPlanes.y,cone,vUv.x);
    }else{
      float cut=miss.y+dot(gradient,vec2(.086,-.061));
      float ridge=exp(-cut*cut*mix(960.,230.,broad));
      innerGleam=ridge*inBeam*aperture.y*dot(gradient,gradient)*(1.-.44*broad);
      vec3 sheet=volumeReturn(look,vUv.y,reliefZ,gradient,cone,broad,inBeam);
      imageOrder=sheet.xy;
      volumeShine=sheet.z;
    }
    if(galleryVolume && !uSharpHolo && uSampleCount>1){
      float depth=clamp(-figureZ,0.,1.35)*uParallax;
      imageSpread=depth*(.74-.45*clearImage)*smoothstep(.01,.058,gExtent);
    }
    int slot=max(0,imagePlane);
    if(uFlowSlice[slot]==-2 && uOn[slot]>.5){
      vec2 base=printUv+shiftUv*uHasHolo[slot];
      vec4 nearLight=texture(uFlowTex,vec3(base+.44*figureShift,0.));
      vec4 atImage=texture(uFlowTex,vec3(base+figureShift,0.));
      float detail=clamp(3.6*abs(atImage.r-atImage.g)+.60*length(gradient),0.,1.);
      if(depthHolo){
        contour.y=smoothstep(.036+.024*broad,.109+.060*broad,length(vec2(miss.y,look.y*.65)));
      }else{
        contour=contourReplay(crown,gradient,miss.y,look.y,reliefZ,broad,footprint);
        contour.x*=(.54+.46*clearImage)*replayPlanes.y*inBeam;
      }
      contour.y*=(rainbow ? 1. : .65)*(1.-.48*broad);
      float beam=clearImage*smoothstep(.05,.94,imageOrder.x);
      if(depthHolo)microLight=filmResponse(mm,ripple,footprint,broad,miss.y,look.y,gradient,reliefZ,beam,detail)*\${Yr.micro};
      if(!uSharpHolo && uView==0){
        float path=smoothstep(.02,1.12,-figureZ);
        float warm=clamp((atImage.a-128./255.)*4.2+1.6*microLight.y,-1.,1.);
        vec3 tint=vec3(.79,.90,1.)+warm*vec3(.58,.04,-.49);
        float scatter=.48*atImage.r*(1.+1.35*microLight.x)+.52*nearLight.g;
        float transfer=depthHolo ? min(1.,uHoloGain*.32) : min(1.,uVolGain[slot]*abs(uRoomLamp.w)*uReplay*2.38);
        float front=(!depthHolo && uRoomLamp.w>0.) ? (uInvRot*uRoomLamp.xyz).z : Lmid.z;
        float travel=path*beam*transfer*smoothstep(.12,.52,front)*(1.-.87*contour.y);
        microLight.x+=.21*travel*(atImage.r-nearLight.g);
        microLight.y-=.046*travel*nearLight.g;
        insideLight=tint*gIncident.g*(.074*scatter*travel);
        if(!depthHolo)insideLight*=\${Zr.scatter};
        behindLoss=travel*.21*nearLight.b*min(1.,gIncident.g);
      }
    }
    if(depthHolo){
      vec3 distanceY=vec3(look.y)-vec3(\${Xr.center.join(\`,\`)});
      vec3 falloff=mix(vec3(\${Xr.narrow.join(\`,\`)}),vec3(\${Xr.wide.join(\`,\`)}),broad);
      vec3 apertureY=exp(-distanceY*distanceY*falloff);
      float facePeak=focusPlanes.y*focusPlanes.y*apertureY.y;
      replayPlanes.x*=(\${Xr.back[0]}+\${Xr.back[1]}*apertureY.x)*(1.-\${Xr.suppress}*facePeak);
      replayPlanes.z*=\${Xr.title[0]}+\${Xr.title[1]}*apertureY.z;
      float run=look.y*mix(\${Xr.rate[0].toFixed(1)},\${Xr.rate[1].toFixed(1)},broad);
      partSweep=\${Xr.part}*run*exp(-run*run);
      replayPlanes.x=min(replayPlanes.x,1.28*replayPlanes.y);
    }else{
      replayPlanes.x*=.34+.66*focusPlanes.x;
      replayPlanes.z*=.82+.18*focusPlanes.z;
    }
  }
  float gateCell=length(vec2((uInvRot*de1).x,(uInvRot*de2).x)*uCell);
  for (int s = 0; s < 32; s++) {
    if (s >= uSampleCount) break;
    vec2 o = uSamples[s];
    vec3 Lc = uInvRot * normalize(Lw + e1 * o.x + e2 * o.y);
    vec3 L = toLocal * Lc;
    vec2 w = V.xy + L.xy;
    vec2 og = o + (fract(jit + (uSampleCount == 9 ? vec2(float(s / 3), float(s % 3)) / 3.0 : vec2(0.0))) - 0.5) * uJitter;
    vec3 Lg = toLocal * (uInvRot * normalize(Lw + e1 * og.x + e2 * og.y));
    vec2 a = V.xy + Lg.xy - uW0;
    float diff = max(L.z, 0.0);
    vec3 acc = vec3(0.02), flare = vec3(0.);
    if ((uView > 0 && uView != 6 && (uView < 11 || uView == 13)) || uSeeThrough > 0.5) acc = vec3(0.0);
    vec2 subpixel=vec2(0.);
    if (uSharpHolo && uSampleCount==9 && texFoot>1.) {
      int k=(s*5+4)%9;
      subpixel=(float(k%3-1)*dUx+float(k/3-1)*dUy)*(smoothstep(1.,1.8,texFoot)/3.);
    }
    vec4 ov = vec4(0.);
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
      vec2 uv0 = printUv + shiftUv * uHasHolo[i], filmShift = vec2(0.);
      if(sharpLayer) uv0+=subpixel;
      if(prism && i==0 && uStudioOn && (uPattern.x!=1.||uPattern.y!=0.)){
        vec2 tile=patternRotation()*((uv0-.5)*uCardSize)/uCardSize/uPattern.x+.5;
        uv0=1.-abs(mod(tile,2.)-1.);
        filmShift=tile-uv0;
      }
      float dz = uDepth[i];
      vec2 uv = uv0 + dz * par;
      float flank=0.;
      float focusHolo=uDiffAccent[i]==1. ? focusPlanes.x : (i==uHoloPlane ? focusPlanes.y : focusPlanes.z);
      if(depthHolo && uDiffAccent[i]>.5) {
        float recordedZ=i==uHoloPlane ? localZ : dz;
        if(i==uHoloPlane){
          dz=figureZ;
          uv=uv0+figureShift;
        }else if(uDiffAccent[i]==1.){
          dz=1.62*dz-.94;
          vec2 shift=plateStep*dz;
          float knee=.5*(uLayerScale[i]-1.)-.025;
          if(knee>0. && abs(shift.x)>knee){
            float extra=abs(shift.x)-knee;
            shift.x=sign(shift.x)*(knee+extra/(1.+extra/.010));
          }
          uv=uv0+shift;
        }else{
          dz-=.30;
          uv=uv0+artStep*dz;
        }
        if(!uSharpHolo){
          float aperture=ray.x-centerRay.x;
          if(uSampleCount==9) {
            float strata=dot(o,vec2(1.,.33333));
            aperture=mix(aperture,strata,.80);
          }
          float defocus=1.-focusHolo;
          float farPlane=smoothstep(.34,.96,abs(recordedZ));
          float spread=abs(recordedZ)*(.81+.43*defocus)+softLight*(.12+.43*defocus);
          spread+=.13*defocus+.16*farPlane;
          if(i==uHoloPlane)spread=(abs(recordedZ)*(.88+.38*defocus)+softLight*(.034+.088*defocus))*(1.-.58*clearImage);
          else if(uDiffAccent[i]==3.)spread*=.54;
          else if(uDiffAccent[i]==1.)spread*=1.+.48*farPlane+.42*defocus;
          float radius=min(.14,gExtent);
          float pupil=clamp(aperture/max(.0001,gExtent),-1.,1.);
          float fan=pupil*(.77+.62*pupil*pupil);
          float halfWidth=radius*spread*uParallax/uCardSize.x;
          if(uDiffAccent[i]==1. && uKind[i]==0 && uDiffP[i].x>=0. && uDiffFlat[i]>.5){
            float n=float(uSampleCount);
            int slot=uSampleCount==9 ? 3*(s%3)+s/3 : s;
            float center=(2.*float(slot)+1.)/n-1.;
            float wide=min(\${Qr.limit},halfWidth);
            uv.x+=wide*center*(\${Qr.core}+\${Qr.wing}*center*center);
            flank=wide*\${Qr.offset}*(\${Qr.core}+3.*\${Qr.wing}*center*center)/(n*uLayerScale[i]);
          }else uv.x+=clamp(fan*halfWidth,-.013,.013);
        }
      } else if (i==uVolumePlane) {
        dz=figureZ;
        uv=uv0+figureShift;
        if(imageSpread>0.){
          vec2 rayOffset=(Lc.xy-(uInvRot*Lw).xy)*vec2(1.,-1.);
          uv+=clamp(rayOffset*imageSpread/uCardSize,vec2(-.0038),vec2(.0038));
        }
      } else if (uVolumePlane>=0 && role==0 && (uLayerVolume[i]>=3 || (i<uVolumePlane && uDiffSilver[i]>.5))) {
        bool behind=i<uVolumePlane;
        dz=behind ? 1.62*dz-.94 : dz-.30;
        uv=uv0+(behind ? plateStep : artStep)*dz;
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
        float rMm = abs(zmm) * angularScale * max(uCell.x, uCell.y);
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
        vec3 image = pow(fc.rgb, vec3(2.2)) * fc.a * gIncident * g * uFloat[i].z;
        acc += image;
        ov.rgb += image;
        opa += clamp(fc.a * g, 0.0, 1.0) * (1.0 - opa);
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
        float put = gc.a * 0.5;
        pig *= gIncident * diff + uAmbient;
        acc = mix(acc, pig, put);
        ov = vec4(mix(ov.rgb, pig, put), ov.a + put * (1.0 - ov.a));
        opa += put * (1.0 - opa);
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
          vec3 sL = starL * (gIncident * (0.35 + 0.65 * diff) + uAmbient + gIncident * (0.35 + 2.2 * tw));
          if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) sL = uView == 1 ? starL : vec3(0.1);
          else if (uView == 6 || uView == 11 || uView == 12) sL = vec3(0.0);
          acc = mix(acc, sL, sa);
          ov = vec4(mix(ov.rgb, sL, sa), ov.a + sa * (1.0 - ov.a));
          opa += sa * (1.0 - opa);
          continue;
        }
        vec3 inkL = mix(pow(area.rgb, vec3(2.2)), pow(ic.rgb, vec3(2.2)), ic.a);
        vec3 sheen = gIncident * 0.12 * lobe(w, 0.35, dW1, dW2);
        vec3 surfL = inkL * (gIncident * diff + uAmbient) + sheen;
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
      vec2 af = (uLayerVolume[i] >= 3 ? V0.xy + Lc.xy : w) - uW0 - vPix;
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
        if(flank*texWH.x>.08){
          vec4 r=textureLod(uColor,vec3(uv+vec2(flank,0.),sl),0.);
          vec4 l=textureLod(uColor,vec3(uv-vec2(flank,0.),sl),0.);
          float area=l.a+col.a+r.a;
          col.rgb=sqrt((l.a*l.rgb*l.rgb+col.a*col.rgb*col.rgb+r.a*r.rgb*r.rgb)/max(1e-6,area));
          col.a=area/3.;
        }
        if(i==uVolumePlane)col.rgb/=max(col.a,1./255.);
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
      if(i==imagePlane && uView==0)acc=acc*(1.-behindLoss)+insideLight;
      if (col.a < 0.004) continue;
      if((i==uVolumePlane || (depthHolo && i==uHoloPlane)) && uSeeThrough<.5 && opa>.999)
        acc*=1.-smoothstep(.92,.978,col.a);
      vec2 mb = uMatBSlice[i] >= 0 ? texture(uMatB, vec3(mUv, float(uMatBSlice[i]) + mSl)).rg : vec2(0.0);
      bool proc = uDiffP[i].x >= 0.0;
      vec4 matX = mat; vec2 mbX = mb; float wX = 0.0;
      bool partAA = depthHolo && i==uHoloPlane && uDiffAccent[i]==2. && !proc && !art && uDiffSpin[i]<.5;
      float keyX = dot(mat, vec4(1.0, 3.0, 9.0, 27.0)) + dot(mb, vec2(81.0, 243.0));
      if(partAA)keyX=dot(floor(mat.rgb*255.+.5),vec3(1.,256.,65536.));
      bool enlarge = partAA && texFoot < .76;
      bool sampleEdge = s == 0;
      if (s > 0) {
        vec2 gap=(mUv-aaCenter)*texWH;
        if (abs(keyX - texKey[i]) < 1e-3 && (!partAA || dot(gap,gap)<(enlarge ? .04 : .25))) {
          matX = texMX[i]; mbX = texBX[i]; wX = texWX[i];
          if(partAA)mat.ba=matX.ba;
        } else sampleEdge=enlarge;
      }
      if (sampleEdge && uTexAA == 1 && uMatBSlice[i] >= 0 && !proc && !art && uDiffSpin[i] < 0.5 && dTaps == 1 && ((int(mb.g * 255.0 + 0.5) >> 2) & 7) == 0) {
        vec2 cT = mUv * texWH;
        vec2 hT = vec2(0.5);
        vec2 kT = floor(cT + hT);
        vec2 wU = clamp((cT + hT - kT) / (2.0 * hT), 0.0, 1.0);
        ivec2 lim = ivec2(texWH) - 1;
        int la = int(ml + mSl + 0.5), lb = int(float(uMatBSlice[i]) + mSl + 0.5);
        float best = 0.0, second = 0.;
        vec2 energy=vec2(0.);
        for (int t = 0; t < 4; t++) {
          float wx = (t & 1) != 0 ? wU.x : 1.0 - wU.x;
          float wy = (t & 2) != 0 ? wU.y : 1.0 - wU.y;
          float wt = wx * wy;
          if (wt <= 0.0) continue;
          ivec2 q = clamp(ivec2(kT) - 1 + ivec2(t & 1, t >> 1), ivec2(0), lim);
          vec4 m2 = texelFetch(uMat, ivec3(q, la), 0);
          if(partAA) {
            energy+=wt*m2.ba;
            if(any(notEqual(m2.rg,mat.rg))) {
              float e=wt*m2.b;
              second+=e;
              if(e>best){best=e;matX.rg=m2.rg;}
            }
            continue;
          }
          vec2 b2 = texelFetch(uMatB, ivec3(q, lb), 0).rg;
          vec4 dm = abs(m2 - mat); vec2 db = abs(b2 - mb);
          if (max(max(max(dm.r, dm.g), max(dm.b, dm.a)), max(db.r, db.g)) < 0.002) continue;
          if (((int(b2.g * 255.0 + 0.5) >> 2) & 7) != 0) continue;
          wX += wt;
          if (wt > best) { best = wt; matX = m2; mbX = b2; }
        }
        if(partAA) {
          aaCenter=mUv;
          mat.ba=energy;
          matX.ba=energy;
          wX=second/max(energy.x,1e-7);
        }
        texMX[i] = matX; texBX[i] = mbX; texWX[i] = wX; texKey[i] = keyX;
      }
      vec3 ink = uDiffAccent[i] == 2. ? vec3(1.) : pow(col.rgb, vec3(2.2));
      float holo = art ? uArtHolo[i] : mix(mat.b, matX.b, wX);
      float foil = art ? 0.0 : mix(mat.a, matX.a, wX);
      float sheen = 0., line = 0.;
      if (engraved) {
        sheen = holo; foil = min(1., foil + holo); holo = 0.;
        float s = pow(max(ink.r, 1e-5), .4545);
        line = smoothstep(.19, .25, s)*(1. - smoothstep(.36, .6, s));
      }
      float mplex = uKind[i] == 0 ? 1.0 : pow(float(uFrames[i]), -uMultiplex);
      float under = holo * (1.0 - uOver);
      float over = holo * uOver;
      vec3 inkLit = ink * (gIncident * diff + uAmbient);
      if (printed && uMatBSlice[i] < 0 && !proc && col.a > .002) {
        vec3 pigment = screenedInk(ink,screenRGB,screenK,vintage ? .39 : paper ? .31 : .245);
        float diffuseInk = max(0.,L.z+dot(L.xy,inkTilt));
        inkLit = pigment * (gIncident*diffuseInk+uAmbient)*(1.+(paper ? .063 : .028)*fleck);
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
          inkLit += (1.-varnish)*shine*(gIncident*glare*lobe(wi,width,dW1,dW2)+inkRoom);
        }
      }
      if (mint) inkLit *= 1.+.027*fibre+.019*fine*filmNoise(mm*vec2(2.,6.));
      if (paper) inkLit *= 1.0 + tooth * (1.0 + .45*L.y);
      if (stock && !paper && !rainbow) inkLit *= 1.0 + .018*fibre;
      float ang = mat.r * PI;
      float dUm = mix(uPeriodMin, uPeriodMax, mat.g);
      bool spin = uDiffSpin[i] > 0.5 && !art;
      bool shapedPrism = shapedBase && i == 0;
      bool fan = fanBase && i == 0, tri = triBase && i == 0;
      bool mosaic = spin && uDiffFoil[i].x > 6.5;
      vec2 filmUv = filmAt(uv+filmShift, uFilmCut[i]);
      float filmTurn = uFilmCut[i].w + (prism && i==0 && uStudioOn ? uPattern.y : 0.);
      if (s == 0 && fan) {
        vec2 point;
        prismCell(filmUv,uDiffFoil[i],point,fanSize);
        fanRadius = length(point);
        float up = uDiffFoil[i].z > .5 ? -point.y : point.y;
        float nearArc = length(vec2(1.-abs(point.x),up+1.))-1.;
        float farArc = length(vec2(point.x,up+2.))-1.;
        fanEdge = min(1.-fanRadius,min(nearArc,farArc));
        float radial = fanRadius > .00001 ? atan(-point.y,point.x) : 0.;
        float pitch = 1. + .092*(fanRadius-.56) + .016*ripple.x;
        spinGA[i] = vec3(radial+.046*point.x+.012*ripple.y-filmTurn, \${pr.toFixed(7)}*pitch, 1.);
      }
      if (spin) {
        if (s == 0 && mosaic) {
          foilAt(uDiffFoil[i], filmUv/FILM_MM, max(1e-3, filmFoot/(FILM_MM*(uStudioOn ? max(.1,uPattern.x) : 1.))), spinGA[i], spinGB[i], foilDark);
          spinGA[i].x -= filmTurn; spinGB[i].x -= filmTurn;
        } else if (s == 0 && uDiffFoil[i].x > 5.5) {
          vec2 p = filmUv/FILM_MM, n, q, m;
          float e = max(1e-3, filmFoot/(FILM_MM*(uStudioOn ? max(.1,uPattern.x) : 1.))), near = triAt(p, triPoint, n);
          float other = clamp(.5-near/e, 0., .5);
          spinGA[i] = vec3(triGroove(triPoint,ripple.x), 1.-other); spinGA[i].x -= filmTurn;
          spinGB[i] = vec3(spinGA[i].xy, 0.);
          if (other > 0.) { triAt(p+n*(near+.02+.05*e), q, m); spinGB[i] = vec3(triGroove(q,ripple.x), other); spinGB[i].x -= filmTurn; }
        } else if (s == 0 && shapedPrism) {
          if (!fan) spinGA[i] = vec3(squareGroove(filmUv, uDiffFoil[i].y, ripple.x, filmFoot, roomFilm) - vec2(filmTurn, 0.), 1.);
          spinGB[i] = vec3(spinGA[i].xy, 0.);
        } else if (s == 0 && uSpinAA == 0) {
          float dc0;
          vec3 g0 = spinAt(filmUv, uDiffFoil[i], dc0);
          spinGA[i] = vec3(g0.x - filmTurn, g0.y, 1.); spinGB[i] = vec3(spinGA[i].xy, 0.);
        } else if (s == 0) {
          vec2 BS = uCardSize * FILM_PX;
          float dcA, dcT, edA, edT;
          vec3 nbA, nbT;
          vec3 gA = spinAtN(filmUv, uDiffFoil[i], dcA, nbA, edA);
          float pxB = max(length(dUx * BS), length(dUy * BS));
          bool core = dcA < 8.0 * pxB;
          int nTap = core ? 8 : 4;
          vec3 gB = gA, gC = gA;
          float nB = 0.0, nC = 0.0, nT = 1.0;
          for (int t = 0; t < 8; t++) {
            if (t >= nTap) break;
            vec2 o = t < 4 ? TAPS4[t] : vec2(-TAPS4[t - 4].y, TAPS4[t - 4].x) * 0.7;
            vec3 g = spinAtN(filmAt(uv + filmShift + o.x * dUx + o.y * dUy, uFilmCut[i]), uDiffFoil[i], dcT, nbT, edT);
            nT += 1.0;
            if (abs(g.z - gA.z) > 0.5) {
              if (nB < 0.5) gB = g;
              nB += 1.0;
              if (abs(floor(g.z / 32.0) - floor(gA.z / 32.0)) > 0.5) { if (nC < 0.5) gC = g; nC += 1.0; }
            }
          }
          float wR = clamp(0.5 - edA / max(pxB, 1e-4), 0.0, 0.5);
          float wC = nC / nT;
          if (core) spinGB[i] = vec3(gB.xy, nB / nT);
          else if (wC > wR) spinGB[i] = vec3(gC.xy, wC);
          else spinGB[i] = vec3(nbA.xy, wR);
          spinGA[i] = vec3(gA.xy, 1. - spinGB[i].z);
          spinGA[i].x -= filmTurn; spinGB[i].x -= filmTurn;
        }
        if (s==0 && roomFilm && shapedPrism) {
          spinGA[i].y *= 1. - \${Br.pitchSwing} * sin(2.*(spinGA[i].x+filmTurn));
          spinGB[i].y *= 1. - \${Br.pitchSwing} * sin(2.*(spinGB[i].x+filmTurn));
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
        ang = atan(-wd.y, wd.x) + (hash12(floor(uv * vec2(440.0, 440.0 * uImgAspect)) + vec2(101.0, 7.0)) - 0.5) * 0.012;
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
        if (mosaic) {
          if (spinGB[i].z > spinGA[i].z) { ang += spinGB[i].x-spinGA[i].x; dUm = spinGB[i].y*uPeriodScale; }
          holo *= step(.02,max(spinGA[i].z,spinGB[i].z));
        }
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
        vec3 sp = vec3(0.0), lampHere = vec3(0.0);
        vec2 wd = w - slope*(L.z+V.z);
        if (rainbow && uDiffAccent[i] > .5) wd.y += holoBend;
        vec2 mirrorRay=wd;
        if(depthHolo && uDiffAccent[i]>.5)wd.y=wd.y*(1.+.0037*stamp);
        if(depthHolo && (i==uHoloPlane || uDiffAccent[i]==1.)) {
          vec2 smoothRay=w-rainbowBow*(L.z+V.z)+vec2(0.,holoBend);
          wd=mix(smoothRay,wd,i==uHoloPlane ? \${Yr.slope} : \${Yr.backSlope});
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
            if (!roomFilm) {
              vec2 k = vec2(cos(ang),-sin(ang));
              float side = dot(wd,k)*dot(wd,vec2(-k.y,k.x))/max(.04,dot(wd,wd));
              directPitch *= 1.+(fanLight ? .59 : .62*smoothstep(.03,.085,gExtent))*side;
            }
            sg *= fanLight ? (outdoors() ? .95 : .57) : outdoors() ? 1.35 : mix(.78,1.9,smoothstep(.03,.075,gExtent))*mix(1.,.55,smoothstep(.15,.6,gExtent));
          } else if (mosaic) sg *= mix(1.,1.5,smoothstep(.03,.075,gExtent));
          if (spinGA[i].z > 0.) dif = spinGA[i].z * difCore(wd, ang, directPitch, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2);
          if (spinGB[i].z > 0.) dif += spinGB[i].z * difCore(wd, spinGB[i].x + (ang - spinGA[i].x), spinGB[i].y * uPeriodScale, sg, mat.b, (fl & 1) != 0, ink, (fl & 2) != 0, dW1, dW2);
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
        dif *= gIncident.g * uHoloGain * mplex;
        vec3 envD = vec3(0.0);
        if (uDiffEnv[i] > 0.5 && stype == 0) {
          if (s == 0 && holo > 0.02) {
            float eAng = proc ? ang : mat.r * PI + uAngleOffset;
            float eD = proc ? dUm : mix(uPeriodMin, uPeriodMax, mat.g) * uPeriodScale;
            float eSig = proc ? procSig : mix(0.02, 0.4, mb.r);
            if (spin) { eAng = ang; eD = dUm; }
            vec3 eAcc = vec3(0.0);
            float lod = uDiffWin[i] > 0. ? 3.5 : 2.5;
            bool threePitch = !spin && (proc ? uDiffP[i].w <= 0.0 : (int(mb.g * 255.0 + 0.5) & 1) != 0);
            vec3 pitchMix = threePitch ? max(uSynthInv * (proc && uDiffQ[i].w > 0.5 ? uDiffHex[i] : ink), 0.) : vec3(0.);
            pitchMix /= max(1e-6, pitchMix.x + pitchMix.y + pitchMix.z);
            for (int g = 0; g < 3; g++) {
              if (g == 2 && !threePitch) break;
              float wg = threePitch ? pitchMix[g] : spin ? (g == 0 ? spinGA[i].z : spinGB[i].z) : (g == 0 ? 1.0 - wX : wX);
              if (wg <= 0.0) continue;
              float a = g == 0 || threePitch ? eAng : (spin ? spinGB[i].x + (eAng - spinGA[i].x) : matX.r * PI + uAngleOffset);
              float dd = threePitch ? eD * (g == 0 ? 620./540. : g == 1 ? 1. : 460./540.) : g == 0 ? eD : (spin ? spinGB[i].y * uPeriodScale : mix(uPeriodMin, uPeriodMax, matX.g) * uPeriodScale);
              float sgE = g == 0 || spin || threePitch ? eSig : mix(0.02, 0.4, mbX.r);
              vec3 envView = V;
              if (shapedPrism) {
                envView.xy -= 1.52*slope;
                sgE *= fanLight ? .28 : .39;
              }
              eAcc += wg * envDiffract(envView, TBN, a, dd, sgE, uDiffWin[i], lod, roomFilm && shapedPrism);
            }
            envDifL[i] = eAcc;
          }
          float envK = uDiffEnv[i] > 1.5 ? 0.3 + 0.6 * uRoom : uRoom * HOLO_ENV_PER_ROOM;
          envD = envDifL[i] * 0.3386 * holo * 0.9 * envK * uHoloGain * mplex * uEnvDiffGain;
        }
        vec3 roomSilver = uDiffEnv[i] > 1.5 ? (0.3 + 0.6 * uRoom) * 0.9 * envFoil : silverRoom;
        float zeroD = uDiffSilver[i] > 0.5 ? pow(besselJ0(phaseFromEff(holo)), 2.0) : 1.0;
        if (mosaic) zeroD = mix(1., .5, min(1., spinGA[i].z + spinGB[i].z));
        if (stype == 0) {
          if (!stock) sp = gIncident * foil * glare * 1.2 * lobe(mirrorRay, 0.06, dW1, dW2) * (uDiffSilver[i] > 1.5 ? 1.0 : zeroD);
          else if (prism && foil > 0.) lampHere = uLightRGB * foil * prismLamp;
        }
        if (rainbow || (uFilmOn > 0.5 && uDiffSilver[i] > 1.5)) sp = vec3(0.0);
        vec3 filmD = (stype == 1 || stype == 3 || uFilmOn > 0.5 || rainbow) ? vec3(0.0) : (stock ? vec3(0.) : gIncident * 0.04 * lobe(w, 0.12, dW1, dW2) * glare) + vec3(0.01 * uRoom);
        float hideD = 1.0 - clamp(dot(dif, vec3(0.3333)) * 1.5, 0.0, 0.85);
        vec3 silverD = vec3(0.0);
        if (stype == 0 && (rainbow || uDiffSilver[i] > 1.5)) {
          silverD = gIncident * 0.055 * (1.0 - zeroD) * diff * hideD;
        } else if (stype == 0 && uDiffSilver[i] > 0.5) {
          silverD = (gIncident * (0.008 + 0.09 * (1.0 - zeroD)) * diff + roomSilver * zeroD) * foil * hideD;
        }
        vec2 cp;
        float csize;
        float facetGlint = 0.;
        if (mosaic) {
          vec2 part = vec2(spinGA[i].z,spinGB[i].z);
          float spread = smoothstep(.004,.085,gExtent), incidence = length(wd), lit = smoothstep(.10,.40,incidence);
          float angB = spinGB[i].x+(ang-spinGA[i].x), width = mix(.10,.30,spread);
          vec2 band = vec2(dot(wd,vec2(sin(ang),cos(ang))),dot(wd,vec2(sin(angB),cos(angB))))/max(.05,incidence);
          float core = dot(part,exp(-band*band/(width*width))), skirt = dot(part,exp(-band*band/.21));
          facetGlint = lit*core*core;
          vec3 base = mix(roomSilver,(.3+.6*uRoom)*.9*soft,.56);
          float sheen = glare*smoothstep(.43,2.55,dot(base,vec3(.2126,.7152,.0722))+min(2.4,.5*prismLamp));
          float colorWeight = 1.-.84*sheen, neutral = .63*spread*spread*spread;
          float tint = min(envD.r,min(envD.g,envD.b));
          envD = (envD-.4*tint)*mix(.46,.22,spread)*colorWeight;
          envD = mix(envD,vec3(dot(envD,vec3(.30,.56,.14))),max(neutral,.22));
          dif *= 3.*colorWeight;
          dif = mix(dif,vec3(dot(dif,vec3(.30,.56,.14))),max(.63*neutral,.12*spread));
          float over = max(dif.r,max(dif.g,dif.b));
          dif = mix(dif,vec3(over),mix(.82,.70,spread)*smoothstep(.9,3.4,over));
          silverD = (base*(zeroD+.18*sheen)*(.9+lit*(.3*skirt+.5*core)) +
                     gIncident*diff*(.024+lit*(.042*skirt+(.13+.62*neutral)*core))) * foil * foilDark;
          lampHere *= .5 + lit*(.6*skirt + .55*core);
        } else if (fan || tri || (uDiffFoil[i].x > 0.5 && prismCell(filmUv,uDiffFoil[i],cp,csize))) {
          if (tri) { cp = triPoint; csize = FILM_MM*\${Z.tri[1].toFixed(3)}; }
          if (shapedPrism) {
            float scale = uStudioOn ? max(.1,uPattern.x) : 1.;
            float px = max(.001,2.*filmFoot/((fan ? fanSize : csize)*scale));
            float radius = fan ? fanRadius : length(cp);
            float edge = fan ? fanEdge : 1.-max(abs(cp.x),abs(cp.y));
            float cover = smoothstep(0.,1.65*px,radius)*(tri ? 1. : smoothstep(-.62*px,.58*px,edge));
            float aa = min(.40,.43*px/max(radius,px));
            float spread = smoothstep(.004,.085,gExtent);
            float width = outdoors() ? .19 : fanLight ? mix(.080,.203,spread) : mix(.088,mix(.16,.42,smoothstep(.03,.09,gExtent)),spread)*mix(1.,.62,smoothstep(.15,.6,gExtent));
            float incidence = length(wd);
            float band = abs(dot(wd,vec2(sin(ang),cos(ang))))/max(.05,incidence);
            float core = exp(-band*band/(width*width+aa*aa))*width/sqrt(width*width+aa*aa);
            float skirt = exp(-band*band/.21);
            if (tri && spinGB[i].z > 0.) {
              float angB = spinGB[i].x+(ang-spinGA[i].x);
              band = abs(dot(wd,vec2(sin(angB),cos(angB))))/max(.05,incidence);
              core = mix(core,exp(-band*band/(width*width+aa*aa))*width/sqrt(width*width+aa*aa),spinGB[i].z);
              skirt = mix(skirt,exp(-band*band/.21),spinGB[i].z);
            }
            float lit = smoothstep(.10,.40,incidence)*cover;
            facetGlint = lit*core*core;
            vec3 base = mix(roomSilver,(.3+.6*uRoom)*.9*soft,.56);
            float reflected = dot(base,vec3(.2126,.7152,.0722)) + min(2.4, .5*prismLamp);
            float sheen = glare*smoothstep(.43,2.55,reflected);
            float colorWeight = (1.-.84*sheen)*cover;
            float neutral = fanLight ? .035+.71*spread*spread : .63*spread*spread*spread;
            float tint = min(envD.r,min(envD.g,envD.b));
            float roomGain = fanLight ? mix(.22,.086,spread) : mix(.51,.23,spread);
            envD = (envD-.77*tint)*roomGain*colorWeight;
            envD = mix(envD,vec3(dot(envD,vec3(.30,.56,.14))),neutral);
            dif *= (fanLight ? .54+2.22*core : .81+4.6*core)*colorWeight;
            dif = mix(dif,vec3(dot(dif,vec3(.30,.56,.14))),.63*neutral);
            if (!fanLight) {
              float over = max(dif.r,max(dif.g,dif.b));
              dif = mix(dif,vec3(over),mix(.82,.70,spread)*smoothstep(.9,3.4,over)*smoothstep(.12,.62,core));
            }
            float sky = outdoors() ? 1.1 : 0.;
            if (fanLight) {
              float shine = lit*(.76+.24*smoothstep(.0,.75,radius));
              float white = .067+.47*spread+.37*neutral;
              silverD = (base*(zeroD+.104+.18*sheen)*(.84+shine*(sky*skirt+.61*skirt+.36*core)) +
                         gIncident*diff*(.039+shine*(.064*skirt+white*core))) * foil;
            } else {
              silverD = (base*(zeroD+.055+.18*sheen)*(.88+lit*(sky*skirt+.56*skirt+.55*core)) +
                         gIncident*diff*(.024+lit*(.042*skirt+(.13+.62*neutral)*core))) * foil;
            }
            lampHere *= .5 + lit*(.6*skirt + .55*core);
          } else {
            vec2 response;
            vec3 fringe;
            if (uStudioOn) cp = vec2(cp.x*cos(filmTurn)+cp.y*sin(filmTurn), cp.y*cos(filmTurn)-cp.x*sin(filmTurn));
            squareFoilResponse(cp, wd, filmFoot * 2.0 / csize, response, fringe);
            float focused = 1.0 - smoothstep(0.005, 0.048, gExtent);
            facetGlint = response.y*response.y;
            silverD = (roomSilver * mix(0.8, 1.15, response.x) * zeroD +
              gIncident * diff * (0.05 * zeroD + response.y * 0.12)) * foil;
            silverD *= 1.0 + fringe * mix(0.35, 0.27, focused);
            lampHere *= .45 + .95*response.x;
          }
        }
        if (uDiffEnv[i] > 0.5) dif *= uDirectDiffGain;
        if (prism || rainbow) {
          float efficiency = 1. + .065*fibre + .055*ripple.y;
          if(depthHolo)efficiency*=1.+.070*stamp;
          if(depthHolo && (i==uHoloPlane || uDiffAccent[i]==1.))
            efficiency=mix(1.,efficiency,i==uHoloPlane ? \${Yr.efficiency} : \${Yr.backEfficiency});
          dif *= efficiency;
          envD *= efficiency;
          if (prism) {
            vec3 silverEnv = shapedPrism ? mix(envFoil,soft,.56) : envFoil;
            float peak = max(silverEnv.r,max(silverEnv.g,silverEnv.b));
            silverD *= (.88 + .08*fibre) / (1. + (shapedPrism ? .21 : .13)*peak);
          }
        }
        float roleLight = uDiffAccent[i];
        if (rainbow && roleLight > .5) {
          bool backdrop = roleLight == 1.;
          bool title = roleLight == 3.;
          float shine=focusHolo;
          if(!depthHolo){
            float arc = holoTilt + dot(uv-.5, vec2(.10,-.044));
            float phase = backdrop ? .076 : title ? -.045 : proc ? 0. : .27*(mat.g-.5)-.01;
            float distanceToPeak = arc-phase;
            shine=exp(-distanceToPeak*distanceToPeak*112.);
          }
          float replay=backdrop ? replayPlanes.x : (i==uHoloPlane ? replayPlanes.y : replayPlanes.z);
          float aimed=0.;
          if(depthHolo && !proc && !backdrop){
            aimed=directedReplay(mat.r,portraitRay);
            if(wX>0.)aimed=mix(aimed,directedReplay(matX.r,portraitRay),wX);
            if(i!=uHoloPlane)replay=max(replay,aimed);
            shine=max(shine,aimed);
          }
          float lift = backdrop ? .81+.23*shine : title ? .97+.32*shine : .83+.29*shine;
          if(depthHolo){
            float primary=max(dif.r,max(dif.g,dif.b));
            float other=max(envD.r,max(envD.g,envD.b));
            envD*=(.83+.48*(1.-focusHolo))/(1.+.9*other+.56*primary);
          }
          vec3 spectrum = dif+envD;
          float peak = min(1.45, max(spectrum.r,max(spectrum.g,spectrum.b)));
          float pearl = .012 + (title ? .16 : backdrop ? .036 : .063)*shine*shine;
          if(i==uHoloPlane)pearl*=1.-.56*clearImage;
          vec3 accent = vec3(.82,.96,1.) * pearl;
          float letter=0.;
          if (roleLight == 2. || (title && !proc)) {
            float glyph = title ? col.r : 1. - max(col.r,max(col.g,col.b));
            if (glyph > .01) {
              letter=glyph;
              float offset = holoTilt - (mat.r-.5)*PI*.45;
              float glint = glyph*exp(-offset*offset*1650.);
              lift += .32*glint;
              accent += vec3(.72,.88,1.)*.22*glint;
            }
          }
          if(depthHolo && i==uHoloPlane && !proc && !backdrop){
            float period=mix(uPeriodMin,uPeriodMax,mix(mat.g,matX.g,wX));
            float band=clamp((707.1*period-\${Xr.neutral.toFixed(1)})/\${Xr.range.toFixed(1)},-1.,1.);
            float autoPart=replayPlanes.y*(1.+partSweep*band);
            replay=max(aimed,mix(autoPart,replayPlanes.z,letter));
          }
          float lightField=envelope;
          if(depthHolo){
            float clarity=focusHolo;
            float zBlur=uDepth[i];
            float veil=.042+.054*softLight+(1.-clarity)*(.13+.14*softLight)+.044*abs(zBlur);
            veil+=.18*(1.-field);
            veil+=.26*scatterReturn;
            if(i==uHoloPlane)veil*=1.-.68*clearImage;
            veil=min(.91,veil+.023);
            veil*=.69-.25*letter;
            spectrum=mix(spectrum,vec3(dot(spectrum,vec3(.213,.715,.072))),veil);
            float response=smoothstep(.018,.40,peak);
            lightField=fieldGain*replay*mix(.42+.48*field,1.,response);
            lightField/=1.+.14*peak;
            if(i==uHoloPlane){
              lightField*=1.+(.24+.30*surfaceWash)*(1.-smoothstep(.24,.86,field))*(1.-letter);
              lightField*=1.+.075*clearImage;
            }
            silverD*=.046+min(.086,.19*replay)+.51*field*min(1.,replay*1.45);
          }
          if(depthHolo){
            spectrum=displayReplay(spectrum,softLight,backdrop);
            if(backdrop)lightField*=.58+.21*shine;
          }
          dif = lightField * (lift*spectrum + peak*accent);
          if(depthHolo)dif+=replay*envD*(1.-surfaceWash)*(.010+.15*field);
          if(depthHolo && i==uHoloPlane){
            float colorSide=clamp((spectrum.r-spectrum.b)/max(.02,max(spectrum.r,max(spectrum.g,spectrum.b))),-1.,1.);
            float gain=max(imageOrder.x+imageOrder.y*colorSide,aimed*(.65+.75*aimed));
            gain=mix(1.,gain,max(.18*(1.-letter),min(1.,aimed)));
            dif*=imageGain(dif,gain,holo);
            dif=throughFilm(dif,holo,microLight);
            dif=fadeReplay(dif,contour.y*(1.-clamp(aimed,0.,1.)));
          }
          if(depthHolo){
            float crest=max(dif.r,max(dif.g,dif.b));
            dif/=1.+.095*max(0.,crest-1.);
          }
          envD = vec3(0.);
        }
        if(uVolumePlane>=0 && i<uVolumePlane){
          vec3 backLight=(dif+envD)*replayPlanes.x;
          float strength=max(backLight.r,max(backLight.g,backLight.b));
          backLight/=(1.+.23*strength);
          float neutral=dot(backLight,vec3(.213,.715,.072));
          dif=mix(vec3(neutral),backLight,smoothstep(.006,.19,replayPlanes.x));
          envD=vec3(0.);
          if(rainbow)silverD*=.12+.82*replayPlanes.x;
          else silverD=mix(foil*roomSilver*.48,silverD,min(1.,replayPlanes.x));
        }
        if(depthHolo){
          float grooves=(1.-zeroD)*(uDiffAccent[i]==1. ? .12 : 1.);
          silverD+=metalReturn+gIncident*diff*scatterReturn*grooves*.48;
        }
        vec3 replayLight=dif+envD;
        if (prism && i==0 && uView==0) {
          float focus=1.-smoothstep(.125,.5,gExtent);
          vec3 beam=replayLight;
          replayLight=foilReturn(beam,.20,focus*(mosaic ? .61 : 1.));
          vec3 flash=gIncident*diff*foil*facetGlint*focus*(mosaic ? .29 : .58);
          float blue=clamp((beam.b-max(beam.r,beam.g))/max(.001,beam.b),0.,1.);
          if(silverEdges){
            float separation=mix(.47,1.,smoothstep(.16,.54,length(centerRay)));
            float flank=focus*separation*(1.-smoothstep(.58,.945,facetGlint));
            replayLight=mix(replayLight,beam,flank*(.94-.48*blue));
            flash*=1.-.79*flank;
          }
          if(roomPrism){
            float weight=focus*facetWeight;
            float peak=clamp(facetGlint,0.,1.);
            vec3 fringe=replayLight+(.80*replayLight+.77*max(beam,vec3(0.)))*(1.-.33*blue);
            vec3 reflected=mix(fringe,.86*replayLight,smoothstep(.03,.62,peak));
            replayLight=mix(replayLight,reflected,weight);
            silverD*=1.-.10*weight;
            float projected=abs(dot(wd,vec2(cos(ang),-sin(ang))));
            float offset=(projected-\${Br.alignment.toFixed(8)})/\${Br.spread};
            float glint=peak*peak*(3.4+9.*peak*exp(-offset*offset));
            flash+=gIncident*diff*foil*weight*peak*(2.53+3.35*peak+glint);
          }
          vec3 dye=uDiffTint[i].rgb;
          float clear=.31*smoothstep(.12,.54,max(dye.r,max(dye.g,dye.b))-min(dye.r,min(dye.g,dye.b)));
          silverD+=flash*(1.-clear);
          filmD+=flash*clear;
        }
        vec3 surfD = replayLight + sp + filmD + silverD;
        if(rainbow){
          float recorded=(i==uHoloPlane || uDiffAccent[i]==3.) ? 1. : 0.;
          float extinction=depthHolo ? 1.+2.1*field : 1.;
          vec3 backingLight=depthHolo ? ground*(1.-.62*recorded*field) : ground;
          surfD+=groundThroughFilm(backingLight,extinction*(dif+envD));
        }
        if (uView == 6) surfD = dif + envD;
        else if (uView == 11) surfD = vec3(dot(dif + envD, vec3(0.2126, 0.7152, 0.0722)));
        else if (uView == 12) surfD = sp;
        if (uView == 0) {
          if (uDiffEnv[i] > 1.5) surfD = prismFilm(surfD,filmD,uDiffTint[i].rgb,replayLight,uDiffTint[i].w);
          else surfD *= uDiffTint[i].rgb;
          if (prism) {
            vec3 t = uDiffTint[i].rgb;
            gFilmTint = lampTint(t);
            lampHere *= gFilmTint*(1. + .12*prismLamp*(1. - min(t.r, min(t.g, t.b))));
          }
          flare = mix(flare, lampHere, smoothstep(0., .97, col.a));
        }
        surfD *= 1.0 - blackDot * 0.92 * uHasHolo[i];
        acc = mix(acc, surfD, col.a);
        opa += col.a * (1.0 - opa);
        continue;
      }
      if (uLayerVolume[i] > 0) {
        vec3 L0 = vec3(0.0, 0.70710678, 0.70710678);
        vec3 Lr = uRoomLamp.w > 0.0 ? toLocal * (uInvRot * uRoomLamp.xyz) : L;
        vec3 Hn = normalize(Lr + V);
        float bc = braggShift(max(dot(Lr, Hn), 0.0)) / braggShift(max(dot(L0, Hn), 0.0));
        float aIll = acos(clamp(dot(Lr, L0), -1.0, 1.0));
        float sIll = uLayerVolume[i] == 2 ? 0.55 : 0.45;
        float bIll = exp(-aIll * aIll / (sIll * sIll));
        vec3 img;
        vec3 diffuseRecord=ink;
        if (uLayerVolume[i] >= 3) {
          vec2 off = vec2(Lr.x, dot(Lr,vec3(0.,.70710678,-.70710678)));
          if(outdoors())off*=.72;
          vec2 detune = off/vec2(.55,.40);
          float rise = abs(V.y+Lr.y-uW0.y)*(outdoors() ? .47 : .586), rimW = .026+.30*gExtent;
          bIll = exp(-dot(detune,detune))*mix(VOLUME_FAINT,uReplay,1.-smoothstep(VOLUME_WINDOW-rimW,VOLUME_WINDOW+rimW,rise))*smoothstep(.12,.52,Lr.z);
          vec2 reliefDir=i==uVolumePlane ? volumeSlope : vec2(0.);
          float scan = off.y+.052*(vUv.y-.5)+.022*(vUv.x-.5)+.016*reliefDir.y;
          vec3 channels = exp(-pow(abs((scan-vec3(.007,-.044,.024))/vec3(.19,.29,.21)),vec3(2.)));
          if (uLayerVolume[i] == 3 || uLayerVolume[i] >= 5) {
            vec3 q = max(uVolInv*ink,0.);
            if(i==uVolumePlane)q*=vec3(1.+imageOrder.y,1.,1.-imageOrder.y);
            float shift = mix(1.,bc,.58);
            img = q.x*specBlur(uVolLam.x*shift,uVolBW) + q.y*specBlur(uVolLam.y*shift,uVolBW) + q.z*specBlur(uVolLam.z*shift,uVolBW);
            vec3 qWhite = max(uVolInv*vec3(1.),0.), luma3 = vec3(.213,.715,.072);
            vec3 white = max(qWhite.x*specBlur(uVolLam.x,uVolBW) + qWhite.y*specBlur(uVolLam.y,uVolBW) + qWhite.z*specBlur(uVolLam.z,uVolBW), vec3(.02));
            img *= mix(vec3(1.), clamp(uLightRGB*dot(white,luma3)/(white*max(.02,dot(uLightRGB,luma3))), .4, 2.2), .7);
            img = (i==uVolumePlane ? img : mix(img,ink,.2))*channels;
            float bias=off.x+.18*(vUv.y-.5)-.31*(vUv.x-.5)+dot(reliefDir,vec2(.035,.018));
            float glint = exp(-bias*bias/(.043*.043));
            img *= (.83+.42*glint)*pow(max(ink,vec3(.001)),vec3(.17));
            if (uLayerVolume[i] == 6) {
              float t=clamp((.35-af.x)/.67,0.,1.);
              float openT=t*t*(3.-2.*t);
              float path = abs(uv.x-.5+.019*reliefDir.x) + .085*(uv.y-.5) + .07*pow(abs(uv.y-.5),2.)+.011*reliefDir.y;
              float d = path - mix(-.09,.64,openT);
              float halfWidth = role==0 && uKind[i]==0 ? gateCell*(.73*6./.67)*t*(1.-t) : 0.;
              float b=inversesqrt(1.+50.*halfWidth*halfWidth);
              float band = b*exp(-d*d*75.*b*b);
              float line = gateLine(d,halfWidth);
              vec3 spectral = specBlur(548.+108.*clamp(d*10.*b*b,-1.,1.),48.);
              float value = dot(ink,vec3(.26,.61,.13));
              float coat=smoothstep(.006,.24,value);
              if(i==uVolumePlane)coat*=mix(.38,1.,smoothstep(.05,.58,value));
              img *= mix(.70,1.07,1.-smoothstep(-.06,.06,d)) + .46*band;
              img += coat*channels*(.40*line + .60*band*spectral);
            }
            if (uLayerVolume[i] == 5) {
              float ridge = (abs(uv.x-.5) - .36*maskOpen + .09*(uv.y-.5))/.033;
              img *= .88 + .82*exp(-ridge*ridge);
              img = mix(img,vec3(1.,.53,.07),maskEdge);
            }
          } else {
            float red = uDuoSlice>=0 && i==uVolumePlane ?
              smoothstep(0.,1.,texture(uDepthTex,vec3(uv,float(uDuoSlice))).r/max(col.a,1./255.)) :
              smoothstep(.035,.32,col.r-.68*col.g-.32*col.b);
            if(i==uVolumePlane)channels.rg*=vec2(1.+imageOrder.y,1.-imageOrder.y);
            vec2 axis = (off.x + .08*(vUv.x-.5) - vec2(-.11,.11))/.37;
            vec2 response = exp(-axis*axis);
            float intensity = max(max(ink.r,ink.g),ink.b);
            float tone = dot(ink,vec3(.28,.57,.15));
            float density = intensity*(.17+.83*sqrt(tone));
            vec3 greenBand=vec3(.009,.95,.038), redBand=vec3(1.,.009,.003);
            if(uVolumePlane>=0){
              if(i==uVolumePlane){
                float warm=smoothstep(-1.,1.,3.4*imageOrder.y+2.1*scan);
                greenBand=mix(vec3(.007,.80,.14),vec3(.042,.94,.035),warm)+volumeShine*vec3(.073,.006,.050);
                redBand=mix(vec3(.928,.010,.040),vec3(.99,.038,.012),warm)+volumeShine*vec3(.005,.034,.016);
                density*=.90;
              }else{
                greenBand=vec3(.012,.89,.083);
                redBand=vec3(.98,.012,.015);
                if(i<uVolumePlane)density*=1.+1.1*(1.-smoothstep(.5,1.2,uVolGain[i]));
                else density*=1.08+.45*focusPlanes.z*focusPlanes.z;
              }
            }
            vec2 coverage=vec2(1.-red,red);
            if(uDuoSlice>=0 && i==uVolumePlane)coverage*=coverage;
            img = density * (greenBand*channels.g*response.y*coverage.x+redBand*channels.r*response.x*coverage.y);
            diffuseRecord=density*(vec3(.02,.87,.073)*coverage.x+vec3(.96,.023,.022)*coverage.y);
          }
        } else if (uLayerVolume[i] == 1) {
          vec3 q = uVolWide[i] > 0.5 ? ink * uVolWhite : max(uVolInv * ink, 0.0);
          img = q.x * specBlur(uVolLam.x * bc, uVolBW) + q.y * specBlur(uVolLam.y * bc, uVolBW) + q.z * specBlur(uVolLam.z * bc, uVolBW);
        } else {
          img = dot(ink, vec3(0.2126, 0.7152, 0.0722)) * specBlur(uDcgNm[i] * bc, uDcgBW) * uDcgNorm[i];
        }
        float vgr = uVolumePlane>=0 && uLayerVolume[i]>=3 ? 1.+\${Zr.grain}*uVolGrain[i]*emulsion
          : 1.0 + uVolGrain[i] * grainFade * (hash12(floor(uv * vec2(550.0, 550.0 * uImgAspect)) + vec2(31.0, 57.0)) - 0.5) * 2.0;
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
            float alignment=dot(Lr,vec3(0.,.7071068,.7071068));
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
        bIll *= abs(uRoomLamp.w);
        float volumePower = uRoomLamp.w > 0. ? uLightRGB.g : gIncident.g;
        vec3 volLight = img * bIll * volumePower * uVolGain[i] * holo * mplex * vgr;
        vec3 vhaze = (0.6 * specBlur(455.0, 60.0) + 0.25 * specBlur(540.0, 80.0) + 0.15 * specBlur(620.0, 80.0)) * gIncident.g * uVolHaze[i] * diff * holo;
        if(uVolumePlane>=0 && uLayerVolume[i]>=3){
          float replay=i<uVolumePlane ? replayPlanes.x : (i==uVolumePlane ? replayPlanes.y : replayPlanes.z);
          float scatter=dot(volLight,vec3(.213,.715,.072));
          float record=max(ink.r,max(ink.g,ink.b));
          float gain=i==uVolumePlane ? imageGain(volLight,imageOrder.x,record) : 1.;
          volLight=mix(vec3(scatter),volLight,smoothstep(.008,.18,replay))*(.009+.991*replay*gain);
          float acceptance=max(0.,V.z)*exp(-5.*dot(V.xy,V.xy));
          float meanRecord=dot(diffuseRecord,vec3(.213,.715,.072));
          volLight+=uAmbient*mix(vec3(meanRecord),diffuseRecord,.78)*(\${Zr.diffuse}*acceptance*uVolGain[i]*holo);
          vhaze*=.24+.76*min(1.,replay);
          if(i==uVolumePlane){
            float density=dot(ink,vec3(.213,.715,.072));
            float lightTone=smoothstep(.022,.48,density);
            volLight*=1.+clearImage*mix(-.085,.125,lightTone)+innerGleam*(.23+.48*lightTone);
            vhaze*=1.-.76*clearImage;
            volLight*=1.+.14*contour.x*lightTone;
            volLight*=1.-.42*contour.y;
            vhaze*=1.-.62*contour.y;
          }
        }
        volLight += vhaze;
        vec3 filmR = rainbow ? vec3(0.) : ((stock ? vec3(0.) : gIncident * 0.04 * lobe(w, 0.1, dW1, dW2) * glare) + vec3((uLayerVolume[i] >= 3 ? .005 : .02) * uRoom)) * col.a;
        if (uView == 6 || uView == 11 || uView == 12) opa += col.a * (1.0 - opa);
        if (uView == 6) { acc = mix(acc, volLight, col.a); continue; }
        if (uView == 11) { acc = mix(acc, vec3(dot(volLight, vec3(0.2126, 0.7152, 0.0722))), col.a); continue; }
        if (uView == 12) { acc = mix(acc, filmR, col.a); continue; }
        float hide = mix(0.12, 1.0, uVolOpaque[i]) * col.a;
        if(rainbow)filmR=hide*groundThroughFilm(ground,volLight+inkLit*(1.-holo));
        acc = acc * (1.0 - hide) + volLight * col.a + filmR + inkLit * (1.0 - holo) * col.a;
        flare *= 1. - hide;
        opa += hide * (1.0 - opa);
        continue;
      }
      vec3 diffr = vec3(0.);
      if (holo > 0.) diffr = (grating(w, ang, dUm, dW1, dW2) + uCross * grating(w, ang + PI * 0.5, dUm * 0.9, dW1, dW2)) * gIncident.g * uHoloGain * mplex;
      float keep = (1.0 - uDark) * (1.0 - uDark);
      vec3 silver = (gIncident * 0.25 * diff + vec3(uRoom * 0.9)) * keep;
      vec3 holBase = gIncident * 0.35 * lobe(w, 0.035, dW1, dW2) * glare + silver;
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
      vec3 envF = !stock && fr > 0.0 && uEnvOn > 0.5 ? envMirror(Rroom, max(0.3 + 4.0 * fr, swingLod)) : envFoil;
      if (stock) fr = 0.;
      vec3 fo = stock ? gIncident*.03*diff + (.3+.6*uRoom)*envFoil :
        gIncident * (((1.5 * 0.0016 / (coreW * coreW)) * lobe(wF, coreW, dW1*axis, dW2*axis) + (0.45 * 0.0196 / (tailW * tailW)) * lobe(wF, tailW, dW1*axis, dW2*axis)) * glare +
        0.03 * diff) + (0.3 + 0.6 * uRoom) * envF;
      if (metal) {
        if (angel) fo = .87*fo + .10*(gIncident*diff+uAmbient);
        fo *= (1. + .048*fibre) * (gold ? vec3(1.06,.94,.79) : vec3(.95,.99,1.055));
      }
      vec3 lampHere = vec3(0.);
      if (stock && foil > 0.) {
        vec3 film = metal ? ink*(gold ? vec3(1.06,.94,.79) : vec3(.95,.99,1.055)) : ink;
        lampHere = uFoilRough[i] > 0. ? uLightRGB*foil*max(film, vec3(0.))*2.4*foilLamp.y/(foilLamp.y + 2.) :
          uLightRGB*foil*max(pow(max(film, vec3(0.)), vec3(.6)), vec3(metal ? .035 : 0.))*foilLamp.x*(metal ? 1. : .09);
        if (line > 0.) lampHere = mix(lampHere, uLightRGB*lineLamp*(gold ? vec3(1., .74, .27) : vec3(.93, .96, 1.)), line);
      }
      vec3 glim = vec3(0.);
      if (sheen > .004 && uView == 0) {
        float yy = (vUv.y-.5)*uCardSize.y*1000.;
        vec3 beam = grooveLight(w, V, 1.5708+.12*ripple.y, .84*(1.+.17*sin(.13*yy+.9*ripple.x)+.05*ripple.y), .3, .001);
        glim = .55*sheen*beam*(gold ? vec3(1., .86, .62) : vec3(1.));
      }
      vec3 foTint = mix(ink, vec3(1.0), (gold ? .63 : .45) * smoothstep(0.6, 1.8, dot(fo, vec3(0.2126, 0.7152, 0.0722))));
      float lum = dot(ink, vec3(0.2126, 0.7152, 0.0722));
      float overPrint = keep;
      vec3 overLight = diffr * mix(1.0, 0.15 + 1.1 * sqrt(lum), uDark);
      vec3 film = (gIncident * 0.05 * lobe(w, 0.15, dW1, dW2) * glare + vec3(0.01 * uRoom)) * holo * uDark;
      vec3 underRes = (holBase * (1.0 - s) + diffr) * ink;
      vec3 overRes = inkLit * overPrint * (1.0 - s) + overLight;
      float plain = max(1.0 - holo - foil, 0.0);
      vec3 surf = inkLit * plain + underRes * under + overRes * over + fo * foil * foTint + glim + film;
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
        surf += max(tint, 0.0) * (gIncident * 8.0 * lobe(w, 0.3, dW1, dW2) + vec3(uRoom * 4.0)) * uIrid * over;
      }
      surf *= 1.0 - blackDot * 0.92 * uHasHolo[i];
      if (uView == 6) surf = diffr * holo;
      else if (uView == 11) surf = vec3(dot(diffr * holo, vec3(0.2126, 0.7152, 0.0722)));
      else if (uView == 12) {
        float frV = uFoilRough[i], cwV = mix(0.04, 0.12, frV), twV = mix(0.14, 0.25, frV);
        surf = gIncident * (0.35 * lobe(w, 0.035, dW1, dW2) * under + ((1.5 * 0.0016 / (cwV * cwV)) * lobe(wF, cwV, dW1, dW2) + (0.45 * 0.0196 / (twV * twV)) * lobe(wF, twV, dW1, dW2)) * foil);
      }
      float cover = col.a;
      if (prism && i == uPrintLayer && col.a < 1.) {
        vec3 transmission = mix(.075 + .925*ink, .02 + .98*ink, glass);
        acc *= mix(vec3(1.),transmission,smoothstep(.08,.62,col.a));
        if (glass > 0.) {
          cover *= 1. - .8*glass;
          flare *= mix(vec3(1.), pow(transmission, vec3(.6)), glass);
        }
      }
      acc = mix(acc, surf, cover);
      ov *= 1. - min(1., cover/(uWhiteBase ? 1. : .62));
      flare = mix(flare, lampHere, smoothstep(0., .97, cover));
      opa += col.a * (1.0 - opa);
    }
    if (uScratch > 0.0 && scr.x > 0.0 && (uView == 0 || uView == 6)) {
      float along = dot(w, scr.yz);
      float resinAge = uStudioOn && uFinish.x==3 ? uAge : 0.;
      acc += scr.x * uScratch * (gIncident * (1.5+1.1*resinAge) * exp(-along * along / 0.0009) * smoothstep(0.0, 0.4, length(w)) + vec3(uRoom * 0.05*(1.-resinAge)));
    }
    if (uFilmOn > 0.5 && uView == 0) {
      vec3 Vf = toFilm * V0, Lf = toFilm * Lc;
      vec2 wf = Vf.xy + Lf.xy;
      vec2 fW1 = (toFilm * (uInvRot * de1)).xy * uCell.x, fW2 = (toFilm * (uInvRot * de2)).xy * uCell.y;
      float frF = (1.-.38*haze)*uFilmGain * (0.04 + 0.96 * pow(1.0 - clamp(Vf.z, 0.0, 1.0), 5.0));
      vec3 Rf = uRoomRot * reflect(-V0, transpose(toFilm)[2]);
      vec3 envF = uEnvOn > 0.5 ? envMirror(Rf, 0.3) : vec3(uNoGlare > 0.5 || stock ? min(roomEnv(Rf), 0.6) : roomEnv(Rf));
      acc += frF * ((stock ? vec3(0.) : gIncident * 4.0 * lobe(wf, 0.06, fW1, fW2) * glare) + uRoom * HOLO_ENV_PER_ROOM * envF);
    }
    float coat = varnish;
    if (coat > 0.004 && uView == 0) {
      float fr = coat * (0.04 + 0.96 * pow(1.0 - clamp(V.z, 0.0, 1.0), 5.0));
      if (clearStock) {
        float edge = pow(1.-clamp(dot(V,nFoil),0.,1.),5.);
        acc += coat*(.04+.96*edge) * (.3+.6*uRoom) * envFoil;
      } else if (stock) {
        acc += fr * (.3+.6*uRoom) * envFoil;
      } else {
        vec2 wc = w - (.52*bend+.13*textureTilt+.46*inkEdge)*(V.z+L.z);
        float width = length(vec2(.06*(1.+.14*fleck+1.3*haze), swing));
        acc += fr * (gIncident * 4.0 * (.0036/(width*width))*lobe(wc,width,dW1,dW2) * glare + (0.3 + 0.6 * uRoom) * envFoil);
      }
    }
    sum += acc;
    gOver += ov;
    flareSum += flare;
    opaSum += opa;
    if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) break;
  }
  if (uView > 0 && uView != 6 && (uView < 11 || uView == 13)) {
    outColor = vec4(pow(sum, vec3(1.0 / 2.2)), 1.0);
    return;
  }
  vec3 c = (sum * uLit + emitSum) / float(uSampleCount);
  gFlare = flareSum/float(uSampleCount);
  gOver /= float(uSampleCount); gEmit = emitSum/float(uSampleCount);
  float inked = opaSum/float(uSampleCount);
  gBare = min(1., (1. - inked)/(1. - uTint));
  if(stock && uStudioOn){
    float cover=inked;
    c=finishPrint(c,printUv,mm,V,toLocal*(uInvRot*Lw),envFoil,bend,footprint,lens,cover);
    opaSum=cover*float(uSampleCount);
  }
  if(silverEdges && prismLamp>0. && uView==0 && uFilmOn<.5 && varnish<.004 && !(uStudioOn && uFinish.x==3)){
    float across=.185*smoothstep(.55,1.62,prismLamp)*prismLamp;
    topLamp=max(topLamp,across/(1.+.38*across));
  }
  gFlare = max(gFlare, uLightRGB*topLamp*gTop);
  c+=surfaceReturn*gTop*uLit;
  if(uRubbing && uView==0){
    float brushed=texture(uRub,vUv).r;
    float chips=filmNoise(mm*vec2(5.7,9.2));
    float edgeMask=4.*brushed*(1.-brushed);
    float split=brushed+chips*.38*edgeMask;
    float cut=smoothstep(.19,.84,split);
    float textureK=.68+.11*filmNoise(mm*vec2(2.,9.))+.08*filmNoise(mm*6.);
    vec3 silver=vec3(.88,.91,.95)*(.77+.25*(textureK-.68))*(.10+.55*(envFoil+25.*glare*uLightRGB*lampGlow(wEven,Reven,.42))+.13*gIncident)*uLit;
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
      vec3 light=uAmbient+gIncident*(.18+.72*max(0.,Lw.z));
      coating=(pow(mark.rgb,vec3(2.2))*light*(1.19+.052*chips)+.044*envFoil+.022*textureK)*uLit;
    }
    float flake=edgeMask*smoothstep(.24,.54,chips)*fine;
    vec2 lip=vec2(dFdx(split),dFdy(split));
    float relief=clamp(dot(lip,Lw.xy)*2.4,-.38,.48);
    coating*=max(.26,1.+debris*(.68*chips-.18+relief));
    coating+=flake*(.26+.38*max(0.,relief))*silver;
    remaining=mix(remaining,min(1.,remaining*1.85),flake);
    c=mix(c,coating,remaining);
    gFlare*=1.-remaining;
    opaSum=mix(opaSum,float(uSampleCount),remaining);
  }
  if (uAge > 0. && stock && uView == 0) {
    float gray = dot(c,vec3(.213,.715,.072));
    bool pulp=paper||uStock==17||uStock==20;
    float exposed=pulp?1.36:metal||uStock==15||uStock==16?.61:clearStock?.26:1.;
    c = mix(c,vec3(gray),uAge*(pulp ? .16 : .075));
    c *= 1.-uAge*vec3(.008,.044,.12)*exposed;
    vec3 scuff = (rainbow || metal ? vec3(.90,.60,.17) : vec3(.78,.68,.5))*(uAmbient + .64*gIncident*max(Lw.z,0.))*uLit;
    bool resin=uStudioOn&&uFinish.x==3;
    float loss=worn*(clearStock ? .12 : rainbow ? .86 : .58);
    if(resin)loss*=.38;
    else if(pulp){
      float fiber=filmNoise(mm*vec2(3.,.64));
      loss=worn*clamp(.79+.31*fiber,0.,1.);
      scuff*=1.13+.18*fiber;
    }else if(metal||uStock==15||uStock==16){
      loss=worn*(.14+.84*smoothstep(-.26,.39,filmNoise(mm*4.)));
    }
    c=mix(c,scuff,loss);
    gFlare*=1.-smoothstep(0.,.5,loss);
  }
  gFlare *= uLit*smoothstep(.02, .3, uLit);
  if(uGallery.w>.5 && uSeeThrough<.5){
    vec3 radiance=max(vec3(0.),(c+gFlare)*uExposure);
    vec3 response=radiance/(1.+radiance);
    vec2 radial=vec2(vUv.x-.5,.5-vUv.y)*2.;
    vec3 change=radial.x*dFdx(response)+radial.y*dFdy(response);
    float weight=min(1.,dot(radial,radial))*smoothstep(.40,.76,max(response.r,max(response.g,response.b)));
    c+=weight*clamp(vec3(.17,0.,-.17)*change,vec3(-.06),vec3(.06));
  }
  const mat3 p3 = mat3(0.8224621, 0.0331941, 0.0170827, 0.177538, 0.9668058, 0.0723974, 0.0, 0.0, 0.9105199);
  if (uOutP3 == 1 || uOutP3 == 3) {
    c = p3 * c; gFlare = p3 * gFlare;
  }
  c = max(c, 0.0);
  vec3 x = c * uExposure;
  float m = max(x.r, max(x.g, x.b));
  if (uHdr == 1) {
    float exm = 1.0 - exp(-max(m - 1.2, 0.0) / 2.0);
    float fm = (1.0 - exp(-m)) + (uHdrMax - 1.0) * exm * sqrt(exm);
    vec3 hh = m > 1e-6 ? x * (fm / m) : vec3(0.0);
    vec3 glowing = 1. - exp(-uExposure*gFlare);
    hh = mix(hh, max(hh, mix(vec3(1.), vec3(1. + .5*(uHdrMax - 1.)), smoothstep(.6, 1., glowing))), glowing);
    float s = max(1.0, max(hh.r, max(hh.g, hh.b)));
    float encodedAlpha = 1.0 - 0.5 * (s - 1.0) / (uHdrMax - 1.0);
    outColor = vec4(pow(hh / s, vec3(1.0 / 2.2)) * encodedAlpha, encodedAlpha);
    return;
  }
  vec3 hp = m > 1e-6 ? x * ((1.0 - exp(-m)) / m) : vec3(0.0);
  c = mix(hp, vec3(1.0) - exp(-x), 0.35 * smoothstep(4.0, 16.0, m));
  float dim = uArShaded == 1 ? arShade(vec2(vUv.x, 1.-vUv.y)) : 1.;
  c *= dim;
  c = 1. - (1. - c)*exp(-uExposure*dim*gFlare);
  if (uSeeThrough > 0.5) {
    float a = clamp(opaSum / float(uSampleCount), 0.0, 1.0);
    float inside = (uCorner - length(max(q, vec2(0.))) - min(0., max(q.x, q.y)))*1000.;
    float line = 1. - smoothstep(.055, .055 + max(.055, 1.2*foot*.109), inside);
    c += line*(1. - smoothstep(.45, .95, a))*(.7 + .45*filmNoise(mm*vec2(.11, .13)))*.18*uLit*dim*(uAmbient + .5*gIncident);
    vec3 dye = mix(vec3(1.), min(c/max(a*.7, .01), vec3(1.)), gBare*min(inked/.62, 1.));
    vec2 onLiner = abs(vWorld.xy - (uDouble ? 0. : .13*min(uCardSize.x, uCardSize.y)*released())) - uCardSize*.5;
    vec3 under = (uPeel >= 0. && max(onLiner.x, onLiner.y) < 0. ? mix(uBehind, vec3(.78, .71, .56), uLinerIn) : uBehind)*uLit, back = pow(under, vec3(1./2.2)), seen = pow(min(c + under*(1. - a)*dye, 1.), vec3(1./2.2));
    vec3 need = max((seen - back)/max(vec3(.02), 1. - back), (back - seen)/max(vec3(.02), back));
    a = clamp(max(a, max(need.r, max(need.g, need.b))), 0., 1.);
    vec3 own = clamp(seen - back*(1. - a), 0., a);
    outColor = vec4(a > 0. ? sharedGamut(own/a,p3)*a : own, a);
    return;
  }
  outColor = vec4(sharedGamut(pow(c,vec3(1./2.2)),p3), 1.0);
}
\`,$i=\`#version 300 es
\${Yi}
uniform float curl;
uniform mat4 vp;
uniform mat3 rotation;
uniform vec2 halfSize;
uniform float radius, halfDepth, floorDepth;
uniform bool shadow;
uniform vec2 pixel;
out vec3 point, normal;
centroid out vec2 paperUV;
centroid out float layer;
out float thin;
vec3 ringAt(int ring, int corner, int j, vec2 outward, vec2 side) {
  float bevel = min(.000047, halfDepth*.34);
  float inset = ring==1 || ring==2 ? bevel : 0.;
  float z = (ring < 2 ? -1. : 1.) * (halfDepth - inset);
  vec2 xy = side * (halfSize - radius) + outward * (radius + inset);
  if (j > 12) {
    float f = float(j-12)/float(32);
    if ((corner & 1) == 0) xy.x *= 1.-2.*f;
    else xy.y *= 1.-2.*f;
  }
  return vec3(xy, z);
}
vec3 placeAt(vec3 q) { return uPeel >= 0. ? peelAt(q.xy,2.*halfSize)+vec3(0.,0.,q.z) : rotation * vec3(q.xy, q.z + sheetHeight(q.xy/halfSize,curl)); }
vec2 onScreen(vec3 p) { vec4 c = vp * vec4(p,1.); return c.xy/c.w*pixel; }
void main() {
  thin = 1.;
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
  vec3 q = ringAt(ring,corner,j,outward,side);
  vec2 xy = q.xy;
  float z = q.z;
  point = placeAt(q);
  normal = rotation * normalize(vec3(outward, float(gl_InstanceID-1)));
  if(uFlex.z!=0.){
    vec2 slope=sheetSlope(q.xy/halfSize,curl,2.*halfSize);
    vec3 sideN=normalize(vec3(outward,-dot(slope,outward)));
    normal=rotation*normalize(sideN+float(gl_InstanceID-1)*normalize(vec3(slope,1.)));
  }
  paperUV = xy * 1000.;
  layer = .5 + .5 * z / halfDepth;
  gl_Position = vp * vec4(point,1.);
  if (pixel.x > 0.) {
    bool front = rotation[2].z > 0.;
    vec3 rim = ringAt(front ? 3 : 0,corner,j,outward,side);
    vec2 f = onScreen(placeAt(rim)), dir = onScreen(placeAt(rim + vec3(outward*.001,0.))) - f;
    dir /= max(length(dir),.0001);
    float wide = max(dot(onScreen(placeAt(ringAt(1,corner,j,outward,side)))-f,dir), dot(onScreen(placeAt(ringAt(2,corner,j,outward,side)))-f,dir));
    if (wide > .01 && wide < 1.5) {
      thin = wide/1.5;
      gl_Position.xy += dir*dot(gl_Position.xy/gl_Position.w*pixel - f,dir)*(1./thin - 1.)/pixel*gl_Position.w;
    }
  }
}\`,ea=\`#version 300 es
precision highp float;
\${Yi}
\${Zi}
uniform float curl, age;
uniform vec4 deskTint;
uniform vec4 holoEdge;
uniform mat3 rotation;
uniform vec2 halfSize;
uniform float radius, floorDepth, sourceExtent, lit, ambient, exposure, cameraZ;
uniform bool shadow, clearFilm, hdr, glare, hasLiner, wood;
uniform sampler2D linerImage;
uniform int linerStock;
uniform float linerPower, linerIn;
uniform sampler2D solidMap;
uniform bool patchy;
uniform float bareShade;
uniform bool rubOn, rubArt;
uniform sampler2D rubMap, rubMark;
uniform vec4 sourcePoint;
uniform vec3 sourceRGB;
vec3 light, lightRGB;
float extent;
in vec3 point, normal;
centroid in vec2 paperUV;
centroid in float layer;
in float thin;
out vec4 color;
float solidAt(vec2 at, float blur) {
  if (!patchy) return 1.;
  vec2 uv = clamp(at/halfSize*vec2(.5,-.5) + .5, 0., 1.);
  float k = textureLod(solidMap, uv, log2(max(1., blur/min(halfSize.x,halfSize.y)*float(textureSize(solidMap,0).x)))).r;
  k = max(0., k - bareShade)/(1. - bareShade);
  if (!rubOn) return k;
  float left = 1. - smoothstep(.19,.84,textureLod(rubMap, uv, 0.).r);
  if (rubArt) {
    vec2 fit = halfSize/vec2(textureSize(rubMark,0));
    vec2 on = (uv-.5)*fit/min(fit.x,fit.y) + .5;
    left *= any(greaterThan(abs(on-.5),vec2(.5))) ? 0. : textureLod(rubMark, on, 0.).a;
  }
  return max(k, left);
}
float gSolid;
float shade(vec2 slope, float spread, float base, float falloff) {
  vec2 x = rotation[0].xy + slope * rotation[0].z;
  vec2 y = rotation[1].xy + slope * rotation[1].z;
  float det = x.x*y.y - x.y*y.x;
  gSolid = 1.;
  if (abs(det)<.0001) return 0.;
  mat2 inv = mat2(y.y,-x.y,-y.x,x.x) / det;
  vec2 local = inv * (point.xy - slope * floorDepth);
  float lift = sheetHeight(clamp(local/halfSize,-1.,1.),curl);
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
  gSolid = solidAt(local, blur);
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
    shadeK += opacity*(1.-smoothstep(-blur,blur,max(edge.x,edge.y)))*solidAt(uv, blur);
  }
  shadeK *= uDouble ? 1. - smoothstep(.9, 1., uPeel) : 1.;
  base *= (1.-shadeK)*sqrt(lit);
  float desk = (.33*rim + (1.-.33*rim)*shadeK*smoothstep(.4,.8,uPeel))*lit;
  float alpha = mix(desk,1.,sheet);
  return vec4(base*sheet,alpha)*linerIn;
}
void main() {
  vec4 rayAt=sourceRay(sourcePoint.xyz,point,sourcePoint.w);
  light=rayAt.xyz;
  lightRGB=sourceRGB*(rayAt.w*rayAt.w);
  extent=sourceExtent*rayAt.w;
  if (shadow) {
    vec2 slope = -light.xy / max(.04,light.z);
    if (uPeel >= 0.) { color = liner(slope); return; }
    float contact = shade(vec2(0.), wood ? 1.05 : .84, wood ? .00024 : .00057, wood ? 245. : 100.), below = gSolid;
    bool sunny = wood && extent < .006 && ambient > .2;
    float directional = shade(slope, wood ? (sunny ? .02 : .06+1.55*extent) : .12+extent*1.6,
                              wood ? .00010+.00036*ambient : .00016+.0012*ambient, wood ? (sunny ? 12. : 64.) : 100.);
    float strength = smoothstep(0.,.35,light.z) * clamp(lightRGB.g,0.,1.);
    float shadeAlpha = .36*contact + .31*directional*strength;
    if (wood) {
      float occlusion = mix(.47,.60,deskTint.w)*contact;
      float key = sunny ? .74 : mix(.59,.33,smoothstep(.09,.56,ambient));
      key+=deskTint.w*(sunny ? .075 : .055);
      shadeAlpha = occlusion + (1.-occlusion)*key*directional*strength;
    }
    float solid = mix(gSolid, below, min(1., (wood ? mix(.47,.60,deskTint.w) : .36)*contact/max(shadeAlpha, 1e-4)));
    float a = shadeAlpha * lit * solid;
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
  if(deskTint.w>.5){
    float under=1.-smoothstep(.35,.84,layer);
    c+=paper*under*deskTint.rgb*(.045+.12*max(0.,-n.z));
    if(holoEdge.w>.5 && !clearFilm){
      float seam=1.-smoothstep(.035,.088+aa,abs(layer-.725));
      c*=1.-seam*(.76-holoEdge.rgb)*(.14/(.14+aa));
    }
    if(glare){
      float rim=.04+.96*pow(1.-clamp(dot(n,eye),0.,1.),5.);
      c+=film*(.035+.36*rim+2.1*glint)*lightRGB;
    }
  }else if (glare) c += film * (.24 + 1.4*glint) * lightRGB;
  c = pow(1. - exp(-c * exposure * lit),vec3(1./2.2));
  float edgeAlpha = (clearFilm && !hdr ? .34 + .35*glint : 1.) * thin;
  color = vec4(c*edgeAlpha,edgeAlpha);
}\`,$=()=>!0,ta=e=>Array.prototype.every.call(e,e=>e===0),na={uHoloGround:$,uStock:$,uFinish:$,uStudioOn:$,uWhiteBase:$,uFilmOn:$,uReliefOn:$,uCoat:$,uSeeThrough:$,uFoilFinish:$,uSharpHolo:$,uHoloPlane:$,uVolumePlane:$,uPrintLayer:$,uVolume:$,uLayerCount:$,uKind:$,uFrames:$,uSlice:$,uMatSlice:$,uMatBSlice:$,uCache:$,uDepthSlice:$,uFlowSlice:$,uGridNX:$,uMotion:$,uArtMap:$,uHasHolo:$,uLayerVolume:$,uVolOpaque:$,uDiffSilver:$,uDiffFlat:$,uDiffAccent:$,uDiffEnv:$,uDiffSpin:$,uDiffFoil:$,uFloat:ta,uGlowL:ta,uLensP:ta,uDiffWin:ta,uFoilRough:ta,uHdr:$,uOutP3:$,uArShaded:$,uRubbing:$,uRubImage:$,uView:ta,uAge:ta,uScratch:ta,uDefect:ta,uIrid:ta,uMultiplex:ta,uPeel:e=>e[0]===-1},ra=250,ia=3e3,aa=6,oa=12,sa={float:1,int:1,bool:1,vec2:2,vec3:3,vec4:4,ivec4:4};function ca(e,t){if(e===\`bool\`)return t?\`true\`:\`false\`;if(e===\`int\`||e===\`ivec4\`)return String(Math.trunc(t));let n=String(Math.fround(t));return/[.e]/.test(n)?n:n+\`.\`}function la(e,t,n,r){let i=sa[e],a=t=>{let n=Array.from({length:i},(n,a)=>ca(e,r[t*i+a]??0));return i===1?n[0]:\`\${e}(\${n.join(\`,\`)})\`};return n?\`const \${e} \${t}[\${n}]=\${e}[\${n}](\${Array.from({length:n},(e,t)=>a(t)).join(\`,\`)});\`:\`const \${e} \${t}=\${a(0)};\`}function ua(e,t){return e.replace(/\\/\\*[\\s\\S]*?\\*\\//g,\`\`).replace(/\\/\\/[^\\n]*/g,\`\`).replace(/\\buniform\\s+(\\w+)\\s+([^;]+);/g,(e,n,r)=>{let i=[],a=[];for(let e of r.split(\`,\`).map(e=>e.trim())){let r=/^(\\w+)\\s*(?:\\[\\s*(\\d+)\\s*\\])?$/.exec(e),o=r&&sa[n]?t.get(r[1]):void 0;r&&o?a.push(la(n,r[1],Number(r[2]??0),o)):i.push(e)}return a.length?(i.length?\`uniform \${n} \${i.join(\`, \`)}; \`:\`\`)+a.join(\` \`):e})}var da=e=>e.replace(/\\/\\*[\\s\\S]*?\\*\\//g,\`\`).replace(/\\/\\/[^\\n]*/g,\`\`),fa=/\\buniform\\s+(\\w+)\\s+([^;]+);/g,pa={float:[4,4],int:[4,4],bool:[4,4],vec2:[8,8],vec3:[16,12],vec4:[16,16],ivec4:[16,16],mat3:[16,48],mat4:[16,64]};function ma(e){let t=new Map,n=0;for(let r of e)for(let[,e,i]of da(r).matchAll(fa)){if(/sampler/.test(e))continue;let r=pa[e];if(!r)throw Error(\`箱に入れられない型: \${e}\`);for(let a of i.split(\`,\`)){let i=/^\\s*(\\w+)\\s*(?:\\[\\s*(\\d+)\\s*\\])?\\s*$/.exec(a),o=Number(i?.[2]??0);if(!i||o&&/^mat/.test(e))throw Error(\`箱に入れられない宣言: \${e} \${a}\`);if(t.has(i[1]))continue;let[s,c]=o?[16,16*o]:r;n=Math.ceil(n/s)*s,t.set(i[1],{type:e,count:o,offset:n}),n+=c}}return{items:t,bytes:Math.ceil(n/16)*16}}function ha(e,t,n){let r=[],i=[...t.items].map(([e,{type:t,count:i}])=>{let a=i?\`[\${i}]\`:\`\`,o=n.has(e);return t===\`mat3\`?(o||r.push(\`#define \${e} mat3(\${e}_[0].xyz,\${e}_[1].xyz,\${e}_[2].xyz)\`),\`highp vec4 \${e}_[3];\`):t===\`bool\`?(o||r.push(\`#define \${e} (\${e}_!=0)\`),\`highp int \${e}_;\`):\`highp \${t} \${e}\${o?\`_\`:\`\`}\${a};\`}),a=da(e).replace(fa,(e,t)=>/sampler/.test(t)?e:\`\`),o=\`layout(std140) uniform Values {\\n\${i.join(\`
\`)}\\n};\\n\${r.join(\`
\`)}\\n\`,s=[...a.matchAll(/^[ \\t]*(?:#version[^\\n]*|precision[^;\\n]*;)[ \\t]*$/gm)].pop(),c=s?s.index+s[0].length:0;return\`\${a.slice(0,c)}\\n\${o}\${a.slice(c)}\`}var ga=e=>[...e.items.values()].reduce((e,{type:t,count:n})=>e+(n||1)*(t===\`mat3\`?3:t===\`mat4\`?4:1),0);function _a(e,t,n,r){let i=e.items.get(n);if(!i)return;let a=i.type===\`int\`||i.type===\`bool\`||i.type===\`ivec4\`?new Int32Array(t):new Float32Array(t),o=i.offset/4;if(i.type===\`mat3\`){for(let e=0;e<9;e++)a[o+Math.floor(e/3)*4+e%3]=r[e]??0;return}if(i.type===\`mat4\`){for(let e=0;e<16;e++)a[o+e]=r[e]??0;return}let s=sa[i.type],c=Math.min(Math.max(1,i.count),Math.ceil(r.length/s));for(let e=0;e<c;e++)for(let t=0;t<s;t++)a[o+e*4+t]=r[e*s+t]??0}function va(e,t,n){let r=e.createProgram(),i=[];for(let[a,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(a);e.shaderSource(t,o),e.compileShader(t),e.attachShader(r,t),i.push(t)}return e.bindAttribLocation(r,0,\`aPos\`),e.linkProgram(r),{program:r,shaders:i}}var ya=class{gl;values=new Map;recording;rev=0;full;made=new Map;key=\`\`;fixed=new Map;keyRev=-1;fixRev=0;timer;parallel=null;fitting=!0;now=null;box=null;boxData=new ArrayBuffer(0);boxBuffer=null;boxSent=-1;staged=null;onFit=null;guest=!1;album=!1;pageKeys=new Set;trying=null;newPage(){this.album&&(this.wait(),this.pageKeys.clear())}constructor(e){this.gl=e}pending;forgetPending(){this.pending=void 0}get compiled(){return this.pending&&this.parallel?!!this.gl.getProgramParameter(this.pending.program,this.parallel.COMPLETION_STATUS_KHR):void 0}prepare(){if(this.pending)return;let e=this.gl;this.parallel=e.getExtension(\`KHR_parallel_shader_compile\`);let t=ma([Xi,Qi]);this.box=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS)<ga(t)+8?t:null,this.pending=va(e,this.source(Xi),this.source(Qi))}start(){let e=this.gl;this.wait(),this.made.clear(),this.trying=null,this.key=\`\`,this.keyRev=-1,this.now=this.staged=null,this.prepare();let t=null;for(;this.pending;){let{program:n,shaders:r}=this.pending;this.pending=void 0;let i=e.getProgramParameter(n,e.LINK_STATUS);i||(t=r.map(t=>e.getShaderInfoLog(t)).find(Boolean)??e.getProgramInfoLog(n)??t);for(let t of r)e.deleteShader(t);if(i){this.full={program:n,locs:new Map,seen:-1,state:\`ok\`,since:0},this.startBox();return}if(e.deleteProgram(n),e.isContextLost()||this.box)break;this.box=ma([Xi,Qi]),this.pending=va(e,this.source(Xi),this.source(Qi))}throw Error(t??\`シェーダーを作れません\`)}source(e,t=new Map){let n=t.size?ua(e,t):e;return this.box?ha(n,this.box,t):n}startBox(){let e=this.gl;this.boxSent=-1,this.boxData=new ArrayBuffer(this.box?.bytes??0),this.boxBuffer=this.box?e.createBuffer():null,this.boxBuffer&&e.bindBufferBase(e.UNIFORM_BUFFER,0,this.boxBuffer)}sendBox(){if(!this.box||!this.boxBuffer||this.boxSent>=this.rev)return;let e=this.gl;for(let[e,t]of this.values)t.rev>this.boxSent&&_a(this.box,this.boxData,e,t.v);e.bindBuffer(e.UNIFORM_BUFFER,this.boxBuffer),e.bufferData(e.UNIFORM_BUFFER,this.boxData,e.DYNAMIC_DRAW),this.boxSent=this.rev}uniform1f(e,t){this.put(\`uniform1f\`,e,[t])}uniform2f(e,t,n){this.put(\`uniform2f\`,e,[t,n])}uniform3f(e,t,n,r){this.put(\`uniform3f\`,e,[t,n,r])}uniform4f(e,t,n,r,i){this.put(\`uniform4f\`,e,[t,n,r,i])}uniform1i(e,t){this.put(\`uniform1i\`,e,[t])}uniform4i(e,t,n,r,i){this.put(\`uniform4i\`,e,[t,n,r,i])}uniform1fv(e,t){this.put(\`uniform1fv\`,e,t)}uniform2fv(e,t){this.put(\`uniform2fv\`,e,t)}uniform3fv(e,t){this.put(\`uniform3fv\`,e,t)}uniform4fv(e,t){this.put(\`uniform4fv\`,e,t)}uniform1iv(e,t){this.put(\`uniform1iv\`,e,t)}uniformMatrix3fv(e,t){this.put(\`uniformMatrix3fv\`,e,t)}uniformMatrix4fv(e,t){this.put(\`uniformMatrix4fv\`,e,t)}remember(e){let t=this.recording=new Set;try{e()}finally{this.recording=void 0}let n=[...t].map(e=>[e,this.values.get(e)]);return()=>{for(let[e,{method:t,v:r}]of n)this.put(t,e,r)}}put(e,t,n){this.recording?.add(t);let r=this.values.get(t);if(r&&r.v.length===n.length){let e=!0;for(let t=0;t<n.length&&e;t++)e=Object.is(r.v[t],n[t]);if(e)return}this.values.set(t,{method:e,v:Array.from(n),rev:++this.rev}),t in na&&(this.fixRev=this.rev)}use(e=!1){let t=this.gl,n=this.pick(),r=e&&this.album?this.full:n;if(t.useProgram(r.program),r.seen<this.rev){for(let[e,n]of this.values){if(n.rev<=r.seen)continue;let i=r.locs.get(e);if(i===void 0&&r.locs.set(e,i=t.getUniformLocation(r.program,e)),!i)continue;let a=n.v;switch(n.method){case\`uniform1f\`:t.uniform1f(i,a[0]);break;case\`uniform2f\`:t.uniform2f(i,a[0],a[1]);break;case\`uniform3f\`:t.uniform3f(i,a[0],a[1],a[2]);break;case\`uniform4f\`:t.uniform4f(i,a[0],a[1],a[2],a[3]);break;case\`uniform1i\`:t.uniform1i(i,a[0]);break;case\`uniform4i\`:t.uniform4i(i,a[0],a[1],a[2],a[3]);break;case\`uniformMatrix3fv\`:case\`uniformMatrix4fv\`:t[n.method](i,!1,a);break;default:t[n.method](i,a)}}r.seen=this.rev}this.sendBox(),this.guest||(this.now=r,r!==this.full&&r!==this.staged&&(this.staged=r,this.onFit?.(r)))}get waiting(){return this.fitting&&this.now===this.full&&this.made.get(this.key)?.state!==\`bad\`&&!this.values.get(\`uView\`)?.v[0]}get arrived(){if(!this.waiting||this.keyRev<this.fixRev)return!1;let e=this.made.get(this.key);return e?.state===\`making\`&&this.check(e),e?.state===\`ok\`}fit(e){e!==void 0&&(this.fitting=e,this.keyRev=-1,this.wait());let t=[...this.made.values()],n=e=>t.filter(t=>t.state===e).length;return{fit:this.fitting,using:this.now&&this.now!==this.full?\`fit\`:\`full\`,made:n(\`ok\`),making:n(\`making\`),bad:n(\`bad\`),box:!!this.box}}keyOf(e){return[...e].map(([e,t])=>\`\${e}=\${t}\`).join(\`;\`)}fixedNow(){let e=new Map;for(let t in na){let n=this.values.get(t);n&&na[t](n.v)&&e.set(t,n.v)}return e}warmUp(e){if(!this.album||!this.fitting||this.gl.isContextLost())return\`done\`;let t=this.fixedNow(),n=this.keyOf(t),r=this.made.get(n);r?.state===\`making\`&&this.check(r);let i=this.gl;if(this.trying){if(i.getSyncParameter(this.trying,i.SYNC_STATUS)!==i.SIGNALED)return\`later\`;i.deleteSync(this.trying),this.trying=null}return this.pageKeys.size<oa&&this.pageKeys.add(n),r?r.state===\`making\`?\`later\`:r.state===\`ok\`&&!r.warm?(r.warm=!0,e(),this.trying=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush(),\`later\`):\`done\`:this.pageKeys.has(n)?(this.compile(n,t),\`later\`):\`done\`}pick(){if(!this.fitting)return this.full;if(this.album){let e=this.made.get(this.keyOf(this.fixedNow()));return e?.warm?e:this.full}if(this.guest){let e=this.made.get(this.keyOf(this.fixedNow()));return e?.state===\`ok\`?e:this.full}if(this.keyRev<this.fixRev||this.keyRev<0){this.keyRev=this.fixRev;let e=this.fixedNow(),t=this.keyOf(e);if(t!==this.key){this.key=t,this.fixed=e,this.wait();let n=this.made.get(t);n&&(this.made.delete(t),this.made.set(t,n))}}let e=this.made.get(this.key);return e?(e.state===\`making\`&&this.check(e),e.state===\`ok\`?e:this.full):(this.timer===void 0&&(this.timer=setTimeout(()=>{this.timer=void 0,this.make()},ra)),this.full)}wait(){clearTimeout(this.timer),this.timer=void 0}make(){let e=this.gl;this.keyRev<this.fixRev||!this.fitting||e.isContextLost()||this.made.has(this.key)||this.values.get(\`uView\`)?.v[0]||this.compile(this.key,this.fixed)}compile(e,t){let n=this.gl;for(let[e,t]of this.made){if(this.made.size<(this.album?oa:aa))break;(this.album?this.pageKeys.has(e):t===this.now)||(n.deleteProgram(t.program),this.made.delete(e))}let{program:r,shaders:i}=va(n,this.box?this.source(Xi,t):Xi,this.source(Qi,t));for(let e of i)n.deleteShader(e);n.flush(),this.made.set(e,{program:r,locs:new Map,seen:-1,state:\`making\`,since:performance.now()})}check(e){let t=this.gl;(this.parallel?!t.getProgramParameter(e.program,this.parallel.COMPLETION_STATUS_KHR):performance.now()-e.since<ia)||(e.state=t.getProgramParameter(e.program,t.LINK_STATUS)?\`ok\`:\`bad\`,e.state===\`bad\`&&(console.warn(\`作品に合わせたシェーダーを作れません\`,t.getProgramInfoLog(e.program)),t.deleteProgram(e.program)))}};function ba(e,t,n,r,i){let a=Math.min(12,Math.ceil(2.75*i)),o=new Float32Array(a+1),s=1;for(let e=1;e<=a;e++)o[e]=Math.exp(-.5*(e/i)**2),s+=2*o[e];for(let i=0;i<r;i++){let c=i*n,l=c+n-1;for(let u=0;u<n;u++){let n=c+u,d=e[n];for(let t=1;t<=a;t++)d+=(e[Math.max(c,n-t)]+e[Math.min(l,n+t)])*o[t];t[u*r+i]=d/s}}}var xa=e=>Math.max(-1,Math.min(1,e));function Sa(e,t){let n=e.layers[t];if(!n?.depthMap||n.kind!==\`static\`||n.motion||n.frames.length!==1||e.seeThrough||!p(e.stock)||e.layers.some(e=>e.flows?.length))return!1;let{color:r,mat:i}=n.frames[0];return!!n.volumeRelief||(n.diffAccent===\`figure\`||n.diffAccent===\`plain\`)&&(!!n.diffProc||i.length===r.length)}function Ca(e,t,n){if(!Sa(e,t))return null;let r=e.layers[t],i=!!r.volumeRelief,{color:a}=r.frames[0],o=n??r.frames[0].mat,s=r.diffProc,{width:c,height:l,cardSize:u}=e,d=1e3*u[0],f=1e3*u[1],p=Math.max(c,l),m=Math.min(1,Math.min(256,5*Math.max(d,f))/p),h=Math.max(1,Math.round(c*m)),g=Math.max(1,Math.round(l*m)),_=h*g,v=new Float32Array(_),y=new Float32Array(_),b=new Float32Array(_),x=Math.min(4,Math.ceil(c/h)),S=Math.min(4,Math.ceil(l/g)),C=c/(x*h),w=l/(S*g),T=s?Float64Array.from({length:256},(e,t)=>Math.min(1,s.intensity*gi([t/255,0,0]))):null;for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=0,r=0,l=0;for(let u=0;u<S;u++){let d=Math.floor((e*S+u+.5)*w)*c;for(let e=0;e<x;e++){let c=4*(d+Math.floor((t*x+e+.5)*C)),u=a[c+3];if(u){if(r+=u,i){let e=a[c],t=a[c+1],r=a[c+2],i=Math.min(u,.55*Math.max(e,t,r)+.1*e+.3*t+.05*r),o=i*i/u;n+=o,l+=o*xa((e-r)/u)}else{let e=u*(T?T[Math.max(a[c],a[c+1],a[c+2])]:o[c+2]/255),t=s?s.lambda:707.1*(Mn+(2-Mn)*o[c+1]/255);n+=e,t>0&&(l+=e*xa((t-550)/95))}}}}let u=e*h+t;v[u]=n/(x*S),y[u]=r/(x*S),b[u]=l/(x*S)}let E=new Float32Array(_),D=new Uint8Array(4*_);function O(e,t,n){ba(e,E,h,g,n*h/d),ba(E,e,g,h,n*g/f);for(let n=0;n<_;n++)D[4*n+t]=Math.round(t===3?127.5+.5*e[n]:e[n])}return O(v,0,.28),O(v,1,Math.sqrt(.8**2-.28**2)),O(y,2,.3),O(b,3,.42),{width:h,height:g,data:D}}var wa=[0,0,0,0];function Ta(e,t,n,r){if(!e?.flex)return wa;let i=e.contactX??0,a=e.contactY??0,o=.0068*Math.min(...t)*e.flex*n*Math.max(-1,Math.min(1,r*4));return[i,a,o,.31*o*i*a]}function Ea(e,t,n,r=wa){let i=e-r[0],a=t-r[1];return Dn(e,n)-r[2]*(.56*i*i+.44*a*a)+r[3]*i*a}function Da(e,t,n,r,i,a,o,s){let[c,l]=t,u=(c/2-n)*Math.abs(e[2])+(l/2-n)*Math.abs(e[5])+n*Math.hypot(e[2],e[5]);if(r||i[2]){let t=1/0;for(let n=0;n<=s;n++){let a=2*n/s-1,o=t=>e[2]*a*c/2+e[5]*t*l/2+e[8]*Ea(a,t,r,i);if(t=Math.min(t,o(-1),o(1)),e[8]*i[2]<0){let n=i[1]+(e[5]*l/2+e[8]*i[3]*(a-i[0]))/(.88*e[8]*i[2]);Math.abs(n)<1&&(t=Math.min(t,o(n)))}}u=-t}return u+a*Math.abs(e[8])+18e-5+o}function Oa(e,t,n,r,i,a){let o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],s=t[0]*e[3]+t[1]*e[4]+t[2]*e[5],c=t[0]*e[6]+t[1]*e[7]+t[2]*e[8];if(c<=0||e[8]<=0||a<=0)return 1;let l=o+e[2],u=s+e[5],d=Math.min(.3,n)**2,f=i?Math.exp(-(l*l+u*u)/(.02+d)):0,p=r?Math.exp(-(l*l+.54*(u-Math.SQRT1_2)**2)/(.013+d)):0;return 1+Math.min(1,a,3*c,3*e[8])*((r?.022:0)-.056*p-.093*f)}var ka=class{gain=1;settling=!1;step(e,t){return t===void 0||t<=0||t>=.4?this.gain=t===void 0?1:e:this.gain+=(e-this.gain)*(1-Math.exp(-t/(e<this.gain?.08:.145))),this.settling=t!==void 0&&Math.abs(this.gain-e)>8e-4,t!==void 0&&!this.settling&&(this.gain=e),this.gain}};function Aa(e,t,n,r,i,a,o,s){let c=Math.min(.985,n+(n>=.9?.05:.008))*t,l=Math.min(.985,r+(r>=.92?.035:.008)),u=i[8]>=0?s:-s,d=0;for(let e=0;e<4;e++){let t=a[0]*(e&1?.5:-.5),n=a[1]*(e&2?.5:-.5),r=o/Math.max(.001,o-i[2]*t-i[5]*n-i[8]*u),s=i[0]*t+i[3]*n+i[6]*u,f=i[1]*t+i[4]*n+i[7]*u;d=Math.max(d,r*Math.max(Math.abs(s)/c,Math.abs(f)/l))}let f=e*.005,p=Math.max(0,f-Math.abs(d-e));return Math.max(e,d)+p*p/(4*f)}\`\${Bi}\${(1-Bi).toFixed(3)}\`;function ja(e,t,n){e.texParameteri(t,e.TEXTURE_MIN_FILTER,n),e.texParameteri(t,e.TEXTURE_MAG_FILTER,n),e.texParameteri(t,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(t,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}var Ma={[b.gloss]:0,[b.matte]:0,[b.glitter]:.35,[b.frost]:0},Na=.08,Pa=.02,Fa=new WeakMap;function Ia(e){let t=Fa.get(e);if(t===void 0){t=!1;for(let n=2;n<e.length&&!t;n+=4)t=e[n]>0;Fa.set(e,t)}return t}var La=new WeakMap;function Ra(e,t){let n=e.layers[t];return n?(La.has(n)||La.set(n,Ca(e,t)),La.get(n)):Ca(e,t)}function za(e,t,n,r,i=Na,a=1){let o=new Uint8Array(16384),s=r&&r.length===e.length?r:void 0,c=(e,t)=>{let n=Math.floor(e*t/128);return[n,Math.max(n+1,Math.floor((e+1)*t/128))]};for(let r=0;r<128;r++)for(let l=0;l<128;l++){let[u,d]=c(r,n),[f,p]=c(l,t),m=0,h=0;for(let n=u;n<d;n+=a)for(let r=4*(n*t+f),i=4*(n*t+p);r<i;r+=4*a){let t=s?.[r+1]??0,n=s?s[r+2]/255:0,i=e[r+3]/255;m+=t===b.glass?i*(1-n):t&&t!==b.white&&t!==255?Math.max(i,n*(Ma[t]??1)):i,h++}o[r*128+l]=Math.round(255*(i+(1-i)*m/h))}return o}function Ba(e,t,n=!1,r=!1){let i=t.frames.length-1,a=t.blend??(t.snap?.06:.12),o=(e-(t.shift??0))/t.span*.5+.5,s=(r?o:Math.max(0,Math.min(1,o)))*i;[\`vivid\`,\`duo\`,\`kitsune\`,\`curtain\`].includes(t.volume?.color??\`\`)&&i>=5&&i%2==1&&(s+=Math.max(0,Math.min(s,i-s))/i);let c=Math.floor(s);if(n)return c+ +(s-c>=.5);if(a>=.5)return s;let l=Math.max(0,Math.min(1,(s-c-.5+a)/(2*a+1e-4)));return c+l*l*(3-2*l)}function Va(e,t,n=!1){return Math.max(0,Math.min(t.frames.length-1,e.reduce((e,r)=>e+Ba(r,t,n,!0),0)/e.length))}var Ha=[.012,.01,.018],Ua={power:1,ambient:null,angleOffset:0,periodScale:1,grain:0,noBlend:!1,view:0},Wa=zn,Ga=class e{fitW=.86;fitH=.82;gl;vao;body;bodyLoc=new Map;u;colorTex;matTex;specTex;blurTex;depthTex;backTex;flowTex;matBTex;envTex;envOn=!1;noSpin=!1;plates=[-1,-1];studioTex;oddTex;solidTex;inkAt=-1;solids=[];solidFrame=-1;rubTex;revealTex;markTex;markImage;rubRev=-1;revealImage;reliefTex=null;meter=new ka;get cameraSettling(){return this.meter.settling}last=null;hasBack=!1;backLater=null;backImg=null;envImg=null;scenTex=new Map;scenImg=new Map;specTemp=-1;p3=!1;designP3=!1;hdr=!1;scene;slots=[];stat={gpuBytes:0,fullBytes:0,colorSlots:0,matSlots:0,uploads:0};cacheFrames=6;framePos=[];depthSlots=[];flowSlots=[];editScatter=null;canvas;album;keepTextures=!1;static prepareAlbum(t){let n=t.getContext(\`webgl2\`,{antialias:!1,premultipliedAlpha:!0,alpha:!0});if(!n)throw Error(\`WebGL2 が使えません\`);let r=new ya(n);return r.prepare(),n.flush(),n=>new e(t,n,{album:r})}finishStartup;constructor(e,t,{album:n,startupError:r}={}){this.album=!!n,this.canvas=e;let i=e.getContext(\`webgl2\`,{antialias:!n,premultipliedAlpha:!0,alpha:!0});if(!i)throw Error(\`WebGL2 が使えません\`);this.gl=i,this.u=n??new ya(i),this.scene=t,this.initGL(!!r);let a=new URL(location.href).searchParams.get(\`cache\`);if(a&&(this.cacheFrames=Math.max(2,Number(a)||6)),n?(this.fitW=this.fitH=1,this.u.album=!0,this.setBack(null)):this.upload(t),r){this.u.prepare(),i.flush();let e=performance.now(),t=(n=!1)=>{if(!(this.finishStartup!==t||this.lost)){if(!n){let n=performance.now()-e,r=this.u.compiled;if(n<(r===void 0?100:1500)&&!r){requestAnimationFrame(()=>t());return}}this.finishStartup=void 0;try{this.u.start()}catch(e){i.isContextLost()||(this.invalid=!0,r(e))}}};this.finishStartup=t,requestAnimationFrame(()=>t())}}albumTile(e,t,n){if(!this.album||this.lost||e.layers.reduce((e,t)=>e+t.frames.length,0)>36)throw Error(\`ポケット用の版が必要です\`);let r=this.gl;this.keepTextures&&(this.specTex=r.createTexture(),this.blurTex=r.createTexture(),this.reliefTex=null,this.studioTex=this.oddTex=void 0);let i=n===\`srgb\`?!1:n===\`display-p3\`||this.designP3,a=this.u.remember(()=>{this.upload(e),this.setSpectrum(t,i)}),o=new Uint8Array;this.scene=e={...e,back:void 0,gloss:void 0,relief:void 0,studio:e.studio&&{...e.studio,data:o},layers:e.layers.map(e=>({...e,frames:e.frames.map(()=>({color:o,mat:o})),depthMap:void 0,portraitZones:void 0,duoCoverage:void 0,flows:void 0}))},this.editScatter=null,this.keepTextures=!0;let{slots:s,depthSlots:c,flowSlots:l,specTex:u,blurTex:d,studioTex:f,oddTex:p,plates:m}=this,h=this.specTemp,g=[this.colorTex,this.matTex,this.specTex,this.blurTex,this.depthTex,null,this.flowTex,this.matBTex,null,this.reliefTex,f,null,null,null,p],_=!0;return{draw:(t,n,o)=>{if(!_||this.lost)throw Error(\`表示する版がありません\`);this.scene=e,this.slots=s,this.depthSlots=c,this.flowSlots=l,this.studioTex=f,this.oddTex=p,this.plates=m,this.specTex=u,this.blurTex=d,this.specTemp=h;for(let e=0;e<g.length;e++){let t=g[e];t&&(r.activeTexture(r.TEXTURE0+e),r.bindTexture(e===0||e===1||e===4||e===6||e===7?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D,t))}a(),this.setSpectrum(t.light,i),h=this.specTemp,this.draw(t,void 0,n,o)},release:()=>{if(_)for(let e of g)e&&r.deleteTexture(e);_=!1}}}beginPage(){this.u.newPage()}warmAlbum(e){return e(),this.u.warmUp(e)}clearAlbum(){let e=this.gl;e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}initGL(e=!1){let t=this.gl;e||this.u.start(),this.album||(this.body=$a(t,$i,ea)),this.bodyLoc.clear(),this.vao=t.createVertexArray(),t.bindVertexArray(this.vao);let n=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,n);let r=[-.5,-.5,.5,-.5,-.5,.5,.5,.5];for(let e=0;e<=32;e++){let t=e/32-.5;r.push(t,.5,t,-.5)}t.bufferData(t.ARRAY_BUFFER,new Float32Array(r),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),this.colorTex=t.createTexture(),this.matTex=t.createTexture(),this.specTex=t.createTexture(),this.blurTex=t.createTexture(),this.depthTex=t.createTexture(),this.backTex=t.createTexture(),this.flowTex=t.createTexture(),this.matBTex=t.createTexture(),this.envTex=t.createTexture(),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),this.u.uniform1i(\`uEnv\`,8),this.u.uniform1f(\`uEnvOn\`,0)}restore(){this.invalid=!1;try{this.restoreResources()}catch(e){throw this.invalid=!0,e}}restoreResources(){this.finishStartup=void 0,this.u.forgetPending(),this.studioTex=this.oddTex=this.solidTex=this.rubTex=this.revealTex=void 0,this.markTex=this.markImage=this.revealImage=void 0,this.rubRev=-1,this.reliefTex=null,this.specTemp=-1,this.initGL(),this.upload(this.scene),this.setBack(this.backLater??this.backImg),this.envImg&&this.setEnv(this.envImg);let e=[...this.scenImg];this.scenTex.clear();for(let[t,n]of e)this.setScenery(t,n);this.setColorSpace(this.designP3?\`display-p3\`:\`srgb\`)}maxCanvasSize(){let e=this.gl,t=e.getParameter(e.MAX_VIEWPORT_DIMS);return Math.min(t[0],t[1],e.getParameter(e.MAX_RENDERBUFFER_SIZE),8192)}invalid=!1;get restoreFailed(){return this.invalid}get lost(){return this.invalid||this.gl.isContextLost()}fit(e){return this.u.fit(e)}set onFit(e){this.u.onFit=e}get waiting(){return this.u.waiting}get arrived(){return this.u.arrived}set guest(e){this.u.guest=e}upload(e){let t=this.gl;if(this.lost){this.scene=e;return}if(e.layers.length>8)throw Error(\`層は 8 枚まで\`);this.scene=e,this.setRelief(e.relief??null,e.gloss??null),this.setFilm(e.film??null),this.setStudio(e.studio),this.u.uniform1i(\`uStock\`,e.stock?u[e.stock]:0);let n=p(e.stock)?f[e.stock]:null;this.u.uniform4f(\`uHoloGround\`,...n??[0,0,0],+!!n),this.u.uniform1i(\`uFoilFinish\`,e.foilFinish===\`soft\`?1:e.foilFinish===\`facet\`?2:0),this.u.uniform1i(\`uSharpHolo\`,+!!e.sharpHolo);let r=Pn(e);this.u.uniform1i(\`uHoloPlane\`,r.rainbow),this.u.uniform1i(\`uVolumePlane\`,r.volume);let{width:i,height:a}=e,o=t.getParameter(t.MAX_TEXTURE_SIZE);if(i>o||a>o)throw Error(\`画像が大きすぎます（\${i}×\${a}。この端末は \${o} まで）\`);this.slots=[];let s=0,c=0,l=0,d=0;for(let t of e.layers){let e=t.frames.length,n=!this.album&&t.kind!==\`framesXY\`&&e>this.cacheFrames?this.cacheFrames:0,r=n||e,i=!t.art&&!t.diffProc&&!t.lens&&!t.float&&!t.glow,a=!!t.diffractive&&!t.diffProc;this.slots.push({colorBase:s,matBase:i?c:-1,matBBase:a?l:-1,cache:n,slotFrame:Array(r).fill(-1),winStart:0}),s+=r,i&&(c+=r),a&&(l+=r),d+=e*2}let m=t.getParameter(t.MAX_ARRAY_TEXTURE_LAYERS);if(s>m||c>m)throw Error(\`絵の枚数が多すぎます（\${Math.max(s,c)} 枚。この端末は \${m} まで）\`);this.keepTextures||(t.deleteTexture(this.colorTex),t.deleteTexture(this.matTex)),this.colorTex=t.createTexture(),this.matTex=t.createTexture(),t.pixelStorei(t.UNPACK_ALIGNMENT,1);for(let[e,n,r,o]of[[this.colorTex,s,t.LINEAR,0],[this.matTex,Math.max(1,c),t.NEAREST,1]])t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D_ARRAY,e),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,i,a,n),ja(t,t.TEXTURE_2D_ARRAY,r);this.keepTextures||t.deleteTexture(this.matBTex),this.matBTex=t.createTexture(),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D_ARRAY,this.matBTex),t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RG8,l>0?i:1,l>0?a:1,Math.max(1,l)),ja(t,t.TEXTURE_2D_ARRAY,t.NEAREST),this.u.uniform1i(\`uMatB\`,7),this.u.uniform1i(\`uColor\`,0),this.u.uniform1i(\`uMat\`,1),this.u.uniform1i(\`uSpec\`,2),this.u.uniform1i(\`uSpecBlur\`,3),this.u.uniform1i(\`uDepthTex\`,4),this.u.uniform1i(\`uBack\`,5),this.u.uniform1i(\`uFlowTex\`,6);let h=[],g=0;for(let t of e.layers)h.push(t.flows?g:-1),g+=t.flows?.length??0;this.keepTextures||t.deleteTexture(this.flowTex),this.flowTex=t.createTexture(),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D_ARRAY,this.flowTex);let _=r.rainbow>=0?r.rainbow:r.volume,v=Ra(e,_);this.editScatter=r.rainbow>=0?v:null;let[y,b]=e.flowSize??[1,1];if(g>0)t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,y,b,g),e.layers.forEach((e,n)=>e.flows?.forEach((e,r)=>t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,h[n]+r,y,b,1,t.RGBA,t.UNSIGNED_BYTE,e)));else if(v){h[_]=-2;let{width:e,height:n,data:r}=v;t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,e,n,1),t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,e,n,1,t.RGBA,t.UNSIGNED_BYTE,r)}else t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.RGBA8,1,1,1);ja(t,t.TEXTURE_2D_ARRAY,t.LINEAR),this.flowSlots=h;let x=[],S=0;for(let t of e.layers)x.push(t.depthMap?S:-1),t.depthMap&&(S+=1+(t.portraitZones?.length??0)+Number(!!t.duoCoverage));this.keepTextures||t.deleteTexture(this.depthTex),this.depthTex=t.createTexture(),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D_ARRAY,this.depthTex),S>0?(t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.R8,i,a,S),e.layers.forEach((e,n)=>{if(!e.depthMap)return;let r=(e,r)=>t.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,x[n]+r,i,a,1,t.RED,t.UNSIGNED_BYTE,e);r(e.depthMap,0),e.portraitZones?.forEach((e,t)=>r(e,t+1)),e.duoCoverage&&r(e.duoCoverage,1+(e.portraitZones?.length??0))})):t.texStorage3D(t.TEXTURE_2D_ARRAY,1,t.R8,1,1,1),ja(t,t.TEXTURE_2D_ARRAY,t.LINEAR),this.depthSlots=x;let C=i*a*4,w=e.layers.reduce((e,t)=>e+(t.diffractive?t.frames.length:0),0),T=v?.data.byteLength??0;this.stat={gpuBytes:(s+c)*C+S*i*a+l*i*a*2+T,fullBytes:d*C+S*i*a+w*i*a*2+T,colorSlots:s,matSlots:c,uploads:0},e.layers.forEach((e,t)=>{this.slots[t].cache===0&&e.frames.forEach((e,n)=>this.putFrame(t,n,n))});let E=e.layers;this.inkAt=e.seeThrough&&!this.album?E.findIndex(e=>!e.diffractive&&!e.diffProc&&!e.art&&!e.lens&&!e.float&&!e.glow&&!e.volume):-1,this.solids=[],this.solidFrame=-1,this.inkAt<0&&this.setSolid();let D=(e,t)=>[...e,...Array(8-e.length).fill(t)];this.u.uniform1i(\`uLayerCount\`,E.length);let O=E.findIndex(e=>e.kind===\`static\`&&!e.diffractive&&!e.diffProc&&!e.art&&!e.lens&&!e.float&&!e.glow&&!e.volume&&!e.depthMap&&!e.foilRough&&(e.scale??1)===1);this.u.uniform1i(\`uPrintLayer\`,O),this.u.uniform1fv(\`uDepth\`,D(E.map(e=>e.depth),0)),this.u.uniform1iv(\`uKind\`,D(E.map(e=>({static:0,framesX:1,framesY:2,framesXY:3})[e.kind]),0)),this.u.uniform1iv(\`uGridNX\`,D(E.map(e=>e.gridNX??1),1)),this.u.uniform1fv(\`uSpanY\`,D(E.map(e=>e.spanY??1),1)),this.u.uniform1fv(\`uShiftY\`,D(E.map(e=>e.shiftY??0),0));let k={portrait:1,wings:2,orbit:3,birds:6,dial:7,dawn:8,border:9};this.u.uniform1iv(\`uMotion\`,D(E.map(e=>e.noaArea?5:e.portraitZones?4:e.motion?k[e.motion]:0),0)),this.u.uniform4fv(\`uNoaArea\`,E.find(e=>e.noaArea)?.noaArea??[.5,.5,1,1]),this.u.uniform1iv(\`uLayerVolume\`,D(E.map(e=>e.volume?{true:1,dcg:2,vivid:3,duo:4,kitsune:5,curtain:6}[e.volume.color]??1:0),0)),this.u.uniform1fv(\`uDcgNm\`,D(E.map(e=>e.volume?.nm??560),560)),this.u.uniform1fv(\`uVolOpaque\`,D(E.map(e=>+!!e.volume?.opaque),0)),this.u.uniform1fv(\`uVolWide\`,D(E.map(e=>+((e.volume?.gamut??\`wide\`)===\`wide\`)),0)),this.u.uniform1fv(\`uVolHaze\`,D(E.map(e=>e.volume?.haze??0),0)),this.u.uniform1fv(\`uVolGrain\`,D(E.map(e=>e.volume?.grain??0),0)),this.u.uniform1fv(\`uVolGain\`,D(E.map(e=>e.volume?.gain??1.3),1.3)),this.u.uniform3f(\`uVolLam\`,Hr[0],Hr[1],Hr[2]),this.u.uniform1f(\`uVolBW\`,25),this.u.uniform1f(\`uDcgBW\`,90),this.specTemp=-1,this.u.uniform1iv(\`uSlice\`,D(this.slots.map(e=>e.colorBase),0)),this.u.uniform1iv(\`uMatSlice\`,D(this.slots.map(e=>e.matBase),-1)),this.u.uniform1iv(\`uCache\`,D(this.slots.map(e=>e.cache),0)),this.u.uniform1fv(\`uArtHolo\`,D(E.map(e=>e.art?.holo??0),0)),this.u.uniform1iv(\`uArtMap\`,D(E.map(e=>+(e.art?.map===\`dotmatrix\`)),0)),this.u.uniform1fv(\`uHasHolo\`,D(E.map(e=>e.art||e.diffProc||Ia(e.frames[0].mat)?1:0),0));{let e=new Float32Array(32).fill(-1),t=new Float32Array(32),n=new Float32Array(24),r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;E.forEach((i,a)=>{let o=i.diffProc;o&&(e.set([o.intensity,o.width,o.specular,o.lambda],a*4),t.set([Hn(\`horizontal\`,o.lightAt[0]),Hn(\`vertical\`,o.lightAt[1]),+!!o.wide,+!!o.hex],a*4),o.hex&&n.set(o.hex.map(r),a*3))}),this.u.uniform4fv(\`uDiffP\`,e),this.u.uniform4fv(\`uDiffQ\`,t),this.u.uniform3fv(\`uDiffHex\`,n),this.u.uniform1fv(\`uDiffSilver\`,D(E.map(e=>e.diffSilver?1:e.diffBlackHolo?2:0),0)),this.u.uniform1fv(\`uDiffFlat\`,D(E.map(e=>+!!e.diffFlat),0)),this.u.uniform1fv(\`uFoilRough\`,D(E.map(e=>e.foilRough??0),0)),this.u.uniform1f(\`uFoilTop\`,Math.max(0,...E.map(e=>e.foilRough??0))),this.u.uniform1fv(\`uDiffEnv\`,D(E.map(e=>e.diffEnv?e.diffEnvSilver?2:1:0),0));let i={background:1,figure:2,title:3,plain:4};this.u.uniform1fv(\`uDiffAccent\`,D(E.map(e=>e.diffAccent?i[e.diffAccent]:0),0)),this.u.uniform1fv(\`uDiffWin\`,D(E.map(e=>e.diffWin??0),0));{let e=new Float32Array(24),t=new Float32Array(32);E.forEach((n,r)=>{n.diffFoil&&e.set(n.diffFoil,r*3);let[i,a,o]=n.filmCut??[0,0,0],s=o*Math.PI/180;t.set([i*Zn,a*Zn,Math.cos(s),Math.sin(s)],r*4)}),this.u.uniform3fv(\`uDiffFoil\`,e),this.u.uniform4fv(\`uFilmCut\`,t)}this.u.uniform1fv(\`uDiffSpin\`,D(E.map(e=>e.diffSpin&&!this.noSpin?1:0),0));{let e=new Float32Array(32).fill(1);E.forEach((t,n)=>{e[n*4+3]=t.diffLive??0,t.diffTint&&e.set(t.diffTint,n*4)}),this.u.uniform4fv(\`uDiffTint\`,e)}}{let e=new Float32Array(32),t=new Float32Array(32);E.forEach((n,r)=>{n.lens&&(e.set(n.lens.rect,r*4),t.set([n.lens.pitchMm,n.lens.depthMm,+!!n.lens.ortho,n.lens.overlay?2:1],r*4))}),this.u.uniform4fv(\`uLensR\`,e),this.u.uniform4fv(\`uLensP\`,t)}{let e=new Float32Array(32);E.forEach((t,n)=>{t.float&&e.set([t.float.depthMm,t.float.width,t.float.gain,1],n*4)}),this.u.uniform4fv(\`uFloat\`,e)}{let e=new Float32Array(32);E.forEach((t,n)=>{t.glow&&e.set([t.glow.gain,0,0,1],n*4)}),this.u.uniform4fv(\`uGlowL\`,e)}this.u.uniform1f(\`uImgAspect\`,a/i),this.u.uniform1f(\`uViewDist\`,zn),this.u.uniform1f(\`uPupil\`,Bn),this.u.uniform1iv(\`uFrames\`,D(E.map(e=>e.frames.length),1)),this.u.uniform1fv(\`uSpan\`,D(E.map(e=>e.span),1)),this.u.uniform1fv(\`uBlend\`,D(E.map(e=>e.blend??(e.snap?.06:.12)),.12)),this.u.uniform1i(\`uVolume\`,+(e.structure===\`volume\`)),this.u.uniform1iv(\`uDepthSlice\`,D(this.depthSlots,-1));let A=E[r.volume];this.u.uniform1i(\`uDuoSlice\`,A?.duoCoverage?this.depthSlots[r.volume]+1+(A.portraitZones?.length??0):-1),this.u.uniform1iv(\`uFlowSlice\`,D(this.flowSlots,-1)),this.u.uniform1iv(\`uMatBSlice\`,D(this.slots.map(e=>e.matBBase),-1)),this.u.uniform1f(\`uFlowRange\`,Di),this.u.uniform1fv(\`uDepthRange\`,D(E.map(e=>e.depthRange??0),0)),this.u.uniform1fv(\`uLayerScale\`,D(E.map(e=>e.scale??1),1)),this.u.uniform1fv(\`uShift\`,D(E.map(e=>e.shift??0),0)),this.u.uniform2f(\`uCardSize\`,e.cardSize[0],e.cardSize[1]),this.u.uniform1f(\`uCorner\`,e.corner),this.u.uniform2f(\`uW0\`,e.w0[0],e.w0[1]),this.u.uniform1f(\`uPeriodMin\`,Mn),this.u.uniform1f(\`uPeriodMax\`,2),this.u.uniform1f(\`uSpecMin\`,380),this.u.uniform1f(\`uSpecMax\`,780),this.u.uniform1i(\`uSpecN\`,512)}withMaterial(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,{mat:o}=t,s=this.slots[e].matBase,c=this.scene.layers[e].frames;if(s<0||c.length!==1||o.length!==4*i*a)throw Error(\`部位の材質がありません\`);let l=this.flowSlots[e]===-2?this.editScatter:null;l&&t.scatter===void 0&&(t.scatter=Ca(this.scene,e,o));let u=(e,t)=>{t&&(r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D_ARRAY,this.flowTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,1,r.RGBA,r.UNSIGNED_BYTE,t.data)),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,s,i,a,1,r.RGBA,r.UNSIGNED_BYTE,e)};try{return u(o,l&&t.scatter),n()}finally{u(c[0].mat,l)}}putFrame(e,t,n){let r=this.gl,{width:i,height:a}=this.scene,o=this.slots[e],s=this.scene.layers[e].frames[t];r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D_ARRAY,this.colorTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.colorBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.color),o.matBase>=0&&(r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBase+n,i,a,1,r.RGBA,r.UNSIGNED_BYTE,s.mat)),o.matBBase>=0&&s.matB&&(r.activeTexture(r.TEXTURE7),r.bindTexture(r.TEXTURE_2D_ARRAY,this.matBTex),r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,o.matBBase+n,i,a,1,r.RG,r.UNSIGNED_BYTE,s.matB)),o.slotFrame[n]=t}updateWindows(e,t=[e],n=!1){let r=[];this.framePos=[],this.scene.layers.forEach((t,n)=>{let i=this.slots[n],a=t.frames.length,o=t.kind===\`framesY\`?e[1]:e[0],s=t.kind===\`static\`?-1:Math.max(0,Math.min(1,(o-(t.shift??0))/t.span*.5+.5))*(a-1);if(this.framePos.push(s),i.cache===0){r.push(0);return}let c=Ka(s,a,i.cache);for(let e=c;e<c+i.cache;e++){let t=e%i.cache;i.slotFrame[t]!==e&&(this.putFrame(n,e,t),this.stat.uploads++)}i.winStart=c,r.push(c)});let i=this.scene.studio?.frames,a=0;if(i){let e=this.scene.layers.find(e=>e.kind===\`framesX\`&&e.frames.length===i.length),r=e?Va(t.map(([e])=>e),e,n):0,o=Math.floor(r+1e-6),s=Math.max(0,r-o);for(let e of s>1e-6?[o,o+1]:[o])this.plates[e&1]!==e&&(this.plates[e&1]=e,this.extraTexture(e&1?14:10,i[e]));a=s>1e-6?o&1?1-s:s:o&1}this.u.uniform1f(\`uPlate\`,a),this.inkAt>=0&&this.castFrame(Math.max(0,Math.round(this.framePos[this.inkAt]))),this.u.uniform1iv(\`uWinStart\`,[...r,...Array(8-r.length).fill(0)])}stats(){return{...this.stat}}framePositions(){return[...this.framePos]}albumSpectrum;setSpectrum(e,t=this.designP3){let n=e.led?-e.temp:e.temp;if(n===this.specTemp)return;let r={temp:e.temp,led:!!e.led},i=this.albumSpectrum;i&&i.temp===n&&i.wide===t||(i={temp:n,wide:t,sharp:Fr(r,t),blur:Lr(r,t)},this.album&&(this.albumSpectrum=i));let a=this.gl;a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,this.specTex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA32F,512,1,0,a.RGBA,a.FLOAT,i.sharp),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,this.blurTex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,512,32,0,a.RGBA,a.FLOAT,i.blur),ja(a,a.TEXTURE_2D,a.LINEAR),this.specTemp=n,this.u.uniformMatrix3fv(\`uVolInv\`,new Float32Array(Gr(Kr,t))),this.u.uniform3fv(\`uVolWhite\`,qr(t)),this.u.uniformMatrix3fv(\`uSynthInv\`,new Float32Array(li(t))),this.u.uniform1i(\`uOutP3\`,t===this.p3?Number(t):t?3:2);let o=this.scene.layers;this.u.uniform1fv(\`uDcgNorm\`,[...o.map(e=>Jr(e.volume?.nm??560,Kr,t)),...Array(8-o.length).fill(1)])}setColorSpace(e){let t=this.gl,n=e===\`display-p3\`;if(\`drawingBufferColorSpace\`in t&&t.drawingBufferColorSpace!==e)try{t.drawingBufferColorSpace=e}catch{}let r=t.drawingBufferColorSpace===\`display-p3\`;return(r!==this.p3||n!==this.designP3)&&(this.p3=r,this.designP3=n,this.specTemp=-1),this.p3?\`display-p3\`:\`srgb\`}setHdr(e){this.hdr=e}magnified=[1,0,0];box(){let e=this.canvas.getBoundingClientRect(),[t,n,r]=this.magnified,i=e.width/t,a=e.height/t;return{left:e.left+(e.width-i)/2-n,top:e.top+(e.height-a)/2-r,width:i,height:a}}videoFrame;holdVideoFrame(){return this.videoFrame={fitW:this.fitW,fitH:this.fitH},()=>{this.videoFrame=void 0}}resize(e,t){if(this.videoFrame)return!1;let n=this.box();this.viewH=n.height;let r=t?.getBoundingClientRect();this.frameAspect=r&&n.width&&n.height?n.width/n.height:0,r?.width&&r.height&&n.width&&n.height?(this.frameW=r.width/n.width,this.frameH=r.height/n.height,this.centerX=(r.left-n.left+r.width/2)*2/n.width-1,this.centerY=1-(r.top-n.top+r.height/2)*2/n.height):(this.frameW=this.frameH=1,this.centerX=this.centerY=0);let i=Math.max(1,Math.round(n.width*e)),a=Math.max(1,Math.round(n.height*e));return this.canvas.width===i&&this.canvas.height===a?!1:(this.canvas.width=i,this.canvas.height=a,!0)}setBack(e){if(this.backLater=typeof e==\`function\`?e:null,typeof e==\`function\`)return;let t=this.gl;this.backImg=e,t.deleteTexture(this.backTex),this.backTex=t.createTexture(),this.hasBack=!!e,t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,this.backTex),e?t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength)):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([30,24,44,255])),ja(t,t.TEXTURE_2D,t.LINEAR),e&&(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR))}flushBack(){this.backLater&&this.setBack(this.backLater())}copyRoom(e){e.designP3!==this.designP3&&e.setColorSpace(this.designP3?\`display-p3\`:\`srgb\`),e.envImg!==this.envImg&&e.setEnv(this.envImg);for(let[t,n]of this.scenImg)e.scenImg.get(t)!==n&&e.setScenery(t,n)}setEnv(e){let t=this.gl;this.envImg=e,t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,this.envTex),e&&this.loadPanorama(e),this.envOn=!!e,this.u.uniform1f(\`uEnvOn\`,+!!e)}get hasEnv(){return this.envOn}setScenery(e,t){let n=this.gl;if(!t){this.scenImg.delete(e);return}this.scenImg.set(e,t);let r=this.scenTex.get(e);r||(r=n.createTexture(),this.scenTex.set(e,r)),n.activeTexture(n.TEXTURE8),n.bindTexture(n.TEXTURE_2D,r),this.loadPanorama(t)}loadPanorama(e){let t=this.gl;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,e),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}setRelief(e,t=null){let n=this.gl;this.reliefTex&&n.deleteTexture(this.reliefTex),this.reliefTex=n.createTexture(),n.activeTexture(n.TEXTURE9),n.bindTexture(n.TEXTURE_2D,this.reliefTex),n.pixelStorei(n.UNPACK_ALIGNMENT,1);let r=e??t;if(r){if(e&&t&&(e.width!==t.width||e.height!==t.height))throw Error(\`relief と gloss の画像の大きさが違います\`);let i=r.width*r.height;if(e?.fine){let a=new Float32Array(i*2);for(let n=0;n<i;n++)a[n*2]=(e.data[n*4]*256+e.data[n*4+1])/65535,a[n*2+1]=t?t.data[n*4]/255:0;n.texImage2D(n.TEXTURE_2D,0,n.RG16F,r.width,r.height,0,n.RG,n.FLOAT,a)}else{let a=new Uint8Array(i*2);for(let n=0;n<i;n++)a[n*2]=e?e.data[n*4]:0,a[n*2+1]=t?t.data[n*4]:0;n.texImage2D(n.TEXTURE_2D,0,n.RG8,r.width,r.height,0,n.RG,n.UNSIGNED_BYTE,a)}}else n.texImage2D(n.TEXTURE_2D,0,n.RG8,1,1,0,n.RG,n.UNSIGNED_BYTE,new Uint8Array([0,0]));ja(n,n.TEXTURE_2D,n.LINEAR),this.u.uniform1i(\`uRelief\`,9),this.u.uniform1f(\`uReliefOn\`,+!!e),this.u.uniform1f(\`uReliefDepth\`,e?e.depthMm:0),this.u.uniform1f(\`uReliefDiff\`,e?.diffract??1),this.u.uniform1f(\`uReliefSpan\`,e?.spanMm??0),this.u.uniform1f(\`uCoat\`,t?2:+!!e),this.u.uniform1f(\`uCoatGain\`,t?.gain??1)}setFilm(e){this.u.uniform1f(\`uFilmOn\`,+!!e),this.u.uniform4f(\`uFilm\`,e?.warpMm??0,e?.rippleMm??0,e?.spacingMm??4,e?.relief??0),this.u.uniform1f(\`uFilmGain\`,e?.gain??1)}viewH=0;frameAspect=0;frameW=1;frameH=1;centerX=0;centerY=0;extraTexture(e,t){let n=this.gl,r=e===10?this.studioTex??=n.createTexture():e===14?this.oddTex??=n.createTexture():e===11?this.rubTex??=n.createTexture():e===13?this.markTex??=n.createTexture():this.revealTex??=n.createTexture();if(n.activeTexture(n.TEXTURE0+e),n.bindTexture(n.TEXTURE_2D,r),t&&!(\`data\`in t)){e===13&&n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t)}finally{e===13&&n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}}else n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,t?.width??1,t?.height??1,0,n.RGBA,n.UNSIGNED_BYTE,t?.data??new Uint8Array(4));ja(n,n.TEXTURE_2D,e===10||e===14?n.NEAREST:n.LINEAR)}castFrame(e){if(e===this.solidFrame)return;this.solidFrame=e;let{frames:t}=this.scene.layers[this.inkAt],n=t[e]?.color,r=this.scene.studio?.frames?.[e]??this.scene.studio;this.setSolid(n&&(this.solids[e]??=za(n,this.scene.width,this.scene.height,r?.data,this.filmShade,t.length>1?3:1)))}get filmShade(){return this.scene.stock===\`frost\`?Pa:Na}setSolid(e){let t=this.gl,n=e?128:1;t.activeTexture(t.TEXTURE15),t.bindTexture(t.TEXTURE_2D,this.solidTex??=t.createTexture()),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,n,n,0,t.RED,t.UNSIGNED_BYTE,e??new Uint8Array(1)),t.generateMipmap(t.TEXTURE_2D),ja(t,t.TEXTURE_2D,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)}setStudio(e){let t=e?.surface??D;this.plates=[-1,-1],this.extraTexture(10,e),this.extraTexture(14),this.markTex||this.extraTexture(13),this.u.uniform1i(\`uRubArt\`,13),this.rubTex||this.extraTexture(11),this.revealTex||this.extraTexture(12),this.u.uniform1i(\`uStudioMap\`,10),this.u.uniform1i(\`uStudioOdd\`,14),this.u.uniform1i(\`uRub\`,11),this.u.uniform1i(\`uStudioOn\`,+!!e),this.u.uniform1i(\`uWhiteBase\`,+!!e?.white),this.u.uniform1f(\`uTint\`,e?.tint??0),this.u.uniform4i(\`uFinish\`,Object.keys(x).indexOf(t.coat),Object.keys(S).indexOf(t.film),Object.keys(C).indexOf(t.motif),Object.keys(w).indexOf(t.grain)),this.u.uniform4f(\`uPattern\`,t.size/100,t.angle*Math.PI/180,t.depth/100,t.haze/100),this.u.uniform4f(\`uMaterialFX\`,t.density/100,t.black/100,t.opacity/100,t.metal===\`gold\`?2:+(t.metal===\`silver\`)),this.u.uniform4f(\`uFilmFX\`,t.filmSize/100,t.filmAngle*Math.PI/180,t.filmHue*Math.PI/180,t.filmPower/100),this.u.uniform2f(\`uColorFX\`,t.hue*Math.PI/180,t.sparkle/100)}halfHeight(e){let[t,n]=this.scene.cardSize,{fitW:r,fitH:i}=this.videoFrame??this;return Math.max(n/2/i/this.frameH,t/2/r/e/this.frameW)}flatLongEdge(e,t){return Math.max(...this.scene.cardSize)*t/(2*this.halfHeight(e/t))}zoomAt(e,t,n,r,i={...e,x:t,y:n}){let a=this.canvas.getBoundingClientRect();if(!a.width||!a.height)return;let o=this.canvas.width/this.canvas.height,s=2*(this.last?.previewH&&this.last.aspect===o?this.last.previewH:this.halfHeight(o)),c={x:a.left+a.width*(1+this.centerX)/2,y:a.top+a.height*(1-this.centerY)/2};Object.assign(e,wn(i,{x:t,y:n},r,c,{x:s*o/a.width,y:s/a.height},this.scene.cardSize))}pinch(e,t,n,r){let i=t.zoom*Math.hypot(n.x-r.x,n.y-r.y)/t.distance;this.zoomAt(e,(n.x+r.x)/2,(n.y+r.y)/2,i,t)}uvToPixel(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=[(e-.5)*r,(.5-t)*i,Ea(2*e-1,1-2*t,n.curl,n.flex)],[o,s,c]=n.peel===void 0?a:On(a[0],a[1],r,i,n.peel,n.double),l=Za(n.Rg,[o,s,n.faceZ+c]),u=n.viewProj,d=u[0]*l[0]+u[4]*l[1]+u[8]*l[2]+u[12],f=u[1]*l[0]+u[5]*l[1]+u[9]*l[2]+u[13],p=u[3]*l[0]+u[7]*l[1]+u[11]*l[2]+u[15];return p<=0?null:[(d/p+1)/2*this.canvas.width,(f/p+1)/2*this.canvas.height]}get sharpHolo(){return!!this.scene.sharpHolo}get cardAspect(){return this.scene.cardSize[0]/this.scene.cardSize[1]}pickClient(e,t){let n=this.canvas.getBoundingClientRect();return!n.width||!n.height?null:this.pickUv((e-n.left)*this.canvas.width/n.width,(t-n.top)*this.canvas.height/n.height)}pickUv(e,t){let n=this.last;if(!n)return null;let r=e/this.canvas.width*2-1,i=1-t/this.canvas.height*2,a=r/n.zoom+n.ox,o=i/n.zoom+n.oy,s=[a*n.aspect/n.f,o/n.f,-1],c=[0,0,n.cameraZ],l=Za(n.Rg,[0,0,1]),u=s[0]*l[0]+s[1]*l[1]+s[2]*l[2];if(Math.abs(u)<1e-9)return null;let[d,f]=this.scene.cardSize,p=Za(n.inv,c),m=Za(n.inv,s),h=(n.faceZ-p[2])/u;for(let e=0;e<4&&(n.curl||n.flex?.[2]);e++){let e=Math.max(-1,Math.min(1,2*(p[0]+h*m[0])/d)),t=Math.max(-1,Math.min(1,2*(p[1]+h*m[1])/f));h=(n.faceZ+Ea(e,t,n.curl,n.flex)-p[2])/u}let g=[p[0]+h*m[0],p[1]+h*m[1]],_=g[0]/d+.5,v=.5-g[1]/f;return _>=0&&_<=1&&v>=0&&v<=1?[_,v]:null}vectorsAt(e,t){let n=this.last;if(!n)return null;let[r,i]=this.scene.cardSize,a=Za(n.Rg,[(e-.5)*r,(.5-t)*i,n.faceZ+Ea(2*e-1,1-2*t,n.curl,n.flex)]),o=e=>new Float32Array([e[0]-a[0],e[1]-a[1],e[2]-a[2]]),s=Za(n.inv,Ya(o(n.cam))),c=n.infinite?Ya(new Float32Array(n.light)):Ya(o(n.light)),l=Za(n.inv,c);return{V:[s[0],s[1],s[2]],L:[l[0],l[1],l[2]],w:[s[0]+l[0],s[1]+l[1]]}}straightPixels(e){for(let t=0;t<e.length;t+=4){let n=e[t+3];if(n>0&&n<255)for(let r=t;r<t+3;r++)e[r]=Math.min(255,Math.round(e[r]*255/n))}return e}readPixel(e,t){let n=new Uint8Array(4);return this.gl.readPixels(Math.round(e),Math.round(t),1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),this.straightPixels(n),[n[0],n[1],n[2],n[3]]}finish(){let e=new Uint8Array(4);this.gl.readPixels(0,0,1,1,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e)}readPixels(){let e=this.gl,t=new Uint8Array(this.canvas.width*this.canvas.height*4);return e.readPixels(0,0,this.canvas.width,this.canvas.height,e.RGBA,e.UNSIGNED_BYTE,t),this.straightPixels(t)}drawBody(e,t,n,r,i,a,o,s,c,l,u,d,m){let h=this.gl,g=e.tune??Ua,_=e=>(this.bodyLoc.has(e)||this.bodyLoc.set(e,h.getUniformLocation(this.body,e)),this.bodyLoc.get(e)),[v,y]=this.scene.cardSize,b=e.square?0:this.scene.corner;h.useProgram(this.body),h.bindVertexArray(null),h.uniformMatrix4fv(_(\`vp\`),!1,t),h.uniformMatrix3fv(_(\`rotation\`),!1,n),h.uniform2f(_(\`halfSize\`),v/2,y/2),h.uniform1f(_(\`radius\`),b),h.uniform1f(_(\`halfDepth\`),r),h.uniform1f(_(\`curl\`),c),h.uniform1f(_(\`age\`),e.age??0),h.uniform1f(_(\`uPeel\`),e.peel??-1),h.uniform1f(_(\`linerIn\`),e.linerIn??1),h.uniform1f(_(\`floorDepth\`),u),h.uniform4f(_(\`uFlex\`),...d),h.uniform4f(_(\`deskTint\`),...e.bounce??[0,0,0],+!!m);let x=m&&p(this.scene.stock)?f[this.scene.stock]:null;h.uniform4f(_(\`holoEdge\`),...x??[0,0,0],+!!x),h.uniform1f(_(\`cameraZ\`),Wa-s),h.uniform4f(_(\`sourcePoint\`),i[0],i[1],i[2],e.light.infinite?0:e.light.distance),h.uniform3f(_(\`sourceRGB\`),a[0]*o,a[1]*o,a[2]*o),h.uniform1f(_(\`sourceExtent\`),Math.max(...e.light.extent)),h.uniform1f(_(\`ambient\`),(g.ambient??e.light.ambient)+.24*(g.room??e.light.room)),h.uniform1f(_(\`exposure\`),e.exposure),h.uniform1f(_(\`lit\`),g.lit??1),h.uniform1i(_(\`clearFilm\`),+!!this.scene.seeThrough),h.uniform1i(_(\`patchy\`),+(this.inkAt>=0&&n[8]>0)),h.uniform1f(_(\`bareShade\`),l?0:this.filmShade),h.uniform1i(_(\`solidMap\`),15),h.uniform1i(_(\`rubOn\`),+!!e.rub),h.uniform1i(_(\`rubArt\`),+!!e.rub?.mark),h.uniform1i(_(\`rubMap\`),11),h.uniform1i(_(\`rubMark\`),13),h.uniform1i(_(\`glare\`),+!g.noGlare),h.uniform1i(_(\`hdr\`),+!!this.hdr),e.second&&this.revealImage!==e.second&&(this.extraTexture(12,e.second),this.revealImage=e.second),h.uniform1i(_(\`linerImage\`),12),h.uniform1i(_(\`linerStock\`),Object.keys(T).indexOf(e.liner??\`holo\`)),h.uniform1f(_(\`linerPower\`),Math.min(1,Math.max(0,(e.linerPower??68)/100))),h.uniform1i(_(\`hasLiner\`),+!!e.second),h.uniform1i(_(\`uDouble\`),+!!e.second),h.uniform1i(_(\`wood\`),+!!l),h.uniform1i(_(\`shadow\`),1),h.drawArrays(h.TRIANGLE_STRIP,0,4),h.uniform1i(_(\`shadow\`),0),h.uniform2f(_(\`pixel\`),this.hdr?0:this.canvas.width/2,this.canvas.height/2),h.enable(h.BLEND),h.blendFunc(h.ONE,h.ONE_MINUS_SRC_ALPHA),e.second&&e.peel===1||h.drawArraysInstanced(h.TRIANGLE_STRIP,0,354,3),h.disable(h.BLEND),h.bindVertexArray(this.vao)}draw(e,t,n,r=!1){if(this.finishStartup&&(this.finishStartup(!0),this.lost))return;this.backLater&&(e.flip||e.ar||e.peel!==void 0)&&this.flushBack();let i=this.gl,[a,o,s,c]=n??[0,0,this.canvas.width,this.canvas.height];i.viewport(a,o,s,c),n||(i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT));let l=t&&this.frameAspect?this.frameAspect:s/c,u=e.peel!==void 0&&e.showBody&&!e.ar&&!e.tune?.view;(u||e.rubLocked)&&(e={...e,rot:Qa(0,0),geoRot:void 0,flip:0,hold:void 0,zoom:1,pan:[0,0]});let d=u?e.peel:0,f=this.halfHeight(l)*(1+(e.second||l>1.4&&this.viewH>480?.09:.32)*d*d),m=this.scene.studio?.surface,h=e.showBody&&!e.ar&&!e.tune?.view?(this.scene.seeThrough?6e-5:14e-5)+(m?.coat===\`dome\`?62e-5*m.depth/100:0):0,g=Tn(this.scene.stock,m?.coat===\`dome\`?m.depth/100:0),_=h?e.hold:void 0,v=Qa(0,e.flip??0),y=_?Qa(_.rx*g.lift,_.ry*g.lift):null,b=e=>qa(y?qa(y,e):e,v),x=e.ar?e.rot:b(e.rot),S=e.ar?e.rot:e.geoRot?b(e.geoRot):e.tiltGeometry?x:v,C=h||e.ar?e.age??0:0,w=(u?0:e.ar?.005*C:h&&e.bounce?.002+.013*C:0)*this.scene.cardSize[0]*g.flex*Math.min(1,Math.abs(S[8])*6),T=e.galleryDt!==void 0&&!!h&&!u&&!e.rubLocked,E=T?Ta(_,this.scene.cardSize,g.flex,S[8]):wa,D=(_?.height??0)*g.lift,O=h?Da(S,this.scene.cardSize,e.square?0:this.scene.corner,w,E,h,D,32):0,k=T?O-18e-5-h:D,A=Wa-k,j=e.fitCorners&&e.showBody&&!e.ar&&!T&&!u&&!this.videoFrame?Aa(f,l,this.fitW,this.fitH,S,this.scene.cardSize,A,h):f,M=Wa/j,N=p(this.scene.stock),P=T?Oa(x,e.lightDir,Math.max(...e.light.extent),N,!e.tune?.noGlare,(e.tune?.power??1)*e.light.power*(e.tune?.lit??1)):1,F=this.meter.step(P,T?e.galleryDt:void 0);T&&(e={...e,exposure:e.exposure*F});let I=new Float32Array([M/l,0,0,0,0,M,0,0,0,0,2.05/-1.95,-1,0,0,.2/-1.95-2.05/-1.95*A,A]),L=Math.max(1,e.zoom??1),[R,z]=e.pan??[0,0],B=R*M/(l*Wa)-this.centerX/L,V=z*M/Wa-this.centerY/L;if(h&&t){let e=2*j/L*(T?(A+O)/Wa:1);t(e*l,e,-L*B/2,L*V/2,O,F,T)}let ee=new Float32Array([L,0,0,0,0,L,0,0,0,0,1,0,-L*B,-L*V,0,1]),H=e.ar?e.ar.viewProj:Ja(ee,I);this.u.uniform1f(\`uCurl\`,w),this.u.uniform4f(\`uFlex\`,...E),this.u.uniform4f(\`uGallery\`,...e.bounce??[0,0,0],+!!T),this.u.uniform1f(\`uAge\`,C);let te=Vr(this.scene.title,1);this.u.uniform2f(\`uWearSeed\`,te[0]*4e5,te[1]*4e5),this.u.uniform1f(\`uPeel\`,u?e.peel:-1),this.u.uniform1f(\`uLinerIn\`,e.linerIn??1),this.u.uniform1i(\`uDouble\`,+!!e.second);let U=S[8]>=0?h:-h,ne=new Float32Array([S[0],S[1],S[2],0,S[3],S[4],S[5],0,S[6],S[7],S[8],0,S[6]*U,S[7]*U,S[8]*U,1]),W=Xa(S),re=qa(S,Xa(x));this.u.uniform1i(\`uHasBack\`,+!!this.hasBack),this.u.uniformMatrix4fv(\`uViewProj\`,H),this.u.uniform1f(\`uCorner\`,e.square?0:this.scene.corner),this.u.uniformMatrix4fv(\`uModel\`,ne),this.u.uniformMatrix3fv(\`uInvRot\`,W);let ae=e.ar?.room??_e(e.light.id,e.lightDir);this.u.uniformMatrix3fv(\`uRoomRot\`,qa(ae,x)),this.u.uniform4fv(\`uMirror\`,this.scene.stock?oe(e.light.id,!!e.ar):[0,0,0,0]),this.u.uniform4fv(\`uLamp\`,fe(e.light.id,Math.max(...e.light.extent),!!e.ar));let se=e.pocketPosition,ce=e.eyeOffset,le=e.ar?new Float32Array(e.ar.cam):Za(re,se||ce?[(ce?.[0]??0)-(se?.[0]??0),(ce?.[1]??0)-(se?.[1]??0),(e.eyeDistance??A)-(se?.[2]??0)]:[0,0,A]);this.u.uniform3fv(\`uCam\`,le);let q=e.light,ue=q.scenery?this.scenTex.get(q.scenery):void 0;i.activeTexture(i.TEXTURE8),i.bindTexture(i.TEXTURE_2D,this.envOn&&ue?ue:this.envTex);let de=e.lightDir,pe=Za(re,q.infinite?de:[de[0]*q.distance-(se?.[0]??0),de[1]*q.distance-(se?.[1]??0),de[2]*q.distance-(se?.[2]??0)-k]);this.u.uniform3fv(\`uLight\`,pe);let[me,he]=G(de),ge=Za(re,me),ve=Za(re,he),xe=q.infinite?1:q.distance;this.u.uniform4f(\`uEmitterX\`,ge[0],ge[1],ge[2],xe),this.u.uniform3fv(\`uEmitterY\`,ve);let Se=Za(e.ar?S:re,ye.dir);this.u.uniform1f(\`uReplay\`,K[q.id]??1),this.u.uniform4f(\`uRoomLamp\`,Se[0],Se[1],Se[2],q.id===\`phone\`?be(Za(W,Ya(pe)),Za(W,Ya(Se))):-1),this.last={cameraZ:A,curl:w,flex:E,viewProj:H,faceZ:U,Rg:S,inv:W,cam:[le[0],le[1],le[2]],light:[pe[0],pe[1],pe[2]],infinite:!!q.infinite,f:M,aspect:l,previewH:j>f?j:void 0,zoom:L,ox:B,oy:V,peel:u?e.peel:void 0,double:!!e.second};let J=ie(q);{let t=Za(W,Ya(le)),n=Za(W,Ya(pe)),r=this.scene.w0,i=e=>[t[0]+e[0]-r[0],t[1]+e[1]-r[1]],a;this.scene.studio?.frames&&J.count>1&&(a=Array.from({length:J.count},(e,t)=>i(Za(W,Ya(pe.map((e,n)=>e+xe*(ge[n]*J.pts[2*t]+ve[n]*J.pts[2*t+1]))))))),this.updateWindows(i(n),a,(e.tune??Ua).noBlend)}this.u.uniform1i(\`uLightInfinite\`,+!!q.infinite),this.u.uniform2fv(\`uSamples\`,J.pts),this.u.uniform1i(\`uSampleCount\`,J.count),this.u.uniform2f(\`uJitter\`,J.jitter[0],J.jitter[1]),this.u.uniform2f(\`uCell\`,J.lobe[0],J.lobe[1]),this.u.uniform1f(\`uLightExtent\`,Math.max(...e.light.extent));let Y=e.tune??Ua,Ce=Rr({temp:q.temp,led:!!q.led}),we=q.power*Y.power;this.u.uniform3f(\`uLightRGB\`,Ce[0]*we,Ce[1]*we,Ce[2]*we);let Te=Y.ambient??q.ambient,Ee=h&&e.bounce?e.bounce:[0,0,0],De=(.065+.5*(1-Math.abs(S[8])))*Math.max(0,de[2])*we;this.u.uniform3f(\`uAmbient\`,Te+De*Ee[0]*Ce[0],Te+De*Ee[1]*Ce[1],Te+De*Ee[2]*Ce[2]),this.u.uniform1f(\`uRoom\`,Y.room??q.room),e.rub&&this.rubRev!==e.rub.rev&&(this.rubRev<0?this.extraTexture(11,e.rub.canvas):(i.activeTexture(i.TEXTURE11),i.bindTexture(i.TEXTURE_2D,this.rubTex),i.texSubImage2D(i.TEXTURE_2D,0,0,0,i.RGBA,i.UNSIGNED_BYTE,e.rub.canvas)),this.rubRev=e.rub.rev),e.rub?.mark&&this.markImage!==e.rub.mark&&(this.markImage=e.rub.mark,this.extraTexture(13,this.markImage)),this.u.uniform1i(\`uRubImage\`,+!!e.rub?.mark),this.u.uniform1i(\`uRubbing\`,+!!e.rub),this.u.uniform1f(\`uLit\`,Y.lit??1),this.u.uniform1f(\`uGlowLevel\`,Y.glowLevel??0),this.u.uniform1f(\`uEnvDiffGain\`,q.envDiff??1),this.u.uniform1f(\`uNoGlare\`,+!!Y.noGlare),this.u.uniform1f(\`uDirectDiffGain\`,q.directDiff??1),this.u.uniform1i(\`uView\`,Y.view),this.u.uniform1i(\`uSpinAA\`,Y.spinAA===!1?0:1),this.u.uniform1i(\`uTexAA\`,Y.texAA===!1?0:1),this.u.uniform1i(\`uHdr\`,+!!this.hdr),this.u.uniform1f(\`uSeeThrough\`,this.scene.seeThrough&&!this.hdr?1:0),this.u.uniform3f(\`uBehind\`,...e.behind??Ha),this.u.uniform1f(\`uHdrMax\`,4),this.u.uniform1f(\`uAngleOffset\`,Y.angleOffset*Math.PI/180),this.u.uniform1f(\`uPeriodScale\`,Y.periodScale),this.u.uniform1f(\`uGrain\`,Y.grain*Math.PI/180),this.u.uniform1i(\`uNoBlend\`,+!!Y.noBlend),this.u.uniform1f(\`uOrder2\`,Y.order2??.13333333333333333),this.u.uniform1f(\`uBlaze\`,Y.blaze??0),this.u.uniform1f(\`uMultiplex\`,Y.multiplex??0),this.u.uniform1f(\`uScratch\`,Math.max(Y.scratch??0,C*.5)),this.u.uniform1f(\`uIrid\`,Y.iridescence??0),this.u.uniform1f(\`uFilmNm\`,Y.filmNm??420),this.u.uniform1f(\`uDefect\`,Y.defect??0);let Oe=Vr(this.scene.title,Y.defect??0);this.u.uniform2f(\`uDefectShift\`,Oe[0],Oe[1]);let ke=this.scene.layers.map((e,t)=>Y.depths?.[t]??e.depth);this.u.uniform1fv(\`uDepth\`,[...ke,...Array(8-ke.length).fill(0)]),this.setSpectrum(q),this.u.uniform1f(\`uExposure\`,e.exposure),this.u.uniform1i(\`uArShaded\`,+!!e.ar?.shade),e.ar?.shade&&this.u.uniform1fv(\`uArShade\`,e.ar.shade),this.u.uniform1f(\`uParallax\`,e.parallax),this.u.uniform1f(\`uSigma\`,e.sigma),this.u.uniform1f(\`uHoloGain\`,e.holoGain*(this.scene.look?.shine??1)),this.u.uniform1f(\`uOver\`,e.over),this.u.uniform1f(\`uCross\`,e.cross),this.u.uniform1f(\`uDark\`,e.darkness);let Ae=this.scene.layers.map((t,n)=>e.layerOn[n]===!1?0:1);if(this.u.uniform1fv(\`uOn\`,[...Ae,...Array(8-Ae.length).fill(0)]),h&&(this.drawBody(e,H,S,h,pe,Ce,we,k,w,!!t,O,E,T),A*Math.abs(S[8])<=h)||u&&e.second&&d===1)return;let je=!!h&&this.scene.seeThrough&&!this.hdr;je&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA)),this.u.use(r),u||E[2]?i.drawArraysInstanced(i.TRIANGLE_STRIP,4,66,32):w?i.drawArrays(i.TRIANGLE_STRIP,4,66):i.drawArrays(i.TRIANGLE_STRIP,0,4),je&&i.disable(i.BLEND)}};function Ka(e,t,n){return Math.max(0,Math.min(t-n,Math.floor(e)-Math.floor((n-1)/2)))}function qa(e,t){let n=new Float32Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function Ja(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let n=0;n<4;n++)a+=e[n*4+i]*t[r*4+n];n[r*4+i]=a}return n}function Ya(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function Xa(e){return new Float32Array([e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]])}function Za(e,t){return new Float32Array([e[0]*t[0]+e[3]*t[1]+e[6]*t[2],e[1]*t[0]+e[4]*t[1]+e[7]*t[2],e[2]*t[0]+e[5]*t[1]+e[8]*t[2]])}function Qa(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return new Float32Array([i,0,-a,a*r,n,i*r,a*n,-r,i*n])}function $a(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??\`シェーダーの翻訳に失敗\`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??\`シェーダーのリンクに失敗\`);return r}(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();async function eo(e,t){let n=new Response(e).body,r=await new Response(n.pipeThrough(t)).arrayBuffer();return new Uint8Array(r)}var to={glow:0,angleOffset:0,periodScale:1,grain:0,noBlend:!1};function no(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function ro([e,t,n]){let r=await eo(no(n),new DecompressionStream(\`gzip\`));if(r.length!==e*t*4)throw Error(\`画像の大きさが合いません\`);return{width:e,height:t,data:new Uint8ClampedArray(r.buffer,r.byteOffset,r.byteLength)}}var io=Math.PI/180,ao=30*io,oo=35*io,so=(e,t,n)=>Math.min(n,Math.max(t,e)),co=e=>document.getElementById(e);async function lo(){let e=co(\`msg\`),t=JSON.parse(co(\`holo-data\`).textContent),a=new Map;for(let[e,n]of Object.entries(t.images))a.set(e,await ro(n));let o=zi(Ni(t.card).card,a),s=co(\`stage\`),{canvas:c,renderer:l}=await r(co(\`view\`),e=>new Ga(e,o),t=>{e.textContent=t?\`描画の準備をやり直しています…\`:\`読み込み中…\`});(t.look?.gamut===\`display-p3\`||t.look?.gamut!==\`srgb\`&&matchMedia(\`(color-gamut: p3)\`).matches)&&l.setColorSpace(\`display-p3\`);let u=0,d=0,f=co(\`flip\`);o.back&&(l.setBack(o.back),f.hidden=!1,f.addEventListener(\`click\`,()=>{u=u?0:Math.PI,le()}));let p=async()=>{for(let[e,n]of[[\`room\`,t.env],[\`outdoor\`,t.envOut]])if(n)try{let t=new Image;t.src=\`data:image/\${n.startsWith(\`UklG\`)?\`webp\`:\`png\`};base64,\${n}\`,await t.decode();let r=await createImageBitmap(t,{colorSpaceConversion:\`none\`,premultiplyAlpha:\`none\`});e===\`room\`?l.setEnv(r):l.setScenery(e,r)}catch{}};await p();let m={...to,...t.look},h=co(\`glowView\`);h.style.opacity=m.glow>0?String(m.glow):\`0\`;let g=m.glow>0?qi(c,h):()=>{},_=co(\`lightsBtn\`);_.hidden=!o.layers.some(e=>e.glow);let v=!1,b=1,x=0;_.addEventListener(\`click\`,()=>{v=!v,v&&(x=performance.now(),le()),_.textContent=v?\`💡\`:\`🌙\`,_.setAttribute(\`aria-label\`,v?\`電気をつける\`:\`電気を消す\`),_.classList.toggle(\`on\`,v),s.classList.toggle(\`off\`,v),H=!0});let S=o.layers.map((e,t)=>m.layerOn?.[t]!==!1),C=Nn(m.depths,o.layers.length),w=Jn(o,S),T=m.light===\`phone\`&&!w?\`room\`:re(m.light)||\`room\`,D=T===m.light?void 0:ne.find(e=>e.id===T),O=D?D.elev??45:m.elev,k=D?.ambient??m.ambient,A=D?.room??m.room,j=o.layers.some(e=>e.motion===\`portrait\`),M=Kn(o)||j,N=j?-16:-13.18,P=Xn(o)&&!M&&o.layers.every(e=>e.kind===\`static\`&&!e.motion),F=()=>{let e=P?Ln(o,T):void 0;return typeof e==\`object\`?-e.shop*io:0},I=!!F(),L={rx:F(),ry:M?N*io:0},R={...L},z=matchMedia(\`(prefers-reduced-motion: reduce)\`),B=!z.matches,V=!1,ee=!1,H=!0,te=co(\`reloadView\`);te.onclick=()=>location.reload(),i(c,{notice:co(\`restoreDrawing\`),message:co(\`restoreNote\`),action:te,advice:\`表示が戻らない場合は、もう一度読み込んでください。\`,restore(){l.restore(),H=!0,fe.redraw(),n(),p().then(()=>{H=!0})}});let U={x:0,y:0,t:0},W={rx:0,ry:0},ie=co(\`sensor\`),G={zoom:1,pan:[0,0]};function ae(){le(),I=!1,B=!1,W.rx=W.ry=0,V||(L={...R})}let K=null,oe=Sn({stage:s,card:()=>({size:[o.cardSize[0],o.cardSize[1]],w0:[o.w0[0],o.w0[1]],seeThrough:!!o.seeThrough}),lightAtEye:()=>T===\`phone\`,toast(t){e.textContent=t},session(e){K=e,e&&v&&_.click(),e||(h.style.opacity=String(m.glow)),H=!0}}),se=\`\`,ce=0,le=()=>{clearTimeout(ce),e.textContent===se&&(e.textContent=\`\`)};new MutationObserver(()=>{s.matches(\`.rubbing, .peeling\`)&&le()}).observe(s,{attributeFilter:[\`class\`]});let q=()=>{le(),T!==\`shop\`||u||s.matches(\`.rubbing, .peeling\`)||!Xn(o)||(e.textContent=se=V?\`上下にゆっくり傾けると、色が浮かびます\`:fe.panning?\`「傾ける」を押して上へなぞると、色が浮かびます\`:\`上へゆっくりなぞると、色が浮かびます\`,ce=window.setTimeout(le,5200))},{desk:ue}=t,de=e=>\`data:image/webp;base64,\`+e,fe=rt(s,{desks:{list:ue?[ue]:[],picture:(e,t)=>de(ue[t]),thumb:()=>de(ue.thumb)},view:G,pause:ae,phoneLight:w,quick:P?{canFind:()=>!u&&!v&&!K&&T!==\`phone\`,find(){u||v||K||T===\`phone\`||(V&&(Ce.reset(),we={rx:0,ry:0}),ae(),L={rx:F(),ry:0},I=!!L.rx,H=!0)}}:void 0,openAR:()=>{e.textContent=\`\`,oe.open(fe)},front:co(\`front\`),flip:f,sensor:ie,message:e,light(e){T=e;let t=ne.find(t=>t.id===e);e===m.light?{elev:O,ambient:k,room:A}=m:(O=t.elev??45,k=t.ambient,A=t.room),v&&_.click(),V&&I&&(L={...we},I=!1),V||u||!I&&(!F()||B||L.rx||L.ry)||(L={rx:F(),ry:0},I=!!L.rx),H=!0,q()},auto(){I=!1,B=!B,W.rx=W.ry=0,B||(L={...R})}});e.textContent=\`\`,fe.show(!0);let pe=it(s,l,()=>{H=!0}),me=typeof t.second==\`string\`&&/^data:image\\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(t.second)?t.second:\`\`,he=y(t.scratchArt);pe.show(!0,{second:me,scratchPad:!me&&t.scratchPad===!0,scratchArt:he}),!me&&t.scratchPad&&he&&pe.start(!1),q();let ge=()=>{G.zoom=1,G.pan=[0,0],H=!0};s.addEventListener(\`wheel\`,e=>{e.preventDefault(),ae(),l.zoomAt(G,e.clientX,e.clientY,G.zoom*Math.exp(-.0015*e.deltaY))},{passive:!1}),s.addEventListener(\`dblclick\`,ge);let _e=new En,ye=new An;z.addEventListener(\`change\`,()=>{z.matches&&ae(),H=!0});let be=new Map,xe,Se,J=null;s.addEventListener(\`pointerdown\`,e=>{if(!(e.target.closest(\`button\`)||be.size>=2||e.button!==0)){be.set(e.pointerId,{x:e.clientX,y:e.clientY});try{s.setPointerCapture(e.pointerId)}catch{}if(be.size===2){let[e,t]=[...be.values()];xe=Cn(G,e,t),ae(),Se=void 0,J=null,ee=!1,W.rx=W.ry=0}else fe.panning?(ae(),Se={...G,x:e.clientX,y:e.clientY}):V||(J=e.pointerId,ee=!0,_e.take(l.pickClient(e.clientX,e.clientY),Math.cos(d)<0),ae(),U={x:e.clientX,y:e.clientY,t:performance.now()})}}),s.addEventListener(\`pointermove\`,e=>{if(!be.has(e.pointerId))return;if(be.set(e.pointerId,{x:e.clientX,y:e.clientY}),be.size===2&&xe){let[e,t]=[...be.values()];l.pinch(G,xe,e,t);return}if(Se){l.zoomAt(G,e.clientX,e.clientY,Se.zoom,Se);return}if(e.pointerId!==J)return;let t=s.getBoundingClientRect(),n=performance.now(),r=Math.max(1,n-U.t)/1e3,i=2.4/Math.sqrt(G.zoom),a=(e.clientY-U.y)/t.height*i*ao,o=(e.clientX-U.x)/t.width*i*oo;L={rx:so(L.rx+a,-1.3*ao,1.3*ao),ry:so(L.ry+o,-1.3*oo,1.3*oo)},W.rx=W.rx*.6+a/r*.4,W.ry=W.ry*.6+o/r*.4,U={x:e.clientX,y:e.clientY,t:n}});let Y=e=>{be.delete(e.pointerId)&&(Se=xe=void 0,e.pointerId===J&&(J=null,ee=!1,performance.now()-U.t>80?W.rx=W.ry=0:(W.rx*=.6,W.ry*=.6)))};s.addEventListener(\`pointerup\`,Y),s.addEventListener(\`pointercancel\`,Y),s.addEventListener(\`lostpointercapture\`,Y),co(\`front\`).addEventListener(\`click\`,()=>{ge(),I=!1,L={rx:0,ry:0},W.rx=W.ry=0,B=!1,we={rx:0,ry:0},Ce.reset()});let Ce=new pn({recenterSec:4,deadbandDeg:.05,limitDeg:30});typeof DeviceOrientationEvent<\`u\`&&matchMedia(\`(pointer: coarse)\`).matches||(ie.hidden=!0);let we={rx:0,ry:0},Te=0;ie.addEventListener(\`click\`,async()=>{if(V){clearTimeout(Te),V=!1,ie.classList.remove(\`on\`),e.textContent=\`\`;return}if(!window.isSecureContext){e.textContent=\`このページの開き方では傾きセンサーが使えません。指で動かしてください\`;return}let t=DeviceOrientationEvent;if(typeof t.requestPermission==\`function\`)try{if(await t.requestPermission()!==\`granted\`){e.textContent=\`傾きセンサーが許可されませんでした\`;return}}catch{e.textContent=\`傾きセンサーが使えません\`;return}V=!0,we={rx:0,ry:0},B=!1,Ce.reset(),ie.classList.add(\`on\`),e.textContent=\`今の持ち方が正面です
持ち替えると、数秒で正面も変わります\`;let n=Ee;Te=window.setTimeout(()=>{V&&Ee===n&&(ie.click(),e.textContent=\`センサーの値が届かないため、指での操作に戻しました\`)},1500)});let Ee=0;window.addEventListener(\`deviceorientation\`,e=>{if(!V||document.hidden||e.beta===null||e.gamma===null)return;Ee++;let t=screen.orientation?.angle??Number(window.orientation??0),n=Ce.update(e.alpha??0,e.beta,e.gamma,t,performance.now());n&&(we=n,L={rx:so(n.rx+(I?F():0),-ao*1.3,ao*1.3),ry:so(n.ry,-oo*1.3,oo*1.3)})});let De=qn(o),Oe=performance.now(),ke=performance.now(),Ae=\`\`,je=e=>{let n=Math.min(.1,(e-ke)/1e3);if(ke=e,!ee&&Math.abs(W.rx)+Math.abs(W.ry)>.002){L={rx:so(L.rx+W.rx*n,-1.3*ao,1.3*ao),ry:so(L.ry+W.ry*n,-1.3*oo,1.3*oo)};let e=Math.exp(-n*7);W.rx*=e,W.ry*=e}if(B&&!V&&!K&&!ee&&!xe){let t=M?Math.max(0,(e-Oe)/1e3-1.2):e/1e3;if(!z.matches&&(!M||t>0)){let e=!v&&!u?Ln(o,T):void 0;L=ye.step(n,R,De||M,fe.speed,e)}else{let e=M?18*Math.sin(t*.6+Math.asin(N/18)):(De?18:9)*Math.sin(t*(De?.6:.55)+1);L={rx:4*io*Math.sin(t*.9),ry:io*e}}}else ye.reset();let r=1-Math.exp(-n*9);if(R.rx+=(L.rx-R.rx)*r,R.ry+=(L.ry-R.ry)*r,K||fe.sync(T,m.azim,O,B,!!u,V),d+=(u-d)*(1-Math.exp(-n*8)),Math.abs(u-d)<1e-4&&(d=u),l.lost){requestAnimationFrame(je);return}let i=K?.step(c.clientWidth,c.clientHeight);if(K&&!i){requestAnimationFrame(je);return}K&&(oe.arStatus(K),h.style.opacity=String(m.glow*(1-.7*K.ghost))),l.resize(Math.min(1.6,window.devicePixelRatio||1),K?void 0:fe.frame);{let e=v?.006:1;b+=(e-b)*(1-Math.exp(-n*(v?4:6))),Math.abs(e-b)<.002&&(b=e)}let a=(1-b)/.994*(1+(v?(e-x)/1e3:0)/4)**-1.2,s=K?void 0:z.matches?0:Math.max(.001,n),f=_e.step(n,ee,!K&&!V&&G.zoom===1&&!z.matches,s!==void 0),p=fe.age,_=fe.peel.step(n),y=_===void 0?1:fe.peel.linerIn,w=[K?.seq,fe.surface,p,_,y,f?.height.toFixed(6),f?.rx.toFixed(5),f?.ry.toFixed(5),s!==void 0,s===0,f?.contactX,f?.contactY,f?.flex?.toFixed(4),R.rx.toFixed(5),R.ry.toFixed(5),G.zoom.toFixed(4),...G.pan,V,d.toFixed(4),T,O,c.width,c.height,b.toFixed(3),a.toFixed(3)].join(\`|\`);if(w!==Ae||H||s!==void 0&&l.cameraSettling){Ae=w,H=!1;let e=ne.find(e=>e.id===T),n={power:m.power,ambient:k,room:A,angleOffset:m.angleOffset,periodScale:m.periodScale,grain:m.grain,noBlend:m.noBlend,view:0,spinAA:!0,noGlare:!!m.noGlare,...C?{depths:C}:{},order2:m.order2,blaze:m.blaze,multiplex:m.multiplex,scratch:m.scratch,iridescence:m.iridescence,filmNm:m.filmNm,defect:m.defect,lit:b,glowLevel:a},r={showBody:!0,hold:f,age:p,peel:_,linerIn:y,galleryDt:s,second:_===void 0?void 0:pe.second,liner:E(t.liner),linerPower:t.linerPower,rub:K?void 0:pe.rub,rubLocked:!K&&pe.locked,bounce:fe.bounce,behind:fe.behind,rot:Qa(R.rx,R.ry),tiltGeometry:!V,...G,square:m.flat,flip:d,light:e,lightDir:ve(O,m.azim),exposure:m.exposure,parallax:m.parallax,sigma:m.sigma,holoGain:m.holoGain,over:m.over,cross:m.cross,darkness:m.darkness,layerOn:S,tune:n};l.draw(i?xn(r,i):r,fe.projectDesk),pe.frost(!K&&o.stock===\`frost\`&&(_===void 0?Math.cos(d)>0:!(pe.second&&_===1))?o.studio?.surface.haze??0:null,o.studio?.surface.opacity??100),i||_!==void 0||Math.cos(d)>0?g():h.getContext(\`2d\`).clearRect(0,0,h.width,h.height)}requestAnimationFrame(je)};requestAnimationFrame(je)}lo().catch(e=>{let t=co(\`reloadView\`);co(\`msg\`).textContent=\`\`,co(\`restoreNote\`).textContent=\`シールを表示できませんでした。\`+e.message,t.onclick=()=>location.reload(),t.hidden=co(\`restoreDrawing\`).hidden=!1})})();`;export{e as default};