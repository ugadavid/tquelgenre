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
const ctx={fetch,AbortSignal,document:{querySelector:get},window:{addEventListener(){}},location:{hash:'#sense/37'},setTimeout(){},clearTimeout(){},assert,history:{state:null},innerWidth:1500,scrollTo(){}}
const js=fs.readFileSync(__dirname+'/../public/admin/037/app.js','utf8')
vm.runInNewContext(js,ctx)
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
 save('plural','siphons')
 `)
 await run('commit37()')
 assert.equal(posts,1)
 run("assert.equal(data(37).plural,'siphons');assert.ok(!dirty[id])")
 fail=true
 await run("save('plural','test');commit37()")
 run("assert.ok(dirty[id]);assert.equal(data(id).plural,'test');assert.ok($('#saveError').textContent.includes('409'))")
 console.log('OK interface')
})
