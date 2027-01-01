SET @ok60=0;
SELECT COUNT(*),COUNT(CASE WHEN NOT REGEXP_LIKE(x.phrase,'[^[:space:]]') THEN 1 END),COUNT(CASE WHEN c.id IS NULL THEN 1 END)
INTO @n60,@b60,@o60 FROM `BASE_TQG`.irl32_exemple x LEFT JOIN `BASE_TQG`.irl32_carte c ON c.id=x.carte_id;
SET @c60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @ok60=(@@SESSION.foreign_key_checks=1 AND @n60=597 AND @b60=0 AND @o60=0 AND @c60=430 AND @j60=282);
SET @cmd60=IF(@ok60=1,'ALTER TABLE `BASE_TQG`.irl32_exemple DROP FOREIGN KEY irl32_exemple_ibfk_1, ADD CONSTRAINT fk_exemple_carte FOREIGN KEY (carte_id) REFERENCES `BASE_TQG`.irl32_carte(id)','SELECT 0 AS operation_bloquee');
PREPARE action60 FROM @cmd60;
EXECUTE action60;
DEALLOCATE PREPARE action60;
SHOW CREATE TABLE `BASE_TQG`.irl32_exemple;
SELECT @ok60 pret,@n60 exemples,@b60 blancs,@o60 orphelins,@c60 cartes,(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables;
