-- TQuel Genre ? | TQG-PED-009 | MySQL 8.4 | OVH
-- Sélectionner la base indiquée et interrompre au premier échec.
-- Sélectionner la base cible dans le client avant exécution.
SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;

-- Lecture seule. Continuer seulement si le verdict est PRET et si la base affichée est bien la cible.
SELECT DATABASE() AS cible, VERSION() AS serveur, @@SESSION.sql_mode AS mode_sql,
 @@SESSION.foreign_key_checks AS cles_etrangeres,
 (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND LEFT(LOWER(table_name),4)='tqg_') AS patrimoine,
 CASE WHEN VERSION() NOT LIKE '8.4.%' OR @@SESSION.foreign_key_checks<>1
 OR (FIND_IN_SET('STRICT_TRANS_TABLES',@@SESSION.sql_mode)=0 AND FIND_IN_SET('STRICT_ALL_TABLES',@@SESSION.sql_mode)=0)
 OR EXISTS(SELECT 1 FROM information_schema.tables WHERE table_schema=DATABASE() AND LEFT(LOWER(table_name),4)='irl_')
 THEN 'STOP' ELSE 'PRET' END AS verdict;
SELECT table_name,table_type FROM information_schema.tables
 WHERE table_schema=DATABASE() AND LEFT(LOWER(table_name),4) IN ('irl_','tqg_') ORDER BY table_name;
