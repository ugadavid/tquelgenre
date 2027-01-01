# Génère un fichier d'initialisation pour une instance MySQL jetable, hors réseau.
from pathlib import Path
import re
def script(i):
 return re.sub(r'^--.*$', '',next(Path('sql').glob('0'+str(i)+'*')).read_text(),flags=re.M).replace('BASE_TQG','lab56')
out=['CREATE DATABASE lab56;', 'USE lab56;', 'CREATE TABLE tests(ok INT NOT NULL CHECK(ok=1));']
def check(c):
 out.append('INSERT INTO tests VALUES('+c+');')
out.append('CREATE TABLE nums(id INT PRIMARY KEY); INSERT INTO nums WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<644) SELECT i FROM n;')
for t,n in dict(noeud=644,arete=544,sens_noeud=596,collection_noeud=300,regle_etape=0,exclusion_etape=0,carte=430,exemple=597,image=144,audio=1,collection=305,etape=59,sens=212).items():
 out.append(f'CREATE TABLE irl32_{t}(id INT PRIMARY KEY); INSERT INTO irl32_{t} SELECT id FROM nums WHERE id<={n};')
for t in ['arete','sens_noeud','collection_noeud','regle_etape']:
 out.append(f'ALTER TABLE irl32_{t} ADD FOREIGN KEY(id) REFERENCES irl32_noeud(id);')
for t,s in dict(branche='* FROM irl32_noeud',dynamique='* FROM irl32_regle_etape',carte='id carte_id,1 etape_id,id sens_id FROM irl32_carte WHERE id<=282',exemple='* FROM irl32_exemple',genres='* FROM irl32_sens',jouable='* FROM irl32_sens',selection='etape_id,sens_id,1 manuel FROM irl32_v_carte UNION SELECT 1,id,0 FROM irl32_v_dynamique').items():
 out.append(f'CREATE SQL SECURITY INVOKER VIEW irl32_v_{t} AS SELECT {s};')
out.append(script(1));check('@ok56')
out.append('INSERT INTO irl32_exclusion_etape VALUES(1);'+script(2));check('@ok56=0')
out.append('DELETE FROM irl32_exclusion_etape;'+script(2));check('@ok56')
out.append(script(3));check('(SELECT COUNT(*) FROM irl32_noeud)=644')
s=script(3).replace('@sauvegarde_et_recette56=0','@sauvegarde_et_recette56=1')
out.append('INSERT INTO irl32_regle_etape VALUES(1);'+s);check('(SELECT COUNT(*) FROM irl32_v_dynamique)=1')
out.append('DELETE FROM irl32_regle_etape;'+s+script(4));check('@ok56')
check("(SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='lab56' AND table_name IN ('irl32_noeud','irl32_regle_etape','irl32_sens_noeud','irl32_arete','irl32_collection_noeud','irl32_v_branche','irl32_v_dynamique'))=0")
out.append('CREATE TABLE recette_terminee(id INT);')
print('\n'.join(' '.join(out).replace('\n',' ').replace(';',';\n').splitlines()))
