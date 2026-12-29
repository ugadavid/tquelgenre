<?php
declare(strict_types=1);
function queries():array {
 return [
 'uni'=>"SELECT LPAD(id,2,'0') num,libelle FROM irl_sit_univers ORDER BY id",
 'sit'=>"SELECT id,libelle FROM irl_sit_situation ORDER BY id",
 'api'=>"SELECT e.texte,a.api FROM irl_med_transcription a JOIN irl_med_enonce e ON e.id=a.enonce",
 'states'=>"SELECT objet,etat,COALESCE(note,''),COALESCE(TIMESTAMPDIFF(MICROSECOND,'1970-01-01',instant_utc) DIV 1000,0) ms FROM irl_rev_etat WHERE espace=1 AND acteur=1",
 'minutes'=>"SELECT jour_local,SUM(secondes_actives) DIV 60 duree FROM irl_rev_session WHERE espace=1 AND acteur=1 GROUP BY jour_local",
 'pub'=>"SELECT COUNT(*) total FROM irl_pub_actuelle WHERE espace=1"
 ];
}
function corpus(array $r):array {
 $d=array_intersect_key($r,array_flip(['uni','sit','sc']));
 foreach(['uni'=>30,'sit'=>300] as $k=>$n)
    if(count($r[$k])!==$n)throw new RuntimeException($k);
 foreach($r['uni'] as [$id])if(!preg_match('/^[0-9]{2}$/D',$id))throw new RuntimeException();
 foreach($r['sit'] as [$id])if(!preg_match('/^[0-9]{2}\.[0-9]{2}$/D',$id))throw new RuntimeException();
 $ids=['u0'=>true];$d['pics']=$d['rec']=[];
 foreach($d['sc'] as $i=>$s){
    if(!preg_match('/^[0-9]{2}$/D',$s[0]))throw new RuntimeException();
    $ids["s$i"]=true;
 }
 foreach($r['api'] as [$word,$ipa])$api[$word][]=$ipa;
 foreach($r['cards'] as $i=>[$key,$id,$w,$a,$h,$def,$genre]){
    if($key!=="c$i"||!in_array(substr($id,0,2),array_column($d['sc'],0),true)||!preg_match('/^[0-9]{2}[A-Z]$/D',$id))throw new RuntimeException();
    $ids[$key]=$ids["d$i"]=true;
    $d['cards'][]=compact('id','w','a','h','genre')+['d'=>$def,'x'=>[],'api'=>$api[$w]??[]];
 }
 foreach($r['ex'] as [$card,$ctx,$scope,$phrase,$id]){
    if(!isset($ids[$card])||!preg_match('/^x[0-9]+_[0-9]+$/D',$id)||isset($ids[$id]))throw new RuntimeException();
    $ids[$id]=true;
    $d['cards'][(int)substr($card,1)]['x'][]=[$ctx,$scope,$phrase,$id];
 }
 foreach(['pics'=>'p','rec'=>'a'] as $k=>$prefix){
    foreach($r[$k] as $i=>$row){
       $id=array_shift($row);
       if($id!==$prefix.$i)throw new RuntimeException();
       if($k==='rec')$row[1]=(int)$row[1];
       $ids[$id]=true;
       $d[$k][]=$row;
    }
 }
 foreach($d['cards'] as $c)if(!$c['x']||!in_array($c['genre'],['M','F'],true))throw new RuntimeException();
 $states=[];$logs=[];
 foreach($r['states'] as [$id,$s,$note,$t]){
    if(!isset($ids[$id]))throw new RuntimeException();
    unset($ids[$id]);
    if($s)$states[$id]=['s'=>(int)$s,'note'=>$note,'t'=>(int)$t,'read'=>true];
 }
 if($ids)throw new RuntimeException();
 $actions=['premiere'=>'first','consulter'=>'view','effacer'=>'clear','revoir'=>'hold','valider'=>'ok','gptouille'=>'ask','annuler'=>'undo','corriger'=>'edit','creer'=>'new','image'=>'image','prise'=>'take','revision'=>'edit'];
 foreach($r['logs'] as [$id,$action,$note,$t])$logs[]=['id'=>$id,'a'=>$actions[$action],'note'=>$note,'t'=>(int)$t];
 return ['data'=>$d,'book'=>['states'=>(object)$states,'logs'=>$logs,'minutes'=>(object)array_map('intval',array_column($r['minutes'],1,0))],'publications'=>(int)$r['pub'][0][0]];
}
