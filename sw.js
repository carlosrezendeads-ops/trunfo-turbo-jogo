// Trunfo Turbo — guarda o jogo no celular pra abrir rápido e jogar contra o computador sem internet.
const V = 'tt-v6';
const BASE = ['./', 'index.html', 'cartas.js', 'som.js', 'manifest.json', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.hostname.includes('peerjs')) return;
  if (u.origin === location.origin && !u.pathname.includes('/img/')) {
    // código: rede primeiro (pega atualização), cópia se estiver sem internet
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
  } else {
    // imagens, fontes e biblioteca: cópia primeiro
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })));
  }
});
