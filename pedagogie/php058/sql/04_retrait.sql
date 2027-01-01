-- Après FTP et diagnostic 13/13, passer uniquement le verrou suivant à 1.
SET @ftp58=0;
SET @ok58=0, @n58=NULL, @d58=NULL, @j58=NULL, @x58=NULL, @err58=NULL;
SELECT (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM (SELECT etape_id,sens_id FROM `BASE_TQG`.irl32_carte GROUP BY etape_id,sens_id HAVING COUNT(*)>1) d),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte c LEFT JOIN `BASE_TQG`.irl32_etape e ON e.id=c.etape_id LEFT JOIN `BASE_TQG`.irl32_sens s ON s.id=c.sens_id LEFT JOIN `BASE_TQG`.irl32_image i ON i.id=c.image_id WHERE e.id IS NULL OR s.id IS NULL OR (c.image_id IS NOT NULL AND i.id IS NULL))
INTO @n58,@d58,@j58,@x58,@err58;
SET @ok58=(@@SESSION.foreign_key_checks=1 AND @n58=430 AND @d58=0 AND @j58=282 AND @x58=597 AND @err58=0
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image)=144 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_exemple)>0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)>0);
SET @match58=0;
SET @match58=((SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection)=282
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection s JOIN `BASE_TQG`.irl32_v_carte c ON c.etape_id=s.etape_id AND c.sens_id=s.sens_id WHERE s.manuel=1)=282
 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_carte c LEFT JOIN `BASE_TQG`.irl32_v_selection s ON s.etape_id=c.etape_id AND s.sens_id=c.sens_id WHERE s.sens_id IS NULL)
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_jouable)>0);
SET @ok58=(@ok58 AND @match58);
SET @idx58=0;
SET @idx58=((SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte FORCE INDEX (uq_carte_etape_rang,uq_carte_etape_sens,ix_carte_sens,ix_carte_image))=430);
SET @ok58=(@ok58 AND @idx58);
SET @ok58=(@ok58 AND @ftp58=1);
SET @cmd58=IF(@ok58=1,'DROP VIEW `BASE_TQG`.irl32_v_jouable, `BASE_TQG`.irl32_v_selection','SELECT 0 AS operation_bloquee');
PREPARE changement58 FROM @cmd58;
EXECUTE changement58;
DEALLOCATE PREPARE changement58;
