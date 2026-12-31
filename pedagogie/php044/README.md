# TQG-PED-044 · Retrait du pluriel
Correctif pour 042 avec le seul SQL 02 de 043 déjà passé. La bascule 043 est suspendue. Ne pas déployer ses fichiers ni ses scripts suivants. Les illustrations contextuelles, les prononciations et les nouvelles colonnes de préparation restent intactes.

1. Sauvegarder la base et les cinq fichiers FTP remplacés. Suspendre les éditions. Sélectionner la base TQG et exécuter sql/01_controle.sql. Si les deux compteurs de pluriel ne sont pas nuls, arrêter et examiner les valeurs.
2. Fusionner ftp/ dans les deux racines sans effacer les autres fichiers. Recharger 039 sans cache et vérifier la fiche et le Studio.
3. Exécuter sql/02_retrait.sql dans la même base. Attendre colonne_restante = 0, cartes inchangées, puis vérifier le diagnostic 13/13. Si erreur, vérifier la structure avant toute reprise. Retour arrière par restauration coordonnée SQL et FTP.
4. Le prochain chantier médias devra repartir de cette version. Bibliothèque > Groupe > Collection > Étape > Carte.

Tests sur base isolée après 042 et préparation 043. Exécuter tests/fixture.sql, puis 02, tests/bloque.sql, puis 02 et tests/fin.sql. La table de test tests(ok INT NOT NULL CHECK(ok=1)) existe dans le banc de recette. Ne jamais déposer les tests sur OVH.
