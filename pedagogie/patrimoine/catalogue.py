"""Reconstruit un instantané public sans média, à partir de la situation 13.06."""
from pathlib import Path
import argparse
import hashlib
import sqlite3
import sys
import unicodedata

ici = Path(__file__).resolve().parent
sys.path.insert(0,str(ici.parent/'relationnel'))
import plombier

def identifiant(texte,lecture='',langue='fr'):
    cle='\0'.join([langue,unicodedata.normalize('NFC',texte),lecture])
    return hashlib.sha256(cle.encode()).hexdigest()

def ouvrir(fichier=':memory:'):
    db=sqlite3.connect(fichier)
    db.execute('PRAGMA foreign_keys=ON')
    return db

def construire():
    src=ouvrir()
    plombier.construire(src)
    db=ouvrir()
    db.executescript((ici/'bibliotheque.sql').read_text(encoding='utf8'))
    q=db.execute
    q("INSERT INTO application VALUES('tqg','TQuel Genre ?')")
    def ajouter(cible,texte,type_,ctx='',priorite=1,repere=None):
        texte=unicodedata.normalize('NFC',texte)
        eid=identifiant(texte)
        q("INSERT INTO enonce VALUES(?,'fr',?,'') ON CONFLICT(id) DO NOTHING",(eid,texte))
        lien=(cible,eid,type_,ctx)
        q("INSERT INTO emploi VALUES(?,?,?,?,?)",(*lien,priorite))
        if repere:
            q("INSERT INTO lien VALUES('tqg',?,?,?,?,?)",(repere,*lien))
        return eid
    def fiche(code,mot,sens,genre,nombre,elision,note,repere=None):
        q("INSERT INTO cible VALUES(?,'fr',?,?,?,?,?,?)",(code,mot,sens,genre,nombre,elision,note))
        ajouter(code,mot,'mot',repere=repere)
        det='les ' if nombre=='pl' else ('l’' if elision else ('le ' if genre=='M' else 'la '))
        ajouter(code,det+mot,'defini',repere=repere)
        if mot not in ('main-d’œuvre','vétusté','gens'):
            ajouter(code,('un ' if genre=='M' else 'une ')+mot,'indefini',repere=repere)
    # Liste close de ce corpus, sans règle automatique sur h ou y.
    elides=set('01C 02B 03C 03E 03F 04B 05B 05D 05F 07B 08D 08F 09D 10D 11A 12A'.split())
    for rep,mot,genre,definition in src.execute("""SELECT a.repere,a.mot,g.genre,d.definition
       FROM audit_source a JOIN ped_carte c ON c.id=a.carte JOIN lex_genre g ON g.sens=c.sens
       JOIN definitions d ON d.repere=a.repere ORDER BY a.repere"""):
        fiche('fr-'+rep,mot,definition,genre,'sg',int(rep in elides),'13.06','13.06-'+rep)
    for rep,texte,ctx,portee,sens in src.execute('SELECT repere,phrase,contexte,portee,sens FROM usages ORDER BY repere,ordre'):
        cible='fr-'+rep
        if sens and sens>=800:
            cible='sens-'+str(sens)
            if not q('SELECT 1 FROM cible WHERE id=?',(cible,)).fetchone():
                mot,definition,genre=src.execute("""SELECT l.lemme,s.definition,g.genre FROM lex_sens s
                    JOIN lex_lexeme l ON l.id=s.lexeme JOIN lex_genre g ON g.sens=s.id WHERE s.id=?""",(sens,)).fetchone()
                q("INSERT INTO cible VALUES(?,'fr',?,?,?,'sg',0,'emploi complémentaire')",(cible,mot,definition,genre))
        if portee in ('contraste','expression'):
            # Une référence de classement ne vaut pas attribution du sens littéral.
            cible='hors-'+rep+'-'+portee
            q("""INSERT OR IGNORE INTO cible VALUES(?,'fr',?,?,'hors score','groupe',NULL,'association thématique')""",
              (cible,rep,portee))
        ajouter(cible,texte,'expression' if portee=='expression' else 'phrase',portee+' / '+ctx,3,'13.06-'+rep)
    src.close()
    fiche('ouvrage','livre','Ouvrage à lire','M','sg',0,'homonyme')
    fiche('poids','livre','Unité de poids','F','sg',0,'homonyme')
    fiche('serrure','clé','Objet pour ouvrir une serrure','F','sg',0,'variante clef')
    ajouter('serrure','clef','mot','variante',2)
    fiche('personnes','gens','Ensemble de personnes','accord','pl',None,'accords selon le contexte')
    for cible,texte in [('fr-02A','un nouveau robinet'),('fr-01C','un nouvel évier'),
        ('fr-01C','les éviers'),('fr-04B','mon assurance'),('fr-04B','une bonne assurance'),
        ('personnes','Ces bonnes gens sont accueillants.'),('fr-07A','ce foutu siphon')]:
        ajouter(cible,texte,'groupe',priorite=2,repere='13.06-'+cible[3:] if cible.startswith('fr-') else None)
    q("""INSERT INTO graphie
         SELECT x.cible,x.enonce,x.type,x.contexte,
                CASE WHEN x.contexte='variante' THEN 'variante' ELSE 'référence' END,
                c.nombre,NULL FROM emploi x JOIN cible c ON x.cible=c.id WHERE x.type='mot'""")
    for mot,fin in [('robinet','et'),('pression','ion'),('assurance','ance'),('siphon','on')]:
        q('UPDATE graphie SET terminaison=? WHERE enonce=?',(fin,identifiant(mot)))
    for mot,api in [('robinet','ʁɔ.bi.nɛ'),('évier','e.vje'),('assurance','a.sy.ʁɑ̃s'),
            ('livre','livʁ'),('clé','kle'),('clef','kle'),('gens','ʒɑ̃'),('pression','pʁɛ.sjɔ̃'),
            ('pression','pʁe.sjɔ̃'),('siphon','si.fɔ̃')]:
        ref='https://fr.wiktionary.org/wiki/'+('clé' if mot=='clef' else mot)
        tid=q("INSERT INTO transcription(enonce,api,variante,source,statut) VALUES(?,?,'français',?,'proposition')",
              (identifiant(mot),api,ref)).lastrowid
        for rang,seg in enumerate(api.split('.'),1):
            q("INSERT INTO syllabe VALUES(?,?,?)",(tid,rang,seg))
    for cible,texte,part,nature,ecrit,oral,note in [
        ('fr-02A','le robinet','le','article',1,1,'masculin'),
        ('fr-01C','l’évier','l’','élision',0,0,'article non distinctif'),
        ('fr-01C','un nouvel évier','un','article',1,1,'masculin'),
        ('fr-01C','un nouvel évier','nouvel','adjectif',1,0,'homophone de nouvelle'),
        ('fr-04B','mon assurance','mon','possessif',0,0,'voyelle initiale'),
        ('fr-04B','une bonne assurance','bonne','adjectif',1,1,'féminin'),
        ('fr-07A','ce foutu siphon','foutu','adjectif',1,0,'foutue se prononce de même'),
        ('fr-10F','La pièce jointe est lisible.','jointe','adjectif',1,1,'féminin')]:
        eid=identifiant(texte)
        typ,ctx=q('SELECT type,contexte FROM emploi WHERE cible=? AND enonce=?',(cible,eid)).fetchone()
        q('INSERT INTO marque VALUES(?,?,?,?,?,?,?,?,?,?)',(cible,eid,typ,ctx,texte.index(part),part,nature,ecrit,oral,note))
    for cible,desc in [('fr-02A','Robinet isolé'),('fr-01C','Évier de cuisine'),('fr-04B','Contrat habitation sans données personnelles'),
         ('ouvrage','Livre ouvert'),('poids','Balance et poids'),('serrure','Clé de serrure'),('personnes','Groupe de personnes'),
         ('fr-08E','Cadran d’un manomètre'),('fr-07A','Siphon sous un évier')]:
        q("INSERT INTO illustration(id,cible,description,statut) VALUES(?,?,?,'prevue')",('img-'+cible,cible,desc))
    q("""INSERT INTO illustration SELECT 'img-fuite',cible,enonce,type,contexte,
       'Goutte qui se forme au bec du robinet',NULL,NULL,'prevue'
       FROM emploi JOIN enonce ON enonce.id=emploi.enonce WHERE cible='fr-02A' AND texte='Mon robinet fuit.'""")
    db.commit()
    return db

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--sortie',type=Path)
    opt=cli.parse_args()
    db=construire()
    for table in ('emploi','enonce','transcription','illustration','prise','fichier'):
        print(table,db.execute('SELECT count(*) FROM '+table).fetchone()[0])
    print(db.execute('SELECT priorite,count(*) FROM studio GROUP BY priorite').fetchall())
    if opt.sortie:
        opt.sortie.touch(exist_ok=False)
        dest=ouvrir(opt.sortie)
        db.backup(dest)
        dest.close()
    db.close()
