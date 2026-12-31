INSERT INTO tests SELECT @ok54 AND @mc=64 AND @me=64;
INSERT INTO tests SELECT COUNT(*)=3 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('irl32_groupe','irl32_collection','irl32_etape') AND COLUMN_NAME='titre' AND CHARACTER_MAXIMUM_LENGTH=64 AND IS_NULLABLE='NO';
INSERT INTO tests SELECT COUNT(*)=305 FROM irl32_collection c JOIN avant54c a ON a.id=c.id AND CAST(a.titre AS BINARY)=CAST(c.titre AS BINARY);
INSERT INTO tests SELECT COUNT(*)=59 FROM irl32_etape e JOIN avant54e a ON a.id=e.id AND CAST(a.titre AS BINARY)=CAST(e.titre AS BINARY);
INSERT INTO tests SELECT COUNT(*)=282 FROM irl32_v_selection;
