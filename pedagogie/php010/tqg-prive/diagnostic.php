<?php
declare(strict_types=1);
// Référentiel de contrôle 009. Les variations éditoriales ne constituent pas une panne.
function queries(): array {
    return [
        'serveur' => 'SELECT VERSION() AS mysql_version, DATABASE() AS cible, @@SESSION.foreign_key_checks AS fk, @@character_set_connection AS encodage',
        'schema' => "SELECT version_no,mission FROM irl_sys_schema ORDER BY version_no DESC LIMIT 1",
        'inventaire' => "SELECT table_name AS nom,table_type AS nature FROM information_schema.tables WHERE table_schema=DATABASE() AND LEFT(table_name,4)='irl_' ORDER BY table_name",
        'corpus' => <<<'SQL'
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
) AS bilan
SQL,
        'siphon' => <<<'SQL'
SELECT x.repere,x.ordre,x.phrase,x.contexte,x.portee,b.attendu,c.repere AS carte,l.lemme,s.definition
FROM irl_ped_exemples x JOIN irl_ped_carte c ON c.repere=CONCAT('13.06-',x.repere)
JOIN irl_ped_binaire b ON b.carte=c.id
JOIN irl_lex_sens s ON s.id=c.sens JOIN irl_lex_lexeme l ON l.id=s.lexeme
WHERE x.repere='07A' AND c.revision=(SELECT MAX(c2.revision) FROM irl_ped_carte c2 WHERE c2.repere=c.repere)
ORDER BY x.ordre
SQL,
    ];
}
function verdict(array $results, string $db): array {
    $mysql=$results['serveur'][0]??[];
    $schema=$results['schema'][0]??[];
    $entries=array_column($results['inventaire'],'nature','nom');
    $expected=require __DIR__.'/inventaire.php';
    $missing=array_keys(array_diff_assoc($expected,$entries));
    $checks=[];
    foreach ($results['corpus'] as $row) {
        $checks[]=['nom'=>$row['controle'],'attendu'=>(int)$row['attendu'],'reel'=>(int)$row['reel'],'ok'=>(int)$row['attendu']===(int)$row['reel']];
    }
    $rows=$results['siphon'];
    $phrase='C’est encore ce foutu siphon qui fuit !';
    $match=count(array_filter($rows,fn($r)=>$r['phrase']===$phrase));
    $siphon=count($rows)===9 && $match===1 && array_map('intval',array_column($rows,'ordre'))===range(1,9);
    foreach ($rows as $r) {
        $siphon=$siphon && $r['lemme']==='siphon' && $r['attendu']==='M' && $r['carte']==='13.06-07A';
    }
    $infra=[
        'MySQL 8.4'=>str_starts_with($mysql['mysql_version']??'','8.4.'),
        'Base sélectionnée'=>($mysql['cible']??null)===$db,
        'Clés étrangères'=>(int)($mysql['fk']??0)===1,
        'Connexion utf8mb4'=>($mysql['encodage']??null)==='utf8mb4',
        'Schéma 009'=>($schema['mission']??null)==='TQG-PED-009' && (int)($schema['version_no']??0)===9,
        '85 objets attendus'=>!$missing && count($entries)===85,
    ];
    $ok=count(array_filter(array_column($checks,'ok')));
    return ['conforme'=>!in_array(false,$infra,true) && $siphon && count($checks)===20 && $ok===20,
            'infra'=>$infra,'manquants'=>$missing,'mysql'=>$mysql['mysql_version']??'?',
            'controles'=>$checks,'valides'=>$ok,'siphon'=>['ok'=>$siphon,'temoin'=>$phrase,'exemples'=>$rows]];
}
function inspectDb(array $c, string &$stage): array {
    $stage='pdo';
    if (!extension_loaded('pdo_mysql')) throw new RuntimeException();
    $stage='connexion';
    $pdo=new PDO("mysql:host={$c['host']};port=3306;dbname={$c['base']};charset=utf8mb4",
        $c['user'],$c['password'],[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>6,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);
    $stage='transaction';
    $pdo->exec('SET TRANSACTION READ ONLY');
    $pdo->beginTransaction();
    try {
        $results=[];
        foreach (queries() as $stage=>$sql) $results[$stage]=$pdo->query($sql)->fetchAll();
        $stage='bilan';
        return verdict($results,$c['base']);
    } finally { if ($pdo->inTransaction()) $pdo->rollBack(); }
}
