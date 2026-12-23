/* sw.js — offline support for mobile.html. Needs https:// (or http://localhost); it is simply skipped from file://.
   Two caches:  upi-shell-<version>  the app itself (pre-cached on install)
                upi-text-<version>   Bible text files: cached the first time a book is read, or all at once from
                                     the "Download for offline" button in the app menu (the page fills this cache). */
const VERSION = "1.26.0";
const SHELL = `upi-shell-${VERSION}`, TEXT = `upi-text-${VERSION}`;
const SHELL_FILES = [
  "./", "mobile.html", "mobile.css", "manifest.webmanifest", "bible/manifest.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "js/registry.js", "js/core.js", "js/books.js", "js/audio-times.js", "js/audio-times-greek.js", "js/player.js", "js/scripture.js", "js/bible-popout.js", "js/search.js",
  "js/render.js", "js/modal.js", "js/mobile.js", "js/glossary.js", "js/translit.js", "js/interlinear.js",
  "data/categories.js", "data/tags.js", "data/01-torah-history.js", "data/02-psalms.js", "data/03-wisdom-lamentations.js",
  "data/04-prophets.js", "data/05-deuterocanon.js", "data/06-new-testament.js", "data/07-book-of-mormon.js",
  "data/08-pseudepigrapha-apocrypha.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("upi-") && k !== SHELL && k !== TEXT).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isText = url => /\/bible\/(?!manifest\.js)/.test(url.pathname) || /\/bible-[a-z]+\.js$/.test(url.pathname);

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (isText(url)) {                                   // text: cache first, then keep what the network returns
    e.respondWith(caches.open(TEXT).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(caches.open(SHELL).then(async c => {   // app: cached copy now, refreshed in the background
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
