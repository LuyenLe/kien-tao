/* Giữ vỏ ứng dụng để dùng không cần mạng. Không bao giờ chạm vào dữ liệu người dùng.
   Đổi V mỗi khi đổi tệp. */
const V = 'kt-2', F = ['./', 'index.html', 'style.css', 'core.js', 'finance.js', 'health.js', 'insight.js', 'coach.js', 'sample.js', 'store.js', 'base.js', 'home.js', 'talk.js', 'life.js', 'money.js', 'see.js', 'mine.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', ...['alegreya-latin-500-italic', 'alegreya-vietnamese-500-italic', 'be-vietnam-pro-latin-400-normal', 'be-vietnam-pro-latin-600-normal', 'be-vietnam-pro-vietnamese-400-normal', 'be-vietnam-pro-vietnamese-600-normal'].map(f => `fonts/${f}.woff2`)];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kt-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
