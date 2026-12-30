<?php
declare(strict_types=1);
require __DIR__.'/../tqg-prive/modele33.php';
function test33(bool $ok):void{if(!$ok)throw new RuntimeException('Contrôle échoué');}
$db=new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
$db->sqliteCreateFunction('CHAR_LENGTH',fn($s)=>strlen((string)$s));
$db->exec('PRAGMA foreign_keys=ON');
$sql=file_get_contents($argv[1]);
$sql=preg_replace('/SET NAMES utf8mb4;| ENGINE=InnoDB [^;]+;/',';',$sql);
$db->exec(str_replace(['SQL SECURITY INVOKER ','UNION DISTINCT','START TRANSACTION'],['','UNION','BEGIN'],$sql));
$r=read33($db,$argv[2]);
foreach(['books'=>304,'steps'=>51,'uses'=>374,'senses'=>135,'needs'=>77,'examples'=>541,'nodes'=>644,'cards'=>260,'selection'=>260] as $k=>$n)test33(count($r['data'][$k])===$n);
test33(count($r['images'])===144);
$w=array_values(array_filter($r['data']['examples'],fn($x)=>str_contains($x['phrase'],'foutu siphon')));
test33(count($w)===2);
$v=['id'=>$w[0]['usage_id'],'rang'=>$w[0]['rang'],'avant'=>$w[0]['phrase'],'phrase'=>'Essai à l’évier 💧'];
test33(correct33($db,$v)['phrase']===$v['phrase']);
try{correct33($db,$v);test33(false);}catch(Conflict33 $e){}
foreach(['  ',str_repeat('à',2001)] as $bad){
 try{correct33($db,['phrase'=>$bad]+$v);test33(false);}catch(InvalidArgumentException $e){}
}
$after=read33($db,$argv[2])['data']['examples'];
test33(in_array($w[1],$after,true)&&!in_array($w[0],$after,true));
test33(count(array_filter($after,fn($x)=>$x['phrase']===$v['phrase']))===1);
correct33($db,['phrase'=>$v['avant'],'avant'=>$v['phrase']]+$v);
test33(read33($db,$argv[2])['data']['examples']===$r['data']['examples']);
echo json_encode($r,JSON_THROW_ON_ERROR);
