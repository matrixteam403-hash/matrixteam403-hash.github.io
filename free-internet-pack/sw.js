/* پک اینترنت آزاد: offline cache. Bump VERSION when files change. */
var VERSION='fip-v3b-20270101';
var CORE=['./','index.html','style.css','app.js','data/tools.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/Vazirmatn-Regular.woff2','fonts/Vazirmatn-Bold.woff2','fonts/Vazirmatn-ExtraBold.woff2','GUIDE.md','TOOLS.md','caption.txt'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* network first for pages and data, cache fallback for offline */
  e.respondWith(fetch(e.request).then(function(r){
    if(r&&r.ok&&!/\.zip$/.test(u.pathname)){var cp=r.clone();caches.open(VERSION).then(function(c){c.put(e.request,cp);});}
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html');});}));
});
