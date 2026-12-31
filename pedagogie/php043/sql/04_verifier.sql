SELECT DATABASE() base_active, COUNT(*) sens,COUNT(image) images,COUNT(audio) sons,
 MAX(CHAR_LENGTH(image)) max_image,MAX(CHAR_LENGTH(audio)) max_audio,MAX(CHAR_LENGTH(texte_alt)) max_alt,MAX(CHAR_LENGTH(credit)) max_credit,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections FROM irl32_sens;
