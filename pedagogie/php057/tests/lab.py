from pathlib import Path
sql=['CREATE DATABASE lab57;', 'USE lab57;', 'CREATE TABLE tests(ok INT NOT NULL CHECK(ok=1));',
'CREATE TABLE nums(id INT PRIMARY KEY); INSERT INTO nums WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<597) SELECT i FROM n;']
for t,n in dict(carte=430,exemple=597,image=144,audio=1,etape=59,sens=212,collection=305,groupe=1,graphie=210,sens_genre=212).items():
 sql.append(f'CREATE TABLE irl32_{t}(id INT PRIMARY KEY); INSERT INTO irl32_{t} SELECT id FROM nums WHERE id<={n};')
sql.append('CREATE TABLE irl32_exclusion_etape(etape_id INT,sens_id INT,PRIMARY KEY(etape_id,sens_id),FOREIGN KEY(etape_id) REFERENCES irl32_etape(id),FOREIGN KEY(sens_id) REFERENCES irl32_sens(id));')
for t,s in dict(carte='* FROM irl32_carte WHERE id<=282',exemple='* FROM irl32_exemple',genres='* FROM irl32_sens',jouable='* FROM irl32_sens',selection='id,1 manuel FROM irl32_v_carte').items():
 sql.append(f'CREATE SQL SECURITY INVOKER VIEW irl32_v_{t} AS SELECT {s};')
def script(i):
 return next(Path('sql').glob('0'+str(i)+'*')).read_text().replace('BASE_TQG','lab57')
sql.extend([script(1),'INSERT INTO tests VALUES(@pret57);','INSERT INTO irl32_exclusion_etape VALUES(1,1);',script(2),
'INSERT INTO tests SELECT @pret57=0 AND COUNT(*)=1 FROM irl32_exclusion_etape;','DELETE FROM irl32_exclusion_etape;',script(2),script(3),
"INSERT INTO tests SELECT COUNT(*)=15 AND SUM(table_name='irl32_exclusion_etape')=0 FROM information_schema.tables WHERE table_schema='lab57' AND table_name LIKE 'irl32%';",
'INSERT INTO tests SELECT COUNT(*)=282 FROM irl32_v_selection;','CREATE TABLE recette_terminee(id INT);'])
print(' '.join(sql).replace('\n',' ').replace(';',';\n'))
