-- À jouer après suivi.sql, sur base neuve. Aucun essai conservé.
PRAGMA foreign_keys=ON;
BEGIN;
CREATE TEMP TABLE test(result INTEGER NOT NULL CHECK(result=1));
INSERT INTO EditorialObject VALUES(2,'07A','card','un siphon'),(2,'07B','card','autre contexte'),(2,'d1','definition','siphon');
INSERT INTO ContextLink VALUES(2,'07A','d1',1),(2,'07B','d1',1);
INSERT INTO ContentRevision VALUES(2,'07A',1,2,1798527600000,'{"phrase":"Le siphon fuit."}');
INSERT INTO WorkSession VALUES(2,1,1798527600000,NULL,0);
INSERT INTO ReviewEvent(space,actor,object,version,at,local_day,action,decision,note) VALUES
 (2,1,'07A',1,1798527610000,'2026-12-29','ask',5,'Une variante ?'),
 (2,1,'07A',1,1798527620000,'2026-12-29','view',NULL,'');
INSERT INTO test SELECT (SELECT status FROM ReviewState WHERE actor=1)=5;
INSERT INTO ReviewEvent(space,actor,object,version,at,local_day,action,decision) VALUES
 (2,1,'07A',1,1798527630000,'2026-12-29','ok',3),(2,1,'07A',1,1798527640000,'2026-12-29','pub',NULL);
INSERT INTO ContentRevision VALUES(2,'07A',2,2,1798527650000,'{"phrase":"Ce foutu siphon fuit encore !"}');
INSERT INTO test SELECT (SELECT status FROM ReviewState WHERE actor=1)=4;
INSERT INTO test SELECT (SELECT published_version FROM Publication)=1;
INSERT INTO test SELECT (SELECT status FROM ReviewState WHERE actor=2)=0;
INSERT INTO ReviewEvent(space,actor,object,version,at,local_day,action,decision) VALUES(2,1,'07A',2,1798527660000,'2026-12-29','ok',3);
INSERT INTO test SELECT (SELECT status FROM ReviewState WHERE actor=1)=3;
INSERT INTO test SELECT (SELECT actions=2 AND distinct_objects=1 FROM DailyActivity WHERE action='ok');
INSERT INTO test SELECT NOT EXISTS(SELECT 1 FROM ReviewState WHERE space=1);
INSERT INTO test SELECT count(*)=2 FROM ContextLink WHERE child='d1';
SELECT count(*) AS tests_valides FROM test;
ROLLBACK;
