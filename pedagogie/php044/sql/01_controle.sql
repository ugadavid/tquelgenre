SELECT DATABASE() AS base_active, COUNT(*) AS sens,
COUNT(NULLIF(TRIM(pluriel),'')) AS pluriels_renseignes,
(SELECT COUNT(*) FROM irl38a_media WHERE cible LIKE 'pluriel-%') AS sons_pluriels,
(SELECT COUNT(*) FROM irl32_v_carte) AS cartes FROM irl32_sens;
SELECT id,pluriel FROM irl32_sens WHERE NULLIF(TRIM(pluriel),'') IS NOT NULL;
