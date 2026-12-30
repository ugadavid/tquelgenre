-- MySQL 8.4. Remplacer 54 par les étapes retenues. Une ligne par sens.
WITH choix AS (
 SELECT a.etape_id,c.usage_id,c.sens_id,c.forme,c.image_ref,c.accepte_m,c.accepte_f,
 x.phrase,ROW_NUMBER() OVER(PARTITION BY c.sens_id ORDER BY a.manuel DESC,RAND()) AS position_tirage
 FROM irl_v_selection a JOIN irl_v_carte c ON c.sens_id=a.sens_id
 AND (a.manuel=0 OR c.etape_id=a.etape_id)
 JOIN irl_v_exemple x ON x.usage_id=c.usage_id
 WHERE a.etape_id IN (54)
)
SELECT * FROM choix WHERE position_tirage=1 ORDER BY RAND();

-- Correction côté serveur pour le sens 3, réponse F. Ne pas tirer à nouveau.
SELECT EXISTS(SELECT 1 FROM irl_sens_genre WHERE sens_id=3 AND genre='F') AS correct;

-- Révélation des deux exemples, en privilégiant l'usage déjà tiré.
WITH exemples AS (
 SELECT x.*,ROW_NUMBER() OVER(PARTITION BY genre_illustre ORDER BY (usage_id=31) DESC,rang,usage_id) AS numero
 FROM irl_v_exemple x WHERE sens_id=3 AND genre_illustre IS NOT NULL
)
SELECT genre_illustre,phrase FROM exemples WHERE numero=1 ORDER BY genre_illustre;
