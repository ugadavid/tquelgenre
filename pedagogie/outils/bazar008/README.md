# BAZAR-008 · 0.8.0 · Dans la base et les dossiers
 
## Installation 008

Fusionner passage/admin/bazar/ avec le dossier du même nom sur le site de Gustave, puis Ctrl + F5. Aucun SQL à exécuter. Retour possible par restauration de la 007.

Ouvrir Dossiers, choisir une zone ou directement un dossier. Les sous-dossiers précèdent les fichiers. Le poids inclut les descendants. Survoler la taille pour les octets exacts. Retour remonte au parent, le chemin permet de revenir à chaque niveau. Un astérisque indique un relevé partiel. Les noms des fichiers techniques de var et des sessions sont masqués. Les administrateurs Gustave voient les autres noms. Aucun contenu de fichier servi. Les liens symboliques sont ignorés. Les tests PHP incluent tests/navigation.php pour les limites de navigation, les sommes et les noms accentués.

Historique des versions précédentes
 
## Installation 007

Fusionner passage/admin/bazar/ avec le dossier existant du cockpit, puis Ctrl + F5. Session Gustave requise. Ouvrir Dossiers ou #files. Aucun SQL à lancer. Pour revenir en arrière, restaurer le dossier 006.

La requête 007 fonctionne indépendamment de MySQL et limite le relevé aux racines voisines tqgirl et tqg-prive. Le classement public ou privé est celui des chemins configurés. Il ne teste pas les droits HTTP. Les dossiers voix, images, images33 et medias38a sont isolés du privé. Comptage récursif des fichiers ordinaires par chemin, tailles logiques, y compris les fichiers techniques. Les racines ne comptent pas comme sous-dossiers. Pas de lecture du contenu ni de transmission des noms individuels. Les liens sont ignorés et signalés. Limites de 8 s, 50 000 entrées et 40 niveaux. Les résultats incomplets sont indiqués.

Tests locaux avec php tests/dossiers.php et node tests/ecran.cjs (Playwright, variable CHROME si nécessaire). Les notes suivantes concernent les versions antérieures.
 
## Installation 006

Copier tout le contenu de passage/admin/bazar/ du ZIP dans le dossier du même nom. Conserver les fichiers voisins de Gustave. Aucun SQL à lancer. Ctrl + F5 puis ouvrir Tables, un groupe et une table. Le badge rose signale un nom de moins de trois caractères, sauf id toutes casses. Les compteurs de noms et de types peuvent se recouper. Le liseré et le total comptent les colonnes distinctes. Tests MySQL et Chromium dans tests/. Les instructions 003a et 004 ci-dessous concernent uniquement ces anciennes versions.

Le détail charge uniquement les métadonnées de la table ou vue choisie via la session existante. Les tailles décrivent la déclaration ou la capacité et non le volume occupé. Les types variables sans capacité indiquée portent la mention Variable. Les seuils restent dans F1. Liseré de 2 px. Tests MySQL sur table et vue, navigateur avec API simulée et retour au groupe.

Déposer uniquement le répertoire passage/admin/bazar/ complet dans admin/ du site de Gustave. Garder colonnes.sql, objets.sql et comptage.sql dans bazar/ avec api.php. Aucun script à exécuter dans phpMyAdmin. Aucun changement de la page du cockpit. Pour désinstaller, retirer uniquement ce nouveau dossier bazar/.

Ouvrir /admin/ en HTTPS, se connecter chez Gustave, puis ouvrir /admin/bazar/ dans le même navigateur. Actualiser relance la mesure en conservant la vue. Aide avec ? ou F1.

## Conditions

PHP 8.2+ avec PDO MySQL. Le site passage/ et tqg-prive/ sont voisins. Le processus PHP de Gustave doit déjà pouvoir lire le fichier privé tqg-prive/config.php renvoyant host, base, user et password. Port 3306. Si les dossiers diffèrent, adapter le chemin côté serveur sans publier le fichier privé. La session gustave partage le stockage du cockpit et doit avoir csrf et last valides dans les 30 dernières minutes. Tout administrateur connecté à ce cockpit peut consulter les totaux.

## Périmètre

Des requêtes SELECT sur les métadonnées du schéma courant, tous préfixes confondus. Six compteurs visibles par le compte configuré, selon ses droits. Un zéro peut refléter une visibilité limitée. Pas de lecture du contenu des tables, aucune écriture SQL. La page utilise gustave.png du cockpit ou le hibou SVG intégré. Pas de relevé des fichiers.

## Tests hors production

Dans le dépôt, tests/recette.py prépare le scénario SQL à partir de tests/base.sql et de la requête livrée. Réserver ce test à une instance jetable. Sur MySQL 8.4.13, vérifier les six catégories, une vue ajoutée puis le changement de base. Avec Playwright et Chromium, lancer node tests/ecran.cjs avec CHROME pointant sur le navigateur. Les réponses API de ce test graphique sont simulées. Vérifier également php -l passage/admin/bazar/api.php et le refus sans session. Sur hébergement, valider la session, les chemins privés et les totaux avant toute interprétation.

## Navigation 002

Remplacer le contenu de admin/bazar/ puis recharger. Les six compteurs ouvrent les préfixes de la catégorie. Le premier souligné sépare le préfixe du reste du nom. La casse est conservée. Sans séparateur ou sans partie de chaque côté, le nom apparaît dans Sans préfixe. Cette convention suggère des modèles sans analyser les relations. Le détail rassemble toutes les catégories du groupe. Retour revient au niveau supérieur. Le navigateur conserve son historique.

Le client 002 reçoit les noms et catégories en une lecture de métadonnées. Le client 001 reste compatible avec l’API mise à jour. La recette vérifie aussi l’inventaire et l’isolement des bases. Le scénario Chromium teste le passage de deux tables à trois objets, les noms sans préfixe, une catégorie vide et le retour.

## 003 · Colonnes par préfixe

Le client 003 ajoute une lecture groupée de information_schema.COLUMNS. Chaque carte Tables ou Vues totalise séparément ses colonnes visibles BIGINT (y compris UNSIGNED), CHAR (total toutes longueurs), TEXT et MEDIUMBLOB. Les autres types sont exclus. Les vues comptent leurs colonnes exposées même si plusieurs vues reprennent une même source. Aucun contenu de ligne ni volume en octets. Un objet sans métadonnées disponibles entraîne une indication d’indisponibilité pour sa carte. Une visibilité partielle peut réduire les totaux.

Tests complémentaires dans tests/recette.py et tests/ecran.cjs pour la distinction des types, les longueurs et la séparation des catégories. Installer le dossier complet puis actualiser avec Ctrl + F5.

## 003a · Affichage compact

Sur 003, remplacer uniquement les trois fichiers du ZIP dans admin/bazar/ puis actualiser. Aucun changement API ou SQL. Les cartes de préfixes masquent les compteurs nuls et le détail des longueurs. Les données indisponibles restent signalées.

## 004 · Liserés et détail

Depuis 003 ou 003a, copier les trois fichiers du ZIP dans admin/bazar/ et actualiser avec Ctrl + F5. Conserver les autres fichiers. Aucun changement de l’API ni du SQL.

Les cartes des préfixes cumulent les colonnes visibles BIGINT, CHAR, TEXT et MEDIUMBLOB de la catégorie choisie. Dans le détail, le calcul est indépendant pour chaque table et vue. Vert à zéro, orange entre 1 et 15 inclus, rouge dès 16, gris si les métadonnées manquent. Ces seuils indiquent un volume à examiner. La recette Chromium vérifie les bornes, le détail et les retours.
