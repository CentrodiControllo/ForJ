import {unlock,newPairingCode} from './sync-crypto.mjs'
const endpoint='https://script.google.com/macros/s/AKfycbzkMTLnf3UyYeV95O-lPyOXRfXyfuOIsTBBeNZWxjN0hSLDO1Fuf8IbK2bIWtVGf_yn/exec'
const storageKey='ForJ.cloud.key.v1'
const pending='ForJ.cloud.pending.v1'

export async function connect(code,setup,request=fetch){
  const {access}=await unlock(code)
  const response=await request(endpoint,{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=UTF-8'},
    body:JSON.stringify(setup?{action:'pair',access,setup}:{action:'status',access}),
    signal:AbortSignal.timeout(30000)
  })
  if(!response.ok)throw Error('Network')
  return (await response.json()).ok===true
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
