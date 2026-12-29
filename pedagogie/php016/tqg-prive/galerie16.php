<?php
declare(strict_types=1);
// TQG-PED-016 · images privées, sans autorisation de diffusion.
final class ErreurImage extends RuntimeException {}
function check16(bool $ok,string $why,int $code=422):void {
    if(!$ok)throw new ErreurImage($why,$code);
}
function q16(PDO $db,string $sql,array $args=[]):PDOStatement {
    $q=$db->prepare($sql);$q->execute($args);return $q;
}
function text16(mixed $v,int $max):string {
    check16(is_string($v)&&trim($v)!==''&&preg_match('//u',$v)===1&&strlen($v)<=$max,'Vérifie le texte alternatif et le crédit.');
    return trim($v);
}
// PNG statique du canvas uniquement. Reconstruction sans blocs de métadonnées.
function png16(string $raw):array {
    $sig="\x89PNG\r\n\x1a\n";
    check16(strlen($raw)<=6000000&&str_starts_with($raw,$sig),'PNG attendu.');
    $pos=8;$compressed='';$end=false;$head='';
    while($pos+12<=strlen($raw)){
        $n=unpack('N',substr($raw,$pos,4))[1];
        $tag=substr($raw,$pos+4,4);
        check16($n<=strlen($raw)-$pos-12,'Bloc PNG incomplet.');
        $data=substr($raw,$pos+8,$n);
        check16(hash('crc32b',$tag.$data,true)===substr($raw,$pos+8+$n,4),'PNG endommagé.');
        if($pos===8){
            check16($tag==='IHDR'&&$n===13,'Entête PNG incorrect.');
            $head=$data;
        }elseif($tag==='IDAT')$compressed.=$data;
        elseif($tag==='IEND'&&$n===0){$end=true;break;}
        else check16(in_array($tag,['sRGB','gAMA','cHRM','pHYs','iCCP','cICP'],true),'Format PNG non pris en charge.');
        $pos+=12+$n;
    }
    check16($end&&$compressed!==''&&$pos+12===strlen($raw),'Image incomplète.');
    [$w,$h]=array_values(unpack('N2',$head));
    $color=ord($head[9]);
    check16(min($w,$h)>0&&max($w,$h)<=1536&&ord($head[8])===8&&in_array($color,[2,6],true)&&substr($head,10)==="\0\0\0",'PNG RVB 8 bits attendu, 1536 px maximum.');
    $stride=1+$w*($color===6?4:3);
    $pixels=@gzuncompress($compressed,$stride*$h);
    check16(is_string($pixels)&&strlen($pixels)===$stride*$h,'Pixels PNG invalides.');
    for($i=0;$i<$h;$i++)check16(ord($pixels[$i*$stride])<=4,'Filtre PNG invalide.');
    $chunk=fn($t,$v)=>pack('N',strlen($v)).$t.$v.hash('crc32b',$t.$v,true);
    $png=$sig.$chunk('IHDR',$head).$chunk('IDAT',$compressed).$chunk('IEND','');
    return [$png,$w,$h,(int)($color===6)];
}
function list16(PDO $db):array {
    $items=[];$keys=[];
    foreach(q16($db,"SELECT o.id objet,i.id,i.description,i.fichier,i.statut,i.alternative FROM irl_rev_objet o JOIN irl_med_illustration i ON i.id=o.illustration ORDER BY o.id") as $r){
        $keys[$r['id']]=$r['objet'];
        $items[$r['objet']]=$r+['versions'=>[],'rev'=>'0'];
    }
    // Les décisions constituent l’historique de chaque emplacement.
    foreach(q16($db,"SELECT id,illustration,decision,commentaire FROM irl_med_validation WHERE decision IN ('ajout-016','choix-016','retrait-016','efface-016','texte-016') ORDER BY id") as $r){
        if(!isset($keys[$r['illustration']]))continue;
        $k=$keys[$r['illustration']];$v=json_decode($r['commentaire'],true,8,JSON_THROW_ON_ERROR);
        $items[$k]['rev']=(string)$r['id'];
        if($r['decision']==='efface-016')unset($items[$k]['versions'][$v['hash']]);
        if(in_array($r['decision'],['ajout-016','texte-016'],true))$items[$k]['versions'][$v['hash']]=$v;
    }
    foreach($items as &$row)$row['versions']=array_reverse(array_values($row['versions']));
    return $items;
}
function file16(string $dir,string $h):string {
    $path=$dir.'/'.$h.'.png';
    check16(preg_match('/^[a-f0-9]{64}$/D',$h)===1&&!is_link($path)&&is_file($path)&&filesize($path)<=6000000&&hash_file('sha256',$path)===$h,'Image absente ou altérée.',409);
    return $path;
}
function galerie16(array $c,string $dir,bool $post,string &$stage):array {
    $op=$_GET['op']??'liste';
    check16(in_array($op,$post?['deposer','choisir','retirer','effacer','texte']:['liste','voir'],true),'Opération refusée.',405);
    $folder=$dir.'/images';
    $stage='connexion';
    $db=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
        $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage=$op;
    if($op==='liste')return ['items'=>list16($db)];
    $k=$_GET['objet']??null;
    check16(is_string($k)&&preg_match('/^p[0-9]+$/D',$k)===1,'Objet incorrect.');
    if($op==='voir'){
        $hash=$_GET['hash']??null;
        check16(is_string($hash)&&in_array($hash,array_column(list16($db)[$k]['versions']??[],'hash'),true),'Image inconnue.',404);
        check16(!is_link($folder),'Dossier invalide.',503);
        $path=file16($folder,$hash);
        header('Content-Type: image/png');header('Content-Length: '.filesize($path));readfile($path);exit;
    }
    if(!is_dir($folder))@mkdir($folder,0700);
    check16(is_dir($folder)&&is_writable($folder)&&!is_link($folder),'Vérifie le dossier privé images et ses droits.',503);
    if($op==='deposer'){
        $b=$_POST;$f=$_FILES['image']??[];
        check16(($f['error']??1)===UPLOAD_ERR_OK&&is_uploaded_file($f['tmp_name'])&&$f['size']<=6000000,'Envoi impossible. Vérifie le poids du PNG et les limites PHP.',413);
        [$png,$w,$h,$alpha]=png16((string)file_get_contents($f['tmp_name']));
        $hash=hash('sha256',$png);
        $author=text16($b['auteur']??null,64);$origin=text16($b['source']??null,500);
    }else{
        $b=json_decode((string)file_get_contents('php://input',false,null,0,8192),true);
        $hash=$b['hash']??null;
        check16(is_string($hash)&&preg_match('/^[a-f0-9]{64}$/D',$hash)===1,'Image incorrecte.');
    }
    $tmp=null;$created=null;$removed=null;
    $db->beginTransaction();
    try{
        check16((bool)$db->query('SELECT id FROM irl_sys_espace WHERE id=1 AND demonstration=0 FOR UPDATE')->fetchColumn(),'Espace indisponible.',409);
        $items=list16($db);$row=$items[$k]??null;
        check16($row&&$row['id']===($b['id']??null)&&$row['rev']===($b['rev']??null),'La galerie a changé. Actualise-la.',409);
        $id=$row['id'];$versions=array_column($row['versions'],null,'hash');$v=$versions[$hash]??null;
        $selected=$row['statut']==='validee'?$row['fichier']:null;
        check16($row['fichier']===null||isset($versions[$row['fichier']]),'Illustration gérée ailleurs. Modification refusée.',409);
        if($op==='deposer'){
            check16(!$v,'Cette image est déjà dans cette fiche.',409);
            $alt=text16($b['alt']??null,800);
            $path=$folder.'/'.$hash.'.png';
            $credit=hash('sha256',json_encode([$author,$origin],JSON_THROW_ON_ERROR));
            $known=q16($db,'SELECT credit FROM irl_med_image WHERE fichier=?',[$hash])->fetchColumn();
            check16(!$known||$known===$credit,'Cette image existe avec un autre crédit.',409);
            if(!$known){
                if(!q16($db,'SELECT 1 FROM irl_med_credit WHERE id=?',[$credit])->fetchColumn())
                    q16($db,"INSERT INTO irl_med_credit(id,auteur,provenance,licence,attribution) VALUES(?,?,?,'privé',?)",[$credit,$author,$origin,$author]);
                q16($db,"INSERT INTO irl_med_fichier(sha256,chemin,mime,octets) VALUES(?,?,'image/png',?)",[$hash,'images/'.$hash.'.png',strlen($png)]);
                q16($db,"INSERT INTO irl_med_image(fichier,largeur,hauteur,alpha,style,credit) VALUES(?,?,?,?,'galerie-016',?)",[$hash,$w,$h,$alpha,$credit]);
                if(!file_exists($path)&&!is_link($path)){
                    $tmp=$folder.'/'.bin2hex(random_bytes(16)).'.part';
                    check16(file_put_contents($tmp,$png,LOCK_EX)===strlen($png)&&rename($tmp,$path),'Écriture impossible.',503);
                    $created=$path;$tmp=null;
                }
            }
            file16($folder,$hash);
            $v=compact('hash','alt','author','origin','w','h');$versions[$hash]=$v;$decision='ajout-016';
        }else{
            check16((bool)$v,'Image introuvable.',404);
            $path=file16($folder,$hash);
            if($op==='choisir'){$selected=$hash;$decision='choix-016';}
            elseif($op==='retirer'){
                check16($selected===$hash,'Choix modifié.',409);$selected=null;$decision='retrait-016';
            }elseif($op==='texte'){
                $v['alt']=text16($b['alt']??null,800);$versions[$hash]=$v;$decision='texte-016';
            }else{
                check16($row['fichier']!==$hash,'Retire d’abord le choix.',409);
                unset($versions[$hash]);$decision='efface-016';
                $shared=false;
                foreach($items as $other)if($other['id']!==$id&&in_array($hash,array_column($other['versions'],'hash'),true))$shared=true;
                if(!$shared){
                    check16(!q16($db,'SELECT 1 FROM irl_med_autorisation WHERE fichier=?',[$hash])->fetchColumn(),'Image liée à une application.',409);
                    check16(q16($db,"DELETE FROM irl_med_image WHERE fichier=? AND style='galerie-016'",[$hash])->rowCount()===1,'Fichier protégé.',409);
                    q16($db,'DELETE FROM irl_med_fichier WHERE sha256=?',[$hash]);
                    $tmp=$path.'.'.bin2hex(random_bytes(12)).'.pending';
                    check16(rename($path,$tmp),'Retrait impossible.',503);$removed=$path;
                }
            }
        }
        $status=$selected?'validee':($versions?'brouillon':'prevue');
        q16($db,'UPDATE irl_med_illustration SET fichier=?,alternative=?,statut=? WHERE id=?',[$selected,$selected?$versions[$selected]['alt']:null,$status,$id]);
        q16($db,"INSERT INTO irl_med_validation(illustration,date_utc,auteur,decision,commentaire) VALUES(?,UTC_TIMESTAMP(6),'David',?,?)",[$id,$decision,json_encode($v,JSON_THROW_ON_ERROR)]);
        $result=['items'=>list16($db),'partage'=>$shared??false];
        $db->commit();
    }catch(Throwable $e){
        if($removed)rename($tmp,$removed);
        elseif($tmp&&is_file($tmp))unlink($tmp);
        if($db->inTransaction()){
            if($created&&is_file($created))unlink($created);
            $db->rollBack();
        }
        throw $e;
    }
    if($removed&&!@unlink($tmp))$result['reste']=true;
    return $result;
}
