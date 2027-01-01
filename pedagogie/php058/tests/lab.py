from pathlib import Path
sql=["""CREATE DATABASE lab58;
USE lab58;
CREATE TABLE tests(ok INT NOT NULL CHECK(ok=1));
CREATE TABLE nums(id INT PRIMARY KEY);
INSERT INTO nums WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<597) SELECT i FROM n;"""]
for t,n in dict(image=144,etape=59,sens=212).items():
 sql.append(f'CREATE TABLE irl32_{t}(id INT PRIMARY KEY); INSERT INTO irl32_{t} SELECT id FROM nums WHERE id<={n};')
sql.append("""CREATE TABLE irl32_carte(id int NOT NULL AUTO_INCREMENT, etape_id int NOT NULL,rang int NOT NULL,sens_id int NOT NULL,image_id int DEFAULT NULL,
PRIMARY KEY(id), UNIQUE KEY etape_id(etape_id,rang), KEY sens_id(sens_id),KEY fk_usage_image(image_id),
CONSTRAINT fk_usage_image FOREIGN KEY(image_id) REFERENCES irl32_image(id) ON DELETE RESTRICT,
CONSTRAINT irl32_carte_ibfk_1 FOREIGN KEY(etape_id) REFERENCES irl32_etape(id),
CONSTRAINT irl32_carte_ibfk_2 FOREIGN KEY(sens_id) REFERENCES irl32_sens(id)) ENGINE=InnoDB AUTO_INCREMENT=433;
INSERT INTO irl32_carte SELECT id,1+((id-1) DIV 100),1+MOD(id-1,100),1+MOD(id-1,100),IF(id<=282,1+MOD(id-1,144),NULL) FROM nums WHERE id<=430;
CREATE TABLE irl32_exemple(id INT PRIMARY KEY,carte_id INT,FOREIGN KEY(carte_id) REFERENCES irl32_carte(id));
INSERT INTO irl32_exemple SELECT id,1+MOD(id-1,430) FROM nums;
CREATE TABLE avant AS SELECT * FROM irl32_carte;""")
for t,s in dict(carte='id carte_id,etape_id,sens_id,rang FROM irl32_carte WHERE image_id IS NOT NULL',exemple='* FROM irl32_exemple',genres='* FROM irl32_sens',jouable='DISTINCT sens_id FROM irl32_v_carte',selection='DISTINCT etape_id,sens_id,1 manuel FROM irl32_v_carte').items():
 sql.append(f'CREATE SQL SECURITY INVOKER VIEW irl32_v_{t} AS SELECT {s};')
def script(i):
 return '\n'.join(l for l in next(Path('sql').glob('0'+str(i)+'*')).read_text().splitlines() if not l.startswith('--')).replace('BASE_TQG','lab58')
sql.extend([script(1),'INSERT INTO tests VALUES(@ok58);','UPDATE irl32_carte SET sens_id=1 WHERE id=402;',script(2),
'INSERT INTO tests VALUES(@ok58=0);','UPDATE irl32_carte SET sens_id=2 WHERE id=402;',script(2),script(3),
"""INSERT INTO tests VALUES(@ok58);
INSERT INTO tests SELECT COUNT(*)=430 FROM avant a JOIN irl32_carte c USING(id,etape_id,sens_id,rang) WHERE a.image_id <=> c.image_id;
INSERT INTO tests SELECT COUNT(*)=3 FROM information_schema.referential_constraints WHERE constraint_schema='lab58' AND constraint_name IN ('fk_carte_etape','fk_carte_sens','fk_carte_image');
INSERT INTO tests SELECT COUNT(*)=2 FROM information_schema.statistics WHERE table_schema='lab58' AND table_name='irl32_carte' AND index_name='uq_carte_etape_sens' AND non_unique=0;
INSERT IGNORE INTO irl32_carte(etape_id,rang,sens_id) VALUES(1,111,1);
INSERT INTO tests SELECT COUNT(*)=430 FROM irl32_carte;""",script(4),'INSERT INTO tests SELECT COUNT(*)=282 FROM irl32_v_selection;',script(4).replace('SET @ftp58=0','SET @ftp58=1'),script(5),
"""INSERT INTO tests VALUES(@ok58);
INSERT INTO tests SELECT COUNT(*)=3 FROM information_schema.views WHERE table_schema='lab58';
CREATE TABLE recette_terminee(id INT);"""])
print(' '.join(sql).replace('\n',' ').replace(';',';\n'))
