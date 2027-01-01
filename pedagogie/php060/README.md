# TQG-PED-060 · Exemples

Depuis la 059 uniquement. Conserver un export SQL complet avec vues et une copie des quatre fichiers privés avant intervention. Suspendre les écritures jusqu’au contrôle final. Laisser les clés étrangères actives. Les scripts du dépôt utilisent BASE_TQG, déjà remplacé dans le ZIP privé.

## Ordre dans phpMyAdmin

Arrêter sur erreur, blocage ou résultat inattendu. Les changements de structure sont persistants. Chaque bilan doit donner 1, 597, 0, 0, 430, 282 (prêt, exemples, blancs, orphelins, cartes, jouables).

1. 01 en lecture seule. Vérifier la clé irl32_exemple_ibfk_1 sur carte_id vers irl32_carte(id).
2. 02 remplace la clé par fk_exemple_carte. Vérifier son nom et sa cible dans SHOW CREATE TABLE.
3. 03 fait lire directement irl32_exemple par irl32_v_carte.
4. Transférer les quatre fichiers de ftp/tqg-prive dans le dossier privé existant, modele35.php avant modele37.php puis diagnostic011.php et socle011.php. Aucun SQL dans le site. Vérifier en lecture seule les Coulisses, le diagnostic 13/13, la phrase du siphon et ses exemples. Le diagnostic attend déjà 9 tables et 1 vue, l’ancienne vue existe encore.
5. Seulement après validation, dans une copie de 04 remplacer SET @ftp60=0 par SET @ftp60=1. Exécuter. Le script réapplique la vue des cartes avant de supprimer irl32_v_exemple.
6. 05 doit montrer 9 tables et la seule vue irl32_v_carte pour ce préfixe. Vérifier de nouveau 13/13 et 282 jouables.

Avant retrait, remettre les quatre PHP précédents si nécessaire. Pour un retour complet, restaurer la sauvegarde 059 dans une base de récupération, vérifier puis rétablir ensemble schéma, vues et fichiers 059.

## Validation

Le PHP valide les créations, corrections, lots et copies. Il garde les espaces insécables internes et refuse les phrases blanches, les contrôles ASCII internes et les textes au-delà de 150 caractères après nettoyage des bords. La duplication conserve le texte validé. Aucun CHECK ajouté. La recherche de blancs en SQL est limitée aux scripts de migration. Un import SQL direct contourne le PHP et doit être vérifié avant chargement. Une ligne vide insérée directement pourrait rendre une carte jouable.

Tests locaux du dépôt depuis php060 avec PHP et PDO SQLite via php tests/test.php et php tests/diagnostic.php. tests/lab.py génère le SQL de test pour une instance MySQL 8.4 isolée et vierge, jamais sur le serveur de production. Vérifier la création de lab60.recette_terminee sans erreur.
