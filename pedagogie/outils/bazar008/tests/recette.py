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
q=' '.join((p.parent/'passage/admin/bazar/objets.sql').read_text().split())
print("USE essai_001;")
print("INSERT INTO controles SELECT COUNT(*)=8 AND COUNT(DISTINCT kind)=6 AND SUM(object_name='externe')=0 FROM ("+q+") inventory;")
print("CREATE TABLE preuve_002 (n INT);")
print("CREATE TABLE irl32_demo (a BIGINT UNSIGNED,b BIGINT,c CHAR(4),d CHAR(9),e VARCHAR(4),f TEXT,g MEDIUMTEXT,h MEDIUMBLOB,i BLOB);")
print("CREATE VIEW irl32_v AS SELECT a,c,h FROM irl32_demo;")
cols=' '.join((p.parent/'passage/admin/bazar/colonnes.sql').read_text().split())
print("INSERT INTO controles SELECT SUM(IF(typ='bigint',qty,0))=2 AND SUM(IF(typ='char',qty,0))=2 AND SUM(width_char)=13 AND SUM(typ='text')=1 AND SUM(typ='mediumblob')=1 FROM ("+cols+") x WHERE obj='irl32_demo';")
print("INSERT INTO controles SELECT SUM(qty)=3 AND SUM(width_char)=4 AND SUM(typ='mediumblob')=1 FROM ("+cols+") x WHERE obj='irl32_v';")
print("CREATE TABLE preuve_003 (n INT);")
detail=' '.join((p.parent/'passage/admin/bazar/detail.sql').read_text().split())
for name,n in [('irl32_demo',9),('irl32_v',3),('externe',0)]:
 print("INSERT INTO controles SELECT COUNT(*)="+str(n)+" AND COALESCE(SUM(family='char' AND chars_max=4),0)="+str(int(n>0))+" FROM ("+detail.replace("?",repr(name))+") x;")
print("CREATE TABLE preuve_005 (n INT);")
print("CREATE TABLE noms_test (id INT,g CHAR(1),p CHAR(1),xy INT,abc INT,é INT);")
print("CREATE VIEW noms_vue AS SELECT id AS ID,xy AS ab,abc FROM noms_test;")
for name,n,extra in [('noms_test',4,2),('noms_vue',1,1)]:
 print("INSERT INTO controles SELECT SUM(brief)="+str(n)+" AND SUM(IF(typ='int',brief,0))="+str(extra)+" FROM ("+cols+") x WHERE obj='"+name+"';")
print("CREATE TABLE preuve_006 (n INT);")
