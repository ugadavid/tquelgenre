ALTER SQL SECURITY INVOKER VIEW `BASE_TQG`.irl32_v_exemple AS
SELECT u.sens_id,x.carte_id,x.rang,x.phrase FROM `BASE_TQG`.irl32_carte u JOIN `BASE_TQG`.irl32_exemple x ON u.id=x.carte_id WHERE LENGTH(TRIM(x.phrase))>0;
ALTER SQL SECURITY INVOKER VIEW `BASE_TQG`.irl32_v_carte AS
SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,
 z.accepte_m,z.accepte_f,s.definition,i.fichier AS image_ref,
 i.texte_alt AS texte_alt,g.api,a.fichier AS audio_ref
FROM `BASE_TQG`.irl32_carte u JOIN `BASE_TQG`.irl32_image i ON i.id=u.image_id JOIN `BASE_TQG`.irl32_sens s ON s.id=u.sens_id
JOIN `BASE_TQG`.irl32_graphie g ON g.id=s.graphie_id JOIN `BASE_TQG`.irl32_v_genres z ON z.sens_id=s.id
LEFT JOIN `BASE_TQG`.irl32_audio a ON a.id=s.audio_id
WHERE LENGTH(TRIM(i.fichier))>0
 AND EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_exemple x WHERE x.carte_id=u.id)
 AND (z.accepte_m=1 OR z.accepte_f=1);
