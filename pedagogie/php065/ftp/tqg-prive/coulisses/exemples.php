<?php
declare(strict_types=1);

class ConflitExemple extends RuntimeException {}

function validerPhrase($value):string {
    if(!is_string($value)||str_contains($value,"\0"))throw new InvalidArgumentException();
    $s=preg_replace('/\A[\p{Z}\s]+|[\p{Z}\s]+\z/u','',$value);
    if($s===null||!preg_match('/\A[^\x00-\x1F]{1,150}\z/u',$s))throw new InvalidArgumentException();
    return $s;
}

function corrigerExemple(PDO $db,array $v):array {
    foreach(['id','rang'] as $k)if(!is_int($v[$k]??null)||$v[$k]<1)throw new InvalidArgumentException();
    if(!is_string($v['avant']??null)||!is_string($v['phrase']??null))throw new InvalidArgumentException();
    $phrase=validerPhrase($v['phrase']);

    $db->beginTransaction();
    try{
        $key=[$v['id'],$v['rang']];
        $lock=$db->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql'?' FOR UPDATE':'';
        $get=$db->prepare('SELECT phrase FROM irl32_exemple WHERE carte_id=? AND rang=?'.$lock);
        $get->execute($key);
        if($get->fetchColumn()!==$v['avant'])throw new ConflitExemple();
        $put=$db->prepare('UPDATE irl32_exemple SET phrase=? WHERE carte_id=? AND rang=?');
        $put->execute([$phrase,...$key]);
        $get->execute($key);
        if($get->fetchColumn()!==$phrase)throw new RuntimeException();
        $db->commit();
        return ['phrase'=>$phrase];
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
}
