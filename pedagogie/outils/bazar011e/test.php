<?php
// Exécuter uniquement dans une copie temporaire isolée.
if(PHP_SAPI!=='cli'||file_exists(__DIR__.'/catalogue011.json'))exit(1);
require __DIR__.'/diagnostic011.php';
mkdir(__DIR__.'/images');mkdir(__DIR__.'/voix');
foreach(['ok','absent','modifie'] as $s){
 $h=hash('sha256',$s);$items[$h]=['photo'=>$s==='ok'];
 if($s!=='absent')file_put_contents(__DIR__.($s==='ok'?"/images/$h.png":"/voix/$h.wav"),'ok');
}
file_put_contents(__DIR__.'/catalogue011.json',json_encode($items));
$objects=[];foreach(require __DIR__.'/socle011.php' as $nom=>$nature)$objects[]=compact('nom','nature');
$r=['serveur'=>[['mysql_version'=>'8.4.13','cible'=>'test','fk'=>1,'encodage'=>'utf8mb4']],'objets'=>$objects,'comptages'=>[array_fill_keys(explode(' ','collections etapes sens exemples noeuds cartes selections fiches medias'),1)],'siphon'=>[['phrase'=>'C’est encore ce foutu siphon qui fuit !']]];
$v=verdict($r,'test');$c=$v['controles'][11];
if($v['valides']!==12||$c['reel']!==1||!str_contains($c['nom'],'absent')||!str_contains($c['nom'],'empreinte différente'))exit(2);
foreach(['absent','modifie'] as $s)file_put_contents(__DIR__.'/voix/'.hash('sha256',$s).'.wav',$s);
if(verdict($r,'test')['valides']!==13)exit(3);
echo "OK 12/13 puis 13/13\n";
