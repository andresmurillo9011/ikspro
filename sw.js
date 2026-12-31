const CACHE = "ikspro-v28";
const DATOS = "iks-datos"; // vencimientos para el recordatorio; no se borra al actualizar
const ARCHIVOS = ["./","./index.html","./tarjeta.js","./logo.webp","./equipos.webp","./icono.png","./icono512.png","./manifest.webmanifest"];
const DIAS_AVISO = 2;

self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));
});

self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==DATOS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

// Primero internet, para ver siempre la última versión; la copia guardada solo se usa sin conexión
self.addEventListener("fetch", e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin) return;
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{
    if(res.ok){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}
    return res;
  }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||(r.mode==="navigate"?caches.match("./index.html"):Response.error())));
});

// Recordatorio con la app cerrada (donde el navegador lo permite)
async function recordar(){
  const caja=await caches.open(DATOS),d=new Date();
  const hoy=[String(d.getDate()).padStart(2,"0"),String(d.getMonth()+1).padStart(2,"0"),d.getFullYear()].join("/");
  const ya=await caja.match("./_dia"),v=await caja.match("./_vence.json");
  if(!v||(ya&&await ya.text()===hoy)) return;
  d.setHours(0,0,0,0);
  const l=(await v.json()).filter(x=>{const n=Math.round((x.t-d)/864e5);return n>=0&&n<=DIAS_AVISO});
  if(!l.length) return;
  await self.registration.showNotification(`${l.length} cliente${l.length===1?"":"s"} por avisar`,{body:l.slice(0,3).map(x=>x.n).join(", ")+(l.length>3?` y ${l.length-3} más`:"")+". Toca para escribirles.",icon:"icono.png",tag:"iks-vence"});
  await caja.put("./_dia",new Response(hoy));
}
self.addEventListener("periodicsync", e=>{if(e.tag==="iks-vence") e.waitUntil(recordar())});

self.addEventListener("notificationclick", e=>{
  e.notification.close();
  const cobro=e.notification.tag==="iks-vence";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    if(cs.length) return cs[0].focus().then(c=>{if(cobro)c.postMessage("avisar")});
    return self.clients.openWindow(cobro?"./#avisar":"./");
  }));
});
