SELECT COUNT(*),COUNT(CASE WHEN NOT (CAST(libelle AS BINARY) <=> CAST(definition AS BINARY)) THEN 1 END),
 COUNT(CASE WHEN definition IS NULL OR CHAR_LENGTH(TRIM(definition))=0 OR CHAR_LENGTH(definition)>150 THEN 1 END),
 COUNT(statut_relecture),COUNT(CASE WHEN CHAR_LENGTH(note_personnelle)>64 THEN 1 END)
 INTO @n49,@diff49,@bad49,@status49,@notes49 FROM irl32_sens;
SET @keys49=(SELECT COUNT(*)=3 AND SUM(INDEX_NAME='graphie_id' AND NON_UNIQUE=0 AND ((SEQ_IN_INDEX=1 AND COLUMN_NAME='graphie_id') OR (SEQ_IN_INDEX=2 AND COLUMN_NAME='libelle')))=2
 AND SUM(INDEX_NAME='graphie_id_2' AND NON_UNIQUE=1 AND COLUMN_NAME='graphie_id')=1
 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND INDEX_NAME IN ('graphie_id','graphie_id_2'));
SET @ok49=(@@foreign_key_checks=1 AND @keys49 AND @diff49=0 AND @bad49=0 AND @status49=0 AND @notes49=0
 AND (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens')=8
 AND NOT EXISTS(SELECT 1 FROM irl32_sens GROUP BY graphie_id,definition COLLATE utf8mb4_0900_ai_ci HAVING COUNT(*)>1));
SELECT DATABASE() base_active,@ok49 pret,@n49 sens,@diff49 differences_exactes,@bad49 definitions_invalides,@status49 statuts,@notes49 notes_longues,@keys49 index_ok;
SET @ddl49=IF(@ok49,'ALTER TABLE irl32_sens
 MODIFY definition VARCHAR(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
 DROP INDEX graphie_id, DROP INDEX graphie_id_2,
 DROP COLUMN libelle, DROP COLUMN statut_relecture,
 ADD relecture TINYINT(1) NOT NULL DEFAULT 0 AFTER favori,
 CHANGE note_personnelle note VARCHAR(64) NULL AFTER relecture,
 ADD CONSTRAINT chk_sens_relecture CHECK (relecture IN (0,1)),
 ADD CONSTRAINT chk_sens_definition CHECK (CHAR_LENGTH(TRIM(definition))>0),
 ADD UNIQUE KEY uq_sens_definition (graphie_id,definition)','SELECT 0 AS migration_bloquee');
PREPARE q49 FROM @ddl49;
EXECUTE q49;
DEALLOCATE PREPARE q49;
SELECT @ok49 AND (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND COLUMN_NAME IN ('id','graphie_id','definition','favori','relecture','note','audio_id'))=7 AS migration;
