-- Lecture seule. Une ligne par sens, sur les deux parcours historiques réunis.
WITH choix AS (
 SELECT c.forme,c.sens_id,e.parcours_id,c.accepte_m,c.accepte_f,x.phrase,
 ROW_NUMBER() OVER (PARTITION BY c.sens_id ORDER BY RAND()) AS rn
 FROM irl32_v_carte c JOIN irl32_etape e ON e.id=c.etape_id
 JOIN irl32_v_exemple x ON x.usage_id=c.usage_id
 WHERE e.parcours_id IN (1306,1709)
)
SELECT forme,sens_id,parcours_id,accepte_m,accepte_f,phrase
FROM choix WHERE rn=1 ORDER BY RAND();
