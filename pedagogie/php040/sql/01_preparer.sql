ALTER TABLE irl32_sens
 ADD COLUMN favori BOOLEAN NOT NULL DEFAULT FALSE,
 ADD COLUMN note_personnelle TEXT NULL,
 ADD COLUMN pluriel TEXT NULL,
 ADD COLUMN statut_relecture VARCHAR(40) NULL,
 ADD COLUMN image_precedente VARCHAR(500) NULL,
 ADD COLUMN texte_alt_precedent VARCHAR(500) NULL,
 ADD CONSTRAINT chk_sens_favori CHECK (favori IN (0,1));
