from pathlib import Path
p=Path(__file__).parent
sql=' '.join((p.parent/'passage/admin/bazar/comptage.sql').read_text().split())
print((p/'base.sql').read_text())
print('CREATE TEMPORARY TABLE controles (n INT NOT NULL CHECK(n=1));')
for changes,expected in [('',[2,1,1,1,1,1]),('CREATE VIEW seconde_vue AS SELECT n FROM seconde;',[2,2,1,1,1,1]),('USE temoin_001;',[1,0,0,0,0,0])]:
 if changes:print(changes)
 cond=' AND '.join(k+'_count='+str(v) for k,v in zip('tables views procedures functions triggers events'.split(),expected))
 print(f'INSERT INTO essai_001.controles SELECT ({cond}) FROM ({sql}) c;')
print('CREATE TABLE preuve_001 (id INT);')
