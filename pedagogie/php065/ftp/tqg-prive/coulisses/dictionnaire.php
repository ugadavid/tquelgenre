<?php
declare(strict_types=1);

function modifierSens(PDO $db,array $v):string{
    [$run,$one,$all,$insertId]=requetes($db);
    $op=$v['op'];
    $id=$v['sense']??0; $edit=$op==='editSense';
    exiger(is_int($id)&&($edit?$id>0:$id===0));
    {
        $forme=validerTitre($v['forme']??null,40);
        $def=validerTitre($v['definition']??null,150);
        $api=trim($v['api']??'');
        if($api!=='')$api=validerTitre($api,64);
        $code=$v['genres']??'';
        exiger(in_array($code,['M','F','MF','FM'],true));
        $genre=match($code){'M'=>0,'F'=>1,'MF','FM'=>null};
        $old=$edit?$all('SELECT * FROM irl32_sens WHERE id=?',$id):[];
        if($edit)exiger(count($old)===1);
        $graph=$one('SELECT id FROM irl32_graphie WHERE forme=?',$forme);
        if(!$graph){
            $graph=$insertId('INSERT INTO irl32_graphie(forme) VALUES(?)',$forme);
        }elseif(!$edit||(int)$old[0]['graphie_id']!==(int)$graph){
            verifierSaisie(!$one('SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=?',$graph)||($v['distinct']??false)===true,'Une fiche existe déjà pour ce mot. Vérifie le sens séparément.');
        }
        $same=$edit&&(int)$old[0]["graphie_id"]===(int)$graph;
        if($edit&&$old[0]["audio_id"]!==null){
            $before=$old[0]['genre']===null?null:(int)$old[0]['genre'];
            verifierSaisie($same&&$before===$genre,"Détache le son dans le Studio avant de changer la graphie ou le genre.");
        }
        $stored=$one('SELECT api FROM irl32_graphie WHERE id=?',$graph);
        if($same||!$stored){
            if($same||$api!=='')$run('UPDATE irl32_graphie SET api=? WHERE id=?',$api===''?null:$api,$graph);
        }elseif($api!==''){
            verifierSaisie($stored===$api,'Cette graphie possède déjà une transcription. Vérifie la fiche existante.');
        }
        if($edit){
            $run('UPDATE irl32_sens SET graphie_id=?,definition=?,genre=? WHERE id=?',$graph,$def,$genre,$id);
        }else{
            $id=$insertId('INSERT INTO irl32_sens(graphie_id,definition,genre) VALUES(?,?,?)',$graph,$def,$genre);
        }
    }
    return 'sense/'.$id;
}

function enregistrerFiche(PDO $db,array $v):array{
 $db->beginTransaction();
 try{
  exiger(is_int($i=$v['id']??null)&&is_array($a=$v['changes']??null)&&count($a)>0);
  $run=function($sql,...$args)use($db){$q=$db->prepare($sql);$q->execute($args);return $q;};
  $s=$run('SELECT s.*,g.forme,g.api,(s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id WHERE s.id=?',$i)->fetch(PDO::FETCH_ASSOC);
  exiger((bool)$s);
  if(array_key_exists('genre',$a))exiger(is_string($a['genre']));
  $identity=['name','definition','api','genre'];
  if(array_intersect(array_keys($a),$identity)){
   modifierSens($db,['op'=>'editSense','sense'=>$i,'forme'=>$a['name']??$s['forme'],'definition'=>$a['definition']??$s['definition']??'','api'=>$a['api']??(isset($a['name'])&&$a['name']!==$s['forme']?'':($s['api']??'')),'genres'=>$a['genre']??(($s['accepte_m']?'M':'').($s['accepte_f']?'F':''))]);
  }
  foreach($a as $k=>$val){
   if(in_array($k,$identity,true)){exiger(is_string($val));continue;}
   if($k==='note'){
    verifierSaisie(is_string($val)&&preg_match('/\A[^\x00]{0,64}\z/u',$val),'Note limitée à 64 caractères.');
    $run('UPDATE irl32_sens SET note=? WHERE id=?',trim($val)===''?null:trim($val),$i);
   }elseif($k==='relecture'){
    exiger(is_bool($val));
    $run('UPDATE irl32_sens SET relecture=? WHERE id=?',(int)$val,$i);
   }elseif($k==='pin'){
    exiger(is_bool($val));
    $run('UPDATE irl32_sens SET favori=? WHERE id=?',(int)$val,$i);
   }elseif(preg_match('/^u([0-9]+)$/D',$k,$p)){
    $u=(int)$p[1];
    exiger(is_array($val)&&array_is_list($val)&&count($val)<=500&&(int)$run('SELECT sens_id FROM irl32_carte WHERE id=?',$u)->fetchColumn()===$i);
    $ranks=$run('SELECT rang FROM irl32_exemple WHERE carte_id=? ORDER BY rang',$u)->fetchAll(PDO::FETCH_COLUMN);
    exiger(count($val)>=count($ranks));$last=$ranks?max($ranks):0;
    foreach($val as $j=>$phrase){
     $phrase=validerPhrase($phrase);
     if(isset($ranks[$j]))$run('UPDATE irl32_exemple SET phrase=? WHERE carte_id=? AND rang=?',$phrase,$u,$ranks[$j]);
     else $run('INSERT INTO irl32_exemple(carte_id,rang,phrase) VALUES(?,?,?)',$u,++$last,$phrase);
    }
   }else throw new InvalidArgumentException();
  }
  $db->commit();return ['dest'=>$i];
 }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
