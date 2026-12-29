-- TQuel Genre ? | TQG-PED-009 | MySQL 8.4 | OVH
-- Sélectionner la base indiquée et interrompre au premier échec.
-- Sélectionner la base cible dans le client avant exécution.
SET NAMES utf8mb4 COLLATE utf8mb4_0900_as_cs;

CREATE SQL SECURITY INVOKER VIEW irl_ped_diagnostic AS
SELECT c.id AS carte, c.repere,c.revision,
 CASE
 WHEN v.carte IS NULL THEN 'brouillon'
 WHEN v.destination<>'binaire' THEN v.destination
 WHEN NOT EXISTS (SELECT 1 FROM irl_lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme)
 THEN 'emploi_absent'
 WHEN EXISTS (SELECT 1 FROM irl_ped_reponse r WHERE r.carte=c.id AND NOT EXISTS
   (SELECT 1 FROM irl_lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme AND e.genre_id=r.genre_id))
 THEN 'reponse_incompatible'
 WHEN EXISTS (SELECT 1 FROM irl_lex_emploi e WHERE e.sens=c.sens AND e.forme=c.forme AND NOT EXISTS
   (SELECT 1 FROM irl_ped_reponse r WHERE r.carte=c.id AND r.genre_id=e.genre_id))
 THEN 'corrige_incomplet'
 WHEN (SELECT count(DISTINCT g.genre) FROM irl_lex_emploi e JOIN irl_lex_genre g ON g.id=e.genre_id
       WHERE e.sens=c.sens AND e.forme=c.forme AND g.genre IN ('F','M'))<>1
 OR EXISTS (SELECT 1 FROM irl_lex_emploi e JOIN irl_lex_genre g ON g.id=e.genre_id
       WHERE e.sens=c.sens AND e.forme=c.forme AND g.genre NOT IN ('F','M'))
 THEN 'non_binaire'
 ELSE 'eligible' END AS etat
FROM irl_ped_carte c LEFT JOIN irl_ped_relecture v ON v.carte=c.id;

CREATE SQL SECURITY INVOKER VIEW irl_ped_binaire AS
 SELECT r.carte, min(g.genre) AS attendu FROM irl_ped_reponse r JOIN irl_lex_genre g ON g.id=r.genre_id
 JOIN irl_ped_diagnostic d ON d.carte=r.carte WHERE d.etat='eligible' GROUP BY r.carte;

CREATE SQL SECURITY INVOKER VIEW irl_ped_appr_observation AS
 SELECT t.*,s.personne,c.sens,c.usage_id,e.situation
 FROM irl_ped_appr_tentative t JOIN irl_ped_appr_session s ON s.id=t.session_id
 JOIN irl_ped_carte c ON c.id=t.carte LEFT JOIN irl_ped_usage u ON u.id=c.usage_id
 LEFT JOIN irl_sit_etape e ON e.id=u.etape;

CREATE SQL SECURITY INVOKER VIEW irl_ped_exemples AS
         SELECT a.repere,a.mot,x.ordre,x.contexte,x.portee,t.contenu AS phrase,p.sens
         FROM irl_ped_exemple x JOIN irl_ped_audit_source a USING(carte)
         JOIN irl_med_version v ON v.id=x.version JOIN irl_med_texte t ON t.version=x.version
         LEFT JOIN irl_med_portee p ON p.version=x.version WHERE v.statut='valide';

CREATE SQL SECURITY INVOKER VIEW irl_ped_cartes_apprentissage AS
         SELECT a.repere,a.mot,a.reponse,u.phrase,u.contexte,u.ordre
         FROM irl_ped_audit_source a JOIN irl_ped_exemples u USING(repere) JOIN irl_ped_binaire b ON b.carte=a.carte
         WHERE u.portee='scène';

CREATE SQL SECURITY INVOKER VIEW irl_lex_definitions AS
         SELECT a.repere,s.definition FROM irl_ped_audit_source a JOIN irl_ped_carte c ON c.id=a.carte
         JOIN irl_lex_sens s ON s.id=c.sens;

CREATE SQL SECURITY INVOKER VIEW irl_med_sons AS
 SELECT DISTINCT l.application,l.repere,l.enonce,p.id AS prise,p.voix,p.debit,
 f.sha256,f.chemin,f.mime,p.credit
 FROM irl_med_lien l JOIN irl_med_prise p ON p.enonce=l.enonce AND p.statut='retenu'
 JOIN irl_med_autorisation d ON d.application=l.application AND d.fichier=p.master_ref AND d.actif=1
 JOIN irl_med_fichier f ON f.sha256=p.master_ref;

CREATE SQL SECURITY INVOKER VIEW irl_med_images AS
 SELECT DISTINCT l.application,l.repere,i.id,i.alternative,f.chemin,f.sha256
 FROM irl_med_lien l JOIN irl_med_illustration i ON i.cible=l.cible AND i.statut='validee'
 AND (i.enonce IS NULL OR (i.enonce=l.enonce AND i.type_code=l.type_code AND i.contexte=l.contexte))
 JOIN irl_med_autorisation d ON d.application=l.application AND d.fichier=i.fichier AND d.actif=1
 JOIN irl_med_fichier f ON f.sha256=i.fichier;

CREATE SQL SECURITY INVOKER VIEW irl_med_rendus_audio AS
 SELECT s.application,s.repere,s.prise,s.enonce,f.chemin,f.sha256,a.codec
 FROM irl_med_sons s JOIN irl_med_fichier f ON f.original_ref=s.sha256 JOIN irl_med_audio a ON a.fichier=f.sha256
 JOIN irl_med_autorisation d ON d.application=s.application AND d.fichier=f.sha256 AND d.actif=1;

CREATE SQL SECURITY INVOKER VIEW irl_med_studio AS
 SELECT e.id,e.langue,e.texte,e.lecture,min(x.priorite) AS priorite,
 count(DISTINCT p.id) AS prises,count(DISTINCT CASE WHEN p.statut='retenu' THEN p.id END) AS retenues
 FROM irl_med_enonce e JOIN irl_med_emploi x ON x.enonce=e.id LEFT JOIN irl_med_prise p ON p.enonce=e.id GROUP BY e.id;

CREATE SQL SECURITY INVOKER VIEW irl_rev_courante AS
 SELECT espace,objet,MAX(revision) AS revision FROM irl_rev_version GROUP BY espace,objet;

CREATE SQL SECURITY INVOKER VIEW irl_rev_derniere AS
 SELECT espace,acteur,objet,MAX(id) AS evenement FROM irl_rev_evenement
 WHERE decision IS NOT NULL GROUP BY espace,acteur,objet;

CREATE SQL SECURITY INVOKER VIEW irl_rev_etat AS
 SELECT v.espace,a.id AS acteur,v.objet,o.nature,o.libelle,v.revision,e.revision AS revision_relue,
 CASE WHEN e.decision=3 AND e.revision<v.revision THEN 4 ELSE COALESCE(e.decision,0) END AS etat,
 e.note,e.instant_utc,e.id AS evenement
 FROM irl_rev_courante v JOIN irl_rev_objet o ON o.id=v.objet CROSS JOIN irl_sys_acteur a
 LEFT JOIN irl_rev_derniere d ON d.espace=v.espace AND d.objet=v.objet AND d.acteur=a.id
 LEFT JOIN irl_rev_evenement e ON e.id=d.evenement WHERE a.actif=1 AND a.nature<>'import';

CREATE SQL SECURITY INVOKER VIEW irl_rev_gptouille AS
 SELECT e.*,v.contenu FROM irl_rev_etat e JOIN irl_rev_version v
 ON v.espace=e.espace AND v.objet=e.objet AND v.revision=e.revision WHERE e.etat=5;

CREATE SQL SECURITY INVOKER VIEW irl_rev_progression AS
 SELECT espace,acteur,nature,etat,COUNT(*) AS total FROM irl_rev_etat GROUP BY espace,acteur,nature,etat;

CREATE SQL SECURITY INVOKER VIEW irl_rev_jour AS
 SELECT espace,acteur,jour_local,action_code,COUNT(*) AS actions_total,COUNT(DISTINCT objet) AS objets_distincts,
 SUM(COALESCE(duree_ms,0)) AS duree_ms FROM irl_rev_evenement GROUP BY espace,acteur,jour_local,action_code;

CREATE SQL SECURITY INVOKER VIEW irl_rev_semaine AS
 SELECT espace,acteur,YEARWEEK(jour_local,3) AS semaine_iso,action_code,COUNT(*) AS actions_total,
 COUNT(DISTINCT objet) AS objets_distincts FROM irl_rev_evenement GROUP BY espace,acteur,YEARWEEK(jour_local,3),action_code;

CREATE SQL SECURITY INVOKER VIEW irl_rev_mois AS
 SELECT espace,acteur,EXTRACT(YEAR_MONTH FROM jour_local) AS mois,action_code,COUNT(*) AS actions_total,
 COUNT(DISTINCT objet) AS objets_distincts FROM irl_rev_evenement GROUP BY espace,acteur,EXTRACT(YEAR_MONTH FROM jour_local),action_code;

CREATE SQL SECURITY INVOKER VIEW irl_pub_actuelle AS
 SELECT p.espace,p.objet,p.application,p.revision,p.instant_utc,v.contenu
 FROM irl_pub_evenement p JOIN irl_rev_version v ON v.espace=p.espace AND v.objet=p.objet AND v.revision=p.revision
 WHERE p.operation='publier' AND NOT EXISTS (SELECT 1 FROM irl_pub_evenement x
 WHERE x.espace=p.espace AND x.objet=p.objet AND x.application=p.application AND x.id>p.id);

CREATE SQL SECURITY INVOKER VIEW irl_med_anomalies AS
 SELECT 'extrait' AS anomalie,m.enonce AS reference_id FROM irl_med_marque m
 JOIN irl_med_enonce e ON e.id=m.enonce WHERE SUBSTRING(e.texte,m.position_texte+1,CHAR_LENGTH(m.extrait))<>m.extrait
 UNION ALL SELECT 'duree',x.prise FROM irl_med_alignement x JOIN irl_med_prise p ON p.id=x.prise
 JOIN irl_med_audio a ON a.fichier=p.master_ref WHERE x.fin_ms>a.duree_ms;
