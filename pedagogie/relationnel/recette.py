"""Recette sans dépendance externe, dans une base éphémère."""
from pathlib import Path
import sqlite3

def lire(nom):
    return Path(__file__).with_name(nom).read_text(encoding="utf-8")

db = sqlite3.connect(":memory:")
db.executescript(lire("modele.sql"))
db.executescript(lire("facture.sql"))
total = 0

def verifier(condition, titre):
    global total
    if not condition:
        raise AssertionError(titre)
    total += 1
    print("OK", titre)

def refus(sql):
    try:
        db.execute(sql)
    except sqlite3.IntegrityError:
        return True
    return False

def serie(session, lieu="D-dent", quota=1, competence=1):
    return [(r[1], r[2]) for r in db.execute(lire("selection.sql"),
        dict(session=session, situation=lieu, quota=quota, competence=competence))]

def exemple(usage, langue=None):
    return db.execute(lire("ressource.sql"),
        dict(usage=usage, langue=langue, type="exemple", activite=1)).fetchone()[0]

verifier(db.execute("PRAGMA foreign_keys").fetchone()==(1,), "intégrité active")
verifier(db.execute("SELECT count(*),count(DISTINCT sens) FROM ped_usage WHERE sens=1").fetchone()==(3,1), "trois usages, un sens")
verifier(db.execute("SELECT count(*) FROM lex_sens WHERE lexeme=1").fetchone()==(2,), "polysémie")
verifier(serie(1)==[("D-dent","integral")], "intégral sans exclusion")
verifier(serie(2)==[("D-dent","nouveaute")], "historique isolé")
db.execute("INSERT INTO learn_session VALUES(4,1,'decouverte')")
verifier(serie(4)==[], "découverte stricte")
verifier(serie(4,"13.06")==[("D-devis","nouveaute")], "devis encore inédit")
verifier(serie(3)==[("D-dent","transfert")], "transfert plomberie vers soins")
verifier(serie(3,quota=0)==[], "quota nul")
verifier(serie(3,competence=2)==[("D-dent","consolidation")], "inobservable et compétence distincte")
db.commit()
db.execute("INSERT INTO learn_tentative VALUES(5,3,2,1,1,'2026-01-07T10:00:00Z','F','correct',0,800,'transfert')")
verifier(serie(3)==[("D-dent","consolidation")], "transfert déjà observé dans cette situation")
verifier(serie(3,"D-hotel")==[("D-hotel","transfert")], "nouvelle situation encore disponible")
db.rollback()
db.execute("DELETE FROM learn_tentative WHERE id=3")
verifier(serie(3)==[("D-dent","consolidation")], "aide seule insuffisante")
db.rollback()
for usage, langue, attendu in [(1,"es",4),(1,None,2),(2,"es",3),(2,None,1)]:
    verifier(exemple(usage,langue)==attendu, "portée "+str(attendu))
db.execute("INSERT INTO media_activite VALUES(4,2)")
verifier(exemple(1,"es")==2, "activité incompatible")
verifier(refus("INSERT INTO ped_carte VALUES(6,'X',1,2,1,1,'x')"), "mauvais sens pour un usage")
verifier(refus("INSERT INTO ped_carte VALUES(6,'X',1,1,1,3,'x')"), "mauvaise forme")
verifier(refus("INSERT INTO ped_reponse VALUES(1,1,3)"), "genre étranger au sens")
verifier(refus("UPDATE ped_carte SET consigne='x' WHERE id=1"), "édition figée")
db.execute("INSERT INTO ped_carte VALUES(6,'13.06-09A',2,1,1,1,'Document commercial')")
db.execute("INSERT INTO ped_reponse VALUES(6,1,1)")
db.execute("INSERT INTO ped_relecture VALUES(6,'binaire','Document commercial')")
verifier(db.execute("SELECT carte FROM learn_observation WHERE id=1").fetchone()==(1,), "ancienne tentative préservée")
verifier(db.execute("SELECT count(*) FROM ("+lire("selection.sql").strip().rstrip(";")+") WHERE id=6",dict(session=1,situation="13.06",competence=1,quota=1)).fetchone()==(1,), "nouvelle édition proposée")
# Cas purement synthétique, sans modifier la linguistique de facture.
db.execute("INSERT INTO lex_lexeme VALUES(5,'fr','TEST','nom',1)")
db.execute("INSERT INTO lex_forme VALUES(5,5,'TEST','sg')")
db.execute("INSERT INTO lex_sens VALUES(5,5,'test')")
db.execute("INSERT INTO ped_carte VALUES(7,'TEST',1,5,NULL,5,'test')")
db.execute("INSERT INTO ped_relecture VALUES(7,'binaire','Test synthétique')")
verifier(not db.execute("SELECT 1 FROM ped_binaire WHERE carte=7").fetchone(), "absence de réponse")
db.execute("INSERT INTO lex_genre VALUES(5,5,'F','test',''),(6,5,'M','test','')")
db.execute("INSERT INTO lex_emploi VALUES(5,5,5),(5,5,6)")
db.execute("INSERT INTO ped_reponse VALUES(7,5,5),(7,5,6)")
verifier(not db.execute("SELECT 1 FROM ped_binaire WHERE carte=7").fetchone(), "ambiguïté hors score")
verifier(not db.execute("PRAGMA foreign_key_check").fetchall(), "aucune référence orpheline")
print(total, "contrôles réussis avec SQLite", sqlite3.sqlite_version)
