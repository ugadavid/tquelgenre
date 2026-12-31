<?php
declare(strict_types=1);
// "images/" est un préfixe logique. Les originaux 011 sont ailleurs.
function path46(string $ref,bool $create=false):string{
 must35((bool)preg_match('~^images/(?:[a-z0-9]/){0,3}[a-zA-Z0-9_.-]+[.](?:png|webp|jpg)$~D',$ref));
 $dir=__DIR__.'/images33';
 must35(is_dir($dir)&&!is_link($dir));
 $parts=explode('/',substr($ref,7));
 $file=array_pop($parts);
 foreach($parts as $part){
  $dir.='/'.$part;
  must35(!is_link($dir));
  if($create&&!is_dir($dir))must35(mkdir($dir,0750));
 }
 must35(!is_link("$dir/$file"));
 return "$dir/$file";
}
function info46(string $file):array{
 $info=is_file($file)&&is_readable($file)?@getimagesize($file):false;
 lexCheck35($info&&in_array($info['mime'],['image/png','image/jpeg','image/webp'],true),'Illustration absente ou illisible.');
 return $info;
}
function serve46(PDO $db,int $id):never{
 $ref=query38($db,'SELECT fichier FROM irl32_image WHERE id=?',$id)->fetchColumn();
 if(!$ref)reply(404,['erreur'=>'Image inconnue']);
 $path=path46($ref);
 header('Content-Type: '.info46($path)['mime']);
 header('X-Content-Type-Options: nosniff');
 readfile($path);exit;
}
function check46(PDO $db):array{
 $bad=[];$n=0;
 foreach($db->query('SELECT fichier FROM irl32_image')->fetchAll(PDO::FETCH_COLUMN) as $ref){
  ++$n;
  try{info46(path46($ref));}catch(Throwable){$bad[]=$ref;}
 }
 return ['total'=>$n,'absentes'=>$bad];
}
function write46(PDO $db,array $v):array{
 $new=$remove=null;
 $db->beginTransaction();
 try{
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $op=$v['galerie'];$id=$v['image']??0;
  must35(is_int($id)&&$id>=0);
  $ref=query38($db,'SELECT fichier FROM irl32_image WHERE id=?',$id)->fetchColumn();
  if($op!=='import'&&$op!=='detach')must35((bool)$ref);
  if($op==='import'||$op==='edit'){
   $alt=text38($v['alt']??'',100);$credit=text38($v['credit']??'',126);
   if($op==='import'){
    $bytes=base64_decode($v['base64']??'',true);
    must35($bytes!==false&&strlen($bytes)<=6000000);
    $s=@getimagesizefromstring($bytes);
    $ext=['image/png'=>'png','image/webp'=>'webp','image/jpeg'=>'jpg'][$s['mime']??'']??null;
    lexCheck35($ext&&$s[0]*$s[1]<=16000000,'PNG, JPEG ou WebP de 16 mégapixels maximum.');
    $slug=trim(substr(preg_replace('/[^a-z0-9]+/','-',strtolower(title35($v['nom']??'',180))),0,32),'-')?:'image';
    query38($db,'INSERT INTO irl32_image(fichier) VALUES(?)',bin2hex(random_bytes(12)));
    $id=(int)$db->lastInsertId();
    $ref='images/'.implode('/',str_split(substr(str_replace('-','',$slug).'xxx',0,3)))."/$slug-$id.$ext";
    $dest=path46($ref,true);
    $fp=@fopen($dest,'xb');
    lexCheck35((bool)$fp,'Écriture impossible dans images33 ou fichier déjà présent.');
    $new=$dest;
    try{must35(fwrite($fp,$bytes)===strlen($bytes)&&fflush($fp));}finally{fclose($fp);}
    info46($dest);
    query38($db,'UPDATE irl32_image SET fichier=? WHERE id=?',$ref,$id);
   }
   query38($db,'UPDATE irl32_image SET texte_alt=?,credit=? WHERE id=?',$alt===''?null:$alt,$credit===''?null:$credit,$id);
  }elseif($op==='delete'){
   lexCheck35(!query38($db,'SELECT 1 FROM irl32_usage WHERE image_id=?',$id)->fetchColumn(),'Image encore utilisée.');
   $remove=path46($ref);
   query38($db,'DELETE FROM irl32_image WHERE id=?',$id);
  }elseif($op==='attach'||$op==='detach'){
   $card=$v['carte']??null;
   must35(is_int($card)&&(bool)query38($db,'SELECT 1 FROM irl32_usage WHERE id=?',$card)->fetchColumn());
   if($op==='attach')info46(path46($ref));
   query38($db,'UPDATE irl32_usage SET image_id=? WHERE id=?',$op==='attach'?$id:null,$card);
  }else throw new InvalidArgumentException();
  $rev=rev37($db);$db->commit();
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();if($new)@unlink($new);}
  throw $e;
 }
 return ['dest'=>$id,'revision'=>$rev,'reste'=>$remove&&is_file($remove)&&!@unlink($remove)?$ref:null];
}
