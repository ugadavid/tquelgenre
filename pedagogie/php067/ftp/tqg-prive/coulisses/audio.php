<?php
declare(strict_types=1);

function listerAudios(PDO $db):array{
 return $db->query('SELECT a.id,s.id sens_id,a.fichier FROM irl32_sens s JOIN irl32_audio a ON a.id=s.audio_id ORDER BY s.id')->fetchAll(PDO::FETCH_ASSOC);
}

function cheminAudio(string $ref,bool $create=false):string{
 exiger((bool)preg_match('~^(?:[a-z0-9]/){3}[a-z0-9-]{1,40}-[1-9][0-9]{0,9}[.]wav$~D',$ref));
 $dir=dirname(__DIR__);
 $parts=explode('/','sons/'.$ref);
 $file=array_pop($parts);
 foreach($parts as $part){
  $dir.='/'.$part;
  exiger(!is_link($dir));
  if($create&&!is_dir($dir))verifierSaisie(@mkdir($dir,0750),'Vérifie les droits du répertoire privé sons.');
 }
 exiger(!is_link("$dir/$file"));
 return "$dir/$file";
}

function servirAudio(PDO $db,int $id):never{
 $ref=executerRequete($db,'SELECT fichier FROM irl32_audio a JOIN irl32_sens s ON s.audio_id=a.id WHERE s.id=?',$id)->fetchColumn();
 if(!$ref||!is_readable($path=cheminAudio($ref)))reply(404,['erreur'=>'Son introuvable']);
 header('Content-Type: audio/wav');
 header('Content-Length: '.filesize($path));
 readfile($path);exit;
}

function validerWav(string $src):string{
 exiger(str_starts_with($src,'data:application/octet-stream;base64,'));
 $b=base64_decode(explode(',',$src,2)[1],true);
 exiger($b!==false);
 return verifierWav($b);
}

function verifierWav(string $b):string{
 exiger(strlen($b)>44&&strlen($b)<=6000000);
 $w=unpack('a4magic/Vsize/a8fmt/Vlen/vcodec/vchannels/Vhz/Vrate/valign/vbits/a4data/Vbytes',$b);
 verifierSaisie($w['magic']==='RIFF'&&$w['size']===strlen($b)-8&&$w['fmt']==='WAVEfmt '&&$w['len']===16
  &&$w['codec']===1&&$w['channels']===1&&$w['hz']>=8000&&$w['hz']<=192000&&$w['rate']===2*$w['hz']
  &&$w['align']===2&&$w['bits']===16&&$w['data']==='data'&&$w['bytes']===strlen($b)-44
  &&$w['bytes']%2===0&&$w['bytes']<=60*$w['rate'],'WAV mono PCM 16 bits attendu, 60 secondes maximum.');
 return $b;
}

function enregistrerAudio(PDO $db,array $v):array{
 $new=$remove=null;
 $db->beginTransaction();
 try{
  $i=$v['id']??null;$op=$v['op']??null;
  exiger(is_int($i)&&in_array($op,['publish','share','detach'],true));
  $s=executerRequete($db,'SELECT s.graphie_id,g.forme,s.audio_id,a.fichier,s.genre FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id LEFT JOIN irl32_audio a ON a.id=s.audio_id WHERE s.id=?',$i)->fetch(PDO::FETCH_ASSOC);
  exiger((bool)$s);
  $old=$s['audio_id'];
  if($op==='detach'){
   exiger($old!==null);
   executerRequete($db,'UPDATE irl32_sens SET audio_id=NULL WHERE id=?',$i);
  }elseif($op==='share'){
   $key=$v['key']??null;
   exiger(is_int($key)&&$old===null);
   $ref=executerRequete($db,'SELECT a.fichier FROM irl32_audio a JOIN irl32_sens s ON a.id=s.audio_id WHERE a.id=? AND s.graphie_id=? AND (s.genre=? OR (s.genre IS NULL AND ? IS NULL))',$key,$s['graphie_id'],$s['genre'],$s['genre'])->fetchColumn();
   verifierSaisie($ref&&is_readable(cheminAudio($ref)),'Graphie ou genres incompatibles, ou fichier absent.');
   executerRequete($db,'UPDATE irl32_sens SET audio_id=? WHERE id=?',$key,$i);
  }else{
   $b=validerWav($v['src']??'');
   $slug=trim(substr(preg_replace('/[^a-z0-9]+/','-',strtolower(strtr($s['forme'],['é'=>'e','è'=>'e','ê'=>'e','à'=>'a','ç'=>'c','ô'=>'o','î'=>'i','û'=>'u','œ'=>'oe']))),0,40),'-')?:'mot';
   executerRequete($db,'INSERT INTO irl32_audio(fichier) VALUES(?)',bin2hex(random_bytes(12)));
   $key=(int)$db->lastInsertId();
   $name=implode('/',str_split(substr(str_replace('-','',$slug).'xxx',0,3)))."/$slug-$key.wav";
   $path=cheminAudio($name,true);
   $fp=@fopen($path,'xb');
   verifierSaisie((bool)$fp,'Écriture impossible ou fichier déjà présent.');
   $new=$path;
   try{exiger(fwrite($fp,$b)===strlen($b)&&fflush($fp));}finally{fclose($fp);}
   exiger(file_get_contents($path)===$b);
   executerRequete($db,'UPDATE irl32_audio SET fichier=? WHERE id=?',$name,$key);
   if($old!==null){
    $links=executerRequete($db,'SELECT COUNT(*) FROM irl32_sens WHERE audio_id=?',$old)->fetchColumn();
    verifierSaisie($links===1||($v['shared']??false)===true,'Confirme le remplacement partagé.');
    executerRequete($db,'UPDATE irl32_sens SET audio_id=? WHERE audio_id=?',$key,$old);
   }else executerRequete($db,'UPDATE irl32_sens SET audio_id=? WHERE id=?',$key,$i);
  }
  if($old!==null&&!executerRequete($db,'SELECT 1 FROM irl32_sens WHERE audio_id=?',$old)->fetchColumn()){
   $remove=cheminAudio($s['fichier']);
   executerRequete($db,'DELETE FROM irl32_audio WHERE id=?',$old);
  }
  $db->commit();
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();if($new)@unlink($new);}
  throw $e;
 }
 return ['dest'=>$i,'reste'=>$remove&&is_file($remove)&&!@unlink($remove)?$s['fichier']:null];
}
