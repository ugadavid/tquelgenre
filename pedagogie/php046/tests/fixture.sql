UPDATE irl32_sens SET image_ref='images/13.06-01B.webp',audio='temoin.wav' WHERE id=1;
INSERT INTO irl32_etape(id,parcours_id,rang,titre) VALUES(2,1,2,'garage'),(3,1,3,'copie');
INSERT INTO irl32_usage(id,etape_id,rang,sens_id,image_ref) VALUES(2,2,1,1,'images/17.09-04G.webp'),(3,3,1,1,'images/13.06-01B.webp');
INSERT INTO irl32_exemple(usage_id,rang,phrase) VALUES(2,1,'garage'),(3,1,'copie');
