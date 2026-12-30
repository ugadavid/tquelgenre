const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const els={},get=k=>els[k]??={value:'',querySelectorAll:()=>[],focus(){},scrollIntoView(){},showModal(){this.open=true}}
const sample=JSON.parse(fs.readFileSync(process.argv[2]))
sample.ref='test'
let posts=0,fail=false
async function fetch(path,opts){
 if(opts.method){
  posts++
  const body=JSON.parse(opts.body)
  assert.equal(body.id,37)
  assert.equal(body.revision,sample.revision)
  if(fail)return {ok:false,status:409,json:()=>({erreur:'Conflit'})}
  sample.extra[37].plural=body.changes.plural
  return {ok:true,json:()=>({revision:sample.revision,dest:37})}
 }
 return {ok:true,json:()=>structuredClone(sample)}
}
const mem=new Map()
const ctx={crypto:require('node:crypto').webcrypto,localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},confirm:()=>true,zipFile:new Blob([fs.readFileSync(process.argv[3])]),Blob,TextDecoder,TextEncoder,URL,fetch,AbortSignal,document:{querySelector:get,addEventListener(){}},window:{addEventListener(){}},location:{hash:'#sense/37'},setTimeout(){},clearTimeout(){},assert,history:{state:null},innerWidth:1500,scrollTo(){}}
const js=fs.readFileSync(__dirname+'/../public/admin/039/app.js','utf8')
vm.runInNewContext(js,ctx);vm.runInNewContext(fs.readFileSync(__dirname+'/../public/admin/039/aide.js','utf8'),ctx);vm.runInNewContext(fs.readFileSync(__dirname+'/../public/admin/039/studio.js','utf8'),ctx);vm.runInNewContext(fs.readFileSync(__dirname+'/../public/admin/039/media.js','utf8'),ctx)
setImmediate(async()=>{
 assert.equal(get('#app').hidden,false,get('#error').textContent)
 const run=s=>vm.runInNewContext(s,ctx)
 run(`
 let [w,b,e,x]=search('siphon')
 assert.equal(w.map(s=>s.id).join(),'37')
 assert.equal(b.map(b=>b.id).sort().join(),'1306,6001,6002,6004')
 assert.equal(e.length,4)
 assert.equal(uses(37).flatMap(examples).length,12)
 assert.equal(data(37).tags.length,6)
 assert.equal(search('MOT-0037')[0][0].id,37)
 assert.ok(search('evier')[0].some(s=>s.forme=='évier'))
 assert.ok(panel.innerHTML.includes('foutu siphon'))
 assert.ok(img(37).startsWith('data:image/webp'))
 for(const tab of tabs){mode=tab;draw()}
 play();answer('M');assert.ok($('#result b').textContent.includes('Bravo'))
 for(let j=0;j<4;j++){help38a(j);for(const n of ['Présentation','Raccourcis','Version','Outils'])assert.ok(guide38a.innerHTML.includes(n))}
 assert.ok(panel.innerHTML.includes('Studio'))
 work38(false)
 assert.equal(target38,37)
 assert.ok($('#desk38').innerHTML.includes('foutu siphon'))
 assert.ok(slots38().some(x=>x[0]==='phrase-170-1-normal'))
 let pcm=Float32Array.from({length:48000},(_,i)=>.01*Math.sin(i/15))
 let result=mix38(pcm,48000,{auto:true,target:-20,trim:false})
 assert.ok(result.gain>15&&result.blob.size===96044)
 assert.throws(()=>mix38(new Float32Array(500),48000,{auto:true,target:-20}))
 $('#rms38').value=-20;$('#gain38').value=0;$('#auto38').checked=true
 $('#store38').selectedOptions=[{textContent:'Test'}]
 start39();assert.equal(wizard39.stage,0)
 assert.throws(()=>measure39(new Float32Array(400),48000))
 measure39(new Float32Array(144000),48000);assert.equal(wizard39.stage,1)
 assert.throws(()=>measure39(new Float32Array(48000).fill(1),48000))
 measure39(pcm,48000);assert.equal(wizard39.stage,2)
 measure39(pcm.map(v=>v*3),48000);assert.equal(wizard39.stage,3)
 assert.ok(wizard39.report.includes('Optimisé'));assert.ok(!profile38().base)
 validate39();assert.ok(profile38().base<0)
 start39(true);measure39(pcm,48000);assert.ok(wizard39.report.includes('Niveau proche'));cancel39()
 forget39();assert.ok(!profile38().base)
 let src=new Blob(['original non réencodé'])
 for(const m of ['both','raw','mix','zi']){
  $('#store38').value=m;prepare39(pcm,48000,src)
  assert.equal(local38.original,src);assert.equal(local38.blob===src,m==='raw')
  assert.equal($('#preview38').innerHTML.match(/<svg/g).length,2)
  free38()
 }
 work38(true)
 assert.ok($('#desk38').innerHTML.includes('ZIP'))
 assert.ok($('#desk38').innerHTML.includes('MOT-0037'))
 let tile38=card38({id:'aa',titre:'<b>',octets:30,mime:'image/png'})
 assert.ok(tile38.includes('&lt;b&gt;'))
 for(const html of [tile38,controls38(),panel.innerHTML,$('#desk38').innerHTML,$('nav').innerHTML])for(let m of html.matchAll(/on(?:click|input|change)="([^"]*)"/g))new Function(m[1])

 `)
 const folder=new Map()
 ctx.dir={getFileHandle:async(n,opts)=>{
 if(!folder.has(n)&&!opts?.create)throw Object.assign(Error(),{name:'NotFoundError'})
 return {getFile:async()=>folder.get(n),createWritable:async()=>({write:async b=>folder.set(n,b),close:async()=>{}})}
 }}
 const digest=await run('digest39(src)');ctx.digest=digest
 await run('copy39(dir,src,digest,{fiche:37})')
 assert.equal(folder.size,2)
 assert.equal(await folder.get('TQG-'+digest+'.wav').text(),'original non réencodé')
 folder.set('TQG-'+digest+'.wav',new Blob(['corrompu']))
 await assert.rejects(run('copy39(dir,src,digest,{fiche:37})'))
 assert.equal(await folder.get('TQG-'+digest+'.wav').text(),'corrompu')
 // Test de bout en bout du chemin d’archivage sur un répertoire simulé.
 const savedFetch=ctx.fetch
 ctx.fetch=async()=>({ok:true,blob:async()=>run('src')})
 run(`
 let previousSend=send38,previousRequest=request,removed39=0
 let master39={id:'a',mime:'audio/wav',titre:'Brut',empreinte:digest,sens_id:37,cible:'mot-normal'}
 let retained39={...master39,id:'b',retenu:1,empreinte:'autre'}
 raw.library=[master39,retained39]
 target38=37;photo38=false;slot38='mot-normal';folder39=dir
 send38=async(op,p)=>{assert.equal(op,'delete');assert.equal(p.key,'a');removed39++;return {revision:raw.revision}}
 request=async()=>({...raw,library:[retained39]})
 `)
 await run("archive39('a')")
 assert.equal(run('removed39'),0)
 folder.clear()
 ctx.confirm=()=>false
 await run("archive39('a')")
 assert.equal(run('removed39'),0)
 ctx.confirm=()=>true
 await run("archive39('a')")
 assert.equal(run('removed39'),1)
 assert.equal(run('raw.library[0].id'),'b')
 run('send38=previousSend;request=previousRequest')
 ctx.fetch=savedFetch
 const pack=await run('zip17(zipFile)')
 assert.equal(pack.rows[0].meta.motId,37)
 assert.equal(Buffer.from(await pack.rows[0].read()).toString(),'CRC')
 run("save('plural','siphons')")
 await run('commit37()')
 assert.equal(posts,1)
 run("assert.equal(data(37).plural,'siphons');assert.ok(!dirty[id])")
 fail=true
 await run("save('plural','test');commit37()")
 run("assert.ok(dirty[id]);assert.equal(data(id).plural,'test');assert.ok($('#saveError').textContent.includes('409'))")
 console.log('OK interface')
})
