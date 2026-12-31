<?php
declare(strict_types=1);
function dir43(string $p):string{
 if(is_link($p)||(!is_dir($p)&&!@mkdir($p,0750)&&!is_dir($p)))throw new RuntimeException('dossier');
 return $p;
}
function root38a():string{return dir43(__DIR__.'/medias');}
function format43(string $b,bool $picture):string{
 if(strlen($b)>6000000||strlen($b)<13)throw new InvalidArgumentException();
 if(!$picture){
  if(substr($b,0,4)!=='RIFF'||substr($b,8,4)!=='WAVE'||!str_contains($b,'data'))throw new InvalidArgumentException();
  return 'wav';
 }
 $s=@getimagesizefromstring($b);
 if(!$s||$s[0]*$s[1]>16000000)throw new InvalidArgumentException();
 return match($s['mime']){'image/jpeg'=>'jpg','image/webp'=>'webp','image/png'=>'png',default=>throw new InvalidArgumentException()};
}
function mime43(string $ref):string{
 return match(pathinfo($ref,PATHINFO_EXTENSION)){'jpg'=>'image/jpeg','png'=>'image/png','webp'=>'image/webp','wav'=>'audio/wav',default=>throw new InvalidArgumentException()};
}
function path43(string $ref):string{
 if(!preg_match('~\A[a-z0-9]/[a-z0-9]/[a-z0-9]/[a-z0-9-]+\.(?:png|webp|jpg|wav)\z~',$ref)||strlen($ref)>64)throw new InvalidArgumentException();
 $p=root38a();
 foreach(explode('/',dirname($ref)) as $part)$p=dir43($p.'/'.$part);
 $p.='/'.basename($ref);
 if(is_link($p))throw new RuntimeException();
 return $p;
}
function read43(string $ref):string{
 $p=path43($ref);
 if(!is_file($p)||filesize($p)>6000000||!($b=file_get_contents($p))||format43($b,!str_ends_with($ref,'.wav'))!==pathinfo($ref,PATHINFO_EXTENSION))throw new RuntimeException('lecture');
 return $b;
}
function store43(string $word,int $id,string $b,bool $picture,?string $old,array &$created):string{
 $ext=format43($b,$picture);
 $word=strtr($word,['œ'=>'oe','æ'=>'ae','Œ'=>'oe','Æ'=>'ae']);
 $word=preg_replace(['/[àâäÀÂÄ]/u','/[éèêëÉÈÊË]/u','/[îïÎÏ]/u','/[ôöÔÖ]/u','/[ùûüÙÛÜ]/u','/[çÇ]/u'],['a','e','i','o','u','c'],$word);
 $slug=trim(substr(preg_replace('/[^a-z0-9]+/','-',strtolower($word)),0,39),'-')?:'mot';
 $prefix=implode('/',str_split(substr(str_replace('-','',$slug).'000',0,3)));
 $base=$prefix.'/'.$slug.'-'.sprintf('%03d',$id);
 $ref=$base.'.'.$ext;
 if($ref===$old)$ref=$base.'-b.'.$ext;
 $p=path43($ref);
 if(is_file($p)&&read43($ref)===$b)return $ref;
 $f=@fopen($p,'xb');
 if(!$f)throw new RuntimeException('collision');
 $created[]=$p;
 try{$n=fwrite($f,$b);}finally{fclose($f);}
 if($n!==strlen($b)||read43($ref)!==$b)throw new RuntimeException('copie');
 return $ref;
}
function text43($s,int $max):?string{
 if(!is_string($s)||!preg_match('/\A[^\x00]{0,'.$max.'}\z/u',$s))throw new InvalidArgumentException();
 return trim($s)===''?null:trim($s);
}
