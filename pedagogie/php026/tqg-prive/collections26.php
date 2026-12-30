<?php
declare(strict_types=1);
function fields26($obj,$fields){
 ensure23(is_array($obj)&&count($obj)===count($fields)&&!array_diff($fields,array_keys($obj)));
}
function text26($v,$max=200){
 ensure23(is_string($v)&&trim($v)!==''&&strlen($v)<=$max*4);
}
function list26($v){
 ensure23(is_array($v)&&array_is_list($v)&&count($v)<=25000);
}
function validate26($data,$ids){
 fields26($data,['cols','needs']);
 list26($data['cols']);list26($data['needs']);ensure23(count($data['cols'])>0);
 $all=$ids;
 foreach($data['needs'] as $n){
  fields26($n,['id','w','g']);text26($n['w']);text26($n['id']);
  ensure23(preg_match('/^N[0-9]{1,25}$/D',$n['id'])&&!isset($all[$n['id']])&&in_array($n['g'],['M','F'],true));
  $all[$n['id']]=true;
 }
 foreach($data['cols'] as $c){
  fields26($c,['title','items','rules','exclude']);text26($c['title']);
  foreach(['items','rules','exclude'] as $f)list26($c[$f]);
  $seen=[];
  foreach($c['items'] as $i){
   fields26($i,['id','stage','ex']);text26($i['id']);text26($i['stage']);text26($i['ex'],2000);
   ensure23(isset($all[$i['id']])&&!isset($seen[$i['id']]),'Carte absente ou répétée.',409);$seen[$i['id']]=true;
  }
  foreach($c['exclude'] as $id){text26($id);ensure23(isset($ids[$id])&&!isset($seen[$id]));$seen[$id]=true;}
  foreach($c['rules'] as $r){
   fields26($r,['axis','key']);text26($r['key']);
   ensure23(in_array($r['axis'],['M01','M02','M03','situation','scene'],true)&&preg_match('/^(F\d\d(\.\d\d)?|N\d{1,30}|\d\d\.\d\d(-\d\d)?)$/D',$r['key']));
  }
 }
}
