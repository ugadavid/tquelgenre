<?php
require __DIR__.'/../ftp/tqg-prive/modele37.php';
$db=new PDO('sqlite::memory:');
foreach(['audio'=>'id','sens_noeud'=>'sens_id,axe,code','v_genres'=>'sens_id INTEGER,accepte_m INTEGER,accepte_f INTEGER','image'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,fichier UNIQUE,texte_alt,credit','collection'=>'id INTEGER PRIMARY KEY AUTOINCREMENT, titre,nature','composition'=>'groupe_id,parcours_id,rang','etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,parcours_id INTEGER,rang,titre','carte'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,rang,sens_id INTEGER NOT NULL,image_id INTEGER','exemple'=>'carte_id INTEGER,rang INTEGER,phrase','regle_etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,groupe,critere,valeur,axe,code','exclusion_etape'=>'etape_id,sens_id','graphie'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,forme,api','sens'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,graphie_id INTEGER,definition,favori INTEGER DEFAULT 0,relecture INTEGER DEFAULT 0,note,audio_id','sens_genre'=>'sens_id,genre','collection_noeud'=>'collection_id,axe,code'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
function check41($ok){if(!$ok)throw new Exception('échec');}
function change49($changes){
 global $db;
 return write37($db,['id'=>1,'revision'=>rev37($db),'changes'=>$changes]);
}
apply35($db,['op'=>'createSense','forme'=>'siphon','definition'=>'Plomberie','genres'=>'M']);
$db->exec("INSERT INTO irl32_v_genres VALUES(1,1,0);UPDATE irl32_sens SET audio_id=1");
change49(['relecture'=>true,'note'=>str_repeat('é',64),'pin'=>true]);
change49(['relecture'=>false,'definition'=>str_repeat('é',150)]);
foreach([['note'=>str_repeat('é',65)],['relecture'=>2],['definition'=>' '],['definition'=>str_repeat('é',151)],['genre'=>'F']] as $changes){
 try{change49($changes);throw new Exception('valeur acceptée');}catch(LexError35|InvalidArgumentException $expected){}
}
check41($db->query('SELECT COUNT(*) FROM irl32_sens WHERE relecture=0 AND favori=1 AND length(note)=64 AND length(definition)=150 AND audio_id=1')->fetchColumn()==1);
change49(['note'=>'']);
check41($db->query('SELECT COUNT(note) FROM irl32_sens')->fetchColumn()==0);
echo "Fiche 049 OK\n";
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
