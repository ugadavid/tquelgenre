# TQG-PED-058 · Un sens par étape

Après la 057, une même étape ne peut contenir deux cartes du même sens, même sans image. Deux sens de même graphie restent possibles. Le même sens peut être repris dans plusieurs étapes, avec plusieurs exemples par carte. Les noms des index et des clés étrangères de la carte sont harmonisés. La sélection des interfaces provient de la vue des cartes jouables, ordonnée par étape et rang, sans DISTINCT ni attribut manuel. Les deux anciennes vues restent disponibles jusqu’à la recette FTP.

## Déploiement OVH

Utiliser le ZIP privé déjà qualifié. Dans les SQL du dépôt uniquement, remplacer BASE_TQG par la base cible. Fermer les onglets et suspendre les écritures jusqu’au contrôle final. Exporter le schéma 057 avec données, contraintes et vues, et sauvegarder les trois fichiers privés remplacés. Vérifier la sauvegarde. Garder les clés étrangères activées. Exécuter un fichier entier à la fois. À la première erreur, valeur inattendue ou operation_bloquee, arrêter sans relancer automatiquement.

1. 01_controle.sql en lecture seule. Attendre 1 | 430 | 0 | 0 | 282 | 597 (prêt, cartes, doublons, orphelines, jouables, exemples). Vérifier que la structure de irl32_carte est celle de 057 avec les index et contraintes ci-dessous. Le contrôle compare aussi les couples étape et sens avec la sélection existante.
2. 02_carte.sql applique un seul ALTER TABLE et affiche la structure. Puis 03_verifier.sql doit rendre les mêmes six valeurs que le 01. Vérifier dans SHOW CREATE TABLE les sept noms attendus, la clé primaire id auto-incrémentée et les références.
3. FTP uniquement dans tqg-prive hors Web. Remplacer modele35.php, diagnostic011.php et socle011.php par ceux de ftp/tqg-prive. Conserver les autres fichiers. Recharger les Coulisses 035 et 039 et le diagnostic avec Ctrl+F5. Attendre 13/13, 10 tables et 3 vues attendues, 282 cartes jouables et zéro sens répété dans une étape. Les deux vues retirées de la liste attendue existent encore. Sans enregistrer de modification, contrôler une partie, la recherche siphon, ses quatre cartes et sa voix, les deux fuites, les trois artisans et la navigation entre étapes et collections.
4. Si tout est conforme et qu’aucun outil extérieur ne dépend des deux vues, dans une copie de 04_retrait.sql modifier uniquement SET @ftp58=0 en SET @ftp58=1. Exécuter une fois. Le script revérifie les données et les noms des index puis retire irl32_v_jouable et irl32_v_selection ensemble.
5. 05_final.sql doit donner 1 | 430 | 0 | 0 | 282 | 597. Vérifier les 10 tables et les trois seules vues irl32_v_genres, irl32_v_exemple et irl32_v_carte. Refaire la recette du point 3 puis réautoriser les écritures.

## Structure attendue

| Objet 057 | Nom 058 | Colonnes ou destination |
|---|---|---|
| UNIQUE etape_id | uq_carte_etape_rang | etape_id, rang |
| Nouvelle unicité | uq_carte_etape_sens | etape_id, sens_id |
| INDEX sens_id | ix_carte_sens | sens_id |
| INDEX fk_usage_image | ix_carte_image | image_id |
| FK irl32_carte_ibfk_1 | fk_carte_etape | etape_id vers irl32_etape.id |
| FK irl32_carte_ibfk_2 | fk_carte_sens | sens_id vers irl32_sens.id |
| FK fk_usage_image | fk_carte_image | image_id nullable vers irl32_image.id, ON DELETE RESTRICT |

Les DDL ne sont pas annulables par ROLLBACK. Avant 04, les fichiers 057 restent compatibles avec la nouvelle contrainte. Après retrait, rétablir les deux vues depuis l’export avant de remettre le PHP 057. Pour un retour intégral restaurer le schéma 057 vérifié dans une base propre et ses fichiers ensemble, puis contrôler le diagnostic 10 tables et 5 vues.

## Laboratoire hors production

Dans php058 exécuter php tests/test.php (PDO SQLite) et php tests/diagnostic.php. python tests/lab.py produit le fichier SQL pour --init-file pendant l’initialisation d’une instance MySQL 8.4.13 jetable. Vérifier lab58.recette_terminee sans erreur. Structure de carte 057, clé entrante des exemples, données et vues synthétiques. Le test vérifie refus du doublon avant migration, unicité après migration, conservation des 430 lignes, verrou du retrait et trois vues finales. Les contrôles OVH restent distincts.
