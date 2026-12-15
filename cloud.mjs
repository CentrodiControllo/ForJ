import {unlock,newPairingCode} from './sync-crypto.mjs'
const endpoint='https://script.google.com/macros/s/AKfycbzkMTLnf3UyYeV95O-lPyOXRfXyfuOIsTBBeNZWxjN0hSLDO1Fuf8IbK2bIWtVGf_yn/exec'
const storageKey='ForJ.cloud.key.v1'
const pending='ForJ.cloud.pending.v1'

export async function connect(code,setup,request=fetch){
  const {access}=await unlock(code)
  return (await post(setup?{action:'pair',access,setup}:{action:'status',access},request)).ok===true
}
async function post(payload,request){
  const response=await request(endpoint,{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},
    body:JSON.stringify(payload),
    signal:AbortSignal.timeout(90000)
  })
  if(!response.ok)throw Error('Network')
  return response.json()
}

export function mountCloud(panel,tr){
  if(!panel?.isConnected)return
  const get=id=>panel.querySelector('#cloud-'+id)
  const status=get('status'),input=get('input'),submit=get('submit'),mode=get('mode')
  const saved=localStorage.getItem(storageKey)
  let recover=false
  function render(){
    input.style.display=mode.style.display=saved?'none':''
    input.value=''
    input.placeholder=recover?tr('Chiave di recupero','Recovery key'):tr('Codice di attivazione','Activation code')
    input.setAttribute('aria-label',input.placeholder)
    mode.textContent=recover?tr('Primo abbinamento','First pairing'):tr('Ho una chiave di recupero','I have a recovery key')
    submit.textContent=saved?tr('Verifica collegamento','Check connection'):recover?tr('Collega dispositivo','Connect device'):tr('Abbina','Pair')
    if(saved)status.textContent=tr('Dispositivo abbinato.','Device paired.')
  }
  render()
  if(saved)controls(panel,tr)
  mode.onclick=()=>{recover=!recover;status.textContent='';render()}
  get('key').onclick=()=>{
    const code=localStorage.getItem(storageKey)||localStorage.getItem(pending)
    if(code)prompt(tr('Copia e conserva questa chiave privata per collegare altri dispositivi.','Copy and keep this private key to connect other devices.'),code)
  }
  get('key').style.display=saved?'':'none'
  submit.onclick=async()=>{
    if(!saved&&!input.value.trim()){input.focus();return}
    mode.disabled=submit.disabled=true
    status.textContent=tr('Collegamento…','Connecting…')
    try{
      const value=input.value
      input.value=''
      let code=saved||(recover?value.trim().toLowerCase():localStorage.getItem(pending)||newPairingCode())
      if(!/^[a-f0-9]{64}$/.test(code)){
        status.textContent=tr('La chiave richiede 64 caratteri esadecimali.','Expected a 64-character hexadecimal key.')
        return
      }
      if(!saved&&!recover){
        localStorage.setItem(pending,code)
        
      }
      if(!await connect(code,saved||recover?undefined:value)){
        status.textContent=tr('Accesso negato. Verifica il codice o usa la chiave di recupero.','Access denied. Check the code or use the recovery key.')
        return
      }
      if(!saved){
        localStorage.setItem(storageKey,code)
        localStorage.removeItem(pending)
        mountCloud(panel,tr)
      }
      status.textContent=tr('Collegamento verificato. Conserva la chiave di recupero.','Connection verified. Keep your recovery key safe.')
    }catch{
      status.textContent=tr('Verifica la connessione e la memoria del browser, poi riprova dallo stesso dispositivo.','Check your connection and browser storage, then retry on this device.')
    }finally{mode.disabled=submit.disabled=false}
  }
}

const auto='ForJ.cloud.auto.v1',stateKey='ForJ.cloud.state.v1'
const enabled=()=>localStorage.getItem(auto)==='yes'
const state=()=>JSON.parse(localStorage.getItem(stateKey)||'{}')
let busy=false,notice='',refresh=()=>{}
function controls(panel,tr){
  const area=panel.querySelector('#cloud-backups')
  area.hidden=false
  const [toggle,save,restore]=area.querySelectorAll('button')
  refresh=()=>{
    toggle.textContent=enabled()?tr('Disattiva backup automatico','Disable automatic backup'):tr('Attiva backup automatico','Enable automatic backup')
    for(const button of [toggle,save,restore])button.disabled=busy
    const time=state().time
    const messages={
      working:tr('Operazione in corso. Tieni aperta la pagina.','Working. Keep the page open.'),
      conflict:tr('Esiste una copia diversa su Drive. Salva prima un backup locale e controlla la copia cloud.','Drive has a different copy. Save a local backup before reviewing the cloud copy.'),
      empty:tr('Nessuna copia su Drive.','No backup on Drive.'),
      error:tr('Operazione non riuscita. Controlla la rete e riprova.','Operation failed. Check your connection and retry.'),
      done:tr('Backup aggiornato.','Backup up to date.')
    }
    area.querySelector('p').textContent=(messages[notice]||'')+(time?tr(' Ultima copia locale collegata al cloud: ',' Last local copy linked to cloud: ')+new Date(time).toLocaleString():'')
  }
  toggle.onclick=()=>{
    localStorage.setItem(auto,enabled()?'no':'yes')
    refresh()
    if(enabled())runBackup()
  }
  save.onclick=()=>runBackup()
  restore.onclick=()=>runBackup(tr)
  refresh()
}
async function runBackup(restore){
  const code=localStorage.getItem(storageKey)
  if(!code||busy)return
  busy=true
  notice='working'
  try{
    refresh()
    const {archive}=await import('./archive.mjs')
    const service=await archive(code,payload=>post(payload,fetch))
    if(restore){
      const {file,state:next}=await service.download()
      const data=await localBackup.inspect(file)
      notice=''
      if(!confirm(localBackup.summary(data)+'\n'+restore('Sostituire tutti i dati locali con questa copia? Chiudi prima le altre schede di ForJ.','Replace all local data with this copy? Close other ForJ tabs first.')))return
      await localBackup.restore(data)
      localStorage.setItem(stateKey,JSON.stringify(next))
      location.reload()
    }else{
      const current=state()
      const next=await service.save(await localBackup.create(),current)
      if(next!==current)localStorage.setItem(stateKey,JSON.stringify(next))
      notice='done'
    }
  }catch(e){
    notice=['conflict','empty'].includes(e.message)?e.message:'error'
    if(notice==='conflict')localStorage.setItem(auto,'no')
  }finally{busy=false;refresh()}
}
if(typeof window!=='undefined'){
  let last
  function poll(){
    if(!enabled()||busy||!navigator.onLine)return
    const values=['angoloItaliano.v01','ForJ.study.v1','ForJ.library.change'].map(k=>localStorage.getItem(k))
    if(last&&values.every((v,i)=>v===last[i])&&notice!=='error')return
    last=values
    runBackup()
  }
  setInterval(poll,60000)
  window.addEventListener('online',poll)
  window.addEventListener('load',()=>setTimeout(poll,3000))
}
