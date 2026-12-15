// Only cache the public resources of this application.
const prefix = 'forj-offline-' + self.registration.scope + ':'
const version = '0.23'
const cacheName = prefix + version
const root = new URL(self.registration.scope)
const index = new URL('index.html', root).href
const assets = [
  'index.html','manifest.webmanifest','icon.svg',
  ...[180,192,512,'maskable'].map(n=>'icons/book-'+n+'.png'),
  ...['a2','b1','b2','c1'].map(level=>'covers/'+level+'.jpg'),
  'style.css?v=0.20','library.js?v=0.23','study.js?v=0.20','backup.js?v=0.23','cloud.mjs','archive.mjs','sync-crypto.mjs',
  'app.js?v=0.21','pwa.js?v=0.21','vocab.js?v=0.8','grammar.js?v=0.19',
  ...['lessons','napoli','lettere','ombra','grammar'].map(name=>name+'-data.js?v=0.19'),
  'vendor/pdfjs/build/pdf.min.mjs','vendor/pdfjs/build/pdf.worker.min.mjs',
  ...['openjpeg.wasm','qcms_bg.wasm','openjpeg_nowasm_fallback.js'].map(name=>'vendor/pdfjs/wasm/'+name),
  ...['Dingbats','Fixed','FixedBold','FixedBoldItalic','FixedItalic','Serif','SerifBold','SerifBoldItalic','SerifItalic','Symbol'].map(name=>'vendor/pdfjs/standard_fonts/Foxit'+name+'.pfb'),
  ...['Bold','BoldItalic','Italic','Regular'].map(name=>'vendor/pdfjs/standard_fonts/LiberationSans-'+name+'.ttf')
].map(path=>new URL(path,root).href)

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>
    cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET')return
  const url=new URL(req.url)
  if(url.origin!==root.origin)return
  const home=req.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===root.pathname+'index.html')
  const key=home?index:url.href
  if(!assets.includes(key))return
  event.respondWith(caches.open(cacheName).then(async cache=>{
    const hit=await cache.match(key)
    if(hit)return hit
    const response=await fetch(key)
    if(response.ok)await cache.put(key,response.clone()).catch(()=>{})
    return response
  }))
})
self.addEventListener('message',event=>{
  if(event.data==='activate')event.waitUntil(self.skipWaiting())
  if(event.data==='status'&&event.ports[0])event.waitUntil((async()=>{
    const cache=await caches.open(cacheName)
    const keys=new Set((await cache.keys()).map(req=>req.url))
    event.ports[0].postMessage({version,ready:assets.every(url=>keys.has(url))})
  })())
})
