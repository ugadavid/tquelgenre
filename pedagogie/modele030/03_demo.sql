-- Optionnel. Fichiers image fictifs pour éprouver le modèle uniquement.
SET NAMES utf8mb4;
START TRANSACTION;
INSERT INTO irl_collection VALUES (5001,NULL,'Les mots du jour','P'),(5002,NULL,'Les pièges du genre','P');
INSERT INTO irl_etape(id,parcours_id,rang,titre) VALUES
 (51,5001,1,'Les préparatifs'),(52,5001,2,'La sortie'),
 (53,5002,1,'Même mot, autre genre'),(54,5002,2,'Pile ou face, tu gagnes !');
INSERT INTO irl_graphie VALUES (1,'voile'),(2,'après-midi');
INSERT INTO irl_prononciation VALUES (1,1,'vwal',NULL);
INSERT INTO irl_sens(id,graphie_id,libelle,image_ref,texte_alt,prononciation_id) VALUES
 (1,1,'Tissu','tissu.webp','Mariée avec un tissu sur la tête',1),
 (2,1,'Navigation','bateau.webp','Toile tendue sur le mât',1),
 (3,2,'Entre midi et le soir','apres-midi.webp','Horloge indiquant quinze heures',NULL);
INSERT INTO irl_sens_genre VALUES (1,'M'),(2,'F'),(3,'M'),(3,'F');
INSERT INTO irl_usage(id,etape_id,rang,sens_id) VALUES (10,51,1,1),(20,52,1,2),(30,51,2,3),(31,52,2,3);
INSERT INTO irl_exemple VALUES
 (10,1,'Elle ajuste son voile de mariée.','M'),
 (20,1,'On hisse la voile !','F'),
 (30,1,'On a tout un après-midi pour se préparer.','M'),
 (31,1,'Quelle belle après-midi sur le lac !','F');
INSERT INTO irl_regle_etape(id,etape_id,groupe,critere) VALUES
 (1,53,1,'GENRES_DISTINCTS'),(2,54,1,'DOUBLE_GENRE');
COMMIT;
