<?php
require __DIR__.'/../ftp/tqg-prive/modele35.php';
$db=new PDO('sqlite::memory:');
foreach(['audio'=>'id','v_genres'=>'sens_id INTEGER,accepte_m INTEGER,accepte_f INTEGER','image'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,fichier UNIQUE,texte_alt,credit','collection'=>'id INTEGER PRIMARY KEY AUTOINCREMENT, titre,groupe_id INTEGER,rang INTEGER,UNIQUE(groupe_id,rang)','groupe'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,titre','etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,collection_id INTEGER,rang,titre','carte'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,rang,sens_id INTEGER NOT NULL,image_id INTEGER','exemple'=>'carte_id INTEGER,rang INTEGER,phrase','graphie'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,forme,api','sens'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,graphie_id INTEGER,definition,favori INTEGER DEFAULT 0,relecture INTEGER DEFAULT 0,note,audio_id','sens_genre'=>'sens_id,genre'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
function check41($ok){if(!$ok)throw new Exception('échec');}
apply35($db,['op'=>'createSense','forme'=>'siphon','definition'=>'Plomberie','genres'=>'M']);
$db->exec("INSERT INTO irl32_v_genres VALUES(1,1,0);UPDATE irl32_sens SET audio_id=1");
apply35($db,['op'=>'create','nature'=>'P','title'=>'Test']);
apply35($db,['op'=>'addStep','book'=>1,'title'=>'Test']);
apply35($db,['op'=>'attach','book'=>1,'step'=>1,'target'=>1,'title'=>'Le siphon fuit.']);
apply35($db,['op'=>'copyStep','book'=>1,'step'=>1,'title'=>'Copie']);
check41($db->query('SELECT COUNT(*) FROM irl32_carte c JOIN irl32_exemple e ON e.carte_id=c.id WHERE c.sens_id=1')->fetchColumn()==2);
echo "Cartes 050 OK\n";
correct35($db,['id'=>1,'rang'=>1,'avant'=>'Le siphon fuit.','phrase'=>'Le siphon est sec.']);
check41($db->query("SELECT phrase FROM irl32_exemple WHERE carte_id=2")->fetchColumn()==='Le siphon fuit.');
check41($db->query("SELECT phrase FROM irl32_exemple WHERE carte_id=1")->fetchColumn()==='Le siphon est sec.');
echo "Correction isolée OK\n";
function op52($op,$b=0,$target=0,$opts=[]){
 global $db;
 return write35($db,['revision'=>revision35($db),'op'=>$op,'book'=>$b,'target'=>$target]+$opts)['dest'];
}
function member52($id){
 global $db;
 return $db->query('SELECT groupe_id,rang FROM irl32_collection WHERE id='.$id)->fetch(PDO::FETCH_NUM);
}
check41(op52('createGroup',0,0,['title'=>'Maison'])==='group/1');
op52('createGroup',0,0,['title'=>'Cuisine']);
op52('renameGroup',2,0,['title'=>'Travaux']);
op52('join',1,1);
op52('create',0,1,['title'=>'test 2']);
op52('moveChild',1,2,['delta'=>-1]);
check41(member52(2)===[1,1] && member52(1)===[1,2]);
op52('assign',1,2);
check41(member52(1)===[2,1]);
foreach([['join',1,1,[]],['assign',1,99,[]],['renameGroup',1,0,['title'=>str_repeat('é',65)]]] as $args){
 try{op52(...$args);throw new Exception('invalide accepté');}catch(InvalidArgumentException $expected){}
}
check41(op52('copyGroup',2,0,['title'=>'Copie'])==='group/3');
check41(member52(3)===[3,1] && member52(1)===[2,1]);
op52('leave',2,1);
check41(member52(1)===[null,null]);
op52('deleteGroup',1,0,['confirm'=>1]);
check41(member52(2)===[null,null]);
check41($db->query('SELECT COUNT(*) FROM irl32_exemple')->fetchColumn()==4);
echo "Groupes 052 OK\n";
op52('moveStep',1,0,['step'=>2,'delta'=>-1]);
check41($db->query('SELECT id FROM irl32_etape WHERE collection_id=1 ORDER BY rang')->fetchAll(PDO::FETCH_COLUMN)==[2,1]);
check41($db->query('SELECT COUNT(*) FROM irl32_etape WHERE collection_id=3')->fetchColumn()==2);
echo "Étapes 053 OK\n";
foreach(['createGroup'=>0,'renameGroup'=>2,'copyGroup'=>2,'create'=>0,'rename'=>1,'copy'=>1,'addStep'=>1,'renameStep'=>1,'copyStep'=>1] as $op=>$b){
 $title=str_repeat('é',63).'🪚';
 try{op52($op,$b,0,['title'=>$title.'a','step'=>1]);throw new Exception("65 accepté $op");}catch(InvalidArgumentException $expected){}
 op52($op,$b,0,['title'=>$title,'step'=>1]);
}
echo "Titres 054 OK\n";
require __DIR__.'/../ftp/tqg-prive/modele37.php';
function list38($db){return [];}
foreach(['v_carte'=>'carte_id,image_ref','v_exemple'=>'carte_id,rang','v_selection'=>'etape_id,sens_id,manuel'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
$data=read37($db,'');
check41(!array_intersect(['rules','nodes','excluded','tags','edges','labels'],array_keys($data['data'])));
foreach(['rule','unrule','exclude','include'] as $op){
 try{apply35($db,['op'=>$op,'book'=>1,'step'=>1,'target'=>1]);throw new Exception($op);}catch(InvalidArgumentException $expected){}
}
echo "Lecture 039 et refus des opérations retirées OK\n";
write37($db,['id'=>1,'revision'=>$data['revision'],'changes'=>['pin'=>true,'note'=>'Relire','relecture'=>true]]);
$again=read37($db,'');
check41($again['extra'][1]['pin'] && $again['extra'][1]['note']==='Relire' && $again['extra'][1]['relecture']);
try{write37($db,['id'=>1,'revision'=>$again['revision'],'changes'=>['pin'=>false,'tags'=>[]]]);throw new Exception('Ancienne action acceptée');}catch(InvalidArgumentException $expected){}
check41(read37($db,'')['extra'][1]['pin']);
echo "Favori, note, relecture et annulation OK\n";
