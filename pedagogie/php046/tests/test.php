<?php
require __DIR__.'/../ftp/tqg-prive/modele35.php';
$db=new PDO('sqlite::memory:');
foreach(['image'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,fichier UNIQUE,texte_alt,credit','collection'=>'id INTEGER PRIMARY KEY AUTOINCREMENT, titre,nature','composition'=>'groupe_id,parcours_id,rang','etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,parcours_id INTEGER,rang,titre','usage'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,rang,sens_id INTEGER,besoin_id,image_id INTEGER','exemple'=>'usage_id INTEGER,rang INTEGER,phrase','regle_etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,groupe,critere,valeur,axe,code','exclusion_etape'=>'etape_id,sens_id','graphie'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,forme,api','sens'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,graphie_id,libelle,definition','sens_genre'=>'sens_id,genre','collection_noeud'=>'collection_id,axe,code'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
function check41($ok){if(!$ok)throw new Exception('échec');}
$db->exec("INSERT INTO irl32_collection VALUES(2100000000,'Ancienne','P')");
$b=2100000001;
check41(apply35($db,['op'=>'create','nature'=>'P','title'=>'Test'])==="book/$b");
check41(apply35($db,['op'=>'createSense','forme'=>'siphon','libelle'=>'Plomberie','api'=>'si.fɔ̃','genres'=>'M'])==='sense/1');
check41(apply35($db,['op'=>'addStep','book'=>$b,'title'=>'Test'])==='step/1');
apply35($db,['op'=>'attach','book'=>$b,'step'=>1,'target'=>1,'title'=>'Le siphon fuit.']);
apply35($db,['op'=>'rule','book'=>$b,'step'=>1,'group'=>1,'criterion'=>'GENRE','title'=>'M']);
check41(apply35($db,['op'=>'copy','book'=>$b,'title'=>'Copie'])==='book/2100000002');
check41($db->query('SELECT COUNT(*) FROM irl32_exemple e JOIN irl32_usage u ON u.id=e.usage_id JOIN irl32_etape t ON t.id=u.etape_id JOIN irl32_regle_etape r ON r.etape_id=t.id JOIN irl32_sens s ON s.id=u.sens_id JOIN irl32_graphie g ON g.id=s.graphie_id AND g.api IS NOT NULL')->fetchColumn()==2);
echo "OK\n";
$v=['id'=>1,'rang'=>1,'avant'=>'Le siphon fuit.','phrase'=>str_repeat('é',150)];
check41(correct35($db,$v)['phrase']===$v['phrase']);
$v['avant']=$v['phrase']; $v['phrase'].='x';
try{correct35($db,$v);throw new Exception('151 accepté');}catch(InvalidArgumentException $ok){}
check41($db->query('SELECT phrase FROM irl32_exemple WHERE usage_id=1')->fetchColumn()===$v['avant']);
apply35($db,['op'=>'createSense','forme'=>'siphon','libelle'=>'Cuisine','distinct'=>true,'genres'=>'M']);
check41($db->query('SELECT COUNT(*) FROM irl32_sens s JOIN irl32_graphie g ON g.id=s.graphie_id WHERE g.api IS NOT NULL')->fetchColumn()==2);
foreach([[40,64],[41,64],[40,65]] as [$w,$a]){
 try{apply35($db,['op'=>'createSense','forme'=>str_repeat('é',$w),'libelle'=>'Test','api'=>str_repeat('ɛ',$a),'genres'=>'M']);check41($w===40&&$a===64);}
 catch(InvalidArgumentException $e){check41($w>40||$a>64);}
}
echo "40/64 OK\n";
$tmp=sys_get_temp_dir().'/tqg'.bin2hex(random_bytes(6));
mkdir($tmp);mkdir("$tmp/images33");
copy(__DIR__.'/../ftp/tqg-prive/galerie46.php',"$tmp/galerie46.php");
require "$tmp/galerie46.php";
foreach(['modele37','modele38a'] as $name)copy(__DIR__."/../ftp/tqg-prive/$name.php","$tmp/$name.php");
touch("$tmp/stockage38a.php");
touch("$tmp/modele35.php");
require "$tmp/modele38a.php";
$db->exec("CREATE TABLE irl38a_media(id);CREATE TABLE irl32_sens_noeud(sens_id,axe,code);CREATE TABLE irl32_besoin(id);CREATE TABLE irl32_besoin_genre(besoin_id,genre)");
function go46($op,$args=[]){
 global $db;
 return write46($db,$args+['galerie'=>$op,'revision'=>rev37($db),'image'=>1]);
}
$before=rev37($db);
$img='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a66QAAAAASUVORK5CYII=';
go46('import',['nom'=>'siphon','base64'=>$img]);
check41(check46($db)===['total'=>1,'absentes'=>[]]);
try{go46('delete',['revision'=>$before]);throw new Exception();}catch(Conflict35){}
foreach([1,2] as $i)go46('attach',['carte'=>$i]);
go46('edit',['alt'=>str_repeat('é',100),'credit'=>str_repeat('x',126)]);
try{go46('edit',['alt'=>str_repeat('é',101)]);throw new Exception();}catch(InvalidArgumentException){}
go46('detach',['carte'=>1]);
check41($db->query('SELECT COUNT(*) FROM irl32_usage WHERE image_id=1')->fetchColumn()==1);
try{go46('delete');throw new Exception();}catch(LexError35){}
go46('detach',['carte'=>2]);
go46('delete');
check41(!file_exists("$tmp/images33/s/i/p/siphon-1.png"));
try{path46('images/../config.php');throw new Exception();}catch(InvalidArgumentException){}
foreach(glob("$tmp/*.php") as $file)unlink($file);
foreach(['/images33/s/i/p','/images33/s/i','/images33/s','/images33',''] as $s)rmdir($tmp.$s);
echo "Galerie OK\n";
