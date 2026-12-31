INSERT INTO tests SELECT @ok=1;
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('irl32_usage','irl32_besoin','irl32_besoin_genre','irl32_v_priorite');
INSERT INTO tests SELECT COUNT(*)=148 FROM irl32_carte c JOIN irl32_sens s ON s.id=c.sens_id JOIN irl32_exemple e ON e.usage_id=c.id WHERE s.relecture=1;
INSERT INTO tests SELECT COUNT(*)=282 FROM irl32_v_carte;
INSERT INTO tests SELECT COUNT(*)=2 FROM irl32_graphie g JOIN irl32_sens s ON g.id=s.graphie_id WHERE g.forme='clé';
INSERT INTO tests SELECT COUNT(*)=1 FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_exemple' AND REFERENCED_TABLE_NAME='irl32_carte';
