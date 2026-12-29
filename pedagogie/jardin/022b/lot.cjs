const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const dom={},store=new Map()
const context={assert,console,structuredClone,document:{getElementById(id){return dom[id]??={value:'',showModal(){},close(){}}}},innerWidth:1280,alert(t){throw Error(t)},confirm(){return true},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},clearTimeout(){},setTimeout(){}}
const js=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0]
vm.runInNewContext(js+`
(async()=>{
let ids=cards.slice(2,6).map(c=>c.id);focusId='13.06-01F';
function check(){ids.forEach(id=>picked.add(id));grid()}
check();edit('','');$('label').value='Mouaip';$('commit').onclick();
let dest=$('target').value;assert.equal(titleFor(dest),'Mouaip');assert.equal(picked.size,4)
function verify(){assert.equal(sets[dest].size,4);for(let id of ids)assert.equal(db.l[id][dest],'Validé')}
assert($('detail').innerHTML.includes('Ajouter les 4 cartes cochées'))
eval($('detail').innerHTML.match(/onclick="(addChecked[^"]+)"/)[1]);verify()
let raw=localStorage.getItem(key+'-b');assert($('receipt').innerHTML.includes('4/4'))
historyStep(back,next);assert.equal(sets[dest].size,0)
check();$('target').value=dest;addChecked($('target').value);verify()
historyStep(back,next);check();drag=picked.size?[...picked]:[focusId];add(dest,drag);verify()
historyStep(back,next);check();batch();$('after').value='Ajouter un lien';$('where').value=dest;preview();commitBatch();verify()
historyStep(back,next);add(dest,[focusId]);check();addChecked(dest);verify();assert($('receipt').innerHTML.includes('3 ajout(s)'))
historyStep(back,next);assert.equal(sets[dest].size,1)
await restore({files:[{text:async()=>raw}]});verify();choose(dest);assert.equal(visible.length,4)
console.log('Mouaip OK 4/4')
})()
`,context)
