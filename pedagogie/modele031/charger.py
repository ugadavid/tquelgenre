"""Lecture locale du Jardin autonome 022b. Aucun accès réseau."""
from pathlib import Path
import json,re,sqlite3,sys,base64,collections,shutil
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[2]).resolve()
out.mkdir(parents=True,exist_ok=True)
def read(p):return (root/p).read_text(encoding="utf-8")
def data(p):return json.loads(read(p))
C=json.JSONDecoder().raw_decode(Path(sys.argv[1]).read_text(encoding='utf-8').split('const [cards,initial,seed,obs]=',1)[1])[0][0]
by={i['id']:i for i in C}
assert len(by)==len(C)==144
A=data('php026/tqg-prive/depart26.json')
B=json.JSONDecoder().raw_decode(read('php027/public/admin/parcours27.js').split('=',1)[1].strip())[0]
assert B['needs'][:35]==A['needs']
cols=A['cols']+B['cols']
needs={n['id']:n for n in B['needs']}
assert len(needs)==77
sql=['SET NAMES utf8mb4;','START TRANSACTION;']
def quote(v):
 if v is None:return 'NULL'
 if type(v)==int:return str(v)
 assert isinstance(v,str) and not any(c in v for c in ['\\','\0'])
 return "'"+v.replace("'","''")+"'"
def add(t,*args):
 sql.append('INSERT INTO irl_'+t+' VALUES ('+','.join(map(quote,args))+');')
# Rapprochements éditoriaux explicites. Une graphie seule ne déclenche aucune fusion.
shared={'fuite','rendez-vous','devis','main-d’œuvre','tarif','pièce','réparation','facture','garantie'}
assert {w for w,n in collections.Counter(i['w'] for i in C).items() if n>1}==shared|{'compteur'}
graph={};sense={};sid={};source={};nid={};eid={};uid={};linkmap=collections.defaultdict(list)
images=out/'images';images.mkdir(exist_ok=True)
for c in C:
 k,w=c['id'],c['w']
 assert re.fullmatch(r'(13\.06|17\.09)-\d\d[A-I]',k) and c['g'] in ('M','F')
 img=base64.b64decode(c['pic'],validate=True)
 assert img[:4]==b'RIFF' and img[8:12]==b'WEBP'
 ref='images/'+k+'.webp'
 (out/ref).write_bytes(img)
 if w not in graph:
  graph[w]=len(graph)+1;add('graphie',graph[w],w)
 key=w if w in shared else k
 if key not in sense:
  i=sense[key]=len(sense)+1;source[i]=k
  add('sens',i,graph[w],c['d'][:180],c['d'],ref,None,None)
  add('sens_genre',i,c['g'])
 sid[k]=sense[key]
 assert c['g']==by[source[sid[k]]]['g']
for k,n in needs.items():
 i=nid[k]=len(nid)+1
 add('besoin',i,n['w'],'Clé du logement' if n['w']=='clé' else 'À préciser à partir des usages')
 add('besoin_genre',i,n['g'])
entries=[]
for prefix,pid in [('13.06',1306),('17.09',1709)]:
 entries.append((pid,[(i['id'],i['s'],i['x']) for i in C if i['id'].startswith(prefix)]))
for pid,col in enumerate(cols,6001):
 assert not col['exclude'] and not col['rules']
 add('collection',pid,None,col['title'],'P')
 entries.append((pid,[(i['id'],i['stage'],[i['ex']]) for i in col['items']]))
for pid,items in entries:
 stages=collections.Counter()
 for k,t,xs in items:
  assert (k in sid) != (k in nid)
  if t not in stages:
   eid[pid,t]=len(eid)+1;add('etape',len(eid),pid,len(stages)+1,t,'P')
  stages[t]+=1
  assert (pid,k) not in uid
  i=uid[pid,k]=len(uid)+1
  ref='images/'+k+'.webp' if k in sid else None
  add('usage',i,eid[pid,t],stages[t],sid.get(k),nid.get(k),ref,None)
  for r,x in enumerate(xs,1):add('exemple',i,r,x,None)
for ax,f in [('M01','php024/tqg-prive/nature24.json'),('M02','php023/tqg-prive/depart23.json'),('M03','php025/tqg-prive/lieux25.json')]:
 for k,ls in data(f)['l'].items():
  for code,status in ls.items():
   assert status=='Proposé'
   linkmap[sid[k],ax,code].append(k)
for key in linkmap:add('sens_noeud',*key)
sql.append('COMMIT;')
for f in ['01_modele.sql','02_catalogue.sql']:shutil.copyfile(root/'modele030'/f,out/f)
(out/'03_charge.sql').write_text('\n'.join(sql)+'\n',encoding='utf8')
(out/'sources.json').write_text(json.dumps(dict(sens=sid,besoins=nid,usages=[[p,k,v] for (p,k),v in uid.items()],liens=[[*key,v] for key,v in linkmap.items()],definitions={k:i['d'] for k,i in by.items()}),ensure_ascii=False,indent=1),encoding='utf8')
d=sqlite3.connect(':memory:',isolation_level=None)
d.execute('pragma foreign_keys=on')
d.create_function('CHAR_LENGTH',1,lambda s:len(s) if s else None)
q=d.execute
for f in ['01_modele.sql','02_catalogue.sql','03_charge.sql']:
 s=(out/f).read_text(encoding='utf8')
 d.executescript(re.sub('SET NAMES utf8mb4;|START TRANSACTION;| ENGINE=InnoDB [^;]+;',lambda m:'BEGIN;' if m[0].startswith('START') else ';',s).replace('UNION DISTINCT','UNION'))
def count(t):return q('select count(*) from irl_'+t).fetchone()[0]
stats={t:count(t) for t in 'collection graphie sens etape usage exemple v_carte v_jouable v_priorite sens_noeud'.split()}
print(stats)
print(list(q('SELECT parcours,count(*),sum(emplois) FROM irl_v_priorite GROUP BY parcours')))
for ax in ['M01','M02','M03']:
 print(ax,sum(a==ax for i,a,c in linkmap),sum(len(v) for (i,a,c),v in linkmap.items() if a==ax))
print(list(q("""select e.parcours_id,count(distinct e.id),count(distinct u.id),count(distinct u.sens_id),count(x.rang) from irl_etape e join irl_usage u on u.etape_id=e.id join irl_exemple x on x.usage_id=u.id group by e.parcours_id""")))
assert list(stats.values())==[304,134,135,51,374,541,260,135,77,596]
assert list(q('select parcours,count(*),sum(emplois) from irl_v_priorite group by parcours order by parcours'))==[(1,50,50),(2,17,34),(3,10,30)]
assert not q('pragma foreign_key_check').fetchall()
from PIL import Image
for k in by:
 with Image.open(images/(k+'.webp')) as pic:pic.load()
for pid,items in entries:
 for k,t,xs in items:
  u=uid[pid,k]
  assert q('select e.parcours_id,e.titre,u.sens_id,u.besoin_id from irl_usage u join irl_etape e on u.etape_id=e.id where u.id=?',(u,)).fetchone()==(pid,t,sid.get(k),nid.get(k))
  assert [x for x, in q('select phrase from irl_exemple where usage_id=? order by rang',(u,))]==xs
  if k in sid:
   assert q('select forme,accepte_m,accepte_f,image_ref from irl_v_carte where usage_id=?',(u,)).fetchone()==(by[k]['w'],by[k]['g']=='M',by[k]['g']=='F','images/'+k+'.webp')
assert q("select count(*) from irl_exemple where usage_id in (select u.id from irl_usage u join irl_etape e on u.etape_id=e.id where e.parcours_id=1306) and phrase='C’est encore ce foutu siphon qui fuit !'").fetchone()==(1,)
assert sid['13.06-02F']!=sid['17.09-01E']
assert q("select count(distinct e.parcours_id) from irl_usage u join irl_etape e on e.id=u.etape_id where u.sens_id=?",(sid['13.06-09A'],)).fetchone()==(6,)
assert q('select count(*) from irl_v_selection').fetchone()==(260,)
assert not q('select * from irl_v_selection except select etape_id,sens_id,1 from irl_v_carte').fetchall()
# Reproduction sur une étape dynamique, sans changer le résultat livré.
q('savepoint essai')
q("insert into irl_etape values(500,6001,500,'Test','P')")
q("insert into irl_regle_etape values(501,500,1,'BRANCHE',NULL,'M03','F17.02')")
fuite=sid['17.09-04G']
avant=[r[0] for r in q('select x.phrase from irl_v_selection a join irl_v_carte c on a.sens_id=c.sens_id join irl_v_exemple x on c.usage_id=x.usage_id where a.etape_id=500 and a.sens_id=?',(fuite,))]
assert len(avant)>1
assert any('évier' in x for x in avant) and any('voiture' in x for x in avant)
q('rollback to essai');q('release essai')
patch=Path(__file__).with_name('04_lieux.sql').read_text(encoding='utf8')
sql=[patch,'START TRANSACTION;']
for (i,a,k),keys in linkmap.items():
 if a=='M03':
  for key in keys:add('usage_noeud',uid[int(key[:5].replace('.','')),key],a,k)
sql.append('COMMIT;')
patch='\n'.join(sql)+'\n'
(out/'04_lieux_option.sql').write_text(patch,encoding='utf8')
d.executescript(re.sub(' ENGINE=InnoDB [^;]+;', ';',patch).replace('UNION DISTINCT','UNION').replace('START TRANSACTION','BEGIN'))
apres=[x for x, in q("select phrase from irl_v_usage_lieu where code='F17.02' and sens_id=?",(fuite,))]
assert apres==['Je vois une fuite sous la voiture.']
assert count('usage_noeud')==232
assert not q('pragma foreign_key_check').fetchall()
print('Fuite avant',avant,'après',apres)
print('OK · 374 usages, 541 exemples, 144 miniatures, sélection et essai M03')
print('Phrases distinctes',q('SELECT COUNT(DISTINCT phrase) FROM irl_exemple').fetchone()[0])
result=[]
for pid,items in entries:
 for k,t,xs in items:
  item=by.get(k) or needs[k]
  result.append([pid,q('SELECT titre FROM irl_collection WHERE id=?',(pid,)).fetchone()[0],t,k,item['w'],item['g'],sid.get(k),xs])
template=Path(__file__).with_name('apercu.html').read_text(encoding='utf8')
payload=json.dumps([result,{k:i['pic'] for k,i in by.items()}],ensure_ascii=False).replace('<','\\u003c')
(out/'TQG-PED-031.html').write_text(template.replace('/*DATA*/null',payload),encoding='utf8')
