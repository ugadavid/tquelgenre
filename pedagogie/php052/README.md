# TQG-PED-052 · Groupes de la Bibliothèque

Mise à jour incrémentale après 051a. Bibliothèque → Groupe → Collection → Étape → Carte. Le groupe est facultatif. Le Jardin conserve le classement transversal.

## Migration

Sauvegarder la base complète avec ses vues et les fichiers FTP concernés. Fermer les Coulisses et suspendre les écritures jusqu’au contrôle final. Conserver les clés étrangères actives. Dans le dépôt, remplacer BASE_TQG par la base cible. Le ZIP privé contient déjà son nom. Les scripts sont qualifiés et ne consultent pas information_schema. Exécuter un seul fichier à la fois, sans continuer après une erreur ou un résultat inattendu.

1. 01_controle.sql en lecture seule. La recherche de table groupe doit être vide. Dans SHOW CREATE TABLE, vérifier que la clé unique (id,nature) se nomme id dans irl32_collection. Dans irl32_etape, vérifier irl32_etape_ibfk_1 sur (parcours_id,p), l’index parcours_id_2 sur ces deux colonnes et la clé unique (parcours_id,rang). En cas de différence arrêter avant le 02. Dernière ligne attendue 1 | 305 | 0 | 0 | 59 | 0 | 430 | 597 | 282 | 282.
2. 02_groupes.sql crée le groupe et ajoute les deux colonnes facultatives dans la collection. Attendu 1 | 305 | 0 | 0.
3. 03_etapes.sql remplace la clé composée par fk_etape_collection vers irl32_collection(id), retire p et son index. Vérifier la clé dans SHOW CREATE TABLE et le résultat 1 | 59 | 0. Le nom parcours_id reste inchangé pour cette livraison.
4. 04_retrait.sql uniquement après validation du 03. Retire la table de liaison vide, nature et sa clé unique composée. Attendu 1 | 305 | 59 | 430 | 282 | 282. Vérifier que nature a disparu et que fk_collection_groupe est présente.
5. 05_verifier.sql avant toute création de groupe. Attendu 1 | 0 | 305 | 305 | 0 | 59 | 430 | 597 | 282 | 282.

Les DDL sont indépendants. Les indicateurs de préparation vérifient les conditions de départ. Ne pas rejouer un fichier en cas d’exécution partielle. Relever l’erreur et vérifier la structure avant toute reprise. En cas de retour complet, restaurer la base dans un schéma propre et les fichiers sauvegardés ensemble.

## Transfert FTP

Fusionner sans supprimer les autres fichiers. Dans le dossier privé tqg-prive remplacer modele35.php et socle011.php. Dans tqgirl/admin/035 remplacer app.js et index.html. Dans tqgirl/admin/039 remplacer app.js, aide.js et index.html. Les CSS et médias restent inchangés. Recharger les deux interfaces avec Ctrl+F5. Vérifier Diagnostic 13/13, 16 tables et 7 vues.

## Utilisation et recette

Dans la 039, Groupes propose un lien vers la gestion 035. Dans Bibliothèque, utiliser + Groupe, saisir un titre de 1 à 64 caractères. Ajouter une collection libre depuis le groupe, puis une deuxième. Les flèches changent leur ordre. Dans une collection, Changer de groupe propose aussi Sans groupe. Une affectation place la collection en fin de groupe. Détacher conserve les étapes. Supprimer le groupe détache ses collections. Vérifier le filtre Sans groupe et la recherche 039 par titre ou GRP-0001. Vérifier également les 77 fiches à relire et le siphon.

Dupliquer un groupe crée après confirmation des copies indépendantes des collections, étapes, cartes et phrases. Fiches et illustrations restent partagées. Les codes Atlas et classements propres aux collections ne sont pas copiés. Ne pas utiliser cette commande pour un simple déplacement.

## Modèle et tests

irl32_groupe(id INT AUTO_INCREMENT PRIMARY KEY, titre VARCHAR(64) NOT NULL). irl32_collection.groupe_id et rang sont tous deux NULL ou tous deux renseignés avec un rang positif. Le couple est unique dans un groupe. Les trous de rang sont admis. La clé étrangère empêche la suppression directe d’un groupe non vide. L’éditeur détache puis supprime dans la même transaction, avec contrôle de révision.

Recette MySQL 8.4.13 sur la base synthétique 051a de trois étapes, avec tests(ok INT NOT NULL CHECK(ok=1)). Charger tests/fixture.sql, puis les cinq scripts qualifiés et tests/assert.sql. Tests PHP avec PDO SQLite via php tests/test.php. Tests des deux interfaces sous DOM simulé via node tests/ui.cjs. Aucun accès en écriture à OVH.
