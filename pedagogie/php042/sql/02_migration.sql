SET @ancien_mode_042 = @@SESSION.sql_mode;
SET SESSION sql_mode = 'STRICT_ALL_TABLES,NO_ENGINE_SUBSTITUTION';
ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,COALESCE(u.image_ref,s.image_ref) AS image_ref,
 CASE WHEN u.image_ref IS NULL THEN s.texte_alt ELSE u.texte_alt END AS texte_alt,p.api,p.audio_ref
FROM irl32_usage u JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
LEFT JOIN irl32_prononciation p ON p.id=s.prononciation_id
WHERE LENGTH(TRIM(COALESCE(u.image_ref,s.image_ref,'')))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
ALTER SQL SECURITY INVOKER VIEW irl32_v_exemple AS
SELECT u.sens_id,x.usage_id,x.rang,x.phrase FROM irl32_usage u
JOIN irl32_exemple x ON u.id=x.usage_id
WHERE u.sens_id IS NOT NULL AND LENGTH(TRIM(x.phrase))>0;
ALTER TABLE irl32_exemple MODIFY COLUMN phrase VARCHAR(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL, DROP COLUMN genre_illustre;
SET SESSION sql_mode = @ancien_mode_042;
