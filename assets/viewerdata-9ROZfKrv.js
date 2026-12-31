import{r as e}from"./zip-BzViBHgh.js";async function t(e,t){let n=new Response(e).body,r=await new Response(n.pipeThrough(t)).arrayBuffer();return new Uint8Array(r)}var n=65535;function r(t){let r=Math.max(1,Math.ceil(t.length/n)),i=new Uint8Array(18+r*5+t.length),a=new DataView(i.buffer);i.set([31,139,8,0,0,0,0,0,0,255]);let o=10;for(let e=0;e<r;e++){let s=t.subarray(e*n,(e+1)*n);i[o]=+(e===r-1),a.setUint16(o+1,s.length,!0),a.setUint16(o+3,s.length^65535,!0),i.set(s,o+5),o+=5+s.length}return a.setUint32(o,e(t)>>>0,!0),a.setUint32(o+4,t.length>>>0,!0),i}function i(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=new Uint8Array(t.getUint32(e.length-4,!0)),r=10,i=0,a=e[3]!==0;if(a)throw Error(`このブラウザでは、このシールを読めません`);for(;!a;){if(e[r]>1)throw Error(`このブラウザでは、このシールを読めません`);a=e[r]===1;let o=t.getUint16(r+1,!0);n.set(e.subarray(r+5,r+5+o),i),r+=5+o,i+=o}return n}var a=e=>typeof CompressionStream>`u`?r(e):t(e,new CompressionStream(`gzip`)),o=e=>typeof DecompressionStream>`u`?i(e):t(e,new DecompressionStream(`gzip`)),s={glow:0,angleOffset:0,periodScale:1,grain:0,noBlend:!1};function c(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function l(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function u(e){return[e.width,e.height,c(await t(new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength),new CompressionStream(`gzip`)))]}async function d([e,n,r]){let i=await t(l(r),new DecompressionStream(`gzip`));if(i.length!==e*n*4)throw Error(`画像の大きさが合いません`);return{width:e,height:n,data:new Uint8ClampedArray(i.buffer,i.byteOffset,i.byteLength)}}var f=e=>JSON.stringify(e).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`),p=e=>e.replace(/<\/(script)/gi,`<\\/$1`).replace(/<!--/g,`<\\!--`),m=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function h(e,t){return`<!doctype html>
<html lang="${e.lang?.id??`ja`}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>${m(e.title)}</title>
<style>
html,body{margin:0;height:100%;background:#0b0912;color:#eee;font-family:-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",system-ui,sans-serif;-webkit-text-size-adjust:100%}
body{display:flex;flex-direction:column;overscroll-behavior:none}
#stage{flex:1;min-height:0;position:relative;touch-action:none;user-select:none;-webkit-user-select:none}
#view,#glowView{position:absolute;inset:0;width:100%;height:100%;display:block}
#glowView{pointer-events:none;mix-blend-mode:screen}
#stage::after{content:'';position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .8s}
#stage.off::after{opacity:.94}
#stage>canvas{z-index:1}
body>#msg{position:absolute;bottom:12px;width:100%;text-align:center}
#restoreDrawing{position:fixed;z-index:99;left:50%;top:50%;transform:translate(-50%,-50%);width:min(84%,23em);padding:16px;background:#292738;color:white;line-height:1.55;text-align:center;border-radius:14px}
#reloadView{display:block;margin:12px auto 0;min-height:44px;padding:6px 14px;border:0;border-radius:12px;background:#ded6ff;color:#201435;font:inherit}
[hidden]{display:none!important}
</style>
</head>
<body>
<div id="stage"><canvas id="view"></canvas><canvas id="glowView"></canvas><button id="lightsBtn" type="button" hidden aria-label="電気を消す">🌙</button></div>
<div hidden><button id="sensor" type="button">本体を傾けて見る</button><button id="front" type="button">正面にもどす</button><button id="flip" type="button" hidden>裏返す</button>
</div>
<p id="msg" role="status">読み込み中…</p>
<div id="restoreDrawing" hidden><span id="restoreNote" role="status"></span><button id="reloadView" type="button" hidden>もう一度読み込む</button></div>
<script id="holo-data" type="application/json">${f(e)}<\/script>
<script>${p(t)}<\/script>
</body>
</html>
`}export{p as a,h as c,f as i,o as l,l as n,c as o,u as r,d as s,s as t,a as u};