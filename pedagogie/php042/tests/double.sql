UPDATE irl32_graphie SET forme='après-midi' WHERE id=1;
UPDATE irl32_sens SET image_ref='test' WHERE id=1;
INSERT INTO irl32_sens_genre VALUES(1,'M'),(1,'F');
INSERT INTO irl32_collection(id,titre,nature) VALUES(1,'test','P');
INSERT INTO irl32_etape(id,parcours_id,rang,titre) VALUES(1,1,1,'test');
INSERT INTO irl32_usage(id,etape_id,rang,sens_id) VALUES(1,1,1,1);
INSERT INTO irl32_exemple VALUES(1,1,'Une belle après-midi.',NULL);
