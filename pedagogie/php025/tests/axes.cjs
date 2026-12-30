const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8')
const js=read('../public/admin/jardin25.js')
const cols={M01:JSON.parse(read('../../php024/tqg-prive/nature24.json')),M02:JSON.parse(read('../../php023/tqg-prive/depart23.json')),M03:JSON.parse(read('../tqg-prive/lieux25.json'))}
const cards=[...read('../../php024/ONTOLOGIE.md').matchAll(/^\| (\d\d\.\d\d-\d\d[A-Z]) \| (.*?) \|/gm)].map(([,id,w])=>({id,w,s:'',a:w,d:'',x:[w],g:'M'}))
cols.M02.n.N1=['Mouaip',[]];for(let c of cards.slice(2,6))cols.M02.l[c.id].N1='Validé'
async function test(axe){
 const dom={},store=new Map(),startData23={axe,cards,revision:1,versions:{M01:1,M02:1,M03:1},data:cols[axe],others:Object.fromEntries(Object.entries(cols).filter(([a])=>a!==axe))}
 const context={assert,console,structuredClone,startData23,document:{querySelector(){return {}},getElementById(id){return dom[id]??={value:'',showModal(){},close(){}}}},window:{addEventListener(){}},innerWidth:1280,alert(t){throw Error(t)},confirm(){return true},prompt(){return 'Test'},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},clearTimeout(){},setTimeout(){},api23:async cmd=>{assert.equal(cmd.axe,axe);return {...cmd,revision:cmd.revision+1,ref:'test'}}}
 await vm.runInNewContext(js+`
 ;(async()=>{
 assert.equal(visible.length,144)
 example24();assert.equal(visible.length,5)
 kitchen25();assert(visible.some(c=>c.w==='siphon'));assert(!visible.some(c=>c.w==='facture'));console.log(axis,'Cuisine',visible.length)
 car25();assert(visible.some(c=>c.w==='coffre'));assert(!visible.some(c=>c.w==='pont élévateur'))
 remember24();reset24();$('favorites24').value='0';recall24();assert.equal($('place25').value,'F16.01')
 use24(['','N1','',''],true);assert.equal(visible.length,4)
 use24(['','','','','F17.01'],false);assert(visible.some(c=>c.w==='pont élévateur'))
 use24(['','','','','F01.13'],false);assert(!visible.some(c=>c.w==='pont élévateur'))
 reset24();if(axis==='M03'){
 assert.equal(keys(db.n).length,209);assert.equal(cards.filter(c=>!live(c.id).length).length,17)
 assert(!Object.values(db.n).some(([t])=>/tiroir|boîte à gants|coffre|réfrigérateur|numérique/i.test(t)))
 choose('F01.03');showCard('13.06-07A');state('F01.03','Validé');await send23();assert(!dirty)
 assert.equal(forAxis('M01').l[focusId]['F04.02'],'Proposé')
 }
 })()
 `,context)
}
test('M01').then(()=>test('M02')).then(()=>test('M03'))
