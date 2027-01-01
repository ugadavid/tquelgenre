SET @ok59=0, @n59=NULL, @j59=NULL, @c59=NULL, @x59=NULL;
SELECT (SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple)
 INTO @n59,@c59,@j59,@x59;
SET @ok59=(@@SESSION.foreign_key_checks=1 AND @n59=212 AND @c59=430 AND @j59=282 AND @x59=597
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image)=144);
SET @valid59=0, @missing59=NULL, @bad59=NULL;
SET @missing59=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens s LEFT JOIN `BASE_TQG`.irl32_sens_genre g ON g.sens_id=s.id WHERE g.sens_id IS NULL);
SET @bad59=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens_genre g LEFT JOIN `BASE_TQG`.irl32_sens s ON s.id=g.sens_id
 WHERE s.id IS NULL OR g.genre IS NULL OR CAST(g.genre AS BINARY) NOT IN ('M','F'));
SET @valid59=(@missing59=0 AND @bad59=0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)=@n59
 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_genres WHERE accepte_m+accepte_f NOT IN (1,2)));
SET @ok59=(@ok59 AND @valid59);
SET @diff59=NULL;
SELECT COUNT(*) INTO @diff59 FROM `BASE_TQG`.irl32_sens s JOIN `BASE_TQG`.irl32_v_genres z ON z.sens_id=s.id
 WHERE NOT(s.genre <=> CASE WHEN z.accepte_m=1 AND z.accepte_f=1 THEN NULL WHEN z.accepte_m=1 THEN 0 ELSE 1 END);
SET @ok59=(@ok59 AND @diff59=0);
SET @cmd59=IF(@ok59=1,'CREATE OR REPLACE SQL SECURITY INVOKER VIEW `BASE_TQG`.irl32_v_carte AS SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,  (s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f,  s.definition,i.fichier AS image_ref,i.texte_alt,g.api,a.fichier AS audio_ref FROM `BASE_TQG`.irl32_carte u JOIN `BASE_TQG`.irl32_image i ON i.id=u.image_id JOIN `BASE_TQG`.irl32_sens s ON s.id=u.sens_id  JOIN `BASE_TQG`.irl32_graphie g ON g.id=s.graphie_id LEFT JOIN `BASE_TQG`.irl32_audio a ON a.id=s.audio_id WHERE LENGTH(TRIM(i.fichier))>0 AND EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_exemple x WHERE x.carte_id=u.id)  AND (s.genre IS NULL OR s.genre IN (0,1))','SELECT 0 AS operation_bloquee');
PREPARE action59 FROM @cmd59;
EXECUTE action59;
DEALLOCATE PREPARE action59;
SET @ok59=0, @n59=NULL, @j59=NULL, @c59=NULL, @x59=NULL;
SELECT (SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple)
 INTO @n59,@c59,@j59,@x59;
SET @ok59=(@@SESSION.foreign_key_checks=1 AND @n59=212 AND @c59=430 AND @j59=282 AND @x59=597
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image)=144);
SET @valid59=0, @missing59=NULL, @bad59=NULL;
SET @missing59=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens s LEFT JOIN `BASE_TQG`.irl32_sens_genre g ON g.sens_id=s.id WHERE g.sens_id IS NULL);
SET @bad59=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens_genre g LEFT JOIN `BASE_TQG`.irl32_sens s ON s.id=g.sens_id
 WHERE s.id IS NULL OR g.genre IS NULL OR CAST(g.genre AS BINARY) NOT IN ('M','F'));
SET @valid59=(@missing59=0 AND @bad59=0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)=@n59
 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_genres WHERE accepte_m+accepte_f NOT IN (1,2)));
SET @ok59=(@ok59 AND @valid59);
SET @diff59=NULL;
SELECT COUNT(*) INTO @diff59 FROM `BASE_TQG`.irl32_sens s JOIN `BASE_TQG`.irl32_v_genres z ON z.sens_id=s.id
 WHERE NOT(s.genre <=> CASE WHEN z.accepte_m=1 AND z.accepte_f=1 THEN NULL WHEN z.accepte_m=1 THEN 0 ELSE 1 END);
SET @ok59=(@ok59 AND @diff59=0);
SET @stats59=0;
SELECT COUNT(CASE WHEN genre=0 THEN 1 END),COUNT(CASE WHEN genre=1 THEN 1 END),COUNT(*)-COUNT(genre)
 INTO @m59,@f59,@mf59 FROM `BASE_TQG`.irl32_sens;
SET @stats59=(@m59+@f59+@mf59=@n59 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_carte c JOIN `BASE_TQG`.irl32_sens s ON s.id=c.sens_id
 WHERE NOT(c.accepte_m <=> (s.genre IS NULL OR s.genre=0)) OR NOT(c.accepte_f <=> (s.genre IS NULL OR s.genre=1))));
SET @ok59=(@ok59 AND @stats59);
SELECT @diff59 ecarts;
SELECT @ok59 conforme,@n59 sens,@m59 masculins,@f59 feminins,@mf59 doubles,@c59 cartes,@j59 jouables,@x59 exemples;
