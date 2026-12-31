SELECT COUNT(*) INTO @ancien FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND COLUMN_NAME='usage_id' AND TABLE_NAME IN ('irl32_exemple','irl32_v_carte','irl32_v_exemple');
SELECT COUNT(*) INTO @nouveau FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND COLUMN_NAME='carte_id' AND TABLE_NAME IN ('irl32_exemple','irl32_v_carte','irl32_v_exemple');
SELECT COUNT(*) INTO @fk FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_exemple' AND COLUMN_NAME='carte_id' AND REFERENCED_TABLE_NAME='irl32_carte' AND REFERENCED_COLUMN_NAME='id';
SELECT COUNT(*),COUNT(*)-COUNT(c.id) INTO @ex,@orp FROM irl32_exemple x LEFT JOIN irl32_carte c ON c.id=x.carte_id;
SELECT COUNT(*) INTO @cartes FROM irl32_carte;
SELECT COUNT(*) INTO @jeu FROM irl32_v_carte;
SELECT COUNT(*) INTO @sel FROM irl32_v_selection;
SELECT (@@foreign_key_checks=1 AND @ancien=0 AND @nouveau=3 AND @fk=1 AND @ex=597 AND @orp=0 AND @cartes=430 AND @jeu=282 AND @sel=282) valide,@ancien anciens,@nouveau nouveaux,@fk lien,@ex exemples,@orp orphelins,@cartes cartes,@jeu jouables,@sel selections;
