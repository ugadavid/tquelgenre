<?php
declare(strict_types=1);
// 012 complète le lecteur de 011. Les clés et les identités restent côté serveur.
final class Refus extends RuntimeException {}
function exige(bool $ok,string $why='Donnée invalide.'):void {
    if(!$ok)throw new Refus($why,422);
}
function texte(mixed $v,bool $vide=false):string {
    exige(is_string($v)&&strlen($v)<=8000&&!str_contains($v,"\0")&&($vide||trim($v)!==''),'Vérifie les champs vides ou trop longs (8 000 octets maximum).');
    return $v;
}
function lectures():array {
    return [
      'versions'=>"SELECT objet,revision,contenu FROM irl_rev_version WHERE espace=1 AND revision>1 ORDER BY objet,revision",
      'journal'=>"SELECT id,objet,revision,action_code,decision,COALESCE(note,'') note_val,TIMESTAMPDIFF(MICROSECOND,'1970-01-01',instant_utc) DIV 1000 ms,COALESCE(duree_ms,0) duree FROM irl_rev_evenement WHERE espace=1 AND acteur=1 ORDER BY id",
    ];
}
function valeur($v):string {
    if(is_string($v))return $v;
    if(isset($v['x']))return implode("\n",array_merge([$v['d']],array_column($v['x'],2)));
    return $v[2]??'';
}
function edition(array $r):array {
    $r['logs']=[];
    $out=corpus($r);
    $v=[];$rev=[];$ed=[];$orig=[];$states=(array)$out['book']['states'];
    foreach($out['data']['cards'] as $i=>$c){
        foreach($c['x'] as $x)$v[$x[3]][1]=array_slice($x,0,3);
        $c['x']=array_values(array_filter($c['x'],fn($x)=>$x[0]!=='ajout-012'));
        $v["c$i"][1]=$orig[$i]=$c;
        $v["d$i"][1]=$c['d'];
    }
    foreach($r['versions'] as [$id,$n,$json]){
        $val=json_decode($json,true,32,JSON_THROW_ON_ERROR);
        $v[$id][$n]=$val;$rev[$id]=(int)$n;
        if($id[0]==='c')$ed[(int)substr($id,1)]=$val;
    }
    $out['data']['cards']=$orig;
    $out['book']['ed']=(object)$ed;
    $stamp='0';$logs=[];$prior=[];$last=[];$first=[];
    $actions=['premiere'=>'first','consulter'=>'view','effacer'=>'clear','revoir'=>'hold','valider'=>'ok','gptouille'=>'ask','annuler'=>'undo','corriger'=>'edit','creer'=>'new','image'=>'image','prise'=>'take','revision'=>'revision'];
    foreach($r['journal'] as [$ev,$id,$n,$a,$s,$note,$t,$ms]){
        $log=['id'=>$id,'a'=>$actions[$a],'note'=>$note,'t'=>(int)$t];
        if($ms)$log['seconds']=$ms/1000;
        if($a==='premiere')$first[$id]=true;
        if($a==='consulter'&&$s!==null||!in_array($a,['premiere','consulter','image','prise'],true))$stamp=(string)$ev;
        if(in_array($a,['revision','corriger'],true)){
            $log['before']=valeur($v[$id][$n-1]);$log['after']=valeur($v[$id][$n]);
        }
        if($s!==null&&$s!=='NULL'){
            $log['s']=(int)$s;
            $prior[$id]=$last[$id]??[0,'',1];
            $last[$id]=[(int)$s,$note,(int)$n];
            $states[$id]??=['s'=>0,'read'=>true,'note'=>$note,'t'=>(int)$t];
            if((int)$s===3){
                $states[$id]['ok']=(int)$t;
                if(isset($v[$id][$n]))$states[$id]['snapshot']=valeur($v[$id][$n]);
            }
        }
        $logs[]=$log;
    }
    $out['book']['states']=(object)$states;$out['book']['logs']=$logs;
    if($logs)$out['book']['last']=$logs[count($logs)-1]['id'];
    $out['stamp']=$stamp;
    return [$out,$rev,$prior,$first];
}
function sql12($db,string $q,array $args=[]){
    $st=$db->prepare($q);$st->execute($args);return $st;
}
function evenement($db,string $id,int $n,string $action,?int $s=null,string $note=''):void {
    sql12($db,'INSERT INTO irl_rev_evenement(espace,acteur,objet,revision,jour_local,action_code,decision,note) VALUES(1,1,?,?,?,?,?,?)',
      [$id,$n,date('Y-m-d'),$action,$s,$note]);
}
function version12($db,string $id,int $n,$value,string $action):void {
    sql12($db,'INSERT INTO irl_rev_version(espace,objet,revision,auteur,contenu) VALUES(1,?,?,1,?)',
        [$id,$n,json_encode($value,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)]);
    evenement($db,$id,$n,$action);
}
function ajout12($db,string $card,int $i,string $text,int $rank):array {
    sql12($db,"INSERT INTO irl_med_ressource(type_code) VALUES('exemple')");
    $res=$db->lastInsertId();
    sql12($db,"INSERT INTO irl_med_version(ressource,revision,origine,auteur,statut) VALUES(?,1,'TQG-PED-012','David','brouillon')",[$res]);
    $num=$db->lastInsertId();
    $id="x{$i}_9".str_pad((string)$num,20,'0',STR_PAD_LEFT);
    sql12($db,'INSERT INTO irl_med_texte(version,contenu) VALUES(?,?)',[$num,$text]);
    sql12($db,"INSERT INTO irl_ped_exemple(version,carte,contexte,portee,ordre)
      SELECT ?,o.carte,'ajout-012','scène',? FROM irl_rev_objet o WHERE o.id=? COLLATE utf8mb4_0900_as_cs",[$num,1000000000+(int)$num,$card]);
    sql12($db,'INSERT INTO irl_rev_objet(id,libelle,exemple) VALUES(?,?,?)',[$id,$text,$num]);
    sql12($db,'INSERT INTO irl_rev_lien(parent,enfant,rang) VALUES(?,?,?)',[$card,$id,$rank]);
    $x=['ajout-012','scène',$text];
    version12($db,$id,1,$x,'creer');
    return [...$x,$id];
}
function appliquer($db,array $cmd,array $edition):void {
    [$out,$rev,$prior,$first]=$edition;
    if($cmd['stamp']!==$out['stamp'])throw new Refus('Une autre modification est arrivée. Copie ton brouillon puis recharge la page.',409);
    $op=$cmd['op'];
    if($op==='minute'){
        sql12($db,'INSERT INTO irl_rev_session(espace,acteur,debut_utc,fin_utc,secondes_actives,jour_local) VALUES(1,1,UTC_TIMESTAMP(6)-INTERVAL 60 SECOND,UTC_TIMESTAMP(6),60,?)',[date('Y-m-d')]);
        return;
    }
    $id=$cmd['id']??null;
    exige(is_string($id)&&preg_match('/^(u0|s[0-9]+|[cdap][0-9]+|x[0-9]+_[0-9]+)$/D',$id)===1);
    $data=$out['data'];$ed=(array)$out['book']['ed'];$active=['u0'=>true];
    foreach(['sc'=>'s','rec'=>'a','pics'=>'p'] as $k=>$prefix)foreach($data[$k] as $i=>$row)$active[$prefix.$i]=true;
    foreach($data['cards'] as $i=>$c){
        $active["c$i"]=$active["d$i"]=true;
        foreach(($ed[$i]??$c)['x'] as $x)$active[$x[3]]=true;
    }
    exige(isset($active[$id]),'Cet élément ne fait plus partie de la fiche.');
    $n=$rev[$id]??1;
    if($op==='fiche'){
        exige($id[0]==='c');$i=(int)substr($id,1);$original=$data['cards'][$i];
        $card=$old=$ed[$i]??$original;
        $card['d']=texte($cmd['d']??null);
        $rows=$cmd['x']??null;
        exige(is_array($rows)&&array_is_list($rows)&&count($rows)>0&&count($rows)<=40,'Il faut entre 1 et 40 exemples.');
        $known=array_column($old['x'],null,3)+array_column($original['x'],null,3);
        $used=[];$card['x']=[];
        foreach($rows as $j=>$row){
            $key=$row['key']??null;$t=texte($row['text']??null);
            exige(is_string($key)&&!isset($used[$key]));$used[$key]=true;
            if(preg_match('/^xN[0-9]+$/D',$key)){
                $card['x'][]=ajout12($db,$id,$i,$t,$j+1);
            }else{
                exige(isset($known[$key]));
                $x=$known[$key];$x[2]=$t;
                if($known[$key][2]!==$t||!isset($active[$key]))version12($db,$key,($rev[$key]??1)+1,array_slice($x,0,3),'corriger');
                $card['x'][]=$x;
            }
        }
        if($card['d']!==$old['d'])version12($db,"d$i",($rev["d$i"]??1)+1,$card['d'],'corriger');
        if($old!=$card)version12($db,$id,$n+1,$card,'revision');
        return;
    }
    if($op==='annuler'){
        exige(isset($prior[$id]),'Aucune décision à annuler.');
        [$s,$note,$ancienne]=$prior[$id];
        evenement($db,$id,$s===3?$ancienne:$n,'annuler',$s,$note);
        return;
    }
    if(!isset($first[$id])){
        evenement($db,$id,$n,'premiere',1);
        if($id[0]==='p')evenement($db,$id,$n,'image');
    }elseif($op==='voir')evenement($db,$id,$n,'consulter');
    if($op==='prise'){
        $seconds=$cmd['seconds']??null;
        exige($id[0]==='a'&&is_int($seconds)&&$seconds>=0&&$seconds<=86400);
        sql12($db,"INSERT INTO irl_rev_evenement(espace,acteur,objet,revision,jour_local,action_code,duree_ms) VALUES(1,1,?,?,?,'prise',?)",[$id,$n,date('Y-m-d'),1000*$seconds]);
    }
    if($op==='decision'){
        $s=$cmd['s']??null;exige(in_array($s,[0,1,2,3,5],true));
        evenement($db,$id,$n,[0=>'effacer',1=>'consulter',2=>'revoir',3=>'valider',5=>'gptouille'][$s],$s,texte($cmd['note']??'',true));
    }
}
function instantane($db):array {
    $q=queries();unset($q['logs']);
    foreach($q+lectures() as $k=>$query)$r[$k]=$db->query($query)->fetchAll();
    return edition($r);
}
function redaction(array $c,string &$stage,?array $cmd):array {
    date_default_timezone_set('Europe/Paris');
    $stage='connexion';
    $db=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
       $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
       PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_NUM,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage='transaction';
    $db->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ, '.($cmd?'READ WRITE':'READ ONLY'));
    $db->beginTransaction();
    try{
        if($cmd){
            $stage='verrou';
            if(!$db->query('SELECT id FROM irl_sys_espace WHERE id=1 AND demonstration=0 FOR UPDATE')->fetchColumn())throw new RuntimeException();
        }
        $stage='lecture';$snapshot=instantane($db);
        if($cmd){
            $stage=$cmd['op'];appliquer($db,$cmd,$snapshot);
            $stage='verification';$snapshot=instantane($db);
        }
        json_encode($snapshot[0],JSON_THROW_ON_ERROR);
        $db->commit();
        return $snapshot[0];
    }finally{if($db->inTransaction())$db->rollBack();}
}
