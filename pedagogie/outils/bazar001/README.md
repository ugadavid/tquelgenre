# BAZAR-001 · Dans la base

Déposer uniquement le répertoire passage/admin/bazar/ complet dans admin/ du site de Gustave. Garder comptage.sql dans bazar/ avec api.php. Aucun script à exécuter dans phpMyAdmin. Aucun changement de la page du cockpit. Pour désinstaller, retirer uniquement ce nouveau dossier bazar/.

Ouvrir /admin/ en HTTPS, se connecter chez Gustave, puis ouvrir /admin/bazar/ dans le même navigateur. Actualiser relance la mesure. Aide avec ? ou F1.

## Conditions

PHP 8.2+ avec PDO MySQL. Le site passage/ et tqg-prive/ sont voisins. Le processus PHP de Gustave doit déjà pouvoir lire le fichier privé tqg-prive/config.php renvoyant host, base, user et password. Port 3306. Si les dossiers diffèrent, adapter le chemin côté serveur sans publier le fichier privé. La session gustave partage le stockage du cockpit et doit avoir csrf et last valides dans les 30 dernières minutes. Tout administrateur connecté à ce cockpit peut consulter les totaux.

## Périmètre

Une requête SELECT sur les métadonnées du schéma courant, tous préfixes confondus. Six compteurs visibles par le compte configuré, selon ses droits. Un zéro peut refléter une visibilité limitée. Pas de lecture du contenu des tables, aucune écriture SQL. La page utilise gustave.png du cockpit ou le hibou SVG intégré. Pas de relevé des fichiers.

## Tests hors production

Dans le dépôt, tests/recette.py prépare le scénario SQL à partir de tests/base.sql et de la requête livrée. Réserver ce test à une instance jetable. Sur MySQL 8.4.13, vérifier les six catégories, une vue ajoutée puis le changement de base. Avec Playwright et Chromium, lancer node tests/ecran.cjs avec CHROME pointant sur le navigateur. Les réponses API de ce test graphique sont simulées. Vérifier également php -l passage/admin/bazar/api.php et le refus sans session. Sur hébergement, valider la session, les chemins privés et les totaux avant toute interprétation.
