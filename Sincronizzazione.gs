function verificaForJ() {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('FORJ_FOLDER_ID');
  if (!id) throw Error('Cartella non configurata');
  const folder = Drive.Files.get(id, {fields:'id,trashed,mimeType'});
  if (folder.trashed || folder.mimeType !== 'application/vnd.google-apps.folder') {
    throw Error('Controlla la cartella ForJ Cloud');
  }
  if (p.getProperty('FORJ_ACCESS_HASH')) {
    console.log('ForJ Cloud già abbinato.');
    return;
  }
  if (!(p.getProperty('FORJ_SETUP_CODE') || '').trim()) throw Error('Codice di attivazione mancante');
  console.log('ForJ Cloud pronto per il primo abbinamento.');
}

function forjHash_(value) {
  return Utilities.base64Encode(Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256, value, Utilities.Charset.UTF_8));
}

function forjRequest_(r) {
  const denied = {ok:false};
  if (!r || typeof r.access !== 'string' || !/^[a-f0-9]{64}$/.test(r.access)) return denied;

  const p = PropertiesService.getScriptProperties();
  const hash = forjHash_(r.access);
  const check = () => ({ok:p.getProperty('FORJ_ACCESS_HASH') === hash});
  if (r.action !== 'pair' && r.action !== 'status') return check().ok ? forjStorage_(r,p) : denied;
  if (r.action === 'status' || p.getProperty('FORJ_ACCESS_HASH')) return check();
  if (typeof r.setup !== 'string' || !r.setup.trim()) return denied;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return denied;
  try {
    if (p.getProperty('FORJ_ACCESS_HASH')) return check();
    if (!p.getProperty('FORJ_FOLDER_ID') || p.getProperty('FORJ_SETUP_CODE') !== r.setup) return denied;
    p.setProperty('FORJ_ACCESS_HASH', hash);
    p.deleteProperty('FORJ_SETUP_CODE');
    return {ok:true};
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  let result = {ok:false};
  try {
    const body = e.postData.contents;
    if (body.length <= 4250000) result = forjRequest_(JSON.parse(body));
  } catch (ignored) {}
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
function forjRead_(id,query) {
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw Error('ID non valido');
  const res = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/'+id+'?'+query,{
    headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken()},
    followRedirects:false, muteHttpExceptions:true
  });
  if (res.getResponseCode() !== 200) throw Error('Lettura Drive non riuscita');
  return res;
}

function verificaArchivioForJ() {
  verificaForJ();
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('FORJ_ACCESS_HASH')) throw Error('Abbinamento mancante');
  const id = p.getProperty('FORJ_FOLDER_ID');
  if (JSON.parse(forjRead_(id,'fields=id').getContentText()).id !== id) throw Error('Cartella non valida');
  console.log('Archivio ForJ pronto.');
}

function forjStorage_(r,p) {
  const fail = {ok:false};
  const folder = p.getProperty('FORJ_FOLDER_ID');
  if (!folder) return fail;
  const head = () => p.getProperty('FORJ_HEAD') || '';
  if (r.action === 'head') return {ok:true,id:head()};
  if (r.action === 'get') {
    if (typeof r.id !== 'string' || !/^[a-zA-Z0-9_-]{1,200}$/.test(r.id)) return fail;
    const f = Drive.Files.get(r.id,{fields:'parents,trashed,size,appProperties'});
    if (f.trashed || !f.parents || !f.parents.includes(folder) ||
        !f.appProperties || f.appProperties.forj !== 'v1' || !(Number(f.size)<=3145728)) return fail;
    return {ok:true,data:Utilities.base64Encode(forjRead_(r.id,'alt=media').getContent())};
  }
  if (!['put','commit'].includes(r.action) || typeof r.data !== 'string' ||
      r.data.length > 4194304 || r.data.length < 40) return fail;
  const save = () => {
    const blob = Utilities.newBlob(Utilities.base64Decode(r.data),'application/octet-stream');
    return Drive.Files.create({name:'ForJ-'+Utilities.getUuid()+'.bin',parents:[folder],
      appProperties:{forj:'v1'},mimeType:'application/octet-stream'},blob,{fields:'id'}).id;
  };
  if (r.action === 'put') return {ok:true,id:save()};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return fail;
  try {
    if (r.base !== head()) return {ok:false,conflict:true};
    const id = save();
    p.setProperty('FORJ_HEAD',id);
    return {ok:true,id:id};
  } finally {lock.releaseLock()}
}
