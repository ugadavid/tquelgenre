<?php
declare(strict_types=1);

// Les références images/ sont relatives au stockage privé images33.
function cheminImage(string $ref,bool $create=false):string{
 exiger((bool)preg_match('~^images/(?:[a-z0-9]/){0,3}[a-zA-Z0-9_.-]+[.](?:png|webp|jpg)$~D',$ref));
 $dir=dirname(__DIR__).'/images33';
 exiger(is_dir($dir)&&!is_link($dir));
 $parts=explode('/',substr($ref,7));
 $file=array_pop($parts);
 foreach($parts as $part){
  $dir.='/'.$part;
  exiger(!is_link($dir));
  if($create&&!is_dir($dir))exiger(mkdir($dir,0750));
 }
 exiger(!is_link("$dir/$file"));
 return "$dir/$file";
}

function decrireImage(string $file):array{
 $info=is_file($file)&&is_readable($file)?@getimagesize($file):false;
 verifierSaisie($info&&in_array($info['mime'],['image/png','image/jpeg','image/webp'],true),'Illustration absente ou illisible.');
 return $info;
}

function servirImage(PDO $db,int $id):never{
 $ref=executerRequete($db,'SELECT fichier FROM irl32_image WHERE id=?',$id)->fetchColumn();
 if(!$ref)reply(404,['erreur'=>'Image inconnue']);
 $path=cheminImage($ref);
 header('Content-Type: '.decrireImage($path)['mime']);
 header('X-Content-Type-Options: nosniff');
 readfile($path);exit;
}

function controlerImages(PDO $db):array{
 $bad=[];$n=0;
 foreach($db->query('SELECT fichier FROM irl32_image')->fetchAll(PDO::FETCH_COLUMN) as $ref){
  ++$n;
  try{decrireImage(cheminImage($ref));}catch(Throwable){$bad[]=$ref;}
 }
 return ['total'=>$n,'absentes'=>$bad];
}

function enregistrerImage(PDO $db,array $v):array{
 $new=$remove=null;
 $db->beginTransaction();
 try{
  $op=$v['galerie'];$id=$v['image']??0;
  exiger(is_int($id)&&$id>=0);
  $ref=executerRequete($db,'SELECT fichier FROM irl32_image WHERE id=?',$id)->fetchColumn();
  if($op!=='import'&&$op!=='detach')exiger((bool)$ref);
  if($op==='import'||$op==='edit'){
   $alt=validerTexte($v['alt']??'',100);$credit=validerTexte($v['credit']??'',126);
   if($op==='import'){
    $bytes=base64_decode($v['base64']??'',true);
    exiger($bytes!==false&&strlen($bytes)<=6000000);
    $s=@getimagesizefromstring($bytes);
    $ext=['image/png'=>'png','image/webp'=>'webp','image/jpeg'=>'jpg'][$s['mime']??'']??null;
    verifierSaisie($ext&&$s[0]*$s[1]<=16000000,'PNG, JPEG ou WebP de 16 mégapixels maximum.');
    $slug=trim(substr(preg_replace('/[^a-z0-9]+/','-',strtolower(validerTitre($v['nom']??'',180))),0,32),'-')?:'image';
    executerRequete($db,'INSERT INTO irl32_image(fichier) VALUES(?)',bin2hex(random_bytes(12)));
    $id=(int)$db->lastInsertId();
    $ref='images/'.implode('/',str_split(substr(str_replace('-','',$slug).'xxx',0,3)))."/$slug-$id.$ext";
    $dest=cheminImage($ref,true);
    $fp=@fopen($dest,'xb');
    verifierSaisie((bool)$fp,'Écriture impossible dans images33 ou fichier déjà présent.');
    $new=$dest;
    try{exiger(fwrite($fp,$bytes)===strlen($bytes)&&fflush($fp));}finally{fclose($fp);}
    decrireImage($dest);
    executerRequete($db,'UPDATE irl32_image SET fichier=? WHERE id=?',$ref,$id);
   }
   executerRequete($db,'UPDATE irl32_image SET texte_alt=?,credit=? WHERE id=?',$alt===''?null:$alt,$credit===''?null:$credit,$id);
  }elseif($op==='delete'){
   verifierSaisie(!executerRequete($db,'SELECT 1 FROM irl32_carte WHERE image_id=?',$id)->fetchColumn(),'Image encore utilisée.');
   $remove=cheminImage($ref);
   executerRequete($db,'DELETE FROM irl32_image WHERE id=?',$id);
  }elseif($op==='attach'||$op==='detach'){
   $card=$v['carte']??null;
   exiger(is_int($card)&&(bool)executerRequete($db,'SELECT 1 FROM irl32_carte WHERE id=?',$card)->fetchColumn());
   if($op==='attach')decrireImage(cheminImage($ref));
   executerRequete($db,'UPDATE irl32_carte SET image_id=? WHERE id=?',$op==='attach'?$id:null,$card);
  }else throw new InvalidArgumentException();
  $db->commit();
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();if($new)@unlink($new);}
  throw $e;
 }
 return ['dest'=>$id,'reste'=>$remove&&is_file($remove)&&!@unlink($remove)?$ref:null];
}
