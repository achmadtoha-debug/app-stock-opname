const CACHE_NAME = 'si-opname-cache-v1';
const CATALOG_CACHE_NAME = 'si-opname-catalog-v1';

// Pre-cache ringan (gagal pada 1 file tidak membatalkan instalasi)
const SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './cloud-sync.js',
  './barcode-mutasi.js',
  './laporan-resmi.js',
  './kartu-stok.js',
  './impor-excel.js',
  './rekap-stok.js',
  './pin-supervisor.js',
  './tutup-buku.js',
  './sbbk-keranjang.js',
  './kontrol-audit-nusp.js',
  './harga-folio.js',
  './pwa-backup.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        SHELL_FILES.map(async (url) => {
          const resp = await fetch(url, { cache: 'reload' });
          if (resp && resp.ok) {
            await cache.put(url, resp);
          }
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== CATALOG_CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Jangan pernah cache API eksternal (Supabase, CDN, dll.) agar sync real-time tetap akurat
  if (url.origin !== self.location.origin) return;

  // Strategi khusus katalog NUSP (11.000+ baris): Cache-First agar ringan & cepat di HP/laptop
  if (url.pathname.endsWith('/nusp-katalog.json') || url.pathname === '/nusp-katalog.json') {
    event.respondWith(
      caches.open(CATALOG_CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) {
          return cached;
        }
        const netResp = await fetch(req);
        if (netResp && netResp.ok) {
          cache.put(req, netResp.clone());
        }
        return netResp;
      })
    );
    return;
  }

  // Strategi file aplikasi (HTML/JS/CSS/JSON/ikon): Network-First dengan fallback cache offline
  event.respondWith(
    fetch(req)
      .then((netResp) => {
        if (netResp && netResp.ok) {
          const copy = netResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return netResp;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          return (await cache.match('./index.html')) || (await cache.match('./'));
        }
        return new Response('Offline — file belum tersimpan di cache.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })
  );
});

self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (msg.type === 'REFRESH_CATALOG') {
    event.waitUntil(
      caches.open(CATALOG_CACHE_NAME).then(async (cache) => {
        const resp = await fetch('./nusp-katalog.json', { cache: 'reload' });
        if (resp && resp.ok) {
          await cache.put('./nusp-katalog.json', resp.clone());
        }
      })
    );
  }
});
