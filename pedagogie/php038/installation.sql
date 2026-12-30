CREATE TABLE IF NOT EXISTS irl38_media (
 id CHAR(24) PRIMARY KEY,
 sens_id INT NOT NULL,
 cible VARCHAR(100) NOT NULL,
 empreinte CHAR(64) NOT NULL,
 mime VARCHAR(32) NOT NULL,
 contenu MEDIUMBLOB NOT NULL,
 titre VARCHAR(180) NOT NULL,
 alternative VARCHAR(500) NOT NULL,
 credit VARCHAR(1000) NOT NULL,
 retenu TINYINT NULL CHECK (retenu IS NULL OR retenu=1),
 cree DATETIME NOT NULL,
 UNIQUE(sens_id,cible,empreinte),
 UNIQUE(sens_id,cible,retenu),
 FOREIGN KEY(sens_id) REFERENCES irl32_sens(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
SELECT COUNT(*) AS versions_038 FROM irl38_media;
