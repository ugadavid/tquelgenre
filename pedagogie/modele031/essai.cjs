const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const buttons=[],nodes={},node=()=>({value:'',add(){},append(b){buttons.push(b)}})
const document={getElementById:k=>nodes[k]??=node(),createElement:node}
vm.runInNewContext(fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0],{document,Option:class{},Map,Set})
assert.equal(nodes.stats.textContent,'374 usages · 135 sens · 541 exemples')
for(const [i,t] of ['5 usages · 1 sens · 6 exemples','6 usages · 1 sens','4 usages · 2 sens'].entries()){
 buttons[i].onclick();assert(nodes.stats.textContent.startsWith(t),nodes.stats.textContent)
}
buttons.at(-1).onclick();nodes.kind.value='no';nodes.kind.onchange();assert(nodes.stats.textContent.startsWith('114 usages'))
console.log('OK · filtres et compteurs')
