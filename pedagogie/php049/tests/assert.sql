INSERT INTO tests SELECT @ok49=1;
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_sens WHERE note='mémo' AND relecture=0 AND audio_id IS NOT NULL;
UPDATE irl32_sens SET relecture=1, note=REPEAT('é',64),definition=REPEAT('é',150);
UPDATE irl32_sens SET relecture=0;
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_sens WHERE CHAR_LENGTH(note)=64 AND relecture=0;
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_v_carte WHERE CHAR_LENGTH(definition)=150;
