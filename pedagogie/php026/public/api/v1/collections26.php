<?php
declare(strict_types=1);
// TQG-PED-026 • Lecture et écriture des Coulisses.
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
    echo json_encode(['mission'=>'TQG-PED-026','ref'=>$ref]+$data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
    exit;
}
function audit(string $code): void {
    global $ref,$dir,$stage;
    $line=gmdate('c')." TQG-PED-026 $ref $stage $code\n";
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
    if($post && (($_SERVER['HTTP_ORIGIN']??'')!=='https://'.$cfg['domain']||($_SERVER['HTTP_X_TQG']??'')!=='026'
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
    require "$dir/galerie20.php";
    require "$dir/jardin23.php";
    require "$dir/axes25.php";
    $cmd=['op'=>'lire'];
    if($post){
        $body=file_get_contents('php://input',false,null,0,8000001);
        if(strlen($body)>8000000)reply(413,['erreur'=>'Export supérieur à 8 Mo.']);
        $cmd=json_decode($body,true,16);
        ensure23(is_array($cmd)&&in_array($cmd['op']??null,['installer','enregistrer'],true));
    }
    $stage='connexion';
    $db=new PDO("mysql:host={$cfg['host']};port=3306;dbname={$cfg['base']};charset=utf8mb4",
        $cfg['user'],$cfg['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_BOTH,PDO::ATTR_EMULATE_PREPARES=>false]);
    require "$dir/collections26.php";
    $stage='installation';
    if($cmd['op']==='installer'){
        $db->exec("CREATE TABLE IF NOT EXISTS irl_collection_revision (revision BIGINT UNSIGNED PRIMARY KEY,instant TIMESTAMP DEFAULT CURRENT_TIMESTAMP,acteur INT NOT NULL,contenu JSON NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    }
    if(!$post&&!$db->query("SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name='irl_collection_revision'")->fetchColumn())reply(200,['installer'=>true]);
    $db->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
    $db->beginTransaction();
    $row=$db->query('SELECT revision,contenu FROM irl_collection_revision ORDER BY revision DESC LIMIT 1'.($post?' FOR UPDATE':''))->fetch();
    $revision=(int)($row[0]??0);
    if(!$revision&&!$post){$db->rollBack();reply(200,['installer'=>true]);}
    $stage='catalogue';
    [$cards,$ids]=catalog23($db);
    $axes=[];
    if(!$post)foreach(['M01','M02','M03'] as $axis)$axes[$axis]=wire23(read24($db,$ids,$axis));
    $stage=$cmd['op'];
    if($post){
        ensure23($revision?($cmd['op']==='enregistrer'&&($cmd['revision']??null)===$revision):$cmd['op']==='installer','Révision périmée. Exporte ton brouillon avant de recharger.',409);
        $data=$revision?($cmd['data']??null):json_decode(file_get_contents("$dir/depart26.json"),true,16,JSON_THROW_ON_ERROR);
        validate26($data,$ids);
        $revision++;
        $raw=json_encode($data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
        ensure23(strlen($raw)<7800000,'Bibliothèque trop volumineuse.',413);
        $db->prepare('INSERT INTO irl_collection_revision(revision,acteur,contenu) VALUES(?,1,?)')->execute([$revision,$raw]);
        $stored=json_decode($db->query('SELECT contenu FROM irl_collection_revision WHERE revision='.$revision)->fetchColumn(),true,16,JSON_THROW_ON_ERROR);
        ensure23($stored==$data,'Échec de relecture.',500);
    }else{
        $data=json_decode($row[1],true,16,JSON_THROW_ON_ERROR);
        validate26($data,$ids);
    }
    $db->commit();
    audit('ok-'.$revision);
    reply(200,compact('data','revision')+($post?[]:compact('cards','axes')));
} catch(Throwable $e){
    if(isset($db)&&$db->inTransaction())$db->rollBack();
    $sql=$e instanceof PDOException?(int)($e->errorInfo[1]??0):0;
    audit('echec-'.$sql);
    if($e instanceof JError)reply($e->getCode(),['erreur'=>$e->getMessage()]);
    reply(503,['erreur'=>$stage==='installation'?'Installation du Jardin non confirmée. Vérifie la 025 et les droits sur irl_collection_revision.':'Opération non confirmée. Recharge avant de réessayer.','etape'=>$stage]);
}
