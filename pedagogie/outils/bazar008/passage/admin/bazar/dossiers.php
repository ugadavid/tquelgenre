<?php
declare(strict_types=1);
// Only filesystem metadata under two fixed roots. No client-supplied paths.
function inventory007(string $base,?string $selection=null):array{
 $media=['medias38a','voix','images','images33'];
 $groups=['public'=>[], 'private'=>[], 'media'=>[]];
 $remaining=50000;
 $until=microtime(true)+8;
 $scan=function(string $path,array &$row,int $depth)use(&$scan,&$remaining,$until){
  if($depth>40||microtime(true)>$until||$remaining<=0){$row['partial']=true;return;}
  $st=@lstat($path);
  if(!$st){$row['partial']=true;return;}
  $mode=$st['mode']&0170000;
  if($mode===0100000){$row['files']++;$row['bytes']+=$st['size'];return;}
  if($mode!==0040000){$row['partial']=true;return;}
  $row['dirs']++;
  $dir=@opendir($path);
  if(!$dir){$row['partial']=true;return;}
  while(false!==($entry=readdir($dir))){
   if($entry==='.'||$entry==='..')continue;
   if(--$remaining<0||microtime(true)>$until){$row['partial']=true;break;}
   $scan($path.'/'.$entry,$row,$depth+1);
  }
  closedir($dir);
 };
 $empty=['files'=>0,'bytes'=>0,'dirs'=>0,'partial'=>false];
 if($selection!==null){
  $parts=explode('/',$selection);
  $zone=array_shift($parts);
  if(!isset($groups[$zone])||count($parts)>40)return [];
  $root=$base.'/'.($zone==='public'?'tqgirl':'tqg-prive');
  if(is_link($root)||!is_dir($root))return [];
  $path=$root;
  foreach($parts as $i=>$part){
   if($part===''||$part==='.'||$part==='..'||str_contains($part,chr(0))||str_contains($part,chr(92)))return [];
   if(!$i&&$zone!=='public'&&in_array($part,$media,true)!==($zone==='media'))return [];
   $path.='/'.$part;
   if(is_link($path)||!is_dir($path))return [];
  }
  $dir=@opendir($path);
  if(!$dir)return [];
  $rows=[];$partial=false;
  while(false!==($entry=readdir($dir))){
   if($entry==='.'||$entry==='..')continue;
   if(--$remaining<=0||microtime(true)>$until){$partial=true;break;}
   $file=$path.'/'.$entry;
   $stat=@lstat($file);
   if(!$stat||!preg_match('//u',$entry)){$partial=true;continue;}
   $kind=$stat['mode']&0170000;
   $folder=$kind===0040000;
   if(!$parts&&$zone!=='public'&&($folder&&in_array($entry,$media,true))!==($zone==='media'))continue;
   if(!$folder&&$kind!==0100000){$partial=true;continue;}
   $row=$empty;
   $scan($file,$row,1);
   $partial=$partial||$row['partial'];
   $sensitive=!$folder&&($zone==='private'&&($parts[0]??'')==='var'||str_starts_with($entry,'sess_'));
   $rows[]=['name'=>$sensitive?'Fichier technique (nom masqué)':$entry,'folder'=>$folder]+$row;
  }
  closedir($dir);
  return ['entries'=>$rows,'partial'=>$partial];
 }
 foreach(['public'=>'tqgirl','private'=>'tqg-prive'] as $zone=>$root){
  $path=$base.'/'.$root;
  $dir=(!is_link($path)&&is_dir($path))?@opendir($path):false;
  if(!$dir){
   $groups[$zone]=null;
   if($zone==='private')$groups['media']=null;
   continue;
  }
  $groups[$zone]['root']=$empty;
  while(false!==($entry=readdir($dir))){
   if($entry==='.'||$entry==='..')continue;
   $file=$path.'/'.$entry;
   $key='root';$target=$zone;
   if(is_dir($file)&&!is_link($file)){
    if($zone==='private'&&in_array($entry,$media,true)){$target='media';$key=$entry;}
    else $key=in_array($entry,['admin','api','var'],true)?$entry:'other';
   }
   $groups[$target][$key]??=$empty;
   --$remaining;
   $scan($file,$groups[$target][$key],1);
  }
  closedir($dir);
 }
 return $groups;
}
