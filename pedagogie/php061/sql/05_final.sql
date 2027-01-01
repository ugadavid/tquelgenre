SET @ok61=0;
SET @s61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_sens);
SET @c61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_carte);
SET @j61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte);
SET @x61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_exemple);
SET @i61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_image);
SET @a61=(SELECT COUNT(*) FROM `BASE_TQG`.irl32_audio);
SET @b61=(SELECT COUNT(*) FROM (
 SELECT definition AS contenu FROM `BASE_TQG`.irl32_sens
 UNION ALL SELECT titre FROM `BASE_TQG`.irl32_groupe
 UNION ALL SELECT fichier FROM `BASE_TQG`.irl32_audio
 UNION ALL SELECT fichier FROM `BASE_TQG`.irl32_image
) t WHERE NOT REGEXP_LIKE(contenu,'[^[:space:]]'));
SET @ok61=(@@SESSION.foreign_key_checks=1 AND @s61=212 AND @c61=430 AND @j61=282 AND @x61=597 AND @i61=144 AND @a61=1 AND @b61=0
 AND NOT EXISTS(SELECT 1 FROM `BASE_TQG`.irl32_sens WHERE genre NOT IN (0,1) OR favori NOT IN (0,1) OR relecture NOT IN (0,1)));
SHOW CREATE TABLE `BASE_TQG`.irl32_sens;
SHOW CREATE TABLE `BASE_TQG`.irl32_groupe;
SHOW CREATE TABLE `BASE_TQG`.irl32_image;
SHOW CREATE TABLE `BASE_TQG`.irl32_audio;
SHOW CREATE TABLE `BASE_TQG`.irl32_graphie;
SHOW CREATE TABLE `BASE_TQG`.irl32_collection;
SHOW CREATE VIEW `BASE_TQG`.irl32_v_carte;
SELECT @ok61 pret,@s61 sens,@b61 blancs,@c61 cartes,(SELECT COUNT(*) FROM `BASE_TQG`.irl32_v_carte) jouables,@x61 exemples,@i61 images,@a61 audios;
