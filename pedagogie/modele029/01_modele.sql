-- TQG-PED-029 | Prototype MySQL 8.4, base vide uniquement. Aucun DROP.
SET NAMES utf8mb4;
CREATE TABLE irl_graphie (
 id INT PRIMARY KEY, forme VARCHAR(160) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_prononciation (
 id INT PRIMARY KEY, graphie_id INT NOT NULL, api VARCHAR(200) NOT NULL,
 audio_ref VARCHAR(500), UNIQUE(graphie_id,id),
 FOREIGN KEY(graphie_id) REFERENCES irl_graphie(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_sens (
 id INT PRIMARY KEY, graphie_id INT NOT NULL, genre CHAR(1) NOT NULL CHECK(genre IN ('M','F')),
 libelle VARCHAR(180) NOT NULL, definition TEXT, image_ref VARCHAR(500), texte_alt VARCHAR(500),
 prononciation_id INT, UNIQUE(graphie_id,genre,libelle),
 FOREIGN KEY(graphie_id) REFERENCES irl_graphie(id),
 FOREIGN KEY(graphie_id,prononciation_id) REFERENCES irl_prononciation(graphie_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_collection (
 id INT PRIMARY KEY, code_atlas CHAR(5) UNIQUE, titre VARCHAR(220) NOT NULL,
 nature CHAR(1) NOT NULL CHECK(nature IN ('P','G')), UNIQUE(id,nature)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_composition (
 groupe_id INT NOT NULL, parcours_id INT NOT NULL, rang INT NOT NULL CHECK(rang>0),
 g CHAR(1) NOT NULL DEFAULT 'G' CHECK(g='G'), p CHAR(1) NOT NULL DEFAULT 'P' CHECK(p='P'),
 PRIMARY KEY(groupe_id,parcours_id), UNIQUE(groupe_id,rang),
 FOREIGN KEY(groupe_id,g) REFERENCES irl_collection(id,nature),
 FOREIGN KEY(parcours_id,p) REFERENCES irl_collection(id,nature)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_etape (
 id INT PRIMARY KEY, parcours_id INT NOT NULL, rang INT NOT NULL CHECK(rang>0), titre VARCHAR(200) NOT NULL,
 p CHAR(1) NOT NULL DEFAULT 'P' CHECK(p='P'), UNIQUE(parcours_id,rang),
 FOREIGN KEY(parcours_id,p) REFERENCES irl_collection(id,nature)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_besoin (
 id INT PRIMARY KEY, forme VARCHAR(160) NOT NULL, genre CHAR(1) NOT NULL CHECK(genre IN ('M','F')),
 precision_sens VARCHAR(300) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_usage (
 id INT PRIMARY KEY, etape_id INT NOT NULL, rang INT NOT NULL CHECK(rang>0),
 sens_id INT, besoin_id INT, image_ref VARCHAR(500), texte_alt VARCHAR(500),
 CHECK((sens_id IS NULL) <> (besoin_id IS NULL)), UNIQUE(etape_id,rang),
 FOREIGN KEY(etape_id) REFERENCES irl_etape(id),
 FOREIGN KEY(sens_id) REFERENCES irl_sens(id), FOREIGN KEY(besoin_id) REFERENCES irl_besoin(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_exemple (
 usage_id INT NOT NULL, rang INT NOT NULL CHECK(rang>0), phrase TEXT NOT NULL,
 PRIMARY KEY(usage_id,rang), FOREIGN KEY(usage_id) REFERENCES irl_usage(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_noeud (
 axe CHAR(3) NOT NULL, code VARCHAR(48) NOT NULL, titre VARCHAR(200) NOT NULL,
 PRIMARY KEY(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_arete (
 axe CHAR(3) NOT NULL, parent_code VARCHAR(48) NOT NULL, enfant_code VARCHAR(48) NOT NULL,
 PRIMARY KEY(axe,parent_code,enfant_code),
 FOREIGN KEY(axe,parent_code) REFERENCES irl_noeud(axe,code),
 FOREIGN KEY(axe,enfant_code) REFERENCES irl_noeud(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_sens_noeud (
 sens_id INT NOT NULL, axe CHAR(3) NOT NULL, code VARCHAR(48) NOT NULL,
 PRIMARY KEY(sens_id,axe,code), FOREIGN KEY(sens_id) REFERENCES irl_sens(id),
 FOREIGN KEY(axe,code) REFERENCES irl_noeud(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_collection_noeud (
 collection_id INT NOT NULL, axe CHAR(3) NOT NULL, code VARCHAR(48) NOT NULL,
 PRIMARY KEY(collection_id,axe,code), FOREIGN KEY(collection_id) REFERENCES irl_collection(id),
 FOREIGN KEY(axe,code) REFERENCES irl_noeud(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE VIEW irl_v_carte AS
 SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,g.forme,s.genre,s.definition,
 COALESCE(u.image_ref,s.image_ref) AS image_ref,
 CASE WHEN u.image_ref IS NULL THEN s.texte_alt ELSE u.texte_alt END AS texte_alt,
 p.api,p.audio_ref
 FROM irl_usage u JOIN irl_sens s ON s.id=u.sens_id JOIN irl_graphie g ON g.id=s.graphie_id
 LEFT JOIN irl_prononciation p ON p.id=s.prononciation_id
 WHERE LENGTH(TRIM(COALESCE(u.image_ref,s.image_ref,'')))>0
 AND EXISTS(SELECT 1 FROM irl_exemple x WHERE x.usage_id=u.id AND LENGTH(TRIM(x.phrase))>0);
CREATE VIEW irl_v_priorite AS
 SELECT u.besoin_id,COUNT(DISTINCT e.parcours_id) AS parcours,COUNT(*) AS emplois
 FROM irl_usage u JOIN irl_etape e ON e.id=u.etape_id WHERE u.besoin_id IS NOT NULL GROUP BY u.besoin_id;
