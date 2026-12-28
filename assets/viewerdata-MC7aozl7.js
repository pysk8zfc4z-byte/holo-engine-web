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
<script id="holo-data" type="application/json">${o(e)}<\/script>
<script>${s(t)}<\/script>
</body>
</html>
`}export{e as VIEWER_LOOK_DEFAULTS,n as fromBase64,i as packPixels,o as safeJson,s as safeScript,t as toBase64,a as unpackPixels,l as viewerHtml};