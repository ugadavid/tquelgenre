const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const sample=JSON.parse(fs.readFileSync(process.argv[2]))
const nodes={},document={getElementById:k=>nodes[k]??={value:'',showModal(){this.open=true},focus(){},close(){this.open=false}},querySelectorAll:()=>[]}
const env={assert,sample,document,location:{hash:''},console}
vm.runInNewContext(fs.readFileSync(__dirname+'/../public/admin/035/app.js','utf8').replace(/start\(\)\s*$/,'')+`
prepare(sample.data,sample.images)
function page(name){location.hash='#'+name;render();return $('main').innerHTML}
page('books');assert.equal($('count').textContent,'304 / 304')
$('f').value='yes';$('f').onchange();assert.equal($('count').textContent,'6 / 304')
for(const [id,n] of [[1306,72],[1709,72],[6001,51],[6002,32],[6003,22],[6004,11]]){
 page('book/'+id);assert.equal(deck.length,n)
 for(const c of deck){assert.equal(c.u.book.id,id);assert(pic(c.u))}
}
for(const s of d.steps)page('step/'+s.id)
for(const s of d.senses)page('sense/'+s.id)
for(const n of d.needs)page('need/'+n.id)
page('lex');$('q').value='foutu siphon';$('q').oninput();assert.equal($('count').textContent,'1 / 135')
page('needs');$('f').value='2';$('f').onchange();assert.equal($('count').textContent,'27 / 77')
page('garden');page('node/M03/F17.02')
assert.equal(deck.filter(c=>c.u.item.forme==='fuite').length,1)
buildDeck(d.cards.map(c=>U[c.usage_id].sens_id));assert.equal(deck.length,135)
assert.equal(deck.filter(c=>c.u.item.forme==='compteur').length,2)
pos=0;quiz();answer(gender(deck[0].u.item));assert($('answer').innerHTML.includes('Bravo'))
assert(page('stats').includes('144'))
assert(url.endsWith('coulisses35.php'))
assert(page('books').includes('data-op="create"'))
assert(page('book/6003').includes('data-op="copy"'))
assert(page('book/1306').includes('data-op="moveStep"'))
for(const op of ['rule','attach','need','copyStep','moveUse','deleteStep'])assert(page('step/1').includes('data-op="'+op+'"'))
assert(editorBook({nature:'G',titre:'Test',children:[B[1306]],ids:B[1306].ids,todo:[],id:98000}).includes('data-op="leave"'))
assert.equal(d.needs.filter(eligible).length,76);assert(!eligible(N[42]));assert(page("need/42").includes("Rattacher à un sens existant"));assert(page("lex").includes("Nouveau sens"));assert(page("step/1").includes("uses35"));assert.equal(page("step/1").split("use35").length-1,6)
console.log('OK · parcours, recherche, observatoire, jardin, tirage et contrôle des images')
`,env)
