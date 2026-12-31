const fs=require('fs'),vm=require('vm'),assert=require('assert')
const f=__dirname+'/../ftp/tqgirl/admin/039/'
const html=fs.readFileSync(f+'index.html','utf8')
for(const id of ['app','q','state','login','guide','atelier'])assert(html.replaceAll('"','').includes('id='+id))
const el={},node=sel=>el[sel]??={value:'',selectedIndex:0,showModal(){this.open=true},scrollTop:0,addEventListener(){}}
const env={document:{querySelector:node,addEventListener(){}},window:{addEventListener(){}},console,TextDecoder,TextEncoder,localStorage:{getItem(){return null}},navigator:{},AbortSignal,URL,Blob,location:{hash:''}}
vm.createContext(env)
for(const name of ['app','aide','studio','media'])vm.runInContext(fs.readFileSync(f+name+'.js','utf8').replace(/\nstart\(\)\s*$/,''),env)
const run=s=>vm.runInContext(s,env)
run("init({data:{books:[],steps:[],senses:[{id:1,graphie_id:1,forme:'souris',accepte_f:1},{id:2,graphie_id:1,forme:'souris',accepte_f:1},{id:3,graphie_id:2,forme:'voile',accepte_f:1},{id:4,graphie_id:2,forme:'voile',accepte_m:1},{id:5,graphie_id:3,forme:'après-midi',accepte_f:1,accepte_m:1}],uses:[],tags:[],nodes:[],cards:[],illustrations:[]},library:[{id:1,sens_id:1,fichier:'souris.wav'},{id:2,sens_id:3,fichier:'voile.wav'}],extra:{}});id=2;work38(false)")
assert(node('#desk38').innerHTML.includes('Partager cet enregistrement'))
assert(node('#desk38').innerHTML.includes('une souris'))
assert(!node('#desk38').innerHTML.includes('value="both"'))
run('choose38(4)')
assert(!node('#desk38').innerHTML.includes('Partager cet enregistrement'))
assert(node('#desk38').innerHTML.includes('un voile'))
run('choose38(5)')
assert(node('#desk38').innerHTML.includes('un après-midi'))
assert.equal(run('slots38().length'),1)
run('toggle011(1)')
assert.equal(run('library38.length'),2)
run('toggle011(2)')
assert.equal(run('library38.length'),3)
console.log('Studio UI OK')
node('#store38').selectedOptions=[{textContent:'Optimisé'}]
node('#store38').value='mix'
node('#preview38').scrollIntoView=()=>{}
node('#rms38').value='-20'
run('prepare39(new Float32Array(48000).fill(.25),48000)')
assert.equal(run('local38.blob.size'),96044)
assert(node('#preview38').innerHTML.includes('Valider sur OVH'))
env.crypto=require('crypto').webcrypto
run('free38();target38=2')
env.files=new Map()
run(`folder39={async getFileHandle(n,opt){if(!files.has(n)&&!opt)throw Object.assign(Error(),{name:'NotFoundError'});return {async getFile(){return files.get(n)},async createWritable(){return {async write(b){files.set(n,b)},async close(){}}}}}}`)
;(async()=>{
 await run(`(async()=>{let b=wav38(new Float32Array(100),48000);local38={blob:b};await zi38(b)})()`)
 assert.equal(env.files.size,2)
 console.log('WAV + ZI simulé OK')
})().catch(e=>{console.error(e);process.exitCode=1})
