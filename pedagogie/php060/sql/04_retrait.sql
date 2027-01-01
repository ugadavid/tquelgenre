SET @ok60=0;
SELECT COUNT(*),COUNT(CASE WHEN NOT REGEXP_LIKE(x.phrase,'[^[:space:]]') THEN 1 END),COUNT(CASE WHEN c.id IS NULL THEN 1 END)
INTO @n60,@b60,@o60 FROM `BASE_TQG`.irl32_exemple x LEFT JOIN `BASE_TQG`.irl32_carte c ON c.id=x.carte_id;
SET @c60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @ok60=(@@SESSION.foreign_key_checks=1 AND @n60=597 AND @b60=0 AND @o60=0 AND @c60=430 AND @j60=282);
SET @ftp60=0;
SET @ok60=(@ok60 AND @ftp60=1);
SET @cmd60=IF(@ok60=1,'CREATE OR REPLACE SQL SECURITY INVOKER VIEW `BASE_TQG`.irl32_v_carte AS SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,  (s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f,  s.definition,i.fichier AS image_ref,i.texte_alt,g.api,a.fichier AS audio_ref FROM `BASE_TQG`.irl32_carte u JOIN `BASE_TQG`.irl32_image i ON i.id=u.image_id JOIN `BASE_TQG`.irl32_sens s ON s.id=u.sens_id  JOIN `BASE_TQG`.irl32_graphie g ON g.id=s.graphie_id LEFT JOIN `BASE_TQG`.irl32_audio a ON a.id=s.audio_id WHERE LENGTH(TRIM(i.fichier))>0 AND EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_exemple x WHERE x.carte_id=u.id)  AND (s.genre IS NULL OR s.genre IN (0,1))','SELECT 0 AS operation_bloquee');
PREPARE action60 FROM @cmd60;
EXECUTE action60;
DEALLOCATE PREPARE action60;
SET @ok60=(@ok60 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte)=282);
SET @cmd60=IF(@ok60=1,'DROP VIEW `BASE_TQG`.irl32_v_exemple','SELECT 0 AS operation_bloquee');
PREPARE action60 FROM @cmd60;
EXECUTE action60;
DEALLOCATE PREPARE action60;
SELECT @ok60 pret,@n60 exemples,@b60 blancs,@o60 orphelins,@c60 cartes,(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables;
