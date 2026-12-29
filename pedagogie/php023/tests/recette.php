<?php
require __DIR__.'/../../php020/tqg-prive/galerie20.php';
require __DIR__.'/../tqg-prive/jardin23.php';
$db=new PDO('sqlite::memory:');
if(!is_file('q20.db'))exit(1);$db->exec("ATTACH 'q20.db' AS ancien");
foreach($db->query("select name from ancien.sqlite_master where type='table' and name like 'irl_%'")->fetchAll(PDO::FETCH_COLUMN) as $t)$db->exec("CREATE TABLE $t AS SELECT * FROM ancien.$t");
$db->exec('CREATE UNIQUE INDEX pk ON irl_ped_carte(id); PRAGMA foreign_keys=ON;');
$db->exec(preg_replace('/ ENGINE=InnoDB[^;]*| ON UPDATE CURRENT_TIMESTAMP|,KEY[(][^)]*[)]/','',file_get_contents(__DIR__.'/../tqg-prive/schema23.sql')));
$db->exec('insert into irl_jardin_etat(id,revision) values(1,0)');
[$cards,$ids]=catalog23($db);
$x=locked23($db,$ids,['op'=>'installer'],0);
echo count($cards).' '.count($x['n']).' '.array_sum(array_map('count',$x['l']))."\n";
file_put_contents('payload23.json',json_encode(['cards'=>$cards,'data'=>wire23($x),'revision'=>1]));
if(isset($argv[1]))require __DIR__."/verification.php";
