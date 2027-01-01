<?php
declare(strict_types=1);
// Test uniquement dans une copie jetable du répertoire privé.
$root=realpath(__DIR__.'/../ftp/tqg-prive');
require "$root/coulisses/commun.php";
require "$root/coulisses/images.php";
function verifierTest(bool $ok):void{if(!$ok)throw new RuntimeException('Contrôle Galerie échoué');}
$db=new PDO('sqlite::memory:');
$db->exec('CREATE TABLE irl32_image(id INTEGER PRIMARY KEY,fichier TEXT UNIQUE,texte_alt TEXT,credit TEXT);
CREATE TABLE irl32_carte(id INTEGER PRIMARY KEY,image_id INTEGER);INSERT INTO irl32_carte VALUES(1,NULL)');
foreach(['13.06-01B','17.09-04G'] as $nom){
 $ref="images/$nom.webp";
 $file=cheminImage($ref);
 verifierTest($file==="$root/$ref"&&decrireImage($file)['mime']==='image/webp');
}
$data=file_get_contents($file);
$r=enregistrerImage($db,['galerie'=>'import','nom'=>'Siphon-test','base64'=>base64_encode($data)]);
$ref=$db->query('SELECT fichier FROM irl32_image')->fetchColumn();
verifierTest($ref==='images/s/i/p/siphon-test-1.webp'&&file_get_contents("$root/$ref")===$data);
foreach(['attach','detach','delete'] as $op){
 enregistrerImage($db,['galerie'=>$op,'image'=>$r['dest'],'carte'=>1]);
 verifierTest($db->query('SELECT image_id FROM irl32_carte')->fetchColumn()===($op==='attach'?1:null));
}
verifierTest(!file_exists("$root/$ref")&&is_file($file));
echo "Galerie OK\n";
