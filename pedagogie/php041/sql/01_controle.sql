SELECT 'irl32_besoin' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_besoin
UNION ALL
SELECT 'irl32_collection' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_collection
UNION ALL
SELECT 'irl32_etape' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_etape
UNION ALL
SELECT 'irl32_graphie' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_graphie
UNION ALL
SELECT 'irl32_prononciation' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_prononciation
UNION ALL
SELECT 'irl32_regle_etape' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_regle_etape
UNION ALL
SELECT 'irl32_sens' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_sens
UNION ALL
SELECT 'irl32_usage' AS objet, COUNT(*) AS lignes, MIN(id) AS mini, MAX(id) AS maxi, 2147483647-GREATEST(COALESCE(MAX(id),0),0) AS marge, COUNT(CASE WHEN id<=0 THEN 1 END) AS non_positifs FROM irl32_usage;
SELECT @@SESSION.foreign_key_checks AS fk_actives, COUNT(*) AS contraintes_fk FROM information_schema.REFERENTIAL_CONSTRAINTS WHERE CONSTRAINT_SCHEMA=DATABASE() AND (LEFT(TABLE_NAME,6)='irl32_' OR TABLE_NAME='irl38a_media');
