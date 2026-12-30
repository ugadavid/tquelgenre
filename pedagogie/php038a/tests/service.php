<?php
require __DIR__.'/../tqg-prive/modele38a.php';
function ok38($ok){if(!$ok)throw new RuntimeException('Contrôle échoué');}
$db=new PDO('sqlite::memory:');
$db->sqliteCreateFunction('CHAR_LENGTH',fn($s)=>strlen((string)$s));
$db->exec('PRAGMA foreign_keys=ON');
$sql=file_get_contents($argv[1]).file_get_contents($argv[2]).file_get_contents(__DIR__.'/../installation.sql');
$sql=preg_replace('/SET NAMES utf8mb4;| ENGINE=InnoDB [^;]+;/',';',$sql);
$db->exec(str_replace(['SQL SECURITY INVOKER ','UNION DISTINCT','START TRANSACTION'],['','UNION','BEGIN'],$sql));
$r=read37($db,$argv[3]);$r['library']=list38($db);
file_put_contents($argv[4],json_encode($r));
$rev=write37($db,['id'=>37,'revision'=>$r['revision'],'changes'=>['pin'=>true,'note'=>'Toujours là']])['revision'];
function mutation38($op,$slot,$fields){
 global $rev,$db;
 $a=write38($db,['revision'=>$rev,'op'=>$op,'slot'=>$slot,'id'=>37]+$fields);
 $rev=$a['revision'];return $a['key'];
}
$photo='data:image/webp;base64,'.reset($r['images']);
$audio='data:audio/wav;base64,'.base64_encode("RIFF".pack('V',40)."WAVEfmt ".pack('VvvVVvv',16,1,1,48000,96000,2,16)."data".pack('V',4)."abcd");
foreach(['image','mot-normal','phrase-170-1-lent','article-normal','pluriel-lent'] as $slot){
 $src=$slot==='image'?$photo:$audio;
 $old=$rev;
 $key=mutation38('add',$slot,compact('src'));
 ok38(mutation38('add',$slot,compact('src'))===$key);
 try{write38($db,['id'=>37,'op'=>'delete','slot'=>$slot,'key'=>$key,'revision'=>$old]);ok38(false);}catch(Conflict35){}
 mutation38('select',$slot,compact('key'));
 ok38(get38($db,$key)['retenu']==1);
 ok38(get38($db,$key)['contenu']===base64_decode(explode(',',$src)[1]));
 mutation38('edit',$slot,['key'=>$key,'alt'=>'Test','title'=>'Test 038','credit'=>'TQG']);
 if($slot==='image')ok38(read37($db,$argv[3])['extra'][37]['alt']==='Test');
 if($slot==='mot-normal')ok38(read38a(read37($db,$argv[3])['extra'][37]['audioHash'])===get38($db,$key)['contenu']);
 try{mutation38('delete',$slot,compact('key'));ok38(false);}catch(LexError35){}
 mutation38('clear',$slot,compact('key'));
 mutation38('delete',$slot,compact('key'));
}
try{mutation38('add','phrase-1-1-normal',['src'=>$audio]);ok38(false);}catch(InvalidArgumentException){}
$f=read37($db,$argv[3]);
ok38($f['extra'][37]['pin']&&$f['extra'][37]['note']==='Toujours là'&&$f['extra'][37]['original']===$r['extra'][37]['original']);
ok38(!list38($db));
echo "OK médias et favori\n";

ok38(!old38a($db)&&!pending38a($db));
$b=base64_decode(explode(',',$photo)[1]);$h=hash('sha256',$b);
ok38(!is_file(path38a($h)));
$m=$f['extra'][37];unset($m['original'],$m['alt']);$m['pictureMime']='image/webp';
query38($db,'UPDATE irl37_fiche SET photo=?,meta=? WHERE sens_id=37',$b,json_encode($m));
ok38(pending38a($db)===1);
file_put_contents(path38a($h),'bad');
try{migrate38a($db);throw new LogicException('Corruption ignorée');}catch(RuntimeException $e){}
ok38(pending38a($db)===1);unlink(path38a($h));
migrate38a($db);
ok38(!pending38a($db)&&read38a($h)===$b);
$db->exec(preg_replace('/ ENGINE=InnoDB [^;]+;/',';',file_get_contents($argv[5])));
for($j=0;$j<10;$j++){
 query38($db,'INSERT INTO irl38_media VALUES(?,?,?,?,?,?,?,?,?,?,?)',str_pad((string)$j,24,'a'),37,$j===0?'image':'test'.$j,$h,'image/webp',$b,'Image','Texte','Crédit',1,'2026-01-01 10:00:00');
}
ok38(migrate38a($db)['remaining']===2);
ok38(migrate38a($db)['remaining']===0);
ok38(migrate38a($db)['done']===0);
ok38(count(list38($db))===10&&count(glob(root38a().'/*.bin'))===1);
ok38(query38($db,'SELECT COUNT(photo)+COUNT(son) FROM irl37_fiche')->fetchColumn()==0);
ok38(read37($db,$argv[3])['extra'][37]['pin']);
ok38(release38a($db,$h)&&read38a($h)===$b);
echo "Reprise et déduplication OK\n";
