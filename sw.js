const CACHE_NAME = "ma-whats-dinner-v30";
const BASE = new URL("./", self.location);

const ASSET_FILES = [
  "index.html",
  "styles.css",
  "app.js",
  "meal-tastes.js",
  "data-seed.js",
  "recipe-details.js",
  "recipes-extra.js",
  "recipes-batch2.js",
  "rich-dinners.js",
  "food-photos.js",
  "protein-boosts.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/icon-maskable.svg",
];

/** Network-first so installed PWAs pick up header + daily joke updates */
const NETWORK_FIRST_LEAVES = new Set([
  "index.html",
  "styles.css",
  "app.js",
  "data-seed.js",
  "recipes-extra.js",
  "recipes-batch2.js",
  "food-photos.js",
  "sw.js",
  "manifest.webmanifest",
]);

const ASSETS = ASSET_FILES.map((path) => new URL(path, BASE).href);

function assetLeaf(url) {
  const basePath = new URL("./", self.location).pathname.replace(/\/$/, "") || "";
  let path = url.pathname.replace(/\/$/, "") || "/";
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || "/";
  }
  const leaf = path.replace(/^\//, "") || "index.html";
  return leaf;
}

function sameOrigin(url) {
  return url.origin === self.location.origin;
}

function isAppShell(request) {
  if (request.mode === "navigate") return true;
  if (!sameOrigin(new URL(request.url))) return false;
  const leaf = assetLeaf(new URL(request.url));
  return leaf === "index.html" || request.destination === "document";
}

function isNetworkFirstAsset(request) {
  if (!sameOrigin(new URL(request.url))) return false;
  const leaf = assetLeaf(new URL(request.url));
  return NETWORK_FIRST_LEAVES.has(leaf);
}

function networkFirst(request) {
  return fetch(request)
    .then((response) => {
      if (response && response.status === 200 && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    })
    .catch(() => offlineShellFallback(request));
}

async function offlineShellFallback(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const indexUrls = [
    new URL("index.html", BASE).href,
    new URL("./index.html", self.location).href,
  ];
  for (const href of indexUrls) {
    const page = await caches.match(href);
    if (page) return page;
  }
  return caches.match(request);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (!sameOrigin(new URL(request.url))) return;

  if (isAppShell(request) || isNetworkFirstAsset(request)) {
    event.respondWith(networkFirst(request));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});