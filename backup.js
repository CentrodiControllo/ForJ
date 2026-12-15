/* ForJ v1 archive: signature, manifest length, SHA-256, JSON, original PDF bytes. */
const localBackup=(()=>{
const tr=(it,en)=>settings.lang==='it'?it:en
const keys=['angoloItaliano.v01','ForJ.study.v1']
const magic='FORJ0001', header=44, maxMeta=64*1024*1024
const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const string=x=>typeof x==='string'
function check(ok){if(!ok)throw Error('Invalid ForJ archive')}
async function hash(blob){
  const bytes=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
  return new Uint8Array(bytes)
}
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
function validate(data){
  check(record(data)&&Array.isArray(data.books)&&Number.isFinite(Date.parse(data.created)))
  const {preferences:p,study:s}=data
  check(record(p)&&record(s))
  for(const [k,allowed] of Object.entries({lang:['it','en'],level:levels,size:['normal','large'],theme:['light','dark']}))
    check(!Object.hasOwn(p,k)||allowed.includes(p[k]))
  check(Array.isArray(p.words??[])&&(p.words??[]).every(string))
  const words=p.personalWords??[]
  check(Array.isArray(words)&&words.length<=5000&&words.every(w=>record(w)&&[w.id,w.word,w.meaning].every(string)))
  check(record(p.vocabMeta??{})&&Object.values(p.vocabMeta??{}).every(record))
  for(const k of ['reading','read','done','drafts','errors','reviewed'])check(!Object.hasOwn(s,k)||record(s[k]))
  const units=new Map(italianUnits.map(u=>[u.id,u]))
  if(s.active!=null)check(units.has(s.active))
  for(const [story,id] of Object.entries(s.reading||{}))check(String(units.get(id)?.story)===story)
  for(const id of [...Object.keys(s.done||{}),...Object.keys(s.read||{}),...Object.values(s.reading||{})])check(units.has(id))
  for(const [id,d] of Object.entries(s.drafts||{})){
    const parts=id.split(':')
    check(units.has(id)||(parts.length===3&&parts[0]==='practice'&&units.has(parts[1])&&['fill','translate','correct','comprehend'].includes(parts[2])))
    check(record(d)&&record(d.answers)&&record(d.checked)&&Number.isInteger(d.step)&&d.step>=0&&d.step<=5)
    for(const block of Object.values(d.answers))check((record(block)||Array.isArray(block))&&Object.values(block).every(string))
  }
  for(const [id,e] of Object.entries(s.errors||{})){
    check(record(e)&&['fill','translate','correct','comprehend'].includes(e.kind)&&Number.isInteger(e.index))
    check(id===e.unit+':'+e.kind+':'+e.index&&units.get(e.unit)?.blocks[e.kind].items[e.index])
    check(e.frequency==null||Number.isSafeInteger(e.frequency)&&e.frequency>0)
  }
  const ids=new Set()
  for(const book of data.books){
    check(record(book)&&record(book.meta))
    const b=book.meta
    check(string(b.id)&&b.id&&!ids.has(b.id)&&string(b.title)&&string(b.category))
    ids.add(b.id)
    check(Number.isInteger(b.page)&&b.page>0&&Array.isArray(b.notes))
    check(b.notes.every(n=>record(n)&&string(n.text)&&Number.isInteger(n.page)&&n.page>0&&string(n.id)))
    check(!b.cover||string(b.cover)&&/^data:image\/(jpeg|png);base64,/.test(b.cover))
    check(Number.isInteger(book.size)&&book.size>0&&book.size<=100*1024*1024&&string(book.name))
  }
}
function parse(text){
  return JSON.parse(text,(key,value)=>{
    check(!['__proto__','constructor','prototype'].includes(key))
    return value
  })
}
async function create(){
  const [preferences,study]=keys.map(k=>parse(localStorage.getItem(k)??'{}'))
  const files=[],books=[]
  for(const {pdf,...meta} of await bookLibrary.all()){
    files.push(pdf)
    books.push({meta,name:pdf.name||'book.pdf',modified:pdf.lastModified,size:pdf.size,checksum:hex(await hash(pdf))})
  }
  const data={preferences,study,created:new Date().toISOString(),books}
  validate(data)
  const json=new Blob([JSON.stringify(data)])
  check(json.size<=maxMeta)
  const size=new DataView(new ArrayBuffer(4))
  size.setUint32(0,json.size)
  return new Blob([magic,size,await hash(json),json,...files],{type:'application/octet-stream'})
}
async function inspect(file){
  check(file.size>=header&&await file.slice(0,8).text()===magic)
  const length=new DataView(await file.slice(8,12).arrayBuffer()).getUint32(0)
  check(length<=maxMeta&&file.size>=header+length)
  let offset=header+length
  const json=file.slice(header,offset)
  check(hex(await hash(json))===hex(new Uint8Array(await file.slice(12,header).arrayBuffer())))
  const data=parse(await json.text())
  validate(data)
  const books=[]
  for(const entry of data.books){
    const end=offset+entry.size
    check(end<=file.size)
    // Detach the restored PDF from the backup file before the user moves or deletes it.
    const pdf=new File([await file.slice(offset,end).arrayBuffer()],entry.name,{type:'application/pdf',lastModified:entry.modified})
    check((await pdf.slice(0,1024).text()).includes('%PDF-')&&hex(await hash(pdf))===entry.checksum)
    books.push({...entry.meta,pdf})
    offset=end
  }
  check(offset===file.size)
  return {...data,books}
}
async function restore(data){
  const values=[data.preferences,data.study].map(v=>JSON.stringify(v))
  const db=await bookLibrary.db()
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('books','readwrite')
    const store=tx.objectStore('books')
    let previous,changed=0
    tx.oncomplete=()=>resolve()
    tx.onabort=()=>{
      try{
        for(let i=changed-1;i>=0;i--)localStorage.removeItem(keys[i])
        for(let i=0;i<changed;i++)if(previous[i]!==null)localStorage.setItem(keys[i],previous[i])
      }finally{reject(tx.error||Error('Restore aborted'))}
    }
    try{
      let last=store.clear()
      for(const b of data.books)last=store.add(b)
      last.onsuccess=()=>{
        try{
          previous=keys.map(k=>localStorage.getItem(k))
          keys.forEach((k,i)=>{localStorage.setItem(k,values[i]);changed++})
        }catch{tx.abort()}
      }
    }catch{tx.abort()}
  })
}
function markup(){
  return `<section class="card backup-panel" id="cloud-panel">

    <h3>ForJ Cloud</h3>
    <p class="small">${tr('Il backup automatico verifica le modifiche ogni minuto con ForJ aperto e online. Il ripristino è manuale. Le copie precedenti restano su Drive.','Automatic backup checks for changes every minute while ForJ is open and online. Restore manually. Older copies stay on Drive.')}</p>
    <input type="password" id="cloud-input" autocomplete="off" spellcheck="false">
    <div class="study-actions"><button class="btn" id="cloud-submit"></button>
    <button class="btn secondary" id="cloud-mode"></button>
    <button class="btn secondary" style="display:none" id="cloud-key">${tr('Mostra chiave di recupero','Show recovery key')}</button></div>
    <p role="status" id="cloud-status"></p>
    <div hidden id="cloud-backups"><div class="study-actions">
      <button class="btn"></button>
      <button class="btn secondary">${tr('Salva ora','Back up now')}</button>
      <button class="btn secondary">${tr('Ripristina da Drive','Restore from Drive')}</button>
    </div><p role="status"></p></div>
  </section><section class="card backup-panel">
    <h3>${tr('Backup e ripristino','Backup and restore')}</h3>
    <p>${tr('Salva preferenze, lezioni, risposte, segnalibri, vocabolario, PDF e appunti in un file .forj. Per trasferirli, apri questo menu sul nuovo dispositivo.','Save preferences, lessons, answers, bookmarks, vocabulary, PDFs and notes in a .forj file. To transfer them, open this menu on the new device.')}</p>
    <p class="small">${tr('Il file è personale e non cifrato. Conservalo al sicuro e importa solo copie fidate. Chiudi le altre schede di ForJ prima di ripristinare.','This personal file is unencrypted. Keep it safe and only import trusted copies. Close other ForJ tabs before restoring.')}</p>
    <div class="study-actions"><button class="btn" id="backup-save">${tr('Scarica backup','Download backup')}</button>
      <button class="btn secondary" id="backup-open">${tr('Scegli file .forj','Choose .forj file')}</button>
      <input type="file" accept=".forj" hidden id="backup-file">
    </div>
    <p role="status" id="backup-status"></p>
    <div hidden id="backup-preview">
      <p class="notice">${tr('Il ripristino sostituirà tutti i dati di ForJ in questo browser, inclusa la biblioteca. Prima scarica una copia dei dati attuali.','Restoring replaces all ForJ data in this browser, including your library. Download a copy of your current data first.')}</p>
      <div class="study-actions"><button class="btn secondary" id="backup-cancel">${tr('Annulla','Cancel')}</button>
      <button class="btn" id="backup-apply">${tr('Sostituisci i dati','Replace data')}</button></div>
    </div>
  </section>`
}
function mount(){
  const panel=document.getElementById('cloud-panel')
  if(panel)import('./cloud.mjs').then(m=>m.mountCloud(panel,tr)).catch(()=>panel.hidden=true)
  const el=id=>document.getElementById('backup-'+id)
  const status=el('status'),preview=el('preview'),file=el('file')
  const buttons=[el('save'),el('open'),el('cancel'),el('apply')]
  let pending
  async function run(task,message){
    buttons.forEach(b=>b.disabled=true)
    try{await task()}catch{status.textContent=message}
    finally{buttons.forEach(b=>b.disabled=false)}
  }
  function cancel(){pending=null;preview.hidden=true;status.textContent='';file.value=''}
  el('cancel').onclick=cancel
  el('save').onclick=()=>run(async()=>{
    status.textContent=tr('Preparazione del file…','Preparing file…')
    const blob=await create()
    if(!status.isConnected)return
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob)
    a.download='ForJ-'+new Date().toISOString().replace(/[:.]/g,'-')+'.forj'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
    status.textContent=tr('Download richiesto. Verifica che il file sia stato salvato.','Download requested. Check that the file was saved.')+(pending?' '+summary(pending):'')
  },tr('Backup non riuscito. Controlla i dati e lo spazio disponibile.','Backup failed. Check your data and available space.'))
  el('open').onclick=()=>{cancel();file.click()}
  file.onchange=()=>run(async()=>{
    if(!file.files.length)return
    status.textContent=tr('Controllo del file…','Checking file…')
    pending=await inspect(file.files[0])
    status.textContent=summary(pending)
    preview.hidden=false
  },tr('File non valido, incompleto o incompatibile. Nessun dato modificato.','Invalid, incomplete or incompatible file. No data changed.'))
  el('apply').onclick=()=>run(async()=>{
    if(!pending||!confirm(summary(pending)+'\n'+tr('Sostituire tutti i dati locali di ForJ e riaprire l’app?','Replace all local ForJ data and reload the app?')))return
    status.textContent=tr('Ripristino in corso…','Restoring…')
    await restore(pending)
    location.reload()
  },tr('Ripristino non riuscito. Verifica lo spazio disponibile.','Restore failed. Check available storage.'))
}
function summary({preferences:p,study:s,books,created}){
  return [new Date(created).toLocaleString(tr('it-IT','en-AU')),
    Object.keys(s.done||{}).length+tr(' lezioni completate',' completed lessons'),
    ((p.words||[]).length+(p.personalWords||[]).length)+tr(' parole',' words'),
    books.length+' PDF',books.reduce((sum,b)=>sum+b.notes.length,0)+tr(' appunti',' notes')].join(' · ')
}
return {markup,mount,create,inspect,restore,summary}
})()
