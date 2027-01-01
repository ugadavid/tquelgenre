<?php
declare(strict_types=1);
foreach(['commun','images','audio'] as $module)require_once __DIR__.'/coulisses/'.$module.'.php';
function verifierMedias(array $results):array{
 $errors=[];
 foreach(['images'=>'images33','sons'=>'sons'] as $kind=>$dir){
  foreach($results[$kind] as $row){
   $ref=$row['fichier'];
   try{
    if(!is_string($ref)||is_link(__DIR__.'/'.$dir))throw new RuntimeException();
    $file=$kind==='images'?cheminImage($ref):cheminAudio($ref);
    if(is_link($file)||!is_file($file)||!is_readable($file))throw new RuntimeException();
   }catch(Throwable){
    $errors[]=$dir.' · #'.$row['id'].' · '.$ref.' · chemin refusé, absent ou illisible';
    continue;
   }
   try{
    if($kind==='images'){
     $info=decrireImage($file);
     exiger($info['mime']===match(strtolower(pathinfo($file,PATHINFO_EXTENSION))){
      'jpg'=>'image/jpeg','webp'=>'image/webp','png'=>'image/png',default=>''
     });
     if($info['mime']==='image/webp'){
      $header=@file_get_contents($file,false,null,0,12);
      exiger(strlen($header)===12&&unpack('V',substr($header,4,4))[1]+8===filesize($file));
     }
    }else{
     $bytes=@file_get_contents($file,false,null,0,6000001);
     exiger($bytes!==false);
     verifierWav($bytes);
    }
   }catch(Throwable){$errors[]=$dir.' · #'.$row['id'].' · '.$ref.' · format invalide ou fichier incomplet';}
  }
 }
 foreach($results['liens'] as $row)$errors[]=$row['type'].' #'.$row['id'].' · référence manquante #'.$row['ref'];
 return $errors;
}
function queries():array{
 return [
 'serveur'=>"SELECT VERSION() mysql_version,DATABASE() cible,@@SESSION.foreign_key_checks fk,@@character_set_connection encodage",
 'objets'=>"SELECT TABLE_NAME nom,TABLE_TYPE nature FROM information_schema.tables WHERE TABLE_SCHEMA=DATABASE()",
 'comptages'=>"SELECT (SELECT COUNT(*) FROM irl32_collection) collections,(SELECT COUNT(*) FROM irl32_etape) etapes,(SELECT COUNT(*) FROM irl32_sens) sens,(SELECT COUNT(*) FROM irl32_exemple) exemples,(SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM (SELECT etape_id,sens_id FROM irl32_carte GROUP BY etape_id,sens_id HAVING COUNT(*)>1) d) doublons,(SELECT COUNT(*) FROM irl32_image) images,(SELECT COUNT(*) FROM irl32_sens WHERE favori=1) fiches,(SELECT COUNT(*) FROM irl32_audio) medias",
 'images'=>"SELECT id,fichier FROM irl32_image ORDER BY id",
 'sons'=>"SELECT id,fichier FROM irl32_audio ORDER BY id",
 'liens'=>"SELECT 'Carte' AS type,c.id,c.image_id AS ref FROM irl32_carte c LEFT JOIN irl32_image i ON i.id=c.image_id WHERE c.image_id IS NOT NULL AND i.id IS NULL UNION ALL SELECT 'Sens',s.id,s.audio_id FROM irl32_sens s LEFT JOIN irl32_audio a ON a.id=s.audio_id WHERE s.audio_id IS NOT NULL AND a.id IS NULL",
 'siphon'=>"SELECT DISTINCT x.phrase FROM irl32_exemple x JOIN irl32_carte c ON c.id=x.carte_id JOIN irl32_sens s ON s.id=c.sens_id JOIN irl32_graphie g ON g.id=s.graphie_id WHERE g.forme='siphon' AND (s.genre=0 OR s.genre IS NULL) ORDER BY x.phrase"
 ];
}
function verdict(array $results,string $db):array{
 $mysql=$results['serveur'][0];
 $entries=array_column($results['objets'],'nature','nom');
 $expected=require __DIR__.'/socle011.php';
 $missing=array_keys(array_diff_assoc($expected,$entries));
 $checks=[];
 $test=function($nom,$n,$min,$exact=false)use(&$checks){
  $checks[]=['nom'=>$nom,'reel'=>(int)$n,'attendu'=>$exact?$min:'≥ '.$min,'ok'=>$exact?(int)$n===$min:$n>=$min];
 };
 foreach(['BASE TABLE'=>'Tables du socle','VIEW'=>'Vues du socle'] as $type=>$name)
  $test($name,count(array_keys(array_intersect_assoc($expected,$entries),$type)),count(array_keys($expected,$type)),true);
 foreach(['collections'=>'Collections','etapes'=>'Étapes','sens'=>'Sens','exemples'=>'Exemples','images'=>'Illustrations','cartes'=>'Cartes des étapes','doublons'=>'Sens répétés dans une étape','fiches'=>'Favoris','medias'=>'Enregistrements audio'] as $k=>$label)
  $test($label,$results['comptages'][0][$k],in_array($k,['medias','fiches','doublons'])?0:1,$k==='doublons');
 $errors=verifierMedias($results);
 $test('Anomalies des médias',count($errors),0,true);
 $rows=$results['siphon'];$phrase='C’est encore ce foutu siphon qui fuit !';
 $found=in_array($phrase,array_column($rows,'phrase'),true);
 $test('Phrase témoin du siphon',(int)$found,1,true);
 $infra=['MySQL 8.4'=>str_starts_with($mysql['mysql_version'],'8.4.'),'Base sélectionnée'=>$mysql['cible']===$db,'Clés étrangères'=>(int)$mysql['fk']===1,'Connexion utf8mb4'=>$mysql['encodage']==='utf8mb4','Socle'=>!$missing];
 $ok=count(array_filter(array_column($checks,'ok')));
 return ['anomalies'=>$errors,'conforme'=>!in_array(false,$infra,true)&&$ok===count($checks),'infra'=>$infra,'manquants'=>$missing,'mysql'=>$mysql['mysql_version'],'controles'=>$checks,'valides'=>$ok,'siphon'=>['ok'=>$found,'temoin'=>$phrase,'exemples'=>$rows]];
}
function inspectDb(array $c, string &$stage): array {
    $stage='pdo';
    if (!extension_loaded('pdo_mysql')) throw new RuntimeException();
    $stage='connexion';
    $pdo=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
        $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage='transaction';
    $pdo->exec('SET TRANSACTION READ ONLY');
    $pdo->beginTransaction();
    try {
        $results=[];
        foreach (queries() as $stage=>$sql) $results[$stage]=$pdo->query($sql)->fetchAll();
        $stage='bilan';
        $pdo->rollBack();
        return verdict($results,$c['base']);
    } finally { if ($pdo->inTransaction()) $pdo->rollBack(); }
}

