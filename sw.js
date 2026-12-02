/* Secure Cloud service worker: lets the page show system notifications (sound + vibration)
   and handles taps. Keep this file next to index.html. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("push",function(e){
 var d={};try{d=e.data?e.data.json():{}}catch(x){try{d={body:e.data.text()}}catch(y){}}
 var n=d.notification||d;
 e.waitUntil(self.registration.showNotification(n.title||"Secure Cloud",{body:n.body||"New message",tag:"chat-msg",renotify:true,vibrate:[200,100,200,100,200],silent:false}));
});
self.addEventListener("notificationclick",function(e){
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
  for(var i=0;i<l.length;i++){if("focus" in l[i])return l[i].focus()}
  return self.clients.openWindow(self.registration.scope)
 }));
});
