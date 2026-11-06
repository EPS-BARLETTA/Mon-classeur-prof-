/* Fonctionnement hors ligne : les fichiers sont servis depuis ce cache versionné.
   À chaque modification de l'application, augmenter CACHE pour que les appareils se mettent à jour. */
const CACHE = "classeur-v16";
const FILES = [
  "./", "index.html", "manifest.webmanifest",
  "assets/app.css", "assets/referentiel.js", "assets/ccf.js", "assets/app.js", "assets/icon.svg", "assets/icon-192.png", "assets/icon-512.png",
  "assets/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    /* Une page ouverte sur une ancienne version passe tout de suite à la nouvelle. */
    if (old.length) (await self.clients.matchAll({ type: "window" })).forEach(c => c.navigate(c.url).catch(() => {}));
  })());
});

/* Réseau d'abord, pour recevoir les mises à jour ; le cache prend le relais sans réseau
   ou si la connexion du gymnase ne répond pas en 2,5 secondes. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  /* no-cache : on ignore les 10 minutes de mémoire navigateur imposées par GitHub Pages. */
  const fresh = fetch(e.request.url, { cache: "no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  const cached = () => caches.match(e.request, { ignoreSearch: true })
    .then(hit => hit || (e.request.mode === "navigate" ? caches.match("index.html") : undefined));
  const slow = new Promise(res => setTimeout(() => cached().then(hit => hit && res(hit)), 2500));
  e.respondWith(Promise.race([fresh, slow]).catch(() => cached().then(hit => hit || Response.error())));
});
