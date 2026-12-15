import {unlock} from './sync-crypto.mjs'
const chunk=2*1024*1024
const encode=bytes=>{
  let s=''
  for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384))
  return btoa(s)
}
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const digest=async data=>encode(new Uint8Array(await crypto.subtle.digest('SHA-256',data)))
export async function archive(code,call){
  const key=await unlock(code)
  async function api(action,args={}){
    const res=await call({action,access:key.access,...args})
    if(!res.ok)throw Error(res.conflict?'conflict':'cloud')
    return res
  }
  async function read(id,name){
    return key.open(name,decode((await api('get',{id})).data))
  }
  async function write(name,data,base){
    const encrypted=encode(await key.seal(name,data))
    return (await api(base===undefined?'put':'commit',{base,data:encrypted})).id
  }
  const encoder=new TextEncoder(),decoder=new TextDecoder()
  async function save(file,previous={}){
    const end=44+new DataView(await file.slice(8,12).arrayBuffer()).getUint32(0)
    const meta=JSON.parse(await file.slice(44,end).text())
    const fingerprint=await digest(encoder.encode(JSON.stringify({...meta,created:null})))
    const base=previous.id||''
    if(fingerprint===previous.fingerprint&&base)return previous
    const remote=(await api('head')).id
    if(remote!==base)throw Error('conflict')
    const parts=[],cache={}
    async function append(start,stop){
      for(let pos=start;pos<stop;pos+=chunk){
        const bytes=new Uint8Array(await file.slice(pos,Math.min(stop,pos+chunk)).arrayBuffer())
        const hash=await digest(bytes)
        const id=cache[hash]||previous.cache?.[hash]||await write(hash,bytes)
        cache[hash]=id
        parts.push({hash,id})
      }
    }
    await append(0,end)
    let offset=end
    for(const book of meta.books){
      await append(offset,offset+book.size)
      offset+=book.size
    }
    if(offset!==file.size)throw Error('size')
    const id=await write('index',encoder.encode(JSON.stringify({parts,fingerprint})),base)
    return {id,fingerprint,cache,time:Date.now()}
  }
  async function download(){
    const {id}=await api('head')
    if(!id)throw Error('empty')
    const {parts,fingerprint}=JSON.parse(decoder.decode(await read(id,'index')))
    const blobs=[],cache={}
    for(const part of parts){
      const bytes=await read(part.id,part.hash)
      if(await digest(bytes)!==part.hash)throw Error('checksum')
      blobs.push(new Blob([bytes]))
      cache[part.hash]=part.id
    }
    return {file:new Blob(blobs),state:{id,cache,fingerprint,time:Date.now()}}
  }
  return {save,download}
}
