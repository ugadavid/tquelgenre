from pathlib import Path
sql=["CREATE DATABASE lab61; USE lab61;",Path('tests/schema.sql').read_text(),"""
CREATE TABLE tests(ok INT NOT NULL CHECK(ok=1));
CREATE TABLE nums(id INT PRIMARY KEY);
INSERT INTO nums WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<597) SELECT i FROM n;
INSERT INTO irl32_graphie(id,forme) SELECT id,CONCAT('mot',id) FROM nums WHERE id<=210;
INSERT INTO irl32_audio VALUES(1,'s/i/p/siphon-1.wav');
INSERT INTO irl32_image(id,fichier) SELECT id,CONCAT(id,'.webp') FROM nums WHERE id<=144;
INSERT INTO irl32_sens(id,graphie_id,definition,audio_id,genre) SELECT id,1+MOD(id-1,210),CONCAT('def',id),IF(id=37,1,NULL),IF(id=1,NULL,MOD(id,2)) FROM nums WHERE id<=212;
INSERT INTO irl32_groupe VALUES(1,'Test');
INSERT INTO irl32_collection VALUES(1,'Test',1,1);
INSERT INTO irl32_etape SELECT id,1,id,'test' FROM nums WHERE id<=5;
INSERT INTO irl32_carte SELECT id,1+((id-1) DIV 100),1+MOD(id-1,100),1+MOD(id-1,100),IF(id<=282,1+MOD(id-1,144),NULL) FROM nums WHERE id<=430;
INSERT INTO irl32_exemple SELECT 1+MOD(id-1,430),1+((id-1) DIV 430),'test' FROM nums;
CREATE TABLE avant AS SELECT * FROM irl32_v_carte;
"""]
def script(i):
 return next(Path('sql').glob('0'+str(i)+'*')).read_text().replace('BASE_TQG','lab61')
def check(expr='@ok61'):
 sql.append('INSERT INTO tests VALUES('+expr+');')
sql.extend(['UPDATE irl32_groupe SET titre=CHAR(9);',script(2)])
check('@ok61=0')
sql.append("UPDATE irl32_groupe SET titre='Test';")
for i in range(1,6):
 sql.append(script(i));check()
check('(SELECT COUNT(*) FROM avant a JOIN irl32_v_carte b USING(carte_id,etape_id,rang,sens_id,graphie_id,forme,accepte_m,accepte_f,definition,image_ref) WHERE a.audio_ref <=> b.audio_ref AND a.api <=> b.api AND a.texte_alt <=> b.texte_alt)=282')
check("(SELECT COUNT(*) FROM information_schema.table_constraints WHERE table_schema='lab61' AND constraint_type='CHECK' AND table_name LIKE 'irl32%')=4")
check("(SELECT COUNT(*) FROM information_schema.referential_constraints WHERE constraint_schema='lab61')=8")
check("(SELECT COUNT(*) FROM information_schema.statistics WHERE table_schema='lab61' AND index_name IN ('ix_sens_graphie','ix_sens_audio','uq_audio_fichier','uq_image_fichier','uq_graphie_forme'))=5")
sql.append("INSERT INTO irl32_sens(graphie_id,definition,genre) VALUES(1,'def1',0);")
check("(SELECT COUNT(*) FROM irl32_sens WHERE graphie_id=1 AND definition='def1')=2")
sql.append('INSERT IGNORE INTO irl32_sens(graphie_id,definition) VALUES(1,"oubli");')
check('(SELECT COUNT(*) FROM irl32_sens)=213')
sql.append('CREATE TABLE recette_terminee(id INT);')
print(' '.join(sql).replace('\n',' ').replace(';',';\n'))
