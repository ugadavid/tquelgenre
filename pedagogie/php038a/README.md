# TQG-PED-038a · Médias privés sur disque et aide F1

Mise à jour complète après 037 ou 038. Ne pas installer la 038 entre les deux. Seuls les fichiers de la partie publique, de l’activation et de la bascule vont dans le répertoire web. Conserver les modules et dossiers privés précédents.

## Installation

1. Fermer tous les onglets des Coulisses. Sauvegarder la base, tqg-prive et les fichiers publics, notamment admin/index.html, admin/037/index.html, admin/038/index.html et api/v1/coulisses37.php et coulisses38.php si présents. Les copies de base contenant des médias doivent rester privées.
2. Exécuter uniquement installation.sql dans la base de la 037. La nouvelle table irl38a_media ne contient aucun BLOB. Une table vide est normale avant reprise.
3. Déposer les deux nouveaux fichiers de tqg-prive/ à côté des existants modele37.php et modele35.php. PHP crée tqg-prive/medias38a/ automatiquement. Si nécessaire, créer ce dossier hors de la racine publique avec des droits de lecture et écriture pour PHP. Ne jamais le placer dans public/.
4. Fusionner public/ avec la racine du site. Ouvrir /admin/038a/ et se connecter. Vérifier que l’accueil ou la proposition de reprise apparaît. Ne pas encore lancer la reprise.
5. Fusionner activation/ avec la racine du site pour rediriger les entrées 037 et 038 et désactiver leurs deux anciens points d’écriture (HTTP 410). Les API historiques du Studio et de la Galerie et la 035 restent en place. Ne plus ouvrir d’autres versions pour éditer pendant la reprise.
6. Si la reprise est proposée, cliquer sur Transférer et vérifier. Laisser l’onglet ouvert jusqu’à l’accueil. Les opérations se font par lots et chaque ligne est traitée dans une transaction. Une interruption permet de reprendre depuis /admin/038a/. Si le compteur reste bloqué, relever l’erreur et vérifier les droits et la place disponible avant de recommencer. Ne rien purger manuellement.
7. Exécuter controle.sql. Si table_038_presente vaut 1, exécuter séparément la requête indiquée en commentaire. Si elle vaut 0, la 038 est absente. Les trois compteurs de binaires restants 037 et 038 et le compteur de colonnes binaires 038a doivent être à zéro. Le nombre de fichiers distincts 038a concerne les versions du Studio et de la Galerie, hors références propres aux fiches 037.
8. Vérifier MOT-0037, son étoile, ses images et ses prises. Ouvrir F1 puis les quatre rubriques. Déposer une nouvelle proposition, recharger et contrôler sa lecture. Enfin copier bascule/admin/index.html vers admin/index.html et recharger /admin/ avec Ctrl+F5.

Avant la reprise, les fichiers publics sauvegardés peuvent être restaurés. Après son démarrage, ne pas réactiver les anciens scripts seuls. Pour revenir à l’état initial il faut restaurer ensemble la base et les fichiers correspondants, après sauvegarde de tout travail ultérieur.

## Stockage

Les binaires sont des fichiers privés nommés par leur empreinte SHA-256, avec extension .bin. L’API authentifiée fournit le type MIME et le contenu. Aucun chemin arbitraire n’est accepté. Les copies identiques sont mutualisées. L’effacement d’une version contrôle les références restantes en bibliothèque et sur les fiches avant suppression physique. Une copie privée sans référence peut subsister si une écriture SQL échoue après création du fichier. Ne pas supprimer de fichier à la main.

La reprise écrit dans un fichier temporaire privé puis vérifie son empreinte et relit le fichier final avant de libérer la source. Les lignes irl38_media sont transférées dans irl38a_media avec leurs identifiants, crédits et choix. La table historique reste vide. Les colonnes photo et son de irl37_fiche restent NULL pour compatibilité. Les références du choix principal sont dans le JSON meta (pictureHash, audioHash). Aucun DROP. Libérer les valeurs ne garantit pas une réduction immédiate du fichier de tablespace MySQL.

Sauvegarder ensemble la base, medias38a/, images33/ et les répertoires historiques. La bibliothèque 028 garde ses propres fichiers et sa fonction de copie à la demande. Les limites de transfert par version restent de 6 Mo maximum, selon la configuration HTTP. La taille des médias relève de l’hébergement de fichiers.

## Recette hors production

Dans une copie temporaire isolée, placer les dépendances privées 035 et 037 auprès des scripts de cette version. Les tests écrivent exclusivement dans son sous-dossier medias38a de test. Ne jamais utiliser un répertoire réel pour la recette.

    php tests/service.php installation032.sql installation037.sql images33 /tmp/test38a.json installation038.sql
    python tests/zip.py /tmp/test38a.zip
    node tests/interface.cjs /tmp/test38a.json /tmp/test38a.zip

Le test de service utilise PDO SQLite avec adaptation du DDL. Les contrôles Node utilisent un DOM simulé. Pour MySQL 8.4 en base de test vide uniquement, charger 032, 037, 038, installation.sql puis tests/mysql.sql. Vérifier le journal et preuve038a. Les fichiers de recette et les sauvegardes ne sont pas publiables.
