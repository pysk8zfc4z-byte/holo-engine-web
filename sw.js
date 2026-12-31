/**
 * 圏外でも開けるようにする係（Service Worker）。手書きで、外の部品は使わない。
 * 1. 1 度開いた端末は、圏外でも始まる。
 * 2. index.html と、それが使う部品は、同じ版でそろってから保存する。
 * 3. 見本や部屋の絵は、1 度見た物だけを取っておく。つながる時は、いつも公開先の物を使う。
 */
const CACHE = 'holo-engine-v1';
/** Cache Storage は、同じ公開先のほかのアプリと共用。消してよいのは、この名前の物だけ */
const OWN = /^holo-engine-/;
const SCOPE = self.registration.scope;
/** 名前が中身ごとに変わる部品。中身が同じなので、保存した物をそのまま使ってよい */
const ASSETS = `${SCOPE}assets/`;
/** 名前が変わらない物。つながる時は公開先が先 */
const PICTURES = ['samples/', 'env/', 'ui/', 'local/cards/'].map((d) => SCOPE + d);
const SHELL = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'].map((f) => SCOPE + f);
/** 開く時に、公開先を待つ長さ（ms）。過ぎたら、保存してある版で始める */
const WAIT = 4000;
/** 絵を待つ長さ（ms）。過ぎたら、前に見た物を出す */
const SLOW = 2500;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
/** サーバーの Vary で、保存した物が見つからなくなるのを防ぐ */
const MATCH = {ignoreVary: true};

/** ページが直に指す部品 */
const partsOf = (html) => [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => new URL(m[1], SCOPE).href).filter((u) => u.startsWith(ASSETS));
/** 部品の中に名前が出てくる、ほかの部品 */
const namesIn = (text) => [...text.matchAll(/[\w.-]+-[\w-]{8}\.(?:js|css|webp|png|jpg|svg|woff2)/g)].map((m) => ASSETS + m[0]);
const isCode = (u) => /\.(?:js|css)$/.test(u);
const isPicture = (u) => PICTURES.some((d) => u.startsWith(d)) || SHELL.includes(u);

/** 保存してある物を返す。無ければ取ってきて保存する。取れなければ投げる。保存できない（端末がいっぱい）時は full に入れて、取れた物は返す */
async function part(c, u, full) {
  const hit = await c.match(u, MATCH);
  if (hit) return hit;
  const res = await fetch(u);
  if (res.status !== 200) throw new Error(`${u} ${res.status}`);
  await c.put(u, res.clone()).catch(() => full?.push(u));
  return res;
}

/** ページと、始めるのに要る部品をそろえる。1 つでも取れなければ投げる */
async function gather(res) {
  const html = await res.clone().text(), urls = partsOf(html);
  // 503 などのページや、このアプリではないページを、保存しない
  if (!res.ok || !urls.length) throw new Error(`index.html ${res.status}`);
  const c = await caches.open(CACHE);
  await Promise.all(urls.map((u) => part(c, u)));
  return urls;
}

/** 部品が使う部品までたどって保存し、そろった後で index.html を入れ替えて、前の版の部品を消す */
async function settle(res, urls) {
  const c = await caches.open(CACHE), live = new Set(urls), full = [];
  for (const u of live) {
    if (!isCode(u)) continue;
    let text;
    try { text = await (await part(c, u, full)).text(); } catch (e) {
      if (urls.includes(u)) throw e;
      // 名前に見えただけの字は、公開先に無い。つながらない時は、次に開いた時にやり直す
      if (!/ 404$/.test(e.message)) throw e;
      continue;
    }
    for (const n of namesIn(text)) live.add(n);
  }
  if (full.length) return;   // そろって保存できないので、前の版の控えをそのまま残す
  await c.put(`${SCOPE}index.html`, res);
  // もっと新しい係が入る途中なら、片づけはそちらに任せる
  if (self.registration.installing || self.registration.waiting) return;
  for (const req of await c.keys()) if (req.url.startsWith(ASSETS) && !live.has(req.url)) await c.delete(req);
}

const saved = async () => (await caches.open(CACHE)).match(`${SCOPE}index.html`, MATCH);

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map((u) => part(c, u).catch(() => {})));
    const res = await fetch(SCOPE, {cache: 'reload'});
    await settle(res.clone(), await gather(res));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (OWN.test(k) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

/** 係が入る前にページが読んだ絵を、ページから教わって保存する */
self.addEventListener('message', (e) => {
  const list = Array.isArray(e.data?.keep) ? e.data.keep.filter((u) => typeof u === 'string' && isPicture(u)) : [];
  if (list.length) e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of new Set(list)) await part(c, u).catch(() => {});
  })());
});

async function openPage(e) {
  const {searchParams} = new URL(e.request.url);
  const fresh = fetch(e.request.url, {cache: 'no-store', redirect: 'manual'}).then(async (res) => {
    if (res.type === 'opaqueredirect') return res;
    const urls = await gather(res);
    const copy = res.clone();
    e.waitUntil(settle(copy, urls).catch(() => {}));
    return res;
  });
  e.waitUntil(fresh.catch(() => {}).then(() => wait(1000)));
  const kept = await saved().catch(() => undefined);
  if (!kept) return fresh.catch(() => fetch(e.request));
  // 「更新する」を押して開いた時（?v=）は、遅くても新しい版を待つ
  if (searchParams.has('v')) return fresh.catch(() => kept);
  return Promise.race([fresh, wait(WAIT).then(() => kept)]).catch(() => kept);
}

async function asset(e) {
  const hit = await caches.match(e.request, {...MATCH, cacheName: CACHE}).catch(() => undefined);
  if (hit) return hit;
  const res = await fetch(e.request);
  if (res.status === 200) store(e, res.clone());
  return res;
}

async function picture(e) {
  const net = fetch(e.request).then((res) => {
    if (res.status === 200) store(e, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  try {
    // つながっているのに返ってこない回線では、前に見た物を出す
    const res = await Promise.race([net, wait(SLOW).then(() => kept(e))]) ?? await net;
    if (res.status < 500) return res;
    return (await kept(e)) ?? res;
  } catch (err) {
    const hit = await kept(e);
    if (hit) return hit;
    throw err;
  }
}
const kept = (e) => caches.match(e.request, {...MATCH, cacheName: CACHE}).catch(() => undefined);
/** 端末がいっぱいで保存できなくても、画面はそのまま動かす */
const store = (e, res) => e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, res)).catch(() => {}));

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url), here = url.origin + url.pathname;
  if (req.method !== 'GET' || url.origin !== self.location.origin || req.headers?.has('range')) return;
  if (req.mode === 'navigate') {
    if (here === SCOPE || here === `${SCOPE}index.html`) e.respondWith(openPage(e));
    return;
  }
  if (url.search) return;   // 新しい版の確かめ（?t=）などは、いつも公開先へ
  if (here.startsWith(ASSETS)) e.respondWith(asset(e));
  else if (isPicture(here)) e.respondWith(picture(e));
});
