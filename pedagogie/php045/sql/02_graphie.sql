SET @mode45=@@SESSION.sql_mode;
SET SESSION sql_mode='STRICT_ALL_TABLES,NO_ENGINE_SUBSTITUTION';
ALTER TABLE irl32_graphie MODIFY forme VARCHAR(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL, ADD COLUMN api VARCHAR(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL;
ALTER TABLE irl32_besoin MODIFY forme VARCHAR(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL;
UPDATE irl32_graphie g JOIN (SELECT graphie_id,MIN(api) api FROM irl32_prononciation GROUP BY graphie_id HAVING COUNT(DISTINCT CAST(api AS BINARY))=1) p ON p.graphie_id=g.id SET g.api=p.api;
ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,COALESCE(u.image_ref,s.image_ref) AS image_ref,
 CASE WHEN u.image_ref IS NULL THEN s.texte_alt ELSE u.texte_alt END AS texte_alt,g.api,CAST(NULL AS CHAR(64)) AS audio_ref
FROM irl32_usage u JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
WHERE LENGTH(TRIM(COALESCE(u.image_ref,s.image_ref,'')))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
SET SESSION sql_mode=@mode45;
