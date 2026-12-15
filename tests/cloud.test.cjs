const test = require('node:test')
const assert = require('node:assert/strict')
const vm = require('node:vm')
const crypto = require('node:crypto')
test('ForJ pairing, retries and denial of replacement',()=>{
  const props = new Map([['FORJ_FOLDER_ID','folder'],['FORJ_SETUP_CODE','example']])
  const ctx = {
    PropertiesService:{getScriptProperties:()=>({
      getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v),deleteProperty:k=>props.delete(k)
    })},
    Drive:{Files:{get:()=>({mimeType:'application/vnd.google-apps.folder'})}},
    LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},
    Utilities:{DigestAlgorithm:{},Charset:{},computeDigest:(_,s)=>crypto.createHash('sha256').update(s).digest(),base64Encode:b=>b.toString('base64')},
    ContentService:{MimeType:{},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})}
  }
  vm.runInNewContext(require('node:fs').readFileSync(require.resolve('../Sincronizzazione.gs'),'utf8'),ctx)
  ctx.verificaForJ()
  const send=(setup,access='a'.repeat(64),action='pair')=>ctx.doPost({postData:{contents:JSON.stringify({setup,access,action})}}).ok
  assert.equal(send('wrong'),false)
  assert.equal(send('example','short'),false)
  assert.equal(send('example'),true)
  assert.equal(props.has('FORJ_SETUP_CODE'),false)
  assert.equal(send(),true)
  assert.equal(send(undefined,undefined,'status'),true)
  assert.equal(send('example','b'.repeat(64)),false)
  assert.equal(ctx.doPost({postData:{contents:'{'}}).ok,false)
})
test('Encrypted data bound to device secret and object ID',async()=>{
  const {unlock,newPairingCode}=await import('../sync-crypto.mjs')
  const code=newPairingCode(), key=await unlock(code)
  const data=new Uint8Array([0,1,255]), sealed=await key.seal('pdf',data)
  assert.deepEqual(await (await unlock(code)).open('pdf',sealed),data)
  await assert.rejects(key.open('other',sealed))
  await assert.rejects((await unlock(newPairingCode())).open('pdf',sealed))
  sealed[13]^=1
  await assert.rejects(key.open('pdf',sealed))
})
