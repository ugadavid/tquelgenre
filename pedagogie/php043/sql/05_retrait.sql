-- Uniquement apres validation, sauvegarde et retrait de l'assistant temporaire.
ALTER TABLE irl32_usage DROP COLUMN image_ref, DROP COLUMN texte_alt;
ALTER TABLE irl32_prononciation DROP COLUMN audio_ref;
ALTER TABLE irl32_sens DROP COLUMN image_ref,DROP COLUMN image_precedente,DROP COLUMN texte_alt_precedent;
DROP TABLE irl38a_media;
