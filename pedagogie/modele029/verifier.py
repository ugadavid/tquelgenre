import sqlite3,re,pathlib,csv
base=pathlib.Path(__file__).parent
db=sqlite3.connect(':memory:',isolation_level=None)
db.execute('pragma foreign_keys=on')
for f in ['01_modele.sql','02_catalogue.sql']:
 s=(base/f).read_text()
 db.executescript(re.sub('SET NAMES utf8mb4;|START TRANSACTION;| ENGINE=InnoDB [^;]+;',lambda m:'BEGIN;' if m[0].startswith('START') else ';',s))
def one(q):return db.execute(q).fetchone()[0]
def refuse(q):
 try:db.execute(q)
 except sqlite3.IntegrityError:return
 raise AssertionError(q)
assert one('select count(*) from irl_collection')==300
assert one('select count(*) from irl_collection_noeud')==300
assert one("select count(*) from irl_noeud where axe='ATL'")==30
assert one('select count(*) from irl_noeud')==644
assert one('select count(*) from irl_arete')==544
with open(base/'catalogue.csv',encoding='utf-8-sig') as f:
 rows=list(csv.reader(f,delimiter=';'))[1:]
assert [(r[0],r[1],r[2]) for r in rows]==db.execute('select c.code_atlas,c.titre,n.titre from irl_collection c join irl_collection_noeud l on l.collection_id=c.id join irl_noeud n using(axe,code) order by c.code_atlas').fetchall()
for ax in ['M01','M02','M03']:
 graph={}
 for k,p in db.execute('select enfant_code,parent_code from irl_arete where axe=?',(ax,)):graph.setdefault(k,[]).append(p)
 def check(k,path):
  assert k not in path
  for p in graph.get(k,[]):check(p,path+[k])
 for k in graph:check(k,[])
db.executescript("""
INSERT INTO irl_collection VALUES(4001,NULL,'Maison','G'),(4002,NULL,'Travaux','G');
INSERT INTO irl_composition(groupe_id,parcours_id,rang) VALUES(4001,1306,1),(4002,1306,1);
INSERT INTO irl_graphie VALUES(1,'voile');
INSERT INTO irl_prononciation VALUES(1,1,'vwal',NULL);
INSERT INTO irl_sens VALUES(1,1,'M','tissu',NULL,'tissu.webp','Un voile sur la tête',1),(2,1,'F','navigation',NULL,'bateau.webp','Une voile tendue',1);
INSERT INTO irl_etape(id,parcours_id,rang,titre) VALUES(1,1306,1,'Test A'),(2,1709,1,'Test B');
INSERT INTO irl_besoin VALUES(1,'voile','F','navigation');
INSERT INTO irl_usage VALUES(1,1,1,1,NULL,NULL,NULL),(2,1,2,NULL,1,NULL,NULL),(3,2,1,NULL,1,NULL,NULL);
INSERT INTO irl_exemple VALUES(1,1,'Il retire son voile.'),(2,1,'Je hisse la voile.'),(3,1,'La voile est trouée.');
""")
refuse('insert into irl_composition(groupe_id,parcours_id,rang) values(4001,4002,2)')
refuse('insert into irl_composition(groupe_id,parcours_id,rang) values(1306,1709,1)')
refuse("insert into irl_etape(id,parcours_id,rang,titre) values(3,4001,1,'Interdit')")
for pair in ['1,1','NULL,NULL']:refuse('insert into irl_usage values(4,1,3,'+pair+',NULL,NULL)')
assert one('select parcours from irl_v_priorite')==2
assert one('select count(*) from irl_v_carte')==1
db.execute('update irl_usage set sens_id=2,besoin_id=NULL where besoin_id=1')
assert one('select count(*) from irl_v_priorite')==0
assert one('select count(*) from irl_v_carte')==3
assert one('select count(distinct genre) from irl_v_carte')==2
db.execute('update irl_sens set image_ref=NULL where id=2')
assert one('select count(*) from irl_v_carte')==1
assert not db.execute('pragma foreign_key_check').fetchall()
print('OK · catalogue, Jardin, profondeur, genres, besoins, usages et images · SQLite en mémoire')
