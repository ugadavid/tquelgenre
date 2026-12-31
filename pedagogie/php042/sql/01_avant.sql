SELECT DATABASE() AS base_active, COUNT(*) AS exemples, MAX(CHAR_LENGTH(phrase)) AS maximum,
COUNT(genre_illustre) AS annotations_supprimees,
COUNT(CASE WHEN CHAR_LENGTH(phrase)>150 THEN 1 END) AS trop_longs,
(SELECT COUNT(*) FROM irl32_v_carte) AS cartes,
(SELECT COUNT(*) FROM irl32_v_selection) AS selections FROM irl32_exemple;
SELECT usage_id,rang,CHAR_LENGTH(phrase) AS longueur FROM irl32_exemple WHERE CHAR_LENGTH(phrase)>150;
