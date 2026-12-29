-- TQuel Genre ? | TQG-PED-009 | MySQL 8.4 | OVH
-- Sélectionner la base indiquée et interrompre au premier échec.
-- Sélectionner la base cible dans le client avant exécution.
SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;

-- Schéma vierge. Ne pas rejouer sur une installation existante.

CREATE TABLE irl_sys_schema (version_no INT PRIMARY KEY, mission VARCHAR(32) NOT NULL UNIQUE, installe_utc DATETIME(6) NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_langue (
  `code` VARCHAR(32) NOT NULL,
  `nom` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_lexeme (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `langue` VARCHAR(32) NOT NULL,
  `lemme` VARCHAR(240) NOT NULL,
  `categorie` VARCHAR(64) NOT NULL,
  `homonyme` BIGINT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`langue`, `lemme`, `categorie`, `homonyme`),
  FOREIGN KEY (`langue`) REFERENCES irl_lex_langue (`code`),
  CHECK (homonyme>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_forme (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `lexeme` BIGINT UNSIGNED NOT NULL,
  `graphie` VARCHAR(240) NOT NULL,
  `nombre` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`lexeme`, `graphie`, `nombre`),
  FOREIGN KEY (`lexeme`) REFERENCES irl_lex_lexeme (`id`),
  UNIQUE KEY (id,lexeme)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_prononciation (
  `forme` BIGINT UNSIGNED NOT NULL,
  `api` VARCHAR(300) NOT NULL,
  `variante` VARCHAR(96) NOT NULL,
  PRIMARY KEY (`forme`, `api`, `variante`),
  FOREIGN KEY (`forme`) REFERENCES irl_lex_forme (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_derivation (
  `source_ref` BIGINT UNSIGNED NOT NULL,
  `cible` BIGINT UNSIGNED NOT NULL,
  `nature` VARCHAR(96) NOT NULL,
  PRIMARY KEY (`source_ref`, `cible`, `nature`),
  FOREIGN KEY (`cible`) REFERENCES irl_lex_lexeme (`id`),
  FOREIGN KEY (`source_ref`) REFERENCES irl_lex_lexeme (`id`),
  CHECK (source_ref<>cible)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_sens (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `lexeme` BIGINT UNSIGNED NOT NULL,
  `definition` VARCHAR(640) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`lexeme`, `definition`),
  FOREIGN KEY (`lexeme`) REFERENCES irl_lex_lexeme (`id`),
  UNIQUE KEY (id,lexeme)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_genre (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `sens` BIGINT UNSIGNED NOT NULL,
  `genre` VARCHAR(64) NOT NULL,
  `statut` VARCHAR(64) NOT NULL,
  `condition_emploi` VARCHAR(320) NOT NULL DEFAULT '',
  PRIMARY KEY (`id`),
  UNIQUE KEY (`id`, `sens`),
  UNIQUE KEY (`sens`, `genre`, `condition_emploi`),
  FOREIGN KEY (`sens`) REFERENCES irl_lex_sens (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_relation_sens (
  `source_ref` BIGINT UNSIGNED NOT NULL,
  `cible` BIGINT UNSIGNED NOT NULL,
  `nature` VARCHAR(96) NOT NULL,
  `note` TEXT NOT NULL,
  PRIMARY KEY (`source_ref`, `cible`, `nature`),
  FOREIGN KEY (`cible`) REFERENCES irl_lex_sens (`id`),
  FOREIGN KEY (`source_ref`) REFERENCES irl_lex_sens (`id`),
  CHECK (source_ref<>cible)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_univers (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_situation (
  `id` VARCHAR(64) NOT NULL,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_classement (
  `univers` BIGINT UNSIGNED NOT NULL,
  `situation` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`univers`, `situation`),
  FOREIGN KEY (`situation`) REFERENCES irl_sit_situation (`id`),
  FOREIGN KEY (`univers`) REFERENCES irl_sit_univers (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_scenario (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_action (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sit_etape (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `situation` VARCHAR(64) NOT NULL,
  `scenario` BIGINT UNSIGNED NOT NULL,
  `action` BIGINT UNSIGNED NOT NULL,
  `canal` VARCHAR(64) NOT NULL,
  `interlocuteur` VARCHAR(64) NOT NULL,
  `registre` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`situation`, `scenario`, `action`, `canal`, `interlocuteur`, `registre`),
  FOREIGN KEY (`action`) REFERENCES irl_sit_action (`id`),
  FOREIGN KEY (`scenario`) REFERENCES irl_sit_scenario (`id`),
  FOREIGN KEY (`situation`) REFERENCES irl_sit_situation (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_usage (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `etape` BIGINT UNSIGNED NOT NULL,
  `sens` BIGINT UNSIGNED NOT NULL,
  `priorite` BIGINT UNSIGNED NOT NULL,
  `justification` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  KEY (`sens`, `etape`),
  UNIQUE KEY (`id`, `sens`),
  UNIQUE KEY (`etape`, `sens`),
  FOREIGN KEY (`sens`) REFERENCES irl_lex_sens (`id`),
  FOREIGN KEY (`etape`) REFERENCES irl_sit_etape (`id`),
  CHECK (priorite BETWEEN 1 AND 4)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_ressource (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `type_code` VARCHAR(48) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_version (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ressource` BIGINT UNSIGNED NOT NULL,
  `revision` BIGINT UNSIGNED NOT NULL,
  `origine` VARCHAR(64) NOT NULL,
  `auteur` VARCHAR(64) NOT NULL,
  `statut` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`ressource`, `revision`),
  FOREIGN KEY (`ressource`) REFERENCES irl_med_ressource (`id`),
  CHECK (revision>0),
  CHECK (statut IN ('brouillon','valide','retire'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_texte (
  `version` BIGINT UNSIGNED NOT NULL,
  `contenu` TEXT NOT NULL,
  PRIMARY KEY (`version`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_piece (
  `version` BIGINT UNSIGNED NOT NULL,
  `chemin` VARCHAR(600) NOT NULL,
  `alternative` TEXT NOT NULL,
  PRIMARY KEY (`version`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_portee (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `version` BIGINT UNSIGNED NOT NULL,
  `sens` BIGINT UNSIGNED NOT NULL,
  `usage_id` BIGINT UNSIGNED,
  `langue_appui` VARCHAR(32),
  usage_cle BIGINT UNSIGNED GENERATED ALWAYS AS (IFNULL(usage_id,0)) STORED,
  langue_cle VARCHAR(32) GENERATED ALWAYS AS (IFNULL(langue_appui,'')) STORED,
  FOREIGN KEY (`usage_id`, `sens`) REFERENCES irl_ped_usage (`id`, `sens`),
  FOREIGN KEY (`langue_appui`) REFERENCES irl_lex_langue (`code`),
  FOREIGN KEY (`sens`) REFERENCES irl_lex_sens (`id`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`),
  CHECK (usage_id<>0),
  CHECK (langue_appui<>''),
  UNIQUE KEY(version,sens,usage_cle,langue_cle)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_activite (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`libelle`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_competence (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `libelle` VARCHAR(440) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`libelle`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_activite (
  `version` BIGINT UNSIGNED NOT NULL,
  `activite` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`version`, `activite`),
  FOREIGN KEY (`activite`) REFERENCES irl_ped_activite (`id`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_carte (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `repere` VARCHAR(96) NOT NULL,
  `revision` BIGINT UNSIGNED NOT NULL,
  `sens` BIGINT UNSIGNED NOT NULL,
  `usage_id` BIGINT UNSIGNED,
  `forme` BIGINT UNSIGNED NOT NULL,
  `consigne` TEXT NOT NULL,
  lexeme BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`id`, `sens`),
  UNIQUE KEY (`repere`, `revision`),
  FOREIGN KEY (`usage_id`, `sens`) REFERENCES irl_ped_usage (`id`, `sens`),
  FOREIGN KEY (`forme`) REFERENCES irl_lex_forme (`id`),
  FOREIGN KEY (`sens`) REFERENCES irl_lex_sens (`id`),
  CHECK (revision>0),
  FOREIGN KEY (sens,lexeme) REFERENCES irl_lex_sens(id,lexeme),
  FOREIGN KEY (forme,lexeme) REFERENCES irl_lex_forme(id,lexeme),
  UNIQUE KEY(id,forme,sens)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_reponse (
  `carte` BIGINT UNSIGNED NOT NULL,
  `sens` BIGINT UNSIGNED NOT NULL,
  `genre_id` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`carte`, `genre_id`),
  FOREIGN KEY (`genre_id`, `sens`) REFERENCES irl_lex_genre (`id`, `sens`),
  FOREIGN KEY (`carte`, `sens`) REFERENCES irl_ped_carte (`id`, `sens`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_emploi (
  `sens` BIGINT UNSIGNED NOT NULL,
  `forme` BIGINT UNSIGNED NOT NULL,
  `genre_id` BIGINT UNSIGNED NOT NULL,
  lexeme BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`sens`, `forme`, `genre_id`),
  FOREIGN KEY (`genre_id`, `sens`) REFERENCES irl_lex_genre (`id`, `sens`),
  FOREIGN KEY (`forme`) REFERENCES irl_lex_forme (`id`),
  FOREIGN KEY (sens,lexeme) REFERENCES irl_lex_sens(id,lexeme),
  FOREIGN KEY (forme,lexeme) REFERENCES irl_lex_forme(id,lexeme)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_relecture (
  `carte` BIGINT UNSIGNED NOT NULL,
  `destination` VARCHAR(64) NOT NULL,
  `motif` TEXT NOT NULL,
  PRIMARY KEY (`carte`),
  FOREIGN KEY (`carte`) REFERENCES irl_ped_carte (`id`),
  CHECK (destination IN ('binaire','accord','exploration','retrait')),
  CHECK (length(trim(motif))>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_appr_personne (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_appr_langue (
  `personne` BIGINT UNSIGNED NOT NULL,
  `langue` VARCHAR(32) NOT NULL,
  PRIMARY KEY (`personne`, `langue`),
  FOREIGN KEY (`langue`) REFERENCES irl_lex_langue (`code`),
  FOREIGN KEY (`personne`) REFERENCES irl_ped_appr_personne (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_appr_session (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `personne` BIGINT UNSIGNED NOT NULL,
  `mode_code` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`personne`) REFERENCES irl_ped_appr_personne (`id`),
  CHECK (mode_code IN ('decouverte','integral','mixte'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_appr_tentative (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `session_id` BIGINT UNSIGNED NOT NULL,
  `carte` BIGINT UNSIGNED NOT NULL,
  `activite` BIGINT UNSIGNED NOT NULL,
  `competence` BIGINT UNSIGNED NOT NULL,
  `instant_utc` DATETIME(6) NOT NULL,
  `reponse` VARCHAR(64),
  `resultat` VARCHAR(64) NOT NULL,
  `aide` BIGINT UNSIGNED NOT NULL,
  `duree_ms` BIGINT UNSIGNED,
  `motif` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  KEY (`session_id`, `competence`, `instant_utc`),
  FOREIGN KEY (`competence`) REFERENCES irl_ped_competence (`id`),
  FOREIGN KEY (`activite`) REFERENCES irl_ped_activite (`id`),
  FOREIGN KEY (`carte`) REFERENCES irl_ped_carte (`id`),
  FOREIGN KEY (`session_id`) REFERENCES irl_ped_appr_session (`id`),
  CHECK (resultat IN ('correct','incorrect','inobservable')),
  CHECK (aide IN (0,1)),
  CHECK (duree_ms>=0),
  CHECK (motif IN ('nouveaute','consolidation','transfert','integral'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_appr_exposition (
  `tentative` BIGINT UNSIGNED NOT NULL,
  `version` BIGINT UNSIGNED NOT NULL,
  `moment` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`tentative`, `version`, `moment`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`),
  FOREIGN KEY (`tentative`) REFERENCES irl_ped_appr_tentative (`id`),
  CHECK (moment IN ('avant','apres'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_audit_source (
  `repere` VARCHAR(96) NOT NULL,
  `carte` BIGINT UNSIGNED NOT NULL,
  `mot` VARCHAR(64) NOT NULL,
  `indice` TEXT NOT NULL,
  `reponse` VARCHAR(64) NOT NULL,
  `exemple` TEXT NOT NULL,
  `avis` VARCHAR(64) NOT NULL,
  `observation` TEXT NOT NULL,
  `proposition` TEXT NOT NULL,
  PRIMARY KEY (`repere`),
  UNIQUE KEY (`carte`),
  FOREIGN KEY (`carte`) REFERENCES irl_ped_carte (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_exemple (
  `version` BIGINT UNSIGNED NOT NULL,
  `carte` BIGINT UNSIGNED NOT NULL,
  `contexte` VARCHAR(180) NOT NULL,
  `portee` VARCHAR(64) NOT NULL,
  `ordre` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`version`),
  UNIQUE KEY (`carte`, `ordre`),
  FOREIGN KEY (`carte`) REFERENCES irl_ped_carte (`id`),
  FOREIGN KEY (`version`) REFERENCES irl_med_version (`id`),
  CHECK (ordre>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_application (
  `code` VARCHAR(64) NOT NULL,
  `nom` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_enonce (
  `id` VARCHAR(64) NOT NULL,
  `langue` VARCHAR(32) NOT NULL,
  `texte` VARCHAR(600) NOT NULL,
  `lecture` VARCHAR(80) NOT NULL DEFAULT '',
  PRIMARY KEY (`id`),
  UNIQUE KEY (`langue`, `texte`, `lecture`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_cible (
  `id` VARCHAR(64) NOT NULL,
  `langue` VARCHAR(32) NOT NULL,
  `lemme` VARCHAR(240) NOT NULL,
  `sens` TEXT NOT NULL,
  `genre` VARCHAR(64) NOT NULL,
  `nombre` VARCHAR(64) NOT NULL,
  `elision` BIGINT UNSIGNED,
  `particularite` TEXT,
  PRIMARY KEY (`id`),
  CHECK (elision IN (0,1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_emploi (
  `cible` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `type_code` VARCHAR(48) NOT NULL,
  `contexte` VARCHAR(180) NOT NULL DEFAULT '',
  `priorite` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`cible`, `enonce`, `type_code`, `contexte`),
  KEY (`enonce`),
  FOREIGN KEY (`enonce`) REFERENCES irl_med_enonce (`id`),
  FOREIGN KEY (`cible`) REFERENCES irl_med_cible (`id`),
  CHECK (type_code IN ('mot','defini','indefini','groupe','phrase','expression')),
  CHECK (priorite BETWEEN 1 AND 3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_lien (
  `application` VARCHAR(64) NOT NULL,
  `repere` VARCHAR(96) NOT NULL,
  `cible` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `type_code` VARCHAR(48) NOT NULL,
  `contexte` VARCHAR(180) NOT NULL,
  PRIMARY KEY (`application`, `repere`, `cible`, `enonce`, `type_code`, `contexte`),
  FOREIGN KEY (`cible`, `enonce`, `type_code`, `contexte`) REFERENCES irl_med_emploi (`cible`, `enonce`, `type_code`, `contexte`),
  FOREIGN KEY (`application`) REFERENCES irl_med_application (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_graphie (
  `cible` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `type_code` VARCHAR(48) NOT NULL DEFAULT 'mot',
  `contexte` VARCHAR(180) NOT NULL,
  `statut` VARCHAR(64) NOT NULL,
  `nombre` VARCHAR(64) NOT NULL,
  `terminaison` VARCHAR(64),
  PRIMARY KEY (`cible`, `enonce`, `contexte`),
  FOREIGN KEY (`cible`, `enonce`, `type_code`, `contexte`) REFERENCES irl_med_emploi (`cible`, `enonce`, `type_code`, `contexte`),
  CHECK (type_code='mot')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_transcription (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enonce` VARCHAR(64) NOT NULL,
  `api` VARCHAR(300) NOT NULL,
  `variante` VARCHAR(96) NOT NULL,
  `source_ref` VARCHAR(64) NOT NULL,
  `statut` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`id`, `enonce`),
  UNIQUE KEY (`enonce`, `api`, `variante`),
  FOREIGN KEY (`enonce`) REFERENCES irl_med_enonce (`id`),
  CHECK (length(api)>0),
  CHECK (statut IN ('proposition','relue'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_syllabe (
  `transcription` BIGINT UNSIGNED NOT NULL,
  `rang` BIGINT UNSIGNED NOT NULL,
  `segment` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`transcription`, `rang`),
  FOREIGN KEY (`transcription`) REFERENCES irl_med_transcription (`id`),
  CHECK (rang>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_marque (
  `cible` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `type_code` VARCHAR(48) NOT NULL,
  `contexte` VARCHAR(180) NOT NULL,
  `position_texte` BIGINT UNSIGNED NOT NULL,
  `extrait` TEXT NOT NULL,
  `nature` VARCHAR(96) NOT NULL,
  `ecrit` BIGINT UNSIGNED NOT NULL,
  `oral` BIGINT UNSIGNED NOT NULL,
  `note` TEXT NOT NULL,
  PRIMARY KEY (`cible`, `enonce`, `type_code`, `contexte`, `position_texte`, `nature`),
  FOREIGN KEY (`cible`, `enonce`, `type_code`, `contexte`) REFERENCES irl_med_emploi (`cible`, `enonce`, `type_code`, `contexte`),
  CHECK (position_texte>=0),
  CHECK (length(extrait)>0),
  CHECK (ecrit IN(0,1)),
  CHECK (oral IN(0,1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_locuteur (
  `id` VARCHAR(64) NOT NULL,
  `nom_public` VARCHAR(64) NOT NULL,
  `langue` VARCHAR(32) NOT NULL,
  `variete` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_fichier (
  `sha256` VARCHAR(64) NOT NULL,
  `chemin` VARCHAR(600) NOT NULL,
  `mime` VARCHAR(64) NOT NULL,
  `octets` BIGINT UNSIGNED NOT NULL,
  `original_ref` VARCHAR(64),
  PRIMARY KEY (`sha256`),
  UNIQUE KEY (`chemin`),
  FOREIGN KEY (`original_ref`) REFERENCES irl_med_fichier (`sha256`),
  CHECK (REGEXP_LIKE(sha256,'^[a-f0-9]{64}$','c')),
  CHECK (octets>0),
  CHECK (original_ref IS NULL OR original_ref<>sha256)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_credit (
  `id` VARCHAR(64) NOT NULL,
  `auteur` VARCHAR(64) NOT NULL,
  `provenance` TEXT NOT NULL,
  `licence` VARCHAR(64) NOT NULL,
  `attribution` TEXT NOT NULL,
  `generation` TEXT,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_audio (
  `fichier` VARCHAR(64) NOT NULL,
  `hz` BIGINT UNSIGNED NOT NULL,
  `canaux` BIGINT UNSIGNED NOT NULL,
  `duree_ms` BIGINT UNSIGNED NOT NULL,
  `codec` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`fichier`),
  FOREIGN KEY (`fichier`) REFERENCES irl_med_fichier (`sha256`),
  CHECK (hz>0),
  CHECK (canaux>0),
  CHECK (duree_ms>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_prise (
  `id` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `voix` VARCHAR(64) NOT NULL,
  `debit` VARCHAR(48) NOT NULL,
  `numero` BIGINT UNSIGNED NOT NULL,
  `prononce` TEXT NOT NULL,
  `date_utc` DATETIME(6) NOT NULL,
  `master_ref` VARCHAR(64) NOT NULL,
  `credit` VARCHAR(64) NOT NULL,
  `api_realisee` VARCHAR(64),
  `statut` VARCHAR(64) NOT NULL,
  choisie TINYINT GENERATED ALWAYS AS (IF(statut='retenu',1,NULL)) STORED,
  PRIMARY KEY (`id`),
  UNIQUE KEY (`id`, `enonce`),
  UNIQUE KEY (`enonce`, `voix`, `debit`, `numero`),
  UNIQUE KEY (`master_ref`),
  FOREIGN KEY (`credit`) REFERENCES irl_med_credit (`id`),
  FOREIGN KEY (`master_ref`) REFERENCES irl_med_audio (`fichier`),
  FOREIGN KEY (`voix`) REFERENCES irl_med_locuteur (`id`),
  FOREIGN KEY (`enonce`) REFERENCES irl_med_enonce (`id`),
  CHECK (numero>0),
  CHECK (statut IN ('brut','retenu','ecarte','retire')),
  UNIQUE KEY(enonce,voix,debit,choisie)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_alignement (
  `prise` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64) NOT NULL,
  `transcription` BIGINT UNSIGNED NOT NULL,
  `rang` BIGINT UNSIGNED NOT NULL,
  `debut_ms` BIGINT UNSIGNED NOT NULL,
  `fin_ms` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`prise`, `transcription`, `rang`),
  FOREIGN KEY (`transcription`, `rang`) REFERENCES irl_med_syllabe (`transcription`, `rang`),
  FOREIGN KEY (`transcription`, `enonce`) REFERENCES irl_med_transcription (`id`, `enonce`),
  FOREIGN KEY (`prise`, `enonce`) REFERENCES irl_med_prise (`id`, `enonce`),
  CHECK (debut_ms>=0),
  CHECK (fin_ms>debut_ms)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_image (
  `fichier` VARCHAR(64) NOT NULL,
  `largeur` BIGINT UNSIGNED NOT NULL,
  `hauteur` BIGINT UNSIGNED NOT NULL,
  `alpha` BIGINT UNSIGNED NOT NULL,
  `foyer_x` DOUBLE,
  `foyer_y` DOUBLE,
  `style` VARCHAR(64) NOT NULL,
  `credit` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`fichier`),
  FOREIGN KEY (`credit`) REFERENCES irl_med_credit (`id`),
  FOREIGN KEY (`fichier`) REFERENCES irl_med_fichier (`sha256`),
  CHECK (largeur>0),
  CHECK (hauteur>0),
  CHECK (alpha IN(0,1)),
  CHECK (foyer_x BETWEEN 0 AND 1),
  CHECK (foyer_y BETWEEN 0 AND 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_illustration (
  `id` VARCHAR(64) NOT NULL,
  `cible` VARCHAR(64) NOT NULL,
  `enonce` VARCHAR(64),
  `type_code` VARCHAR(48),
  `contexte` VARCHAR(180),
  `description` TEXT NOT NULL,
  `fichier` VARCHAR(64),
  `alternative` TEXT,
  `statut` VARCHAR(64) NOT NULL,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`cible`, `enonce`, `type_code`, `contexte`) REFERENCES irl_med_emploi (`cible`, `enonce`, `type_code`, `contexte`),
  FOREIGN KEY (`fichier`) REFERENCES irl_med_image (`fichier`),
  FOREIGN KEY (`cible`) REFERENCES irl_med_cible (`id`),
  CHECK (statut IN ('prevue','brouillon','validee','retiree')),
  CHECK ((enonce IS NULL AND type_code IS NULL AND contexte IS NULL) OR
       (enonce IS NOT NULL AND type_code IS NOT NULL AND contexte IS NOT NULL)),
  CHECK (statut<>'validee' OR (fichier IS NOT NULL AND length(trim(coalesce(alternative,'')))>0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_autorisation (
  `application` VARCHAR(64) NOT NULL,
  `fichier` VARCHAR(64) NOT NULL,
  `preuve` TEXT NOT NULL,
  `actif` BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (`application`, `fichier`),
  FOREIGN KEY (`fichier`) REFERENCES irl_med_fichier (`sha256`),
  FOREIGN KEY (`application`) REFERENCES irl_med_application (`code`),
  CHECK (length(trim(preuve))>0),
  CHECK (actif IN(0,1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_med_validation (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `prise` VARCHAR(64),
  `illustration` VARCHAR(64),
  `date_utc` DATETIME(6) NOT NULL,
  `auteur` VARCHAR(64) NOT NULL,
  `decision` VARCHAR(64) NOT NULL,
  `commentaire` TEXT,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`illustration`) REFERENCES irl_med_illustration (`id`),
  FOREIGN KEY (`prise`) REFERENCES irl_med_prise (`id`),
  CHECK ((prise IS NULL)<>(illustration IS NULL))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

-- Raccords entre l'Atlas, le catalogue partagé et les cartes.
CREATE TABLE irl_sit_scene (
 etape BIGINT UNSIGNED PRIMARY KEY, code VARCHAR(32) NOT NULL UNIQUE,
 titre VARCHAR(240) NOT NULL, dialogue TEXT NOT NULL, objectif TEXT NOT NULL, note_genre TEXT NOT NULL,
 FOREIGN KEY(etape) REFERENCES irl_sit_etape(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_ped_support (
 carte BIGINT UNSIGNED NOT NULL, version BIGINT UNSIGNED NOT NULL, role_code VARCHAR(40) NOT NULL,
 PRIMARY KEY(carte,version), FOREIGN KEY(carte) REFERENCES irl_ped_carte(id),
 FOREIGN KEY(version) REFERENCES irl_med_version(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_lex_cible (
 sens BIGINT UNSIGNED NOT NULL, cible VARCHAR(64) NOT NULL,
 PRIMARY KEY(sens,cible), FOREIGN KEY(sens) REFERENCES irl_lex_sens(id),
 FOREIGN KEY(cible) REFERENCES irl_med_cible(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sys_acteur (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, alias_public VARCHAR(100) NOT NULL UNIQUE,
 nature ENUM('humain','assistant','import') NOT NULL, actif BOOLEAN NOT NULL DEFAULT TRUE,
 CHECK(actif IN (0,1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_sys_espace (
 id SMALLINT UNSIGNED PRIMARY KEY, libelle VARCHAR(96) NOT NULL UNIQUE,
 demonstration BOOLEAN NOT NULL, CHECK(demonstration IN (0,1))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

-- Une cible métier initiale par identifiant stable. Le numéro de version reste indépendant.
CREATE TABLE irl_rev_objet (
 id VARCHAR(64) PRIMARY KEY, libelle TEXT NOT NULL,
 situation VARCHAR(64) UNIQUE, scene BIGINT UNSIGNED UNIQUE, carte BIGINT UNSIGNED UNIQUE,
 sens BIGINT UNSIGNED UNIQUE, exemple BIGINT UNSIGNED UNIQUE, enonce VARCHAR(64) UNIQUE, illustration VARCHAR(64) UNIQUE,
 nature VARCHAR(24) GENERATED ALWAYS AS (CASE WHEN situation IS NOT NULL THEN 'situation'
 WHEN scene IS NOT NULL THEN 'scene' WHEN carte IS NOT NULL THEN 'carte' WHEN sens IS NOT NULL THEN 'definition'
 WHEN exemple IS NOT NULL THEN 'exemple' WHEN enonce IS NOT NULL THEN 'audio' ELSE 'illustration' END) STORED,
 KEY(nature),
 CHECK((situation IS NOT NULL)+(scene IS NOT NULL)+(carte IS NOT NULL)+(sens IS NOT NULL)
       +(exemple IS NOT NULL)+(enonce IS NOT NULL)+(illustration IS NOT NULL)=1),
 FOREIGN KEY(situation) REFERENCES irl_sit_situation(id),
 FOREIGN KEY(scene) REFERENCES irl_sit_scene(etape),
 FOREIGN KEY(carte) REFERENCES irl_ped_carte(id),
 FOREIGN KEY(sens) REFERENCES irl_lex_sens(id),
 FOREIGN KEY(exemple) REFERENCES irl_ped_exemple(version),
 FOREIGN KEY(enonce) REFERENCES irl_med_enonce(id),
 FOREIGN KEY(illustration) REFERENCES irl_med_illustration(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_rev_lien (
 parent VARCHAR(64) NOT NULL, enfant VARCHAR(64) NOT NULL, rang INT UNSIGNED NOT NULL,
 PRIMARY KEY(parent,enfant), CHECK(parent<>enfant),
 FOREIGN KEY(parent) REFERENCES irl_rev_objet(id), FOREIGN KEY(enfant) REFERENCES irl_rev_objet(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_rev_version (
 espace SMALLINT UNSIGNED NOT NULL, objet VARCHAR(64) NOT NULL, revision INT UNSIGNED NOT NULL,
 auteur BIGINT UNSIGNED NOT NULL, cree_utc DATETIME(6) NOT NULL DEFAULT (UTC_TIMESTAMP(6)),
 contenu JSON NOT NULL, PRIMARY KEY(espace,objet,revision), CHECK(revision>0),
 FOREIGN KEY(espace) REFERENCES irl_sys_espace(id), FOREIGN KEY(objet) REFERENCES irl_rev_objet(id),
 FOREIGN KEY(auteur) REFERENCES irl_sys_acteur(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_rev_session (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, espace SMALLINT UNSIGNED NOT NULL, acteur BIGINT UNSIGNED NOT NULL,
 debut_utc DATETIME(6) NOT NULL, fin_utc DATETIME(6), secondes_actives INT UNSIGNED NOT NULL DEFAULT 0,
 jour_local DATE NOT NULL, UNIQUE KEY(id,espace,acteur), KEY(espace,acteur,jour_local),
 CHECK(fin_utc IS NULL OR TIMESTAMPDIFF(SECOND,debut_utc,fin_utc)>=secondes_actives),
 FOREIGN KEY(espace) REFERENCES irl_sys_espace(id), FOREIGN KEY(acteur) REFERENCES irl_sys_acteur(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

-- L'ordre d'insertion départage les décisions. Une consultation sans décision ne les écrase pas.
CREATE TABLE irl_rev_evenement (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, espace SMALLINT UNSIGNED NOT NULL,
 acteur BIGINT UNSIGNED NOT NULL, objet VARCHAR(64) NOT NULL, revision INT UNSIGNED NOT NULL,
 session_id BIGINT UNSIGNED, instant_utc DATETIME(6) NOT NULL DEFAULT (UTC_TIMESTAMP(6)), jour_local DATE NOT NULL,
 action_code ENUM('premiere','consulter','effacer','revoir','valider','gptouille','annuler','corriger','creer','image','prise','revision') NOT NULL,
 decision TINYINT UNSIGNED, note TEXT, duree_ms BIGINT UNSIGNED,
 premiere TINYINT GENERATED ALWAYS AS (IF(action_code='premiere',1,NULL)) STORED,
 UNIQUE KEY(espace,acteur,objet,premiere), KEY(espace,acteur,objet,id), KEY(espace,acteur,jour_local,action_code),
 FOREIGN KEY(espace,objet,revision) REFERENCES irl_rev_version(espace,objet,revision),
 FOREIGN KEY(acteur) REFERENCES irl_sys_acteur(id),
 FOREIGN KEY(session_id,espace,acteur) REFERENCES irl_rev_session(id,espace,acteur),
 CHECK(decision IS NULL OR decision IN (0,1,2,3,5)),
 CHECK(CASE action_code WHEN 'effacer' THEN decision <=> 0 WHEN 'revoir' THEN decision <=> 2
 WHEN 'valider' THEN decision <=> 3 WHEN 'gptouille' THEN decision <=> 5 WHEN 'annuler' THEN decision IS NOT NULL
 WHEN 'premiere' THEN decision IS NULL OR decision=1 WHEN 'consulter' THEN decision IS NULL OR decision=1
 ELSE decision IS NULL END = 1)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE TABLE irl_pub_evenement (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, espace SMALLINT UNSIGNED NOT NULL,
 objet VARCHAR(64) NOT NULL, revision INT UNSIGNED NOT NULL, application VARCHAR(64) NOT NULL,
 acteur BIGINT UNSIGNED NOT NULL, operation ENUM('publier','retirer') NOT NULL,
 instant_utc DATETIME(6) NOT NULL DEFAULT (UTC_TIMESTAMP(6)), KEY(espace,application,objet,id),
 FOREIGN KEY(espace,objet,revision) REFERENCES irl_rev_version(espace,objet,revision),
 FOREIGN KEY(application) REFERENCES irl_med_application(code), FOREIGN KEY(acteur) REFERENCES irl_sys_acteur(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;


INSERT INTO irl_sys_schema VALUES(9,'TQG-PED-009',UTC_TIMESTAMP(6));
