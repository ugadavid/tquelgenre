<?php
declare(strict_types=1);
require __DIR__.'/../../php023/tqg-prive/jardin23.php';
require __DIR__.'/../tqg-prive/collections26.php';
$x=json_decode(file_get_contents(__DIR__.'/../tqg-prive/depart26.json'),true,16,JSON_THROW_ON_ERROR);
$ids=json_decode(file_get_contents(__DIR__.'/../../php023/tqg-prive/depart23.json'),true,16,JSON_THROW_ON_ERROR)['l'];
validate26($x,$ids);
foreach(['duplicate','unknown','empty','rule'] as $test){
 $d=$x;
 if($test==='duplicate')$d['cols'][0]['items'][]=$d['cols'][0]['items'][0];
 if($test==='unknown')$d['cols'][0]['items'][0]['id']='N999';
 if($test==='empty')$d['cols'][1]['title']='';
 if($test==='rule')$d['cols'][0]['rules'][]=['axis'=>'M04','key'=>'F01'];
 try{validate26($d,$ids);throw new Exception('Refus absent');}catch(JError $e){}
}
echo "Validation OK\n";
