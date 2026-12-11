var e={glow:0,angleOffset:0,periodScale:1,grain:0,noBlend:!1};function t(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function n(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function r(e,t){let n=await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer();return new Uint8Array(n)}async function i(e){return[e.width,e.height,t(await r(new Uint8Array(e.data.buffer,e.data.byteOffset,e.data.byteLength),new CompressionStream(`gzip`)))]}async function a([e,t,i]){let a=await r(n(i),new DecompressionStream(`gzip`));if(a.length!==e*t*4)throw Error(`画像の大きさが合いません`);return{width:e,height:t,data:new Uint8ClampedArray(a.buffer,a.byteOffset,a.byteLength)}}var o=e=>JSON.stringify(e).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`),s=e=>e.replace(/<\/(script)/gi,`<\\/$1`).replace(/<!--/g,`<\\!--`),c=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function l(e,t){return`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>${c(e.title)}</title>
<style>
html,body{margin:0;height:100%;background:#0b0912;color:#eee;font-family:-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",system-ui,sans-serif;-webkit-text-size-adjust:100%}
body{display:flex;flex-direction:column;overscroll-behavior:none}
#stage{flex:1;min-height:0;position:relative;touch-action:none;user-select:none;-webkit-user-select:none}
#view,#glowView{position:absolute;inset:0;width:100%;height:100%;display:block}
#glowView{pointer-events:none;mix-blend-mode:screen}
#stage::after{content:'';position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .8s}
#stage.off::after{opacity:.94}
#stage>canvas{z-index:1}
#lightsBtn{position:absolute;left:10px;bottom:8px;z-index:2;font-size:13px;padding:6px 12px}
#bar{display:flex;flex-direction:column;gap:10px;padding:10px 14px calc(14px + env(safe-area-inset-bottom))}
#lights{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
button{font:inherit;font-size:15px;color:#eee;background:#211c33;border:1px solid #3b3358;border-radius:999px;padding:8px 14px;cursor:pointer}
button.on{background:#5b47c9;border-color:#8a78ff}
#row{display:flex;gap:8px;justify-content:center}
#msg{min-height:1.2em;margin:0;text-align:center;font-size:13px;color:#aaa}
[hidden]{display:none!important}
</style>
</head>
<body>
<div id="stage"><canvas id="view"></canvas><canvas id="glowView"></canvas><button id="lightsBtn" type="button" hidden>🌙 電気を消す</button></div>
<div id="bar">
<div id="lights"></div>
<div id="row"><button id="sensor" type="button">本体を傾けて見る</button><button id="front" type="button">正面にもどす</button><button id="flip" type="button" hidden>裏返す</button></div>
<p id="msg">指で動かすと傾きます</p>
</div>
<script id="holo-data" type="application/json">${o(e)}<\/script>
<script>${s(t)}<\/script>
</body>
</html>
`}export{e as VIEWER_LOOK_DEFAULTS,n as fromBase64,i as packPixels,o as safeJson,s as safeScript,t as toBase64,a as unpackPixels,l as viewerHtml};