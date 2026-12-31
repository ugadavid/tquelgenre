<?php
require __DIR__.'/../passage/admin/bazar/dossiers.php';
$r=sys_get_temp_dir().'/bazar-'.bin2hex(random_bytes(6));
mkdir($r,0700);
mkdir("$r/tqg-prive/voix",0700,true);
file_put_contents("$r/tqg-prive/voix/sample","1234");
file_put_contents("$r/tqg-prive/private","123");
symlink("$r/tqg-prive","$r/tqg-prive/loop");
$a=inventory007($r);
if($a['public']!==null||$a['private']['root']['bytes']!==3||!$a['private']['root']['partial']||$a['media']['voix']['bytes']!==4)throw new Exception('Inventaire');
unlink("$r/tqg-prive/loop");unlink("$r/tqg-prive/private");unlink("$r/tqg-prive/voix/sample");
rmdir("$r/tqg-prive/voix");rmdir("$r/tqg-prive");rmdir($r);
echo "OK dossiers\n";
