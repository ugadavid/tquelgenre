SELECT
  DATABASE() AS base_active,
  COUNT(photo) AS images_binaires_037,
  COUNT(son) AS sons_binaires_037,
  (SELECT COUNT(*) FROM irl38a_media) AS versions_038a,
  (SELECT COUNT(*) FROM information_schema.columns
   WHERE table_schema = DATABASE() AND table_name = 'irl38a_media'
   AND data_type LIKE '%blob%') AS colonnes_binaires_038a,
  (SELECT COUNT(*) FROM information_schema.tables
   WHERE table_schema = DATABASE() AND table_name = 'irl38_media') AS table_038_presente
FROM irl37_fiche;

-- Si table_038_presente = 1, exécuter séparément la ligne suivante sans les deux tirets.
-- SELECT COUNT(*) AS binaires_restants_038 FROM irl38_media;
