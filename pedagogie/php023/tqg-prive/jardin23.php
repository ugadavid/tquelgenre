<?php
declare(strict_types=1);
const JKEY='tqg-jardin-022-v1';
class JError extends RuntimeException {}
function ensure23($test,$message='Classement invalide.', $code=422){
 if(!$test)throw new JError($message,$code);
}
function catalog23(PDO $db):array{
 $sql="SELECT c.id,c.repere,l.lemme,t.contenu,b.attendu,s.definition,z.titre,k.cible,c.consigne
 FROM irl_ped_carte c JOIN irl_ped_binaire b ON b.carte=c.id
 JOIN irl_lex_lexeme l ON l.id=c.lexeme JOIN irl_lex_sens s ON s.id=c.sens
 JOIN irl_ped_support p ON p.carte=c.id AND p.role_code='reponse' JOIN irl_med_texte t ON t.version=p.version
 JOIN irl_ped_usage u ON u.id=c.usage_id JOIN irl_sit_scene z ON z.etape=u.etape
 JOIN irl_lex_cible k ON k.sens=s.id ORDER BY c.repere";
 $cards=$ids=$texts=$photos=[];
 foreach($db->query("SELECT x.carte,t.contenu FROM irl_ped_exemple x JOIN irl_med_texte t ON t.version=x.version ORDER BY x.carte,x.ordre") as [$i,$text])$texts[$i][]=$text;
 $images=list16($db);
 foreach($db->query("SELECT i.cible,o.id FROM irl_med_illustration i JOIN irl_rev_objet o ON o.illustration=i.id ORDER BY i.id") as [$target,$o]){
   $r=$images[$o]??[];$h=$r['fichier']??$r['versions'][0]['hash']??'';
   if(preg_match('/^[a-f0-9]{64}$/D',$h)&&(!isset($photos[$target])||isset($r['fichier'])))
     $photos[$target]='../api/v1/galerie20.php?op=voir&objet='.rawurlencode($o).'&hash='.$h;
 }
 foreach($db->query($sql) as [$num,$id,$w,$a,$g,$d,$s,$target,$hint]){
   ensure23(preg_match('/^\d\d\.\d\d-\d\d[A-Z]$/D',$id)&&!isset($ids[$id])&&in_array($g,['M','F'],true),'Repère ou genre incompatible.',409);
   $ids[$id]=(string)$num;
   $cards[]=compact('id','w','a','g','d','s')+['x'=>$texts[$num]??[$hint?:$a],'pic'=>$photos[$target]??''];
 }
 ensure23($ids&&count($ids)==$db->query('SELECT COUNT(*) FROM irl_ped_binaire')->fetchColumn(),'Catalogue incomplet.',409);
 return [$cards,$ids];
}
function validate23(array $x,array $ids):void{
 ensure23(($x['version']??null)===JKEY&&is_array($x['n']??null)&&count($x['n'])<=3000&&is_array($x['l']??null)&&is_array($x['tags']??[])&&!array_diff(array_keys($x),['n','l','tags','version']));
 $nodes=$x['n'];$seen=[];$vis=[];
 $walk=function($k)use(&$walk,&$seen,&$vis,$nodes){
   ensure23(is_string($k)&&isset($nodes[$k])&&!isset($vis[$k]),'Parent inconnu ou cycle.');
   if(isset($seen[$k]))return;
   $vis[$k]=1;foreach($nodes[$k][1] as $p)$walk($p);unset($vis[$k]);$seen[$k]=1;
 };
 foreach($nodes as $k=>$v){
   ensure23(preg_match('/^(F\d\d(\.\d\d)?|N\d{1,30})$/D',(string)$k)&&is_array($v)&&array_is_list($v)&&count($v)===2&&is_string($v[0])&&trim($v[0])!==''&&preg_match('/^.{1,120}$/usD',$v[0])&&is_array($v[1])&&array_is_list($v[1]));
   foreach($v[1] as $p)ensure23(is_string($p));
   ensure23(count(array_unique($v[1]))===count($v[1]));
 }
 foreach($nodes as $k=>$v)$walk($k);
 foreach($x['tags']??[] as $k=>$tags){
   ensure23(isset($nodes[$k])&&is_array($tags)&&array_is_list($tags)&&count($tags)>0);
   foreach($tags as $tag)ensure23(is_string($tag)&&trim($tag)===$tag&&preg_match('/^[^,]{1,48}$/uD',$tag));
   ensure23(count(array_unique($tags))===count($tags));
 }
 ensure23(!array_diff_key($ids,$x['l'])&&!array_diff_key($x['l'],$ids),'Le catalogue a changé. Recharge le Jardin.',409);
 foreach($x['l'] as $links){
  ensure23(is_array($links));
  foreach($links as $k=>$s)ensure23(isset($nodes[$k])&&in_array($s,['Proposé','Validé','Refusé','À revoir','À resoumettre à GPTouille'],true));
 }
}
function wire23(array $x):array{
 $x['n']=(object)$x['n'];foreach($x['l'] as &$links)$links=(object)$links;
 if(empty($x['tags']))unset($x['tags']);
 return $x;
}
function read23(PDO $db,array $ids):array{
 $n=$tags=[];$l=array_fill_keys(array_keys($ids),[]);$map=array_flip($ids);
 foreach($db->query('SELECT code,libelle FROM irl_jardin_branche ORDER BY ordre') as [$k,$t])$n[$k]=[$t,[]];
 foreach($db->query('SELECT enfant,parent FROM irl_jardin_parent ORDER BY ordre') as [$k,$p])$n[$k][1][]=$p;
 foreach($db->query('SELECT branche,tag FROM irl_jardin_tag ORDER BY ordre') as [$k,$t])$tags[$k][]=$t;
 foreach($db->query('SELECT carte,branche,etat FROM irl_jardin_lien ORDER BY carte,branche') as [$id,$k,$s]){
   ensure23(isset($map[$id]),'Carte liée hors catalogue.',409);$l[$map[$id]][$k]=$s;
 }
 return ['version'=>JKEY,'n'=>$n,'l'=>$l]+($tags?['tags'=>$tags]:[]);
}
function rows23(PDO $db,string $table,array $rows){
 foreach(array_chunk($rows,200) as $block){
  $tuple='('.implode(',',array_fill(0,count($block[0]),'?')).')';
  $db->prepare('INSERT INTO irl_jardin_'.$table.' VALUES '.implode(',',array_fill(0,count($block),$tuple)))->execute(array_merge(...$block));
 }
}
function write23(PDO $db,array $ids,array $x,int $rev){
 validate23($x,$ids);
 $b=$p=$t=$l=[];
 foreach($x['n'] as $k=>[$label,$parents]){
   $b[]=[$k,$label,count($b)];
   foreach($parents as $i=>$a)$p[]=[$k,$a,$i];
   foreach($x['tags'][$k]??[] as $i=>$tag)$t[]=[$k,$tag,$i];
 }
 foreach($x['l'] as $id=>$links)foreach($links as $k=>$s)$l[]=[$ids[$id],$k,$s];
 foreach(['lien','parent','tag','branche'] as $table)$db->exec('DELETE FROM irl_jardin_'.$table);
 foreach(['branche'=>$b,'parent'=>$p,'tag'=>$t,'lien'=>$l] as $table=>$rows)rows23($db,$table,$rows);
 $check=read23($db,$ids);
 if(empty($x['tags']))unset($x['tags']);
 ensure23($check==$x&&array_keys($check['n'])===array_keys($x['n']),'Relecture incohérente. Transaction annulée.',500);
 $db->prepare('INSERT INTO irl_jardin_historique(revision,acteur,classement) VALUES (?,1,?)')->execute([$rev,json_encode(wire23($check),JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE)]);
 $db->prepare('UPDATE irl_jardin_etat SET revision=? WHERE id=1')->execute([$rev]);
 return $check;
}
function locked23(PDO $db,array $ids,array $cmd,int $rev):array{
 if(!$rev){
  ensure23($cmd['op']==='installer','Initialisation requise.',409);
  foreach(['branche','parent','tag','lien','historique'] as $t)ensure23(!$db->query('SELECT COUNT(*) FROM irl_jardin_'.$t)->fetchColumn(),'Installation partielle. Vérifie les tables.',409);
  $x=json_decode(file_get_contents(__DIR__.'/depart23.json'),true,12,JSON_THROW_ON_ERROR);
  $x['l']=array_replace(array_fill_keys(array_keys($ids),[]),array_intersect_key($x['l'],$ids));
 }else{
  ensure23($cmd['op']==='enregistrer'&&($cmd['revision']??null)===$rev,'Une autre version existe. Exporte ton brouillon avant de recharger.',409);
  ensure23(is_array($cmd['data']??null));$x=$cmd['data'];
 }
 return write23($db,$ids,$x,$rev+1);
}
