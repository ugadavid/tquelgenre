SET @ok60=0;
SELECT COUNT(*),COUNT(CASE WHEN NOT REGEXP_LIKE(x.phrase,'[^[:space:]]') THEN 1 END),COUNT(CASE WHEN c.id IS NULL THEN 1 END)
INTO @n60,@b60,@o60 FROM `BASE_TQG`.irl32_exemple x LEFT JOIN `BASE_TQG`.irl32_carte c ON c.id=x.carte_id;
SET @c60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j60=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @ok60=(@@SESSION.foreign_key_checks=1 AND @n60=597 AND @b60=0 AND @o60=0 AND @c60=430 AND @j60=282);
SHOW CREATE TABLE `BASE_TQG`.irl32_exemple;
SHOW FULL TABLES FROM `BASE_TQG` LIKE 'irl32%';
SELECT @ok60 pret,@n60 exemples,@b60 blancs,@o60 orphelins,@c60 cartes,(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables;
