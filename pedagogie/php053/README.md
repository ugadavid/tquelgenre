# TQG-PED-053 · Étape et collection

Après 052. Bibliothèque → Groupe → Collection → Étape → Carte. La colonne irl32_etape.collection_id référence irl32_collection.id via fk_etape_collection. La clé unique uq_collection_rang porte sur collection_id et rang. Les réponses API steps exposent collection_id. Les interfaces 035 et 039 utilisent ce nom. Les anciennes archives gardent leurs schémas historiques.

## Déploiement

Sauvegarder la base complète avec ses vues et les cinq fichiers concernés. Fermer les Coulisses et suspendre les écritures. Garder les contrôles de clés étrangères actifs. Dans le dépôt, remplacer BASE_TQG par la base cible. Le ZIP privé est déjà configuré. Exécuter un fichier entier à la fois et arrêter à la première erreur.

1. 01_controle.sql en lecture seule. Vérifier la clé fk_etape_collection vers irl32_collection(id), la colonne parcours_id et la clé unique parcours_id sur (parcours_id,rang). Conserver le détail des trois collections de « Les artisans » et leur ordre. Dernière ligne attendue 1 | 305 | 59 | 0 | 3 | 430 | 597 | 282 | 282.
2. 02_renommer.sql après contrôle uniquement. Un seul ALTER renomme la colonne et l’index. Vérifier SHOW CREATE TABLE, la colonne collection_id, la clé unique uq_collection_rang et la clé étrangère fk_etape_collection. Si operation_bloquee apparaît, arrêter. Ne pas rejouer le renommage.
3. 03_verifier.sql doit retrouver le même bilan et les mêmes collections dans le même ordre. En cas d’interruption après le renommage, reprendre au contrôle 03.
4. Transférer ftp/tqg-prive/modele35.php dans tqg-prive puis app.js et index.html dans chacun des répertoires publics tqgirl/admin/035 et tqgirl/admin/039. Recharger les deux interfaces avec Ctrl+F5. Contrôler Diagnostic 13/13, Les artisans, les étapes, les exemples du siphon et la recherche d’une étape. En cas de retour complet, restaurer ensemble la base dans un schéma propre et les fichiers sauvegardés.

## Recette locale

Base synthétique 052 après ses assertions, tests/fixture.sql, scripts qualifiés 01 à 03 puis tests/assert.sql sous MySQL 8.4.13. Comparaison des 59 étapes et de l’ordre des trois collections du groupe de test. Vérification automatique de la FK et de l’index uniquement en laboratoire. Aucun accès à information_schema dans les scripts livrés sur OVH. PHP avec PDO SQLite via php tests/test.php (modele37.php inchangé inclus dans le dépôt pour la recette), JavaScript via node tests/ui.cjs avec DOM simulé.
