INSERT INTO tests SELECT @ready47=0;
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_sens WHERE audio='temoin.wav';
INSERT INTO tests SELECT COUNT(*)=0 FROM irl38a_media;
UPDATE irl32_sens SET audio=NULL WHERE id=1;
