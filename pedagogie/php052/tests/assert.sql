INSERT INTO tests SELECT @ok AND @invalides=0;
INSERT INTO irl32_groupe(titre) VALUES('Cuisine'),('Maison');
UPDATE irl32_collection SET groupe_id=1,rang=1 WHERE id=1;
UPDATE irl32_collection SET groupe_id=2,rang=1 WHERE id=1;
UPDATE irl32_collection SET groupe_id=NULL,rang=NULL WHERE id=1;
DELETE FROM irl32_groupe;
INSERT INTO tests SELECT COUNT(*)=305 FROM irl32_collection WHERE groupe_id IS NULL AND rang IS NULL;
INSERT INTO tests SELECT COUNT(*)=59 FROM irl32_etape;
