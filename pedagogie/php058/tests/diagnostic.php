<?php
// Lancer depuis php058. Isoler la recette des vraies archives.
$dir=sys_get_temp_dir().'/tqg57-'.bin2hex(random_bytes(6));
mkdir($dir,0700);
try{
 copy('ftp/tqg-prive/diagnostic011.php',$dir.'/diagnostic011.php');
 copy('ftp/tqg-prive/socle011.php',$dir.'/socle011.php');
 file_put_contents($dir.'/archives011.php','<?php function catalog011(){return [];}');
 require $dir.'/diagnostic011.php';
 $r=['serveur'=>[['mysql_version'=>'8.4.13','cible'=>'lab','fk'=>1,'encodage'=>'utf8mb4']],
 'comptages'=>[array_fill_keys(explode(' ','collections etapes sens exemples images cartes fiches medias'),1)],
 'siphon'=>[['phrase'=>'C’est encore ce foutu siphon qui fuit !']]];
 $schema=require $dir.'/socle011.php';
 if(isset($schema['irl32_exclusion_etape'])||count($schema)!==13||count(array_keys($schema,'VIEW'))!==3)throw new Exception('Socle');
 foreach($schema as $nom=>$nature)$r['objets'][]=compact('nom','nature');
 $r['comptages'][0]['doublons']=0;
 $b=verdict($r,'lab');
 if(!$b['conforme']||$b['valides']!==13)throw new Exception('Diagnostic');
 $r['comptages'][0]['doublons']=1; if(verdict($r,'lab')['conforme'])throw new Exception('Doublon ignoré'); $r['comptages'][0]['doublons']=0;
 array_pop($r['objets']);
 if(verdict($r,'lab')['conforme'])throw new Exception('Objet manquant');
 echo "Diagnostic simulé 13/13, défaut détecté\n";
}finally{foreach(glob($dir.'/*.php') as $f)unlink($f);rmdir($dir);}
