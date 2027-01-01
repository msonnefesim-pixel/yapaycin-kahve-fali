const CACHE='yapaycin-web-y252';
const TAROT_ASSETS=[
  ...Array.from({length:22},(_,i)=>'./tarot-assets/ar'+String(i).padStart(2,'0')+'.jpg'),
  ...['wa','cu','sw','pe'].flatMap(suit=>Array.from({length:14},(_,i)=>'./tarot-assets/'+suit+String(i+1).padStart(2,'0')+'.jpg')),
  './tarot-assets/back.jpg'
];
const FILES=['./','./index.html?v=Y252','./fortune-memory.js?v=Y202','./local-fortune-engine.js?v=Y183','./games.js?v=5','./tarot-engine.js?v=Y221','./numerology-engine.js?v=3','./fortune-extra-engine.js?v=8','./secret-room.html','./tarot-room.html?v=Y222','./tarot-four-mode.html?v=F002&test=1','./tarot-four-mode.js?v=F002','./nature-room.html?v=D009','./kalp-uyumu.html?v=K018','./secret-seal-engine.js?v=15','./manifest.webmanifest','./icons/icon.svg?v=Y252','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...FILES,...TAROT_ASSETS])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
  if(event.request.mode==='navigate'){
    event.respondWith(
      fetch(event.request)
        .then(response=>{
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(event.request,copy));
          return response;
        })
        .catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html')))
    );
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));
});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus' in client)return client.focus();}if(clients.openWindow)return clients.openWindow('./');}));});
