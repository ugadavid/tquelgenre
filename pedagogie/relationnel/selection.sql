-- Paramètres liés par le client. Le quota limite seulement les rappels intersituations.
WITH candidats AS (
 SELECT c.id,c.sens,c.repere,e.situation,u.priorite,s.mode,s.personne
 FROM ped_carte c JOIN ped_binaire b ON b.carte=c.id
 JOIN ped_usage u ON u.id=c.usage JOIN ped_etape e ON e.id=u.etape
 JOIN learn_session s ON s.id=:session
 WHERE e.situation=:situation AND NOT EXISTS (
   SELECT 1 FROM ped_diagnostic n WHERE n.repere=c.repere AND n.revision>c.revision
     AND n.etat IN ('eligible','accord','exploration','retrait'))
), choix AS (
 SELECT c.*, CASE
 WHEN mode='integral' THEN 'integral'
 WHEN NOT EXISTS (SELECT 1 FROM learn_observation o WHERE o.personne=c.personne
   AND o.sens=c.sens AND o.competence=:competence) THEN 'nouveaute'
 WHEN mode='decouverte' THEN NULL
 WHEN EXISTS (SELECT 1 FROM learn_observation o WHERE o.personne=c.personne
   AND o.sens=c.sens AND o.competence=:competence AND o.situation<>c.situation
   AND o.aide=0 AND o.resultat='correct')
 AND NOT EXISTS (SELECT 1 FROM learn_observation o WHERE o.personne=c.personne
   AND o.sens=c.sens AND o.competence=:competence AND o.situation=c.situation)
 THEN 'transfert'
 ELSE 'consolidation' END AS motif FROM candidats c
), rangs AS (
 SELECT *,row_number() OVER (PARTITION BY motif ORDER BY priorite,id) AS rang FROM choix
)
SELECT id,repere,motif FROM rangs WHERE motif IS NOT NULL
 AND (motif<>'transfert' OR rang<=max(0,:quota))
ORDER BY priorite,id;
