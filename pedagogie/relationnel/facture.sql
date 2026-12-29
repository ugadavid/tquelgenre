-- Données fictives de démonstration. Les repères D-* sont propres au test.
BEGIN;
INSERT INTO lex_langue VALUES ('fr','français'),('es','espagnol');
INSERT INTO lex_lexeme(langue,lemme,categorie) VALUES ('fr','facture','nom'),('fr','facturer','verbe'),('fr','devis','nom'),('es','factura','nom');
INSERT INTO lex_forme VALUES (1,1,'facture','sg'),(2,1,'factures','pl'),(3,3,'devis','sg'),(4,3,'devis','pl');
INSERT INTO lex_prononciation VALUES (1,'fak.tyʁ','exemple'),(2,'fak.tyʁ','exemple');
INSERT INTO lex_derivation VALUES (1,2,'famille');
INSERT INTO lex_sens VALUES (1,1,'Document qui indique ce qu’il faut payer.'),(2,1,'Manière dont une œuvre est réalisée.'),(3,3,'Proposition chiffrée.'),(4,4,'Documento comercial.');
INSERT INTO lex_genre(id,sens,genre,statut) VALUES (1,1,'F','usuel'),(2,2,'F','usuel'),(3,3,'M','usuel'),(4,4,'F','usuel');
INSERT INTO lex_relation_sens VALUES (1,4,'traduction','Sens commercial, féminin commun.'),(1,3,'contraste','Avant et après la prestation.');
INSERT INTO ped_univers VALUES (13,'Maison'),(4,'Santé'),(18,'Voyages');
INSERT INTO ped_situation VALUES ('13.06','Fuite'),('D-dent','Dentiste'),('D-hotel','Hôtel');
INSERT INTO ped_classement VALUES (13,'13.06'),(4,'D-dent'),(18,'D-hotel');
INSERT INTO ped_scenario VALUES (1,'À la réception de la note'),(2,'Demande de prise en charge'),(3,'Réservation');
INSERT INTO ped_action VALUES (1,'Contester un doublon'),(2,'Demander un document');
INSERT INTO ped_etape VALUES (1,'13.06',1,1,'téléphone','plombier','courant'),(2,'D-dent',2,2,'oral','dentiste','courant'),(3,'D-hotel',3,2,'courriel','réception','courant');
INSERT INTO ped_usage VALUES (1,1,1,1,'Repérer le déplacement facturé deux fois'),(2,2,1,1,'Justifier la dépense'),(3,3,1,3,'Anticiper le justificatif professionnel'),(4,1,3,2,'Comparer les prix');
INSERT INTO media_ressource VALUES (1,'exemple'),(2,'exemple'),(3,'exemple'),(4,'exemple'),(5,'exemple');
INSERT INTO editorial_version SELECT id,id,1,'démonstration','TQG',CASE WHEN id=5 THEN 'brouillon' ELSE 'valide' END FROM media_ressource;
INSERT INTO media_texte VALUES (1,'J’ai reçu une facture.'),(2,'La facture est détaillée.'),(3,'Una factura, une facture.'),(4,'La facture du plombier, la factura del fontanero.'),(5,'Proposition à relire.');
INSERT INTO media_portee VALUES (1,1,NULL,NULL),(2,1,1,NULL),(3,1,NULL,'es'),(4,1,1,'es'),(5,1,2,'es');
INSERT INTO ped_activite VALUES (1,'glissé'),(2,'production orale');
INSERT INTO ped_competence VALUES (1,'identifier le genre'),(2,'produire un accord');
INSERT INTO ped_carte VALUES
 (1,'13.06-09A',1,1,1,1,'Document qui indique ce qu’il faut payer.'),
 (2,'D-dent',1,1,2,1,'Document détaillant les soins facturés.'),
 (3,'D-hotel',1,1,3,1,'Document détaillant le prix du séjour.'),
 (4,'D-art',1,2,NULL,1,'Manière dont ce violon est fabriqué.'),
 (5,'D-devis',1,3,4,3,'Prix proposé avant travaux.');
INSERT INTO ped_reponse VALUES (1,1,1),(2,1,1),(3,1,1),(4,2,2),(5,3,3);
INSERT INTO learn_personne VALUES (1),(2);
INSERT INTO learn_langue VALUES (1,'es');
INSERT INTO learn_session VALUES (1,1,'integral'),(2,2,'decouverte'),(3,1,'mixte');
INSERT INTO learn_tentative VALUES
 (1,1,1,1,1,'2026-01-01T10:00:00Z','M','incorrect',0,1840,'integral'),
 (2,1,1,1,1,'2026-01-01T10:01:00Z','F','correct',1,1500,'integral'),
 (3,1,1,1,1,'2026-01-03T10:00:00Z','F','correct',0,1200,'integral'),
 (4,1,1,2,2,'2026-01-03T10:02:00Z','ça coûte cher','inobservable',0,NULL,'integral');
INSERT INTO learn_exposition VALUES (1,2,'apres'),(2,4,'avant');
INSERT INTO lex_emploi VALUES (1,1,1),(2,1,2),(3,3,3);
INSERT INTO ped_relecture SELECT id,'binaire','Sens précisé dans la consigne de démonstration' FROM ped_carte;
COMMIT;
