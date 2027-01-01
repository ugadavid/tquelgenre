<?php
declare(strict_types=1);
class Conflict35 extends RuntimeException {}
function phrase60($value):string {
    if(!is_string($value)||str_contains($value,"\0"))throw new InvalidArgumentException();
    $s=preg_replace('/\A[\p{Z}\s]+|[\p{Z}\s]+\z/u','',$value);
    if($s===null||!preg_match('/\A[^\x00-\x1F]{1,150}\z/u',$s))throw new InvalidArgumentException();
    return $s;
}
function correct35(PDO $db,array $v):array {
    foreach(['id','rang'] as $k)if(!is_int($v[$k]??null)||$v[$k]<1)throw new InvalidArgumentException();
    if(!is_string($v['avant']??null)||!is_string($v['phrase']??null))throw new InvalidArgumentException();
    $phrase=phrase60($v['phrase']);

    $db->beginTransaction();
    try{
        $key=[$v['id'],$v['rang']];
        if(isset($v['revision'])&&!hash_equals(revision35($db,true),$v['revision']))throw new Conflict35();
        $lock=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
        $get=$db->prepare('SELECT phrase FROM irl32_exemple WHERE carte_id=? AND rang=?'.$lock);
        $get->execute($key);
        if($get->fetchColumn()!==$v['avant'])throw new Conflict35();
        $put=$db->prepare('UPDATE irl32_exemple SET phrase=? WHERE carte_id=? AND rang=?');
        $put->execute([$phrase,...$key]);
        $get->execute($key);
        if($get->fetchColumn()!==$phrase)throw new RuntimeException();
        $db->commit();
        return ['phrase'=>$phrase];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function read35(PDO $db,string $folder):array{
    $data=[];
    foreach([
        'books'=>'SELECT id,titre,groupe_id,rang FROM irl32_collection ORDER BY id',
        'groups'=>'SELECT id,titre FROM irl32_groupe ORDER BY titre,id',
        'steps'=>'SELECT id,titre,collection_id FROM irl32_etape ORDER BY rang',
        'uses'=>'SELECT id,etape_id,sens_id,image_id FROM irl32_carte ORDER BY rang',
        'examples'=>'SELECT carte_id,rang,phrase FROM irl32_exemple ORDER BY rang',
        'senses'=>'SELECT s.id,s.graphie_id,g.forme,s.definition,g.api,(s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id ORDER BY g.forme',
        'illustrations'=>'SELECT * FROM irl32_image ORDER BY id DESC',
        'cards'=>'SELECT carte_id,image_ref FROM irl32_v_carte',

        'selection'=>'SELECT etape_id,sens_id FROM irl32_v_carte ORDER BY etape_id,rang'
    ] as $key=>$sql)$data[$key]=$db->query($sql)->fetchAll(PDO::FETCH_ASSOC);
    $data['pool']=array_map(static fn($x)=>['carte_id'=>$x['carte_id'],'rang'=>$x['rang']],$data['examples']);
    $images=[];
    foreach($data['illustrations'] as $im)$images[$im['fichier']]=(int)$im['id'];
    return ['revision'=>revision35($db),'data'=>$data,'images'=>$images];
}
function revision35(PDO $db,bool $lock=false):string{
    $suffix=$lock&&$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
    $h=hash_init('sha256');
    foreach(['image'=>'id','collection'=>'id','groupe'=>'id','etape'=>'id','carte'=>'id','exemple'=>'carte_id,rang','graphie'=>'id','sens'=>'id'] as $t=>$sort){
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
    if(in_array($op,['createSense','editSense'],true))return lex35($v,$run,$one,$all,$insertId);
    $b=$v['book']??0;$e=$v['step']??0;$id=$v['target']??0;
    foreach([$b,$e,$id] as $i)must35(is_int($i)&&$i>=0);
    $title=fn($n)=>title35($v['title']??null,$n);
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
    $members=fn($g)=>$all('SELECT id,rang FROM irl32_collection WHERE groupe_id=? ORDER BY rang',$g);
    $groupExists=fn($g)=>(bool)$one('SELECT id FROM irl32_groupe WHERE id=?',$g);
    $assign=function($collection,$g)use($run,$one,$groupExists,$members,$rank){
        $old=$one('SELECT groupe_id FROM irl32_collection WHERE id=?',$collection);
        must35($old!==false && (!$g||$groupExists($g)));
        if((int)$old===$g)return;
        $run('UPDATE irl32_collection SET groupe_id=?,rang=? WHERE id=?',$g?:null,$g?$rank($members($g)):null,$collection);
    };
    if($op==='createGroup')return 'group/'.$insertId('INSERT INTO irl32_groupe(titre) VALUES(?)',$title(64));
    if(in_array($op,['renameGroup','deleteGroup','copyGroup','join','leave','moveChild'],true)){
        must35($groupExists($b));
        $rows=$members($b);
        if($op==='renameGroup')$run('UPDATE irl32_groupe SET titre=? WHERE id=?',$title(64),$b);
        if($op==='deleteGroup'){
            must35(($v['confirm']??null)===$b);
            $run('UPDATE irl32_collection SET groupe_id=NULL,rang=NULL WHERE groupe_id=?',$b);
            $run('DELETE FROM irl32_groupe WHERE id=?',$b);
            return 'books';
        }
        if($op==='copyGroup'){
            $dest=$insertId('INSERT INTO irl32_groupe(titre) VALUES(?)',$title(64));
            foreach($rows as $row){
                $src=(int)$row['id'];
                $path=apply35($db,['op'=>'copy','book'=>$src,'title'=>$one('SELECT titre FROM irl32_collection WHERE id=?',$src)]);
                $assign((int)substr($path,5),$dest);
            }
            return 'group/'.$dest;
        }
        if($op==='join'){
            must35($one('SELECT groupe_id FROM irl32_collection WHERE id=?',$id)===null);
            $assign($id,$b);
        }
        if($op==='leave'){
            must35(in_array($id,array_column($rows,'id')));
            $assign($id,0);
        }
        if($op==='moveChild')$move($rows,'collection','groupe_id',$b,'id',$id);
        return 'group/'.$b;
    }
    $insertBook=fn()=>$insertId('INSERT INTO irl32_collection(titre) VALUES(?)',$title(64));
    if($op==='create'){
        must35(($v['nature']??'P')==='P');
        $new=$insertBook();
        if(isset($v['target']))$assign($new,$id);
        return 'book/'.$new;
    }
    must35((bool)$one('SELECT id FROM irl32_collection WHERE id=?',$b));
    $book='book/'.$b;$step='step/'.$e;
    if($op==='assign'){must35(isset($v['target']));$assign($b,$id);return $book;}
    $steps=$all('SELECT * FROM irl32_etape WHERE collection_id=? ORDER BY rang',$b);
    if($op==='rename'){$run('UPDATE irl32_collection SET titre=? WHERE id=?',$title(64),$b);return $book;}
    $cloneStep=function($old,$bookId,$rank,$name)use($run,$all,$insertId){
        $k=$insertId('INSERT INTO irl32_etape(collection_id,rang,titre) VALUES(?,?,?)',$bookId,$rank,$name);
        foreach($all('SELECT * FROM irl32_carte WHERE etape_id=?',$old) as $u){
            $j=$insertId('INSERT INTO irl32_carte(etape_id,rang,sens_id,image_id) VALUES(?,?,?,?)',$k,$u['rang'],$u['sens_id'],$u['image_id']);
            foreach($all('SELECT rang,phrase FROM irl32_exemple WHERE carte_id=?',$u['id']) as $row){
                phrase60($row['phrase']);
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
        must35(($v['confirm']??null)===$b);
        if($one('SELECT groupe_id FROM irl32_collection WHERE id=?',$b))throw new Linked35();
        foreach($steps as $s)$removeStep($s['id']);
        $run('DELETE FROM irl32_collection WHERE id=?',$b);
        return 'books';
    }
    if($op==='addStep'){
        $k=$insertId('INSERT INTO irl32_etape(collection_id,rang,titre) VALUES(?,?,?)',$b,$rank($steps),$title(64));return 'step/'.$k;
    }
    must35(in_array($e,array_column($steps,'id')));
    if($op==='renameStep'){$run('UPDATE irl32_etape SET titre=? WHERE id=?',$title(64),$e);return $step;}
    if($op==='copyStep')return 'step/'.$cloneStep($e,$b,$rank($steps),$title(64));
    if($op==='deleteStep'){must35(($v['confirm']??null)===$e);$removeStep($e);return $book;}
    if($op==='moveStep'){$move($steps,'etape','collection_id',$b,'id',$e);return $book;}
    $uses=$all('SELECT * FROM irl32_carte WHERE etape_id=? ORDER BY rang',$e);
    if($op==='moveUse'){$move($uses,'carte','etape_id',$e,'id',$id);return $step;}
    if($op==='removeUse'){
        must35(in_array($id,array_column($uses,'id'))&&($v['confirm']??null)===$id);
        $run('DELETE FROM irl32_exemple WHERE carte_id=?',$id);
        $run('DELETE FROM irl32_carte WHERE id=? AND etape_id=?',$id,$e);
        return $step;
    }
    if($op==='attach'){
        $field='sens_id';
        must35($id>0&&!in_array($id,array_column($uses,$field)));
        $u=$insertId('INSERT INTO irl32_carte(etape_id,rang,sens_id) VALUES(?,?,?)',$e,$rank($uses),$id);
        $run('INSERT INTO irl32_exemple(carte_id,rang,phrase) VALUES(?,1,?)',$u,phrase60($v['title']??null));
        return $step;
    }
    throw new InvalidArgumentException();
}
class Linked35 extends RuntimeException {}
class LexError35 extends RuntimeException {}
function lexCheck35($condition,string $message):void{
    if(!$condition)throw new LexError35($message);
}
function lex35($v,$run,$one,$all,$insertId):string{
    $op=$v['op'];
    $id=$v['sense']??0; $edit=$op==='editSense';
    must35(is_int($id)&&($edit?$id>0:$id===0));
    {
        $forme=title35($v['forme']??null,40);
        $def=title35($v['definition']??null,150);
        $api=trim($v['api']??'');
        if($api!=='')$api=title35($api,64);
        $code=$v['genres']??'';
        must35(in_array($code,['M','F','MF','FM'],true));
        $genre=match($code){'M'=>0,'F'=>1,'MF','FM'=>null};
        $old=$edit?$all('SELECT * FROM irl32_sens WHERE id=?',$id):[];
        if($edit)must35(count($old)===1);
        $graph=$one('SELECT id FROM irl32_graphie WHERE forme=?',$forme);
        if(!$graph){
            $graph=$insertId('INSERT INTO irl32_graphie(forme) VALUES(?)',$forme);
        }elseif(!$edit||(int)$old[0]['graphie_id']!==(int)$graph){
            lexCheck35(!$one('SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=?',$graph)||($v['distinct']??false)===true,'Une fiche existe déjà pour ce mot. Vérifie le sens séparément.');
        }
        lexCheck35(!$one('SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=? AND definition=? AND id<>?',$graph,$def,$id),'Cette graphie possède déjà un sens avec la même définition.');
        $same=$edit&&(int)$old[0]["graphie_id"]===(int)$graph;
        if($edit&&$old[0]["audio_id"]!==null){
            $before=$old[0]['genre']===null?null:(int)$old[0]['genre'];
            lexCheck35($same&&$before===$genre,"Détache le son dans le Studio avant de changer la graphie ou le genre.");
        }
        $stored=$one('SELECT api FROM irl32_graphie WHERE id=?',$graph);
        if($same||!$stored){
            if($same||$api!=='')$run('UPDATE irl32_graphie SET api=? WHERE id=?',$api===''?null:$api,$graph);
        }elseif($api!==''){
            lexCheck35($stored===$api,'Cette graphie possède déjà une transcription. Vérifie la fiche existante.');
        }
        if($edit){
            $run('UPDATE irl32_sens SET graphie_id=?,definition=?,genre=? WHERE id=?',$graph,$def,$genre,$id);
        }else{
            $id=$insertId('INSERT INTO irl32_sens(graphie_id,definition,genre) VALUES(?,?,?)',$graph,$def,$genre);
        }
    }
    return 'sense/'.$id;
}
