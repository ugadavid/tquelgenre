SET @ok044 = (SELECT COUNT(*) FROM irl32_sens WHERE NULLIF(TRIM(pluriel),'') IS NOT NULL)=0 AND (SELECT COUNT(*) FROM irl38a_media WHERE cible LIKE 'pluriel-%')=0;
SET @sql044 = IF(@ok044,'ALTER TABLE irl32_sens DROP COLUMN pluriel','SELECT 0 AS retrait_bloque_donnees_presentes');
PREPARE retrait044 FROM @sql044;
EXECUTE retrait044;
DEALLOCATE PREPARE retrait044;
SELECT DATABASE() AS base_active, (SELECT COUNT(*) FROM information_schema.columns WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND COLUMN_NAME='pluriel') AS colonne_restante, (SELECT COUNT(*) FROM irl32_v_carte) AS cartes;
