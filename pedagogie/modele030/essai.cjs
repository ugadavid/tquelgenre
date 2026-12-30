const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const nodes={},document={getElementById:k=>nodes[k]??={setAttribute(){}}}
vm.runInNewContext(fs.readFileSync(__dirname+'/TQG-PED-030.html','utf8').split('<script>')[1].split('</script>')[0]+
`for(const g of ['M','F']){answer(g);assert(el('msg').innerHTML.includes('Bravo'));assert(el('msg').innerHTML.includes('Quelle belle'))}
advance();answer('F');assert(el('msg').innerHTML.includes('encore'));advance();answer('F');assert(el('msg').innerHTML.includes('Bravo'))`,{document,assert})
