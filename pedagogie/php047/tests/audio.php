<?php
if(PHP_SAPI!=='cli')exit(1);
$tmp=sys_get_temp_dir().'/tqg47-'.bin2hex(random_bytes(6));
mkdir($tmp);
foreach(['modele35','modele37','modele38a'] as $name)copy(__DIR__."/../ftp/tqg-prive/$name.php","$tmp/$name.php");
require "$tmp/modele38a.php";
$db=new PDO('sqlite::memory:');
$db->exec('PRAGMA foreign_keys=ON');
foreach(['image'=>'id','collection'=>'id','composition'=>'groupe_id,rang','etape'=>'id','usage'=>'id','exemple'=>'usage_id,rang','regle_etape'=>'id','exclusion_etape'=>'etape_id,sens_id','collection_noeud'=>'collection_id,axe,code','graphie'=>'id INTEGER PRIMARY KEY,forme','audio'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,fichier UNIQUE','sens'=>'id INTEGER PRIMARY KEY,graphie_id INTEGER,audio_id INTEGER REFERENCES irl32_audio(id)','sens_genre'=>'sens_id,genre','besoin'=>'id','besoin_genre'=>'besoin_id,genre','sens_noeud'=>'sens_id,axe,code','v_genres'=>'sens_id INTEGER,accepte_m INTEGER,accepte_f INTEGER'] as $t=>$fields)$db->exec("CREATE TABLE irl32_$t ($fields)");
$db->exec("INSERT INTO irl32_graphie VALUES(1,'souris'),(2,'voile'),(3,'après-midi');
INSERT INTO irl32_sens VALUES(1,1,NULL),(2,1,NULL),(3,2,NULL),(4,2,NULL),(5,3,NULL);
INSERT INTO irl32_v_genres VALUES(1,0,1),(2,0,1),(3,1,0),(4,0,1),(5,1,1)");
function ok47($value){if(!$value)throw new Exception('échec');}
function go47($i,$op,$params=[]){
 global $db;
 $b=pack('a4Va8VvvVVvva4V','RIFF',4036,'WAVEfmt ',16,1,1,8000,16000,2,16,'data',4000).str_repeat("ab",2000);
 return write38($db,$params+['revision'=>rev37($db),'id'=>$i,'op'=>$op,'src'=>'data:application/octet-stream;base64,'.base64_encode($b)]);
}
$old=rev37($db);
go47(1,'publish');
try{go47(2,'share',['key'=>1,'revision'=>$old]);throw new Exception();}catch(Conflict35){}
go47(2,'share',['key'=>1]);
go47(3,'publish');
try{go47(4,'share',['key'=>2]);throw new Exception();}catch(LexError35){}
go47(4,'publish');go47(5,'publish');
ok47(array_column(list38($db),'id')===[1,1,2,3,4]);
$first=path47(list38($db)[0]['fichier']);
try{go47(1,'publish');throw new Exception();}catch(LexError35){}
try{go47(1,'publish',['src'=>'data:application/octet-stream;base64,QQ==']);throw new Exception();}catch(InvalidArgumentException){}
ok47(count(glob($tmp.'/sons/*/*/*/*.wav'))===4);
go47(2,'publish',['shared'=>true]);
ok47(!file_exists($first));
$rows=list38($db);
ok47($rows[0]['id']===$rows[1]['id']);
go47(1,'detach');
ok47(is_file(path47($rows[1]['fichier'])));
foreach([2,3,4,5] as $i)go47($i,'detach');
ok47(!list38($db)&&!glob($tmp.'/sons/*/*/*/*.wav'));
foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($tmp,FilesystemIterator::SKIP_DOTS),RecursiveIteratorIterator::CHILD_FIRST) as $f)$f->isDir()?rmdir($f->getPathname()):unlink($f->getPathname());
rmdir($tmp);
echo "Audio OK\n";
