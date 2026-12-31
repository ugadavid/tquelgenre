INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_v_carte WHERE api='apʁɛmidi' AND accepte_m=1 AND accepte_f=1;
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.tables WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='irl32_prononciation';
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_v_selection;
