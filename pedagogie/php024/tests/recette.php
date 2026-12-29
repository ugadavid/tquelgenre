<?php
require __DIR__.'/../../php020/tqg-prive/galerie20.php';
require __DIR__.'/../../php023/tqg-prive/jardin23.php';
$db=new PDO('sqlite::memory:');
if(!is_file('q20.db'))exit(1);$db->exec("ATTACH 'q20.db' AS ancien");
foreach($db->query("select name from ancien.sqlite_master where type='table' and name like 'irl_%'")->fetchAll(PDO::FETCH_COLUMN) as $t)$db->exec("CREATE TABLE $t AS SELECT * FROM ancien.$t");
$db->exec('CREATE UNIQUE INDEX pk ON irl_ped_carte(id); PRAGMA foreign_keys=ON;');
$db->exec(preg_replace('/ ENGINE=InnoDB[^;]*| ON UPDATE CURRENT_TIMESTAMP|,KEY[(][^)]*[)]/','',file_get_contents(__DIR__.'/../../php023/tqg-prive/schema23.sql')));
$db->exec('insert into irl_jardin_etat(id,revision) values(1,0)');
[$cards,$ids]=catalog23($db);
$x=locked23($db,$ids,['op'=>'installer'],0);
require __DIR__.'/../tqg-prive/axes24.php';
function ok24($x){if(!$x)throw new Exception('Échec');}
$x['n']['N1']=['Mouaip',[]];$x['tags']['N1']=['essai'];
foreach(array_slice(array_keys($ids),2,4) as $k)$x['l'][$k]['N1']='Validé';
$domain=locked23($db,$ids,['op'=>'enregistrer','revision'=>1,'data'=>$x],1);
$ddl=preg_replace('/ ENGINE=InnoDB[^;]*| ON UPDATE CURRENT_TIMESTAMP|,KEY[(][^)]*[)]/','',file_get_contents(__DIR__.'/../tqg-prive/schema24.sql'));
$db->exec($ddl);$db->exec($ddl);
$db->exec("INSERT INTO irl_axe(axe,libelle) VALUES('M01','Nature')");
$db->beginTransaction();
$m=locked24($db,$ids,['op'=>'installer','axe'=>'M01'],0,'M01');
$db->commit();
ok24(count($m['n'])===132&&array_sum(array_map('count',$m['l']))===156&&read24($db,$ids,'M02')===$domain);
foreach(['M01','M02'] as $axis){
 $file=['axe'=>$axis,'cards'=>$cards,'data'=>wire23($axis==='M01'?$m:$domain),'other'=>wire23($axis==='M01'?$domain:$m),'versions'=>['M01'=>1,'M02'=>2],'revision'=>$axis==='M01'?1:2];
 file_put_contents("test24-$axis.json",json_encode($file,JSON_THROW_ON_ERROR));
}
if(isset($argv[1])){
 $cmd=json_decode(file_get_contents($argv[1]),true,16,JSON_THROW_ON_ERROR);
 $db->beginTransaction();locked24($db,$ids,$cmd,1,'M01');$db->commit();
 ok24(read24($db,$ids,'M02')===$domain&&read24($db,$ids,'M01')['l']['13.06-09A']['F12.01']==='Validé');
 foreach(['stale','axis','cycle','sql'] as $test){
  $c=$cmd;if($test!=='stale')$c['revision']=2;
  if($test==='axis')$c['axe']='M02';
  if($test==='cycle')$c['data']['n']['F01'][1]=['F01.01'];
  $before=read24($db,$ids,'M01');$db->beginTransaction();
  try{
   if($test==='sql')$db->exec("INSERT INTO irl_axe_historique(axe,revision,acteur,classement) VALUES('M01',3,1,'{}')");
   locked24($db,$ids,$c,2,'M01');throw new Exception('Refus absent');
  }catch(JError|PDOException $e){$db->rollBack();ok24($before===read24($db,$ids,'M01')&&$domain===read24($db,$ids,'M02'));}
 }
 $domain['tags']['N1'][]='test';
 locked24($db,$ids,['axe'=>'M02','revision'=>2,'op'=>'enregistrer','data'=>$domain],2,'M02');
 ok24(read24($db,$ids,'M01')===$before&&read24($db,$ids,'M02')==$domain);
 echo "OK isolation, refus et relecture\n";
}
