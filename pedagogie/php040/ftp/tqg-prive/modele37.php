<?php
declare(strict_types=1);
require_once __DIR__.'/modele35.php';
function rev37(PDO $db,bool $lock=false):string{
 $h=revision35($db,$lock);
 $tail=$lock&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
 foreach(['SELECT * FROM irl38a_media ORDER BY id','SELECT * FROM irl32_sens_noeud ORDER BY sens_id,axe,code'] as $s)
  $h=hash('sha256',$h.json_encode($db->query($s.$tail)->fetchAll(PDO::FETCH_NUM),JSON_THROW_ON_ERROR));
 return $h;
}
function read37(PDO $db,string $folder):array{
 $r=read35($db,$folder);
 $r['revision']=rev37($db);
 $r['extra']=[];
 foreach($db->query('SELECT id,image_ref,texte_alt,favori,note_personnelle,pluriel,statut_relecture,image_precedente FROM irl32_sens',PDO::FETCH_ASSOC) as $row){
  $r['extra'][$row['id']]=[
   'alt'=>$row['texte_alt'],'original'=>$row['image_ref'],'previous'=>$row['image_precedente'],
   'pin'=>(bool)$row['favori'],'note'=>$row['note_personnelle']??'',
   'plural'=>$row['pluriel']??'','status'=>$row['statut_relecture']??'À découvrir'
  ];
 }
 foreach($db->query("SELECT sens_id,cible,mime,credit FROM irl38a_media WHERE retenu=1 AND cible IN ('image','mot-normal')",PDO::FETCH_ASSOC) as $item){
  $id=$item['sens_id'];
  if($item['cible']==='image'){
   $r['extra'][$id]['pictureMime']=$item['mime'];
   $r['extra'][$id]['credit']=$item['credit'];
  }else $r['extra'][$id]['audioMime']=$item['mime'];
 }
 return $r;
}
function write37(PDO $db,array $v):array{
 $db->beginTransaction();
 try{
  must35(is_int($i=$v['id']??null)&&is_array($a=$v['changes']??null)&&count($a)>0);
  if(rev37($db,true)!==($v['revision']??null))throw new Conflict35();
  $run=function($sql,...$args)use($db){$q=$db->prepare($sql);$q->execute($args);return $q;};
  $s=$run('SELECT s.*,g.forme,p.api,z.accepte_m,z.accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id LEFT JOIN irl32_prononciation p ON p.id=s.prononciation_id JOIN irl32_v_genres z ON z.sens_id=s.id WHERE s.id=?',$i)->fetch(PDO::FETCH_ASSOC);
  must35((bool)$s);
  $identity=['name','sens','definition','api','genre'];
  if(array_intersect(array_keys($a),$identity)){
   apply35($db,['op'=>'editSense','sense'=>$i,'forme'=>$a['name']??$s['forme'],'libelle'=>$a['sens']??$s['libelle'],'definition'=>$a['definition']??$s['definition']??'','api'=>$a['api']??$s['api']??'','genres'=>$a['genre']??(($s['accepte_m']?'M':'').($s['accepte_f']?'F':''))]);
  }
  foreach($a as $k=>$val){
   if(in_array($k,$identity,true)){must35(is_string($val));continue;}
   if(in_array($k,['note','plural','status'],true)){
    must35(is_string($val)&&preg_match('/^[^\x00]{0,3000}$/Du',$val));
    if($k==='status')must35(in_array($val,['À découvrir','Consulté','À revoir','À resoumettre au GPTouille','Validé'],true));
    $column=['note'=>'note_personnelle','plural'=>'pluriel','status'=>'statut_relecture'][$k];
    $run("UPDATE irl32_sens SET $column=? WHERE id=?",$val,$i);
   }elseif($k==='pin'){
    must35(is_bool($val));
    $run('UPDATE irl32_sens SET favori=? WHERE id=?',(int)$val,$i);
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
  $rev=rev37($db);$db->commit();return ['revision'=>$rev,'dest'=>$i];
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}

