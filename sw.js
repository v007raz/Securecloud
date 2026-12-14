/* Secure Cloud service worker v2: system notifications (sound + vibration) for index.html and tap handling.
   Keep this file next to index.html and named exactly "sw.js". No caching on purpose, so index.html is never served stale. */
var SCOPE=self.registration.scope;
function inScope(u){return typeof u==="string"&&u.indexOf(SCOPE)===0}
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("push",function(e){
 var d={};try{d=e.data?e.data.json():{}}catch(x){try{d={body:e.data.text()}}catch(y){}}
 var n=d.notification||d;
 e.waitUntil(self.registration.showNotification(n.title||"Secure Cloud",{body:n.body||"New message",tag:"chat-msg",renotify:true,vibrate:[200,100,200,100,200],silent:n.silent===true}));
});
self.addEventListener("notificationclick",function(e){
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){
  var mine=l.filter(function(c){return inScope(c.url)});
  var pick=mine.filter(function(c){return c.visibilityState==="visible"})[0]||mine[0];
  if(pick&&"focus" in pick)return pick.focus();
  return self.clients.openWindow(SCOPE);
 }));
});
