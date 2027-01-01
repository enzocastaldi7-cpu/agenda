var C='agenda-v1.3',F=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){
 return c.add('index.html').then(function(){return Promise.all(F.slice(1).map(function(u){return c.add(u).catch(function(){})}))});
}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){
  if(r)return r;
  return fetch(e.request).catch(function(){return caches.match('index.html')});
 }));
});
