-- Recette locale uniquement. Pas de modification durable.
START TRANSACTION;
INSERT INTO irl32_graphie VALUES(99001,'voile'),(99002,'après-midi');
INSERT INTO irl32_sens(id,graphie_id,libelle,image_ref) VALUES
(99001,99001,'Tissu','A'),(99002,99001,'Bateau','B'),(99003,99002,'Temps','C');
INSERT INTO irl32_sens_genre VALUES(99001,'M'),(99002,'F'),(99003,'F'),(99003,'M');
INSERT INTO irl32_etape(id,parcours_id,rang,titre) VALUES
(99000,1306,99000,'Sources'),(99001,1306,99001,'Contraste'),(99002,1306,99002,'Double genre'),(99003,1306,99003,'Garage');
INSERT INTO irl32_usage(id,etape_id,rang,sens_id) VALUES(99001,99000,1,99001),(99002,99000,2,99002),(99003,99000,3,99003);
INSERT INTO irl32_exemple VALUES(99001,1,'Un voile de soie.','M'),(99002,1,'La voile est trouée.','F'),(99003,1,'Un bel après-midi.','M'),(99003,2,'Une belle après-midi.','F');
INSERT INTO irl32_regle_etape VALUES
(99001,99001,1,'GENRES_DISTINCTS',NULL,NULL,NULL),
(99002,99002,1,'DOUBLE_GENRE',NULL,NULL,NULL),
(99003,99003,1,'BRANCHE',NULL,'M03','F17.02');
SELECT COUNT(*)=2 AND SUM(sens_id IN(99001,99002))=2 AS deux_voiles FROM irl32_v_selection WHERE etape_id=99001;
SELECT COUNT(*)=1 AND MAX(accepte_m)=1 AND MAX(accepte_f)=1 AS deux_genres FROM irl32_v_selection JOIN irl32_v_jouable USING(sens_id) WHERE etape_id=99002 AND sens_id=99003;
SELECT COUNT(*)=1 AS une_fuite FROM irl32_v_selection JOIN irl32_v_jouable USING(sens_id) WHERE etape_id=99003 AND forme='fuite';
ROLLBACK;
