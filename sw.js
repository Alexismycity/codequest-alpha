const releaseId = "82627a24319baf";
const assetPaths = ["./art/catacombs.webp","./art/realms.webp","./art/tidelight.webp","./assets/campaign-WeiDXv3N.js","./assets/cinzel-latin-600-normal-CH_LB4su.woff","./assets/cinzel-latin-600-normal-Dd5YO2UX.woff2","./assets/crimson-text-latin-600-normal-BLvyr2CS.woff2","./assets/crimson-text-latin-600-normal-DrBK31Eo.woff","./assets/editor-Bv6lOOcv.js","./assets/emscripten-module-uFzwHH0Y.wasm","./assets/emscripten-module.browser-BcR5qphc.js","./assets/ffi-Boa1QuFa.js","./assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff","./assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2","./assets/index-CBe_PuTv.js","./assets/index-CLc0oAP-.css","./assets/inter-latin-400-normal-C38fXH4l.woff2","./assets/inter-latin-400-normal-CyCys3Eg.woff","./assets/inter-latin-500-normal-BL9OpVg8.woff","./assets/inter-latin-500-normal-Cerq10X2.woff2","./assets/inter-latin-600-normal-CiBQ2DWP.woff","./assets/inter-latin-600-normal-LgqL8muc.woff2","./assets/react-BYqCGoBQ.js","./assets/skulpt-stdlib-zKoTSwXw.js","./assets/skulpt.min-NzlZ69WW.js","./assets/worker-BLopNKfC.js","./crest.svg","./index.html","./legal/codequest-license.txt","./legal/component-inventory.json","./legal/credits.html","./legal/embedded-notices.txt","./legal/pythonds-source.tar.gz","./legal/third-party-notices.txt","./legal/upstream-revisions.json","./manifest.webmanifest"];
// The build prepends releaseId and assetPaths. All URLs are relative to this registration.
const scope = new URL(self.registration.scope);
const cachePrefix = 'codequest-v1-' + scope.pathname + ':';
const cacheName = cachePrefix + releaseId;
const indexUrl = new URL('index.html', scope).href;
const assetDirectory = new URL('assets/', scope).href;
const files = assetPaths.map((path) => new URL(path, scope).href);
const knownAssets = new Set(files);
const htmlAliases = new Map([[scope.href, indexUrl]]);
for (const url of files) {
  if (url !== indexUrl && url.endsWith('.html')) htmlAliases.set(url.slice(0, -5), url);
}

// Keep two predecessors. An open document can remain on its original bundle
// while two releases install in quick succession, and still needs its hashed
// interpreter worker and lazy chunks. The next activation removes older data.
const previousReleases = names =>
  names.filter(name => name !== cacheName && name.startsWith(cachePrefix)).slice(-2);

async function saveAsset(cache, url) {
  // A static host may redirect index.html to the directory and other HTML to a clean URL.
  const response = await fetch(url === indexUrl ? scope.href : url, {
    mode: 'same-origin',
    credentials: 'same-origin',
    cache: 'reload',
  });
  const finalUrl = response.url;
  if (!response.ok || (finalUrl !== url && htmlAliases.get(finalUrl) !== url)) {
    throw new Error('Could not cache ' + new URL(url).pathname);
  }
  // Browsers reject redirected responses for a navigation with redirect mode "manual".
  // Store the final document bytes and headers as a direct response for future navigation.
  const entry = response.redirected
    ? new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      })
    : response;
  await cache.put(url, entry);
}

async function install() {
  const cache = await caches.open(cacheName);
  const results = await Promise.allSettled(files.map((url) => saveAsset(cache, url)));
  const failure = results.find((result) => result.status === 'rejected');
  if (failure) {
    await caches.delete(cacheName);
    throw failure.reason;
  }
  await self.skipWaiting();
}

self.addEventListener('install', (event) => event.waitUntil(install()));
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const previous = new Set(previousReleases(keys));
      await Promise.all(
        keys
          .filter((name) => name.startsWith(cachePrefix) && name !== cacheName && !previous.has(name))
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  ),
);

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const location = new URL(request.url);
  if (location.origin !== scope.origin) return;
  location.hash = '';
  const pageUrl = new URL(location.pathname, scope.origin).href;
  if (
    request.mode === 'navigate' &&
    (pageUrl === indexUrl ||
      htmlAliases.has(pageUrl) ||
      (knownAssets.has(pageUrl) && pageUrl.endsWith('.html')))
  ) {
    // Preserve the host's online sign-in and redirects. A transport failure uses the installed copy.
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(cacheName);
        const page = await cache.match(htmlAliases.get(pageUrl) || pageUrl, { ignoreVary: true });
        return page || Response.error();
      }),
    );
  } else if (knownAssets.has(location.href)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(cacheName);
        return (await cache.match(request, { ignoreVary: true })) || fetch(request);
      })(),
    );
  } else if (location.href.startsWith(assetDirectory)) {
    // An open document can still request its previous hashed worker or a lazy
    // chunk after this release takes control. Only look in this scope's cache.
    event.respondWith(
      (async () => {
        const previous = previousReleases(await caches.keys()).reverse();
        for (const name of previous) {
          const entry = await caches.match(request, { cacheName: name, ignoreVary: true });
          if (entry) return entry;
        }
        return fetch(request);
      })(),
    );
  }
});
