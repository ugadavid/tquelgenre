INSERT INTO irl32_collection(id,titre,nature) WITH RECURSIVE seq AS (SELECT 1 n UNION ALL SELECT n+1 FROM seq WHERE n<305) SELECT IF(n=305,1100000000,IF(n=304,6004,n)),'test','P' FROM seq;
INSERT INTO irl32_etape(id,parcours_id,rang,titre) WITH RECURSIVE seq AS (SELECT 1 n UNION ALL SELECT n+1 FROM seq WHERE n<59) SELECT IF(n>51,10000000+n,n),IF(n>51,1100000000,1),n,'test' FROM seq;
INSERT INTO irl32_usage(id,etape_id,rang,sens_id) WITH RECURSIVE seq AS (SELECT 1 n UNION ALL SELECT n+1 FROM seq WHERE n<430) SELECT IF(n>374,20000000+n,n),IF(n>374,10000052,1),n,1 FROM seq;
INSERT INTO irl32_exemple VALUES(20000375,1,'test',NULL);
INSERT INTO irl38a_media VALUES('test',1,'phrase-20000375-1-normal','test','audio/wav',10,'test','','',1,NOW());
