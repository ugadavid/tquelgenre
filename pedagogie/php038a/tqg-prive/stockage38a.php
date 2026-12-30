<?php
declare(strict_types=1);
function root38a():string{
 $p=__DIR__.'/medias38a';
 if(!is_dir($p)&&!@mkdir($p,0700)&&!is_dir($p))throw new RuntimeException('mkdir');
 if(is_link($p)||!is_writable($p))throw new RuntimeException('permissions');
 return $p;
}
function path38a(string $h):string{
 must35(preg_match('/^[a-f0-9]{64}$/D',$h)===1);
 return root38a().'/'.$h.'.bin';
}
function read38a(string $h):string{
 $path=path38a($h);
 if(!is_file($path)||is_link($path)||filesize($path)>6000000)throw new RuntimeException('absent');
 $b=file_get_contents($path);
 if(!$b||!hash_equals($h,hash('sha256',$b)))throw new RuntimeException('integrity');
 return $b;
}
function store38a(string $bytes):string{
 must35(strlen($bytes)>0&&strlen($bytes)<=6000000);
 $h=hash('sha256',$bytes);$path=path38a($h);
 if(!file_exists($path)){
  $tmp=root38a().'/'.bin2hex(random_bytes(16)).'.part';
  try{
   if(file_put_contents($tmp,$bytes,LOCK_EX)!==strlen($bytes)||hash_file('sha256',$tmp)!==$h||!rename($tmp,$path))throw new RuntimeException('write');
  }finally{if(is_file($tmp))@unlink($tmp);}
 }
 if(read38a($h)!==$bytes)throw new RuntimeException('readback');
 return $h;
}
function old38a(PDO $db):bool{
 if($db->getAttribute(PDO::ATTR_DRIVER_NAME)==='sqlite')return (bool)$db->query("SELECT 1 FROM sqlite_master WHERE name='irl38_media'")->fetchColumn();
 return (bool)$db->query("SELECT 1 FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name='irl38_media'")->fetchColumn();
}
function pending38a(PDO $db):int{
 $n=(int)$db->query('SELECT COUNT(photo)+COUNT(son) FROM irl37_fiche')->fetchColumn();
 return $n+(old38a($db)?(int)$db->query('SELECT COUNT(*) FROM irl38_media')->fetchColumn():0);
}
function migrate38a(PDO $db):array{
 $done=0;$has=old38a($db);
 while($done<8){
  $db->beginTransaction();
  try{
   $suffix=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
   $s=$db->query('SELECT sens_id,meta,photo,son FROM irl37_fiche WHERE photo IS NOT NULL OR son IS NOT NULL LIMIT 1'.$suffix)->fetch(PDO::FETCH_ASSOC);
   if($s){
    $m=json_decode($s['meta'],true,32,JSON_THROW_ON_ERROR);
    foreach(['photo'=>'picture','son'=>'audio'] as $col=>$k)if($s[$col]!==null){
     must35(!empty($m[$k.'Mime']));
     $m[$k.'Hash']=store38a($s[$col]);$done++;
    }
    query38($db,'UPDATE irl37_fiche SET meta=?,photo=NULL,son=NULL,version_fiche=version_fiche+1 WHERE sens_id=?',json_encode($m,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$s['sens_id']);
   }elseif($has&&($r=$db->query('SELECT * FROM irl38_media LIMIT 1'.$suffix)->fetch(PDO::FETCH_ASSOC))){
    must35(hash('sha256',$r['contenu'])===$r['empreinte']);
    store38a($r['contenu']);
    query38($db,'INSERT INTO irl38a_media (id,sens_id,cible,empreinte,mime,octets,titre,alternative,credit,retenu,cree) VALUES(?,?,?,?,?,?,?,?,?,?,?)',$r['id'],$r['sens_id'],$r['cible'],$r['empreinte'],$r['mime'],strlen($r['contenu']),$r['titre'],$r['alternative'],$r['credit'],$r['retenu'],$r['cree']);
    must35(get38($db,$r['id'])['contenu']===$r['contenu']);
    query38($db,'DELETE FROM irl38_media WHERE id=?',$r['id']);$done++;
   }else{$db->commit();break;}
   $db->commit();
  }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
 }
 return ['remaining'=>pending38a($db),'done'=>$done];
}
function release38a(PDO $db,string $h):bool{
 if(query38($db,'SELECT 1 FROM irl38a_media WHERE empreinte=? LIMIT 1',$h)->fetchColumn())return true;
 foreach($db->query('SELECT meta FROM irl37_fiche',PDO::FETCH_COLUMN,0) as $meta){
  $m=json_decode($meta,true,32,JSON_THROW_ON_ERROR);
  if(($m['pictureHash']??null)===$h||($m['audioHash']??null)===$h)return true;
 }
 $path=path38a($h);
 return !is_file($path)||@unlink($path);
}
