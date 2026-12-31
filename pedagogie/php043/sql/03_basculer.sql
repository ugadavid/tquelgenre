SET @mode43=@@SESSION.sql_mode;
SET SESSION sql_mode='STRICT_ALL_TABLES,NO_ENGINE_SUBSTITUTION';
ALTER TABLE irl32_sens MODIFY texte_alt VARCHAR(100) NULL;
ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,s.image AS image_ref,
 s.texte_alt,p.api,s.audio AS audio_ref
FROM irl32_usage u JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
LEFT JOIN irl32_prononciation p ON p.id=s.prononciation_id
WHERE LENGTH(TRIM(COALESCE(s.image,'')))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
SET SESSION sql_mode=@mode43;
