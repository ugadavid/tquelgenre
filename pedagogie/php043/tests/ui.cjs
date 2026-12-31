const fs=require('fs'),vm=require('vm'),assert=require('assert')
const f=__dirname+'/../ftp/tqgirl/admin/039/'
const html=fs.readFileSync(f+'index.html','utf8')
for(const id of ['app','q','state','login','guide','atelier'])assert(html.replaceAll('"','').includes('id='+id))
const el={},node=sel=>el[sel]??={value:'',selectedIndex:0,showModal(){this.open=true},scrollTop:0,addEventListener(){}}
const env={document:{querySelector:node,addEventListener(){}},window:{addEventListener(){}},console,TextDecoder,TextEncoder,localStorage:{getItem(){return null}},navigator:{},AbortSignal,URL,Blob,location:{hash:''}}
vm.createContext(env)
for(const name of ['app','aide','studio','media'])vm.runInContext(fs.readFileSync(f+name+'.js','utf8').replace(/\nstart\(\)\s*$/,''),env)
const run=s=>vm.runInContext(s,env)
run("init({data:{books:[],steps:[],senses:[{id:37,forme:'siphon',accepte_m:1},{id:38,forme:'après-midi',accepte_m:1,accepte_f:1}],uses:[],tags:[],nodes:[],cards:[]},library:[],extra:{}});id=37;work38(false)")
assert(node('#desk38').innerHTML.includes('un siphon'))
assert(!node('#desk38').innerHTML.includes("value=\"both\""))
run('choose38(38)')
assert(node('#desk38').innerHTML.includes('un après-midi, une après-midi'))
run('work38(true);help38a()')
assert(node('#desk38').innerHTML.includes('Importer une image'))
assert(node('#guide').innerHTML.includes('Présentation'))
console.log('OK')
