// No caching on purpose: the leaderboard and recovery codes are live data.
// This worker only satisfies the "installable app" requirement; every request
// goes straight to the network, so nothing on the phone can go stale.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* network only, no respondWith */ });
