-- TQG-PED-004 | Prototype SQLite, base vide, clés étrangères actives par connexion.
PRAGMA foreign_keys = ON;
BEGIN;

CREATE TABLE lex_langue(code TEXT PRIMARY KEY NOT NULL, nom TEXT NOT NULL);
CREATE TABLE lex_lexeme(
 id INTEGER PRIMARY KEY, langue TEXT NOT NULL REFERENCES lex_langue,
 lemme TEXT NOT NULL, categorie TEXT NOT NULL, homonyme INTEGER NOT NULL DEFAULT 1,
 UNIQUE(langue,lemme,categorie,homonyme)
);
CREATE TABLE lex_forme(
 id INTEGER PRIMARY KEY, lexeme INTEGER NOT NULL REFERENCES lex_lexeme,
 graphie TEXT NOT NULL, nombre TEXT NOT NULL, UNIQUE(lexeme,graphie,nombre)
);
CREATE TABLE lex_prononciation(
 forme INTEGER NOT NULL REFERENCES lex_forme, api TEXT NOT NULL, variante TEXT NOT NULL,
 PRIMARY KEY(forme,api,variante)
) WITHOUT ROWID;
CREATE TABLE lex_derivation(
 source INTEGER NOT NULL REFERENCES lex_lexeme, cible INTEGER NOT NULL REFERENCES lex_lexeme,
 nature TEXT NOT NULL, CHECK(source<>cible), PRIMARY KEY(source,cible,nature)
) WITHOUT ROWID;
CREATE TABLE lex_sens(
 id INTEGER PRIMARY KEY, lexeme INTEGER NOT NULL REFERENCES lex_lexeme, definition TEXT NOT NULL,
 UNIQUE(lexeme,definition)
);
CREATE TABLE lex_genre(
 id INTEGER PRIMARY KEY, sens INTEGER NOT NULL REFERENCES lex_sens,
 genre TEXT NOT NULL, statut TEXT NOT NULL, condition_emploi TEXT NOT NULL DEFAULT '',
 UNIQUE(sens,genre,condition_emploi), UNIQUE(id,sens)
);
CREATE TABLE lex_relation_sens(
 source INTEGER NOT NULL REFERENCES lex_sens, cible INTEGER NOT NULL REFERENCES lex_sens,
 nature TEXT NOT NULL, note TEXT NOT NULL, CHECK(source<>cible),
 PRIMARY KEY(source,cible,nature)
) WITHOUT ROWID;

CREATE TABLE ped_univers(id INTEGER PRIMARY KEY, libelle TEXT NOT NULL);
CREATE TABLE ped_situation(id TEXT NOT NULL PRIMARY KEY, libelle TEXT NOT NULL);
CREATE TABLE ped_classement(
 univers INTEGER NOT NULL REFERENCES ped_univers, situation TEXT NOT NULL REFERENCES ped_situation,
 PRIMARY KEY(univers,situation)
) WITHOUT ROWID;
CREATE TABLE ped_scenario(id INTEGER PRIMARY KEY, libelle TEXT NOT NULL);
CREATE TABLE ped_action(id INTEGER PRIMARY KEY, libelle TEXT NOT NULL);
CREATE TABLE ped_etape(
 id INTEGER PRIMARY KEY, situation TEXT NOT NULL REFERENCES ped_situation,
 scenario INTEGER NOT NULL REFERENCES ped_scenario, action INTEGER NOT NULL REFERENCES ped_action,
 canal TEXT NOT NULL, interlocuteur TEXT NOT NULL, registre TEXT NOT NULL,
 UNIQUE(situation,scenario,action,canal,interlocuteur,registre)
);
CREATE TABLE ped_usage(
 id INTEGER PRIMARY KEY, etape INTEGER NOT NULL REFERENCES ped_etape,
 sens INTEGER NOT NULL REFERENCES lex_sens, priorite INTEGER NOT NULL CHECK(priorite BETWEEN 1 AND 4),
 justification TEXT NOT NULL, UNIQUE(etape,sens), UNIQUE(id,sens)
);
CREATE INDEX usage_par_sens ON ped_usage(sens,etape);

CREATE TABLE media_ressource(id INTEGER PRIMARY KEY, type TEXT NOT NULL);
CREATE TABLE editorial_version(
 id INTEGER PRIMARY KEY, ressource INTEGER NOT NULL REFERENCES media_ressource,
 revision INTEGER NOT NULL CHECK(revision>0), origine TEXT NOT NULL, auteur TEXT NOT NULL,
 statut TEXT NOT NULL CHECK(statut IN ('brouillon','valide','retire')),
 UNIQUE(ressource,revision)
);
CREATE TABLE media_texte(version INTEGER PRIMARY KEY REFERENCES editorial_version, contenu TEXT NOT NULL);
CREATE TABLE media_fichier(version INTEGER PRIMARY KEY REFERENCES editorial_version, chemin TEXT NOT NULL, alternative TEXT NOT NULL);
-- Une version peut accompagner plusieurs usages. Une portée sans usage est générale pour ce sens.
CREATE TABLE media_portee(
 version INTEGER NOT NULL REFERENCES editorial_version, sens INTEGER NOT NULL REFERENCES lex_sens,
 usage INTEGER CHECK(usage<>0), langue_appui TEXT REFERENCES lex_langue CHECK(langue_appui<>''),
 FOREIGN KEY(usage,sens) REFERENCES ped_usage(id,sens)
);
CREATE UNIQUE INDEX portee_unique ON media_portee(version,sens,ifnull(usage,0),ifnull(langue_appui,''));

CREATE TABLE ped_activite(id INTEGER PRIMARY KEY, libelle TEXT NOT NULL UNIQUE);
CREATE TABLE ped_competence(id INTEGER PRIMARY KEY, libelle TEXT NOT NULL UNIQUE);
CREATE TABLE media_activite(
 version INTEGER NOT NULL REFERENCES editorial_version, activite INTEGER NOT NULL REFERENCES ped_activite,
 PRIMARY KEY(version,activite)
) WITHOUT ROWID;
-- Une édition fixe la cible et la consigne effectivement présentées.
CREATE TABLE ped_carte(
 id INTEGER PRIMARY KEY, repere TEXT NOT NULL, revision INTEGER NOT NULL CHECK(revision>0),
 sens INTEGER NOT NULL REFERENCES lex_sens, usage INTEGER, forme INTEGER NOT NULL REFERENCES lex_forme,
 consigne TEXT NOT NULL, UNIQUE(repere,revision), UNIQUE(id,sens),
 FOREIGN KEY(usage,sens) REFERENCES ped_usage(id,sens)
);
CREATE TRIGGER forme_coherente BEFORE INSERT ON ped_carte
WHEN (SELECT lexeme FROM lex_forme WHERE id=NEW.forme) <>
     (SELECT lexeme FROM lex_sens WHERE id=NEW.sens)
BEGIN SELECT RAISE(ABORT,'forme et sens incompatibles'); END;
CREATE TRIGGER carte_figee BEFORE UPDATE ON ped_carte
BEGIN SELECT RAISE(ABORT,'creer une nouvelle revision'); END;
CREATE TABLE ped_reponse(
 carte INTEGER NOT NULL, sens INTEGER NOT NULL, genre_id INTEGER NOT NULL,
 PRIMARY KEY(carte,genre_id),
 FOREIGN KEY(carte,sens) REFERENCES ped_carte(id,sens),
 FOREIGN KEY(genre_id,sens) REFERENCES lex_genre(id,sens)
) WITHOUT ROWID;
-- La forme porte le nombre. Seuls les emplois documentés sont candidats.
CREATE TABLE lex_emploi(
 sens INTEGER NOT NULL, forme INTEGER NOT NULL REFERENCES lex_forme,
 genre_id INTEGER NOT NULL, PRIMARY KEY(sens,forme,genre_id),
 FOREIGN KEY(genre_id,sens) REFERENCES lex_genre(id,sens)
) WITHOUT ROWID;
CREATE TRIGGER emploi_coherent BEFORE INSERT ON lex_emploi
WHEN (SELECT lexeme FROM lex_forme WHERE id=NEW.forme) <>
     (SELECT lexeme FROM lex_sens WHERE id=NEW.sens)
BEGIN SELECT RAISE(ABORT,'emploi incompatible'); END;
CREATE TRIGGER emploi_edition BEFORE UPDATE ON lex_emploi
BEGIN SELECT RAISE(ABORT,'supprimer puis recréer cet emploi'); END;
CREATE TABLE ped_relecture(
 carte INTEGER PRIMARY KEY REFERENCES ped_carte,
 destination TEXT NOT NULL CHECK(destination IN ('binaire','accord','exploration','retrait')),
 motif TEXT NOT NULL CHECK(length(trim(motif))>0)
);
-- Diagnostic accessible pour chaque édition, même sans réponse saisie.
CREATE VIEW ped_diagnostic AS
SELECT c.id AS carte, c.repere,c.revision,
 CASE
 WHEN v.carte IS NULL THEN 'brouillon'
 WHEN v.destination<>'binaire' THEN v.destination
 WHEN NOT EXISTS (SELECT 1 FROM lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme)
 THEN 'emploi_absent'
 WHEN EXISTS (SELECT 1 FROM ped_reponse r WHERE r.carte=c.id AND NOT EXISTS
   (SELECT 1 FROM lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme AND e.genre_id=r.genre_id))
 THEN 'reponse_incompatible'
 WHEN EXISTS (SELECT 1 FROM lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme AND NOT EXISTS
   (SELECT 1 FROM ped_reponse r WHERE r.carte=c.id AND r.genre_id=e.genre_id))
 THEN 'corrige_incomplet'
 WHEN (SELECT count(DISTINCT g.genre) FROM lex_emploi e JOIN lex_genre g ON g.id=e.genre_id
       WHERE e.sens=c.sens AND e.forme=c.forme AND g.genre IN ('F','M'))<>1
 OR EXISTS (SELECT 1 FROM lex_emploi e JOIN lex_genre g ON g.id=e.genre_id
       WHERE e.sens=c.sens AND e.forme=c.forme AND g.genre NOT IN ('F','M'))
 THEN 'non_binaire'
 ELSE 'eligible' END AS etat
FROM ped_carte c LEFT JOIN ped_relecture v ON v.carte=c.id;
CREATE VIEW ped_binaire AS
 SELECT r.carte, min(g.genre) AS attendu FROM ped_reponse r JOIN lex_genre g ON g.id=r.genre_id
 JOIN ped_diagnostic d ON d.carte=r.carte WHERE d.etat='eligible' GROUP BY r.carte;

CREATE TABLE learn_personne(id INTEGER PRIMARY KEY);
CREATE TABLE learn_langue(
 personne INTEGER NOT NULL REFERENCES learn_personne, langue TEXT NOT NULL REFERENCES lex_langue,
 PRIMARY KEY(personne,langue)
) WITHOUT ROWID;
CREATE TABLE learn_session(
 id INTEGER PRIMARY KEY, personne INTEGER NOT NULL REFERENCES learn_personne,
 mode TEXT NOT NULL CHECK(mode IN ('decouverte','integral','mixte'))
);
CREATE TABLE learn_tentative(
 id INTEGER PRIMARY KEY, session_id INTEGER NOT NULL REFERENCES learn_session,
 carte INTEGER NOT NULL REFERENCES ped_carte, activite INTEGER NOT NULL REFERENCES ped_activite,
 competence INTEGER NOT NULL REFERENCES ped_competence, instant_utc TEXT NOT NULL,
 reponse TEXT, resultat TEXT NOT NULL CHECK(resultat IN ('correct','incorrect','inobservable')),
 aide INTEGER NOT NULL CHECK(aide IN (0,1)), duree_ms INTEGER CHECK(duree_ms>=0),
 motif TEXT NOT NULL CHECK(motif IN ('nouveaute','consolidation','transfert','integral'))
);
CREATE INDEX essais_session ON learn_tentative(session_id,competence,instant_utc);
CREATE TABLE learn_exposition(
 tentative INTEGER NOT NULL REFERENCES learn_tentative, version INTEGER NOT NULL REFERENCES editorial_version,
 moment TEXT NOT NULL CHECK(moment IN ('avant','apres')), PRIMARY KEY(tentative,version,moment)
) WITHOUT ROWID;
CREATE VIEW learn_observation AS
 SELECT t.*,s.personne,c.sens,c.usage,e.situation
 FROM learn_tentative t JOIN learn_session s ON s.id=t.session_id
 JOIN ped_carte c ON c.id=t.carte LEFT JOIN ped_usage u ON u.id=c.usage
 LEFT JOIN ped_etape e ON e.id=u.etape;
COMMIT;
