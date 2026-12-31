SELECT COUNT(*) sens,SUM(favori) favoris,SUM(relecture) a_relire,COUNT(note) notes,COUNT(audio_id) sens_sonorises,
 (SELECT COUNT(*) FROM irl32_audio) sons,(SELECT COUNT(*) FROM irl32_image) images,
 (SELECT COUNT(*) FROM irl32_v_carte) cartes,(SELECT COUNT(*) FROM irl32_v_selection) selections FROM irl32_sens;
SHOW CREATE TABLE irl32_sens;
