SET @ok58=0, @n58=NULL, @d58=NULL, @j58=NULL, @x58=NULL, @err58=NULL;
SELECT (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM (SELECT etape_id,sens_id FROM `BASE_TQG`.irl32_carte GROUP BY etape_id,sens_id HAVING COUNT(*)>1) d),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte c LEFT JOIN `BASE_TQG`.irl32_etape e ON e.id=c.etape_id LEFT JOIN `BASE_TQG`.irl32_sens s ON s.id=c.sens_id LEFT JOIN `BASE_TQG`.irl32_image i ON i.id=c.image_id WHERE e.id IS NULL OR s.id IS NULL OR (c.image_id IS NOT NULL AND i.id IS NULL))
INTO @n58,@d58,@j58,@x58,@err58;
SET @ok58=(@@SESSION.foreign_key_checks=1 AND @n58=430 AND @d58=0 AND @j58=282 AND @x58=597 AND @err58=0
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image)=144 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_exemple)>0 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)>0);
SET @idx58=0;
SET @idx58=((SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte FORCE INDEX (uq_carte_etape_rang,uq_carte_etape_sens,ix_carte_sens,ix_carte_image))=430);
SET @ok58=(@ok58 AND @idx58);
SELECT @ok58 pret,@n58 cartes,@d58 doublons,@err58 orphelines,@j58 jouables,@x58 exemples;
SHOW FULL TABLES FROM `BASE_TQG` LIKE 'irl32%';
