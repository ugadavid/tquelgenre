SELECT DATABASE() base_active, COUNT(*) sens, COUNT(image_ref) images, MAX(CHAR_LENGTH(image_ref)) longueur_image, MAX(CHAR_LENGTH(texte_alt)) longueur_alt,COUNT(image_precedente) anciennes_images,
(SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections FROM irl32_sens;
SELECT COUNT(image_ref) images_usage, MAX(CHAR_LENGTH(texte_alt)) longueur_alt_usage,
COUNT(CASE WHEN sens_id IS NULL AND (image_ref IS NOT NULL OR texte_alt IS NOT NULL) THEN 1 END) sans_sens,
(SELECT COUNT(audio_ref) FROM irl32_prononciation) sons_prononciation FROM irl32_usage;
SELECT sens_id,cible,retenu,titre,mime,octets,CHAR_LENGTH(alternative) longueur_alt,CHAR_LENGTH(credit) longueur_credit FROM irl38a_media ORDER BY sens_id,cible;
