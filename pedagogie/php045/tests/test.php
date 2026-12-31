<?php
require __DIR__.'/../ftp/tqg-prive/modele35.php';
$db=new PDO('sqlite::memory:');
foreach(['collection'=>'id INTEGER PRIMARY KEY AUTOINCREMENT, titre,nature','composition'=>'groupe_id,parcours_id,rang','etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,parcours_id INTEGER,rang,titre','usage'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,rang,sens_id INTEGER,besoin_id,image_ref,texte_alt','exemple'=>'usage_id INTEGER,rang INTEGER,phrase','regle_etape'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,etape_id INTEGER,groupe,critere,valeur,axe,code','exclusion_etape'=>'etape_id,sens_id','graphie'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,forme,api','sens'=>'id INTEGER PRIMARY KEY AUTOINCREMENT,graphie_id,libelle,definition','sens_genre'=>'sens_id,genre','collection_noeud'=>'collection_id,axe,code'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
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
