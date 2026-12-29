"""PED-006. Jeux d'essai privés, éphémères, sans voix réelle."""
from pathlib import Path
import tempfile
import wave
import sqlite3
from catalogue import construire,identifiant
import studio

nb=0
def ok(valeur,nom):
    global nb
    if not valeur:
        raise AssertionError(nom)
    nb+=1
    print('OK',nom)

def rejeter(action,nom):
    try:
        action()
    except (sqlite3.IntegrityError,ValueError):
        ok(True,nom)
    else:
        raise AssertionError(nom)

with tempfile.TemporaryDirectory() as dossier:
    root=Path(dossier)
    original=construire()
    chemin=root/'test.sqlite'
    dest=sqlite3.connect(chemin)
    original.backup(dest)
    original.close()
    dest.close()
    db=studio.connexion(chemin)
    q=db.execute
    def valeur(sql,args=()):
        return q(sql,args).fetchone()[0]
    ok(valeur('PRAGMA foreign_keys')==1,'clés activées après réouverture')
    ok(valeur("SELECT count(DISTINCT repere) FROM lien")==72,'72 cartes')
    ok(valeur("SELECT count(*) FROM lien WHERE type IN ('mot','defini','indefini')")==214,'214 lectures prioritaires')
    ok(valeur("SELECT count(*) FROM lien WHERE type IN ('phrase','expression')")==239,'239 répliques')
    ok(valeur("SELECT count(*) FROM studio")==471,'471 textes distincts')
    ok(valeur("SELECT count(*) FROM transcription")==10,'10 transcriptions proposées')
    ok(valeur("SELECT count(*) FROM illustration WHERE statut='prevue'")==10,'10 projets visuels')
    ok(valeur("SELECT count(*) FROM fichier")==0,'aucun média prétendu enregistré')
    ok(valeur("SELECT count(*) FROM emploi WHERE enonce=?",(identifiant('livre'),))==2,'livre partagé')
    ok(identifiant('un livre')!=identifiant('une livre'),'articles distincts')
    ok(valeur("SELECT count(*) FROM emploi WHERE cible='serrure' AND type='mot'")==2,'clé et clef')
    ok(identifiant('clé')==identifiant('cle\u0301'),'normalisation Unicode')
    ok(valeur("SELECT count(*) FROM emploi WHERE cible='personnes' AND type='indefini'")==0,'gens au pluriel')
    ok(valeur("SELECT count(*) FROM transcription WHERE enonce=?",(identifiant('pression'),))==2,'deux variantes')
    ok(valeur("SELECT count(*) FROM marque WHERE extrait='mon' AND oral=0 AND ecrit=0")==1,'mon assurance')
    ok(valeur("SELECT count(*) FROM marque WHERE extrait='nouvel' AND oral=0 AND ecrit=1")==1,'nouvel évier')
    ok(valeur("SELECT count(*) FROM enonce WHERE texte LIKE '%foutu siphon%'")>=1,'siphon conservé')
    ok(valeur("SELECT count(*) FROM enonce WHERE texte IN ('une vétusté','une main-d’œuvre')")==0,'groupes naturels')
    ok(valeur("SELECT count(*) FROM enonce WHERE texte='l’évier'")==1,'élision')
    q("INSERT INTO application VALUES('B','Deuxième application fictive')")
    eid=identifiant('robinet')
    q("INSERT INTO lien SELECT 'B','autre-repere',cible,enonce,type,contexte FROM emploi WHERE enonce=?",(eid,))
    q("INSERT INTO locuteur VALUES('fixture','Signal temporaire','fr','test')")
    q("INSERT INTO credit VALUES('c','test','outil local','essai','aucune',NULL)")
    db.commit()

    def wav(i,prononce='robinet',debit='naturel'):
        # Silence PCM de longueur variable. Aucun test de qualité linguistique.
        nom=f'test{i}.wav'
        with wave.open(str(root/nom),'wb') as f:
            f.setparams((1,2,16000,0,'NONE','NONE'))
            f.writeframes(bytes(32000+32*i))
        return studio.importer(db,root,nom,eid,'fixture','c',prononce,debit)
    def lire(app):
        return studio.retrouver(db,root,app,eid,'fixture')
    def autoriser(app,pid):
        q("INSERT INTO autorisation SELECT ?,master,'preuve fictive',1 FROM prise WHERE id=?",(app,pid))
        db.commit()

    p=wav(1)
    ok(valeur('SELECT duree_ms FROM audio')==1001,'métadonnées WAV')
    rejeter(lambda:studio.importer(db,root,'test1.wav',eid,'fixture','c','robinet'),'doublon refusé')
    autoriser('tqg',p)
    ok(lire('tqg') is None,'prise brute non diffusée')
    studio.retenir(db,p,'test')
    ok(lire('tqg')==root/'test1.wav' and lire('B') is None,'autorisation par application')
    autoriser('B',p)
    ok(lire('tqg')==lire('B') and valeur('SELECT count(*) FROM fichier')==1,'même WAV pour deux applications')
    q("UPDATE autorisation SET actif=0 WHERE application='B'")
    db.commit()
    ok(lire('B') is None and lire('tqg') is not None,'retrait indépendant')
    mauvais=wav(2,'le robinet')
    rejeter(lambda:studio.retenir(db,mauvais,'test'),'texte différent')
    ok(lire('tqg')==root/'test1.wav','sélection antérieure préservée')
    nouveau=wav(3)
    studio.retenir(db,nouveau,'test')
    ok(lire('tqg') is None,'pas de droit hérité par la nouvelle prise')
    autoriser('tqg',nouveau)
    ok(lire('tqg')==root/'test3.wav' and valeur("SELECT count(*) FROM prise WHERE statut='ecarte'")==1,'reprise et ancien master conservé')
    lent=wav(4,debit='lent')
    studio.retenir(db,lent,'test')
    ok(valeur("SELECT count(*) FROM prise WHERE statut='retenu'")==2,'deux débits')
    tid=valeur('SELECT id FROM transcription WHERE enonce=?',(eid,))
    q("INSERT INTO alignement VALUES(?,?,?,1,0,350)",(nouveau,eid,tid))
    rejeter(lambda:q("INSERT INTO alignement VALUES(?,?,?,2,350,4000)",(nouveau,eid,tid)),'segment hors durée')
    rejeter(lambda:q("UPDATE illustration SET statut='validee' WHERE id='img-fuite'"),'image sans fichier')
    ok(valeur('SELECT count(*) FROM images')==0,'aucun projet visuel diffusé')
    # Métadonnées entièrement fictives, aucune image réelle fournie.
    faux='a'*64
    q("INSERT INTO fichier VALUES(?,'test.png','image/png',100,NULL)",(faux,))
    q("INSERT INTO image VALUES(?,100,100,1,0.5,0.5,'test','c')",(faux,))
    q("UPDATE illustration SET fichier=?,alternative='Robinet',statut='validee' WHERE id='img-fr-02A'",(faux,))
    ok(valeur('SELECT count(*) FROM images')==0,'image validée sans droit')
    q("INSERT INTO autorisation VALUES('tqg',?,'essai',1)",(faux,))
    ok(q("SELECT application,repere FROM images").fetchall()==[('tqg','13.06-02A')],'image limitée au sens et à l’application')
    q("INSERT INTO fichier SELECT ?,'test.opus','audio/opus',100,master FROM prise WHERE id=?",('b'*64,nouveau))
    q("INSERT INTO audio VALUES(?,48000,1,1003,'opus')",('b'*64,))
    ok(valeur('SELECT count(*) FROM rendus_audio')==0,'aucune déclinaison par défaut')
    q("INSERT INTO autorisation VALUES('tqg',?,'essai',1)",('b'*64,))
    ok(valeur('SELECT count(*) FROM rendus_audio')==1,'déclinaison liée au master')
    ok(valeur("SELECT count(*) FROM graphie WHERE cible='serrure'")==2,'deux graphies indexées')
    db.commit()
    (root/'test3.wav').write_bytes(b'test')
    rejeter(lambda:lire('tqg'),'altération détectée')
    ok(not q('PRAGMA foreign_key_check').fetchall() and valeur('PRAGMA integrity_check')=='ok','intégrité')
    db.close()
print(nb,'contrôles réussis')
