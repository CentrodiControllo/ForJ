const forJApp=(()=>{
  let promptEvent,registration,ready=false,failed=false,updating=false
  const standalone=matchMedia('(display-mode: standalone)')
  const supported='serviceWorker' in navigator&&location.protocol!=='file:'
  const tr=(it,en)=>settings.lang==='it'?it:en
  const installed=()=>standalone.matches||navigator.standalone===true
  function markup(){
    return '<section class="card backup-panel" id="app-install"></section>'
  }
  function draw(){
    const box=document.getElementById('app-install')
    if(!box)return
    const info=installed()?tr('App aperta in modalità autonoma.','Running as a standalone app.'):
      promptEvent?tr('Apri ForJ direttamente dalla schermata iniziale o dal desktop.','Open ForJ from your home screen or desktop.'):
      tr('Su iPhone e iPad apri il sito in Safari e scegli Condividi → Aggiungi alla schermata Home. Su Android e computer cerca “Installa app” o “Aggiungi alla schermata Home” nel menu del browser.','On iPhone or iPad use Safari and choose Share → Add to Home Screen. On Android and desktop look for “Install app” or “Add to Home screen” in your browser menu.')
    const status=ready?tr('Pronto per l’uso offline','Ready for offline use'):
      failed||!supported?tr('Contenuti offline non disponibili. Riapri il sito online in un browser compatibile.','Offline content unavailable. Reopen the site online in a supported browser.'):
      tr('Preparazione in corso. Mantieni la connessione fino alla conferma.','Preparing offline content. Stay connected until ready.')
    box.innerHTML='<h3>'+tr('Installazione e uso offline','Installation and offline use')+'</h3><p>'+info+'</p>'+
      (promptEvent&&!installed()?'<button class="btn" id="install-now">'+tr('Installa ForJ','Install ForJ')+'</button>':'')+
      '<p role="status"><strong>'+status+'</strong> · '+(navigator.onLine?tr('Connesso','Online'):tr('Senza rete','Offline'))+'</p>'+
      '<p class="small">'+tr('Lezioni, romanzi, grammatica e lettore PDF restano sul dispositivo. I dati personali possono essere separati tra browser e app. Scarica un backup prima di cambiare ambiente.','Lessons, stories, grammar and the PDF reader stay on this device. The browser and app may have separate personal data. Download a backup before switching.')+'</p>'+
      (registration?.waiting?'<button class="btn secondary" id="update-now">'+tr('Aggiorna e riapri','Update and reload')+'</button>':'')
    const install=box.querySelector('#install-now')
    if(install)install.onclick=async()=>{
      const request=promptEvent
      promptEvent=null
      try{await request.prompt();await request.userChoice}catch{}finally{draw()}
    }
    const update=box.querySelector('#update-now')
    if(update)update.onclick=()=>{updating=true;registration.waiting?.postMessage('activate')}
  }
  function check(){
    const worker=navigator.serviceWorker.controller
    if(!worker)return
    const channel=new MessageChannel()
    channel.port1.onmessage=e=>{ready=e.data.ready;failed=!ready;channel.port1.close();draw()}
    worker.postMessage('status',[channel.port2])
  }
  function mount(){draw();if(supported)check()}
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;draw()})
  window.addEventListener('appinstalled',()=>{promptEvent=null;draw()})
  standalone.addEventListener?.('change',draw)
  window.addEventListener('offline',draw)
  window.addEventListener('online',()=>{draw();registration?.update().catch(()=>{})})
  if(supported){
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(updating)location.reload()
      else check()
    })
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
      registration=reg
      function watch(){
        const worker=reg.installing
        worker?.addEventListener('statechange',()=>{
          if(worker.state==='redundant'&&!reg.active)failed=true
          draw()
        })
      }
      reg.addEventListener('updatefound',watch)
      watch()
      draw()
      navigator.serviceWorker.ready.then(check)
    }).catch(()=>{failed=true;draw()})
  }
  return {markup,mount}
})()
