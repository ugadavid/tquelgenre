SHOW CREATE TABLE `BASE_TQG`.irl32_exemple;
SELECT (fk_actives=1 AND exemples=597 AND orphelins=0 AND cartes=430 AND jouables=282 AND selections=282 AND exemples_visibles>0) AS valide, fk_actives, exemples, orphelins, cartes, jouables, selections
FROM (SELECT @@SESSION.foreign_key_checks AS fk_actives,
 COUNT(*) AS exemples, COUNT(*)-COUNT(c.id) AS orphelins,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte) AS cartes,
 (SELECT COUNT(carte_id) FROM `BASE_TQG`.irl32_v_carte) AS jouables,
 (SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_selection) AS selections,
 (SELECT COUNT(carte_id) FROM `BASE_TQG`.irl32_v_exemple) AS exemples_visibles
 FROM `BASE_TQG`.irl32_exemple x LEFT JOIN `BASE_TQG`.irl32_carte c ON c.id=x.carte_id) AS bilan;
