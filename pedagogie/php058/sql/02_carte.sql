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
SET @cmd58=IF(@ok58=1,'ALTER TABLE `BASE_TQG`.irl32_carte  DROP FOREIGN KEY fk_usage_image, DROP FOREIGN KEY irl32_carte_ibfk_1, DROP FOREIGN KEY irl32_carte_ibfk_2,  RENAME INDEX etape_id TO uq_carte_etape_rang,  RENAME INDEX sens_id TO ix_carte_sens,  RENAME INDEX fk_usage_image TO ix_carte_image,  ADD UNIQUE KEY uq_carte_etape_sens (etape_id,sens_id),  ADD CONSTRAINT fk_carte_etape FOREIGN KEY (etape_id) REFERENCES `BASE_TQG`.irl32_etape(id),  ADD CONSTRAINT fk_carte_sens FOREIGN KEY (sens_id) REFERENCES `BASE_TQG`.irl32_sens(id),  ADD CONSTRAINT fk_carte_image FOREIGN KEY (image_id) REFERENCES `BASE_TQG`.irl32_image(id) ON DELETE RESTRICT','SELECT 0 AS operation_bloquee');
PREPARE changement58 FROM @cmd58;
EXECUTE changement58;
DEALLOCATE PREPARE changement58;
SHOW CREATE TABLE `BASE_TQG`.irl32_carte;
