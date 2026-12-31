<?php
declare(strict_types=1);
// TQG-PED-038a • Lecture et écriture des Coulisses.
ini_set('display_errors','0');
ini_set('log_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
header('Referrer-Policy: no-referrer');
$ref=bin2hex(random_bytes(6));
$stage='initialisation';
$dir=dirname(__DIR__,3).'/tqg-prive';
function reply(int $status,array $data): never {
    global $ref;
    http_response_code($status);
    echo json_encode(['mission'=>'TQG-PED-038a','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." TQG-PED-038a $ref $stage $code\n";
    if(!is_dir("$dir/var") || !@file_put_contents("$dir/var/".gmdate('Y-m').'.log',$line,FILE_APPEND|LOCK_EX))
        error_log(trim($line));
}
function endSession():void {
    $_SESSION=[];
    setcookie(session_name(),'', ['expires'=>1,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
    session_destroy();
}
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
    if($post && (($_SERVER['HTTP_ORIGIN']??'')!=='https://'.$cfg['domain']||($_SERVER['HTTP_X_TQG']??'')!=='038a'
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
    if(!$post&&isset($_GET['archive'])){require_once $dir.'/archives011.php';serve011();}
    $stage='connexion';
    $db=new PDO("mysql:host={$cfg['host']};port=3306;dbname={$cfg['base']};charset=utf8mb4",
        $cfg['user'],$cfg['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    require "$dir/modele38a.php";
    $stage='stockage-prive';
    $lock=fopen(root38a().'/.lock','c');
    if(!$lock||!flock($lock,$post?LOCK_EX:LOCK_SH))throw new RuntimeException();
    if($post){
        $stage='correction';
        $raw=file_get_contents('php://input',false,null,0,8200001);
        if(strlen($raw)>8200000)reply(413,['erreur'=>'Envoi trop volumineux.']);
        $cmd=json_decode($raw,true);
        if(!is_array($cmd))throw new InvalidArgumentException();
        if(($cmd['op']??'')==='migration'){
            $stage='migration';
            $result=migrate38a($db);audit('migration-'.$result['done']);reply(200,$result);
        }
        if(pending38a($db))reply(409,['erreur'=>'Termine la reprise des fichiers.']);
        if(isset($cmd['op']))$result=write38($db,$cmd);
        else{
            must35(!array_intersect(['picture','audio','credit','alt'],array_keys($cmd['changes']??[])));
            $result=write37($db,$cmd);
        }
        audit('fiche-'.$result['dest']);
    }elseif(isset($_GET['version'])){
        $r=get38($db,(string)$_GET['version']);
        must35(in_array($r['mime'],['image/png','image/webp','image/jpeg','audio/mpeg','audio/wav','audio/ogg','audio/webm'],true));
        header('Content-Type: '.$r['mime']);
        header('Content-Length: '.strlen($r['contenu']));
        echo $r['contenu'];exit;
    }elseif(isset($_GET['media'])){
        $type=$_GET['media'];
        must35(in_array($type,['picture','audio'],true));
        $col=$type==='picture'?'photo':'son';
        $query=$db->prepare("SELECT meta FROM irl37_fiche WHERE sens_id=?");
        $query->execute([(int)($_GET['id']??0)]);
        $row=$query->fetch();
        if(!$row||!($hash=json_decode($row['meta'],true)[$type.'Hash']??null))reply(404,['erreur'=>'Média absent']);
        $mime=json_decode($row['meta'],true)[$type.'Mime'];
        must35(in_array($mime,['image/png','image/webp','image/jpeg','audio/mpeg','audio/wav','audio/ogg','audio/webm'],true));
        header('Content-Type: '.$mime);
        echo read38a($hash);exit;
    }else{
        $stage='lecture-038a';
        $n=pending38a($db);
        if($n)reply(200,['remaining'=>$n]);
        $db->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
        $db->beginTransaction();
        $result=read37($db,$dir.'/images33');
        $result['library']=list38($db);
        $result['php']=PHP_VERSION;
        $result['mysql']=$db->getAttribute(PDO::ATTR_SERVER_VERSION);
        $db->commit();
    }
    reply(200,$result);
}catch(Throwable $e){
    if(isset($db)&&$db->inTransaction())$db->rollBack();
    if($e instanceof LexError35)reply(422,['erreur'=>$e->getMessage()]);
    if($e instanceof Linked35)reply(409,['erreur'=>'Retire ce parcours de ses regroupements avant de le supprimer.']);
    if($e instanceof InvalidArgumentException)reply(422,['erreur'=>'Vérifie les champs, les longueurs et les doublons.']);
    if($e instanceof Conflict35)reply(409,['erreur'=>'Données modifiées ailleurs. Copie ton brouillon, puis actualise.']);
    audit('echec-'.($e instanceof PDOException?(int)($e->errorInfo[1]??0):0));
    reply(500,['erreur'=>'Échec pendant la phase '.$stage.'. Vérifie les fichiers et les droits MySQL.']);
}
