# TQG-PED-055 · Identifiant unique des collections

Après 054. Les deux interfaces utilisent COL- suivi de l’identifiant sur au moins quatre chiffres. La recherche accepte aussi un nombre au format NN.NN comme raccourci numérique, par exemple 13.06 retrouve COL-1306. Aucune valeur Atlas n’est enregistrée ou renvoyée par l’API des collections. Les branches ATL du Jardin sont indépendantes. Les noms et les chemins des médias restent inchangés.

## Déploiement OVH

Exporter la base avec ses vues et sauvegarder les cinq fichiers à remplacer. Fermer les Coulisses et suspendre les écritures. Garder les clés étrangères actives. Les scripts du dépôt utilisent BASE_TQG à remplacer par le nom de la base. Le ZIP privé utilise directement les noms qualifiés.

1. Lancer 01_controle.sql en lecture seule. Dans SHOW CREATE TABLE vérifier code_atlas CHAR(5) et UNIQUE KEY code_atlas sur cette seule colonne. Bilan attendu 1 | 305 | 300 | 5 | 0 | 144 | 430 | 282 | 282 | 282. La comparaison vérifie aussi le point et les zéros initiaux. En cas d’écart, arrêter.
2. Lancer 02_retrait.sql une fois. Le script répète le contrôle puis supprime l’index et la colonne dans un seul ALTER. Si erreur ou operation_bloquee, arrêter. Dans SHOW CREATE TABLE vérifier leur disparition et la présence de uq_groupe_rang et fk_collection_groupe.
3. Lancer 03_verifier.sql. Deux résultats vides pour la colonne et l’index puis 1 | 305 | 144 | 430 | 282 | 282 | 282. Le premier chiffre confirme les effectifs uniquement.
4. Remplacer modele35.php dans tqg-prive puis app.js et index.html dans chaque dossier tqgirl/admin/035 et tqgirl/admin/039. Aucun transfert de médias. Recharger les deux interfaces avec Ctrl+F5. Contrôler Diagnostic 13/13, rechercher COL-1306, 13.06 et COL-6001, puis vérifier Les artisans et les illustrations des deux fuites. Pour un retour complet restaurer la base dans un schéma propre et les fichiers sauvegardés ensemble.

## Recette locale

Sur le socle synthétique 054 avec tests(ok INT NOT NULL CHECK(ok=1)), charger tests/fixture.sql et tester le refus de 02 pour le code divergent. Remettre 00.02 sur id 2 du jeu de test, lancer les trois scripts qualifiés et tests/assert.sql. Comparer les 144 chemins, les 430 liens carte-image et les 305 collections. Seules les assertions de laboratoire inspectent le catalogue MySQL. Exécuter php tests/test.php avec PDO SQLite et node tests/ui.cjs pour les deux interfaces en DOM simulé.
