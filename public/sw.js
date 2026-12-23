// Makes the app work offline. Pages come from the network first, so updates arrive at once.
const CACHE = "daily-recap-v1";

async function cachePage(response) {
  const cache = await caches.open(CACHE);
  const html = await response.clone().text();
  const assets = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map((m) => m[1]);
  await cache.addAll(assets);
  await cache.put("/", response);
  // Drop files of older versions
  for (const request of await cache.keys()) {
    const path = new URL(request.url).pathname;
    if (path.startsWith("/assets/") && !assets.includes(path)) await cache.delete(request);
  }
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(fetch("/", { cache: "no-store" }).then((r) => {
    if (!r.ok) throw new Error(`Start page: ${r.status}`);
    return cachePage(r);
  }));
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
            event.waitUntil(cachePage(response.clone()).catch(() => {}));
          }
          return response;
        })
        .catch(async () => (await caches.match("/")) ?? Response.error()),
    );
  } else {
    event.respondWith(caches.match(request, { ignoreVary: true }).then((hit) => hit ?? fetch(request)));
  }
});
