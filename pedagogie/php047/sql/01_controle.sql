SET @old47=(SELECT COUNT(*) FROM irl38a_media);
SET @refs47=(SELECT COUNT(audio) FROM irl32_sens);
SET @ready47=(@old47=0 AND @refs47=0 AND @@foreign_key_checks=1
 AND NOT EXISTS(SELECT 1 FROM information_schema.KEY_COLUMN_USAGE WHERE REFERENCED_TABLE_SCHEMA=DATABASE() AND REFERENCED_TABLE_NAME='irl38a_media')
 AND NOT EXISTS(SELECT 1 FROM information_schema.VIEW_TABLE_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl38a_media')
 AND EXISTS(SELECT 1 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND INDEX_NAME='uq_audio43' AND COLUMN_NAME='audio'));
SET @ready47=@ready47 AND NOT EXISTS(SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_audio')
 AND NOT EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_sens' AND COLUMN_NAME='audio_id');
SELECT DATABASE() base_active,@ready47 pret,@old47 anciens_medias,@refs47 anciennes_refs,
 (SELECT COUNT(*) FROM irl32_graphie) graphies,(SELECT COUNT(*) FROM irl32_sens) sens,
 (SELECT COUNT(*) FROM irl32_sens_genre) genres,(SELECT COUNT(*) FROM irl32_image) images,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections;
