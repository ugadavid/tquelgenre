<?php
declare(strict_types=1);
class Conflict35 extends RuntimeException {}
function correct35(PDO $db,array $v):array {
    foreach(['id','rang'] as $k)if(!is_int($v[$k]??null)||$v[$k]<1)throw new InvalidArgumentException();
    if(!is_string($v['avant']??null)||!is_string($v['phrase']??null))throw new InvalidArgumentException();
    $phrase=trim($v['phrase']);
    if(!preg_match('/\S/u',$phrase)||!preg_match('/\A[^\x00]{1,2000}\z/u',$phrase))throw new InvalidArgumentException();
    $db->beginTransaction();
    try{
        $key=[$v['id'],$v['rang']];
        if(isset($v['revision'])&&!hash_equals(revision35($db,true),$v['revision']))throw new Conflict35();
        $lock=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
        $get=$db->prepare('SELECT phrase FROM irl32_exemple WHERE usage_id=? AND rang=?'.$lock);
        $get->execute($key);
        if($get->fetchColumn()!==$v['avant'])throw new Conflict35();
        if(array_key_exists('illustrated',$v)){
            $g=$v['illustrated'];
            must35(in_array($g,[null,'M','F'],true));
            if($g!==null){
                $allowed=$db->prepare('SELECT COUNT(*) FROM irl32_usage u JOIN irl32_sens_genre g ON u.sens_id=g.sens_id WHERE u.id=? AND g.genre=?');
                $allowed->execute([$v['id'],$g]);
                must35((bool)$allowed->fetchColumn());
            }
            $put=$db->prepare('UPDATE irl32_exemple SET phrase=?,genre_illustre=? WHERE usage_id=? AND rang=?');
            $put->execute([$phrase,$g,...$key]);
        }else{
            $put=$db->prepare('UPDATE irl32_exemple SET phrase=? WHERE usage_id=? AND rang=?');
            $put->execute([$phrase,...$key]);
        }
        $get->execute($key);
        if($get->fetchColumn()!==$phrase)throw new RuntimeException();
        $db->commit();
        return ['phrase'=>$phrase];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function read35(PDO $db,string $folder):array{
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
    $data['definitions']=array_values(array_map(fn($id,$row)=>['id'=>$id]+$row,array_keys(definitions35()),definitions35()));
    return ['revision'=>revision35($db),'data'=>$data,'images'=>$images];
}

function revision35(PDO $db,bool $lock=false):string{
    $suffix=$lock&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
    $h=hash_init('sha256');
    foreach(['collection'=>'id','composition'=>'groupe_id,rang','etape'=>'id','usage'=>'id','exemple'=>'usage_id,rang','regle_etape'=>'id','exclusion_etape'=>'etape_id,sens_id','collection_noeud'=>'collection_id,axe,code','graphie'=>'id','prononciation'=>'id','sens'=>'id','sens_genre'=>'sens_id,genre','besoin'=>'id','besoin_genre'=>'besoin_id,genre'] as $t=>$sort){
        $q=$db->query("SELECT * FROM irl32_$t ORDER BY $sort".$suffix);
        while($row=$q->fetch(PDO::FETCH_NUM))hash_update($h,json_encode($row,JSON_THROW_ON_ERROR)."\n");
    }
    return hash_final($h);
}
function must35(bool $ok):void{if(!$ok)throw new InvalidArgumentException();}
function title35($s,int $max):string{
    must35(is_string($s));$s=trim($s);
    must35((bool)preg_match('/\S/u',$s)&&(bool)preg_match('/\A[^\x00-\x1F]{1,'.$max.'}\z/u',$s));
    return $s;
}
function write35(PDO $db,array $v):array{
    $db->beginTransaction();
    try{
        $rev=revision35($db,true);
        if(($v['revision']??null)!==$rev)throw new Conflict35();
        $dest=apply35($db,$v);
        $after=revision35($db);
        $db->commit();
        return ['dest'=>$dest,'revision'=>$after];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function apply35(PDO $db,array $v):string{
    $run=function($sql,...$args)use($db){$q=$db->prepare($sql);$q->execute($args);return $q;};
    $all=fn($sql,...$args)=>$run($sql,...$args)->fetchAll(PDO::FETCH_ASSOC);
    $one=fn($sql,...$args)=>$run($sql,...$args)->fetchColumn();
    $insertId=function(string $sql,...$args)use($run,$db):int{
        $run($sql,...$args);
        $id=(int)$db->lastInsertId();
        if($id<1)throw new RuntimeException('Identifiant absent');
        return $id;
    };
    $op=$v['op']??'';
    if(in_array($op,['createSense','editSense','resolve','link','batch'],true))return lex35($v,$run,$one,$all,$insertId);
    $b=$v['book']??0;$e=$v['step']??0;$id=$v['target']??0;
    foreach([$b,$e,$id] as $i)must35(is_int($i)&&$i>=0);
    $title=fn($n)=>title35($v['title']??null,$n);
    $insertBook=function($nature)use($run,$insertId,$title){
        $k=$insertId('INSERT INTO irl32_collection(titre,nature) VALUES(?,?)',$title(220),$nature);return $k;
    };
    if($op==='create'){
        must35(in_array($v['nature']??null,['P','G'],true));
        return 'book/'.$insertBook($v['nature']);
    }
    $nature=$one('SELECT nature FROM irl32_collection WHERE id=?',$b);
    must35((bool)$nature);
    $book='book/'.$b;$step='step/'.$e;
    $steps=$all('SELECT * FROM irl32_etape WHERE parcours_id=? ORDER BY rang',$b);
    $group=$all('SELECT * FROM irl32_composition WHERE groupe_id=? ORDER BY rang',$b);
    if($op==='rename'){$run('UPDATE irl32_collection SET titre=? WHERE id=?',$title(220),$b);return $book;}
    $cloneStep=function($old,$bookId,$rank,$name)use($run,$all,$insertId){
        $k=$insertId('INSERT INTO irl32_etape(parcours_id,rang,titre) VALUES(?,?,?)',$bookId,$rank,$name);
        foreach($all('SELECT * FROM irl32_usage WHERE etape_id=?',$old) as $u){
            $j=$insertId('INSERT INTO irl32_usage(etape_id,rang,sens_id,besoin_id,image_ref,texte_alt) VALUES(?,?,?,?,?,?)',$k,$u['rang'],$u['sens_id'],$u['besoin_id'],$u['image_ref'],$u['texte_alt']);
            $run('INSERT INTO irl32_exemple SELECT ?,rang,phrase,genre_illustre FROM irl32_exemple WHERE usage_id=?',$j,$u['id']);
        }
        foreach($all('SELECT * FROM irl32_regle_etape WHERE etape_id=?',$old) as $r)
            $run('INSERT INTO irl32_regle_etape(etape_id,groupe,critere,valeur,axe,code) VALUES(?,?,?,?,?,?)',$k,$r['groupe'],$r['critere'],$r['valeur'],$r['axe'],$r['code']);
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
        must35(($v['confirm']??null)===$b);
        if($one('SELECT COUNT(*) FROM irl32_composition WHERE parcours_id=?',$b))throw new Linked35();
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
        must35($i!==false&&in_array($delta,[-1,1],true)&&isset($rows[$i+$delta]));
        $other=$rows[$i+$delta];
        $sql="UPDATE irl32_$table SET rang=? WHERE $parent=? AND $key=?";
        $run($sql,$rank($rows),$parentId,$k);
        $run($sql,$rows[$i]['rang'],$parentId,$other[$key]);
        $run($sql,$other['rang'],$parentId,$k);
    };
    if($nature==='G'){
        must35($one('SELECT nature FROM irl32_collection WHERE id=?',$id)==='P');
        $exists=in_array($id,array_column($group,'parcours_id'));
        if($op==='join'&&!$exists)$run('INSERT INTO irl32_composition(groupe_id,parcours_id,rang) VALUES(?,?,?)',$b,$id,$rank($group));
        elseif($op==='leave'&&$exists)$run('DELETE FROM irl32_composition WHERE groupe_id=? AND parcours_id=?',$b,$id);
        elseif($op==='moveChild')$move($group,'composition','groupe_id',$b,'parcours_id',$id);
        else throw new InvalidArgumentException();
        return $book;
    }
    if($op==='addStep'){
        $k=$insertId('INSERT INTO irl32_etape(parcours_id,rang,titre) VALUES(?,?,?)',$b,$rank($steps),$title(200));return 'step/'.$k;
    }
    must35(in_array($e,array_column($steps,'id')));
    if($op==='renameStep'){$run('UPDATE irl32_etape SET titre=? WHERE id=?',$title(200),$e);return $step;}
    if($op==='copyStep')return 'step/'.$cloneStep($e,$b,$rank($steps),$title(200));
    if($op==='deleteStep'){must35(($v['confirm']??null)===$e);$removeStep($e);return $book;}
    if($op==='moveStep'){$move($steps,'etape','parcours_id',$b,'id',$e);return $book;}
    $uses=$all('SELECT * FROM irl32_usage WHERE etape_id=? ORDER BY rang',$e);
    if($op==='moveUse'){$move($uses,'usage','etape_id',$e,'id',$id);return $step;}
    if($op==='removeUse'){
        must35(in_array($id,array_column($uses,'id'))&&($v['confirm']??null)===$id);
        $run('DELETE FROM irl32_exemple WHERE usage_id=?',$id);
        $run('DELETE FROM irl32_usage WHERE id=? AND etape_id=?',$id,$e);
        return $step;
    }
    if(in_array($op,['attach','need'],true)){
        $sense=$op==='attach';
        $field=$sense?'sens_id':'besoin_id';
        must35($id>0&&!in_array($id,array_column($uses,$field)));
        $u=$insertId('INSERT INTO irl32_usage(etape_id,rang,sens_id,besoin_id) VALUES(?,?,?,?)',$e,$rank($uses),$sense?$id:null,$sense?null:$id);
        $run('INSERT INTO irl32_exemple(usage_id,rang,phrase) VALUES(?,1,?)',$u,$title(2000));
        if($sense)$run('DELETE FROM irl32_exclusion_etape WHERE etape_id=? AND sens_id=?',$e,$id);
        return $step;
    }
    if($op==='rule'){
        $g=$v['group']??0;$r=$v['criterion']??'';must35(is_int($g)&&$g>0&&$g<=999);
        $value=$axis=$code=null;
        if($r==='BRANCHE'){
            $axis=title35($v['axis']??null,3);$code=title35($v['code']??null,48);
            must35(in_array($axis,['M01','M02','M03'],true));
        }elseif($r==='TERMINAISON')$value=$title(160);
        elseif($r==='GENRE'){$value=$title(1);must35(in_array($value,['M','F'],true));}
        else must35(in_array($r,['DOUBLE_GENRE','GENRES_DISTINCTS'],true));
        $run('INSERT INTO irl32_regle_etape(etape_id,groupe,critere,valeur,axe,code) VALUES(?,?,?,?,?,?)',$e,$g,$r,$value,$axis,$code);
    }elseif($op==='unrule')$run('DELETE FROM irl32_regle_etape WHERE etape_id=? AND id=?',$e,$id);
    elseif($op==='exclude')$run('INSERT INTO irl32_exclusion_etape VALUES(?,?)',$e,$id);
    elseif($op==='include')$run('DELETE FROM irl32_exclusion_etape WHERE etape_id=? AND sens_id=?',$e,$id);
    else throw new InvalidArgumentException();
    return $step;
}
class Linked35 extends RuntimeException {}

class LexError35 extends RuntimeException {}
function lexCheck35($condition,string $message):void{
    if(!$condition)throw new LexError35($message);
}
function definitions35():array{
    return json_decode(file_get_contents(__DIR__.'/definitions35.json'),true,8,JSON_THROW_ON_ERROR);
}
function lex35($v,$run,$one,$all,$insertId):string{
    $op=$v['op'];
    if($op==='batch'){
        $rows=$v['rows']??null;
        must35(is_array($rows)&&array_is_list($rows)&&count($rows)>0&&count($rows)<=77);
        $lib=definitions35();
        foreach($rows as $id){
            must35(is_int($id)&&isset($lib[$id]));
            $entry=$lib[$id];
            lexCheck35($one('SELECT forme FROM irl32_besoin WHERE id=?',$id)===$entry['forme'],'Le besoin a changé. Actualise la liste.');
            $entry['libelle']=$entry['definition'];
            lex35(['op'=>'resolve','need'=>$id]+$entry,$run,$one,$all,$insertId);
        }
        return 'needs';
    }
    $need=$v['need']??0;$id=$v['sense']??0;
    must35(is_int($need)&&is_int($id));
    $link=$op==='link';$edit=$op==='editSense';
    must35(($op==='resolve'||$link)?$need>0:$need===0);
    must35(($link||$edit)?$id>0:$id===0);
    if($need){
        $word=$one('SELECT forme FROM irl32_besoin WHERE id=?',$need);
        lexCheck35($word&&$one('SELECT COUNT(*) FROM irl32_usage WHERE besoin_id=?',$need),'Besoin déjà traité ou retiré.');
        $expected=array_column($all('SELECT genre FROM irl32_besoin_genre WHERE besoin_id=?',$need),'genre');
    }
    if($link){
        $g=$one('SELECT g.forme FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id WHERE s.id=?',$id);
        lexCheck35($g===$word,'Vérifie la graphie du sens choisi.');
        $genres=array_column($all('SELECT genre FROM irl32_sens_genre WHERE sens_id=?',$id),'genre');
        lexCheck35(!array_diff($expected,$genres)&&$genres,'Genres incompatibles.');
        lexCheck35(!$one('SELECT COUNT(*) FROM irl32_usage a JOIN irl32_usage b ON b.etape_id=a.etape_id WHERE a.besoin_id=? AND b.sens_id=?',$need,$id),'Ce sens existe déjà dans une des étapes concernées.');
    }else{
        $forme=title35($v['forme']??null,160);
        $lib=title35($v['libelle']??null,180);
        $def=$v['definition']??'';
        must35(is_string($def)&&preg_match('/\A[^\x00]{0,2000}\z/u',$def));
        $def=trim($def)===''?$lib:trim($def);
        $api=trim($v['api']??'');
        if($api!=='')$api=title35($api,200);
        $code=$v['genres']??'';
        must35(in_array($code,['M','F','MF','FM'],true));
        $genres=str_split($code);
        if($need)lexCheck35($forme===$word&&!array_diff($expected,$genres),'Conserve la graphie et les genres proposés pour ce besoin.');
        $old=$edit?$all('SELECT * FROM irl32_sens WHERE id=?',$id):[];
        if($edit)must35(count($old)===1);
        $graph=$one('SELECT id FROM irl32_graphie WHERE forme=?',$forme);
        if(!$graph){
            $graph=$insertId('INSERT INTO irl32_graphie(forme) VALUES(?)',$forme);
        }elseif(!$edit||(int)$old[0]['graphie_id']!==(int)$graph){
            lexCheck35(!$one('SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=?',$graph)||($v['distinct']??false)===true,'Une fiche existe déjà pour ce mot. Vérifie le sens séparément.');
        }
        lexCheck35(!$one('SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=? AND libelle=? AND id<>?',$graph,$lib,$id),'Cette graphie possède déjà un sens avec le même libellé.');
        $pron=null;
        if($api!==''){
            $pron=$one('SELECT id FROM irl32_prononciation WHERE graphie_id=? AND api=? ORDER BY id LIMIT 1',$graph,$api);
            if(!$pron){$pron=$insertId('INSERT INTO irl32_prononciation(graphie_id,api) VALUES(?,?)',$graph,$api);}
        }
        if($edit){
            foreach($all('SELECT DISTINCT x.genre_illustre FROM irl32_exemple x JOIN irl32_usage u ON u.id=x.usage_id WHERE u.sens_id=? AND x.genre_illustre IS NOT NULL',$id) as $x)
                lexCheck35(in_array($x['genre_illustre'],$genres,true),'Corrige d’abord les exemples annotés avec le genre à retirer.');
            $run('UPDATE irl32_sens SET graphie_id=?,libelle=?,definition=?,prononciation_id=? WHERE id=?',$graph,$lib,$def,$pron,$id);
            $run('DELETE FROM irl32_sens_genre WHERE sens_id=?',$id);
        }else{
            $id=$insertId('INSERT INTO irl32_sens(graphie_id,libelle,definition,prononciation_id) VALUES(?,?,?,?)',$graph,$lib,$def,$pron);
        }
        foreach($genres as $g)$run('INSERT INTO irl32_sens_genre VALUES(?,?)',$id,$g);
    }
    if($need){
        lexCheck35(!$one('SELECT COUNT(*) FROM irl32_usage u JOIN irl32_exclusion_etape x ON u.etape_id=x.etape_id WHERE u.besoin_id=? AND x.sens_id=?',$need,$id),'Sens exclu dans une étape. Vérifie les exclusions.');
        $run('UPDATE irl32_usage SET sens_id=?,besoin_id=NULL WHERE besoin_id=?',$id,$need);
        $run('DELETE FROM irl32_besoin_genre WHERE besoin_id=?',$need);
        $run('DELETE FROM irl32_besoin WHERE id=?',$need);
    }
    return 'sense/'.$id;
}

