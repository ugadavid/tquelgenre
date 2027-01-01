<?php
declare(strict_types=1);

class CollectionRattachee extends RuntimeException {}

function lireBibliotheque(PDO $db,bool $extra=false):array{
    $data=[];
    $fields=$extra?',s.favori,s.note,s.relecture':'';
    foreach([
        'books'=>'SELECT id,titre,groupe_id,rang FROM irl32_collection ORDER BY id',
        'groups'=>'SELECT id,titre FROM irl32_groupe ORDER BY titre,id',
        'steps'=>'SELECT id,titre,collection_id FROM irl32_etape ORDER BY rang',
        'uses'=>'SELECT id,etape_id,sens_id,image_id FROM irl32_carte ORDER BY rang',
        'examples'=>'SELECT carte_id,rang,phrase FROM irl32_exemple ORDER BY rang',
        'senses'=>'SELECT s.id,s.graphie_id,g.forme,s.definition,g.api,(s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f'.$fields.' FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id ORDER BY g.forme',
        'illustrations'=>'SELECT * FROM irl32_image ORDER BY id DESC',
        'cards'=>'SELECT carte_id,image_ref FROM irl32_v_carte',

        'selection'=>'SELECT etape_id,sens_id FROM irl32_v_carte ORDER BY etape_id,rang'
    ] as $key=>$sql)$data[$key]=$db->query($sql)->fetchAll(PDO::FETCH_ASSOC);
    $data['pool']=array_map(static fn($x)=>['carte_id'=>$x['carte_id'],'rang'=>$x['rang']],$data['examples']);
    $images=[];
    foreach($data['illustrations'] as $im)$images[$im['fichier']]=(int)$im['id'];
    return ['data'=>$data,'images'=>$images];
}

function enregistrerBibliotheque(PDO $db,array $v):array{
    $db->beginTransaction();
    try{
        $dest=appliquerCommande($db,$v);
        $db->commit();
        return ['dest'=>$dest];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}

function appliquerCommande(PDO $db,array $v):string{
    $op=$v['op']??'';
    if(in_array($op,['createSense','editSense'],true))return modifierSens($db,$v);
    [$run,$one,$all,$insertId]=requetes($db);

    $b=$v['book']??0;$e=$v['step']??0;$id=$v['target']??0;
    foreach([$b,$e,$id] as $i)exiger(is_int($i)&&$i>=0);
    $title=fn($n)=>validerTitre($v['title']??null,$n);
    $rank=fn($rows)=>1+max(array_merge([0],array_column($rows,'rang')));
    $move=function($rows,$table,$parent,$parentId,$key,$k)use($v,$run,$rank){
        $i=array_search($k,array_map('intval',array_column($rows,$key)),true);
        $delta=$v['delta']??0;
        exiger($i!==false&&in_array($delta,[-1,1],true)&&isset($rows[$i+$delta]));
        $other=$rows[$i+$delta];
        $sql="UPDATE irl32_$table SET rang=? WHERE $parent=? AND $key=?";
        $run($sql,$rank($rows),$parentId,$k);
        $run($sql,$rows[$i]['rang'],$parentId,$other[$key]);
        $run($sql,$other['rang'],$parentId,$k);
    };
    $members=fn($g)=>$all('SELECT id,rang FROM irl32_collection WHERE groupe_id=? ORDER BY rang',$g);
    $groupExists=fn($g)=>(bool)$one('SELECT id FROM irl32_groupe WHERE id=?',$g);
    $assign=function($collection,$g)use($run,$one,$groupExists,$members,$rank){
        $old=$one('SELECT groupe_id FROM irl32_collection WHERE id=?',$collection);
        exiger($old!==false && (!$g||$groupExists($g)));
        if((int)$old===$g)return;
        $run('UPDATE irl32_collection SET groupe_id=?,rang=? WHERE id=?',$g?:null,$g?$rank($members($g)):null,$collection);
    };
    if($op==='createGroup')return 'group/'.$insertId('INSERT INTO irl32_groupe(titre) VALUES(?)',$title(64));
    if(in_array($op,['renameGroup','deleteGroup','copyGroup','join','leave','moveChild'],true)){
        exiger($groupExists($b));
        $rows=$members($b);
        if($op==='renameGroup')$run('UPDATE irl32_groupe SET titre=? WHERE id=?',$title(64),$b);
        if($op==='deleteGroup'){
            exiger(($v['confirm']??null)===$b);
            $run('UPDATE irl32_collection SET groupe_id=NULL,rang=NULL WHERE groupe_id=?',$b);
            $run('DELETE FROM irl32_groupe WHERE id=?',$b);
            return 'books';
        }
        if($op==='copyGroup'){
            $dest=$insertId('INSERT INTO irl32_groupe(titre) VALUES(?)',$title(64));
            foreach($rows as $row){
                $src=(int)$row['id'];
                $path=appliquerCommande($db,['op'=>'copy','book'=>$src,'title'=>$one('SELECT titre FROM irl32_collection WHERE id=?',$src)]);
                $assign((int)substr($path,5),$dest);
            }
            return 'group/'.$dest;
        }
        if($op==='join'){
            exiger($one('SELECT groupe_id FROM irl32_collection WHERE id=?',$id)===null);
            $assign($id,$b);
        }
        if($op==='leave'){
            exiger(in_array($id,array_column($rows,'id')));
            $assign($id,0);
        }
        if($op==='moveChild')$move($rows,'collection','groupe_id',$b,'id',$id);
        return 'group/'.$b;
    }
    $insertBook=fn()=>$insertId('INSERT INTO irl32_collection(titre) VALUES(?)',$title(64));
    if($op==='create'){
        exiger(($v['nature']??'P')==='P');
        $new=$insertBook();
        if(isset($v['target']))$assign($new,$id);
        return 'book/'.$new;
    }
    exiger((bool)$one('SELECT id FROM irl32_collection WHERE id=?',$b));
    $book='book/'.$b;$step='step/'.$e;
    if($op==='assign'){exiger(isset($v['target']));$assign($b,$id);return $book;}
    $steps=$all('SELECT * FROM irl32_etape WHERE collection_id=? ORDER BY rang',$b);
    if($op==='rename'){$run('UPDATE irl32_collection SET titre=? WHERE id=?',$title(64),$b);return $book;}
    $cloneStep=function($old,$bookId,$rank,$name)use($run,$all,$insertId){
        $k=$insertId('INSERT INTO irl32_etape(collection_id,rang,titre) VALUES(?,?,?)',$bookId,$rank,$name);
        foreach($all('SELECT * FROM irl32_carte WHERE etape_id=?',$old) as $u){
            $j=$insertId('INSERT INTO irl32_carte(etape_id,rang,sens_id,image_id) VALUES(?,?,?,?)',$k,$u['rang'],$u['sens_id'],$u['image_id']);
            foreach($all('SELECT rang,phrase FROM irl32_exemple WHERE carte_id=?',$u['id']) as $row){
                validerPhrase($row['phrase']);
                $run('INSERT INTO irl32_exemple(carte_id,rang,phrase) VALUES(?,?,?)',$j,$row['rang'],$row['phrase']);
            }
        }
        return $k;
    };
    if($op==='copy'){
        $k=$insertBook();
        foreach($steps as $s)$cloneStep($s['id'],$k,$s['rang'],$s['titre']);
        return 'book/'.$k;
    }
    $removeStep=function($s)use($run){
        $run('DELETE FROM irl32_exemple WHERE carte_id IN (SELECT id FROM irl32_carte WHERE etape_id=?)',$s);
        $run('DELETE FROM irl32_carte WHERE etape_id=?',$s);
        $run('DELETE FROM irl32_etape WHERE id=?',$s);
    };
    if($op==='delete'){
        exiger(($v['confirm']??null)===$b);
        if($one('SELECT groupe_id FROM irl32_collection WHERE id=?',$b))throw new CollectionRattachee();
        foreach($steps as $s)$removeStep($s['id']);
        $run('DELETE FROM irl32_collection WHERE id=?',$b);
        return 'books';
    }
    if($op==='addStep'){
        $k=$insertId('INSERT INTO irl32_etape(collection_id,rang,titre) VALUES(?,?,?)',$b,$rank($steps),$title(64));return 'step/'.$k;
    }
    exiger(in_array($e,array_column($steps,'id')));
    if($op==='renameStep'){$run('UPDATE irl32_etape SET titre=? WHERE id=?',$title(64),$e);return $step;}
    if($op==='copyStep')return 'step/'.$cloneStep($e,$b,$rank($steps),$title(64));
    if($op==='deleteStep'){exiger(($v['confirm']??null)===$e);$removeStep($e);return $book;}
    if($op==='moveStep'){$move($steps,'etape','collection_id',$b,'id',$e);return $book;}
    $uses=$all('SELECT * FROM irl32_carte WHERE etape_id=? ORDER BY rang',$e);
    if($op==='moveUse'){$move($uses,'carte','etape_id',$e,'id',$id);return $step;}
    if($op==='removeUse'){
        exiger(in_array($id,array_column($uses,'id'))&&($v['confirm']??null)===$id);
        $run('DELETE FROM irl32_exemple WHERE carte_id=?',$id);
        $run('DELETE FROM irl32_carte WHERE id=? AND etape_id=?',$id,$e);
        return $step;
    }
    if($op==='attach'){
        $field='sens_id';
        exiger($id>0&&!in_array($id,array_column($uses,$field)));
        $u=$insertId('INSERT INTO irl32_carte(etape_id,rang,sens_id) VALUES(?,?,?)',$e,$rank($uses),$id);
        $run('INSERT INTO irl32_exemple(carte_id,rang,phrase) VALUES(?,1,?)',$u,validerPhrase($v['title']??null));
        return $step;
    }
    throw new InvalidArgumentException();
}
