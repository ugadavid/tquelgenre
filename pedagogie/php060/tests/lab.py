from pathlib import Path
sql=["""CREATE DATABASE lab60;
USE lab60;
CREATE TABLE tests(ok INT NOT NULL CHECK(ok=1));
CREATE TABLE nums(id INT PRIMARY KEY);
INSERT INTO nums WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<597) SELECT i FROM n;
CREATE TABLE irl32_graphie(id INT PRIMARY KEY,forme VARCHAR(40),api VARCHAR(64));
INSERT INTO irl32_graphie SELECT id,CONCAT('mot',id),NULL FROM nums WHERE id<=212;
CREATE TABLE irl32_audio(id INT PRIMARY KEY,fichier VARCHAR(64));
INSERT INTO irl32_audio VALUES(1,'son.wav');
CREATE TABLE irl32_image(id INT PRIMARY KEY,fichier VARCHAR(64),texte_alt VARCHAR(100));
INSERT INTO irl32_image SELECT id,CONCAT(id,'.webp'),NULL FROM nums WHERE id<=144;
CREATE TABLE irl32_sens(id INT PRIMARY KEY AUTO_INCREMENT,graphie_id INT,definition VARCHAR(150),audio_id INT);
INSERT INTO irl32_sens SELECT id,id,'test',IF(id=37,1,NULL) FROM nums WHERE id<=212;
ALTER TABLE irl32_sens ADD genre TINYINT DEFAULT 0;
UPDATE irl32_sens SET genre=IF(id=1,NULL,MOD(id,2));
CREATE TABLE irl32_carte(id INT PRIMARY KEY,etape_id INT,rang INT,sens_id INT,image_id INT,FOREIGN KEY(sens_id) REFERENCES irl32_sens(id));
INSERT INTO irl32_carte SELECT id,1+((id-1) DIV 100),1+MOD(id-1,100),1+MOD(id-1,100),IF(id<=282,1+MOD(id-1,144),NULL) FROM nums WHERE id<=430;
CREATE TABLE irl32_exemple(carte_id INT NOT NULL,rang INT NOT NULL,phrase VARCHAR(150) NOT NULL,PRIMARY KEY(carte_id,rang),CONSTRAINT irl32_exemple_ibfk_1 FOREIGN KEY(carte_id) REFERENCES irl32_carte(id));
INSERT INTO irl32_exemple SELECT 1+MOD(id-1,430),1+((id-1) DIV 430),'test' FROM nums;
CREATE SQL SECURITY INVOKER VIEW irl32_v_exemple AS SELECT c.sens_id,x.* FROM irl32_carte c JOIN irl32_exemple x ON c.id=x.carte_id WHERE LENGTH(TRIM(x.phrase))>0;
CREATE OR REPLACE SQL SECURITY INVOKER VIEW `lab60`.irl32_v_carte AS SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,  (s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f,  s.definition,i.fichier AS image_ref,i.texte_alt,g.api,a.fichier AS audio_ref FROM `lab60`.irl32_carte u JOIN `lab60`.irl32_image i ON i.id=u.image_id JOIN `lab60`.irl32_sens s ON s.id=u.sens_id  JOIN `lab60`.irl32_graphie g ON g.id=s.graphie_id LEFT JOIN `lab60`.irl32_audio a ON a.id=s.audio_id WHERE LENGTH(TRIM(i.fichier))>0 AND EXISTS(SELECT 1 FROM `lab60`.irl32_v_exemple x WHERE x.carte_id=u.id)  AND (s.genre IS NULL OR s.genre IN (0,1));
CREATE TABLE phrases AS SELECT * FROM irl32_exemple;
CREATE TABLE avant AS SELECT * FROM irl32_v_carte;"""]
def script(i):
 return '\n'.join(l for l in next(Path('sql').glob('0'+str(i)+'*')).read_text().splitlines() if not l.startswith('--')).replace('BASE_TQG','lab60')
def check(expr='@ok60'):
 sql.append('INSERT INTO tests VALUES('+expr+');')
sql.append(script(1));check()
sql.extend(["UPDATE irl32_exemple SET phrase=CHAR(9) WHERE carte_id=1;",script(2)])
check('@ok60=0')
sql.extend(["UPDATE irl32_exemple SET phrase='test';",script(2),script(3)])
check()
sql.append(script(4));check('@ok60=0 AND (SELECT COUNT(*) FROM irl32_v_exemple)=597')
sql.extend([script(4).replace('SET @ftp60=0','SET @ftp60=1'),script(5)])
check()
check('(SELECT COUNT(*) FROM avant JOIN irl32_v_carte USING(carte_id,sens_id,accepte_m,accepte_f))=282')
check('(SELECT COUNT(*) FROM phrases p JOIN irl32_exemple x USING(carte_id,rang) WHERE CAST(p.phrase AS BINARY)=CAST(x.phrase AS BINARY))=597')
check("(SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='lab60' AND table_name='irl32_v_exemple')=0")
check("(SELECT COUNT(*) FROM information_schema.key_column_usage WHERE table_schema='lab60' AND constraint_name='fk_exemple_carte' AND referenced_table_name='irl32_carte')=1")
sql.append('CREATE TABLE recette_terminee(id INT);')
print(' '.join(sql).replace('\n',' ').replace(';',';\n'))
