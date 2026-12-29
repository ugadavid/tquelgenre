<?php
declare(strict_types=1);
function queries():array {
 return [
 'uni'=>"SELECT LPAD(id,2,'0') num,libelle FROM irl_sit_univers ORDER BY id",
 'sit'=>"SELECT id,libelle FROM irl_sit_situation ORDER BY id",
 'sc'=>"SELECT RIGHT(s.code,2) num,s.titre,CONCAT(r.libelle,' · ',a.libelle) contexte,s.dialogue,s.objectif,s.note_genre FROM irl_sit_scene s JOIN irl_sit_etape e ON e.id=s.etape JOIN irl_sit_scenario r ON r.id=e.scenario JOIN irl_sit_action a ON a.id=e.action WHERE e.situation='13.06' ORDER BY s.code",
 'cards'=>"SELECT o.id,RIGHT(c.repere,3) num,l.lemme,t.contenu,c.consigne,s.definition,b.attendu FROM irl_ped_carte c JOIN irl_ped_binaire b ON b.carte=c.id JOIN irl_lex_lexeme l ON l.id=c.lexeme JOIN irl_lex_sens s ON s.id=c.sens JOIN irl_ped_support p ON p.carte=c.id AND p.role_code='reponse' JOIN irl_med_texte t ON t.version=p.version JOIN irl_rev_objet o ON o.carte=c.id WHERE c.repere LIKE '13.06-%' ORDER BY c.repere",
 'ex'=>"SELECT co.id cid,x.contexte,x.portee,t.contenu,o.id FROM irl_ped_exemple x JOIN irl_med_texte t ON t.version=x.version JOIN irl_rev_objet o ON o.exemple=x.version JOIN irl_rev_objet co ON co.carte=x.carte ORDER BY x.carte,x.ordre",
 'api'=>"SELECT e.texte,a.api FROM irl_med_transcription a JOIN irl_med_enonce e ON e.id=a.enonce",
 'rec'=>"SELECT o.id,s.texte,s.priorite,IFNULL(RIGHT(l.repere,3),'') num,IFNULL(l.type_code,'complément') genre FROM irl_med_studio s JOIN irl_rev_objet o ON o.enonce=s.id LEFT JOIN irl_med_lien l ON l.enonce=s.id AND l.application='tqg' ORDER BY CAST(SUBSTRING(o.id,2) AS UNSIGNED)",
 'pics'=>"SELECT o.id,i.description,c.lemme,c.sens,substr(i.cible,4) num FROM irl_med_illustration i JOIN irl_med_cible c ON c.id=i.cible JOIN irl_rev_objet o ON o.illustration=i.id ORDER BY CAST(SUBSTRING(o.id,2) AS UNSIGNED)",
 'states'=>"SELECT objet,etat,COALESCE(note,''),COALESCE(TIMESTAMPDIFF(MICROSECOND,'1970-01-01',instant_utc) DIV 1000,0) ms FROM irl_rev_etat WHERE espace=1 AND acteur=1",
 'logs'=>"SELECT objet,action_code,COALESCE(note,''),TIMESTAMPDIFF(MICROSECOND,'1970-01-01',instant_utc) DIV 1000 ms FROM irl_rev_evenement WHERE espace=1 AND acteur=1 ORDER BY instant_utc,id",
 'minutes'=>"SELECT jour_local,SUM(secondes_actives) DIV 60 duree FROM irl_rev_session WHERE espace=1 AND acteur=1 GROUP BY jour_local",
 'pub'=>"SELECT COUNT(*) total FROM irl_pub_actuelle WHERE espace=1"
 ];
}
function corpus(array $r):array {
 $d=array_intersect_key($r,array_flip(['uni','sit','sc']));
 foreach(['uni'=>30,'sit'=>300,'sc'=>12,'cards'=>72] as $k=>$n)
    if(count($r[$k])!==$n)throw new RuntimeException($k);
 foreach($r['uni'] as [$id])if(!preg_match('/^[0-9]{2}$/D',$id))throw new RuntimeException();
 foreach($r['sit'] as [$id])if(!preg_match('/^[0-9]{2}\.[0-9]{2}$/D',$id))throw new RuntimeException();
 $ids=['u0'=>true];
 foreach($d['sc'] as $i=>$s){
    if($s[0]!==sprintf('%02d',$i+1))throw new RuntimeException();
    $ids["s$i"]=true;
 }
 foreach($r['api'] as [$word,$ipa])$api[$word][]=$ipa;
 foreach($r['cards'] as $i=>[$key,$id,$w,$a,$h,$def,$genre]){
    if($key!=="c$i"||substr($id,0,2)!==$d['sc'][intdiv($i,6)][0]||!preg_match('/^[0-9]{2}[A-F]$/D',$id))throw new RuntimeException();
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
function readCorpus(array $c, string &$stage): array {
    $stage='pdo';
    if (!extension_loaded('pdo_mysql')) throw new RuntimeException();
    $stage='connexion';
    $pdo=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
        $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_NUM,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage='transaction';
    $pdo->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ, READ ONLY');
    $pdo->beginTransaction();
    try {
        $results=[];
        foreach (queries() as $stage=>$sql) $results[$stage]=$pdo->query($sql)->fetchAll();
        $stage='bilan';
        return corpus($results);
    } finally { if ($pdo->inTransaction()) $pdo->rollBack(); }
}
