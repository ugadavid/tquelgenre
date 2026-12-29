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
function cards19(PDO $db):array {
    $out=[];
    foreach(q16($db,"SELECT c.repere code,l.lemme mot,s.definition sens,g.attendu genre,c.consigne exemple,t.contenu reponse,z.titre scene
      FROM irl_ped_carte c JOIN irl_ped_binaire g ON g.carte=c.id
      JOIN irl_lex_lexeme l ON l.id=c.lexeme JOIN irl_lex_sens s ON s.id=c.sens
      JOIN irl_ped_usage u ON u.id=c.usage_id JOIN irl_sit_scene z ON z.etape=u.etape
      JOIN irl_ped_support p ON p.carte=c.id AND p.role_code='reponse' JOIN irl_med_texte t ON t.version=p.version
      WHERE c.repere NOT LIKE '13.06-%' ORDER BY c.repere") as $v)$out[$v['code']]=$v;
    return $out;
}
function create19(PDO $db,array $m,array $items):string {
    foreach(['code','mot','genre','sens','exemple','reponse','description','scene'] as $f)
        $m[$f]=text16($m[$f]??null,in_array($f,['scene','mot'])?220:800);
    $code=$m['code'];$w=$m['mot'];$d=$m['sens'];$x=$m['exemple'];$g=$m['genre'];$title=$m['description'];
    check16(preg_match('/^[0-9]{2}\.[0-9]{2}-[0-9]{2}[A-Z]$/D',$code)===1&&in_array($g,['M','F'],true)
        &&in_array($m['reponse'],array_map(fn($a)=>$a.' '.$w,$g==='M'?['un','le']:['une','la']),true),'Carte incompatible.');
    $site=substr($code,0,5);
    check16($site!=='13.06'&&q16($db,'SELECT 1 FROM irl_sit_situation WHERE id=?',[$site])->fetchColumn(),'Situation inconnue ou corpus historique protégé.');
    $target='fr-'.$code;$id='img-'.$target;$scene=substr($code,0,-1);
    check16(!q16($db,'SELECT 1 FROM irl_ped_carte WHERE repere=?',[$code])->fetchColumn()
      && !q16($db,'SELECT 1 FROM irl_med_cible WHERE id=?',[$target])->fetchColumn(),'Correspondance existante. Recharge la Galerie.',409);
    $add=function($sql,...$v)use($db){q16($db,'INSERT INTO '.$sql,$v);return (int)$db->lastInsertId();};
    $z=q16($db,'SELECT etape,titre FROM irl_sit_scene WHERE code=?',[$scene])->fetch();
    if(!$z){
        $scenario=$add('irl_sit_scenario(libelle) VALUES(?)','Situation · '.$scene);
        $action=$add('irl_sit_action(libelle) VALUES(?)',$m['scene']);
        $e=$add("irl_sit_etape(situation,scenario,action,canal,interlocuteur,registre) VALUES(?,?,?,'oral','interlocuteur','courant')",$site,$scenario,$action);
        $add('irl_sit_scene(etape,code,titre,dialogue,objectif,note_genre) VALUES(?,?,?,?,?,?)',$e,$scene,$m['scene'],'— Que se passe-t-il ? — '.$x,$m['scene'],'Repérer le déterminant en contexte.');
    }else{
        check16($z['titre']===$m['scene'],'Scène différente.',409);$e=$z['etape'];
    }
    $l=q16($db,"SELECT id FROM irl_lex_lexeme WHERE langue='fr' AND lemme=? AND categorie='nom' AND homonyme=1",[$w])->fetchColumn()
      ?: $add("irl_lex_lexeme(langue,lemme,categorie) VALUES('fr',?,'nom')",$w);
    $f=q16($db,"SELECT id FROM irl_lex_forme WHERE lexeme=? AND graphie=? AND nombre='sg'",[$l,$w])->fetchColumn()
      ?: $add("irl_lex_forme(lexeme,graphie,nombre) VALUES(?,?,'sg')",$l,$w);
    $s=q16($db,'SELECT id FROM irl_lex_sens WHERE lexeme=? AND definition=?',[$l,$d])->fetchColumn();
    check16(!$s,'Sens déjà présent pour ce nom. Vérifie le contexte avant import.',409);
    $s=$add('irl_lex_sens(lexeme,definition) VALUES(?,?)',$l,$d);
    $gender=$add("irl_lex_genre(sens,genre,statut,condition_emploi) VALUES(?,?,'retenu',?)",$s,$g,$site);
    $add('irl_lex_emploi(sens,forme,genre_id,lexeme) VALUES(?,?,?,?)',$s,$f,$gender,$l);
    $u=$add("irl_ped_usage(etape,sens,priorite,justification) VALUES(?,?,1,'Usage en situation')",$e,$s);
    $card=$add('irl_ped_carte(repere,revision,sens,usage_id,forme,consigne,lexeme) VALUES(?,1,?,?,?,?,?)',$code,$s,$u,$f,$x,$l);
    $add('irl_ped_reponse(carte,sens,genre_id) VALUES(?,?,?)',$card,$s,$gender);
    $add("irl_ped_relecture(carte,destination,motif) VALUES(?,'binaire','Proposition privée 019')",$card);
    foreach(['reponse'=>$m['reponse'],'exemple'=>$x] as $kind=>$value){
        $r=$add('irl_med_ressource(type_code) VALUES(?)',$kind);
        $v=$add("irl_med_version(ressource,revision,origine,auteur,statut) VALUES(?,1,?,'TQG','brouillon')",$r,$code);
        $add('irl_med_texte(version,contenu) VALUES(?,?)',$v,$value);
        $add('irl_med_portee(version,sens) VALUES(?,?)',$v,$s);
        if($kind==='reponse')$add("irl_ped_support(carte,version,role_code) VALUES(?,?,'reponse')",$card,$v);
        else $add("irl_ped_exemple(version,carte,contexte,portee,ordre) VALUES(?,?,'garage','scène',1)",$v,$card);
    }
    $add("irl_med_cible(id,langue,lemme,sens,genre,nombre,elision,particularite) VALUES(?,'fr',?,?,?,'sg',?,?)",$target,$w,$d,$g,(int)preg_match('/^[aeiouéèêâîôùh]/u',$w),$site);
    $add('irl_lex_cible(sens,cible) VALUES(?,?)',$s,$target);
    $add("irl_med_illustration(id,cible,description,statut) VALUES(?,?,?,'prevue')",$id,$target,$title);
    $k='p'.count($items);
    $add('irl_rev_objet(id,libelle,illustration) VALUES(?,?,?)',$k,$title,$id);
    $add('irl_rev_version(espace,objet,revision,auteur,contenu) VALUES(1,?,1,3,?)',$k,json_encode([$title,$w,$d,$code],JSON_THROW_ON_ERROR));
    return $k;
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
    if($op==='liste')return ['items'=>list16($db),'cards'=>cards19($db)];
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
        $items=list16($db);
        if($op==='deposer' && isset($b['nouvelle'])){
            $m=json_decode(text16($b['nouvelle'],9000),true);
            check16(is_array($m),'Manifeste incorrect.');
            $k=create19($db,$m,$items);
            $items=list16($db);
            $b['id']=$items[$k]['id'];$b['rev']='0';
        }
        $row=$items[$k]??null;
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
                q16($db,"INSERT INTO irl_med_image(fichier,largeur,hauteur,alpha,style,credit) VALUES(?,?,?,?,?,?)",[$hash,$w,$h,$alpha,isset($b['style'])?'Jouet 3D':'galerie-016',$credit]);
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
                    check16(q16($db,"DELETE FROM irl_med_image WHERE fichier=? AND style IN ('galerie-016','Jouet 3D')",[$hash])->rowCount()===1,'Fichier protégé.',409);
                    q16($db,'DELETE FROM irl_med_fichier WHERE sha256=?',[$hash]);
                    $tmp=$path.'.'.bin2hex(random_bytes(12)).'.pending';
                    check16(rename($path,$tmp),'Retrait impossible.',503);$removed=$path;
                }
            }
        }
        $status=$selected?'validee':($versions?'brouillon':'prevue');
        q16($db,'UPDATE irl_med_illustration SET fichier=?,alternative=?,statut=? WHERE id=?',[$selected,$selected?$versions[$selected]['alt']:null,$status,$id]);
        q16($db,"INSERT INTO irl_med_validation(illustration,date_utc,auteur,decision,commentaire) VALUES(?,UTC_TIMESTAMP(6),'David',?,?)",[$id,$decision,json_encode($v,JSON_THROW_ON_ERROR)]);
        $result=['items'=>list16($db),'key'=>$k,'partage'=>$shared??false];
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
