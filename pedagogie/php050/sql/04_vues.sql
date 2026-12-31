ALTER SQL SECURITY INVOKER VIEW irl32_v_exemple AS
SELECT u.sens_id,x.usage_id,x.rang,x.phrase FROM irl32_carte u JOIN irl32_exemple x ON u.id=x.usage_id WHERE LENGTH(TRIM(x.phrase))>0;
ALTER SQL SECURITY INVOKER VIEW irl32_v_carte AS
SELECT u.id AS usage_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,i.fichier AS image_ref,
 i.texte_alt AS texte_alt,g.api,a.fichier AS audio_ref
FROM irl32_carte u JOIN irl32_image i ON i.id=u.image_id JOIN irl32_sens s ON s.id=u.sens_id
JOIN irl32_graphie g ON g.id=s.graphie_id JOIN irl32_v_genres z ON z.sens_id=s.id
LEFT JOIN irl32_audio a ON a.id=s.audio_id
WHERE LENGTH(TRIM(i.fichier))>0
 AND EXISTS(SELECT 1 FROM irl32_v_exemple x WHERE x.usage_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
DROP VIEW IF EXISTS irl32_v_priorite;
SELECT (SELECT COUNT(*) FROM irl32_carte) cartes,(SELECT COUNT(*) FROM irl32_v_carte) jouables,(SELECT COUNT(*) FROM irl32_v_selection) selections,(SELECT COUNT(*) FROM irl32_exemple) exemples;
