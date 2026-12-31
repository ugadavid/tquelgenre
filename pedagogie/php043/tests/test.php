<?php
declare(strict_types=1);
function check43($x){if(!$x)throw new Exception('échec ligne '.debug_backtrace()[0]['line']);}
$tmp=sys_get_temp_dir().'/tqg43-'.bin2hex(random_bytes(6));
mkdir($tmp);mkdir($tmp.'/images33');
foreach(glob(__DIR__.'/../ftp/tqg-prive/*.php') as $f)copy($f,$tmp.'/'.basename($f));
copy(__DIR__.'/../reprise/tqg-prive/reprise43.php',$tmp.'/reprise43.php');
require "$tmp/modele38a.php";
require "$tmp/reprise43.php";
$db=new PDO('sqlite::memory:');
foreach(['collection'=>'id','composition'=>'groupe_id,rang','etape'=>'id','usage'=>'id,sens_id,image_ref,texte_alt','exemple'=>'usage_id,rang','regle_etape'=>'id','exclusion_etape'=>'etape_id,sens_id','collection_noeud'=>'collection_id,axe,code','graphie'=>'id,forme','prononciation'=>'id,audio_ref','sens'=>'id INTEGER,graphie_id,image,audio,texte_alt,credit,image_precedente,texte_alt_precedent,image_ref','sens_genre'=>'sens_id,genre','besoin'=>'id','besoin_genre'=>'besoin_id,genre','sens_noeud'=>'sens_id,axe,code'] as $name=>$cols)$db->exec("CREATE TABLE irl32_$name ($cols)");
$db->exec("CREATE TABLE irl38a_media(id,sens_id,cible,mime,empreinte);INSERT INTO irl32_graphie VALUES(1,'siphon');INSERT INTO irl32_sens(id,graphie_id,image_ref) VALUES(37,1,'images/13.06-07A.webp')");
$b=base64_decode('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA');
file_put_contents($tmp.'/images33/13.06-07A.webp',$b);
$plan=plan43($db);
check43(migrate43($db,['revision'=>hash('sha256',json_encode($plan)),'choices'=>[37=>'images/13.06-07A.webp']])['images']===1);
check43(get38($db,'image-37')['contenu']===$b);
$db->exec('DROP TABLE irl38a_media');
function action43($op,$args=[]){
 global $db;
 return write38($db,$args+['op'=>$op,'slot'=>'audio','key'=>'audio-37','id'=>37,'revision'=>rev37($db)]);
}
$audio='RIFF0000WAVEdata0000';
$src='data:application/octet-stream;base64,'.base64_encode($audio);
action43('add',compact('src'));
try{action43('add',compact('src'));check43(false);}catch(LexError35 $e){}
action43('add',['replace'=>true,'src'=>$src]);
check43(count(glob($tmp.'/medias/s/i/p/*.wav'))===1);
check43(get38($db,'audio-37')['contenu']===$audio);
action43('delete');check43(!glob($tmp.'/medias/s/i/p/*.wav'));
$args=['slot'=>'image','key'=>'image-37','alt'=>str_repeat('é',100)];
action43('edit',$args+['credit'=>str_repeat('a',126)]);
try{action43('edit',$args+['credit'=>str_repeat('a',127)]);check43(false);}catch(InvalidArgumentException $e){}
check43(strlen(list38($db)[0]['credit'])===126);
try{path43('../private');check43(false);}catch(InvalidArgumentException $e){}
foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator($tmp,FilesystemIterator::SKIP_DOTS),RecursiveIteratorIterator::CHILD_FIRST) as $p)$p->isDir()?rmdir($p->getPathname()):unlink($p->getPathname());
rmdir($tmp);echo "OK\n";
