INSERT INTO tests SELECT COUNT(*)=1 FROM irl38a_media WHERE cible='phrase-375-1-normal';
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_exemple x JOIN irl32_usage u ON x.usage_id=u.id JOIN irl32_etape e ON e.id=u.etape_id WHERE u.id=375 AND u.rang=375 AND e.rang=52 AND e.id=52 AND e.parcours_id=6005;
INSERT INTO tests SELECT COUNT(*)=430 AND MAX(id)=430 FROM irl32_usage;
INSERT INTO tests SELECT COUNT(*)=59 AND MAX(id)=59 FROM irl32_etape;
INSERT INTO tests SELECT COUNT(*)=305 AND MAX(id)=6005 FROM irl32_collection;
INSERT INTO tests SELECT COUNT(*)=8 FROM information_schema.columns WHERE TABLE_SCHEMA='recette' AND EXTRA='auto_increment' AND COLUMN_NAME='id';
INSERT INTO tests SELECT COUNT(*)>=0 FROM irl32_v_selection;
CREATE TABLE fini(ok INT);
