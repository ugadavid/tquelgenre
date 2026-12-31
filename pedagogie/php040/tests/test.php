<?php
// Exécuter uniquement dans une copie temporaire isolée avec modele35.php et definitions35.json.
require __DIR__.'/../ftp/tqg-prive/modele38a.php';
$db=new PDO('sqlite::memory:');
function check040($v){if(!$v)throw new Exception('échec');}
foreach(['collection'=>'id,titre,nature,code_atlas','composition'=>'groupe_id,parcours_id,rang','etape'=>'id,titre,parcours_id,rang','usage'=>'id,etape_id,sens_id,besoin_id,rang','exemple'=>'usage_id,rang,phrase,genre_illustre','regle_etape'=>'id,groupe','exclusion_etape'=>'etape_id,sens_id','collection_noeud'=>'collection_id,axe,code','graphie'=>'id,forme','prononciation'=>'id,api','sens'=>'id,graphie_id,libelle,definition,prononciation_id,image_ref,texte_alt,favori,note_personnelle,pluriel,statut_relecture,image_precedente,texte_alt_precedent','sens_genre'=>'sens_id,genre','besoin'=>'id,forme,precision_sens','besoin_genre'=>'besoin_id,genre','sens_noeud'=>'sens_id,axe,code','noeud'=>'axe,code','arete'=>'axe','v_genres'=>'sens_id,accepte_m,accepte_f','v_carte'=>'usage_id,image_ref','v_priorite'=>'besoin_id,parcours,emplois','v_exemple'=>'usage_id,rang','v_selection'=>'etape_id,sens_id,manuel'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name (".preg_replace("/\\bid\\b/","id INTEGER",$cols).")");
$db->exec("CREATE TABLE irl38a_media(id,sens_id INTEGER,cible,empreinte,mime,titre,alternative,credit,retenu,cree,octets);
INSERT INTO irl32_graphie VALUES(1,'siphon');
INSERT INTO irl32_sens(id,graphie_id,image_ref,texte_alt,favori) VALUES(1,1,'original','avant',0);
INSERT INTO irl32_v_genres VALUES(1,1,0)");
function data040(){global $db;return read37($db,__DIR__)['extra'][1];}
function send040($v){global $db;$v+=['id'=>1,'revision'=>rev37($db)];return isset($v['op'])?write38($db,$v):write37($db,$v);}
check040(!data040()['pin']);
$before=rev37($db);
send040(['changes'=>['pin'=>true,'status'=>'À revoir','plural'=>'siphons','note'=>'test']]);
check040(data040()['pin']&&data040()['plural']==='siphons'&&data040()['note']==='test'&&data040()['status']==='À revoir');
try{send040(['revision'=>$before,'changes'=>['pin'=>false]]);throw new Exception();}catch(Conflict35 $e){}
send040(['changes'=>['pin'=>false]]);
check040(!data040()['pin']);
foreach(['image'=>'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','mot-normal'=>'data:audio/wav;base64,'.base64_encode("RIFF".pack('V',38)."WAVEfmt ".pack('VvvVVvv',16,1,1,48000,96000,2,16)."data".pack('Vv',2,0))] as $slot=>$src){
 $key=send040(compact('slot','src')+['op'=>'add','alt'=>'après','credit'=>'test'])['key'];
 $v=compact('slot','key');
 send040($v+['op'=>'select']);
 $k=$slot==='image'?'pictureMime':'audioMime';
 check040(isset(data040()[$k]));
 if($slot==='image')check040(data040()['credit']==='test'&&data040()['alt']==='après');
 send040($v+['op'=>'clear']);
 check040(!isset(data040()[$k])&&data040()['original']==='original'&&data040()['alt']==='avant');
 send040($v+['op'=>'delete']);
}
check040(!list38($db));echo "OK\n";
