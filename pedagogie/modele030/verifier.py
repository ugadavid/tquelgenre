from pathlib import Path
import sqlite3,re,random
d=sqlite3.connect(':memory:',isolation_level=None)
d.execute('pragma foreign_keys=on')
d.create_function('CHAR_LENGTH',1,lambda s:len(s) if s else None)
d.create_function('RAND',0,random.random)
def read(n):
 s=next(Path(__file__).parent.glob(n+'_*.sql')).read_text()
 return re.sub('SET NAMES utf8mb4;|START TRANSACTION;| ENGINE=InnoDB [^;]+;',lambda m:'BEGIN;' if m[0].startswith('START') else ';',s).replace('UNION DISTINCT','UNION')
q=d.execute
def ids(e):return {r[0] for r in q('SELECT sens_id FROM irl_v_selection WHERE etape_id=?',(e,))}
def reject(sql):
 try:q(sql)
 except sqlite3.IntegrityError:return
 raise AssertionError(sql)
for n in ('01','02'):d.executescript(read(n))
assert q('SELECT COUNT(*) FROM irl_collection').fetchone()==(300,)
d.executescript(read('03'))
assert ids(53)=={1,2} and ids(54)=={3}
assert list(q('select sens_id,accepte_m,accepte_f from irl_v_jouable order by 1'))==[(1,1,0),(2,0,1),(3,1,1)]
partie,score,reveal,_=read('04').split(';')
assert {r[0] for r in q(reveal)}=={'M','F'}
for genre in 'MF':
 assert q(score.replace("'F'",repr(genre))).fetchone()==(1,)
assert q(score.replace('sens_id=3','sens_id=1')).fetchone()==(0,)
assert q(score.replace('sens_id=3','sens_id=2').replace("'F'","'M'")).fetchone()==(0,)
assert len(list(q(partie)))==1
assert len(list(q(partie.replace('(54)','(51,52,53,54)'))))==3
assert {r[1] for r in q(partie.replace('(54)','(51)'))}=={10,30}
q("UPDATE irl_exemple SET genre_illustre=NULL WHERE usage_id=31")
assert not ids(54)
q("UPDATE irl_exemple SET genre_illustre='F' WHERE usage_id=31")
q("UPDATE irl_sens SET image_ref=NULL WHERE id=2")
assert not ids(53)
q("UPDATE irl_sens SET image_ref='bateau.webp' WHERE id=2")
assert ids(53)=={1,2}
q("INSERT INTO irl_regle_etape VALUES(3,53,1,'GENRE','F',NULL,NULL)")
assert ids(53)=={2}
q("INSERT INTO irl_regle_etape VALUES(4,53,2,'TERMINAISON','midi',NULL,NULL)")
assert ids(53)=={2,3}
q("INSERT INTO irl_sens_noeud VALUES(1,'M02','F01.01')")
q("INSERT INTO irl_regle_etape VALUES(5,53,3,'BRANCHE',NULL,'M02','F01')")
assert ids(53)=={1,2,3}
q("INSERT INTO irl_exclusion_etape VALUES(53,1)")
assert ids(53)=={2,3}
q("INSERT INTO irl_usage(id,etape_id,rang,sens_id) VALUES(90,54,1,1)")
q("INSERT INTO irl_exemple VALUES(90,1,'Un voile léger.','M')")
assert ids(54)=={1,3}
q("INSERT INTO irl_exclusion_etape VALUES(54,1)")
assert ids(54)=={3}
reject("INSERT INTO irl_sens_genre VALUES(3,'M')")
reject("INSERT INTO irl_sens_genre VALUES(3,'X')")
reject("INSERT INTO irl_regle_etape VALUES(6,54,1,'GENRE',NULL,NULL,NULL)")
reject("INSERT INTO irl_regle_etape VALUES(7,54,1,'SQL','XXX',NULL,NULL)")
assert not q('pragma foreign_key_check').fetchall()
print('OK · catalogue, deux genres, contraste, ET/OU, branche, hybride, exclusion, tirage et correction')
q("INSERT INTO irl_besoin VALUES(1,'après-midi','Temps')")
q("INSERT INTO irl_besoin_genre VALUES(1,'M'),(1,'F')")
q("INSERT INTO irl_usage(id,etape_id,rang,besoin_id) VALUES(91,51,3,1)")
assert q('SELECT * FROM irl_v_priorite').fetchone()==(1,1,1)
assert q('SELECT count(*) FROM irl_v_carte WHERE usage_id=91').fetchone()==(0,)
q("INSERT INTO irl_collection VALUES(8000,NULL,'G1','G'),(8001,NULL,'G2','G')")
reject("INSERT INTO irl_composition(groupe_id,parcours_id,rang) VALUES(8000,8001,1)")
print('OK · besoin partagé et profondeur de composition')
