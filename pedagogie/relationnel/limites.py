"""Jouer les mêmes cas contre PED-003 (répertoire en argument) ou PED-004."""
from pathlib import Path
import sqlite3
import sys

base = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent
db = sqlite3.connect(":memory:")
run = db.execute
for name in ("modele.sql", "facture.sql"):
    db.executescript((base / name).read_text(encoding="utf-8"))
nouveau = bool(run("SELECT 1 FROM sqlite_master WHERE name='ped_relecture'").fetchone())
tests = []

def controle(label, obtenu, attendu):
    tests.append(obtenu == attendu)
    print("OK" if tests[-1] else "ECHEC", label, repr(obtenu), "/", repr(attendu))

def noter(i):
    row = run("SELECT attendu FROM ped_binaire WHERE carte=?", (i,)).fetchone()
    return row[0] if row else None

def lex(i, mot, sens, genres, homonyme=1, lemme=None, nombre="sg"):
    run("INSERT INTO lex_lexeme VALUES(?,'fr',?,'nom',?)",(i,lemme or mot,homonyme))
    run("INSERT INTO lex_forme VALUES(?,?,?,?)",(i,i,mot,nombre))
    sens_genres(i,i,sens,genres)

def sens_genres(i,l,sens,genres):
    run("INSERT INTO lex_sens VALUES(?,?,?)",(i,l,sens))
    for g in genres:
        run("INSERT INTO lex_genre VALUES(?,?,?,'test','')",(gid(i,g),i,g))

def gid(i,g):
    return i*10+int(g=="F")

def emploi(i,forme,genres):
    if nouveau:
        for g in genres:
            run("INSERT INTO lex_emploi VALUES(?,?,?) ON CONFLICT DO NOTHING",(i,forme,gid(i,g)))

def carte(id,sens,forme,indice,possibles,saisis,etat="binaire"):
    emploi(sens,forme,possibles)
    run("INSERT INTO ped_carte VALUES(?,?,1,?,NULL,?,?)",(id,"test-"+str(id),sens,forme,indice))
    for g in saisis:
        run("INSERT INTO ped_reponse VALUES(?,?,?)",(id,sens,gid(sens,g)))
    if nouveau and etat:
        run("INSERT INTO ped_relecture VALUES(?,?,?)",(id,etat,indice))

controle("facture commerciale",noter(1),"F")
controle("facture artistique",noter(4),"F")
controle("sens distincts",run("SELECT count(DISTINCT sens) FROM ped_carte WHERE id IN (1,4)").fetchone()[0],2)

lex(10,"livre","ouvrage","M")
lex(11,"livre","unité de poids","F",2)
carte(10,10,10,"Ouvrage à lire","M","M")
carte(11,11,11,"Unité de poids","F","F")
carte(12,10,10,"Mot isolé","M","M","exploration")
controle("livre ouvrage",noter(10),"M")
controle("livre poids",noter(11),"F")
controle("livre isolé",noter(12),None)

lex(20,"pièce","composant","F")
for i,s in [(20,"composant"),(21,"salle"),(22,"document")]:
    if i!=20:
        sens_genres(i,20,s,"F")
    carte(i,i,20,s,"F","F")
controle("pièce trois sens",[noter(i) for i in (20,21,22)],["F"]*3)

lex(30,"artiste","personne qui crée","FM")
carte(30,30,30,"Aucun référent précisé","FM","F")
controle("artiste réponse omise",noter(30),None)
run("INSERT INTO ped_reponse VALUES(30,30,300)")
controle("artiste deux réponses",noter(30),None)

lex(40,"amour","sentiment","MF")
run("INSERT INTO lex_forme VALUES(41,40,'amours','pl')")
carte(40,40,40,"Sentiment au singulier courant","M","M")
carte(41,40,41,"Sentiment au pluriel, registres mélangés","MF","M")
carte(42,40,40,"Erreur de saisie au singulier","M","F")
controle("amour singulier",noter(40),"M")
controle("amours pluriel",noter(41),None)
controle("amour mauvais corrigé",noter(42),None)

lex(50,"après-midi","partie du jour","MF")
carte(50,50,50,"Entre midi et le soir","MF","M")
controle("après-midi préférence unique saisie",noter(50),None)

lex(60,"vacances","période de repos","F",lemme="vacance",nombre="pl")
run("INSERT INTO lex_forme VALUES(61,60,'vacance','sg')")
sens_genres(61,60,"poste inoccupé","F")
carte(60,60,60,"Période de repos","F","F")
carte(61,61,61,"Poste inoccupé","F","F")
carte(62,60,61,"Repos scolaire attribué au singulier","","F")
controle("vacances repos",noter(60),"F")
controle("vacance de poste",noter(61),"F")
controle("vacance mauvais sens",noter(62),None)

lex(70,"gens","personnes","M",nombre="pl")
carte(70,70,70,"Accords à comparer en contexte","M","M","accord")
controle("gens réservé aux accords",noter(70),None)

lex(80,"clé","objet pour ouvrir","F")
run("INSERT INTO lex_forme VALUES(81,80,'clef','sg')")
for i in [80,81]:
    carte(i,80,i,"Ouvre une serrure","F","F")
controle("clé et clef",[noter(80),noter(81)],["F","F"])
controle("un sens commun",run("SELECT count(DISTINCT sens) FROM ped_carte WHERE id IN (80,81)").fetchone()[0],1)

for i,mot,indice in [(90,"pomme de terre","Tubercule"),(100,"main-d’œuvre","Travail facturé hors fournitures")]:
    lex(i,mot,indice,"F")
    carte(i,i,i,indice,"F","F")
    controle(mot,noter(i),"F")

lex(110,"Internet","réseau mondial","M")
carte(110,110,110,"Sur Internet","M","M","exploration")
controle("Internet sans article en production",noter(110),None)
carte(111,110,110,"Genre lexical du nom du réseau","M","M")
controle("Internet genre lexical",noter(111),"M")
carte(112,110,110,"En attente de relecture","M","M",None)
controle("brouillon sans relecture",noter(112),None)

run("INSERT INTO ped_carte VALUES(120,'13.06-09A',2,1,1,1,'En préparation')")
selection=(base/"selection.sql").read_text(encoding="utf-8")
def selectionnes():
    return [r[0] for r in run(selection,dict(session=1,situation="13.06",competence=1,quota=1))]
controle("brouillon conserve la version jouable",1 in selectionnes(),True)
if nouveau:
    def diagnostic(i):
        return run("SELECT etat FROM ped_diagnostic WHERE carte=?", (i,)).fetchone()[0]
    for i,etat in [(12,"exploration"),(30,"non_binaire"),(41,"corrige_incomplet"),
                   (42,"reponse_incompatible"),(62,"emploi_absent"),(70,"accord"),(112,"brouillon")]:
        controle("diagnostic "+str(i),diagnostic(i),etat)
    run("INSERT INTO ped_relecture VALUES(120,'binaire','Révision incomplète')")
    controle("révision sans réponse",1 in selectionnes(),True)
    run("UPDATE ped_relecture SET destination='retrait' WHERE carte=120")
    controle("retrait explicite",1 in selectionnes(),False)
    run("INSERT INTO ped_carte VALUES(121,'13.06-09A',3,1,1,1,'Document commercial')")
    run("INSERT INTO ped_reponse VALUES(121,1,1)")
    run("INSERT INTO ped_relecture VALUES(121,'binaire','Nouvelle version relue')")
    controle("réédition après retrait",selectionnes(),[121,5])
    try:
        run("INSERT INTO lex_emploi VALUES(10,11,100)")
    except sqlite3.IntegrityError:
        controle("forme homonyme étrangère rejetée",True,True)
    else:
        controle("forme homonyme étrangère rejetée",False,True)
    run("DELETE FROM ped_reponse WHERE carte=30 AND genre_id=300")
    controle("suppression de réponse",diagnostic(30),"corrige_incomplet")
controle("intégrité",run("PRAGMA foreign_key_check").fetchall(),[])
print(sum(tests),"/",len(tests),"réussis")
sys.exit(int(not all(tests)))
