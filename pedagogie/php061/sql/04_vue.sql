SET @ok61=0;
SET @s61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens);
SET @c61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @x61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple);
SET @i61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_image);
SET @a61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_audio);
SET @b61=(SELECT COUNT(*) FROM (
 SELECT definition AS contenu FROM `BASE_TQG`.irl32_sens
 UNION ALL SELECT titre FROM `BASE_TQG`.irl32_groupe
 UNION ALL SELECT fichier FROM `BASE_TQG`.irl32_audio
 UNION ALL SELECT fichier FROM `BASE_TQG`.irl32_image
) t WHERE NOT REGEXP_LIKE(contenu,'[^[:space:]]'));
SET @ok61=(@@SESSION.foreign_key_checks=1 AND @s61=212 AND @c61=430 AND @j61=282 AND @x61=597 AND @i61=144 AND @a61=1 AND @b61=0
 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_sens WHERE genre NOT IN (0,1) OR favori NOT IN (0,1) OR relecture NOT IN (0,1)));
SET @cmd61=IF(@ok61=1,'CREATE OR REPLACE SQL SECURITY INVOKER VIEW `BASE_TQG`.irl32_v_carte AS SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,  (s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f,  s.definition,i.fichier AS image_ref,i.texte_alt,g.api,a.fichier AS audio_ref FROM `BASE_TQG`.irl32_carte u JOIN `BASE_TQG`.irl32_image i ON i.id=u.image_id JOIN `BASE_TQG`.irl32_sens s ON s.id=u.sens_id  JOIN `BASE_TQG`.irl32_graphie g ON g.id=s.graphie_id LEFT JOIN `BASE_TQG`.irl32_audio a ON a.id=s.audio_id WHERE EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_exemple x WHERE x.carte_id=u.id)','SELECT 0 AS operation_bloquee');
PREPARE action61 FROM @cmd61;
EXECUTE action61;
DEALLOCATE PREPARE action61;
SELECT @ok61 pret,@s61 sens,@b61 blancs,@c61 cartes,(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables,@x61 exemples,@i61 images,@a61 audios;
