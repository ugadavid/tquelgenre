<?php
declare(strict_types=1);
// TQG-PED-014 — masters de David, sans autorisation de diffusion.
final class ErreurVoix extends RuntimeException {}
function tester13(bool $ok,string $msg,int $status=422):void {
    if(!$ok)throw new ErreurVoix($msg,$status);
}
function requete13(PDO $db,string $sql,array $args=[]):PDOStatement {
    $q=$db->prepare($sql);
    $q->execute($args);
    return $q;
}
function wav13(string $raw):array {
    $size=strlen($raw);
    $err='WAV mono PCM 16 bits attendu, entre 0,15 et 45 secondes.';
    tester13($size>=44 && $size<=4320044 && $size%2===0,$err);
    $h=unpack('a4magic/Vlength/a8fmt/Vchunk/vcodec/vmono/Vhz/Vrate/valign/vbits/a4data/Vbytes',$raw);
    $hz=$h['hz'];
    tester13($h['magic']==='RIFF' && $h['length']===$size-8 && $h['fmt']==='WAVEfmt ' &&
        $h['chunk']===16 && $h['codec']===1 && $h['mono']===1 && in_array($hz,[44100,48000],true) &&
        $h['rate']===2*$hz && $h['align']===2 && $h['bits']===16 && $h['data']==='data' &&
        $h['bytes']===$size-44 && $h['bytes']>=0.3*$hz && $h['bytes']<=90*$hz,$err);
    tester13(strspn($raw,"\0",44)<$size-44,'Silence numérique. Vérifie le micro.');
    return [$hz,(int)round(500*$h['bytes']/$hz)];
}
function dossier13(string $dir):string {
    $d=$dir.'/voix';
    if(!is_dir($d))@mkdir($d,0700);
    tester13(is_dir($d)&&!is_link($d)&&is_writable($d),'Crée le dossier privé voix et vérifie ses droits.',503);
    return $d;
}
function catalogue13(PDO $db):array {
    $rows=requete13($db,"SELECT o.id objet,e.id enonce,e.texte,p.id prise,p.debit,p.numero,p.master_ref,p.statut,p.date_utc,a.hz,a.duree_ms
      FROM irl_rev_objet o JOIN irl_med_enonce e ON e.id=o.enonce
      LEFT JOIN irl_med_prise p ON p.enonce=e.id AND p.voix='david' AND p.statut IN ('brut','retenu')
      LEFT JOIN irl_med_audio a ON a.fichier=p.master_ref
      ORDER BY o.id,p.numero DESC");
    $store=[];
    foreach(requete13($db,"SELECT prise,commentaire FROM irl_med_validation WHERE decision='stockage-015' ORDER BY id") as $entry)
        $store[$entry['prise']]=json_decode($entry['commentaire'],true);
    $renders=[];
    foreach(requete13($db,"SELECT p.id prise,f.sha256,a.duree_ms FROM irl_med_prise p
      JOIN irl_med_fichier f ON f.original_ref=p.master_ref JOIN irl_med_audio a ON a.fichier=f.sha256
      WHERE p.voix='david' AND a.codec='pcm_s16le' ORDER BY f.sha256") as $line)
        $renders[$line['prise']][]=['hash'=>$line['sha256'],'ms'=>(int)$line['duree_ms']];
    $items=[];
    foreach($rows as $r){
        $id=$r['objet'];
        $items[$id]??=['texte'=>$r['texte'],'enonce'=>$r['enonce'],'prises'=>[]];
        if($r['prise']!==null)$items[$id]['prises'][]=[
           'master'=>$r['master_ref'],'source'=>$store[$r['prise']]['source']??$r['master_ref'],
           'mode'=>$store[$r['prise']]['mode']??(isset($renders[$r['prise']])?'both':'raw'),
           'id'=>$r['prise'],'rendus'=>$renders[$r['prise']]??[],'debit'=>$r['debit'],'numero'=>(int)$r['numero'],'retenue'=>$r['statut']==='retenu',
           'date'=>str_replace(' ','T',$r['date_utc']).'Z','hz'=>(int)$r['hz'],'ms'=>(int)$r['duree_ms']];
    }
    return $items;
}
function lire13(PDO $db,string $folder,string $id,string $render=''):string {
    $hash=requete13($db,"SELECT master_ref FROM irl_med_prise WHERE id=? AND voix='david' AND statut IN ('brut','retenu')",[$id])->fetchColumn();
    tester13(is_string($hash)&&preg_match('/^[a-f0-9]{64}$/D',$hash)===1,'Prise introuvable.',404);
    if($render!==''){
        tester13(preg_match('/^[a-f0-9]{64}$/D',$render)===1&&(bool)requete13($db,"SELECT 1 FROM irl_med_fichier f JOIN irl_med_audio a ON a.fichier=f.sha256 WHERE f.sha256=? AND f.original_ref=? AND a.codec='pcm_s16le'",[$render,$hash])->fetchColumn(),'Rendu inconnu.',404);
        $hash=$render;
    }
    $path=$folder.'/'.$hash.'.wav';
    tester13(!is_link($path)&&is_file($path)&&filesize($path)<=4320044,'Fichier absent ou illisible.',404);
    $raw=file_get_contents($path);
    tester13(is_string($raw)&&hash_equals($hash,hash('sha256',$raw)),'Le fichier a changé. Vérifie la sauvegarde.',409);
    return $raw;
}
function deposer13(PDO $db,string $folder,array $target,string $debit,string $raw):array {
    [$hz,$ms]=wav13($raw);
    $hash=hash('sha256',$raw);
    $exists=requete13($db,'SELECT id,enonce,voix,debit FROM irl_med_prise WHERE master_ref=?',[$hash])->fetch();
    if($exists){
        tester13($exists['enonce']===$target['enonce']&&$exists['voix']==='david'&&$exists['debit']===$debit,
          'Ce son est déjà associé à un autre texte ou débit.',409);
        lire13($db,$folder,$exists['id']);
        return ['id'=>$exists['id'],'doublon'=>true];
    }
    $path=$folder.'/'.$hash.'.wav';
    tester13(!is_link($path),'Chemin audio invalide.',503);
    if(!file_exists($path)){
        $tmp=$folder.'/'.bin2hex(random_bytes(16)).'.part';
        try{
            tester13(file_put_contents($tmp,$raw,LOCK_EX)===strlen($raw)&&hash_file('sha256',$tmp)===$hash&&rename($tmp,$path),
              'Écriture du WAV impossible. Vérifie les droits et le quota.',503);
        }finally{if(is_file($tmp))@unlink($tmp);}
    }
    tester13(hash_file('sha256',$path)===$hash,'Fichier incompatible. Vérifie le dossier privé.',409);
    if(!requete13($db,"SELECT 1 FROM irl_med_locuteur WHERE id='david'")->fetchColumn())
        requete13($db,"INSERT INTO irl_med_locuteur(id,nom_public,langue,variete) VALUES('david','David','fr','non renseignée')");
    if(!requete13($db,"SELECT 1 FROM irl_med_credit WHERE id='studio-david-013'")->fetchColumn())
        requete13($db,"INSERT INTO irl_med_credit(id,auteur,provenance,licence,attribution) VALUES('studio-david-013','David','Studio privé TQuel Genre','privé','David')");
    requete13($db,"INSERT INTO irl_med_fichier(sha256,chemin,mime,octets) VALUES(?,?,'audio/wav',?)",[$hash,'voix/'.$hash.'.wav',strlen($raw)]);
    requete13($db,"INSERT INTO irl_med_audio(fichier,hz,canaux,duree_ms,codec) VALUES(?,?,1,?,'pcm_s16le')",[$hash,$hz,$ms]);
    $num=1+(int)requete13($db,"SELECT MAX(numero) FROM irl_med_prise WHERE enonce=? AND voix='david' AND debit=?",[$target['enonce'],$debit])->fetchColumn();
    $id=bin2hex(random_bytes(16));
    requete13($db,"INSERT INTO irl_med_prise(id,enonce,voix,debit,numero,prononce,date_utc,master_ref,credit,statut)
      VALUES(?,?,'david',?,?,?,UTC_TIMESTAMP(6),?,'studio-david-013','brut')",[$id,$target['enonce'],$debit,$num,$target['texte'],$hash]);
    requete13($db,"INSERT INTO irl_rev_evenement(espace,acteur,objet,revision,jour_local,action_code,duree_ms)
      VALUES(1,1,?,?,?,'prise',?)",[$target['id'],$target['revision'],date('Y-m-d'),$ms]);
    return ['id'=>$id,'doublon'=>false];
}
function choisir13(PDO $db,string $folder,string $enonce,string $debit,array $body):array {
    $current=requete13($db,"SELECT id FROM irl_med_prise WHERE enonce=? AND voix='david' AND debit=? AND statut='retenu'",[$enonce,$debit])->fetchColumn()?:'';
    $id=$body['id']??null;
    tester13(is_string($id)&&isset($body['avant'])&&is_string($body['avant']),'Choix incomplet.');
    if($id===$current)return ['id'=>$id];
    tester13($current===$body['avant'],'Sélection modifiée ailleurs. Actualise les prises.',409);
    if($id!==''){
        tester13((bool)requete13($db,"SELECT 1 FROM irl_med_prise WHERE id=? AND enonce=? AND debit=? AND voix='david' AND statut='brut'",[$id,$enonce,$debit])->fetchColumn(),'Prise incompatible.',409);
        lire13($db,$folder,$id);
    }
    foreach([[$current,'brut'],[$id,'retenu']] as [$p,$state]){
        if($p==='')continue;
        requete13($db,'UPDATE irl_med_prise SET statut=? WHERE id=?',[$state,$p]);
        requete13($db,"INSERT INTO irl_med_validation(prise,date_utc,auteur,decision) VALUES(?,UTC_TIMESTAMP(6),'David',?)",[$p,$state]);
    }
    return ['id'=>$id];
}
function mix14(PDO $db,string $folder,string $id,string $raw,array $fx):string {
    [$hz]=wav13($raw);
    $from=$fx['from']??null;$end=$fx['end']??null;$factor=$fx['factor']??null;
    tester13(is_int($from)&&is_int($end)&&is_int($factor)&&$from>=0&&$end<=intdiv(strlen($raw)-44,2)
      &&$end-$from>=0.15*$hz&&$factor>=251188&&$factor<=31622777,'Réglages audio invalides.');
    $original=hash('sha256',$raw);
    if($factor===1000000&&$from===0&&$end*2+44===strlen($raw))return $original;
    $size=2*($end-$from);
    $out='RIFF'.pack('V',$size+36).substr($raw,8,32).pack('V',$size);
    // Calcul sur les échantillons PCM du master. Arrondi symétrique en entier.
    for($i=$from;$i<$end;$i+=8192){
        $chunk=unpack('v*',substr($raw,44+2*$i,2*min(8192,$end-$i)));
        foreach($chunk as $k=>$x){
            if($x>=32768)$x-=65536;
            $value=intdiv(abs($x)*$factor+500000,1000000);
            if($value>32767)throw new ErreurVoix('Saturation du rendu. Baisse le gain.',422);
            $chunk[$k]=$x<0?-$value:$value;
        }
        $out.=pack('v*',...$chunk);
    }
    [, $ms]=wav13($out);
    $hash=hash('sha256',$out);
    if($hash===$original)return $hash;
    $row=requete13($db,'SELECT original_ref FROM irl_med_fichier WHERE sha256=?',[$hash])->fetch();
    tester13(!$row||$row['original_ref']===$original,'Ce rendu est déjà lié à un autre original.',409);
    $path=$folder.'/'.$hash.'.wav';
    tester13(!is_link($path),'Chemin audio invalide.',503);
    if(!file_exists($path)){
        $tmp=$folder.'/'.bin2hex(random_bytes(16)).'.part';
        try{
            tester13(file_put_contents($tmp,$out,LOCK_EX)===strlen($out)&&hash_file('sha256',$tmp)===$hash&&rename($tmp,$path),
              'Rendu non écrit. Vérifie le quota.',503);
        }finally{if(is_file($tmp))@unlink($tmp);}
    }
    tester13(hash_file('sha256',$path)===$hash,'Rendu altéré.',409);
    if(!$row){
        requete13($db,"INSERT INTO irl_med_fichier(sha256,chemin,mime,octets,original_ref) VALUES(?,?,'audio/wav',?,?)",[$hash,'voix/'.$hash.'.wav',strlen($out),$original]);
        requete13($db,"INSERT INTO irl_med_audio(fichier,hz,canaux,duree_ms,codec) VALUES(?,?,1,?,'pcm_s16le')",[$hash,$hz,$ms]);
        $note=json_encode(compact('hash','from','end','factor'),JSON_THROW_ON_ERROR);
        requete13($db,"INSERT INTO irl_med_validation(prise,date_utc,auteur,decision,commentaire) VALUES(?,UTC_TIMESTAMP(6),'David','rendu-014',?)",[$id,$note]);
    }
    return $hash;
}

function effacer14(PDO $db,string $folder,string $enonce,string $debit,array $body,array &$moved):array {
    $id=$body['id']??null;
    tester13(is_string($id)&&preg_match('/^[a-f0-9]{32}$/D',$id)===1,'Prise invalide.');
    $p=requete13($db,"SELECT master_ref FROM irl_med_prise WHERE id=? AND enonce=? AND debit=? AND voix='david' AND statut='brut' AND credit='studio-david-013'",[$id,$enonce,$debit])->fetch();
    tester13((bool)$p,'Prise retenue, absente ou modifiée. Actualise les prises.',409);
    $master=$p['master_ref'];
    $files=requete13($db,'SELECT sha256 FROM irl_med_fichier WHERE original_ref=? ORDER BY sha256',[$master])->fetchAll(PDO::FETCH_COLUMN);
    tester13(($body['rendus']??null)===$files,'Les rendus ont changé. Actualise les prises.',409);
    $files[]=$master;
    foreach($files as $hash){
        tester13(preg_match('/^[a-f0-9]{64}$/D',$hash)===1,'Empreinte invalide.',409);
        $path=$folder.'/'.$hash.'.wav';
        tester13(is_file($path)&&!is_link($path)&&hash_file('sha256',$path)===$hash,'Fichier absent ou modifié.',409);
    }
    try{
        requete13($db,"DELETE FROM irl_med_validation WHERE prise=? AND auteur='David' AND decision IN ('brut','retenu','rendu-014','stockage-015')",[$id]);
        tester13(requete13($db,"DELETE FROM irl_med_prise WHERE id=? AND statut='brut'",[$id])->rowCount()===1,'Prise modifiée.',409);
        foreach($files as $hash){
            tester13(requete13($db,"DELETE FROM irl_med_audio WHERE fichier=? AND codec='pcm_s16le'",[$hash])->rowCount()===1,'Audio incompatible.',409);
            tester13(requete13($db,"DELETE FROM irl_med_fichier WHERE sha256=? AND chemin=? AND mime='audio/wav'",[$hash,'voix/'.$hash.'.wav'])->rowCount()===1,'Fichier incompatible.',409);
        }
    }catch(PDOException $e){
        if($e->getCode()==='23000')throw new ErreurVoix('Prise encore utilisée. Effacement refusé.',409);
        throw $e;
    }
    foreach($files as $hash){
        $path=$folder.'/'.$hash.'.wav';
        $tmp=$path.'.'.bin2hex(random_bytes(10)).'.pending';
        tester13(rename($path,$tmp),'Déplacement impossible. Vérifie les droits.',503);
        $moved[$path]=$tmp;
    }
    return ['id'=>$id,'nombre'=>count($files)];
}

function note15(PDO $db,string $id,string $mode,string $source,string $online,?array $mix):void {
    $data=json_encode(compact('mode','source','online','mix'),JSON_THROW_ON_ERROR);
    requete13($db,"INSERT INTO irl_med_validation(prise,date_utc,auteur,decision,commentaire) VALUES(?,UTC_TIMESTAMP(6),'David','stockage-015',?)",[$id,$data]);
}
function archive15(PDO $db,string $folder,string $enonce,string $debit,array $body,array &$moved):array {
    $id=$body['id']??null;
    $source=$body['verified']??null;
    $online=$body['online']??null;
    foreach([$source,$online] as $hash)tester13(is_string($hash)&&preg_match('/^[a-f0-9]{64}$/D',$hash)===1,'Empreinte manquante.');
    tester13(is_string($id)&&$source!==$online,'Archive invalide.');
    $p=requete13($db,"SELECT master_ref FROM irl_med_prise WHERE id=? AND enonce=? AND debit=? AND statut IN ('brut','retenu') AND voix='david' AND credit='studio-david-013'",[$id,$enonce,$debit])->fetchColumn();
    tester13($p===$source,'Source modifiée. Actualise les prises.',409);
    $prior=requete13($db,"SELECT commentaire FROM irl_med_validation WHERE prise=? AND decision='stockage-015' ORDER BY id DESC",[$id])->fetchColumn();
    tester13(!$prior||in_array(json_decode($prior,true)['mode']??'', ['both','raw'],true),'Original indisponible.',409);
    tester13(!requete13($db,"SELECT 1 FROM irl_med_alignement WHERE prise=?",[$id])->fetchColumn(),'Prise alignée, déplacement refusé.',409);
    $files=requete13($db,'SELECT sha256 FROM irl_med_fichier WHERE original_ref=? ORDER BY sha256',[$source])->fetchAll(PDO::FETCH_COLUMN);
    tester13(($body['rendus']??null)===$files&&in_array($online,$files,true),'Rendus modifiés. Actualise les prises.',409);
    foreach(array_merge([$source],$files) as $h){
        tester13(!requete13($db,'SELECT 1 FROM irl_med_autorisation WHERE fichier=?',[$h])->fetchColumn(),'Un son est lié à une application.',409);
    }
    lire13($db,$folder,$id);
    lire13($db,$folder,$id,$online);
    requete13($db,'UPDATE irl_med_fichier SET original_ref=NULL WHERE sha256=? AND original_ref=?',[$online,$source]);
    requete13($db,'UPDATE irl_med_fichier SET original_ref=? WHERE original_ref=?',[$online,$source]);
    requete13($db,'UPDATE irl_med_prise SET master_ref=? WHERE id=?',[$online,$id]);
    requete13($db,'DELETE FROM irl_med_audio WHERE fichier=?',[$source]);
    tester13(requete13($db,'DELETE FROM irl_med_fichier WHERE sha256=? AND chemin=?',[$source,'voix/'.$source.'.wav'])->rowCount()===1,'Source incompatible.',409);
    note15($db,$id,'zi',$source,$online,null);
    $path=$folder.'/'.$source.'.wav';
    $tmp=$path.'.'.bin2hex(random_bytes(10)).'.pending';
    tester13(rename($path,$tmp),'Déplacement impossible.',503);
    $moved[$path]=$tmp;
    return ['id'=>$id];
}
function depot15(PDO $db,string $folder,array $target,string $debit,string $raw):array {
    $mode=$_POST['mode']??'';
    $source=$_POST['source']??'';
    $online=hash('sha256',$raw);
    tester13(in_array($mode,['raw','both','mix','zi'],true)&&is_string($source)&&preg_match('/^[a-f0-9]{64}$/D',$source)===1,'Stockage incorrect.');
    if($mode==='zi')tester13(($_POST['verified']??null)===$source,'Copie locale non confirmée.',409);
    if(in_array($mode,['both','raw'],true))tester13($source===$online,'Original différent.',409);
    $fx=json_decode(is_string($_POST['mix']??null)?$_POST['mix']:'',true,4);
    tester13(is_array($fx)&&is_int($fx['from']??null)&&is_int($fx['end']??null)&&is_int($fx['factor']??null)
        &&$fx['from']>=0&&$fx['end']>$fx['from']&&$fx['end']<=2160000&&$fx['factor']>=251188&&$fx['factor']<=31622777,'Réglages incorrects.');
    $fx=array_intersect_key($fx,array_flip(['from','end','factor']));
    tester13(!requete13($db,'SELECT original_ref FROM irl_med_fichier WHERE sha256=?',[$online])->fetchColumn(),'Ce rendu existe déjà. Utilise Mes prises.',409);
    $result=deposer13($db,$folder,$target,$debit,$raw);
    $id=$result['id'];
    if($result['doublon']){
        $old=requete13($db,"SELECT commentaire FROM irl_med_validation WHERE prise=? AND decision='stockage-015' ORDER BY id DESC",[$id])->fetchColumn();
        $prev=$old?json_decode($old,true):['mode'=>'both','source'=>$online];
        tester13(($prev['source']??'')===$source&&($prev['mode']===$mode||($mode==='both'&&$prev['mode']==='raw')),'Cette prise existe avec un autre stockage. Utilise Mes prises.',409);
    }
    if($mode==='both')$result['rendu']=mix14($db,$folder,$id,$raw,$fx);
    if(!$result['doublon']||$prev['mode']!==$mode)note15($db,$id,$mode,$source,$online,$mode==='raw'?null:$fx);
    return $result;
}

function studio13(array $c,string $dir,bool $post,string &$stage):array {
    date_default_timezone_set('Europe/Paris');
    $stage='stockage';$folder=dossier13($dir);
    $op=$_GET['op']??'liste';
    tester13(in_array($op,$post?['deposer','choisir','effacer','archiver']:['liste','ecouter'],true),'Opération refusée.',405);
    $stage='connexion';
    $db=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
       $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
       PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage=$op;
    if($op==='liste')return ['items'=>catalogue13($db)];
    if($op==='ecouter'){
        $id=$_GET['id']??null;
        tester13(is_string($id),'Identifiant manquant.');
        $render=$_GET['rendu']??'';
        tester13(is_string($render),'Rendu invalide.');
        $wav=lire13($db,$folder,$id,$render);
        header('Content-Type: audio/wav');
        header('Content-Length: '.strlen($wav));
        header('Content-Disposition: inline; filename="prise.wav"');
        echo $wav;exit;
    }
    $objet=$_GET['objet']??null;$debit=$_GET['debit']??null;
    tester13(is_string($objet)&&preg_match('/^a[0-9]{1,6}$/D',$objet)===1&&in_array($debit,['naturel','lent'],true),'Texte ou débit invalide.');
    $limit=$op==='deposer'?4320044:65536;
    if($op==='deposer' && strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE']??'')[0]))==='multipart/form-data'){
        $stage='reception-wav';
        $f=$_FILES['prise']??null;
        if(!is_array($f)||!is_int($f['error']??null)){
            $cap=ini_parse_quantity((string)ini_get('post_max_size'));
            tester13(!($cap>0 && (int)($_SERVER['CONTENT_LENGTH']??0)>$cap),'Dépôt trop volumineux pour post_max_size.',413);
            throw new ErreurVoix('Aucun fichier reçu. Vérifie le transfert et file_uploads.',400);
        }
        $err=$f['error'];
        if(in_array($err,[UPLOAD_ERR_INI_SIZE,UPLOAD_ERR_FORM_SIZE],true))throw new ErreurVoix('WAV trop volumineux pour le serveur. Vérifie upload_max_filesize.',413);
        if(in_array($err,[UPLOAD_ERR_NO_TMP_DIR,UPLOAD_ERR_CANT_WRITE,UPLOAD_ERR_EXTENSION],true))throw new ErreurVoix('Dépôt PHP indisponible (code '.$err.'). Vérifie le dossier temporaire et le quota.',503);
        tester13($err===UPLOAD_ERR_OK&&is_uploaded_file($f['tmp_name']),'Fichier absent ou transfert incomplet.',400);
        tester13($f['size']<=$limit,'La prise dépasse 45 secondes à 48 kHz.',413);
        $raw=file_get_contents($f['tmp_name'],false,null,0,$limit+1);
        tester13(is_string($raw)&&strlen($raw)===$f['size'],'Lecture du WAV incomplète.',400);
        $stage='validation-wav';
    }else{
        $raw=file_get_contents('php://input',false,null,0,$limit+1);
    }
    tester13(is_string($raw)&&strlen($raw)<=$limit,'Envoi trop volumineux.',413);
    if($op==='deposer')wav13($raw);
    $stage='transaction';
    $moved=[];
    $db->beginTransaction();
    try{
        tester13((bool)$db->query("SELECT id FROM irl_sys_espace WHERE id=1 AND demonstration=0 FOR UPDATE")->fetchColumn(),'Espace indisponible.',409);
        $target=requete13($db,"SELECT o.id,o.enonce,e.texte,v.revision FROM irl_rev_objet o JOIN irl_med_enonce e ON e.id=o.enonce
            JOIN irl_rev_courante v ON v.objet=o.id AND v.espace=1 WHERE o.id=?",[$objet])->fetch();
        tester13($target&&$target['enonce']===($_GET['enonce']??null),'Le catalogue a changé. Recharge les Coulisses.',409);
        $stage=$op;
        if($op==='deposer'){
            $result=depot15($db,$folder,$target,$debit,$raw);
        }
        else {
            $body=json_decode($raw,true,4);
            tester13(is_array($body),'Choix invalide.');
            if($op==='archiver')$result=archive15($db,$folder,$target['enonce'],$debit,$body,$moved);
            else $result=$op==='effacer'?effacer14($db,$folder,$target['enonce'],$debit,$body,$moved):choisir13($db,$folder,$target['enonce'],$debit,$body);
        }
        $result['items']=catalogue13($db);
        json_encode($result,JSON_THROW_ON_ERROR);
        $db->commit();
        foreach($moved as $tmp){
            try{if(!unlink($tmp))$result['reste']=true;}catch(Throwable){$result['reste']=true;}
        }
        return $result;
    }catch(Throwable $e){
        foreach($moved as $path=>$tmp)if(!file_exists($path))rename($tmp,$path);
        if($db->inTransaction())$db->rollBack();
        throw $e;
    }
}
