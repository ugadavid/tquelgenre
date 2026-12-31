INSERT INTO tests SELECT COUNT(*)=2 FROM irl32_image;
INSERT INTO tests SELECT COUNT(*)=2 FROM irl32_v_carte WHERE image_ref='images/13.06-01B.webp';
INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_v_carte WHERE image_ref='images/17.09-04G.webp' AND usage_id=2;
INSERT INTO tests SELECT COUNT(*)=3 FROM irl32_v_selection;
INSERT INTO tests SELECT audio='temoin.wav' FROM irl32_sens WHERE id=1;
INSERT INTO tests SELECT COUNT(*)=0 FROM information_schema.columns WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('irl32_usage','irl32_sens') AND COLUMN_NAME='image_ref';
