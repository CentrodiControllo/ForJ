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
  if (r.action !== 'pair' && r.action !== 'status') return denied;
  const p = PropertiesService.getScriptProperties();
  const hash = forjHash_(r.access);
  const check = () => ({ok:p.getProperty('FORJ_ACCESS_HASH') === hash});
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
    if (body.length <= 16384) result = forjRequest_(JSON.parse(body));
  } catch (ignored) {}
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
