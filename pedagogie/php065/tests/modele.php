<?php
declare(strict_types=1);
require_once __DIR__.'/../ftp/tqg-prive/coulisses/commun.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/exemples.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/bibliotheque.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/dictionnaire.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/lecture.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/audio.php';
require_once __DIR__.'/../ftp/tqg-prive/coulisses/images.php';
function verifierTest($v){if(!$v)throw new RuntimeException('Échec du contrôle');}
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
verifierTest(enregistrerBibliotheque($db,['op'=>'createGroup','title'=>'Test'])===['dest'=>'group/1']);
verifierTest(enregistrerFiche($db,['id'=>37,'changes'=>['pin'=>true,'note'=>'OK','relecture'=>true]])===['dest'=>37]);
try{enregistrerFiche($db,['id'=>37,'changes'=>['pin'=>false,'note'=>str_repeat('a',65)]]);throw new LogicException();}catch(ErreurSaisie $e){}
$r=lireCoulisses($db);
verifierTest($r['extra'][37]['pin']&&$r['extra'][37]['relecture']&&$r['extra'][37]['note']==='OK');
verifierTest($r['data']===lireBibliotheque($db)['data']&&count($r['library'])===2&&!isset($r['revision']));
corrigerExemple($db,['id'=>1,'rang'=>1,'avant'=>'Avant','phrase'=>'Après']);
try{corrigerExemple($db,['id'=>1,'rang'=>1,'avant'=>'Avant','phrase'=>'Non']);throw new LogicException();}catch(ConflitExemple $e){}
verifierTest(enregistrerImage($db,['galerie'=>'edit','image'=>1,'alt'=>'Test'])['dest']===1);
verifierTest(enregistrerAudio($db,['op'=>'detach','id'=>37])['dest']===37);
$r=lireCoulisses($db);
verifierTest(count($r['library'])===1&&!isset($r['extra'][37]['audioMime'])&&$r['extra'][38]['audioMime']==='audio/wav');
verifierTest($r['data']['examples'][0]['phrase']==='Après'&&$r['data']['illustrations'][0]['texte_alt']==='Test');
echo "Recette PHP 065 OK\n";
verifierTest(enregistrerFiche($db,['id'=>37,'changes'=>['definition'=>'Test corrigé']])['dest']===37);
verifierTest($db->query('SELECT definition FROM irl32_sens WHERE id=37')->fetchColumn()==='Test corrigé');
verifierTest(enregistrerBibliotheque($db,['op'=>'editSense','sense'=>37,'forme'=>'siphon','definition'=>'Test','genres'=>'M'])['dest']==='sense/37');
verifierTest(cheminAudio('s/i/p/siphon-1.wav')===realpath(__DIR__.'/../ftp/tqg-prive').'/sons/s/i/p/siphon-1.wav');
echo "Dictionnaire et chemin du Studio OK\n";
