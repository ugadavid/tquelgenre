"""Entrée = dossier privé issu de charger.py de la 031. Sortie = dossier neuf."""
from pathlib import Path
import re,sys,shutil
here=Path(__file__).parent
lot,out=map(Path,sys.argv[1:])
out.mkdir(exist_ok=True)
def load(p):return p.read_text(encoding='utf8')
ddl=load(lot/'01_modele.sql').replace('029','032').replace('030','032').replace('base vide uniquement','préfixe irl32_ libre uniquement')
ddl=ddl.replace('CREATE VIEW','CREATE SQL SECURITY INVOKER VIEW')
ddl=ddl.replace('irl_', 'irl32_')
assert ddl.count('CREATE TABLE ')==17 and ddl.count('INVOKER VIEW ')==8
# Conserver l’ordre des tables de la 030 pour respecter les clés étrangères.
tabs=re.findall(r'^CREATE TABLE irl32_(\w+)',ddl,re.M)
rows={t:[] for t in tabs}
for name in ['02_catalogue.sql','03_charge.sql']:
 s=load(lot/name)
 for stmt in re.split(r';\s*\n',s):
  if stmt.strip() in ('','SET NAMES utf8mb4','START TRANSACTION','COMMIT'):continue
  t,content=re.fullmatch(r'INSERT INTO irl_(\w+) VALUES\s*(.+)',stmt.strip(),re.S).groups()
  for v in content.split(',\n'):
   assert v.startswith('(') and v.endswith(')')
   rows[t].append(v)
assert len(rows['collection'])==304 and len(rows['usage'])==374 and len(rows['exemple'])==541
def inserts():
 for t,vals in rows.items():
  for i in range(0,len(vals),100):
   yield 'INSERT INTO irl32_'+t+' VALUES\n'+',\n'.join(vals[i:i+100])+';\n'
script=ddl+'\nSTART TRANSACTION;\n'+''.join(inserts())+'COMMIT;\n'
assert not re.search(r'\b(DROP|REPLACE|DELETE|TRUNCATE|UPDATE|ALTER|USE|GRANT)\s',script,re.I)
(out/'01_installation.sql').write_text(script,encoding='utf8')
for f in here.glob('0*.sql'):shutil.copyfile(f,out/f.name)
tests=[]
def test(label,n,expr):tests.append("SELECT '"+label+"' AS controle, "+str(n)+" AS attendu, ("+expr+") AS obtenu")
for label,n,kind in [('Tables',17,'BASE TABLE'),('Vues',8,'VIEW')]:
 test(label,n,"SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND LEFT(table_name,6)='irl32_' AND table_type='"+kind+"'")
for t,n in [('collection',304),('etape',51),('graphie',134),('sens',135),('sens_genre',135),('usage',374),('exemple',541),('besoin',77),('besoin_genre',77),('noeud',644),('arete',544),('collection_noeud',300),('sens_noeud',596),('v_carte',260),('v_jouable',135),('v_selection',260),('v_priorite',77)]:
 test(t,n,'SELECT COUNT(*) FROM irl32_'+t)
for label,n,expr in [
 ('Parcours alimentés',6,'COUNT(DISTINCT parcours_id) FROM irl32_etape'),
 ('Entrées à compléter',114,'SUM(emplois) FROM irl32_v_priorite'),
 ('Besoins dans trois parcours',10,'COUNT(*) FROM irl32_v_priorite WHERE parcours=3'),
 ('Phrases distinctes',535,'COUNT(DISTINCT BINARY phrase) FROM irl32_exemple'),
 ('Siphon témoin',2,"COUNT(*) FROM irl32_exemple WHERE phrase='C’est encore ce foutu siphon qui fuit !'"),
 ('Sens de compteur',2,"COUNT(*) FROM irl32_v_jouable WHERE forme='compteur'"),
 ('Sens de fuite',1,"COUNT(*) FROM irl32_v_jouable WHERE forme='fuite'"),
 ('Exemples de fuite',6,"COUNT(*) FROM irl32_v_exemple x JOIN irl32_v_jouable j ON x.sens_id=j.sens_id WHERE j.forme='fuite'"),
 ('Parcours de facture',6,"COUNT(DISTINCT e.parcours_id) FROM irl32_v_carte c JOIN irl32_etape e ON c.etape_id=e.id WHERE c.forme='facture'"),
 ('Références image',144,'COUNT(DISTINCT image_ref) FROM irl32_v_carte')]:
 test(label,n,'SELECT '+expr.replace('DISTINCT BINARY phrase','DISTINCT CAST(phrase AS BINARY)'))
for p,n in [(1306,72),(1709,72),(6001,51),(6002,32),(6003,22),(6004,11)]:
 test('Jouables '+str(p),n,'SELECT COUNT(*) FROM irl32_v_carte c JOIN irl32_etape e ON c.etape_id=e.id WHERE e.parcours_id='+str(p))
result="SELECT controle,attendu,obtenu,IF(attendu=obtenu,'OK','ERREUR') AS verdict FROM (\n"+'\nUNION ALL\n'.join(tests)+") AS bilan"
(out/'02_controle.sql').write_text('SET NAMES utf8mb4;\n'+result+';\n',encoding='utf8')
print(len(tests),'contrôles')
