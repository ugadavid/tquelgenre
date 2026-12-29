const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const js=fs.readFileSync(__dirname+'/../public/admin/jardin24.js','utf8')
async function test(axe){
 const dom={},store=new Map(),startData23=JSON.parse(fs.readFileSync('test24-'+axe+'.json'))
 const context={assert,console,structuredClone,startData23,document:{querySelector(){return {}},getElementById(id){return dom[id]??={value:'',showModal(){},close(){}}}},window:{addEventListener(){}},innerWidth:1280,alert(t){throw Error(t)},confirm(){return true},prompt(){return 'Test'},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},clearTimeout(){},setTimeout(){},api23:async cmd=>{fs.writeFileSync('requete24.json',JSON.stringify(cmd));return {...cmd,revision:cmd.revision+1,ref:'test'}}}
 await vm.runInNewContext(js+`
 ;(async()=>{
 assert.equal(visible.length,144);assert.equal(forAxis('M02').n.N1[0],'Mouaip')
 example24();console.log(axis,visible.map(c=>c.id+' '+c.w));assert.equal(visible.length,5)
 assert.equal(visible.filter(c=>c.w==='facture').length,2)
 remember24();reset24();$('favorites24').value='0';recall24();assert.equal(visible.length,5)
 $('strict24').checked=true;grid();assert.equal(visible.length,0)
 use24(['F04','F07.09','',''],false);assert(visible.some(c=>c.w==='siphon'))
 use24(['','N1','',''],true);assert.equal(visible.length,4)
 if(axis==='M01'){
  example24();focusId='13.06-09A';state('F12.01','Validé');await send23();assert(!dirty)
  use24(['F12.01','','F',''],true);assert.equal(visible.length,1)
 }else{reset24();choose('N1');assert.equal(visible.length,4)}
 })()
 `,context)
}
test('M01').then(()=>test('M02'))
