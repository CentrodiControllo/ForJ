const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const read = file => fs.readFileSync(path.join(__dirname, '..', file))
const root = new URL('https://example.org/ForJ/')
const self = {registration:{scope:root.href},addEventListener(){}}
const assets = vm.runInNewContext(read('sw.js')+';assets',{self,URL})
test('Il manifest resta nel percorso di ForJ e usa icone PNG quadrate',()=>{
  const manifest=JSON.parse(read('manifest.webmanifest'))
  for(const key of ['start_url','scope','id'])assert.equal(new URL(manifest[key],root).href,root.href)
  assert.equal(manifest.display,'standalone')
  for(const icon of manifest.icons){
    const bytes=read(icon.src)
    assert.equal(bytes.toString('ascii',1,4),'PNG')
    assert.equal(bytes.readUInt32BE(16)+'x'+bytes.readUInt32BE(20),icon.sizes)
    assert.ok(assets.includes(new URL(icon.src,root).href))
  }
})
test('La cache comprende tutti i riferimenti locali della pagina',()=>{
  assert.equal(new Set(assets).size,assets.length)
  for(const url of assets){
    assert.ok(url.startsWith(root.href))
    assert.ok(read(new URL(url).pathname.slice(root.pathname.length)).length)
  }
  for(const [,file] of read('index.html').toString().matchAll(/(?:src|href)="([^"#]+)"/g)){
    assert.ok(assets.includes(new URL(file,root).href),file)
  }
})
