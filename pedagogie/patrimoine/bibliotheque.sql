-- PED-006. Catalogue autonome. Chaque connexion doit activer les clés étrangères.
PRAGMA foreign_keys=ON;
PRAGMA page_size=1024;
BEGIN;
CREATE TABLE application(code TEXT PRIMARY KEY NOT NULL, nom TEXT NOT NULL);
CREATE TABLE enonce(
 id TEXT PRIMARY KEY NOT NULL, langue TEXT NOT NULL, texte TEXT NOT NULL,
 lecture TEXT NOT NULL DEFAULT '', UNIQUE(langue,texte,lecture));
CREATE TABLE cible(
 id TEXT PRIMARY KEY NOT NULL, langue TEXT NOT NULL, lemme TEXT NOT NULL,
 sens TEXT NOT NULL, genre TEXT NOT NULL, nombre TEXT NOT NULL,
 elision INTEGER CHECK(elision IN (0,1)), particularite TEXT);
CREATE TABLE emploi(
 cible TEXT NOT NULL REFERENCES cible, enonce TEXT NOT NULL REFERENCES enonce,
 type TEXT NOT NULL CHECK(type IN ('mot','defini','indefini','groupe','phrase','expression')),
 contexte TEXT NOT NULL DEFAULT '', priorite INTEGER NOT NULL CHECK(priorite BETWEEN 1 AND 3),
 PRIMARY KEY(cible,enonce,type,contexte)) WITHOUT ROWID;
CREATE INDEX emploi_texte ON emploi(enonce);
-- Un repère applicatif peut référencer plusieurs énoncés, jamais une seconde copie du fichier.
CREATE TABLE lien(
 application TEXT NOT NULL REFERENCES application, repere TEXT NOT NULL,
 cible TEXT NOT NULL, enonce TEXT NOT NULL, type TEXT NOT NULL, contexte TEXT NOT NULL,
 PRIMARY KEY(application,repere,cible,enonce,type,contexte),
 FOREIGN KEY(cible,enonce,type,contexte) REFERENCES emploi) WITHOUT ROWID;
CREATE TABLE graphie(
 cible TEXT NOT NULL, enonce TEXT NOT NULL, type TEXT NOT NULL DEFAULT 'mot' CHECK(type='mot'),
 contexte TEXT NOT NULL, statut TEXT NOT NULL, nombre TEXT NOT NULL, terminaison TEXT,
 PRIMARY KEY(cible,enonce,contexte), FOREIGN KEY(cible,enonce,type,contexte) REFERENCES emploi) WITHOUT ROWID;
CREATE TABLE transcription(
 id INTEGER PRIMARY KEY, enonce TEXT NOT NULL REFERENCES enonce,
 api TEXT NOT NULL CHECK(length(api)>0), variante TEXT NOT NULL, source TEXT NOT NULL,
 statut TEXT NOT NULL CHECK(statut IN ('proposition','relue')),
 UNIQUE(enonce,api,variante), UNIQUE(id,enonce));
CREATE TABLE syllabe(
 transcription INTEGER NOT NULL REFERENCES transcription, rang INTEGER NOT NULL CHECK(rang>0),
 segment TEXT NOT NULL, PRIMARY KEY(transcription,rang)) WITHOUT ROWID;
CREATE TABLE marque(
 cible TEXT NOT NULL, enonce TEXT NOT NULL, type TEXT NOT NULL, contexte TEXT NOT NULL,
 position INTEGER NOT NULL CHECK(position>=0), extrait TEXT NOT NULL CHECK(length(extrait)>0),
 nature TEXT NOT NULL, ecrit INTEGER NOT NULL CHECK(ecrit IN(0,1)),
 oral INTEGER NOT NULL CHECK(oral IN(0,1)), note TEXT NOT NULL,
 PRIMARY KEY(cible,enonce,type,contexte,position,nature),
 FOREIGN KEY(cible,enonce,type,contexte) REFERENCES emploi) WITHOUT ROWID;
CREATE TRIGGER controle_extrait BEFORE INSERT ON marque
WHEN substr((SELECT texte FROM enonce WHERE id=NEW.enonce),NEW.position+1,length(NEW.extrait))<>NEW.extrait
BEGIN SELECT RAISE(ABORT,'extrait différent du texte'); END;
CREATE TABLE locuteur(id TEXT PRIMARY KEY NOT NULL, nom_public TEXT NOT NULL,
 langue TEXT NOT NULL, variete TEXT NOT NULL);
CREATE TABLE fichier(
 sha256 TEXT PRIMARY KEY NOT NULL CHECK(length(sha256)=64 AND sha256 NOT GLOB '*[^0-9a-f]*'),
 chemin TEXT NOT NULL UNIQUE, mime TEXT NOT NULL, octets INTEGER NOT NULL CHECK(octets>0),
 original TEXT REFERENCES fichier, CHECK(original IS NULL OR original<>sha256));
CREATE TABLE credit(
 id TEXT PRIMARY KEY NOT NULL, auteur TEXT NOT NULL, provenance TEXT NOT NULL,
 licence TEXT NOT NULL, attribution TEXT NOT NULL, generation TEXT);
CREATE TABLE audio(
 fichier TEXT PRIMARY KEY NOT NULL REFERENCES fichier, hz INTEGER NOT NULL CHECK(hz>0),
 canaux INTEGER NOT NULL CHECK(canaux>0), duree_ms INTEGER NOT NULL CHECK(duree_ms>0), codec TEXT NOT NULL);
CREATE TABLE prise(
 id TEXT PRIMARY KEY NOT NULL, enonce TEXT NOT NULL REFERENCES enonce,
 voix TEXT NOT NULL REFERENCES locuteur, debit TEXT NOT NULL, numero INTEGER NOT NULL CHECK(numero>0),
 prononce TEXT NOT NULL, date_utc TEXT NOT NULL, master TEXT NOT NULL UNIQUE REFERENCES audio,
 credit TEXT NOT NULL REFERENCES credit, api_realisee TEXT,
 statut TEXT NOT NULL CHECK(statut IN ('brut','retenu','ecarte','retire')),
 UNIQUE(enonce,voix,debit,numero), UNIQUE(id,enonce));
CREATE UNIQUE INDEX choix_voix ON prise(enonce,voix,debit) WHERE statut='retenu';
CREATE TABLE alignement(
 prise TEXT NOT NULL, enonce TEXT NOT NULL, transcription INTEGER NOT NULL, rang INTEGER NOT NULL,
 debut_ms INTEGER NOT NULL CHECK(debut_ms>=0), fin_ms INTEGER NOT NULL CHECK(fin_ms>debut_ms),
 PRIMARY KEY(prise,transcription,rang), FOREIGN KEY(prise,enonce) REFERENCES prise(id,enonce),
 FOREIGN KEY(transcription,enonce) REFERENCES transcription(id,enonce),
 FOREIGN KEY(transcription,rang) REFERENCES syllabe) WITHOUT ROWID;
CREATE TRIGGER controle_temps BEFORE INSERT ON alignement
WHEN NEW.fin_ms>(SELECT a.duree_ms FROM prise p JOIN audio a ON a.fichier=p.master WHERE p.id=NEW.prise)
BEGIN SELECT RAISE(ABORT,'hors durée'); END;
CREATE TABLE image(
 fichier TEXT PRIMARY KEY NOT NULL REFERENCES fichier, largeur INTEGER NOT NULL CHECK(largeur>0),
 hauteur INTEGER NOT NULL CHECK(hauteur>0), alpha INTEGER NOT NULL CHECK(alpha IN(0,1)),
 foyer_x REAL CHECK(foyer_x BETWEEN 0 AND 1), foyer_y REAL CHECK(foyer_y BETWEEN 0 AND 1),
 style TEXT NOT NULL, credit TEXT NOT NULL REFERENCES credit);
CREATE TABLE illustration(
 id TEXT PRIMARY KEY NOT NULL, cible TEXT NOT NULL REFERENCES cible,
 enonce TEXT, type TEXT, contexte TEXT, description TEXT NOT NULL,
 fichier TEXT REFERENCES image, alternative TEXT,
 statut TEXT NOT NULL CHECK(statut IN ('prevue','brouillon','validee','retiree')),
 CHECK((enonce IS NULL AND type IS NULL AND contexte IS NULL) OR
       (enonce IS NOT NULL AND type IS NOT NULL AND contexte IS NOT NULL)),
 FOREIGN KEY(cible,enonce,type,contexte) REFERENCES emploi,
 CHECK(statut<>'validee' OR (fichier IS NOT NULL AND length(trim(coalesce(alternative,'')))>0)));
CREATE TABLE autorisation(
 application TEXT NOT NULL REFERENCES application, fichier TEXT NOT NULL REFERENCES fichier,
 preuve TEXT NOT NULL CHECK(length(trim(preuve))>0), actif INTEGER NOT NULL CHECK(actif IN(0,1)),
 PRIMARY KEY(application,fichier)) WITHOUT ROWID;
CREATE TABLE validation(
 id INTEGER PRIMARY KEY, prise TEXT REFERENCES prise, illustration TEXT REFERENCES illustration,
 date_utc TEXT NOT NULL, auteur TEXT NOT NULL, decision TEXT NOT NULL, commentaire TEXT,
 CHECK((prise IS NULL)<>(illustration IS NULL)));
CREATE VIEW sons AS
 SELECT DISTINCT l.application,l.repere,l.enonce,p.id AS prise,p.voix,p.debit,
 f.sha256,f.chemin,f.mime,p.credit
 FROM lien l JOIN prise p ON p.enonce=l.enonce AND p.statut='retenu'
 JOIN autorisation d ON d.application=l.application AND d.fichier=p.master AND d.actif=1
 JOIN fichier f ON f.sha256=p.master;
CREATE VIEW images AS
 SELECT DISTINCT l.application,l.repere,i.id,i.alternative,f.chemin,f.sha256
 FROM lien l JOIN illustration i ON i.cible=l.cible AND i.statut='validee'
 AND (i.enonce IS NULL OR (i.enonce=l.enonce AND i.type=l.type AND i.contexte=l.contexte))
 JOIN autorisation d ON d.application=l.application AND d.fichier=i.fichier AND d.actif=1
 JOIN fichier f ON f.sha256=i.fichier;
-- Une déclinaison nécessite aussi une autorisation explicite.
CREATE VIEW rendus_audio AS
 SELECT s.application,s.repere,s.prise,s.enonce,f.chemin,f.sha256,a.codec
 FROM sons s JOIN fichier f ON f.original=s.sha256 JOIN audio a ON a.fichier=f.sha256
 JOIN autorisation d ON d.application=s.application AND d.fichier=f.sha256 AND d.actif=1;
CREATE VIEW studio AS
 SELECT e.id,e.langue,e.texte,e.lecture,min(x.priorite) AS priorite,
 count(DISTINCT p.id) AS prises,count(DISTINCT CASE WHEN p.statut='retenu' THEN p.id END) AS retenues
 FROM enonce e JOIN emploi x ON x.enonce=e.id LEFT JOIN prise p ON p.enonce=e.id GROUP BY e.id;
COMMIT;
