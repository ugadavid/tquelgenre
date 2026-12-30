<?php
declare(strict_types=1);
require_once __DIR__.'/modele35.php';
function rev37(PDO $db,bool $lock=false):string{
 $h=revision35($db,$lock);
 $tail=$lock&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
 foreach(['SELECT sens_id,version_fiche FROM irl37_fiche ORDER BY sens_id','SELECT * FROM irl32_sens_noeud ORDER BY sens_id,axe,code'] as $s)
  $h=hash('sha256',$h.json_encode($db->query($s.$tail)->fetchAll(PDO::FETCH_NUM),JSON_THROW_ON_ERROR));
 return $h;
}
function read37(PDO $db,string $folder):array{
 $r=read35($db,$folder);
 $r['revision']=rev37($db);
 $r['extra']=[];
 foreach($db->query('SELECT s.id,s.image_ref,s.texte_alt,f.meta,f.version_fiche FROM irl32_sens s LEFT JOIN irl37_fiche f ON f.sens_id=s.id',PDO::FETCH_ASSOC) as $row){
  $r['extra'][$row['id']]=['alt'=>$row['texte_alt'],'original'=>$row['image_ref']]+json_decode($row['meta']??'{}',true,32,JSON_THROW_ON_ERROR);
 }
 return $r;
}
function media37($type,$v){
 if($v===null)return [null,null];
 must35(is_string($v)&&preg_match('~^data:([a-z0-9/+.-]+);base64,~D',$v,$m)===1);
 $b=base64_decode(substr($v,strlen($m[0])),true);
 must35($b!==false&&strlen($b)>12&&strlen($b)<=1048576);
 if($type==='picture'){
  $size=@getimagesizefromstring($b);
  must35($size&&in_array($size['mime'],['image/png','image/jpeg','image/webp'],true)&&$size[0]*$size[1]<=16000000);
  return [$b,$size['mime']];
 }
 $mime=match(true){
  substr($b,0,4)==='RIFF'&&substr($b,8,4)==='WAVE'=>'audio/wav',
  str_starts_with($b,'OggS')=>'audio/ogg',
  str_starts_with($b,'ID3')||str_starts_with($b,"\xff\xfb")=>'audio/mpeg',
  str_starts_with($b,"\x1a\x45\xdf\xa3")=>'audio/webm',
  default=>null};
 must35($mime!==null);return [$b,$mime];
}
function write37(PDO $db,array $v):array{
 $db->beginTransaction();
 try{
  must35(is_int($i=$v['id']??null)&&is_array($a=$v['changes']??null)&&count($a)>0);
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $run=function($sql,...$args)use($db){$q=$db->prepare($sql);$q->execute($args);return $q;};
  $s=$run('SELECT s.*,g.forme,p.api,z.accepte_m,z.accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id LEFT JOIN irl32_prononciation p ON p.id=s.prononciation_id JOIN irl32_v_genres z ON z.sens_id=s.id WHERE s.id=?',$i)->fetch(PDO::FETCH_ASSOC);
  must35((bool)$s);
  $old=$run('SELECT meta FROM irl37_fiche WHERE sens_id=?',$i)->fetchColumn();
  $m=$old===false?[]:json_decode($old,true,32,JSON_THROW_ON_ERROR);
  if($old===false)$run("INSERT INTO irl37_fiche(sens_id,meta,version_fiche) VALUES(?,'{}',0)",$i);
  $identity=['name','sens','definition','api','genre'];
  if(array_intersect(array_keys($a),$identity)){
   apply35($db,['op'=>'editSense','sense'=>$i,'forme'=>$a['name']??$s['forme'],'libelle'=>$a['sens']??$s['libelle'],'definition'=>$a['definition']??$s['definition']??'','api'=>$a['api']??$s['api']??'','genres'=>$a['genre']??(($s['accepte_m']?'M':'').($s['accepte_f']?'F':''))]);
  }
  foreach($a as $k=>$val){
   if(in_array($k,$identity,true)){must35(is_string($val));continue;}
   if(in_array($k,['note','plural','credit','status','alt'],true)){
    must35(is_string($val)&&preg_match('/^[^\x00]{0,3000}$/Du',$val));
    if($k==='status')must35(in_array($val,['À découvrir','Consulté','À revoir','À resoumettre au GPTouille','Validé'],true));
    if($k==='alt'){
     must35(preg_match('/^.{0,500}$/usD',$val)===1);
     $run('UPDATE irl32_sens SET texte_alt=? WHERE id=?',$val,$i);
    }else $m[$k]=$val;
   }elseif($k==='pin'){must35(is_bool($val));$m[$k]=$val;}
   elseif(in_array($k,['picture','audio'],true)){
    [$bytes,$mime]=media37($k,$val);
    $col=$k==='picture'?'photo':'son';
    $run("UPDATE irl37_fiche SET $col=? WHERE sens_id=?",$bytes,$i);
    $m[$k.'Mime']=$mime;
    if($k==='picture'){
     $ref=$s['image_ref'];
     if($mime){
      if($ref!=="fiche37/$i")$m['previous']=$ref;
      $ref="fiche37/$i";
     }elseif($ref==="fiche37/$i")$ref=$m['previous']??null;
     $run('UPDATE irl32_sens SET image_ref=? WHERE id=?',$ref,$i);
    }
   }elseif($k==='tags'){
    must35(is_array($val)&&count($val)<=1000);
    $run("DELETE FROM irl32_sens_noeud WHERE sens_id=? AND axe IN ('M01','M02','M03')",$i);
    foreach(array_unique($val) as $t){
     must35(is_string($t)&&preg_match('/^(M0[123])-(.+)$/D',$t,$p)===1);
     must35((bool)$run('SELECT 1 FROM irl32_noeud WHERE axe=? AND code=?',$p[1],$p[2])->fetchColumn());
     $run('INSERT INTO irl32_sens_noeud(sens_id,axe,code) VALUES(?,?,?)',$i,$p[1],$p[2]);
    }
   }elseif(preg_match('/^u([0-9]+)$/D',$k,$p)){
    $u=(int)$p[1];
    must35(is_array($val)&&array_is_list($val)&&count($val)<=500&&(int)$run('SELECT sens_id FROM irl32_usage WHERE id=?',$u)->fetchColumn()===$i);
    $ranks=$run('SELECT rang FROM irl32_exemple WHERE usage_id=? ORDER BY rang',$u)->fetchAll(PDO::FETCH_COLUMN);
    must35(count($val)>=count($ranks));$last=$ranks?max($ranks):0;
    foreach($val as $j=>$phrase){
     must35(is_string($phrase)&&trim($phrase)!==''&&preg_match('/^[^\x00]{1,2000}$/Du',$phrase));
     if(isset($ranks[$j]))$run('UPDATE irl32_exemple SET phrase=? WHERE usage_id=? AND rang=?',trim($phrase),$u,$ranks[$j]);
     else $run('INSERT INTO irl32_exemple(usage_id,rang,phrase) VALUES(?,?,?)',$u,++$last,trim($phrase));
    }
   }else throw new InvalidArgumentException();
  }
  $m['log']=array_slice(array_merge([gmdate('Y-m-d H:i:s').' UTC · '.implode(', ',array_keys($a))],$m['log']??[]),0,30);
  $run('UPDATE irl37_fiche SET meta=?,version_fiche=version_fiche+1 WHERE sens_id=?',json_encode($m,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR),$i);
  $rev=rev37($db);$db->commit();return ['revision'=>$rev,'dest'=>$i];
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
