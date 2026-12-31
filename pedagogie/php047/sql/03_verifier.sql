ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,i.fichier AS image_ref,
 i.texte_alt AS texte_alt,g.api,a.fichier AS audio_ref
FROM irl32_usage u JOIN irl32_image i ON i.id=u.image_id JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
LEFT JOIN irl32_audio a ON a.id=s.audio_id
WHERE LENGTH(TRIM(i.fichier))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
SET @old47=(SELECT COUNT(*) FROM irl38a_media);
SET @refs47=(SELECT COUNT(audio) FROM irl32_sens);
SET @ready47=(@old47=0 AND @refs47=0 AND @@foreign_key_checks=1
 AND NOT EXISTS(SELECT 1 FROM information_schema.KEY_COLUMN_USAGE WHERE REFERENCED_TABLE_SCHEMA=DATABASE() AND REFERENCED_TABLE_NAME='irl38a_media')
 AND NOT EXISTS(SELECT 1 FROM information_schema.VIEW_TABLE_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl38a_media')
 AND EXISTS(SELECT 1 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND INDEX_NAME='uq_audio43' AND COLUMN_NAME='audio'));
SET @ready47=@ready47 AND EXISTS(SELECT 1 FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND COLUMN_NAME='audio_id' AND REFERENCED_TABLE_NAME='irl32_audio' AND REFERENCED_COLUMN_NAME='id')
 AND EXISTS(SELECT 1 FROM information_schema.VIEW_TABLE_USAGE WHERE VIEW_SCHEMA=DATABASE() AND VIEW_NAME='irl32_v_carte' AND TABLE_NAME='irl32_audio')
 AND NOT EXISTS(SELECT 1 FROM irl32_sens s LEFT JOIN irl32_audio a ON a.id=s.audio_id WHERE s.audio_id IS NOT NULL AND a.id IS NULL)
 AND NOT EXISTS(SELECT 1 FROM irl32_v_carte v JOIN irl32_sens s ON v.sens_id=s.id LEFT JOIN irl32_audio a ON s.audio_id=a.id WHERE NOT (v.audio_ref <=> a.fichier));
SELECT DATABASE() base_active,@ready47 pret,@old47 anciens_medias,@refs47 anciennes_refs,
 (SELECT COUNT(*) FROM irl32_graphie) graphies,(SELECT COUNT(*) FROM irl32_sens) sens,
 (SELECT COUNT(*) FROM irl32_sens_genre) genres,(SELECT COUNT(*) FROM irl32_image) images,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections;
