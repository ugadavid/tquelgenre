SELECT COUNT(*) INTO @bad46 FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
WHERE (image_ref IS NULL AND texte_alt IS NOT NULL) OR CHAR_LENGTH(texte_alt)>100
 OR NOT REGEXP_LIKE(image_ref,'^images/[0-9]{2}[.][0-9]{2}-[0-9]{2}[A-Z][.]webp$','c');
SELECT COUNT(*) INTO @conf46 FROM (SELECT image_ref FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a
 WHERE image_ref IS NOT NULL GROUP BY image_ref HAVING COUNT(DISTINCT CAST(image_ref AS BINARY))>1 OR COUNT(DISTINCT CAST(texte_alt AS BINARY))>1) c;
SET @ok46=(@bad46=0 AND @conf46=0 AND @@foreign_key_checks=1
 AND NOT EXISTS(SELECT 1 FROM irl32_sens WHERE image IS NOT NULL OR credit IS NOT NULL OR image_precedente IS NOT NULL OR texte_alt_precedent IS NOT NULL)
 AND NOT EXISTS(SELECT 1 FROM irl38a_media WHERE cible='image'));
CREATE TABLE irl32_image (
 id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
 fichier VARCHAR(64) NOT NULL UNIQUE,
 texte_alt VARCHAR(100) NULL,
 credit VARCHAR(126) NULL,
 CHECK (CHAR_LENGTH(TRIM(fichier))>0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO irl32_image(fichier,texte_alt)
 SELECT image_ref,MAX(texte_alt) FROM (SELECT image_ref,texte_alt FROM irl32_sens UNION ALL SELECT image_ref,texte_alt FROM irl32_usage) a WHERE image_ref IS NOT NULL AND @ok46 GROUP BY image_ref ORDER BY image_ref;
ALTER TABLE irl32_usage ADD image_id INT NULL,
 ADD CONSTRAINT fk_usage_image FOREIGN KEY(image_id) REFERENCES irl32_image(id) ON DELETE RESTRICT;
UPDATE irl32_usage u LEFT JOIN irl32_sens s ON s.id=u.sens_id
 JOIN irl32_image i ON i.fichier=COALESCE(u.image_ref,s.image_ref) SET u.image_id=i.id;
SELECT @ok46 pret,COUNT(*) images FROM irl32_image;
