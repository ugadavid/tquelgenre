<?php
declare(strict_types=1);
// TQG-PED-011 • Lecture des Coulisses.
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
    echo json_encode(['mission'=>'TQG-PED-011','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." TQG-PED-011 $ref $stage $code\n";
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
    if($_SERVER['REQUEST_METHOD']!=='GET'){header('Allow: GET');reply(405,['erreur'=>'Méthode refusée.']);}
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
    require "$dir/corpus.php";
    $result=readCorpus($cfg,$stage);
    audit('lecture');
    reply(200,$result+['utc'=>gmdate('c')]);
} catch(Throwable $e) {
    $code=$e instanceof PDOException?(int)($e->errorInfo[1]??0):0;
    audit('echec-'.$code);
    $message=match($stage){
        'configuration'=>'Vérifie le dossier privé, le fichier config.php et les droits sur var.',
        'session','authentification'=>'Vérifie les sessions PHP et les droits du dossier privé var.',
        'pdo'=>'Extension PDO MySQL indisponible.',
        'connexion'=>match($code){1045,1044=>'Accès MySQL refusé. Vérifie le compte et ses droits.',1049=>'Base inconnue. Vérifie son nom.',default=>'Connexion MySQL impossible. Vérifie le serveur et les paramètres privés.'},
        default=>'Vérifie les droits de lecture et les objets de TQG-PED-009.'
    };
    reply(503,['erreur'=>$message,'etape'=>$stage]);
}
