CREATE TABLE IF NOT EXISTS irl37_fiche (
 sens_id INT PRIMARY KEY,
 meta TEXT NOT NULL,
 photo MEDIUMBLOB,
 son MEDIUMBLOB,
 version_fiche INT NOT NULL,
 FOREIGN KEY(sens_id) REFERENCES irl32_sens(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_as_cs;
SELECT COUNT(*) AS fiches_enrichies FROM irl37_fiche;
