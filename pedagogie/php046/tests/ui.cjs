const fs=require('fs'),vm=require('vm'),assert=require('assert')
const f=__dirname+'/../ftp/tqgirl/admin/039/'
const html=fs.readFileSync(f+'index.html','utf8')
for(const id of ['app','q','state','login','guide','atelier'])assert(html.replaceAll('"','').includes('id='+id))
const el={},node=sel=>el[sel]??={value:'',selectedIndex:0,showModal(){this.open=true},scrollTop:0,addEventListener(){}}
const env={clearLinks39(){},document:{querySelector:node,addEventListener(){}},window:{addEventListener(){}},console,TextDecoder,TextEncoder,localStorage:{getItem(){return null}},navigator:{},AbortSignal,URL,Blob,location:{hash:''}}
vm.createContext(env)
for(const name of ['app','galerie46','media'])vm.runInContext(fs.readFileSync(f+name+'.js','utf8').replace(/\nstart\(\)\s*$/,''),env)
const run=s=>vm.runInContext(s,env)
run("init({data:{books:[{id:1,titre:'Garage'}],steps:[{id:1,parcours_id:1,titre:'Diagnostic'}],senses:[{id:2,forme:'fuite'}],uses:[{id:1,sens_id:2,etape_id:1,image_id:1},{id:2,sens_id:2,etape_id:1,image_id:2}],illustrations:[{id:1,fichier:'images/tuyau.webp'},{id:2,fichier:'images/auto.webp'},{id:3,fichier:'images/libre.webp'}],tags:[],nodes:[],cards:[]},library:[],extra:{}});id=2;gallery46(2)")
assert(run("pic(2,D.uses[1])").includes('?img=2'))
assert(run("pic(2,D.uses[0])").includes('?img=1'))
assert(node('#detail46').innerHTML.includes('auto.webp'))
node('#free46').checked=true
run('grid46()')
assert(node('#grid46').innerHTML.includes('libre.webp'))
assert(!node('#grid46').innerHTML.includes('auto.webp'))
console.log('Galerie JS OK')
