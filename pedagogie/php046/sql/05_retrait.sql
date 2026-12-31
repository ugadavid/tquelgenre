SELECT COUNT(*) INTO @bad46 FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
WHERE (image_ref IS NULL AND texte_alt IS NOT NULL) OR CHAR_LENGTH(texte_alt)>100
 OR NOT REGEXP_LIKE(image_ref,'^images/[0-9]{2}[.][0-9]{2}-[0-9]{2}[A-Z][.]webp$','c');
SELECT COUNT(*) INTO @conf46 FROM (SELECT image_ref FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
 WHERE image_ref IS NOT NULL GROUP BY image_ref HAVING COUNT(DISTINCT CAST(image_ref AS BINARY))>1 OR COUNT(DISTINCT CAST(texte_alt AS BINARY))>1) c;
SET @ok46=(@bad46=0 AND @conf46=0 AND @@foreign_key_checks=1
 AND NOT EXISTS(SELECT 1 FROM irl32_sens WHERE image IS NOT NULL OR credit IS NOT NULL OR image_precedente IS NOT NULL OR texte_alt_precedent IS NOT NULL)
 AND NOT EXISTS(SELECT 1 FROM irl38a_media WHERE cible='image'));
SELECT COUNT(*) INTO @diff46 FROM irl32_usage u LEFT JOIN irl32_sens s ON s.id=u.sens_id
 LEFT JOIN irl32_image i ON i.id=u.image_id
 WHERE NOT (CAST(i.fichier AS BINARY) <=> CAST(COALESCE(u.image_ref,s.image_ref) AS BINARY));
SELECT COUNT(*) INTO @lost46 FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a LEFT JOIN irl32_image i ON i.fichier=a.image_ref
 WHERE a.image_ref IS NOT NULL AND (i.id IS NULL OR (a.texte_alt IS NOT NULL AND NOT(CAST(a.texte_alt AS BINARY)<=>CAST(i.texte_alt AS BINARY))));
SET @ok46=@ok46 AND @diff46=0 AND @lost46=0;
SELECT @ok46 pret,@diff46 ecarts,@lost46 pertes,(SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections;
SET @ok46=@ok46 AND EXISTS(SELECT 1 FROM information_schema.VIEWS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_v_carte' AND VIEW_DEFINITION LIKE '%irl32_image%');
SET @ddl46=IF(@ok46,'ALTER TABLE irl32_usage DROP image_ref,DROP texte_alt','SELECT 0 AS arret');
PREPARE q46 FROM @ddl46;
EXECUTE q46;
DEALLOCATE PREPARE q46;
SET @ddl46=IF(@ok46,'ALTER TABLE irl32_sens DROP INDEX uq_image43,DROP image_ref,DROP texte_alt,DROP image_precedente,DROP texte_alt_precedent,DROP image,DROP credit','SELECT 0 AS arret');
PREPARE q46 FROM @ddl46;
EXECUTE q46;
DEALLOCATE PREPARE q46;
SELECT @ok46 retrait,COUNT(*) cartes FROM irl32_v_carte;
