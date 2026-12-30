-- TQG-PED-030 | Prototype MySQL 8.4, base vide uniquement. Aucun DROP.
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
 id INT PRIMARY KEY, graphie_id INT NOT NULL,
 libelle VARCHAR(180) NOT NULL, definition TEXT, image_ref VARCHAR(500), texte_alt VARCHAR(500),
 prononciation_id INT, UNIQUE(graphie_id,libelle),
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
 id INT PRIMARY KEY, forme VARCHAR(160) NOT NULL,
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
 usage_id INT NOT NULL, rang INT NOT NULL CHECK(rang>0), phrase TEXT NOT NULL, genre_illustre CHAR(1) CHECK(genre_illustre IN ('M','F')),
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
CREATE TABLE irl_sens_genre (
 sens_id INT NOT NULL, genre CHAR(1) NOT NULL CHECK(genre IN ('M','F')),
 PRIMARY KEY(sens_id,genre), FOREIGN KEY(sens_id) REFERENCES irl_sens(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_besoin_genre (
 besoin_id INT NOT NULL, genre CHAR(1) NOT NULL CHECK(genre IN ('M','F')),
 PRIMARY KEY(besoin_id,genre), FOREIGN KEY(besoin_id) REFERENCES irl_besoin(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_regle_etape (
 id INT PRIMARY KEY, etape_id INT NOT NULL, groupe INT NOT NULL CHECK(groupe>0),
 critere VARCHAR(24) NOT NULL, valeur VARCHAR(160), axe CHAR(3), code VARCHAR(48),
 CHECK(
 (critere IN ('DOUBLE_GENRE','GENRES_DISTINCTS') AND valeur IS NULL AND axe IS NULL AND code IS NULL)
 OR (critere='GENRE' AND valeur IS NOT NULL AND valeur IN ('M','F') AND axe IS NULL AND code IS NULL)
 OR (critere='TERMINAISON' AND valeur IS NOT NULL AND LENGTH(TRIM(valeur))>0 AND axe IS NULL AND code IS NULL)
 OR (critere='BRANCHE' AND valeur IS NULL AND axe IS NOT NULL AND code IS NOT NULL)),
 FOREIGN KEY(etape_id) REFERENCES irl_etape(id),
 FOREIGN KEY(axe,code) REFERENCES irl_noeud(axe,code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
CREATE TABLE irl_exclusion_etape (
 etape_id INT NOT NULL, sens_id INT NOT NULL, PRIMARY KEY(etape_id,sens_id),
 FOREIGN KEY(etape_id) REFERENCES irl_etape(id), FOREIGN KEY(sens_id) REFERENCES irl_sens(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;

CREATE VIEW irl_v_priorite AS
 SELECT u.besoin_id,COUNT(DISTINCT e.parcours_id) AS parcours,COUNT(*) AS emplois
 FROM irl_usage u JOIN irl_etape e ON e.id=u.etape_id WHERE u.besoin_id IS NOT NULL GROUP BY u.besoin_id;

CREATE VIEW irl_v_genres AS
 SELECT sens_id, MAX(CASE WHEN genre='M' THEN 1 ELSE 0 END) AS accepte_m,
 MAX(CASE WHEN genre='F' THEN 1 ELSE 0 END) AS accepte_f
 FROM irl_sens_genre GROUP BY sens_id;

CREATE VIEW irl_v_exemple AS
 SELECT u.sens_id,x.usage_id,x.rang,x.phrase,x.genre_illustre
 FROM irl_usage u JOIN irl_exemple x ON u.id=x.usage_id
 WHERE u.sens_id IS NOT NULL AND LENGTH(TRIM(x.phrase))>0 AND (x.genre_illustre IS NULL OR EXISTS
 (SELECT 1 FROM irl_sens_genre g WHERE g.sens_id=u.sens_id AND g.genre=x.genre_illustre));

CREATE VIEW irl_v_carte AS
 SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,z.accepte_m,z.accepte_f,s.definition,
 COALESCE(u.image_ref,s.image_ref) AS image_ref,
 CASE WHEN u.image_ref IS NULL THEN s.texte_alt ELSE u.texte_alt END AS texte_alt,p.api,p.audio_ref
 FROM irl_usage u JOIN irl_sens s ON s.id=u.sens_id JOIN irl_graphie g ON g.id=s.graphie_id
 JOIN irl_v_genres z ON z.sens_id=s.id LEFT JOIN irl_prononciation p ON p.id=s.prononciation_id
 WHERE LENGTH(TRIM(COALESCE(u.image_ref,s.image_ref,'')))>0
 AND EXISTS(SELECT 1 FROM irl_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m+z.accepte_f=1 OR
 (EXISTS(SELECT 1 FROM irl_v_exemple x WHERE x.sens_id=s.id AND x.genre_illustre='M')
 AND EXISTS(SELECT 1 FROM irl_v_exemple x WHERE x.sens_id=s.id AND x.genre_illustre='F')));

CREATE VIEW irl_v_jouable AS
 SELECT DISTINCT sens_id,graphie_id,forme,accepte_m,accepte_f FROM irl_v_carte;

CREATE VIEW irl_v_branche AS
 WITH RECURSIVE chemin(sens_id,axe,code) AS (
 SELECT sens_id,axe,code FROM irl_sens_noeud
 UNION DISTINCT
 SELECT c.sens_id,c.axe,a.parent_code FROM chemin c JOIN irl_arete a ON c.axe=a.axe AND c.code=a.enfant_code
 ) SELECT * FROM chemin;

CREATE VIEW irl_v_dynamique AS
 SELECT DISTINCT r.etape_id,j.sens_id FROM irl_regle_etape r CROSS JOIN irl_v_jouable j
 GROUP BY r.etape_id,r.groupe,j.sens_id
 HAVING MIN(CASE WHEN
 (r.critere='DOUBLE_GENRE' AND j.accepte_m+j.accepte_f=2)
 OR (r.critere='GENRES_DISTINCTS' AND j.accepte_m+j.accepte_f=1 AND EXISTS
 (SELECT 1 FROM irl_v_jouable k WHERE k.graphie_id=j.graphie_id AND k.accepte_m+k.accepte_f=1 AND k.accepte_m<>j.accepte_m))
 OR (r.critere='GENRE' AND ((r.valeur='M' AND j.accepte_m=1) OR (r.valeur='F' AND j.accepte_f=1)))
 OR (r.critere='TERMINAISON' AND LOWER(SUBSTR(j.forme,-CHAR_LENGTH(r.valeur)))=LOWER(r.valeur))
 OR (r.critere='BRANCHE' AND EXISTS (SELECT 1 FROM irl_v_branche b WHERE b.sens_id=j.sens_id AND b.axe=r.axe AND b.code=r.code))
 THEN 1 ELSE 0 END)=1;

CREATE VIEW irl_v_selection AS
 SELECT a.etape_id,a.sens_id,MAX(a.manuel) AS manuel FROM (
 SELECT etape_id,sens_id,1 AS manuel FROM irl_v_carte
 UNION ALL SELECT etape_id,sens_id,0 FROM irl_v_dynamique
 ) a LEFT JOIN irl_exclusion_etape x ON x.etape_id=a.etape_id AND x.sens_id=a.sens_id
 WHERE x.sens_id IS NULL GROUP BY a.etape_id,a.sens_id;
