<?php
declare(strict_types=1);
// Exécuter uniquement sur une copie de test contenant les médias témoins.
$root=__DIR__.'/../ftp/tqg-prive';
require "$root/diagnostic011.php";
$rows=['serveur'=>[['mysql_version'=>'8.4.13','cible'=>'test','fk'=>1,'encodage'=>'utf8mb4']],'comptages'=>[['collections'=>305,'etapes'=>59,'sens'=>212,'exemples'=>597,'cartes'=>282,'doublons'=>0,'images'=>144,'fiches'=>1,'medias'=>1]],'liens'=>[],'siphon'=>[['phrase'=>'C’est encore ce foutu siphon qui fuit !']],'sons'=>[['id'=>1,'fichier'=>'s/i/p/siphon-1.wav']],'images'=>[]];
foreach(require "$root/socle011.php" as $nom=>$nature)$rows['objets'][]=compact('nom','nature');
foreach(glob("$root/images33/*.webp") as $id=>$p)$rows['images'][]=['id'=>$id+1,'fichier'=>'images/'.basename($p)];
function ok($x){if(!$x)throw new RuntimeException('Échec');}
ok(count($rows['images'])===144);
$r=verdict($rows,'test');echo $r['valides'].'/13 '.json_encode(array_slice($r['anomalies'],0,3)).PHP_EOL;
ok($r['conforme']&&$r['valides']===13);
$rows['images'][0]['fichier']='images/inconnue.webp';
$rows['images'][1]['fichier']='images/../config.php';
$rows['sons'][0]['fichier']='s/i/p/inconnu-1.wav';
$rows['liens'][]=['type'=>'Carte','id'=>1,'ref'=>999];
$r=verdict($rows,'test');
ok(!$r['conforme']&&$r['valides']===12&&count($r['anomalies'])===4);
echo "Anomalies simulées détectées\n";
