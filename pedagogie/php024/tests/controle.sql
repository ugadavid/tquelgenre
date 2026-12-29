-- Lecture seule. Les cinq cartes attendues concernent les propositions de départ.
SELECT c.repere,l.lemme FROM irl_axe_lien a
JOIN irl_jardin_lien b ON b.carte=a.carte
JOIN irl_ped_carte c ON c.id=a.carte
JOIN irl_lex_lexeme l ON l.id=c.lexeme
WHERE a.axe='M01' AND a.branche='F12.01' AND b.branche='F11.09'
AND a.etat<>'Refusé' AND b.etat<>'Refusé' ORDER BY c.repere;
SELECT axe,revision FROM irl_axe;
SELECT COUNT(*) AS branches FROM irl_axe_branche WHERE axe='M01';
SELECT COUNT(*) AS liens FROM irl_axe_lien WHERE axe='M01';
SELECT b.code,b.libelle,COUNT(l.carte) AS liens_directs FROM irl_jardin_branche b
LEFT JOIN irl_jardin_lien l ON l.branche=b.code AND l.etat<>'Refusé'
WHERE b.libelle='Mouaip' GROUP BY b.code,b.libelle;
