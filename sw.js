/* Service worker do SIB/ATER. Sobe a versão (v1, v2…) sempre que mudar este arquivo ou os ícones. */
const VERSAO = 'sibater-v1';
const CASCA = ['offline.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(CASCA)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;   // Apps Script, Obter Crédito e fontes: sempre direto da rede, nunca do cache
  if (r.mode === 'navigate') {   // a página: sempre a versão mais nova; sem internet, mostra a tela "sem conexão"
    e.respondWith(fetch(r).catch(() => caches.match('offline.html')));
    return;
  }
  if (CASCA.some(a => u.pathname.endsWith('/' + a))) e.respondWith(caches.match(r).then(h => h || fetch(r)));   // ícones e manifest: do cache
});
