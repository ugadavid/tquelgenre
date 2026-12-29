<?php
// À inclure dans un banc local après chargement du service, avec une base de recette isolée.
if(PHP_SAPI!=='cli'||$db->getAttribute(PDO::ATTR_DRIVER_NAME)!=='sqlite')exit(1);
function check23($ok){if(!$ok)throw new Exception('Échec de recette');}
$cmd=json_decode(file_get_contents($argv[1]),true,16,JSON_THROW_ON_ERROR);
$db->beginTransaction();locked23($db,$ids,$cmd,1);$db->commit();
$actual=read23($db,$ids);
$k=array_search(['Mouaip',[]],$actual['n'],true);
check23($k&&$actual['tags'][$k]===['essai']);
check23(count(array_filter($actual['l'],fn($l)=>isset($l[$k])))===4);
foreach(['stale','cycle','missing','bad','duplicate'] as $test){
 $try=$cmd;if($test!=='stale')$try['revision']=2;
 if($test==='cycle')$try['data']['n']['F01'][1]=['F01.01'];
 if($test==='missing')unset($try['data']['l']['13.06-01F']);
 if($test==='bad')$try['data']['l']['13.06-01F'][$k]='???';
 $db->beginTransaction();
 try{
  if($test==='duplicate')$db->exec("INSERT INTO irl_jardin_historique(revision,acteur,classement) VALUES(3,1,'{}')");
  locked23($db,$ids,$try,2);throw new Exception("Échec du refus $test");
 }catch(JError|PDOException $e){$db->rollBack();check23(read23($db,$ids)===$actual);}
}
echo "4/4 après relecture, tag et cinq refus OK\n";
