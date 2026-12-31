**Utiliser désormais [051a](correctif051a/README.md) pour les quatre scripts SQL.** FTP inchangé. Les instructions ci-dessous concernent la version initiale.

# TQG-PED-051 · Une carte, ses exemples

Après 050 terminée, irl32_exemple.carte_id référence irl32_carte.id. Les vues irl32_v_exemple et irl32_v_carte ainsi que les réponses PHP utilisent carte_id. La clé primaire reste composée de carte_id et rang. Les consommateurs externes éventuels doivent lire carte_id. Les anciennes livraisons restent des archives.

## Installation MySQL 8.4 et FTP

Exporter la base avec ses vues et sauvegarder les six fichiers remplacés. Fermer les Coulisses et suspendre les écritures. Garder les clés étrangères actives. Le ZIP sélectionne la base OVH, le dépôt utilise la base courante. Exécuter chaque fichier entier séparément et arrêter à la première erreur.

1. 01_controle.sql en lecture seule. Attendre 1 | 3 | 0 | 1 | 597 | 0 | 430 | 282 | 282. Si le premier chiffre vaut zéro, arrêter.
2. 02_renommer.sql renomme uniquement la colonne. Les vues sont temporairement indisponibles. Si succès, exécuter immédiatement 03_vues.sql pour adapter les deux vues.
3. 04_verifier.sql doit retourner 1 | 0 | 3 | 1 | 597 | 0 | 430 | 282 | 282. Cela vérifie les noms, la clé étrangère, les orphelins et les effectifs.
4. Transférer depuis ftp les deux fichiers modele35.php et modele37.php dans tqg-prive, puis app.js et index.html dans chacun des répertoires tqgirl/admin/035 et tqgirl/admin/039. Conserver les autres fichiers. Recharger avec Ctrl+F5 dans les deux interfaces.
5. Contrôler Diagnostic 13/13, la fiche du siphon, ses phrases et ses illustrations. Tester la correction d’une phrase et rétablir son texte. Vérifier la copie d’une étape de test.

Les DDL sont indépendants. Si 02 a réussi, ne pas le rejouer. En cas de retour complet, restaurer la sauvegarde SQL dans un schéma propre et les six fichiers ensemble.

## Recette locale

Sur le socle synthétique 050, créer avant avec CREATE TABLE avant AS SELECT * FROM irl32_exemple puis jouer 01 à 04 et tests/assert.sql avec tests(ok INT NOT NULL CHECK(ok=1)). Comparaison binaire des 597 phrases, rangs et identifiants sous MySQL 8.4.13. php tests/test.php vérifie notamment la duplication et la correction isolée via PDO SQLite. node tests/ui.cjs teste le filtre et les associations phrase et illustration sous DOM simulé.
