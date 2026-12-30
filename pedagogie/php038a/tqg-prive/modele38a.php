<?php
declare(strict_types=1);
require_once __DIR__.'/modele37.php';
require_once __DIR__.'/stockage38a.php';
function query38(PDO $db,string $sql,...$params):PDOStatement{
 $stmt=$db->prepare($sql);$stmt->execute($params);return $stmt;
}
function list38(PDO $db):array{
 return $db->query('SELECT id,sens_id,cible,empreinte,mime,titre,alternative,credit,retenu,cree,octets FROM irl38a_media ORDER BY cree DESC,id')->fetchAll(PDO::FETCH_ASSOC);
}
function get38(PDO $db,string $id):array{
 $r=query38($db,'SELECT * FROM irl38a_media WHERE id=?',$id)->fetch(PDO::FETCH_ASSOC);
 must35((bool)$r);$r['contenu']=read38a($r['empreinte']);
 return $r;
}
function text38($s,int $n):string{
 must35(is_string($s)&&preg_match('/\A[^\x00]{0,'.$n.'}\z/u',$s));return trim($s);
}
function add38(PDO $db,int $i,string $slot,string $bytes,string $mime,string $name,string $alt,string $credit):string{
 $h=store38a($bytes);
 $old=query38($db,'SELECT id FROM irl38a_media WHERE sens_id=? AND cible=? AND empreinte=?',$i,$slot,$h)->fetchColumn();
 if($old)return $old;
 $key=bin2hex(random_bytes(12));
 query38($db,'INSERT INTO irl38a_media (id,sens_id,cible,empreinte,mime,octets,titre,alternative,credit,cree) VALUES(?,?,?,?,?,?,?,?,?,?)',$key,$i,$slot,$h,$mime,strlen($bytes),$name,$alt,$credit,gmdate('Y-m-d H:i:s'));
 return $key;
}
function write38(PDO $db,array $v):array{
 $db->beginTransaction();
 try{
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $i=$v['id']??null;$slot=$v['slot']??'';$op=$v['op']??'';
  must35(is_int($i)&&is_string($slot)&&in_array($op,['add','select','clear','delete','edit'],true));
  $s=query38($db,'SELECT image_ref,texte_alt FROM irl32_sens WHERE id=?',$i)->fetch(PDO::FETCH_ASSOC);
  must35((bool)$s);
  $photo=$slot==='image';$main=$photo||$slot==='mot-normal';
  if(!$photo){
   must35(preg_match('/^(mot|article|pluriel|phrase-([1-9][0-9]*)-([1-9][0-9]*))-(normal|lent)$/D',$slot,$p)===1);
   if($p[2]!=='')must35((bool)query38($db,'SELECT 1 FROM irl32_exemple e JOIN irl32_usage u ON e.usage_id=u.id WHERE u.sens_id=? AND u.id=? AND e.rang=?',$i,$p[2],$p[3])->fetchColumn());
  }
  $row=query38($db,'SELECT meta FROM irl37_fiche WHERE sens_id=?',$i)->fetchColumn();
  if($row===false)query38($db,"INSERT INTO irl37_fiche (sens_id,meta,version_fiche) VALUES(?,'{}',0)",$i);
  $m=$row===false?[]:json_decode($row,true,32,JSON_THROW_ON_ERROR);
  $k=$photo?'picture':'audio';$col=$photo?'photo':'son';
  $key=$v['key']??'';
  $alt=text38($v['alt']??'',500);$credit=text38($v['credit']??'',1000);
  $name=text38($v['title']??'',180);
  if($op==='add'){
   $src=$v['src']??null;
   must35(is_string($src)&&preg_match('~^data:[a-z0-9/+.-]+;base64,~i',$src,$h));
   $bytes=base64_decode(substr($src,strlen($h[0])),true);
   must35($bytes!==false&&strlen($bytes)<=6000000&&strlen($bytes)>12);
   if($photo){
    $size=@getimagesizefromstring($bytes);
    must35($size&&in_array($size['mime'],['image/png','image/webp','image/jpeg'],true)&&$size[0]*$size[1]<=16000000);
    $mime=$size['mime'];
   }else{
    must35(str_starts_with($bytes,'RIFF')&&substr($bytes,8,4)==='WAVE'&&str_contains($bytes,'data'));
    $mime='audio/wav';
   }
   $key=add38($db,$i,$slot,$bytes,$mime,$name?:'Version',$alt,$credit);
  }else{
   must35(is_string($key));
   $r=get38($db,$key);
   must35((int)$r['sens_id']===$i&&$r['cible']===$slot);
   if($op==='delete'){
    lexCheck35(!$r['retenu'],'Retire d’abord le choix.');
    query38($db,'DELETE FROM irl38a_media WHERE id=?',$key);
   }elseif($op==='edit'){
    must35($name!=='');
    query38($db,'UPDATE irl38a_media SET titre=?,alternative=?,credit=? WHERE id=?',$name,$alt,$credit,$key);
    if($photo&&$r['retenu']){
     query38($db,'UPDATE irl32_sens SET texte_alt=? WHERE id=?',$alt,$i);$m['credit']=$credit;
    }
   }else{
    $pick=$op==='select';
    if(!$pick)must35((bool)$r['retenu']);
    query38($db,'UPDATE irl38a_media SET retenu=NULL WHERE sens_id=? AND cible=?',$i,$slot);
    if($pick)query38($db,'UPDATE irl38a_media SET retenu=1 WHERE id=?',$key);
    if($main){
     $prior=isset($m[$k.'Hash'])?read38a($m[$k.'Hash']):null;
     if($prior&&isset($m[$k.'Mime'])){
      add38($db,$i,$slot,$prior,$m[$k.'Mime'],'Fiche antérieure',$photo?($s['texte_alt']??''):'',$photo?($m['credit']??''):'');
     }
     $m[$k.'Hash']=$pick?$r['empreinte']:null;
     $m[$k.'Mime']=$pick?$r['mime']:null;
     if($photo){
      if($s['image_ref']!=="fiche37/$i"){
       $m['previous']=$s['image_ref'];$m['oldAlt']=$s['texte_alt'];$m['oldCredit']=$m['credit']??'';
      }
      query38($db,'UPDATE irl32_sens SET image_ref=?,texte_alt=? WHERE id=?',$pick?"fiche37/$i":($m['previous']??null),$pick?$r['alternative']:($m['oldAlt']??null),$i);
      $m['credit']=$pick?$r['credit']:($m['oldCredit']??'');
     }
    }
   }
  }
  $m['log']=array_slice(array_merge([gmdate('Y-m-d H:i:s')." UTC · $op $slot"],$m['log']??[]),0,30);
  query38($db,'UPDATE irl37_fiche SET meta=?,version_fiche=version_fiche+1 WHERE sens_id=?',json_encode($m,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$i);
  $result=['revision'=>rev37($db),'dest'=>$i,'key'=>$key,'library'=>list38($db)];
  $db->commit();
  if($op==='delete')$result['clean']=release38a($db,$r['empreinte']);
  return $result;
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
