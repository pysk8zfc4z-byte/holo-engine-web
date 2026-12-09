function e(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function t(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function n(e,t){let n=await new Response(new Blob([e]).stream().pipeThrough(t)).arrayBuffer();return new Uint8Array(n)}async function r(t){return[t.width,t.height,e(await n(new Uint8Array(t.data.buffer,t.data.byteOffset,t.data.byteLength),new CompressionStream(`gzip`)))]}async function i([e,r,i]){let a=await n(t(i),new DecompressionStream(`gzip`));if(a.length!==e*r*4)throw Error(`画像の大きさが合いません`);return{width:e,height:r,data:new Uint8ClampedArray(a.buffer,a.byteOffset,a.byteLength)}}var a=e=>JSON.stringify(e).replace(/</g,`\\u003c`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`),o=e=>e.replace(/<\/(script)/gi,`<\\/$1`).replace(/<!--/g,`<\\!--`),s=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function c(e,t){return`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>${s(e.title)}</title>
<style>
html,body{margin:0;height:100%;background:#0b0912;color:#eee;font-family:-apple-system,"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",system-ui,sans-serif;-webkit-text-size-adjust:100%}
body{display:flex;flex-direction:column;overscroll-behavior:none}
#stage{flex:1;min-height:0;position:relative;touch-action:none;user-select:none;-webkit-user-select:none}
#view{position:absolute;inset:0;width:100%;height:100%;display:block}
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
<div id="stage"><canvas id="view"></canvas></div>
<div id="bar">
<div id="lights"></div>
<div id="row"><button id="sensor" type="button">本体を傾けて見る</button><button id="front" type="button">正面にもどす</button></div>
<p id="msg">指で動かすと傾きます</p>
</div>
<script id="holo-data" type="application/json">${a(e)}<\/script>
<script>${o(t)}<\/script>
</body>
</html>
`}export{t as fromBase64,r as packPixels,a as safeJson,o as safeScript,e as toBase64,i as unpackPixels,c as viewerHtml};