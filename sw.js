// Offline cache: the whole app works without internet after the first open.
const CACHE='wuertbuerg-v41';
const FILES=["./", "index.html", "manifest.json", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "pics/01_family.jpg", "pics/02_market.jpg", "pics/03_train.jpg", "pics/04_doctor.jpg", "pics/05_beach.jpg", "pics/06_park.jpg", "pics/07_classroom.jpg", "pics/08_cooking.jpg", "pics/09_city.jpg", "pics/10_mountain.jpg", "pics/11_office.jpg", "pics/12_children.jpg", "pics/13_supermarket.jpg", "pics/14_playground.jpg", "pics/15_gym.jpg", "pics/16_airport.jpg", "pics/17_garden.jpg", "pics/18_museum.jpg", "pics/19_cafe.jpg", "pics/20_winter.jpg", "pics/21_bus.jpg", "pics/22_living.jpg", "pics/23_laundry.jpg", "pics/24_football.jpg", "pics/25_wedding.jpg", "pics/26_library.jpg", "pics/27_construction.jpg", "pics/28_hairdresser.jpg", "pics/29_restaurant.jpg", "pics/30_swimming.jpg", "pics/p31.jpg", "pics/p32.jpg", "pics/p33.jpg", "pics/p34.jpg", "pics/p35.jpg", "pics/p36.jpg", "pics/p37.jpg", "pics/p38.jpg", "pics/p39.jpg", "pics/p40.jpg", "pics/p41.jpg", "pics/p42.jpg", "pics/p43.jpg", "pics/p44.jpg", "pics/p45.jpg", "pics/p46.jpg", "pics/p47.jpg", "pics/p49.jpg", "pics/p50.jpg", "pics/p51.jpg", "pics/p52.jpg", "pics/p53.jpg", "pics/p54.jpg", "pics/p56.jpg", "pics/p57.jpg", "pics/p59.jpg", "pics/p60.jpg", "pics/p61.jpg", "pics/p62.jpg", "pics/p63.jpg", "pics/p64.jpg", "pics/p66.jpg", "pics/p67.jpg", "pics/p68.jpg", "pics/p70.jpg", "pics/p71.jpg", "pics/p72.jpg", "pics/p73.jpg", "pics/p74.jpg", "pics/p75.jpg", "pics/p76.jpg", "pics/p77.jpg", "pics/p78.jpg"];
// a picture keeps its name for ever, so it is taken over from the previous version instead of being loaded again
async function fill(){
  const c=await caches.open(CACHE);
  await Promise.all(FILES.map(async f=>{
    const old=f.startsWith('pics/')&&await caches.match(f);
    if(old&&old.ok&&/^image/.test(old.headers.get('content-type')||''))return c.put(f,old);
    const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error(f+' '+r.status);return c.put(f,r);
  }));
}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// the page asks which version is in charge
self.addEventListener('message',e=>{if(e.data==='version'&&e.ports[0])e.ports[0].postMessage(CACHE);});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const u=new URL(q.url),own=u.origin===self.location.origin;
  // Kept are only the files of the app and its fonts. Everything else goes straight to the network: the episode list, the sounds (Safari asks
  // for byte ranges, which this cache cannot answer) and the translator, whose addresses differ only behind the question mark.
  if(q.destination==='audio'||(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  // the page itself: network first so updates arrive, cache when offline
  if(q.mode==='navigate'){
    e.respondWith(fetch(q).then(r=>{if(r.ok&&/\/(index\.html)?$/.test(u.pathname)){const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));}return r;}).catch(()=>caches.match('index.html')));return;
  }
  e.respondWith(caches.match(q,{ignoreSearch:own}).then(hit=>hit||fetch(q).then(r=>{
    if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(q,copy));}return r;})));
});
