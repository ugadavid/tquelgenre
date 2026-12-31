<?php
require __DIR__.'/../passage/admin/bazar/dossiers.php';
$r=sys_get_temp_dir().'/bazar-'.bin2hex(random_bytes(6));
mkdir($r,0700);
mkdir("$r/tqgirl/admin/été",0700,true);
mkdir("$r/tqg-prive/voix",0700,true);
file_put_contents("$r/tqgirl/admin/été/a.txt","abcd");
file_put_contents("$r/tqgirl/admin/b.txt","xy");
symlink("$r/tqg-prive","$r/tqgirl/admin/lien");
foreach(['public/..','media/var','private/voix','public/admin/lien','public/admin/b.txt','unknown'] as $s)
 if(inventory007($r,$s))throw new Exception($s);
$a=inventory007($r,'public/admin');
if(!$a['partial']||count($a['entries'])!==2||array_sum(array_column($a['entries'],'bytes'))!==6)throw new Exception('Somme');
if(inventory007($r,'public/admin/été')['entries'][0]['name']!=='a.txt'||inventory007($r,'media/voix')['entries']!==[])throw new Exception('Navigation');
unlink("$r/tqgirl/admin/lien");unlink("$r/tqgirl/admin/été/a.txt");unlink("$r/tqgirl/admin/b.txt");
foreach(['tqgirl/admin/été','tqgirl/admin','tqgirl','tqg-prive/voix','tqg-prive',''] as $dir)rmdir("$r/$dir");
echo "OK navigation\n";
