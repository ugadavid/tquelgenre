<?php
declare(strict_types=1);

function exiger(bool $ok):void{if(!$ok)throw new InvalidArgumentException();}

function validerTitre($s,int $max):string{
    exiger(is_string($s));$s=trim($s);
    exiger((bool)preg_match('/\S/u',$s)&&(bool)preg_match('/\A[^\x00-\x1F]{1,'.$max.'}\z/u',$s));
    return $s;
}

function verifierSaisie($condition,string $message):void{
    if(!$condition)throw new ErreurSaisie($message);
}

class ErreurSaisie extends RuntimeException {}

function executerRequete(PDO $db,string $sql,...$params):PDOStatement{
 $stmt=$db->prepare($sql);$stmt->execute($params);return $stmt;
}

function validerTexte($s,int $n):string{
 exiger(is_string($s)&&preg_match('/\A[^\x00]{0,'.$n.'}\z/u',$s));return trim($s);
}

function requetes(PDO $db):array{
    $run=fn($sql,...$args)=>executerRequete($db,$sql,...$args);
    $all=fn($sql,...$args)=>$run($sql,...$args)->fetchAll(PDO::FETCH_ASSOC);
    $one=fn($sql,...$args)=>$run($sql,...$args)->fetchColumn();
    $insertId=function(string $sql,...$args)use($run,$db):int{
        $run($sql,...$args);
        $id=(int)$db->lastInsertId();
        if($id<1)throw new RuntimeException('Identifiant absent');
        return $id;
    };
    return [$run,$one,$all,$insertId];
}
