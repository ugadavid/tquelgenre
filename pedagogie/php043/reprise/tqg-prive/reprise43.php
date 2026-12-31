<?php
declare(strict_types=1);
require_once __DIR__.'/stockage43.php';
class Stop43 extends RuntimeException {}
function source43(string $ref):string{
 if(!preg_match('~\Aimages/([0-9]{2}\.[0-9]{2}-[0-9]{2}[A-Z]\.webp)\z~',$ref,$m))throw new Stop43("Référence inattendue : $ref");
 $path=__DIR__.'/images33/'.$m[1];
 if(!is_file($path)||is_link($path)||filesize($path)>6000000||!($b=file_get_contents($path))||format43($b,true)!=='webp')throw new Stop43("Image absente ou invalide : $ref");
 return $b;
}
function plan43(PDO $db):array{
 $lock=$db->inTransaction()&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
 $rows=fn($sql)=>$db->query($sql.$lock)->fetchAll(PDO::FETCH_ASSOC);
 $old=$rows('SELECT sens_id,cible,mime,empreinte FROM irl38a_media ORDER BY id');
 if(count($old)>2||count(array_unique(array_column($old,'sens_id')))>1)throw new Stop43('Lot média inattendu.');
 foreach($old as $r)if($r['cible']!=='mot-normal'||$r['mime']!=='audio/wav'||!preg_match('/^[a-f0-9]{64}$/D',$r['empreinte']))throw new Stop43('Média inattendu, arrêt.');
 if($rows("SELECT id FROM irl32_prononciation WHERE audio_ref IS NOT NULL AND audio_ref<>''"))throw new Stop43('Référence de prononciation à examiner.');
 $items=[];
 foreach($rows('SELECT s.id,g.forme,s.image_ref,s.texte_alt,s.image_precedente,s.texte_alt_precedent,s.image,s.audio,s.credit FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id ORDER BY s.id') as $s){
  if($s['image']!==null||$s['audio']!==null||$s['credit']!==null)throw new Stop43('Des médias sont déjà en place. Ne relance pas la reprise.');
  $id=$s['id'];$items[$id]=['word'=>$s['forme'],'choices'=>[],'alt'=>$s['texte_alt']??''];
  foreach([['image_ref','texte_alt'],['image_precedente','texte_alt_precedent']] as [$k,$a])if($s[$k])$items[$id]['choices'][$s[$k]]=$s[$a]??'';
 }
 foreach($rows('SELECT sens_id,image_ref,texte_alt FROM irl32_usage WHERE image_ref IS NOT NULL OR texte_alt IS NOT NULL ORDER BY id') as $u){
  $i=$u['sens_id'];$ref=$u['image_ref'];
  if(!$ref&&!$u['texte_alt'])continue;
  if(!$ref||!isset($items[$i]))throw new Stop43('Usage sans sens ou sans image à examiner.');
  if(empty($items[$i]['choices'][$ref]))$items[$i]['choices'][$ref]=$u['texte_alt']??'';
 }
 foreach($items as &$it)foreach($it['choices'] as $ref=>$alt)$it['hash'][$ref]=hash('sha256',source43($ref));
 return ['items'=>$items,'old'=>array_map(fn($r)=>$r['empreinte'].'.bin',$old)];
}
function migrate43(PDO $db,array $v):array{
 $created=[];$db->beginTransaction();
 try{
  $plan=plan43($db);
  if(($v['revision']??'')!==hash('sha256',json_encode($plan,JSON_THROW_ON_ERROR)))throw new Stop43('Inventaire modifié. Recharge la page.');
  $q=$db->prepare('UPDATE irl32_sens SET image=?,texte_alt=? WHERE id=?');
  $n=0;
  foreach($plan['items'] as $i=>$it){
   $ref=null;$alt=$v['alts'][$i]??$it['alt'];
   if($it['choices']){
    $choice=$v['choices'][$i]??'';
    if(!isset($it['choices'][$choice]))throw new Stop43('Choix manquant pour '.$it['word']);
    $b=source43($choice);
    if(hash('sha256',$b)!==$it['hash'][$choice])throw new Stop43('Image modifiée.');
    $ref=store43($it['word'],$i,$b,true,null,$created);$n++;
    $alt=$v['alts'][$i]??$it['choices'][$choice];
   }
   $q->execute([$ref,text43($alt,100),$i]);
  }
  $db->commit();return ['images'=>$n,'old'=>$plan['old']];
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();foreach($created as $p)@unlink($p);}
  throw $e;
 }
}
function reprise43(PDO $db,bool $post):void{
 if(!$post&&isset($_GET['preview'])){
  $b=source43((string)$_GET['preview']);header('Content-Type: image/webp');echo $b;exit;
 }
 $fp=fopen(root38a().'/.lock','c');
 if(!$fp||!flock($fp,LOCK_EX))throw new Stop43('Stockage occupé.');
 if($post){
  $v=json_decode(file_get_contents('php://input',false,null,0,500000),true);
  if(($v['confirm']??null)!==true)throw new Stop43('Confirmation requise.');
  reply(200,migrate43($db,$v));
 }
 $p=plan43($db);reply(200,$p+['revision'=>hash('sha256',json_encode($p,JSON_THROW_ON_ERROR))]);
}
