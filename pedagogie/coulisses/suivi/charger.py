"""Initialise une nouvelle base de recette à partir de la maquette autonome TQG-PED-008."""
import json, sqlite3, sys
from pathlib import Path
from contextlib import closing

root = Path(__file__).resolve().parent
path = Path(sys.argv[1]) if len(sys.argv)>1 else root / 'coulisses.sqlite'
html = (root / 'TQuelGenre-Coulisses-008.html').read_text(encoding='utf-8')
data = json.JSONDecoder().raw_decode(html.split('const data=',1)[1])[0]
if path.exists():
    raise SystemExit("Fichier déjà présent. Choisir un chemin neuf.")
with closing(sqlite3.connect(path)) as db:
    db.executescript((root/'suivi.sql').read_text(encoding='utf-8'))
    db.executescript((root/'recette.sql').read_text(encoding='utf-8'))
    db.execute("INSERT INTO Actor VALUES(3,'Import initial')")
    def add(key,kind,title,payload,parent=None,pos=0):
        db.execute('INSERT INTO EditorialObject VALUES(1,?,?,?)',(key,kind,title))
        db.execute("INSERT INTO ContentRevision VALUES(1,?,1,3,unixepoch()*1000,?)",
                   (key,json.dumps(payload,ensure_ascii=False)))
        if parent:
            db.execute('INSERT INTO ContextLink VALUES(1,?,?,?)',(parent,key,pos))
    add('u0','situation','La fuite d’eau',{'code':'13.06'})
    for j,s in enumerate(data['sc']):
        add(f's{j}','scene',s[1],s,'u0',j)
    for i,c in enumerate(data['cards']):
        key=f'c{i}'
        add(key,'card',c['a'],{k:v for k,v in c.items() if k not in ('x','d')},f's{i//6}',i%6)
        add(f'd{i}','definition',c['d'],c['d'],key)
        for j,x in enumerate(c['x']):
            add(f'x{i}_{j}','example',x[2],x,key,j+1)
    for code,kind,rows in [('a','audio',data['rec']),('p','picture',data['pics'])]:
        for i,r in enumerate(rows):
            parent=next((f'c{k}' for k,c in enumerate(data['cards']) if c['id']==r[2 if code=='a' else 3]),'u0')
            add(f'{code}{i}',kind,r[0],r,parent,i)
    assert db.execute('SELECT count(*) FROM EditorialObject').fetchone()==(877,)
    assert db.execute('SELECT count(*) FROM ReviewState WHERE actor=1 AND status=0').fetchone()==(877,)
    assert not db.execute('PRAGMA foreign_key_check').fetchall()
    assert db.execute('PRAGMA integrity_check').fetchone()==('ok',)
    db.commit()
    print(db.execute('SELECT kind,count(*) FROM EditorialObject GROUP BY kind').fetchall())
    print(path)
