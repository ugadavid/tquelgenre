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
      [real20($id),$n,date('Y-m-d'),$action,$s,$note]);
}
function version12($db,string $id,int $n,$value,string $action):void {
    sql12($db,'INSERT INTO irl_rev_version(espace,objet,revision,auteur,contenu) VALUES(1,?,?,1,?)',
        [real20($id),$n,json_encode($value,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)]);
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
      SELECT ?,o.carte,'ajout-012','scène',? FROM irl_rev_objet o WHERE o.id=? COLLATE utf8mb4_0900_as_cs",[$num,1000000000+(int)$num,real20($card)]);
    sql12($db,'INSERT INTO irl_rev_objet(id,libelle,exemple) VALUES(?,?,?)',[$id,$text,$num]);
    sql12($db,'INSERT INTO irl_rev_lien(parent,enfant,rang) VALUES(?,?,?)',[real20($card),$id,$rank]);
    $x=['ajout-012','scène',$text];
    $GLOBALS['map20'][$id]=$id;version12($db,$id,1,$x,'creer');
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
        sql12($db,"INSERT INTO irl_rev_evenement(espace,acteur,objet,revision,jour_local,action_code,duree_ms) VALUES(1,1,?,?,?,'prise',?)",[real20($id),$n,date('Y-m-d'),1000*$seconds]);
    }
    if($op==='decision'){
        $s=$cmd['s']??null;exige(in_array($s,[0,1,2,3,5],true));
        evenement($db,$id,$n,[0=>'effacer',1=>'consulter',2=>'revoir',3=>'valider',5=>'gptouille'][$s],$s,texte($cmd['note']??'',true));
    }
}
function real20(string $id):string {
    return $GLOBALS['map20'][$id]??throw new Refus('Référence hors situation.',409);
}
function prepare20($db,$site,$rows){
    $q=fn($s,...$p)=>sql12($db,$s,$p);
    $objects=[];
    foreach($db->query("SELECT id,situation,scene,carte,sens,exemple,enonce,illustration FROM irl_rev_objet") as $row){
        foreach(['situation','scene','carte','sens','exemple','enonce','illustration'] as $n=>$col)
            if($row[$n+1]!==null)$objects[$col][$row[$n+1]]=$row[0];
    }
    $next=count($objects['enonce']??[]);
    $add=function($col,$key,$id,$title,$val)use(&$objects,$q){
        if(isset($objects[$col][$key]))return $objects[$col][$key];
        $q("INSERT INTO irl_rev_objet(id,libelle,$col) VALUES(?,?,?)",$id,$title,$key);
        $q("INSERT INTO irl_rev_version(espace,objet,revision,auteur,contenu) VALUES(1,?,1,3,?)",$id,json_encode($val,JSON_THROW_ON_ERROR));
        return $objects[$col][$key]=$id;
    };
    $edges=[];
    foreach($db->query("SELECT parent,enfant FROM irl_rev_lien") as [$a,$b])$edges[$a][$b]=true;
    $link=function($a,$b,$rank)use(&$edges,$q){
        if(!isset($edges[$a][$b]))$q("INSERT INTO irl_rev_lien(parent,enfant,rang) VALUES(?,?,?)",$a,$b,$rank);
        $edges[$a][$b]=true;
    };
    $root=$add('situation',$site,'U'.$site,$q("SELECT libelle FROM irl_sit_situation WHERE id=?",$site)->fetchColumn(),[$site]);
    $audio=[];
    foreach($db->query("SELECT texte,id FROM irl_med_enonce WHERE langue='fr' AND lecture=''") as [$t,$key])$audio[$t]=$key;
    foreach($rows as $i=>[$num,$rep,$w,$a,$h,$d,$g,$sense,$step,$titre,$target,$elision]){
        $short=substr($rep,6);
        $sc=$add('scene',$step,'S'.$step,$titre,[$titre]);$link($root,$sc,$i);
        $card=$add('carte',$num,'C'.$num,$a,compact('w','a','h','d','g'));$link($sc,$card,$i);
        $link($card,$add('sens',$sense,'D'.$sense,$d,$d),0);
        $words=[['mot',$w,1],['defini',($elision?'l’':($g==='M'?'le ':'la ')).$w,2],['indefini',($g==='M'?'un ':'une ').$w,2]];
        foreach($q("SELECT x.version,x.contexte,x.portee,t.contenu,x.ordre FROM irl_ped_exemple x JOIN irl_med_texte t ON t.version=x.version WHERE x.carte=?",$num) as [$v,$ctx,$scope,$phrase,$ord]){
            $link($card,$add('exemple',$v,'x0_'.$v,$phrase,[$ctx,$scope,$phrase]),$ord);
            if($ctx!=='ajout-012'&&strlen($phrase)<=600)$words[]=['phrase',$phrase,3];
        }
        foreach($q('SELECT id FROM irl_med_illustration WHERE cible=?',$target) as [$pic])
            if(isset($objects['illustration'][$pic]))$link($card,$objects['illustration'][$pic],$i);
        if($site==='13.06')continue;
        foreach($words as [$kind,$t,$prio]){
            if(!isset($audio[$t])){
                $audio[$t]=hash('sha256',"fr\0".$t."\0");
                $q("INSERT INTO irl_med_enonce(id,langue,texte) VALUES(?,'fr',?)",$audio[$t],$t);
            }
            $en=$audio[$t];
            if(!isset($objects['enonce'][$en]))$add('enonce',$en,'a'.$next++,$t,[$t,$prio,$short,$kind]);
            $link($card,$objects['enonce'][$en],$prio);
            $q("INSERT INTO irl_med_emploi(cible,enonce,type_code,contexte,priorite) VALUES(?,?,?,'',?) ON DUPLICATE KEY UPDATE priorite=priorite",$target,$en,$kind,$prio);
            $q("INSERT INTO irl_med_lien(application,repere,cible,enonce,type_code,contexte) VALUES('tqg',?,?,?,?,'') ON DUPLICATE KEY UPDATE application=application",$rep,$target,$en,$kind);
        }
    }
}
function instantane($db,$init=false):array {
    $site=$_GET['sit']??'13.06';
    exige(is_string($site)&&preg_match('/^[0-9]{2}\.[0-9]{2}$/D',$site));
    $rows=sql12($db,"SELECT c.id,c.repere,l.lemme,t.contenu,c.consigne,s.definition,b.attendu,c.sens,z.etape,z.titre,k.cible,m.elision
      FROM irl_ped_carte c JOIN irl_ped_binaire b ON b.carte=c.id
      JOIN irl_lex_lexeme l ON l.id=c.lexeme JOIN irl_lex_sens s ON s.id=c.sens
      JOIN irl_ped_support p ON p.carte=c.id AND p.role_code='reponse' JOIN irl_med_texte t ON t.version=p.version
      JOIN irl_ped_usage u ON u.id=c.usage_id JOIN irl_sit_scene z ON z.etape=u.etape
      JOIN irl_lex_cible k ON k.sens=s.id JOIN irl_med_cible m ON m.id=k.cible
      WHERE c.repere LIKE ? ORDER BY c.repere",[$site.'-%'])->fetchAll();
    exige(count($rows)>0,'Cette situation attend ses premières cartes.');
    if($init&&$site!=='13.06'&&(int)sql12($db,"SELECT COUNT(*) FROM irl_rev_objet o JOIN irl_ped_carte c ON c.id=o.carte WHERE c.repere LIKE ?",[$site.'-%'])->fetchColumn()!==count($rows))prepare20($db,$site,$rows);
    $q=queries()+lectures();$r=[];
    foreach(['uni','sit','api','minutes','pub'] as $key)$r[$key]=$db->query($q[$key])->fetchAll();
    $catalog=$db->query("SELECT LEFT(c.repere,5),COUNT(*) FROM irl_ped_carte c JOIN irl_ped_binaire b ON b.carte=c.id GROUP BY LEFT(c.repere,5)")->fetchAll();
    $map=[];$obj=[];
    foreach($db->query("SELECT id,situation,scene,carte,sens,exemple FROM irl_rev_objet WHERE enonce IS NULL AND illustration IS NULL") as $o)
      for($n=1;$n<=5;$n++)if($o[$n]!==null)$obj[$n][$o[$n]]=$o[0];
    $map['u0']=$obj[1][$site];
    $r['sc']=$r['cards']=$r['ex']=$r['pics']=$r['rec']=[];
    $steps=[];$targets=[];$indices=[];
    foreach($rows as $i=>[$num,$rep,$w,$a,$h,$d,$g,$sense,$step,$titre,$target]){
        $short=substr($rep,6);$targets[$target]=$short;$indices[$num]=$i;
        if(!isset($steps[$step])){
            $j=count($steps);$steps[$step]=$j;$map["s$j"]=$obj[2][$step];
            $r['sc'][]=sql12($db,"SELECT RIGHT(s.code,2),s.titre,CONCAT(r.libelle,' · ',a.libelle),s.dialogue,s.objectif,s.note_genre FROM irl_sit_scene s JOIN irl_sit_etape e ON e.id=s.etape JOIN irl_sit_scenario r ON r.id=e.scenario JOIN irl_sit_action a ON a.id=e.action WHERE s.etape=?",[$step])->fetch();
        }
        $map["c$i"]=$obj[3][$num];$map["d$i"]=$obj[4][$sense];
        $r['cards'][]=["c$i",$short,$w,$a,$h,$d,$g];
    }
    foreach(sql12($db,"SELECT x.carte,x.contexte,x.portee,t.contenu,x.version FROM irl_ped_exemple x JOIN irl_med_texte t ON t.version=x.version JOIN irl_ped_carte c ON c.id=x.carte WHERE c.repere LIKE ? ORDER BY x.carte,x.ordre",[$site.'-%']) as [$num,$ctx,$scope,$text,$v]){
        if(!isset($indices[$num]))continue;
        $id=$obj[5][$v];$map[$id]=$id;$r['ex'][]=['c'.$indices[$num],$ctx,$scope,$text,$id];
    }
    $pics=[];$voices=[];
    foreach($db->query("SELECT o.id,i.description,c.lemme,c.sens,i.cible FROM irl_med_illustration i JOIN irl_med_cible c ON c.id=i.cible JOIN irl_rev_objet o ON o.illustration=i.id ORDER BY CAST(SUBSTRING(o.id,2) AS UNSIGNED)") as [$id,$desc,$lemma,$def,$target]){
        if(!isset($targets[$target])&&!($site==='13.06'&&!preg_match('/^fr-[0-9]{2}\\./',$target)))continue;
        $local='p'.count($pics);$map[$local]=$id;$pics[]=$id;
        $r['pics'][]=[$local,$desc,$lemma,$def,$targets[$target]??substr($target,3)];
    }
    $used=[];
    foreach($db->query("SELECT o.id,s.texte,s.priorite,l.cible,l.type_code FROM irl_med_studio s JOIN irl_rev_objet o ON o.enonce=s.id LEFT JOIN irl_med_lien l ON l.enonce=s.id AND l.application='tqg' ORDER BY CAST(SUBSTRING(o.id,2) AS UNSIGNED),l.repere") as [$id,$t,$p,$target,$kind]){
        if(isset($used[$id])||(!isset($targets[$target])&&!($site==='13.06'&&(int)substr($id,1)<471)))continue;
        if($site==='13.06'&&!isset($targets[$target])&&str_contains((string)$target,'.')){$target=null;$kind=null;}
        $used[$id]=1;$local='a'.count($voices);$map[$local]=$id;$voices[]=$id;
        $r['rec'][]=[$local,$t,$p,$targets[$target]??'',$kind??'complément'];
    }
    $GLOBALS['map20']=$map;$inv=array_flip($map);
    foreach(['states'=>0,'versions'=>0,'journal'=>1] as $k=>$at){
        $r[$k]=[];
        foreach($db->query($q[$k]) as $row)if(isset($inv[$row[$at]])){
            $row[$at]=$inv[$row[$at]];$r[$k][]=$row;
        }
    }
    $res=edition($r);
    $res[0]['data']+=compact('site','catalog','pics','voices')+['picKeys'=>$pics];
    $res[0]['stamp']=hash('sha256',json_encode([$site,$map,$res[0]['stamp']]));
    return $res;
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
        $stage='lecture';$snapshot=instantane($db,($cmd['op']??'')==='ouvrir');
        if($cmd&&$cmd['op']!=='ouvrir'){
            $stage=$cmd['op'];appliquer($db,$cmd,$snapshot);
            $stage='verification';$snapshot=instantane($db);
        }
        json_encode($snapshot[0],JSON_THROW_ON_ERROR);
        $db->commit();
        return $snapshot[0];
    }finally{if($db->inTransaction())$db->rollBack();}
}

