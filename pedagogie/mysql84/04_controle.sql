-- TQuel Genre ? | TQG-PED-009 | MySQL 8.4 | OVH
-- Sélectionner la base indiquée et interrompre au premier échec.
-- Sélectionner la base cible dans le client avant exécution.
SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;

-- Lecture seule, immédiatement après le chargement initial.
SELECT controle, attendu, reel, IF(reel=attendu,'OK','ECART') AS verdict FROM (
 SELECT 'Tables' AS controle, 65 AS attendu, (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema=DATABASE() AND LEFT(table_name,4)='irl_' AND table_type='BASE TABLE') AS reel
 UNION ALL
 SELECT 'Vues' AS controle, 20 AS attendu, (SELECT COUNT(*) FROM information_schema.views WHERE table_schema=DATABASE() AND LEFT(table_name,4)='irl_') AS reel
 UNION ALL
 SELECT 'Univers' AS controle, 30 AS attendu, (SELECT COUNT(*) FROM irl_sit_univers) AS reel
 UNION ALL
 SELECT 'Situations' AS controle, 300 AS attendu, (SELECT COUNT(*) FROM irl_sit_situation) AS reel
 UNION ALL
 SELECT 'Scènes' AS controle, 12 AS attendu, (SELECT COUNT(*) FROM irl_sit_scene) AS reel
 UNION ALL
 SELECT 'Noms' AS controle, 72 AS attendu, (SELECT COUNT(*) FROM irl_lex_lexeme) AS reel
 UNION ALL
 SELECT 'Sens' AS controle, 80 AS attendu, (SELECT COUNT(*) FROM irl_lex_sens) AS reel
 UNION ALL
 SELECT 'Cartes jouables' AS controle, 72 AS attendu, (SELECT COUNT(*) FROM irl_ped_binaire) AS reel
 UNION ALL
 SELECT 'Masculin' AS controle, 36 AS attendu, (SELECT COUNT(*) FROM irl_ped_binaire WHERE attendu='M') AS reel
 UNION ALL
 SELECT 'Féminin' AS controle, 36 AS attendu, (SELECT COUNT(*) FROM irl_ped_binaire WHERE attendu='F') AS reel
 UNION ALL
 SELECT 'Exemples' AS controle, 239 AS attendu, (SELECT COUNT(*) FROM irl_ped_exemples) AS reel
 UNION ALL
 SELECT 'Studio' AS controle, 471 AS attendu, (SELECT COUNT(*) FROM irl_med_studio) AS reel
 UNION ALL
 SELECT 'Illustrations prévues' AS controle, 10 AS attendu, (SELECT COUNT(*) FROM irl_med_illustration) AS reel
 UNION ALL
 SELECT 'Transcriptions' AS controle, 10 AS attendu, (SELECT COUNT(*) FROM irl_med_transcription) AS reel
 UNION ALL
 SELECT 'Éléments initiaux de David' AS controle, 877 AS attendu, (SELECT COUNT(*) FROM irl_rev_etat WHERE acteur=1 AND espace=1 AND etat=0) AS reel
 UNION ALL
 SELECT 'Liens' AS controle, 876 AS attendu, (SELECT COUNT(*) FROM irl_rev_lien) AS reel
 UNION ALL
 SELECT 'Anomalies média' AS controle, 0 AS attendu, (SELECT COUNT(*) FROM irl_med_anomalies) AS reel
 UNION ALL
 SELECT 'Événements de relecture' AS controle, 0 AS attendu, (SELECT COUNT(*) FROM irl_rev_evenement) AS reel
 UNION ALL
 SELECT 'Publications' AS controle, 0 AS attendu, (SELECT COUNT(*) FROM irl_pub_evenement) AS reel
 UNION ALL
 SELECT 'Phrase témoin du siphon' AS controle, 1 AS attendu, (SELECT COUNT(*) FROM irl_ped_exemples WHERE phrase='C’est encore ce foutu siphon qui fuit !') AS reel
) AS bilan;
SELECT repere,ordre,phrase FROM irl_ped_exemples WHERE repere='07A' ORDER BY ordre;
SELECT nature,etat,total FROM irl_rev_progression WHERE acteur=1 AND espace=1 ORDER BY nature;
