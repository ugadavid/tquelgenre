const fs=require('fs'),assert=require('assert')
const script=fs.readFileSync('Sauvegarde.html','utf8').split('<script>')[1].split('</script>')[0]
const inspect=Function('document',script+';return inspect56')({querySelector:()=>({})})
let sql=''
for(const [t,n] of Object.entries({noeud:644,arete:544,sens_noeud:596,collection_noeud:300,regle_etape:0})){
 sql+='CREATE TABLE `irl32_'+t+'` (id INT);\n'
 if(n)sql+='INSERT INTO `irl32_'+t+'` (`id`) VALUES\n'+Array(n).fill("('l''eau ; (test)')").join(',\n')+';\n'
}
for(const v of ['branche','dynamique','selection'])sql+='CREATE ALGORITHM=UNDEFINED SQL SECURITY INVOKER VIEW `irl32_v_'+v+'` AS SELECT 1;\n'
assert(inspect(sql).every(x=>x[2]))
assert(!inspect(sql.replace('INSERT INTO','-- INSERT INTO')).every(x=>x[2]))
assert(!inspect(sql.replace('v_selection','v_x')).every(x=>x[2]))
console.log('Export local OK')
