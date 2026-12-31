INSERT INTO tests SELECT @ok55=1;
INSERT INTO tests SELECT COUNT(*)=144 FROM images55 a JOIN irl32_image b ON b.id=a.id AND CAST(a.fichier AS BINARY)=CAST(b.fichier AS BINARY);
INSERT INTO tests SELECT COUNT(*)=430 FROM cartes55 a JOIN irl32_carte b ON b.id=a.id AND b.image_id<=>a.image_id;
INSERT INTO tests SELECT COUNT(*)=305 FROM collections55 a JOIN irl32_collection b ON b.id=a.id AND (b.groupe_id<=>a.groupe_id) AND (b.rang<=>a.rang) AND CAST(a.titre AS BINARY)=CAST(b.titre AS BINARY);
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_collection' AND COLUMN_NAME='code_atlas';
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_collection' AND INDEX_NAME='code_atlas';
