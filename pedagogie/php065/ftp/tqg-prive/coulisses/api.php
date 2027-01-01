<?php
declare(strict_types=1);
// Coulisses • Lecture et écriture des Coulisses.
ini_set('display_errors','0');
ini_set('log_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
header('Referrer-Policy: no-referrer');
$ref=bin2hex(random_bytes(6));
$stage='initialisation';
$dir=dirname(__DIR__);
function reply(int $status,array $data): never {
    global $ref;
    http_response_code($status);
    echo json_encode(['mission'=>'Coulisses','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." Coulisses $ref $stage $code\n";
    if(!is_dir("$dir/var") || !@file_put_contents("$dir/var/".gmdate('Y-m').'.log',$line,FILE_APPEND|LOCK_EX))
        error_log(trim($line));
}
function endSession():void {
    $_SESSION=[];
    setcookie(session_name(),'', ['expires'=>1,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
    session_destroy();
}
$bibliotheque=TQG_SERVICE==='bibliotheque';
try {
    if(!in_array(strtolower($_SERVER['HTTPS']??''),['on','1'],true))reply(403,['erreur'=>'HTTPS requis. Vérifie le certificat et le domaine.']);
    $stage='configuration';
    if(!is_file("$dir/config.php")
       ||!is_writable("$dir/var"))throw new RuntimeException();
    $cfg=require "$dir/config.php";
    foreach(['domain','host','base','user','password','digest'] as $k)
        if(!is_string($cfg[$k]??null)||$cfg[$k]==='')throw new RuntimeException();
    if(!preg_match('/^[a-z0-9.-]+$/Di',$cfg['host'])||!preg_match('/^[a-z0-9_]+$/Di',$cfg['base'])
       ||!preg_match('/^[a-f0-9]{64}$/D',$cfg['digest']))throw new RuntimeException();
    if(strtolower($_SERVER['HTTP_HOST']??'')!==$cfg['domain'])reply(403,['erreur'=>'Domaine inattendu.']);
    $post=$_SERVER['REQUEST_METHOD']==='POST';
    if($post && (($_SERVER['HTTP_ORIGIN']??'')!=='https://'.$cfg['domain']||($_SERVER['HTTP_X_TQG']??'')!==TQG_SERVICE
       ||strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE']??'')[0]))!=='application/json'))reply(403,['erreur'=>'Origine ou format refusé.']);
    if(!$post && $_SERVER['REQUEST_METHOD']!=='GET'){header('Allow: GET, POST');reply(405,['erreur'=>'Méthode refusée.']);}
    $stage='session';
    ini_set('session.use_strict_mode','1');
    ini_set('session.use_only_cookies','1');
    ini_set('session.use_trans_sid','0');
    ini_set('session.gc_maxlifetime','1800');
    session_save_path("$dir/var");
    session_name('__Host-TQG010');
    session_set_cookie_params(['lifetime'=>0,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
    if(!session_start())throw new RuntimeException();
    $authenticated=isset($_SESSION['credential'],$_SESSION['last'],$_SESSION['start'])
        && hash_equals($_SESSION['credential'],hash('sha256',$cfg['digest']))
        && time()-$_SESSION['last']<1800 && time()-$_SESSION['start']<28800;
    if(!$authenticated)$_SESSION=[];
    if(!$authenticated)reply(401,['erreur'=>'Identification nécessaire.']);
    $_SESSION['last']=time();
    session_write_close();
    if(!$bibliotheque&&!$post&&isset($_GET['archive'])){require_once $dir.'/archives011.php';serve011();}
    $stage='connexion';
    $db=new PDO("mysql:host={$cfg['host']};port=3306;dbname={$cfg['base']};charset=utf8mb4",
        $cfg['user'],$cfg['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    require_once __DIR__.'/commun.php';
    require_once __DIR__.'/exemples.php';
    require_once __DIR__.'/bibliotheque.php';
    require_once __DIR__.'/dictionnaire.php';
    if(!$bibliotheque){
        require_once __DIR__.'/audio.php';
        require_once __DIR__.'/images.php';
        require_once __DIR__.'/lecture.php';
        $stage='stockage-prive';
        $lock=fopen($dir.'/var/.lock','c');
        if(!$lock||!flock($lock,$post?LOCK_EX:LOCK_SH))throw new RuntimeException();
    }
    if($post){
        $stage='saisie';
        $limite=$bibliotheque?32000:8200000;
        $raw=file_get_contents('php://input',false,null,0,$limite+1);
        if(strlen($raw)>$limite)reply(413,['erreur'=>'Envoi trop volumineux.']);
        $cmd=json_decode($raw,true);
        if(!is_array($cmd))throw new InvalidArgumentException();
        if($bibliotheque){
            if(isset($cmd['op'])){
                $stage='structure';
                $result=enregistrerBibliotheque($db,$cmd);
                audit('ok-'.$cmd['op'].'-'.$result['dest']);
            }else{
                $stage='correction';
                $result=corrigerExemple($db,$cmd);
                audit('phrase-'.$cmd['id'].'-'.$cmd['rang']);
            }
        }else{
            if(isset($cmd['galerie'])){
                $stage='image';
                $result=enregistrerImage($db,$cmd);
            }elseif(isset($cmd['op'])){
                $stage='audio';
                $result=enregistrerAudio($db,$cmd);
            }else{
                $stage='fiche';
                exiger(!array_intersect(['picture','audio','credit','alt'],array_keys($cmd['changes']??[])));
                $result=enregistrerFiche($db,$cmd);
            }
            audit($stage.'-'.$result['dest']);
        }
    }elseif(!$bibliotheque&&isset($_GET['img'])){
        servirImage($db,(int)$_GET['img']);
    }elseif(!$bibliotheque&&isset($_GET['controleImages'])){
        reply(200,controlerImages($db));
    }elseif(!$bibliotheque&&isset($_GET['media'])){
        exiger($_GET['media']==='audio');
        servirAudio($db,(int)($_GET['id']??0));
    }else{
        $stage='lecture-'.TQG_SERVICE;
        $db->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
        $db->beginTransaction();
        $result=$bibliotheque?lireBibliotheque($db):lireCoulisses($db);
        if(!$bibliotheque){
            $result['php']=PHP_VERSION;
            $result['mysql']=$db->getAttribute(PDO::ATTR_SERVER_VERSION);
        }
        $db->commit();
    }
    reply(200,$result);
}catch(Throwable $e){
    if(isset($db)&&$db->inTransaction())$db->rollBack();
    if($e instanceof ErreurSaisie)reply(422,['erreur'=>$e->getMessage()]);
    if($e instanceof CollectionRattachee)reply(409,['erreur'=>'Détache cette collection de son groupe avant de la supprimer.']);
    if($e instanceof InvalidArgumentException)reply(422,['erreur'=>'Vérifie les champs, les longueurs et les doublons.']);
    if($e instanceof ConflitExemple)reply(409,['erreur'=>'Données modifiées ailleurs. Copie ton brouillon, puis actualise.']);
    audit('echec-'.($e instanceof PDOException?(int)($e->errorInfo[1]??0):0));
    reply(500,['erreur'=>'Échec pendant la phase '.$stage.'. Vérifie les fichiers et les droits MySQL.']);
}

