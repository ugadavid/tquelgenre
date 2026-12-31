INSERT INTO tests SELECT COUNT(*)=1 FROM irl32_sens WHERE pluriel='tests';
UPDATE irl32_sens SET pluriel=NULL;
