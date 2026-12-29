"""Accès indépendant de TQuel Genre. Les médias restent dans un dossier privé."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import sqlite3
import uuid
import wave

def maintenant():
    return datetime.now(timezone.utc).isoformat()

def connexion(path):
    db=sqlite3.connect(Path(path).resolve().as_uri()+'?mode=rw',uri=True)
    db.execute('PRAGMA foreign_keys=ON')
    return db

def empreinte(path):
    h=hashlib.sha256()
    with Path(path).open('rb') as f:
        for chunk in iter(lambda:f.read(65536),b''):
            h.update(chunk)
    return h.hexdigest()

def importer(db,racine,relatif,enonce,voix,credit,prononce,debit='naturel'):
    """Référence un WAV existant sans copier ni modifier le fichier."""
    racine=Path(racine).resolve()
    p=(racine/relatif).resolve(strict=True)
    chemin=p.relative_to(racine).as_posix()
    with wave.open(str(p),'rb') as f:
        hz,n,nb=f.getframerate(),f.getnchannels(),f.getnframes()
        taille=f.getsampwidth()
        lu=0
        while True:
            bloc=f.readframes(8192)
            if not bloc:
                break
            lu+=len(bloc)
        if not nb or lu!=nb*n*taille or not hz:
            raise ValueError('WAV vide ou tronqué')
    sha=empreinte(p)
    pid=uuid.uuid4().hex
    with db:
        db.execute("INSERT INTO fichier VALUES(?,?,'audio/wav',?,NULL)",(sha,chemin,p.stat().st_size))
        db.execute("INSERT INTO audio VALUES(?,?,?,?,?)",(sha,hz,n,max(1,round(nb*1000/hz)),f'PCM{taille*8}'))
        db.execute("""INSERT INTO prise
          SELECT ?,?,?,?,coalesce(max(numero),0)+1,?,?,?,?,NULL,'brut'
          FROM prise WHERE enonce=? AND voix=? AND debit=?""",
          (pid,enonce,voix,debit,prononce,maintenant(),sha,credit,enonce,voix,debit))
    return pid

def retenir(db,pid,auteur):
    with db:
        row=db.execute("""SELECT p.enonce,p.voix,p.debit,p.prononce,e.texte,p.statut
                   FROM prise p JOIN enonce e ON p.enonce=e.id WHERE p.id=?""",(pid,)).fetchone()
        if not row or row[5] not in ('brut','ecarte') or row[3]!=row[4]:
            raise ValueError('Prise non sélectionnable ou texte à revoir')
        for (ancien,) in db.execute("""SELECT id FROM prise WHERE enonce=? AND voix=? AND debit=?
                                  AND statut='retenu'""",row[:3]).fetchall():
            db.execute("UPDATE prise SET statut='ecarte' WHERE id=?",(ancien,))
            db.execute("INSERT INTO validation(prise,date_utc,auteur,decision) VALUES(?,?,?,'ecarte')",
                       (ancien,maintenant(),auteur))
        db.execute("UPDATE prise SET statut='retenu' WHERE id=?",(pid,))
        db.execute("INSERT INTO validation(prise,date_utc,auteur,decision) VALUES(?,?,?,'retenu')",
                   (pid,maintenant(),auteur))

def retrouver(db,racine,application,enonce,voix,debit='naturel'):
    row=db.execute("""SELECT DISTINCT chemin,sha256 FROM sons
        WHERE application=? AND enonce=? AND voix=? AND debit=?""",(application,enonce,voix,debit)).fetchone()
    if not row:
        return None
    root=Path(racine).resolve()
    p=(root/row[0]).resolve(strict=True)
    p.relative_to(root)
    if empreinte(p)!=row[1]:
        raise ValueError('Fichier modifié')
    return p
