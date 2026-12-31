const fs=require('fs'),vm=require('vm'),assert=require('assert')
const f=__dirname+'/../ftp/tqgirl/admin/039/'
const html=fs.readFileSync(f+'index.html','utf8')
for(const id of ['app','q','state','login','guide','atelier'])assert(html.replaceAll('"','').includes('id='+id))
const el={},node=sel=>el[sel]??={value:'',selectedIndex:0,showModal(){this.open=true},scrollTop:0,addEventListener(){}}
const env={links46:()=>'',innerWidth:1200,document:{querySelector:node,addEventListener(){}},window:{addEventListener(){}},console,TextDecoder,TextEncoder,localStorage:{getItem(){return null}},navigator:{},AbortSignal,URL,Blob,location:{hash:''}}
vm.createContext(env)
for(const name of ['app','aide','media'])vm.runInContext(fs.readFileSync(f+name+'.js','utf8').replace(/\nstart\(\)\s*$/,''),env)
const run=s=>vm.runInContext(s,env)
node('aside').querySelectorAll=()=>[]
run("init({data:{books:[],steps:[],senses:[{id:1,forme:'siphon',definition:'Plomberie',accepte_m:1}],uses:[],tags:[],nodes:[],cards:[],illustrations:[],needs:[],groups:[],selection:[]},library:[],extra:{1:{pin:true,relecture:false,note:'idée'}}});id=1;mode='À relire';draw();show()")
assert(!node('section').innerHTML.includes('siphon'))
assert(node('aside').innerHTML.includes('maxlength=150'))
assert(node('aside').innerHTML.includes('maxlength=64'))
run("save('relecture',true);draw();show()")
assert(node('section').innerHTML.includes('siphon'))
run("save('relecture',false);draw();show()")
assert(!node('section').innerHTML.includes('siphon'))
assert(run('data(1).pin'))
assert.equal(run('data(1).note'),'idée')
console.log('Filtre OK')
