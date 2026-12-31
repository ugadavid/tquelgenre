<?php
declare(strict_types=1);
function catalog011():array{
 $items=json_decode(file_get_contents(__DIR__.'/catalogue011.json'),true,16,JSON_THROW_ON_ERROR);
 if(!$items)throw new RuntimeException();
 return $items;
}
function asset011(string $hash,bool $photo):string{
 if(!preg_match('/^[0-9a-f]{64}$/D',$hash))throw new RuntimeException();
 $root=__DIR__.($photo?'/images':'/voix');
 $p=$root.'/'.$hash.($photo?'.png':'.wav');
 if(is_link($root)||is_link($p)||!is_file($p)||hash_file('sha256',$p)!==$hash)throw new RuntimeException();
 return $p;
}
function serve011():never{
 $items=catalog011();
 $id=$_GET['archive'];
 if($id==='images'||$id==='sons'){
  $result=[];
  foreach($items as $hash=>$item)if($item['photo']===($id==='images'))$result[]=$item+['hash'=>$hash];
  reply(200,['items'=>$result]);
 }
 if(!is_string($id)||!isset($items[$id]))reply(404,['erreur'=>'Archive inconnue.']);
 $photo=$items[$id]['photo'];
 $path=asset011($id,$photo);
 header('Content-Type: '.($photo?'image/png':'audio/wav'));
 header('Content-Length: '.filesize($path));
 readfile($path);
 exit;
}
