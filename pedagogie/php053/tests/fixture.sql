INSERT INTO irl32_groupe(id,titre) VALUES(3,'Les artisans');
UPDATE irl32_collection SET groupe_id=3,rang=4-id WHERE id<=3;
CREATE TABLE avant53 AS SELECT id,parcours_id,rang,titre FROM irl32_etape;
