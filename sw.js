// Fa funzionare l'app senza internet. Prima la rete (così gli aggiornamenti arrivano subito), poi la copia salvata.
// Se aggiungi un file all'app, mettilo in FILE e aumenta il numero di versione.
const CACHE = "a7v-gastone-v2";
const FILE = ["./", "index.html", "css/stile.css", "js/app.js", "js/cerca.js", "data/schede.js",
  "img/sfondo.svg", "img/icona-192.png", "img/icona-512.png", "manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(nomi => Promise.all(nomi.filter(n => n.startsWith("a7v-gastone-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
