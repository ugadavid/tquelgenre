CREATE TABLE `irl32_audio` (
  `id` int NOT NULL,
  `fichier` varchar(64) NOT NULL
) ;
CREATE TABLE `irl32_carte` (
  `id` int NOT NULL,
  `etape_id` int NOT NULL,
  `rang` int NOT NULL,
  `sens_id` int NOT NULL,
  `image_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
CREATE TABLE `irl32_collection` (
  `id` int NOT NULL,
  `titre` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `groupe_id` int DEFAULT NULL,
  `rang` int DEFAULT NULL
) ;
CREATE TABLE `irl32_etape` (
  `id` int NOT NULL,
  `collection_id` int NOT NULL,
  `rang` int NOT NULL,
  `titre` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
CREATE TABLE `irl32_exemple` (
  `carte_id` int NOT NULL,
  `rang` int NOT NULL,
  `phrase` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
CREATE TABLE `irl32_graphie` (
  `id` int NOT NULL,
  `forme` varchar(40) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL,
  `api` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
CREATE TABLE `irl32_groupe` (
  `id` int NOT NULL,
  `titre` varchar(64) NOT NULL
) ;
CREATE TABLE `irl32_image` (
  `id` int NOT NULL,
  `fichier` varchar(64) NOT NULL,
  `texte_alt` varchar(100) DEFAULT NULL,
  `credit` varchar(126) DEFAULT NULL
) ;
CREATE TABLE `irl32_sens` (
  `id` int NOT NULL,
  `graphie_id` int NOT NULL,
  `definition` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `favori` tinyint(1) NOT NULL DEFAULT '0',
  `relecture` tinyint(1) NOT NULL DEFAULT '0',
  `note` varchar(64) DEFAULT NULL,
  `audio_id` int DEFAULT NULL,
  `genre` tinyint DEFAULT '2'
) ;
ALTER TABLE `irl32_audio`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `fichier` (`fichier`);
ALTER TABLE `irl32_carte`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_carte_etape_rang` (`etape_id`,`rang`),
  ADD UNIQUE KEY `uq_carte_etape_sens` (`etape_id`,`sens_id`),
  ADD KEY `ix_carte_sens` (`sens_id`),
  ADD KEY `ix_carte_image` (`image_id`);
ALTER TABLE `irl32_collection`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_groupe_rang` (`groupe_id`,`rang`);
ALTER TABLE `irl32_etape`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_collection_rang` (`collection_id`,`rang`);
ALTER TABLE `irl32_exemple`
  ADD PRIMARY KEY (`carte_id`,`rang`);
ALTER TABLE `irl32_graphie`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `forme` (`forme`);
ALTER TABLE `irl32_groupe`
  ADD PRIMARY KEY (`id`);
ALTER TABLE `irl32_image`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `fichier` (`fichier`);
ALTER TABLE `irl32_sens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_sens_definition` (`graphie_id`,`definition`),
  ADD KEY `fk_sens_audio` (`audio_id`);
ALTER TABLE `irl32_audio`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_carte`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_collection`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_etape`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_graphie`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_groupe`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_image`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_sens`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;
ALTER TABLE `irl32_carte`
  ADD CONSTRAINT `fk_carte_etape` FOREIGN KEY (`etape_id`) REFERENCES `irl32_etape` (`id`),
  ADD CONSTRAINT `fk_carte_image` FOREIGN KEY (`image_id`) REFERENCES `irl32_image` (`id`) ON DELETE RESTRICT,
  ADD CONSTRAINT `fk_carte_sens` FOREIGN KEY (`sens_id`) REFERENCES `irl32_sens` (`id`);
ALTER TABLE `irl32_collection`
  ADD CONSTRAINT `fk_collection_groupe` FOREIGN KEY (`groupe_id`) REFERENCES `irl32_groupe` (`id`) ON DELETE RESTRICT;
ALTER TABLE `irl32_etape`
  ADD CONSTRAINT `fk_etape_collection` FOREIGN KEY (`collection_id`) REFERENCES `irl32_collection` (`id`);
ALTER TABLE `irl32_exemple`
  ADD CONSTRAINT `fk_exemple_carte` FOREIGN KEY (`carte_id`) REFERENCES `irl32_carte` (`id`);
ALTER TABLE `irl32_sens`
  ADD CONSTRAINT `fk_sens_audio` FOREIGN KEY (`audio_id`) REFERENCES `irl32_audio` (`id`) ON DELETE RESTRICT,
  ADD CONSTRAINT `irl32_sens_ibfk_1` FOREIGN KEY (`graphie_id`) REFERENCES `irl32_graphie` (`id`);
ALTER TABLE irl32_sens ADD CONSTRAINT chk_sens_definition CHECK (char_length(trim(definition))>0),ADD CONSTRAINT chk_sens_favori CHECK(favori IN(0,1)),ADD CONSTRAINT chk_sens_relecture CHECK(relecture IN(0,1)),ADD CONSTRAINT ck_sens_genre CHECK(genre IS NULL OR genre IN(0,1));
ALTER TABLE irl32_groupe ADD CONSTRAINT ck_groupe_titre CHECK(char_length(trim(titre))>0);
ALTER TABLE irl32_audio ADD CONSTRAINT fichier_audio47 CHECK(char_length(trim(fichier))>0);
ALTER TABLE irl32_image ADD CONSTRAINT irl32_image_chk_1 CHECK(char_length(trim(fichier))>0);
ALTER TABLE irl32_collection ADD CONSTRAINT ck_collection_rang CHECK((groupe_id IS NULL AND rang IS NULL) OR (groupe_id IS NOT NULL AND rang IS NOT NULL AND rang>0));
CREATE OR REPLACE SQL SECURITY INVOKER VIEW irl32_v_carte AS SELECT u.id AS carte_id,u.etape_id,u.rang,s.id AS sens_id,s.graphie_id,g.forme,  (s.genre IS NULL OR s.genre=0) AS accepte_m,(s.genre IS NULL OR s.genre=1) AS accepte_f,  s.definition,i.fichier AS image_ref,i.texte_alt,g.api,a.fichier AS audio_ref FROM irl32_carte u JOIN irl32_image i ON i.id=u.image_id JOIN irl32_sens s ON s.id=u.sens_id  JOIN irl32_graphie g ON g.id=s.graphie_id LEFT JOIN irl32_audio a ON a.id=s.audio_id WHERE LENGTH(TRIM(i.fichier))>0 AND EXISTS(SELECT 1 FROM irl32_exemple x WHERE x.carte_id=u.id)  AND (s.genre IS NULL OR s.genre IN (0,1));
