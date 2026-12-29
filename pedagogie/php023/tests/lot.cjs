const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const dom={},startData23=JSON.parse(fs.readFileSync(process.argv[2]))
let remote
const context={assert,console,structuredClone,startData23,document:{querySelector(){return {}},getElementById(id){return dom[id]??={value:'',showModal(){},close(){}}}},window:{addEventListener(){}},innerWidth:1280,alert(t){throw Error(t)},confirm(){return true},clearTimeout(){},setTimeout(){},api23:async cmd=>{remote=structuredClone(cmd);return {...remote,revision:cmd.revision+1,ref:'test'}}}
const js=fs.readFileSync(__dirname+'/../public/admin/jardin23.js','utf8')
vm.runInNewContext(js+`
;(async()=>{
assert.equal(visible.length,144);quick23(3);assert.equal(visible.length,20)
quick23(2);assert.equal(visible.length,72);quick23(0)
let ids=cards.slice(2,6).map(c=>c.id);focusId='13.06-01F';
ids.forEach(id=>picked.add(id));grid();edit('','');$('label').value='Mouaip';$('commit').onclick();
let dest=$('target').value;assert.equal(titleFor(dest),'Mouaip');assert.equal(picked.size,4)
eval($('detail').innerHTML.match(/onclick="(addChecked[^"]+)"/)[1]);
assert.equal(sets[dest].size,4);assert(dirty)
marked.add(dest);$('labels').value='Essai';tagSet(false);await send23();assert(!dirty);assert.equal(revision,2)
historyStep(back,next);assert(dirty);api23=async()=>{throw Error('Conflit')};await send23();assert(dirty);assert($('dbStatus').textContent.includes('Conflit'))
})()
`,context).then(()=>{fs.writeFileSync(process.argv[3],JSON.stringify(remote));console.log('Lot et conflit OK')})
