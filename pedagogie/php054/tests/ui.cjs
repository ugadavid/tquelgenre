const fs=require('fs'),vm=require('vm'),assert=require('assert')
const dom={},get=k=>dom[k]??={value:'',elements:{target:{}},showModal(){},setCustomValidity(v){this.error=v}}
const env={document:{getElementById:get,querySelectorAll:()=>[]},location:{hash:'#books'},console,window:{}}
vm.createContext(env)
const run=s=>vm.runInContext(s,env)
run(fs.readFileSync(__dirname+'/../ftp/tqgirl/admin/035/app.js','utf8').replace(/\nstart\(\)\s*$/,''))
run("prepare({books:[{id:1,titre:'é'.repeat(64),groupe_id:1,rang:1}],groups:[{id:1,titre:'é'.repeat(64)}],steps:[{id:1,collection_id:1,titre:'é'.repeat(64)}],senses:[],uses:[],cards:[],pool:[],examples:[],selection:[]},{});render()")
for (const op of ['createGroup','renameGroup','copyGroup','create','rename','copy','addStep','renameStep','copyStep']){
 run("edit35({dataset:{op:'"+op+"',b:'1',e:'"+(op.endsWith('Step')?1:0)+"',i:'0',d:'0'}})")
 assert(get('panel').innerHTML.includes('id="title54"'))
 if(op.startsWith('copy'))assert(get('panel').innerHTML.includes('Copie · '+'é'.repeat(64)))
 const f=get('title54')
 f.value='é'.repeat(63)+'🪚';f.oninput();assert(!f.error);assert.equal(get('count54').textContent,'64 / 64')
 f.value+='a';f.oninput();assert(f.error)
 f.value='  ';f.oninput();assert(f.error)
}
console.log('9 formulaires OK')
