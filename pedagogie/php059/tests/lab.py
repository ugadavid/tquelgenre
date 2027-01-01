from pathlib import Path
sql=["""CREATE DATABASE lab59;
USE lab59;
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
CREATE TABLE irl32_sens_genre(sens_id INT,genre CHAR(1),PRIMARY KEY(sens_id,genre),FOREIGN KEY(sens_id) REFERENCES irl32_sens(id));
INSERT INTO irl32_sens_genre SELECT id,IF(MOD(id,2)=1,'M','F') FROM irl32_sens;
INSERT INTO irl32_sens_genre VALUES(1,'F');
CREATE SQL SECURITY INVOKER VIEW irl32_v_genres AS SELECT sens_id,MAX(genre='M') accepte_m,MAX(genre='F') accepte_f FROM irl32_sens_genre GROUP BY sens_id;
CREATE TABLE irl32_carte(id INT PRIMARY KEY,etape_id INT,rang INT,sens_id INT,image_id INT,FOREIGN KEY(sens_id) REFERENCES irl32_sens(id));
INSERT INTO irl32_carte SELECT id,1+((id-1) DIV 100),1+MOD(id-1,100),1+MOD(id-1,100),IF(id<=282,1+MOD(id-1,144),NULL) FROM nums WHERE id<=430;
CREATE TABLE irl32_exemple(id INT PRIMARY KEY,carte_id INT, phrase VARCHAR(150));
INSERT INTO irl32_exemple SELECT id,1+MOD(id-1,430),'test' FROM nums;
CREATE SQL SECURITY INVOKER VIEW irl32_v_exemple AS SELECT * FROM irl32_exemple;
CREATE SQL SECURITY INVOKER VIEW irl32_v_carte AS SELECT c.id carte_id,c.sens_id,z.accepte_m,z.accepte_f FROM irl32_carte c JOIN irl32_v_genres z ON z.sens_id=c.sens_id WHERE image_id IS NOT NULL;
CREATE TABLE avant AS SELECT * FROM irl32_v_carte;"""]
def script(i):
 return '\n'.join(l for l in next(Path('sql').glob('0'+str(i)+'*')).read_text().splitlines() if not l.startswith('--')).replace('BASE_TQG','lab59')
def check(expr='@ok59'):
 sql.append('INSERT INTO tests VALUES('+expr+');')
sql.append(script(1));check()
for q in ["DELETE FROM irl32_sens_genre WHERE sens_id=2;","INSERT INTO irl32_sens_genre VALUES(2,'X');"]:
 sql.extend([q,script(2)]);check('@ok59=0')
sql.extend(["UPDATE irl32_sens_genre SET genre='F' WHERE sens_id=2;",script(2),script(3)])
check('@ok59 AND @m59=105 AND @f59=106 AND @mf59=1')
sql.append(script(4));check('(SELECT COUNT(*) FROM irl32_sens_genre)=213')
drop=script(4).replace('SET @ftp59=0','SET @ftp59=1')
sql.extend(['UPDATE irl32_sens SET genre=0 WHERE id=1;',drop]);check('@ok59=0')
sql.extend(['UPDATE irl32_sens SET genre=NULL WHERE id=1;',drop,script(5)]);check()
check('(SELECT COUNT(*) FROM avant JOIN irl32_v_carte USING(carte_id,sens_id,accepte_m,accepte_f))=282')
check("(SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='lab59' AND table_name IN ('irl32_sens_genre','irl32_v_genres'))=0")
sql.extend(['INSERT IGNORE INTO irl32_sens(id) VALUES(500);','INSERT IGNORE INTO irl32_sens(id,genre) VALUES(501,3),(502,NULL),(503,0),(504,1);'])
check('(SELECT COUNT(*) FROM irl32_sens WHERE id>=500)=3 AND (SELECT COUNT(*) FROM irl32_sens WHERE id IN (500,501))=0')
sql.append('CREATE TABLE recette_terminee(id INT);')
print(' '.join(sql).replace('\n',' ').replace(';',';\n'))
