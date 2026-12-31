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
