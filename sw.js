/* كاش بسيط: التطبيق يفتح من غير نت، وبيتحدث لوحده أول ما النت يبقى موجود */
var CACHE = 'english-from-zero-v32';
var ASSETS = ['./', './index.html', './app.js', './data.js', './part2.js', './readings.js', './videos.js', './say.js', './chat.js', './songs.js', './styles.css', './manifest.json'];

self.addEventListener('install', function (e) {
    e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
    e.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (c) { return caches.delete(c); }));
    }).then(function () { return self.clients.claim(); }));
});

/* الأول النت (بحد أقصى ٣.٥ ثانية)، ولو مفيش نت أو النت بطيء بنقرا من الكاش.
   أي رد جديد بيتحفظ في الكاش، فالتطبيق بيفضل شغال من غير نت. */
function later(ms) {
    return new Promise(function (r) { setTimeout(function () { r(null); }, ms); });
}
self.addEventListener('fetch', function (e) {
    var req = e.request;
    if (req.method !== 'GET') return;
    var net = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type !== 'opaque') {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
    });
    e.respondWith(
        Promise.race([net, later(3500)]).then(function (res) {
            if (res) return res;
            return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
        }).catch(function () {
            return caches.match(req).then(function (hit) { return hit || caches.match('./index.html'); });
        })
    );
});
