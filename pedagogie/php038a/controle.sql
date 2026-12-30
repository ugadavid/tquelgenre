SELECT COUNT(photo) AS images_binaires_037, COUNT(son) AS sons_binaires_037 FROM irl37_fiche;
SELECT COUNT(*) AS versions_038a,COUNT(DISTINCT empreinte) AS fichiers_distincts_038a FROM irl38a_media;
SELECT COUNT(*) AS colonnes_binaires_038a FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='irl38a_media' AND data_type LIKE '%blob%';
SET @controle38a = IF(EXISTS(SELECT 1 FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name='irl38_media'),'SELECT COUNT(*) AS binaires_restants_038 FROM irl38_media','SELECT 0 AS binaires_restants_038');
PREPARE q38a FROM @controle38a;
EXECUTE q38a;
DEALLOCATE PREPARE q38a;
