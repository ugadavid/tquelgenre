<?php
declare(strict_types=1);
require_once __DIR__.'/modele37.php';
require_once __DIR__.'/stockage43.php';
function list38(PDO $db):array{
 $rows=[];
 foreach($db->query('SELECT id,image,audio,texte_alt,credit FROM irl32_sens WHERE image IS NOT NULL OR audio IS NOT NULL') as $s){
  foreach(['image','audio'] as $k)if($ref=$s[$k]){
   $rows[]=['id'=>$k.'-'.$s['id'],'sens_id'=>(int)$s['id'],'cible'=>$k,'mime'=>mime43($ref),'titre'=>basename($ref),'alternative'=>$s['texte_alt']??'','credit'=>$s['credit']??''];
  }
 }
 return $rows;
}
function get38(PDO $db,string $key):array{
 must35((bool)preg_match('/\A(image|audio)-([1-9][0-9]*)\z/',$key,$m));
 $q=$db->prepare("SELECT $m[1] FROM irl32_sens WHERE id=?");
 $q->execute([$m[2]]);
 $ref=$q->fetchColumn();
 must35((bool)$ref);
 return ['mime'=>mime43($ref),'contenu'=>read43($ref)];
}
function write38(PDO $db,array $v):array{
 $created=[];$retire=null;
 $db->beginTransaction();
 try{
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $i=$v['id']??null;$slot=$v['slot']??'';$op=$v['op']??'';
  must35(is_int($i)&&in_array($slot,['image','audio'],true)&&in_array($op,['add','edit','delete'],true));
  $q=$db->prepare('SELECT s.image,s.audio,g.forme FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id WHERE s.id=?');
  $q->execute([$i]);$s=$q->fetch(PDO::FETCH_ASSOC);must35((bool)$s);
  $old=$s[$slot];$photo=$slot==='image';$key="$slot-$i";
  if($op==='add'){
   lexCheck35(!$old||($v['replace']??false)===true,'Confirme le remplacement.');
   $src=$v['src']??null;
   must35(is_string($src)&&str_starts_with($src,'data:application/octet-stream;base64,'));
   $b=base64_decode(explode(',',$src,2)[1],true);must35(is_string($b));
   $ref=store43($s['forme'],$i,$b,$photo,$old,$created);
  }else{
   must35($old&&($v['key']??null)===$key&&($op==='delete'||$photo));
   $ref=$op==='delete'?null:$old;
  }
  if($photo){
   $args=[$ref,$ref?text43($v['alt']??'',100):null,$ref?text43($v['credit']??'',126):null,$i];
   $sql='UPDATE irl32_sens SET image=?,texte_alt=?,credit=? WHERE id=?';
  }else{$sql='UPDATE irl32_sens SET audio=? WHERE id=?';$args=[$ref,$i];}
  $db->prepare($sql)->execute($args);
  if($old&&$old!==$ref)$retire=path43($old);
  $out=['revision'=>rev37($db),'dest'=>$i,'key'=>$key,'library'=>list38($db)];
  $db->commit();
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();foreach($created as $p)@unlink($p);}
  throw $e;
 }
 $out['clean']=!$retire||!file_exists($retire)||@unlink($retire);
 return $out;
}
