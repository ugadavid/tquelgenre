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
SELECT COUNT(CASE WHEN accepte_m=1 AND accepte_f=0 THEN 1 END) masculins,
 COUNT(CASE WHEN accepte_m=0 AND accepte_f=1 THEN 1 END) feminins,
 COUNT(CASE WHEN accepte_m=1 AND accepte_f=1 THEN 1 END) doubles FROM `BASE_TQG`.irl32_v_genres;
SELECT @ok59 pret,@n59 sens,@missing59 sans_genre,@bad59 invalides,@c59 cartes,@j59 jouables,@x59 exemples;
