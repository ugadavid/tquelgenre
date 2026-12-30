"""Contrôle du modèle relationnel sur une copie SQLite en mémoire."""
from pathlib import Path
import sqlite3,json,re
p=Path(__file__).resolve().parents[1]
con=sqlite3.connect(':memory:')
con.executescript('PRAGMA foreign_keys=ON;CREATE TABLE irl_ped_carte(id INTEGER PRIMARY KEY);')
ddl=(p.parent/'php024/tqg-prive/schema24.sql').read_text()
con.executescript(re.sub(r' ENGINE=InnoDB[^;]*| ON UPDATE CURRENT_TIMESTAMP|,KEY[(][^)]*[)]','',ddl))
def load(axis,f):
 d=json.loads(f.read_text())
 con.execute('insert into irl_axe(axe,libelle) values(?,?)',(axis,axis))
 for i,(k,(name,ps)) in enumerate(d['n'].items()):
  con.execute('insert into irl_axe_branche values(?,?,?,?)',(axis,k,name,i))
 for k,(name,ps) in d['n'].items():
  for j,parent in enumerate(ps):con.execute('insert into irl_axe_parent values(?,?,?,?)',(axis,k,parent,j))
 for i,(card,links) in enumerate(sorted(d['l'].items())):
  con.execute('insert or ignore into irl_ped_carte values(?)',(i,))
  for branch,state in links.items():con.execute('insert into irl_axe_lien values(?,?,?,?)',(axis,i,branch,state))
 con.commit()
def snap():
 return [con.execute("select * from irl_axe_"+t+" where axe='M01'").fetchall() for t in ['branche','parent','lien']]
load('M01',p.parent/'php024/tqg-prive/nature24.json')
before=snap()
load('M03',p/'tqg-prive/lieux25.json')
assert before==snap()
assert con.execute("select count(*),count(distinct carte) from irl_axe_lien where axe='M03'").fetchone()==(232,127)
try:load('M03',p/'tqg-prive/lieux25.json')
except sqlite3.IntegrityError:con.rollback()
else:raise AssertionError
assert con.execute("select count(*) from irl_axe_branche where axe='M03'").fetchone()==(209,)
print('M01 intact, M03 OK')
