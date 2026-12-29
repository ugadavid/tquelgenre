"""PED-005. Construction sur base vide, aucun profil ni historique persistant."""
from pathlib import Path
import argparse
import csv
import re
import sqlite3

ici = Path(__file__).resolve().parent
src = ici.parent / 'situations' / '13-06'
def lire(p):
    return p.read_text(encoding="utf-8")

def verifier(ok, message):
    if not ok:
        raise ValueError(message)

def construire(db):
    lignes = [tuple(x.strip() for x in l.strip('|').split('|'))
              for l in lire(src/'cartes.md').splitlines() if re.match(r'^\| \d',l)]
    ids = [f'{i:02}{j}' for i in range(1,13) for j in 'ABCDEF']
    verifier([x[0] for x in lignes]==ids,'72 repères attendus en ordre source')
    revue = list(csv.DictReader(lire(ici/'revue.tsv').splitlines(), delimiter='\t'))
    verifier([x['id'] for x in revue]==ids,'revue incomplète')
    scenes = re.findall(r'^\*\*(.+?) · (.+?)\*\* · \[Cartes (\d+)A',lire(src/'scenes.md'),re.M)
    verifier([x[2] for x in scenes]==ids_scenes(), 'scènes non reconnues')
    db.execute("PRAGMA page_size=1024")
    db.executescript(lire(ici/'modele.sql'))
    q=db.execute
    q('BEGIN')
    q("INSERT INTO lex_langue VALUES ('fr','français')")
    q("INSERT INTO ped_univers VALUES(13,'Ma maison et son entretien')")
    q("INSERT INTO ped_situation VALUES('13.06','Appeler un plombier pour une fuite')")
    q("INSERT INTO ped_classement VALUES(13,'13.06')")
    q("INSERT INTO ped_activite VALUES(1,'glissé')")
    q("INSERT INTO ped_competence VALUES(1,'identifier le genre')")
    q("""CREATE TABLE audit_source(
         repere TEXT PRIMARY KEY NOT NULL,
         carte INTEGER UNIQUE NOT NULL REFERENCES ped_carte, mot TEXT NOT NULL, indice TEXT NOT NULL,
         reponse TEXT NOT NULL, exemple TEXT NOT NULL, avis TEXT NOT NULL,
         observation TEXT NOT NULL, proposition TEXT NOT NULL)""")
    canaux=['oral','téléphone','oral','message et appel','téléphone','oral','oral','oral','téléphone','courriel','échange','échange']
    roles=['proche','plombier','voisine','bailleur et assurance']+['plombier']*5+['assurance']*3
    for lieu,action,num in scenes:
        i=int(num)
        q('INSERT INTO ped_scenario VALUES(?,?)',(i,lieu))
        q('INSERT INTO ped_action VALUES(?,?)',(i,action))
        q("INSERT INTO ped_etape VALUES(?,'13.06',?,?,?,?,?)",(i,i,i,canaux[i-1],roles[i-1],'courant'))
    for row,r in zip(lignes,revue):
        code,mot,indice,rep,ex=row
        i=int(code[:2])*10+ord(code[-1])-64
        art,nom=rep.split(' ',1)
        genre={'un':'M','une':'F','la':'F','le':'M'}[art]
        verifier(nom==mot==r['mot'] and genre==r['genre'] and r['avis'] in ('OK','R','X'),code+' désaccord source/relecture')
        q("INSERT INTO lex_lexeme VALUES(?,'fr',?,'nom',1)",(i,mot))
        q("INSERT INTO lex_forme VALUES(?,?,?,'sg')",(i,i,mot))
        q("INSERT INTO lex_sens VALUES(?,?,?)",(i,i,r['definition']))
        q("INSERT INTO lex_genre VALUES(?,?,?,'retenu','13.06')",(i,i,genre))
        q("INSERT INTO lex_emploi VALUES(?,?,?)",(i,i,i))
        debut=code[-1] in 'AB'
        q("INSERT INTO ped_usage VALUES(?,?,?,?,?)",(i,i//10,i,1 if debut else 2,'Duo de départ' if debut else 'Complément de scène'))
        q("INSERT INTO ped_carte VALUES(?,?,1,?,?,?,?)",(i,'13.06-'+code,i,i,i,indice))
        q("INSERT INTO ped_reponse VALUES(?,?,?)",(i,i,i))
        dest={'OK':'binaire','R':'binaire','X':'exploration'}[r['avis']]
        if code=='10F':
            dest='accord'
        q("INSERT INTO ped_relecture VALUES(?,?,?)",(i,dest,r['observation']))
        q("INSERT INTO audit_source VALUES(?,?,?,?,?,?,?,?,?)",(code,i,mot,indice,rep,ex,r['avis'],r['observation'],r['proposition']))
        for k,(type_,texte) in enumerate([('reponse',rep),('exemple',ex)]):
            v=2*i+k
            q("INSERT INTO media_ressource VALUES(?,?)",(v,type_))
            q("INSERT INTO editorial_version VALUES(?,?,1,?,'TQG',?)",(v,v,'cartes.md / '+code,'brouillon' if r['avis']=='X' else 'valide'))
            q("INSERT INTO media_texte VALUES(?,?)",(v,texte))
            q("INSERT INTO media_portee VALUES(?,?,?,NULL)",(v,i,i if k else None))
    # Reconstituer les cinq colonnes depuis les tables métier, sans audit_source.
    copie=q("""SELECT substr(c.repere,7),f.graphie,c.consigne,a.contenu,b.contenu
    FROM ped_carte c JOIN lex_forme f ON f.id=c.forme
    JOIN media_portee p ON p.sens=c.sens AND p.usage IS NULL
    JOIN media_texte a ON a.version=p.version
    JOIN media_portee e ON e.usage=c.usage JOIN media_texte b ON b.version=e.version
    ORDER BY c.repere""").fetchall()
    verifier(copie==lignes,'écart de restitution')
    verifier(not q('PRAGMA foreign_key_check').fetchall(),'clé étrangère')
    verifier(q('PRAGMA integrity_check').fetchone()==('ok',),'intégrité')
    db.commit()
    return lignes

def ids_scenes():
    return [f'{i:02}' for i in range(1,13)]

def recette(db,lignes):
    q=db.execute
    def mesure(codes):
        g={x[0]:x[3].split()[0] in ('un','le') for x in lignes}
        return sum(g[x]!=g[y] for x,y in zip(codes,codes[1:]))
    codes=[r[0] for r in lignes]
    print('Alternances source',mesure(codes),'sur 71')
    print('Scènes alternées',[n for n in ids_scenes() if mesure([x for x in codes if x.startswith(n)])==5])
    print(q("SELECT avis,etat,count(*) FROM audit_source a JOIN ped_diagnostic d USING(carte) GROUP BY avis,etat").fetchall())
    exclues={r[0] for r in q("SELECT repere FROM audit_source WHERE avis='X'")}
    verifier(exclues==set('02A 04C 07A 08E 08F 10F'.split()),'exclusions inattendues')
    q('SAVEPOINT simulation')
    q('INSERT INTO learn_personne VALUES(1)')
    for i,mode in enumerate(('integral','decouverte','mixte'),1):
        q('INSERT INTO learn_session VALUES(?,1,?)',(i,mode))
    def serie(i,quota=1):
        return {r[1][6:]:r[2] for r in q(lire(ici/'selection.sql'),dict(session=i,situation='13.06',competence=1,quota=quota))}
    total=serie(1)
    verifier(set(total)==set(codes)-exclues and set(total.values())=={'integral'},'intégral')
    print('Alternances SQL',mesure(list(total)),'sur',len(total)-1)
    verifier(set(serie(2))==set(total) and set(serie(3).values())=={'nouveaute'},'première visite')
    q("INSERT INTO ped_situation VALUES('TEST','Autre contexte')")
    q("INSERT INTO ped_etape VALUES(99,'TEST',9,9,'oral','garagiste','courant')")
    q("INSERT INTO ped_usage VALUES(999,99,91,1,'test')")
    q("INSERT INTO ped_carte VALUES(999,'TEST',1,91,999,91,'Prix facturé au garage')")
    q("INSERT INTO ped_reponse VALUES(999,91,91)")
    q("INSERT INTO ped_relecture VALUES(999,'binaire','test')")
    for i,carte in [(1,999),(2,12)]:
        q("INSERT INTO learn_tentative VALUES(?,1,?,1,1,'2026-01-01T10:00:00Z','F','correct',0,800,'integral')",(i,carte))
    mix=serie(3)
    verifier(serie(1)==total and set(serie(2))==set(total)-{'09A','01B'},'modes après essais')
    verifier(mix['01B']=='consolidation' and mix['09A']=='transfert' and list(mix.values()).count('nouveaute')==64,'mixte')
    verifier(set(serie(3,0))==set(total)-{'09A'},'quota zéro')
    print('Après historique',len(total),len(serie(2)),len(mix),len(serie(3,0)))
    q('ROLLBACK TO simulation')
    q('RELEASE simulation')
    verifier(q('SELECT count(*) FROM learn_personne').fetchone()==(0,),'simulation persistante')
    verifier(q('SELECT count(*) FROM ped_carte').fetchone()==(72,),'volume final')
    print('72 cartes restituées, 360 champs identiques')

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--sortie',type=Path,help='nouveau fichier SQLite, jamais écrasé')
    args=cli.parse_args()
    con=sqlite3.connect(':memory:')
    recette(con,construire(con))
    if args.sortie:
        args.sortie.touch(exist_ok=False)
        dest=sqlite3.connect(args.sortie)
        con.backup(dest)
        dest.close()
        con.close()
        con=sqlite3.connect(args.sortie.resolve().as_uri()+'?mode=ro',uri=True)
        verifier(con.execute('SELECT count(*) FROM ped_carte').fetchone()==(72,),'relecture')
        verifier(con.execute('PRAGMA integrity_check').fetchone()==('ok',),'fichier')
        print('Base relue',args.sortie)
    con.close()
