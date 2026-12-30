<?php
require __DIR__.'/../tqg-prive/modele37.php';
function check37($ok){if(!$ok)throw new RuntimeException('Échec');}
$sql=file_get_contents($argv[1]);
$m=file_get_contents(__DIR__.'/../installation.sql');
if(getenv('TEST_SOCKET37')){
 $db=new PDO('mysql:unix_socket='.getenv('TEST_SOCKET37').';charset=utf8mb4','root','',[PDO::ATTR_EMULATE_PREPARES=>false]);
 $db->exec('CREATE DATABASE recette037');$db->exec('USE recette037');
 $db->exec($sql);$db->exec($m);$db->exec($m);
}else{
 $db=new PDO('sqlite::memory:');
 $db->sqliteCreateFunction('CHAR_LENGTH',fn($s)=>strlen((string)$s));
 $db->exec('PRAGMA foreign_keys=ON');
 $sql=preg_replace('/SET NAMES utf8mb4;| ENGINE=InnoDB [^;]+;/',';',$sql.$m);
 $db->exec(str_replace(['SQL SECURITY INVOKER ','UNION DISTINCT','START TRANSACTION'],['','UNION','BEGIN'],$sql));
}
$r=read37($db,$argv[2]);
check37(count($r['data']['books'])===304);
file_put_contents($argv[3],json_encode($r));
$photo='data:image/webp;base64,'.reset($r['images']);
$audio='data:audio/wav;base64,'.base64_encode("RIFF\x24\0\0\0WAVEfmt ".str_repeat("\0",28));
$v=['id'=>37,'revision'=>$r['revision'],'changes'=>['plural'=>'siphons','api'=>'si.fɔ̃','note'=>'Contrôle ✨','status'=>'À revoir','pin'=>true,'tags'=>['M02-F07.09'],'u170'=>['Test 037','Deuxième exemple'],'picture'=>$photo,'audio'=>$audio]];
$w=write37($db,$v);
try{write37($db,$v);check37(false);}catch(Conflict35){}
$a=read37($db,$argv[2]);check37($a['revision']===$w['revision']);
check37($a['extra'][37]['plural']==='siphons'&&$a['extra'][37]['pin']&&$a['extra'][37]['original']==='fiche37/37');
check37($db->query('SELECT photo FROM irl37_fiche')->fetchColumn()===base64_decode(explode(',',$photo)[1]));
check37(count(array_filter($a['data']['examples'],fn($x)=>$x['usage_id']==170))===2);
check37(count(array_filter($a['data']['tags'],fn($x)=>$x['sens_id']==37))===1);
foreach([['tags'=>['M02-FAUX']],['u1'=>['Erreur']],['audio'=>'faux']] as $bad){
 try{write37($db,['id'=>37,'revision'=>$a['revision'],'changes'=>['name'=>'Erreur']+$bad]);check37(false);}catch(InvalidArgumentException){}
 check37(rev37($db)===$w['revision']);
}
write37($db,['id'=>37,'revision'=>$w['revision'],'changes'=>['picture'=>null,'audio'=>null]]);
check37(read37($db,$argv[2])['extra'][37]['original']===$r['extra'][37]['original']);
echo "OK ".$db->getAttribute(PDO::ATTR_DRIVER_NAME)."\n";
