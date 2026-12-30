<?php
declare(strict_types=1);
class Conflict34 extends RuntimeException {}
function correct34(PDO $db,array $v):array {
    foreach(['id','rang'] as $k)if(!is_int($v[$k]??null)||$v[$k]<1)throw new InvalidArgumentException();
    if(!is_string($v['avant']??null)||!is_string($v['phrase']??null))throw new InvalidArgumentException();
    $phrase=trim($v['phrase']);
    if(!preg_match('/\S/u',$phrase)||!preg_match('/\A[^\x00]{1,2000}\z/u',$phrase))throw new InvalidArgumentException();
    $db->beginTransaction();
    try{
        $key=[$v['id'],$v['rang']];
        $lock=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
        $get=$db->prepare('SELECT phrase FROM irl32_exemple WHERE usage_id=? AND rang=?'.$lock);
        $get->execute($key);
        if($get->fetchColumn()!==$v['avant'])throw new Conflict34();
        $put=$db->prepare('UPDATE irl32_exemple SET phrase=? WHERE usage_id=? AND rang=?');
        $put->execute([$phrase,...$key]);
        $get->execute($key);
        if($get->fetchColumn()!==$phrase)throw new RuntimeException();
        $db->commit();
        return ['phrase'=>$phrase];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function read34(PDO $db,string $folder):array{
    $data=[];
    foreach([
        'rules'=>'SELECT * FROM irl32_regle_etape ORDER BY groupe,id',
        'excluded'=>'SELECT * FROM irl32_exclusion_etape',
        'books'=>'SELECT id,titre,nature,code_atlas FROM irl32_collection ORDER BY id',
        'groups'=>'SELECT groupe_id,parcours_id FROM irl32_composition ORDER BY rang',
        'steps'=>'SELECT id,titre,parcours_id FROM irl32_etape ORDER BY rang',
        'uses'=>'SELECT id,etape_id,sens_id,besoin_id FROM irl32_usage ORDER BY rang',
        'examples'=>'SELECT usage_id,rang,phrase,genre_illustre FROM irl32_exemple ORDER BY rang',
        'senses'=>'SELECT s.id,g.forme,s.libelle,s.definition,p.api,z.accepte_m,z.accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id LEFT JOIN irl32_prononciation p ON p.id=s.prononciation_id LEFT JOIN irl32_v_genres z ON z.sens_id=s.id ORDER BY g.forme',
        'needs'=>'SELECT b.id,b.forme,b.precision_sens,p.parcours,p.emplois FROM irl32_besoin b JOIN irl32_v_priorite p ON b.id=p.besoin_id ORDER BY p.parcours DESC,b.forme',
        'proposals'=>'SELECT * FROM irl32_besoin_genre',
        'nodes'=>'SELECT * FROM irl32_noeud ORDER BY axe,code',
        'edges'=>'SELECT * FROM irl32_arete',
        'tags'=>'SELECT * FROM irl32_sens_noeud',
        'labels'=>'SELECT * FROM irl32_collection_noeud',
        'cards'=>'SELECT usage_id,image_ref FROM irl32_v_carte',
        'pool'=>'SELECT usage_id,rang FROM irl32_v_exemple',
        'selection'=>'SELECT etape_id,sens_id,manuel FROM irl32_v_selection'
    ] as $key=>$sql)$data[$key]=$db->query($sql)->fetchAll(PDO::FETCH_ASSOC);
    $images=[];
    foreach(array_unique(array_column($data['cards'],'image_ref')) as $ref){
        if(!preg_match('~^images/(?:13\.06|17\.09)-[0-9]{2}[A-Z]\.webp$~D',$ref))continue;
        $path=$folder.'/'.basename($ref);
        if(is_file($path)&&is_readable($path)&&filesize($path)<100000)$images[$ref]=base64_encode(file_get_contents($path));
    }
    return ['revision'=>revision34($db),'data'=>$data,'images'=>$images];
}

function revision34(PDO $db,bool $lock=false):string{
    $suffix=$lock&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
    $h=hash_init('sha256');
    foreach(['collection'=>'id','composition'=>'groupe_id,rang','etape'=>'id','usage'=>'id','exemple'=>'usage_id,rang','regle_etape'=>'id','exclusion_etape'=>'etape_id,sens_id','collection_noeud'=>'collection_id,axe,code'] as $t=>$sort){
        $q=$db->query("SELECT * FROM irl32_$t ORDER BY $sort".$suffix);
        while($row=$q->fetch(PDO::FETCH_NUM))hash_update($h,json_encode($row,JSON_THROW_ON_ERROR)."\n");
    }
    return hash_final($h);
}
function must34(bool $ok):void{if(!$ok)throw new InvalidArgumentException();}
function title34($s,int $max):string{
    must34(is_string($s));$s=trim($s);
    must34((bool)preg_match('/\S/u',$s)&&(bool)preg_match('/\A[^\x00-\x1F]{1,'.$max.'}\z/u',$s));
    return $s;
}
function write34(PDO $db,array $v):array{
    $db->beginTransaction();
    try{
        $rev=revision34($db,true);
        if(($v['revision']??null)!==$rev)throw new Conflict34();
        $dest=apply34($db,$v);
        $after=revision34($db);
        $db->commit();
        return ['dest'=>$dest,'revision'=>$after];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function apply34(PDO $db,array $v):string{
    $run=function($sql,...$args)use($db){$q=$db->prepare($sql);$q->execute($args);return $q;};
    $all=fn($sql,...$args)=>$run($sql,...$args)->fetchAll(PDO::FETCH_ASSOC);
    $one=fn($sql,...$args)=>$run($sql,...$args)->fetchColumn();
    $new=fn()=>random_int(10000000,2100000000);
    $op=$v['op']??'';$b=$v['book']??0;$e=$v['step']??0;$id=$v['target']??0;
    foreach([$b,$e,$id] as $i)must34(is_int($i)&&$i>=0);
    $title=fn($n)=>title34($v['title']??null,$n);
    $insertBook=function($nature)use($run,$new,$title){
        $k=$new();$run('INSERT INTO irl32_collection(id,titre,nature) VALUES(?,?,?)',$k,$title(220),$nature);return $k;
    };
    if($op==='create'){
        must34(in_array($v['nature']??null,['P','G'],true));
        return 'book/'.$insertBook($v['nature']);
    }
    $nature=$one('SELECT nature FROM irl32_collection WHERE id=?',$b);
    must34((bool)$nature);
    $book='book/'.$b;$step='step/'.$e;
    $steps=$all('SELECT * FROM irl32_etape WHERE parcours_id=? ORDER BY rang',$b);
    $group=$all('SELECT * FROM irl32_composition WHERE groupe_id=? ORDER BY rang',$b);
    if($op==='rename'){$run('UPDATE irl32_collection SET titre=? WHERE id=?',$title(220),$b);return $book;}
    $cloneStep=function($old,$bookId,$rank,$name)use($run,$all,$new){
        $k=$new();$run('INSERT INTO irl32_etape(id,parcours_id,rang,titre) VALUES(?,?,?,?)',$k,$bookId,$rank,$name);
        foreach($all('SELECT * FROM irl32_usage WHERE etape_id=?',$old) as $u){
            $j=$new();
            $run('INSERT INTO irl32_usage VALUES(?,?,?,?,?,?,?)',$j,$k,$u['rang'],$u['sens_id'],$u['besoin_id'],$u['image_ref'],$u['texte_alt']);
            $run('INSERT INTO irl32_exemple SELECT ?,rang,phrase,genre_illustre FROM irl32_exemple WHERE usage_id=?',$j,$u['id']);
        }
        foreach($all('SELECT * FROM irl32_regle_etape WHERE etape_id=?',$old) as $r)
            $run('INSERT INTO irl32_regle_etape VALUES(?,?,?,?,?,?,?)',$new(),$k,$r['groupe'],$r['critere'],$r['valeur'],$r['axe'],$r['code']);
        $run('INSERT INTO irl32_exclusion_etape SELECT ?,sens_id FROM irl32_exclusion_etape WHERE etape_id=?',$k,$old);
        return $k;
    };
    if($op==='copy'){
        $k=$insertBook($nature);
        foreach($steps as $s)$cloneStep($s['id'],$k,$s['rang'],$s['titre']);
        foreach($group as $g)$run('INSERT INTO irl32_composition(groupe_id,parcours_id,rang) VALUES(?,?,?)',$k,$g['parcours_id'],$g['rang']);
        return 'book/'.$k;
    }
    $removeStep=function($s)use($run){
        $run('DELETE FROM irl32_exemple WHERE usage_id IN (SELECT id FROM irl32_usage WHERE etape_id=?)',$s);
        foreach(['usage','regle_etape','exclusion_etape'] as $t)$run("DELETE FROM irl32_$t WHERE etape_id=?",$s);
        $run('DELETE FROM irl32_etape WHERE id=?',$s);
    };
    if($op==='delete'){
        must34(($v['confirm']??null)===$b);
        if($one('SELECT COUNT(*) FROM irl32_composition WHERE parcours_id=?',$b))throw new Linked34();
        foreach($steps as $s)$removeStep($s['id']);
        $run('DELETE FROM irl32_collection_noeud WHERE collection_id=?',$b);
        $run('DELETE FROM irl32_composition WHERE groupe_id=?',$b);
        $run('DELETE FROM irl32_collection WHERE id=?',$b);
        return 'books';
    }
    $rank=fn($rows)=>1+max(array_merge([0],array_column($rows,'rang')));
    $move=function($rows,$table,$parent,$parentId,$key,$k)use($v,$run,$rank){
        $i=array_search($k,array_map('intval',array_column($rows,$key)),true);
        $delta=$v['delta']??0;
        must34($i!==false&&in_array($delta,[-1,1],true)&&isset($rows[$i+$delta]));
        $other=$rows[$i+$delta];
        $sql="UPDATE irl32_$table SET rang=? WHERE $parent=? AND $key=?";
        $run($sql,$rank($rows),$parentId,$k);
        $run($sql,$rows[$i]['rang'],$parentId,$other[$key]);
        $run($sql,$other['rang'],$parentId,$k);
    };
    if($nature==='G'){
        must34($one('SELECT nature FROM irl32_collection WHERE id=?',$id)==='P');
        $exists=in_array($id,array_column($group,'parcours_id'));
        if($op==='join'&&!$exists)$run('INSERT INTO irl32_composition(groupe_id,parcours_id,rang) VALUES(?,?,?)',$b,$id,$rank($group));
        elseif($op==='leave'&&$exists)$run('DELETE FROM irl32_composition WHERE groupe_id=? AND parcours_id=?',$b,$id);
        elseif($op==='moveChild')$move($group,'composition','groupe_id',$b,'parcours_id',$id);
        else throw new InvalidArgumentException();
        return $book;
    }
    if($op==='addStep'){
        $k=$new();$run('INSERT INTO irl32_etape(id,parcours_id,rang,titre) VALUES(?,?,?,?)',$k,$b,$rank($steps),$title(200));return 'step/'.$k;
    }
    must34(in_array($e,array_column($steps,'id')));
    if($op==='renameStep'){$run('UPDATE irl32_etape SET titre=? WHERE id=?',$title(200),$e);return $step;}
    if($op==='copyStep')return 'step/'.$cloneStep($e,$b,$rank($steps),$title(200));
    if($op==='deleteStep'){must34(($v['confirm']??null)===$e);$removeStep($e);return $book;}
    if($op==='moveStep'){$move($steps,'etape','parcours_id',$b,'id',$e);return $book;}
    $uses=$all('SELECT * FROM irl32_usage WHERE etape_id=? ORDER BY rang',$e);
    if($op==='moveUse'){$move($uses,'usage','etape_id',$e,'id',$id);return $step;}
    if($op==='removeUse'){
        must34(in_array($id,array_column($uses,'id'))&&($v['confirm']??null)===$id);
        $run('DELETE FROM irl32_exemple WHERE usage_id=?',$id);
        $run('DELETE FROM irl32_usage WHERE id=? AND etape_id=?',$id,$e);
        return $step;
    }
    if(in_array($op,['attach','need'],true)){
        $sense=$op==='attach';
        $field=$sense?'sens_id':'besoin_id';
        must34($id>0&&!in_array($id,array_column($uses,$field)));
        $u=$new();
        $run('INSERT INTO irl32_usage(id,etape_id,rang,sens_id,besoin_id) VALUES(?,?,?,?,?)',$u,$e,$rank($uses),$sense?$id:null,$sense?null:$id);
        $run('INSERT INTO irl32_exemple(usage_id,rang,phrase) VALUES(?,1,?)',$u,$title(2000));
        if($sense)$run('DELETE FROM irl32_exclusion_etape WHERE etape_id=? AND sens_id=?',$e,$id);
        return $step;
    }
    if($op==='rule'){
        $g=$v['group']??0;$r=$v['criterion']??'';must34(is_int($g)&&$g>0&&$g<=999);
        $value=$axis=$code=null;
        if($r==='BRANCHE'){
            $axis=title34($v['axis']??null,3);$code=title34($v['code']??null,48);
            must34(in_array($axis,['M01','M02','M03'],true));
        }elseif($r==='TERMINAISON')$value=$title(160);
        elseif($r==='GENRE'){$value=$title(1);must34(in_array($value,['M','F'],true));}
        else must34(in_array($r,['DOUBLE_GENRE','GENRES_DISTINCTS'],true));
        $run('INSERT INTO irl32_regle_etape VALUES(?,?,?,?,?,?,?)',$new(),$e,$g,$r,$value,$axis,$code);
    }elseif($op==='unrule')$run('DELETE FROM irl32_regle_etape WHERE etape_id=? AND id=?',$e,$id);
    elseif($op==='exclude')$run('INSERT INTO irl32_exclusion_etape VALUES(?,?)',$e,$id);
    elseif($op==='include')$run('DELETE FROM irl32_exclusion_etape WHERE etape_id=? AND sens_id=?',$e,$id);
    else throw new InvalidArgumentException();
    return $step;
}
class Linked34 extends RuntimeException {}
