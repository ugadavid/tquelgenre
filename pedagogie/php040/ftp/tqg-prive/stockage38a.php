<?php
declare(strict_types=1);
function root38a():string{
 $p=__DIR__.'/medias38a';
 if(!is_dir($p)&&!@mkdir($p,0700)&&!is_dir($p))throw new RuntimeException('mkdir');
 if(is_link($p)||!is_writable($p))throw new RuntimeException('permissions');
 return $p;
}
function path38a(string $h):string{
 must35(preg_match('/^[a-f0-9]{64}$/D',$h)===1);
 return root38a().'/'.$h.'.bin';
}
function read38a(string $h):string{
 $path=path38a($h);
 if(!is_file($path)||is_link($path)||filesize($path)>6000000)throw new RuntimeException('absent');
 $b=file_get_contents($path);
 if(!$b||!hash_equals($h,hash('sha256',$b)))throw new RuntimeException('integrity');
 return $b;
}
function store38a(string $bytes):string{
 must35(strlen($bytes)>0&&strlen($bytes)<=6000000);
 $h=hash('sha256',$bytes);$path=path38a($h);
 if(!file_exists($path)){
  $tmp=root38a().'/'.bin2hex(random_bytes(16)).'.part';
  try{
   if(file_put_contents($tmp,$bytes,LOCK_EX)!==strlen($bytes)||hash_file('sha256',$tmp)!==$h||!rename($tmp,$path))throw new RuntimeException('write');
  }finally{if(is_file($tmp))@unlink($tmp);}
 }
 if(read38a($h)!==$bytes)throw new RuntimeException('readback');
 return $h;
}
function release38a(PDO $db,string $h):bool{
 if(query38($db,'SELECT 1 FROM irl38a_media WHERE empreinte=? LIMIT 1',$h)->fetchColumn())return true;
 $path=path38a($h);
 return !is_file($path)||@unlink($path);
}

