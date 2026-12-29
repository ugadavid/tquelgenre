<?php
declare(strict_types=1);
// TQG-PED-010 • Seul point d'entrée de l'API.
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
    echo json_encode(['mission'=>'TQG-PED-010','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." TQG-PED-010 $ref $stage $code\n";
    if(!is_dir("$dir/var") || !@file_put_contents("$dir/var/".gmdate('Y-m').'.log',$line,FILE_APPEND|LOCK_EX))
        error_log(trim($line));
}
function endSession():void {
    $_SESSION=[];
    setcookie(session_name(),'', ['expires'=>1,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
    session_destroy();
}
function loginAllowed(string $key,string $digest,string $folder):bool {
    $id=substr(hash_hmac('sha256',$_SERVER['REMOTE_ADDR']??'unknown',$digest),0,24);
    $fp=fopen("$folder/limite-$id.json",'c+');
    if(!$fp||!flock($fp,LOCK_EX))throw new RuntimeException();
    try {
        $times=json_decode(stream_get_contents($fp),true)?:[];
        $times=array_values(array_filter($times,fn($t)=>$t>time()-600));
        if(count($times)>=8) {audit('temporisation');reply(429,['erreur'=>'Huit essais infructueux. Réessaie dans dix minutes.']);}
        $ok=hash_equals($digest,hash('sha256',$key));
        if($ok)$times=[];else $times[]=time();
        rewind($fp);
        if(!ftruncate($fp,0)||!fwrite($fp,json_encode($times)))throw new RuntimeException();
        return $ok;
    }finally{fclose($fp);}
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
    $action=$_GET['action']??'';
    $routes=['session'=>'GET','login'=>'POST','logout'=>'POST','diagnostic'=>'GET','siphon'=>'GET'];
    if(!is_string($action)||!isset($routes[$action]))reply(404,['erreur'=>'Route inconnue.']);
    if($_SERVER['REQUEST_METHOD']!==$routes[$action]){header('Allow: '.$routes[$action]);reply(405,['erreur'=>'Méthode refusée.']);}
    if($routes[$action]==='POST' && (($_SERVER['HTTP_ORIGIN']??'')!=='https://'.$cfg['domain']
       ||($_SERVER['HTTP_X_TQG']??'')!=='010'||!str_starts_with($_SERVER['CONTENT_TYPE']??'','application/json')))
        reply(403,['erreur'=>'Origine ou format refusé.']);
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
    if($action==='session')reply(200,['connecte'=>$authenticated]);
    if($action==='login'){
        $stage='authentification';
        $body=json_decode(file_get_contents('php://input',false,null,0,1024),true);
        $key=$body['cle']??'';
        if(!is_string($key)||!loginAllowed($key,$cfg['digest'],"$dir/var")){
            audit('refus');reply(401,['erreur'=>'Clé d’administration incorrecte.']);
        }
        if(!session_regenerate_id(true))throw new RuntimeException();
        $_SESSION=['credential'=>hash('sha256',$cfg['digest']),'last'=>time(),'start'=>time()];
        audit('ouverture');reply(200,['connecte'=>true]);
    }
    if($action==='logout'){endSession();audit('fermeture');reply(200,['connecte'=>false]);}
    if(!$authenticated)reply(401,['erreur'=>'Identification nécessaire.']);
    $_SESSION['last']=time();
    session_write_close();
    require "$dir/diagnostic.php";
    $result=inspectDb($cfg,$stage);
    audit($result['conforme']?'conforme':'ecart');
    reply(200,$action==='siphon'?['siphon'=>$result['siphon']]:$result+['php'=>PHP_VERSION,'utc'=>gmdate('c')]);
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
