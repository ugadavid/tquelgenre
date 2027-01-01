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
SET @cmd59=IF(@ok59=1,'ALTER TABLE `BASE_TQG`.irl32_sens ADD COLUMN genre TINYINT NULL DEFAULT 2','SELECT 0 AS operation_bloquee');
PREPARE action59 FROM @cmd59;
EXECUTE action59;
DEALLOCATE PREPARE action59;
SET @cmd59=IF(@ok59=1,'UPDATE `BASE_TQG`.irl32_sens s JOIN `BASE_TQG`.irl32_v_genres z ON z.sens_id=s.id SET s.genre=CASE WHEN z.accepte_m=1 AND z.accepte_f=1 THEN NULL WHEN z.accepte_m=1 THEN 0 ELSE 1 END WHERE s.genre=2','SELECT 0 AS operation_bloquee');
PREPARE action59 FROM @cmd59;
EXECUTE action59;
DEALLOCATE PREPARE action59;
SET @cmd59=IF(@ok59=1,'ALTER TABLE `BASE_TQG`.irl32_sens ADD CONSTRAINT ck_sens_genre CHECK (genre IS NULL OR genre IN (0,1))','SELECT 0 AS operation_bloquee');
PREPARE action59 FROM @cmd59;
EXECUTE action59;
DEALLOCATE PREPARE action59;
SHOW CREATE TABLE `BASE_TQG`.irl32_sens;
