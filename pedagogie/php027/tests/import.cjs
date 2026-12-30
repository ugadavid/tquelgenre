const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8'),json=p=>JSON.parse(read(p))
const seed=json('../../php026/tqg-prive/depart26.json')
const fixture=[...read('../../php024/ONTOLOGIE.md').matchAll(/^\| (\d\d\.\d\d-\d\d[A-Z]) \| (.*?) \|/gm)].map(([,id,w])=>({id,w,s:'Test',g:'M',a:w,x:[w]}))
const axesTest={M01:json('../../php024/tqg-prive/nature24.json'),M02:json('../../php023/tqg-prive/depart23.json'),M03:json('../../php025/tqg-prive/lieux25.json')}
const dom={},node=id=>dom[id]??={value:'',showModal(){this.open=true},close(){this.open=false}}
const env={assert,console,structuredClone,document:{getElementById:node},window:{addEventListener(){}},confirm:()=>true,clearTimeout(){},setTimeout(){},seed,fixture,axesTest}
vm.runInNewContext(read('../public/admin/parcours27.js')+read('../public/admin/collections27.js').replace(/start\(\)\s*$/,'')+`
;(async()=>{
db=seed;cards=fixture;axes=axesTest;revision=1
const cle=cards.find(c=>c.id==='17.09-01G');cle.g='F';assert(prepare27(db).flags.some(f=>f.n.w==='clé'));cle.g='M'
db.cols[0].items[0].ex='Retouche de test'
const initial=JSON.stringify(db)
render()
let preview=prepare27(db)
assert.equal(preview.flags.length,0);assert.equal(preview.missing.length,0)
assert.equal(preview.created.length,42)
import27();$('apply27').onclick()
assert.equal(db.cols.length,4);assert.equal(db.needs.length,77)
assert.equal(db.cols[0].items[0].ex,'Retouche de test')
assert.equal(prepare27(db).add.length,0)
assert.equal(sets[2].size,56);assert.equal(sets[3].size,56)
assert.equal(stats(sets[2]).ready,22);assert.equal(stats(sets[3]).ready,11)
const ids=seed.needs.map(n=>n.id)
assert.equal(ids.filter(k=>sets[2].has(k)).length,20)
assert.equal(ids.filter(k=>sets[3].has(k)).length,17)
assert.equal(ids.filter(k=>sets[2].has(k)&&sets[3].has(k)).length,10)
assert.equal(ids.filter(k=>!sets[2].has(k)&&!sets[3].has(k)).length,8)
for(let c of db.cols)for(let i of c.items)assert(i.ex.trim()&&catalog.has(i.id))
report27();assert($('dlg').innerHTML.includes('Cuisine seule · 8'))
view(2);assert.equal(rows.length,77)
const partial=structuredClone(db);partial.cols.pop();partial.cols[2].title='Mon nouveau nom'
assert.equal(prepare27(partial).add.length,1)
undo();assert.equal(JSON.stringify(db),initial)
let edited=structuredClone(db);edited.needs[0].w='autre sens';assert(prepare27(edited).flags.length)
const p=prepare27(edited,{N1:'new'});assert.equal(p.next.needs[0].w,'autre sens')
assert.equal(p.next.cols[2].items.find(i=>i.ex.includes('Sur le plan')).id,p.next.cols[3].items.find(i=>i.ex.includes('Sur le plan')).id)
import27();$('apply27').onclick()
api=async v=>({...v,revision:2,ref:'test'});await save();assert(!dirty)
console.log('OK · ajout, réemploi, répétition, renommage, arbitrage, annulation et sauvegarde simulée')
})()`,env)
