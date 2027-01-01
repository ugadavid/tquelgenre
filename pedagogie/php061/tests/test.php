<?php
require __DIR__.'/../ftp/tqg-prive/modele35.php';
$db=new PDO('sqlite::memory:');
foreach(['audio'=>'id INTEGER PRIMARY KEY,fichier','image'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,fichier UNIQUE,texte_alt,credit','collection'=>'id INTEGER PRIMARY KEY AUTOINCREMENT, titre,groupe_id INTEGER,rang INTEGER,UNIQUE(groupe_id,rang)','groupe'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,titre','etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,collection_id INTEGER,rang,titre','carte'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,rang,sens_id INTEGER NOT NULL,image_id INTEGER','exemple'=>'carte_id INTEGER,rang INTEGER,phrase','graphie'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,forme,api','sens'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,graphie_id INTEGER,definition,favori INTEGER DEFAULT 0,relecture INTEGER DEFAULT 0,note,audio_id,genre INTEGER DEFAULT 2 CHECK(genre IN (0,1))'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
function check41($ok){if(!$ok)throw new Exception('échec');}
apply35($db,['op'=>'createSense','forme'=>'siphon','definition'=>'Plomberie','genres'=>'M']);
$db->exec("UPDATE irl32_sens SET audio_id=1");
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
require __DIR__.'/modele37.php';
foreach(['v_carte'=>'carte_id,image_ref,etape_id,sens_id,rang'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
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
function create59($name,$genre,$def){
 return (int)explode('/',op52('createSense',0,0,['forme'=>$name,'genres'=>$genre,'definition'=>$def,'distinct'=>true]))[1];
}
function change59($i,$changes){
 global $db;
 return write37($db,['id'=>$i,'changes'=>$changes,'revision'=>rev37($db)]);
}
function reject59($call){
 try{$call();}catch(InvalidArgumentException|LexError35 $e){return;}
 throw new Exception('Aurait dû refuser');
}
reject59(fn()=>op52('createSense',0,0,['forme'=>'oubli','definition'=>'test']));
foreach(['',null,2,'D'] as $bad)reject59(fn()=>create59('oubli',$bad,'test'));
$v=create59('voile','M','Mariée');
$f=create59('voile','F','Bateau');
$a=create59('après-midi','MF','Période');
$m=create59('souris','F','Animal');
$n=create59('souris','F','Périphérique');
change59($a,['definition'=>'Partie du jour']);
change59($v,['genre'=>'F']);change59($v,['genre'=>'M']);
reject59(fn()=>change59($f,['genre'=>null]));
reject59(fn()=>change59(1,['genre'=>'MF']));
$all=array_column(read37($db,'')['data']['senses'],null,'id');
foreach([$v=>'10',$f=>'01',$a=>'11',1=>'10'] as $i=>$pair)check41(($all[$i]['accepte_m'].$all[$i]['accepte_f'])===$pair);
check41($db->query("SELECT COUNT(*) FROM irl32_sens WHERE genre IS NULL")->fetchColumn()===1);
echo "Genres M F MF, homographes, refus et édition partielle OK\n";
function list38($db){return [];}
foreach(["","  ","\t","\u{00a0}\u{202f}","a\0","\xff",str_repeat('é',151),null] as $x)reject59(fn()=>phrase60($x));
check41(phrase60(" \tBonjour\u{202f}!\u{a0}")==="Bonjour\u{202f}!");
check41(phrase60(str_repeat('é',150))===str_repeat('é',150));
check41(count($data['data']['pool'])===count($data['data']['examples']));
echo "Validation 060 OK\n";
$before=rev37($db);
reject59(fn()=>change59(1,['u1'=>['Une correction.',"\u{00a0}"]]));
check41(rev37($db)===$before);
reject59(fn()=>correct35($db,['id'=>1,'rang'=>1,'avant'=>'Le siphon est sec.','phrase'=>"\u{202f}"]));
echo "Lot invalide annulé et correction blanche refusée\n";
$second=create59('souris','F','Animal');
check41($second!==$m);
change59($second,['definition'=>'Périphérique']);
check41($db->query("SELECT COUNT(*) FROM irl32_sens WHERE definition='Périphérique'")->fetchColumn()===2);
foreach(["","  ","\t","\u{a0}\u{202f}"] as $x){
 reject59(fn()=>change59($second,['definition'=>$x]));
 reject59(fn()=>op52('createGroup',0,0,['title'=>$x]));
}
echo "061 définitions identiques acceptées, champs blancs refusés\n";
