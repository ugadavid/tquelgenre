ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,i.fichier AS image_ref,
 i.texte_alt AS texte_alt,g.api,CAST(NULL AS CHAR(64)) AS audio_ref
FROM irl32_usage u JOIN irl32_image i ON i.id=u.image_id JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
WHERE LENGTH(TRIM(i.fichier))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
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
