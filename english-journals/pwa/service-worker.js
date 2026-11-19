const scope = self.registration.scope;
const cachePrefix = `english-journals:${JSON.stringify(scope)}:`;
const cacheName = `${cachePrefix}${revision}`;
const urls = new Set(files.map((file) => new URL(file, scope).href));
const indexUrl = new URL("index.html", scope).href;

self.addEventListener("install", (event) => {
  const requests = [...urls].map((url) => new Request(url, { cache: "reload" }));
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(requests)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      const outdated = names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName);
      await Promise.all(outdated.map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { method, mode, url } = event.request;
  if (method !== "GET") {
    return;
  }

  const navigationUrl = mode === "navigate" ? new URL(url) : null;
  const pageUrl = navigationUrl ? navigationUrl.origin + navigationUrl.pathname : url;
  const cacheUrl = pageUrl === scope ? indexUrl : pageUrl;
  if (urls.has(cacheUrl)) {
    event.respondWith(caches.match(cacheUrl, { cacheName }));
  }
});
