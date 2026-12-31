SELECT COUNT(*) INTO @bad46 FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
WHERE (image_ref IS NULL AND texte_alt IS NOT NULL) OR CHAR_LENGTH(texte_alt)>100
 OR NOT REGEXP_LIKE(image_ref,'^images/[0-9]{2}[.][0-9]{2}-[0-9]{2}[A-Z][.]webp$','c');
SELECT COUNT(*) INTO @conf46 FROM (SELECT image_ref FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
 WHERE image_ref IS NOT NULL GROUP BY image_ref HAVING COUNT(DISTINCT CAST(image_ref AS BINARY))>1 OR COUNT(DISTINCT CAST(texte_alt AS BINARY))>1) c;
SET @ok46=(@bad46=0 AND @conf46=0 AND @@foreign_key_checks=1
 AND NOT EXISTS(SELECT 1 FROM irl32_sens WHERE image IS NOT NULL OR credit IS NOT NULL OR image_precedente IS NOT NULL OR texte_alt_precedent IS NOT NULL)
 AND NOT EXISTS(SELECT 1 FROM irl38a_media WHERE cible='image'));
SELECT DATABASE() base_active,(@ok46 AND NOT EXISTS(SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_image') AND NOT EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_usage' AND COLUMN_NAME='image_id')) pret,@bad46 anomalies,@conf46 conflits,
 (SELECT COUNT(DISTINCT image_ref) FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a) images,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections;
