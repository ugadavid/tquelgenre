<?php
declare(strict_types=1);
require __DIR__.'/../tqg-prive/modele34.php';
function test33(bool $ok):void{if(!$ok)throw new RuntimeException('Contrôle échoué');}
$db=new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
$db->sqliteCreateFunction('CHAR_LENGTH',fn($s)=>strlen((string)$s));
$db->exec('PRAGMA foreign_keys=ON');
$sql=file_get_contents($argv[1]);
$sql=preg_replace('/SET NAMES utf8mb4;| ENGINE=InnoDB [^;]+;/',';',$sql);
$db->exec(str_replace(['SQL SECURITY INVOKER ','UNION DISTINCT','START TRANSACTION'],['','UNION','BEGIN'],$sql));
$r=read34($db,$argv[2]);
foreach(['books'=>304,'steps'=>51,'uses'=>374,'senses'=>135,'needs'=>77,'examples'=>541,'nodes'=>644,'cards'=>260,'selection'=>260] as $k=>$n)test33(count($r['data'][$k])===$n);
test33(count($r['images'])===144);
$w=array_values(array_filter($r['data']['examples'],fn($x)=>str_contains($x['phrase'],'foutu siphon')));
test33(count($w)===2);
$v=['id'=>$w[0]['usage_id'],'rang'=>$w[0]['rang'],'avant'=>$w[0]['phrase'],'phrase'=>'Essai à l’évier 💧'];
test33(correct34($db,$v)['phrase']===$v['phrase']);
try{correct34($db,$v);test33(false);}catch(Conflict34 $e){}
foreach(['  ',str_repeat('à',2001)] as $bad){
 try{correct34($db,['phrase'=>$bad]+$v);test33(false);}catch(InvalidArgumentException $e){}
}
$after=read34($db,$argv[2])['data']['examples'];
test33(in_array($w[1],$after,true)&&!in_array($w[0],$after,true));
test33(count(array_filter($after,fn($x)=>$x['phrase']===$v['phrase']))===1);
correct34($db,['phrase'=>$v['avant'],'avant'=>$v['phrase']]+$v);
test33(read34($db,$argv[2])['data']['examples']===$r['data']['examples']);
function action34($op,$b=0,$e=0,$id=0,$extra=[]){
 global $db;
 $result=write34($db,$extra+['revision'=>revision34($db),'op'=>$op,'book'=>$b,'step'=>$e,'target'=>$id]);
 return intval(explode('/',$result['dest'])[1]??0);
}
function fails34($fn,$class){
 global $db;$old=revision34($db);
 try{$fn();test33(false);}catch(Throwable $err){if(!($err instanceof $class))throw $err;}
 test33(!$db->inTransaction()&&revision34($db)===$old);
}
$col=action34('create',0,0,0,['title'=>'Cuisine 🪠','nature'=>'P']);
fails34(fn()=>action34('rename',$col,0,0,['title'=>'Erreur','revision'=>$r['revision']]),Conflict34::class);
action34('rename',$col,0,0,['title'=>'Cuisine à moi']);
$e=action34('addStep',$col,0,0,['title'=>'Étape A']);
$f=action34('addStep',$col,0,0,['title'=>'Étape B']);
action34('moveStep',$col,$e,0,['delta'=>1]);
test33($db->query("SELECT id FROM irl32_etape WHERE parcours_id=$col ORDER BY rang")->fetchColumn()===$f);
action34('renameStep',$col,$e,0,['title'=>'Ma fuite']);
action34('attach',$col,$e,2,['title'=>'Une fuite !']);
action34('need',$col,$e,1,['title'=>'Un plan.']);
fails34(fn()=>action34('attach',$col,$e,2,['title'=>'Doublon']),InvalidArgumentException::class);
$us=$db->query("SELECT id FROM irl32_usage WHERE etape_id=$e ORDER BY rang")->fetchAll(PDO::FETCH_COLUMN);
action34('moveUse',$col,$e,$us[1],['delta'=>-1]);
action34('rule',$col,$e,0,['criterion'=>'GENRE','title'=>'F','group'=>1]);
$count=fn()=>$db->query("SELECT COUNT(*) FROM irl32_v_selection WHERE etape_id=$e")->fetchColumn();
$n=$count();test33($n>1);
action34('exclude',$col,$e,2);test33($count()===$n-1);
action34('include',$col,$e,2);test33($count()===$n);
action34('rule',$col,$e,0,['criterion'=>'BRANCHE','axis'=>'M03','code'=>'F17.02','group'=>1]);
test33($count()<$n);
$copy=action34('copy',$col,0,0,['title'=>'Copie']);
$cu=$db->query("SELECT u.id FROM irl32_usage u JOIN irl32_etape e ON e.id=u.etape_id WHERE e.parcours_id=$copy AND u.sens_id=2")->fetchColumn();
correct34($db,['id'=>$cu,'rang'=>1,'phrase'=>'Nouvelle phrase','avant'=>'Une fuite !']);
test33($db->query("SELECT phrase FROM irl32_exemple WHERE usage_id=$us[0]")->fetchColumn()==='Une fuite !');
$g=action34('create',0,0,0,['nature'=>'G','title'=>'Maison']);
action34('join',$g,0,$col);action34('join',$g,0,$copy);
action34('moveChild',$g,0,$copy,['delta'=>-1]);
fails34(fn()=>action34('join',$g,0,$g),InvalidArgumentException::class);
fails34(fn()=>action34('delete',$col,0,0,['confirm'=>$col]),Linked34::class);
action34('leave',$g,0,$col);action34('delete',$g,0,0,['confirm'=>$g]);
$k=action34('copyStep',$col,$e,0,['title'=>'Double']);
action34('deleteStep',$col,$k,0,['confirm'=>$k]);
action34('removeUse',$col,$e,$us[1],['confirm'=>$us[1]]);
$rid=$db->query("SELECT id FROM irl32_regle_etape WHERE etape_id=$e")->fetchColumn();
action34('unrule',$col,$e,$rid);
foreach([$col,$copy] as $i)action34('delete',$i,0,0,['confirm'=>$i]);
test33(revision34($db)===$r['revision']);
test33(read34($db,$argv[2])['data']===$r['data']);
echo json_encode($r,JSON_THROW_ON_ERROR);
