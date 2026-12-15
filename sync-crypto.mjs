// The pairing secret is generated on the device. Only the access key is shared with the storage service.
const encoder = new TextEncoder()
const context = 'ForJ/cloud/v1/'
const bytes = n => crypto.getRandomValues(new Uint8Array(n))
const hex = raw => Array.from(raw, b => b.toString(16).padStart(2, '0')).join('')

export function newPairingCode() {
  return hex(bytes(32))
}

export async function unlock(code) {
  if (typeof code !== 'string' || !/^[a-f0-9]{64}$/i.test(code)) throw Error('Invalid pairing code')
  const raw = Uint8Array.from(code.match(/../g), pair => parseInt(pair,16))
  const key = await crypto.subtle.importKey('raw',raw,'HKDF',false,['deriveKey','deriveBits'])
  raw.fill(0)
  const params = purpose => ({
    name:'HKDF',hash:'SHA-256',salt:encoder.encode(context),info:encoder.encode(purpose)
  })
  const access = hex(new Uint8Array(await crypto.subtle.deriveBits(params('access'),key,256)))
  const dataKey = await crypto.subtle.deriveKey(params('content'),key,
    {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  function algorithm(iv, objectId) {
    if(typeof objectId!=='string'||!objectId.length) throw Error('Missing object ID')
    return {name:'AES-GCM',iv,additionalData:encoder.encode(context+objectId),tagLength:128}
  }
  return {
    access,
    async seal(objectId, data) {
      const iv = bytes(12)
      const encrypted = await crypto.subtle.encrypt(algorithm(iv,objectId),dataKey,data)
      const result=new Uint8Array(12+encrypted.byteLength)
      result.set(iv)
      result.set(new Uint8Array(encrypted),12)
      return result
    },
    async open(objectId, data) {
      if(!(data instanceof Uint8Array)||data.length<28) throw Error('Invalid ciphertext')
      return new Uint8Array(await crypto.subtle.decrypt(algorithm(data.slice(0,12),objectId),dataKey,data.subarray(12)))
    }
  }
}
