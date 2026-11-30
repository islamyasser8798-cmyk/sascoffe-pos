var C="saspos-v3";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","./manifest.json","./icon-192.png"])}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var u=e.request.url;
  if(e.request.method!=="GET") return;
  if(u.indexOf("script.google.com")>=0||u.indexOf("products.json")>=0) return; // API + catalog: always live
  // shell: network-first so updates land immediately, cache as offline fallback
  e.respondWith(fetch(e.request).then(function(r){
    var cp=r.clone(); caches.open(C).then(function(c){c.put(e.request,cp)}); return r;
  }).catch(function(){return caches.match(e.request).then(function(h){return h||caches.match("./")})}));
});
