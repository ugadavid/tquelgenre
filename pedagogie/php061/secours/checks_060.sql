ALTER TABLE `BASE_TQG`.irl32_sens ADD CONSTRAINT chk_sens_definition CHECK (char_length(trim(definition))>0),ADD CONSTRAINT chk_sens_favori CHECK(favori IN(0,1)),ADD CONSTRAINT chk_sens_relecture CHECK(relecture IN(0,1)),ADD CONSTRAINT ck_sens_genre CHECK(genre IS NULL OR genre IN(0,1));
ALTER TABLE `BASE_TQG`.irl32_groupe ADD CONSTRAINT ck_groupe_titre CHECK(char_length(trim(titre))>0);
ALTER TABLE `BASE_TQG`.irl32_audio ADD CONSTRAINT fichier_audio47 CHECK(char_length(trim(fichier))>0);
ALTER TABLE `BASE_TQG`.irl32_image ADD CONSTRAINT irl32_image_chk_1 CHECK(char_length(trim(fichier))>0);
ALTER TABLE `BASE_TQG`.irl32_collection ADD CONSTRAINT ck_collection_rang CHECK((groupe_id IS NULL AND rang IS NULL) OR (groupe_id IS NOT NULL AND rang IS NOT NULL AND rang>0));
