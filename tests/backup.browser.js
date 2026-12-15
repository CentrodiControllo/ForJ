// Run from a temporary Chrome profile only, in a copy of index.html with this test appended.
window.addEventListener('load',async()=>{
  const expect=(ok,label)=>{if(!ok)throw Error(label)}
  const prefs='angoloItaliano.v01',studyKey='ForJ.study.v1'
  try{
    expect(!localStorage.length&&!(await bookLibrary.all()).length,'Non-empty profile')
    navigate('settings')
    expect(document.getElementById('backup-save'),'settings')
    let downloaded;const click=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){downloaded=this.download};try{await document.getElementById('backup-save').onclick()}finally{HTMLAnchorElement.prototype.click=click}
    expect(downloaded?.endsWith('.forj'),'download')
    const blank=await localBackup.inspect(await localBackup.create())
    const id=italianUnits[0].id
    const p={...settings,lang:'en',theme:'dark',personalWords:[{id:'one',word:'città',meaning:'city'}],vocabMeta:{'personal:one':{note:'è'}}}
    const s={done:{[id]:true},reading:{0:id},read:{[id]:true},drafts:{[id]:{step:1,answers:{fill:{0:'ciao'}},checked:{}}},errors:{[id+':fill:0']:{unit:id,kind:'fill',index:0,answer:'ciao'}}}
    const book={id:'a',title:'Città',category:'Roma',page:4,favorite:true,notes:[{id:'n',text:'È qui',page:4,date:new Date().toISOString()}],pdf:new File(['%PDF-1.4',new Uint8Array([0,254,255])],'city.pdf',{type:'application/pdf'})}
    const db=await bookLibrary.db()
    await new Promise((ok,fail)=>{
      const tx=db.transaction('books','readwrite')
      tx.oncomplete=ok;tx.onabort=fail
      tx.objectStore('books').add(book)
    })
    localStorage.setItem(prefs,JSON.stringify(p))
    localStorage.setItem(studyKey,JSON.stringify(s))
    const archive=await localBackup.create()
    const bytes=new Uint8Array(await archive.arrayBuffer())
    for(const bad of [archive.slice(1),archive.slice(0,-1),new Blob([archive.slice(0,-1),'Z']),new Blob([archive.slice(0,55),'!',archive.slice(56)])]){
      let refused=false
      try{await localBackup.inspect(bad)}catch{refused=true}
      expect(refused,'corrupt accepted')
    }
    const input=document.getElementById('backup-file'),selection=new DataTransfer()
    selection.items.add(new File([bytes],'test.forj'))
    input.files=selection.files
    await input.onchange()
    expect(!document.getElementById('backup-preview').hidden,'preview')
    document.getElementById('backup-cancel').click()
    expect(document.getElementById('backup-preview').hidden,'cancel')
    await localBackup.restore(blank)
    expect(!(await bookLibrary.all()).length,'clear')
    const copy=await localBackup.inspect(archive)
    await localBackup.restore(copy)
    const [b]=await bookLibrary.all()
    expect(b.favorite&&b.page===4&&b.notes[0].text==='È qui'&&b.pdf.name==='city.pdf','book')
    expect(new Uint8Array(await b.pdf.arrayBuffer()).at(-1)===255,'binary')
    expect(localStorage.getItem(prefs)===JSON.stringify(p)&&localStorage.getItem(studyKey)===JSON.stringify(s),'data')
    const original=Storage.prototype.setItem
    Storage.prototype.setItem=function(k,v){if(k===studyKey)throw Error('quota');original.call(this,k,v)}
    let aborted=false
    try{await localBackup.restore(blank)}catch{aborted=true}finally{Storage.prototype.setItem=original}
    expect(aborted&&(await bookLibrary.all()).length===1&&localStorage.getItem(prefs)===JSON.stringify(p),'rollback')
    document.title='PASS backup'
  }catch(e){document.title='FAIL '+e.message}
})
