<?php
declare(strict_types=1);
require __DIR__.'/../tqg-prive/modele35.php';
function test33(bool $ok):void{if(!$ok)throw new RuntimeException('Contrôle échoué');}
$db=new PDO('sqlite::memory:');
$db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
$db->sqliteCreateFunction('CHAR_LENGTH',fn($s)=>strlen((string)$s));
$db->exec('PRAGMA foreign_keys=ON');
$sql=file_get_contents($argv[1]);
$sql=preg_replace('/SET NAMES utf8mb4;| ENGINE=InnoDB [^;]+;/',';',$sql);
$db->exec(str_replace(['SQL SECURITY INVOKER ','UNION DISTINCT','START TRANSACTION'],['','UNION','BEGIN'],$sql));
$r=read35($db,$argv[2]);
foreach(['books'=>304,'steps'=>51,'uses'=>374,'senses'=>135,'needs'=>77,'examples'=>541,'nodes'=>644,'cards'=>260,'selection'=>260] as $k=>$n)test33(count($r['data'][$k])===$n);
test33(count($r['images'])===144);
$w=array_values(array_filter($r['data']['examples'],fn($x)=>str_contains($x['phrase'],'foutu siphon')));
test33(count($w)===2);
$v=['id'=>$w[0]['usage_id'],'rang'=>$w[0]['rang'],'avant'=>$w[0]['phrase'],'phrase'=>'Essai à l’évier 💧'];
test33(correct35($db,$v)['phrase']===$v['phrase']);
try{correct35($db,$v);test33(false);}catch(Conflict35 $e){}
foreach(['  ',str_repeat('à',2001)] as $bad){
 try{correct35($db,['phrase'=>$bad]+$v);test33(false);}catch(InvalidArgumentException $e){}
}
$after=read35($db,$argv[2])['data']['examples'];
test33(in_array($w[1],$after,true)&&!in_array($w[0],$after,true));
test33(count(array_filter($after,fn($x)=>$x['phrase']===$v['phrase']))===1);
correct35($db,['phrase'=>$v['avant'],'avant'=>$v['phrase']]+$v);
test33(read35($db,$argv[2])['data']['examples']===$r['data']['examples']);
function action35($op,$b=0,$e=0,$id=0,$extra=[]){
 global $db;
 $result=write35($db,$extra+['revision'=>revision35($db),'op'=>$op,'book'=>$b,'step'=>$e,'target'=>$id]);
 return intval(explode('/',$result['dest'])[1]??0);
}
function fails35($fn,$class){
 global $db;$old=revision35($db);
 try{$fn();test33(false);}catch(Throwable $err){if(!($err instanceof $class))throw $err;}
 test33(!$db->inTransaction()&&revision35($db)===$old);
}
$col=action35('create',0,0,0,['title'=>'Cuisine 🪠','nature'=>'P']);
fails35(fn()=>action35('rename',$col,0,0,['title'=>'Erreur','revision'=>$r['revision']]),Conflict35::class);
action35('rename',$col,0,0,['title'=>'Cuisine à moi']);
$e=action35('addStep',$col,0,0,['title'=>'Étape A']);
$f=action35('addStep',$col,0,0,['title'=>'Étape B']);
action35('moveStep',$col,$e,0,['delta'=>1]);
test33($db->query("SELECT id FROM irl32_etape WHERE parcours_id=$col ORDER BY rang")->fetchColumn()===$f);
action35('renameStep',$col,$e,0,['title'=>'Ma fuite']);
action35('attach',$col,$e,2,['title'=>'Une fuite !']);
action35('need',$col,$e,1,['title'=>'Un plan.']);
fails35(fn()=>action35('attach',$col,$e,2,['title'=>'Doublon']),InvalidArgumentException::class);
$us=$db->query("SELECT id FROM irl32_usage WHERE etape_id=$e ORDER BY rang")->fetchAll(PDO::FETCH_COLUMN);
action35('moveUse',$col,$e,$us[1],['delta'=>-1]);
action35('rule',$col,$e,0,['criterion'=>'GENRE','title'=>'F','group'=>1]);
$count=fn()=>$db->query("SELECT COUNT(*) FROM irl32_v_selection WHERE etape_id=$e")->fetchColumn();
$n=$count();test33($n>1);
action35('exclude',$col,$e,2);test33($count()===$n-1);
action35('include',$col,$e,2);test33($count()===$n);
action35('rule',$col,$e,0,['criterion'=>'BRANCHE','axis'=>'M03','code'=>'F17.02','group'=>1]);
test33($count()<$n);
$copy=action35('copy',$col,0,0,['title'=>'Copie']);
$cu=$db->query("SELECT u.id FROM irl32_usage u JOIN irl32_etape e ON e.id=u.etape_id WHERE e.parcours_id=$copy AND u.sens_id=2")->fetchColumn();
correct35($db,['id'=>$cu,'rang'=>1,'phrase'=>'Nouvelle phrase','avant'=>'Une fuite !']);
test33($db->query("SELECT phrase FROM irl32_exemple WHERE usage_id=$us[0]")->fetchColumn()==='Une fuite !');
$g=action35('create',0,0,0,['nature'=>'G','title'=>'Maison']);
action35('join',$g,0,$col);action35('join',$g,0,$copy);
action35('moveChild',$g,0,$copy,['delta'=>-1]);
fails35(fn()=>action35('join',$g,0,$g),InvalidArgumentException::class);
fails35(fn()=>action35('delete',$col,0,0,['confirm'=>$col]),Linked35::class);
action35('leave',$g,0,$col);action35('delete',$g,0,0,['confirm'=>$g]);
$k=action35('copyStep',$col,$e,0,['title'=>'Double']);
action35('deleteStep',$col,$k,0,['confirm'=>$k]);
action35('removeUse',$col,$e,$us[1],['confirm'=>$us[1]]);
$rid=$db->query("SELECT id FROM irl32_regle_etape WHERE etape_id=$e")->fetchColumn();
action35('unrule',$col,$e,$rid);
foreach([$col,$copy] as $i)action35('delete',$i,0,0,['confirm'=>$i]);
test33(revision35($db)===$r['revision']);
test33(read35($db,$argv[2])['data']===$r['data']);
$start=revision35($db);
$batch=fn($ids)=>action35('batch',0,0,0,['rows'=>$ids]);
fails35(fn()=>$batch([1,42]),LexError35::class);
test33($start===revision35($db));
$batch(array_values(array_diff(range(1,77),[42])));
$almost=read35($db,$argv[2]);
test33(count($almost['data']['needs'])===1&&$almost['data']['needs'][0]['forme']==='clé');
$entry=definitions35()[42];$entry['libelle']='Serrure du logement';
$key=action35('resolve',0,0,0,$entry+['need'=>42,'distinct'=>true]);
$end=read35($db,$argv[2]);
test33(count($end['data']['senses'])===212&&count($end['data']['needs'])===0);
test33(count($end['data']['cards'])===260&&$end['data']['examples']===$r['data']['examples']);
test33(count(array_filter($end['data']['uses'],fn($u)=>$u['sens_id']!==null))===374);
test33($db->query('SELECT COUNT(*) FROM irl32_graphie')->fetchColumn()===210);
test33($db->query("SELECT COUNT(*) FROM irl32_sens s JOIN irl32_graphie g ON s.graphie_id=g.id WHERE g.forme='clé'")->fetchColumn()===2);
$entry['api']='kle';$entry['definition']='Objet pour ouvrir la porte.';
action35('editSense',0,0,0,$entry+['sense'=>$key,'distinct'=>true]);
test33($db->query("SELECT definition FROM irl32_sens WHERE id=$key")->fetchColumn()===$entry['definition']);
$pm=action35('createSense',0,0,0,['forme'=>'après-midi','libelle'=>'Partie du jour','genres'=>'MF']);
test33($db->query("SELECT COUNT(*) FROM irl32_sens_genre WHERE sens_id=$pm")->fetchColumn()===2);
fails35(fn()=>$batch([2]),LexError35::class);
$db->exec("INSERT INTO irl32_besoin VALUES (501,'clé','Logement'); INSERT INTO irl32_besoin_genre VALUES (501,'F'); INSERT INTO irl32_usage(id,etape_id,rang,besoin_id) VALUES(801,1,700,501)");
action35('link',0,0,0,['sense'=>$key,'need'=>501]);
test33($db->query("SELECT sens_id FROM irl32_usage WHERE id=801")->fetchColumn()===$key);
$x=$w[0]; correct35($db,["id"=>$x["usage_id"],"rang"=>$x["rang"],"avant"=>$x["phrase"],"phrase"=>$x["phrase"],"illustrated"=>"M","revision"=>revision35($db)]);
test33($db->query("SELECT COUNT(*) FROM irl32_exemple WHERE genre_illustre='M'")->fetchColumn()===1);
echo json_encode($r,JSON_THROW_ON_ERROR);
