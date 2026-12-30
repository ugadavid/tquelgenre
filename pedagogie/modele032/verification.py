from pathlib import Path
import sys
p=Path(sys.argv[1])
def get(n):return next(p.glob(n+'*')).read_text().strip().removesuffix(';')
sql="""CREATE DATABASE essai;
USE essai;
CREATE TABLE irl_graphie(id INT PRIMARY KEY);
INSERT INTO irl_graphie VALUES(812);
CREATE TABLE assertion32 (valeur INT NOT NULL CHECK(valeur=1));
"""
def verify(test):
 global sql
 sql+='INSERT INTO assertion32 SELECT IF(('+test+'),1,0);\n'
def check():
 verify("SELECT COUNT(*)=35 AND SUM(verdict='OK')=35 FROM ("+get('02').split(';',1)[1]+") controle_global")
verify("SELECT feu_vert='OK' FROM ("+get('00')+") avant")
sql+=get('01')+';\n'
verify("SELECT feu_vert LIKE 'STOP%' FROM ("+get('00')+") apres")
check()
verify("SELECT COUNT(*)=135 AND COUNT(DISTINCT sens_id)=135 FROM ("+get('03')+") jeu")
verify("SELECT SUM(id)=812 FROM irl_graphie")
for l in Path(__file__).with_name('test_moteur.sql').read_text().splitlines():
 if l.startswith('SELECT '):verify(l[:-1])
 else:sql+=l+'\n'
check()
sql+="CREATE TABLE preuve_finale (id INT);\n"
Path(sys.argv[2]).write_text(sql)
