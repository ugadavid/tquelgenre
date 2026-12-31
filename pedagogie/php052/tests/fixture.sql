INSERT INTO irl32_collection(id,titre,nature) WITH RECURSIVE seq(n) AS (SELECT 2 UNION ALL SELECT n+1 FROM seq WHERE n<305) SELECT n,CONCAT('Test ',n),'P' FROM seq;
INSERT INTO irl32_etape(id,parcours_id,rang,titre) SELECT id, id,1,'test' FROM irl32_collection WHERE id BETWEEN 4 AND 59;
