-- Après 047 uniquement si pluriel existe encore. Sélectionner la base applicative.
-- Sauvegarder et suspendre les écritures. Lancer une fois. Vérifier pluriel_restant = 0.
-- Test MySQL 8.4.13 après 047 avec colonne recréée en recette. Refus si renseignée, retrait si entièrement NULL.
SET @sql48 = IF(
  (SELECT COUNT(pluriel) FROM irl32_sens) = 0,
  'ALTER TABLE irl32_sens DROP COLUMN pluriel',
  'SELECT 0 AS retrait_bloque'
);
PREPARE q48 FROM @sql48;
EXECUTE q48;
DEALLOCATE PREPARE q48;

SELECT
  (SELECT COUNT(*) FROM information_schema.columns
   WHERE table_schema = DATABASE()
     AND table_name = 'irl32_sens'
     AND column_name = 'pluriel') AS pluriel_restant,
  (SELECT COUNT(*) FROM irl32_sens) AS sens,
  (SELECT COUNT(*) FROM irl32_v_carte) AS cartes,
  (SELECT COUNT(*) FROM irl32_v_selection) AS selections,
  (SELECT COUNT(*) FROM irl32_audio) AS sons;
