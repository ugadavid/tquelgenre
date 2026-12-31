SHOW COLUMNS FROM irl32_exemple;
SELECT DATABASE() AS base_active,COUNT(*) AS exemples, MAX(CHAR_LENGTH(phrase)) AS maximum,
(SELECT COUNT(*) FROM irl32_v_exemple) AS exemples_avec_sens,
(SELECT COUNT(*) FROM irl32_v_carte) AS cartes,
(SELECT COUNT(*) FROM irl32_v_selection) AS selections FROM irl32_exemple;
