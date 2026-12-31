INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_v_carte WHERE accepte_m=1 AND accepte_f=1;
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_v_selection;
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_exemple WHERE phrase='Une belle après-midi.';
INSERT INTO irl32_exemple VALUES(1,2,REPEAT('é',150));
INSERT INTO tests SELECT MAX(CHAR_LENGTH(phrase))=150 FROM irl32_v_exemple;
