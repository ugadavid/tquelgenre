<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
function reply001(int $status,array $body):never{
 http_response_code($status);
 echo json_encode($body,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
 exit;
}
try{
 if(!in_array(strtolower($_SERVER['HTTPS']??''),['1','on'],true))reply001(403,['error'=>'Ouvre le cockpit en HTTPS.']);
 if(($_SERVER['REQUEST_METHOD']??'')!=='GET')reply001(405,['error'=>'Lecture uniquement.']);
 if(!in_array($_SERVER['HTTP_X_BAZAR']??'',['001','002','003','005','007','008'],true))reply001(403,['error'=>'Ouvre la page du Bazar.']);
 $stage='session de Gustave';
 ini_set('session.use_strict_mode','1');
 ini_set('session.use_only_cookies','1');
 session_name('gustave');
 session_set_cookie_params(['path'=>'/admin/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
 if(!session_start(['read_and_close'=>true]))throw new RuntimeException();
 if(empty($_SESSION['csrf'])||time()-($_SESSION['last']??0)>1800)reply001(401,['error'=>'Ouvre ta session chez Gustave.']);
 if(in_array($_SERVER['HTTP_X_BAZAR'],['007','008'],true)){
  $stage='inventaire des dossiers';
  require __DIR__.'/dossiers.php';
  if($_SERVER['HTTP_X_BAZAR']==='008'){
   $selection=rawurldecode($_SERVER['HTTP_X_FOLDER']??'');
   $listing=inventory007(dirname(__DIR__,3),$selection);
   if(!$listing)reply001(404,['error'=>'Dossier absent ou inaccessible.']);
   reply001(200,['listing'=>$listing,'time'=>gmdate('c')]);
  }
  reply001(200,['zones'=>inventory007(dirname(__DIR__,3)),'time'=>gmdate('c')]);
 }
 $stage='configuration privée de TQuel Genre';
 $file=dirname(__DIR__,3).'/tqg-prive/config.php';
 if(!is_readable($file))reply001(503,['error'=>'Le site de Gustave ne peut pas lire le dossier voisin tqg-prive/config.php. Vérifie les racines FTP et les droits PHP.']);
 $cfg=require $file;
 foreach(['host','base','user','password'] as $k)if(!is_string($cfg[$k]??null)||$cfg[$k]==='')throw new RuntimeException();
 if(!preg_match('/^[a-z0-9.-]+$/Di',$cfg['host'])||!preg_match('/^[a-z0-9_]+$/Di',$cfg['base']))throw new RuntimeException();
 $stage='connexion MySQL';
 $db=new PDO("mysql:host={$cfg['host']};port=3306;dbname={$cfg['base']};charset=utf8mb4",$cfg['user'],$cfg['password'],[PDO::ATTR_TIMEOUT=>6,PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
 if($_SERVER['HTTP_X_BAZAR']==='005'){
  $stage='détail des colonnes';
  $name=$_GET['object']??null;
  if(!is_string($name)||$name===''||strlen($name)>256)reply001(400,['error'=>'Nom incorrect.']);
  $q=$db->prepare(file_get_contents(__DIR__.'/detail.sql'));
  $q->execute([$name,$name]);
  $fields=$q->fetchAll(PDO::FETCH_ASSOC);
  if(!$fields)reply001(404,['error'=>'Objet absent ou colonnes invisibles. Actualise la liste.']);
  reply001(200,['fields'=>$fields]);
 }
 $stage='comptage des objets';
 if($_SERVER['HTTP_X_BAZAR']!=='001'){
  $items=$db->query(file_get_contents(__DIR__.'/objets.sql'))->fetchAll(PDO::FETCH_ASSOC);
  if($_SERVER['HTTP_X_BAZAR']==='003'){
   $stage='lecture des types de colonnes';
   $byName=[];
   foreach($db->query(file_get_contents(__DIR__.'/colonnes.sql'),PDO::FETCH_ASSOC) as $r){
    $name=$r['obj'];
    $byName[$name]??=['bigint'=>0,'char'=>0,'text'=>0,'mediumblob'=>0,'short'=>0,'extra'=>0,'sizes'=>[]];
    $type=strtolower($r['typ']);
    $byName[$name]['short']+=(int)$r['brief'];
    if(!in_array($type,['bigint','char','text','mediumblob'],true)){
     $byName[$name]['extra']+=(int)$r['brief'];
     continue;
    }
    $byName[$name][$type]+=(int)$r['qty'];
    if($type==='char')$byName[$name]['sizes'][]=[(int)$r['width_char'],(int)$r['qty']];
   }
   foreach($items as $i=>$item){
    if(in_array($item['kind'],['tables','views'],true))
     $items[$i]['cols']=$byName[$item['object_name']]??null;
   }
  }
  reply001(200,['items'=>$items,'time'=>gmdate('c')]);
 }
 $row=$db->query(file_get_contents(__DIR__.'/comptage.sql'))->fetch(PDO::FETCH_ASSOC);
 if(!$row||count($row)!==6)throw new RuntimeException();
 foreach($row as $k=>$v){if(!preg_match('/^[0-9]+$/D',(string)$v))throw new RuntimeException();$row[$k]=(int)$v;}
 reply001(200,['counts'=>$row,'time'=>gmdate('c')]);
}catch(Throwable $e){
 $code=$e instanceof PDOException?(int)($e->errorInfo[1]??0):0;
 reply001(503,['error'=>'Échec pendant la phase « '.($stage??'initialisation').' »'.($code?' · MySQL '.$code:'').'.']);
}
