// Noms occitans des communes de Dordogne : fonctionnement hors connexion
const V="noms-20261228133034";
const BASE=["./", "index.html", "data.json", "communes.geojson", "dep.json", "cle.json", "modifications.json", "manifest.json", "img/icone-192.png", "img/favicon-32.png", "img/dordonha.png", "img/novelum.png", "img/panneau-grignols.jpg", "img/panneau-roque-gageac.jpg", "img/lieu-dit-las-servas.jpg", "img/place-coderc.jpg", "img/decor-jour.svg", "img/decor-nuit.svg", "img/decor-jour-tel.svg", "img/decor-nuit-tel.svg", "img/astre-jour.svg", "img/astre-nuit.svg", "img/etoiles.svg", "img/carte-affiche.json", "vendor/montserrat.css", "vendor/leaflet/leaflet.min.css", "vendor/leaflet/leaflet.min.js", "vendor/fonts/montserrat-400-normal-latin.woff2", "vendor/fonts/montserrat-500-italic-latin.woff2", "vendor/fonts/montserrat-500-normal-latin.woff2", "vendor/fonts/montserrat-600-italic-latin.woff2", "vendor/fonts/montserrat-600-normal-latin.woff2", "vendor/fonts/montserrat-700-normal-latin.woff2", "vendor/fonts/montserrat-800-normal-latin.woff2", "acces.json", "data.gz.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  // toujours demander au site s'il y a plus récent (évite de garder une ancienne version jusqu'à 10 min)
  e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); return r} return garde(e.request).then(g=>g||r)})
    .catch(()=>garde(e.request).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):Response.error()))))});
// une image qui ne répond pas : celle déjà gardée, jamais la page à la place
function garde(q){return caches.match(q,{ignoreSearch:true})}
