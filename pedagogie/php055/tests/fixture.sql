UPDATE irl32_collection SET code_atlas=INSERT(LPAD(id,4,'0'),3,0,'.') WHERE id<=300;
CREATE TABLE images55 AS SELECT * FROM irl32_image;
CREATE TABLE cartes55 AS SELECT * FROM irl32_carte;
CREATE TABLE collections55 AS SELECT * FROM irl32_collection;
UPDATE irl32_collection SET code_atlas='99.99' WHERE id=2;
