-- TQG-PED-032 · lecture seule. La base doit être sélectionnée.
SELECT DATABASE() AS base_choisie,VERSION() AS version_mysql,
 COUNT(*) AS objets_irl32_deja_presents,
 CASE WHEN DATABASE() IS NULL THEN 'STOP - choisir la base'
 WHEN VERSION() NOT LIKE '8.4.%' THEN 'STOP - vérifier la version'
 WHEN COUNT(*)>0 THEN 'STOP - préfixe déjà utilisé'
 ELSE 'OK' END AS feu_vert
FROM information_schema.tables
WHERE table_schema=DATABASE() AND LEFT(LOWER(table_name),6)='irl32_';
