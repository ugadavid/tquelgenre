SELECT TABLE_NAME,COLUMN_NAME,COLUMN_TYPE,COLLATION_NAME FROM information_schema.columns WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('irl32_graphie','irl32_besoin') AND COLUMN_NAME IN ('forme','api');
SELECT (SELECT COUNT(*) FROM irl32_graphie) graphies,(SELECT COUNT(api) FROM irl32_graphie) api_copiees,
 (SELECT COUNT(*) FROM irl32_prononciation p LEFT JOIN irl32_graphie g ON g.id=p.graphie_id WHERE NOT(CAST(g.api AS BINARY)<=>CAST(p.api AS BINARY)) OR p.audio_ref IS NOT NULL) pertes,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections;
