<?php
declare(strict_types=1);
require_once __DIR__.'/modele37.php';
function query38(PDO $db,string $sql,...$params):PDOStatement{
 $stmt=$db->prepare($sql);$stmt->execute($params);return $stmt;
}
function text38($s,int $n):string{
 must35(is_string($s)&&preg_match('/\A[^\x00]{0,'.$n.'}\z/u',$s));return trim($s);
}
function list38(PDO $db):array{
 return $db->query('SELECT a.id,s.id sens_id,a.fichier FROM irl32_sens s JOIN irl32_audio a ON a.id=s.audio_id ORDER BY s.id')->fetchAll(PDO::FETCH_ASSOC);
}
function path47(string $ref,bool $create=false):string{
 must35((bool)preg_match('~^(?:[a-z0-9]/){3}[a-z0-9-]{1,40}-[1-9][0-9]{0,9}[.]wav$~D',$ref));
 $dir=__DIR__;
 $parts=explode('/','sons/'.$ref);
 $file=array_pop($parts);
 foreach($parts as $part){
  $dir.='/'.$part;
  must35(!is_link($dir));
  if($create&&!is_dir($dir))lexCheck35(@mkdir($dir,0750),'Vérifie les droits du répertoire privé sons.');
 }
 must35(!is_link("$dir/$file"));
 return "$dir/$file";
}
function serve47(PDO $db,int $id):never{
 $ref=query38($db,'SELECT fichier FROM irl32_audio a JOIN irl32_sens s ON s.audio_id=a.id WHERE s.id=?',$id)->fetchColumn();
 if(!$ref||!is_readable($path=path47($ref)))reply(404,['erreur'=>'Son introuvable']);
 header('Content-Type: audio/wav');
 header('Content-Length: '.filesize($path));
 readfile($path);exit;
}
function wav47(string $src):string{
 must35(str_starts_with($src,'data:application/octet-stream;base64,'));
 $b=base64_decode(explode(',',$src,2)[1],true);
 must35($b!==false&&strlen($b)>44&&strlen($b)<=6000000);
 $w=unpack('a4magic/Vsize/a8fmt/Vlen/vcodec/vchannels/Vhz/Vrate/valign/vbits/a4data/Vbytes',$b);
 lexCheck35($w['magic']==='RIFF'&&$w['size']===strlen($b)-8&&$w['fmt']==='WAVEfmt '&&$w['len']===16
  &&$w['codec']===1&&$w['channels']===1&&$w['hz']>=8000&&$w['hz']<=192000&&$w['rate']===2*$w['hz']
  &&$w['align']===2&&$w['bits']===16&&$w['data']==='data'&&$w['bytes']===strlen($b)-44
  &&$w['bytes']%2===0&&$w['bytes']<=60*$w['rate'],'WAV mono PCM 16 bits attendu, 60 secondes maximum.');
 return $b;
}
function write38(PDO $db,array $v):array{
 $new=$remove=null;
 $db->beginTransaction();
 try{
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $i=$v['id']??null;$op=$v['op']??null;
  must35(is_int($i)&&in_array($op,['publish','share','detach'],true));
  $s=query38($db,'SELECT s.graphie_id,g.forme,s.audio_id,a.fichier,z.accepte_m,z.accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id LEFT JOIN irl32_audio a ON a.id=s.audio_id WHERE s.id=?',$i)->fetch(PDO::FETCH_ASSOC);
  must35((bool)$s);
  $old=$s['audio_id'];
  if($op==='detach'){
   must35($old!==null);
   query38($db,'UPDATE irl32_sens SET audio_id=NULL WHERE id=?',$i);
  }elseif($op==='share'){
   $key=$v['key']??null;
   must35(is_int($key)&&$old===null);
   $ref=query38($db,'SELECT a.fichier FROM irl32_audio a JOIN irl32_sens s ON a.id=s.audio_id JOIN irl32_v_genres z ON z.sens_id=s.id WHERE a.id=? AND s.graphie_id=? AND z.accepte_m=? AND z.accepte_f=?',$key,$s['graphie_id'],$s['accepte_m'],$s['accepte_f'])->fetchColumn();
   lexCheck35($ref&&is_readable(path47($ref)),'Graphie ou genres incompatibles, ou fichier absent.');
   query38($db,'UPDATE irl32_sens SET audio_id=? WHERE id=?',$key,$i);
  }else{
   $b=wav47($v['src']??'');
   $slug=trim(substr(preg_replace('/[^a-z0-9]+/','-',strtolower(strtr($s['forme'],['é'=>'e','è'=>'e','ê'=>'e','à'=>'a','ç'=>'c','ô'=>'o','î'=>'i','û'=>'u','œ'=>'oe']))),0,40),'-')?:'mot';
   query38($db,'INSERT INTO irl32_audio(fichier) VALUES(?)',bin2hex(random_bytes(12)));
   $key=(int)$db->lastInsertId();
   $name=implode('/',str_split(substr(str_replace('-','',$slug).'xxx',0,3)))."/$slug-$key.wav";
   $path=path47($name,true);
   $fp=@fopen($path,'xb');
   lexCheck35((bool)$fp,'Écriture impossible ou fichier déjà présent.');
   $new=$path;
   try{must35(fwrite($fp,$b)===strlen($b)&&fflush($fp));}finally{fclose($fp);}
   must35(file_get_contents($path)===$b);
   query38($db,'UPDATE irl32_audio SET fichier=? WHERE id=?',$name,$key);
   if($old!==null){
    $links=query38($db,'SELECT COUNT(*) FROM irl32_sens WHERE audio_id=?',$old)->fetchColumn();
    lexCheck35($links===1||($v['shared']??false)===true,'Confirme le remplacement partagé.');
    query38($db,'UPDATE irl32_sens SET audio_id=? WHERE audio_id=?',$key,$old);
   }else query38($db,'UPDATE irl32_sens SET audio_id=? WHERE id=?',$key,$i);
  }
  if($old!==null&&!query38($db,'SELECT 1 FROM irl32_sens WHERE audio_id=?',$old)->fetchColumn()){
   $remove=path47($s['fichier']);
   query38($db,'DELETE FROM irl32_audio WHERE id=?',$old);
  }
  $rev=rev37($db);$db->commit();
 }catch(Throwable $e){
  if($db->inTransaction()){$db->rollBack();if($new)@unlink($new);}
  throw $e;
 }
 return ['dest'=>$i,'revision'=>$rev,'reste'=>$remove&&is_file($remove)&&!@unlink($remove)?$s['fichier']:null];
}
