// オフライン対応。画面とデータは最新を優先し、音声は一度聞いたものを保存する
const V='honki-1',CORE=['./','index.html','css/app.css','vendor/ts-fsrs.umd.js','data/content.js','data/audio.js',...['core','scenes','quiz','vocab','output','pages'].map(f=>`js/${f}.js`),'icons/icon.svg','manifest.webmanifest'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
  const put=x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x};
  e.respondWith(u.pathname.endsWith('.mp3')?caches.match(r).then(m=>m||fetch(r).then(put)):fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true})))});
