SET @ok59=0, @n59=NULL, @j59=NULL, @c59=NULL, @x59=NULL;
SELECT (SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple)
 INTO @n59,@c59,@j59,@x59;
SET @ok59=(@@SESSION.foreign_key_checks=1 AND @n59=212 AND @c59=430 AND @j59=282 AND @x59=597
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_image)=144);
SET @stats59=0;
SELECT COUNT(CASE WHEN genre=0 THEN 1 END),COUNT(CASE WHEN genre=1 THEN 1 END),COUNT(*)-COUNT(genre)
 INTO @m59,@f59,@mf59 FROM `BASE_TQG`.irl32_sens;
SET @stats59=(@m59+@f59+@mf59=@n59 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_v_carte c JOIN `BASE_TQG`.irl32_sens s ON s.id=c.sens_id
 WHERE NOT(c.accepte_m <=> (s.genre IS NULL OR s.genre=0)) OR NOT(c.accepte_f <=> (s.genre IS NULL OR s.genre=1))));
SET @ok59=(@ok59 AND @stats59);
SELECT @ok59 conforme,@n59 sens,@m59 masculins,@f59 feminins,@mf59 doubles,@c59 cartes,@j59 jouables,@x59 exemples;
SHOW FULL TABLES FROM `BASE_TQG` LIKE 'irl32%';
