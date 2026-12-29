<?php
declare(strict_types=1);
// TQG-PED-013 • Lecture et écriture des Coulisses.
ini_set('display_errors','0');
ini_set('log_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
header('Referrer-Policy: no-referrer');
$ref=bin2hex(random_bytes(6));
$stage='initialisation';
header('X-TQG-Studio: 013a');
header('X-TQG-Ref: '.$ref);
$dir=dirname(__DIR__,3).'/tqg-prive';
function reply(int $status,array $data): never {
    global $ref,$stage;
    if($status>=400){audit('http-'.$status);$data['etape']=$stage;}
    http_response_code($status);
    echo json_encode(['mission'=>'TQG-PED-013','revision'=>'013a','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." TQG-PED-013a $ref $stage $code\n";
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
    if(!is_file("$dir/config.php")||!is_file("$dir/diagnostic.php")||!is_file("$dir/inventaire.php")
       ||!is_writable("$dir/var"))throw new RuntimeException();
    $cfg=require "$dir/config.php";
    foreach(['domain','host','base','user','password','digest'] as $k)
        if(!is_string($cfg[$k]??null)||$cfg[$k]==='')throw new RuntimeException();
    if(!preg_match('/^[a-z0-9.-]+$/Di',$cfg['host'])||!preg_match('/^[a-z0-9_]+$/Di',$cfg['base'])
       ||!preg_match('/^[a-f0-9]{64}$/D',$cfg['digest']))throw new RuntimeException();
    if(strtolower($_SERVER['HTTP_HOST']??'')!==$cfg['domain'])reply(403,['erreur'=>'Domaine inattendu.']);
    $post=$_SERVER['REQUEST_METHOD']==='POST';
    if($post){
        $stage='origine';
        if(($_SERVER['HTTP_ORIGIN']??'')!=='https://'.$cfg['domain']||($_SERVER['HTTP_X_TQG']??'')!=='013')
            reply(403,['erreur'=>'Origine ou en-tête Studio refusé.']);
        $stage='format';
        $mime=strtolower(trim(explode(';',$_SERVER['CONTENT_TYPE']??'')[0]));
        $allowed=($_GET['op']??'')==='deposer'?['multipart/form-data','audio/wav']:['application/json'];
        if(!in_array($mime,$allowed,true))reply(415,['erreur'=>'Format de requête incompatible.']);
    }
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

    require "$dir/voix.php";
    $result=studio13($cfg,$dir,$post,$stage);
    audit('ok');
    reply(200,$result);
} catch(ErreurVoix $e){
    audit('refus-'.$e->getCode());
    reply($e->getCode(),['erreur'=>$e->getMessage()]);
} catch(Throwable $e){
    audit('echec-'.($e instanceof PDOException?(int)($e->errorInfo[1]??0):0));
    reply(503,['erreur'=>'Studio indisponible. Vérifie la configuration, les droits et le journal privé.','etape'=>$stage]);
}
