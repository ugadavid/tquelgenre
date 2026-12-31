INSERT INTO tests SELECT @ready47=1;
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl38a_media';
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_v_carte WHERE audio_ref IS NULL;
INSERT INTO irl32_audio(fichier) VALUES('a/p/r/apres-midi-1.wav');
UPDATE irl32_sens SET audio_id=LAST_INSERT_ID() WHERE id=1;
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_v_carte WHERE audio_ref='a/p/r/apres-midi-1.wav' AND accepte_m=1 AND accepte_f=1;
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_v_selection;
