<?php
declare(strict_types=1);
require __DIR__.'/../ftp/tqg-prive/modele38a.php';
require __DIR__.'/../ftp/tqg-prive/galerie46.php';
function check64($v){if(!$v)throw new RuntimeException('Échec du contrôle');}
$db=new PDO('sqlite::memory:');
$db->exec("CREATE TABLE irl32_graphie(id,forme,api);
CREATE TABLE irl32_sens(id INTEGER PRIMARY KEY,graphie_id,genre,definition,note,relecture,favori,audio_id INTEGER);
CREATE TABLE irl32_audio(id INTEGER PRIMARY KEY,fichier);
CREATE TABLE irl32_image(id INTEGER PRIMARY KEY,fichier,texte_alt,credit);
CREATE TABLE irl32_groupe(id INTEGER PRIMARY KEY,titre);
CREATE TABLE irl32_collection(id,titre,groupe_id,rang);
CREATE TABLE irl32_etape(id,titre,collection_id,rang);
CREATE TABLE irl32_carte(id INTEGER PRIMARY KEY,etape_id,sens_id,image_id,rang);
CREATE TABLE irl32_exemple(carte_id INTEGER,rang INTEGER,phrase);
CREATE VIEW irl32_v_carte AS SELECT id carte_id,etape_id,sens_id,rang,'test.webp' image_ref FROM irl32_carte;
INSERT INTO irl32_graphie VALUES(1,'siphon',NULL);
INSERT INTO irl32_sens VALUES(37,1,0,'Test',NULL,0,0,1),(38,1,0,'Autre',NULL,0,0,1);
INSERT INTO irl32_audio VALUES(1,'test.wav');
INSERT INTO irl32_image VALUES(1,'test.webp',NULL,NULL);
INSERT INTO irl32_carte VALUES(1,1,37,1,1);
INSERT INTO irl32_exemple VALUES(1,1,'Avant');");
check64(write35($db,['op'=>'createGroup','title'=>'Test'])===['dest'=>'group/1']);
check64(write37($db,['id'=>37,'changes'=>['pin'=>true,'note'=>'OK','relecture'=>true]])===['dest'=>37]);
try{write37($db,['id'=>37,'changes'=>['pin'=>false,'note'=>str_repeat('a',65)]]);throw new LogicException();}catch(LexError35 $e){}
$r=read37($db);
check64($r['extra'][37]['pin']&&$r['extra'][37]['relecture']&&$r['extra'][37]['note']==='OK');
check64($r['data']===read35($db)['data']&&count($r['library'])===2&&!isset($r['revision']));
correct35($db,['id'=>1,'rang'=>1,'avant'=>'Avant','phrase'=>'Après']);
try{correct35($db,['id'=>1,'rang'=>1,'avant'=>'Avant','phrase'=>'Non']);throw new LogicException();}catch(Conflict35 $e){}
check64(write46($db,['galerie'=>'edit','image'=>1,'alt'=>'Test'])['dest']===1);
check64(write38($db,['op'=>'detach','id'=>37])['dest']===37);
$r=read37($db);
check64(count($r['library'])===1&&!isset($r['extra'][37]['audioMime'])&&$r['extra'][38]['audioMime']==='audio/wav');
check64($r['data']['examples'][0]['phrase']==='Après'&&$r['data']['illustrations'][0]['texte_alt']==='Test');
echo "Recette PHP 064 OK\n";
