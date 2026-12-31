SET NAMES utf8mb4;
SET @liste='[[1, "plan", "M", "Dessin qui montre la disposition des pièces ou des équipements."], [2, "mètre ruban", "M", "Ruban gradué qui sert à prendre des mesures."], [3, "largeur", "F", "Distance d’un côté à l’autre."], [4, "profondeur", "F", "Distance entre le devant et le fond."], [5, "hauteur", "F", "Distance entre le bas et le haut."], [6, "angle", "M", "Coin formé par la rencontre de deux côtés."], [7, "budget", "M", "Somme prévue pour une dépense ou un projet."], [8, "commande", "F", "Ensemble de produits demandés à un vendeur."], [9, "livraison", "F", "Transport d’une commande jusqu’à son destinataire."], [10, "matériau", "M", "Matière utilisée pour fabriquer ou construire quelque chose."], [11, "tournevis", "M", "Outil qui sert à serrer ou à desserrer une vis."], [12, "pince", "F", "Outil à deux branches qui sert à saisir ou à retirer un objet."], [13, "bâche", "F", "Grande toile qui protège une surface pendant les travaux."], [14, "escabeau", "M", "Petit escalier pliant qui permet de travailler en hauteur."], [15, "prise", "F", "Dispositif sur lequel on branche un appareil électrique."], [16, "interrupteur", "M", "Bouton qui permet d’allumer ou d’éteindre la lumière."], [17, "câble", "M", "Fil ou ensemble de fils protégés qui transportent le courant."], [18, "disjoncteur", "M", "Appareil qui coupe le courant en cas de problème électrique."], [19, "hotte", "F", "Appareil qui aspire les vapeurs au-dessus de la zone de cuisson."], [20, "éclairage", "M", "Ensemble des sources de lumière d’un lieu."], [21, "plan de travail", "M", "Surface sur laquelle on prépare les aliments."], [22, "charnière", "F", "Pièce articulée qui permet à une porte de pivoter."], [23, "vis", "F", "Petite pièce filetée qui permet de fixer des éléments ensemble."], [24, "perceuse", "F", "Outil qui sert à faire des trous."], [25, "niveau à bulle", "M", "Outil qui utilise une bulle pour vérifier si une surface est droite."], [26, "carrelage", "M", "Revêtement composé de carreaux."], [27, "crédence", "F", "Revêtement qui protège le mur au-dessus du plan de travail."], [28, "étagère", "F", "Planche horizontale sur laquelle on range des objets."], [29, "peinture", "F", "Produit coloré qu’on applique sur une surface."], [30, "diamètre", "M", "Distance entre deux points opposés d’un cercle en passant par son centre."], [31, "bonde", "F", "Pièce qui permet d’évacuer ou de retenir l’eau dans un évier."], [32, "mitigeur", "M", "Robinet qui mélange l’eau chaude et l’eau froide."], [33, "finition", "F", "Aspect final d’un travail après les dernières retouches."], [34, "poignée", "F", "Partie qu’on saisit pour ouvrir une porte ou un tiroir."], [35, "tiroir", "M", "Compartiment qui coulisse dans un meuble."], [36, "appartement", "M", "Logement situé dans un immeuble."], [37, "loyer", "M", "Somme versée régulièrement pour occuper un logement."], [38, "charge", "F", "Dépense liée au logement qui peut s’ajouter au loyer."], [39, "garant", "M", "Personne qui s’engage à payer si le locataire ne le fait pas."], [40, "bail", "M", "Contrat de location d’un logement."], [41, "dépôt de garantie", "M", "Somme versée au début d’une location pour couvrir d’éventuels frais à la fin."], [42, "clé", "F", "Petit objet qui sert à ouvrir ou à fermer la serrure du logement."], [43, "état des lieux", "M", "Document qui décrit l’état du logement à l’arrivée ou au départ."], [44, "carton", "M", "Boîte en carton utilisée pour transporter des affaires."], [45, "camion", "M", "Grand véhicule qui transporte les meubles et les cartons."], [46, "ascenseur", "M", "Cabine qui permet de passer d’un étage à un autre."], [47, "abonnement", "M", "Contrat qui donne accès à un service pour une durée donnée."], [48, "matelas", "M", "Partie souple du lit sur laquelle on dort."], [49, "voisin", "M", "Personne qui habite à proximité."], [50, "restaurant", "M", "Établissement où l’on sert des repas."], [51, "local", "M", "Espace destiné à accueillir une activité professionnelle."], [52, "plonge", "F", "Espace de la cuisine où l’on lave la vaisselle."], [53, "fournisseur", "M", "Personne ou entreprise qui livre des produits au restaurant."], [54, "chambre froide", "F", "Pièce réfrigérée où l’on conserve les aliments."], [55, "stock", "M", "Quantité de produits disponibles en réserve."], [56, "carte", "F", "Liste des plats et des boissons proposés par le restaurant."], [57, "menu", "M", "Formule qui réunit plusieurs plats pour un prix fixé."], [58, "entrée", "F", "Premier plat servi avant le plat principal."], [59, "plat", "M", "Préparation culinaire servie au cours du repas."], [60, "dessert", "M", "Préparation généralement sucrée servie à la fin du repas."], [61, "allergène", "M", "Substance susceptible de provoquer une réaction allergique."], [62, "prix", "M", "Somme à payer pour un produit ou un repas."], [63, "équipe", "F", "Groupe de personnes qui travaillent ensemble."], [64, "cuisinier", "M", "Personne qui prépare les plats en cuisine."], [65, "serveuse", "F", "Personne qui prend les commandes et sert les clients à table."], [66, "service", "M", "Période pendant laquelle le restaurant accueille et sert ses clients."], [67, "tablier", "M", "Vêtement qui protège les habits pendant le travail."], [68, "planning", "M", "Tableau qui répartit les horaires de travail."], [69, "pause", "F", "Moment où l’on interrompt le travail pour se reposer."], [70, "salle", "F", "Pièce du restaurant où les clients prennent leur repas."], [71, "réservation", "F", "Demande faite à l’avance pour qu’une table soit gardée."], [72, "table", "F", "Meuble sur lequel on sert le repas."], [73, "chaise", "F", "Siège à dossier pour une personne."], [74, "client", "M", "Personne qui vient prendre un repas au restaurant."], [75, "terrasse", "F", "Espace extérieur où le restaurant installe des tables."], [76, "addition", "F", "Note qui indique le montant du repas à régler."], [77, "caisse", "F", "Poste où sont enregistrés les paiements des clients."]]';
START TRANSACTION;
SET @valide=(@@foreign_key_checks=1
AND (SELECT COUNT(*) FROM irl32_besoin)=77 AND (SELECT COUNT(*) FROM irl32_besoin_genre)=77
AND (SELECT COUNT(*) FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY))=77
AND (SELECT COUNT(*) FROM irl32_exemple)=597
AND (SELECT COUNT(*) FROM irl32_image)=144
AND (SELECT COUNT(*) FROM irl32_audio)=1);
SET @fk=(SELECT CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_usage' AND COLUMN_NAME='besoin_id' AND REFERENCED_TABLE_NAME='irl32_besoin');
SET @valide=(@valide AND @fk IS NOT NULL AND NOT EXISTS(SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_carte')
AND NOT EXISTS(SELECT 1 FROM information_schema.TABLE_CONSTRAINTS WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_usage' AND CONSTRAINT_TYPE='CHECK'));
SET @pret=(@valide AND (SELECT COUNT(*) FROM irl32_v_carte)=282 AND (SELECT COUNT(*) FROM irl32_v_selection)=282
AND (SELECT COUNT(*) FROM irl32_graphie)=134 AND (SELECT COUNT(*) FROM irl32_sens)=135
AND (SELECT COUNT(*) FROM irl32_usage)=430
AND (SELECT COUNT(*) FROM irl32_usage WHERE sens_id IS NOT NULL AND besoin_id IS NULL AND image_id IS NOT NULL)=282
AND (SELECT COUNT(*) FROM irl32_usage WHERE besoin_id IS NOT NULL AND sens_id IS NULL AND image_id IS NULL)=148
AND (SELECT COUNT(DISTINCT besoin_id) FROM irl32_usage)=77
AND (SELECT COUNT(*) FROM irl32_besoin b JOIN irl32_graphie g ON g.forme=b.forme)=1
AND EXISTS(SELECT 1 FROM irl32_graphie WHERE forme='clé')
AND NOT EXISTS(SELECT 1 FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi));
SET @liens=(SELECT JSON_OBJECTAGG(id,besoin_id) FROM irl32_usage WHERE besoin_id IS NOT NULL);
INSERT INTO irl32_graphie(forme) SELECT b.forme FROM irl32_besoin b LEFT JOIN irl32_graphie g ON g.forme=b.forme WHERE @pret AND g.id IS NULL ORDER BY b.id;
INSERT INTO irl32_sens(graphie_id,definition,relecture,favori,note,audio_id)
SELECT g.id,p.defi,1,0,NULL,NULL FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p JOIN irl32_graphie g ON g.forme=p.forme WHERE @pret ORDER BY p.id;
INSERT INTO irl32_sens_genre(sens_id,genre) SELECT s.id,p.genre FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi WHERE @pret;
UPDATE irl32_usage u JOIN (SELECT p.id,s.id AS sid FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi
JOIN irl32_sens_genre sg ON sg.sens_id=s.id AND CAST(sg.genre AS BINARY)=CAST(p.genre AS BINARY) AND s.relecture=1) m ON m.id=u.besoin_id
SET u.sens_id=m.sid,u.besoin_id=NULL WHERE @pret AND u.sens_id IS NULL;
SET @ok=(@valide AND (SELECT COUNT(*) FROM irl32_graphie)=210 AND (SELECT COUNT(*) FROM irl32_sens)=212
AND (SELECT COUNT(*) FROM irl32_usage)=430 AND (SELECT COUNT(sens_id) FROM irl32_usage)=430
AND (SELECT COUNT(*) FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi
JOIN irl32_sens_genre sg ON sg.sens_id=s.id AND CAST(sg.genre AS BINARY)=CAST(p.genre AS BINARY) AND s.relecture=1)=77
AND (SELECT COUNT(*) FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi
JOIN irl32_sens_genre sg ON sg.sens_id=s.id AND CAST(sg.genre AS BINARY)=CAST(p.genre AS BINARY) AND s.relecture=1 JOIN irl32_usage u ON u.sens_id=s.id WHERE u.image_id IS NULL)=148
AND (SELECT COUNT(DISTINCT p.id) FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi
JOIN irl32_sens_genre sg ON sg.sens_id=s.id AND CAST(sg.genre AS BINARY)=CAST(p.genre AS BINARY) AND s.relecture=1 JOIN irl32_usage u ON u.sens_id=s.id)=77);

SET @ok=(@ok AND @pret AND (SELECT COUNT(*) FROM irl32_v_carte)=282 AND (SELECT COUNT(*) FROM irl32_v_selection)=282 AND (SELECT COUNT(*) FROM JSON_TABLE(@liste,'$[*]' COLUMNS (id INT PATH '$[0]',forme VARCHAR(40) COLLATE utf8mb4_0900_as_ci PATH '$[1]',genre CHAR(1) PATH '$[2]',defi VARCHAR(150) COLLATE utf8mb4_0900_ai_ci PATH '$[3]')) p
JOIN irl32_besoin b ON b.id=p.id AND CAST(b.forme AS BINARY)=CAST(p.forme AS BINARY)
JOIN irl32_besoin_genre bg ON bg.besoin_id=b.id AND CAST(bg.genre AS BINARY)=CAST(p.genre AS BINARY)
JOIN irl32_graphie g ON g.forme=p.forme
JOIN irl32_sens s ON s.graphie_id=g.id AND s.definition=p.defi
JOIN irl32_sens_genre sg ON sg.sens_id=s.id AND CAST(sg.genre AS BINARY)=CAST(p.genre AS BINARY) AND s.relecture=1 JOIN irl32_usage u ON u.sens_id=s.id WHERE p.id=JSON_EXTRACT(@liens,CONCAT('$."',u.id,'"')))=148);
SET @cmd=IF(@ok,'COMMIT','ROLLBACK');
PREPARE stmt FROM @cmd;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
SELECT @ok conversion,(SELECT COUNT(*) FROM irl32_graphie) graphies,(SELECT COUNT(*) FROM irl32_sens) sens,(SELECT COUNT(besoin_id) FROM irl32_usage) restants;
