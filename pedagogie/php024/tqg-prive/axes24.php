<?php
declare(strict_types=1);
// La branche M02 conserve le stockage de la 023, sans copie ni renumérotation.
function read24(PDO $db,array $ids,string $axis):array{
 if($axis==='M02')return read23($db,$ids);
 $rows=function($fields,$table,$sort)use($db,$axis){
    $s=$db->prepare("SELECT $fields FROM irl_axe_$table WHERE axe=? ORDER BY $sort");
    $s->execute([$axis]);return $s;
 };
 $n=$tags=[];$l=array_fill_keys(array_keys($ids),[]);$map=array_flip($ids);
 foreach($rows('code,libelle','branche','ordre') as [$k,$t])$n[$k]=[$t,[]];
 foreach($rows('enfant,parent','parent','ordre') as [$k,$p])$n[$k][1][]=$p;
 foreach($rows('branche,tag','tag','ordre') as [$k,$t])$tags[$k][]=$t;
 foreach($rows('carte,branche,etat','lien','carte,branche') as [$id,$k,$s]){
   ensure23(isset($map[$id]),'Carte liée hors catalogue.',409);$l[$map[$id]][$k]=$s;
 }
 return ['version'=>JKEY,'n'=>$n,'l'=>$l]+($tags?['tags'=>$tags]:[]);
}
function locked24(PDO $db,array $ids,array $cmd,int $rev,string $axis):array{
 ensure23(($cmd['axe']??'')===$axis,'Dimension incohérente.');
 if($axis==='M02'){
    ensure23($rev>0&&$cmd['op']==='enregistrer','Initialise d’abord la 023.',409);
    return locked23($db,$ids,$cmd,$rev);
 }
 if(!$rev){
    ensure23($axis==='M01'&&$cmd['op']==='installer','Initialisation requise.',409);
    foreach(['branche','parent','tag','lien','historique'] as $t){
       $q=$db->prepare("SELECT COUNT(*) FROM irl_axe_$t WHERE axe=?");$q->execute([$axis]);
       ensure23(!$q->fetchColumn(),'Données déjà présentes. Installation interrompue.',409);
    }
    $x=json_decode(file_get_contents(__DIR__.'/nature24.json'),true,12,JSON_THROW_ON_ERROR);
    $x['l']=array_replace(array_fill_keys(array_keys($ids),[]),array_intersect_key($x['l'],$ids));
 }else{
    ensure23($cmd['op']==='enregistrer'&&($cmd['revision']??null)===$rev,'Révision périmée. Exporte ton brouillon et recharge.',409);
    ensure23(is_array($cmd['data']??null));$x=$cmd['data'];
 }
 validate23($x,$ids);
 $b=$p=$t=$l=[];
 foreach($x['n'] as $k=>[$label,$parents]){
   $b[]=[$axis,$k,$label,count($b)];
   foreach($parents as $i=>$a)$p[]=[$axis,$k,$a,$i];
   foreach($x['tags'][$k]??[] as $i=>$tag)$t[]=[$axis,$k,$tag,$i];
 }
 foreach($x['l'] as $id=>$links)foreach($links as $k=>$s)$l[]=[$axis,$ids[$id],$k,$s];
 foreach(['lien','parent','tag','branche'] as $table)$db->prepare('DELETE FROM irl_axe_'.$table.' WHERE axe=?')->execute([$axis]);
 foreach(['branche'=>$b,'parent'=>$p,'tag'=>$t,'lien'=>$l] as $table=>$rows){
  foreach(array_chunk($rows,160) as $block){
   $tuple='('.implode(',',array_fill(0,count($block[0]),'?')).')';
   $db->prepare('INSERT INTO irl_axe_'.$table.' VALUES '.implode(',',array_fill(0,count($block),$tuple)))->execute(array_merge(...$block));
  }
 }
 $check=read24($db,$ids,$axis);
 if(empty($x['tags']))unset($x['tags']);
 ensure23($check==$x&&array_keys($check['n'])===array_keys($x['n']),'Relecture incohérente. Transaction annulée.',500);
 $db->prepare('INSERT INTO irl_axe_historique(axe,revision,acteur,classement) VALUES (?,?,1,?)')->execute([$axis,$rev+1,json_encode(wire23($check),JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)]);
 $db->prepare('UPDATE irl_axe SET revision=? WHERE axe=?')->execute([$rev+1,$axis]);
 return $check;
}
