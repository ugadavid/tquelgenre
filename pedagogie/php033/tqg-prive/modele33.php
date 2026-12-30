<?php
declare(strict_types=1);
class Conflict33 extends RuntimeException {}
function correct33(PDO $db,array $v):array {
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
        if($get->fetchColumn()!==$v['avant'])throw new Conflict33();
        $put=$db->prepare('UPDATE irl32_exemple SET phrase=? WHERE usage_id=? AND rang=?');
        $put->execute([$phrase,...$key]);
        $get->execute($key);
        if($get->fetchColumn()!==$phrase)throw new RuntimeException();
        $db->commit();
        return ['phrase'=>$phrase];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
function read33(PDO $db,string $folder):array{
    $data=[];
    foreach([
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
    return ['data'=>$data,'images'=>$images];
}
