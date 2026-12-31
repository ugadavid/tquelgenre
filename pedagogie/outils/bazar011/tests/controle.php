<?php
require $argv[1].'/tqg-prive/diagnostic011.php';
$objects=[];
foreach((require $argv[1].'/tqg-prive/socle011.php') as $n=>$v)$objects[]=['nom'=>$n,'nature'=>$v];
$r=verdict(['objets'=>$objects,'serveur'=>[['mysql_version'=>'8.4.13','cible'=>'test','fk'=>1,'encodage'=>'utf8mb4']],'siphon'=>[['phrase'=>'C’est encore ce foutu siphon qui fuit !']],'comptages'=>array_fill(0,1,array_fill_keys(explode(' ','collections etapes sens exemples cartes selections noeuds fiches medias'),1))],'test');
if(!$r['conforme']||$r['valides']!==13)throw new RuntimeException();
echo json_encode($r);
