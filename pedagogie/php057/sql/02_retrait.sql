SET @pret57=0, @ex57=NULL, @cartes57=NULL, @jeu57=NULL, @sel57=NULL, @phrases57=NULL;
SELECT
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_exclusion_etape),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection WHERE manuel=1),
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple)
INTO @ex57,@cartes57,@jeu57,@sel57,@phrases57;
SET @pret57=(@@SESSION.foreign_key_checks=1 AND @ex57=0 AND @cartes57=430 AND @jeu57=282 AND @sel57=282 AND @phrases57=597
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection)=282
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_exemple)>0
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_jouable)>0
 AND (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_genres)>0);
SELECT @pret57 pret,@ex57 exclusions,@cartes57 cartes,@jeu57 jouables,@sel57 selections,@phrases57 exemples;
SET @action57=IF(@pret57=1 AND @@SESSION.foreign_key_checks=1 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_exclusion_etape),
 'DROP TABLE `BASE_TQG`.irl32_exclusion_etape','SELECT 0 AS operation_bloquee');
PREPARE retrait57 FROM @action57;
EXECUTE retrait57;
DEALLOCATE PREPARE retrait57;
