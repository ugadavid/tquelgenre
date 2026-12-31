INSERT INTO tests SELECT @ok53=1;
INSERT INTO tests SELECT COUNT(*)=59 FROM irl32_etape e JOIN avant53 a ON a.id=e.id AND a.parcours_id=e.collection_id AND a.rang=e.rang AND CAST(a.titre AS BINARY)=CAST(e.titre AS BINARY);
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_collection WHERE groupe_id=3 AND rang=4-id;
INSERT INTO tests SELECT COUNT(*)=1 FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_etape' AND COLUMN_NAME='collection_id' AND CONSTRAINT_NAME='fk_etape_collection' AND REFERENCED_TABLE_NAME='irl32_collection' AND REFERENCED_COLUMN_NAME='id';
INSERT INTO tests SELECT COUNT(*)=2 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_etape' AND INDEX_NAME='uq_collection_rang' AND NON_UNIQUE=0;
