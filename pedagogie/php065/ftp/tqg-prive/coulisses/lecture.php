<?php
declare(strict_types=1);

function lireCoulisses(PDO $db):array{
 $r=lireBibliotheque($db,true);
 $r['extra']=[];
 foreach($r['data']['senses'] as $key=>$row){
  unset($r['data']['senses'][$key]['favori'],$r['data']['senses'][$key]['note'],$r['data']['senses'][$key]['relecture']);
  $r['extra'][$row['id']]=[
   'pin'=>(bool)$row['favori'],'note'=>$row['note']??'',
   'relecture'=>(bool)$row['relecture']
  ];
 }
 $r['library']=listerAudios($db);
 foreach($r['library'] as $item)$r["extra"][$item["sens_id"]]["audioMime"]="audio/wav";
 return $r;
}
