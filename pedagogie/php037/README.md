# TQG-PED-037 · Accueil des Coulisses

## Installation après 035

1. Sauvegarder la base et télécharger une copie du fichier actuel admin/index.html. Dupliquer ce même fichier sur le serveur sous admin/historique028.html, dans le même dossier pour conserver ses chemins relatifs.
2. Dans phpMyAdmin, sélectionner la base de la 035. Exécuter uniquement installation.sql. Une table irl37_fiche est ajoutée. Le résultat initial attendu est 0 fiche enrichie. Ne pas rejouer 032.
3. Déposer tqg-prive/modele37.php à côté de modele35.php dans le répertoire privé existant. Conserver config.php, definitions35.json, images33 et var. Copier le contenu de public/ à la racine du site, en fusionnant les répertoires. Seuls admin/037/ et api/v1/coulisses37.php sont ajoutés. Garder la 035 et son API.
4. Ouvrir /admin/037/ avec la clé habituelle. Vérifier la connexion, les collections personnelles et la fiche MOT-0037. Relever son état initial, basculer le favori, enregistrer puis recharger. Restaurer le choix initial et enregistrer. Ces deux gestes laissent des traces dans l’historique. Vérifier les accès 035 et historique028.html.
5. Pour activer l’accueil, copier bascule/admin/index.html vers admin/index.html. Actualiser /admin/ avec Ctrl+F5. L’adresse /admin/#sense/37 mène directement à la fiche. Pour revenir en arrière, restaurer le fichier d’accueil sauvegardé. Cela ne défait aucune modification MySQL.

Ne pas publier ce guide, les scripts SQL, les tests ou le dossier privé dans le répertoire web.

## Utilisation

Ctrl+K recherche les fiches MOT, collections COL, étapes ETP, usages USG, branches et besoins BES. Les favoris ont leur propre vue. Une fiche ouverte accepte les modifications à droite. Enregistrer dans MySQL valide le brouillon de la fiche en une transaction. Une modification concurrente du corpus entraîne un refus. Copier ses changements avant de recharger. Après une coupure, relire avant de recommencer. La référence et la phase figurent dans les journaux privés.

Identité, exemples, texte alternatif et branches utilisent irl32_. Les nouvelles phrases n’ont pas de genre illustré par défaut. Pour préciser le genre, créer des fiches, convertir des besoins ou éditer la structure des collections, utiliser les liens 035. Le test de carte est un aperçu. L’historique de la 037 garde les 30 derniers lots de champs modifiés par fiche. Les notes et favoris sont communs au compte des Coulisses.

Pluriel, statut, notes, favoris, crédits et médias sont dans irl37_fiche. Une image et une prise par sens, 1 Mio chacune. Images PNG, JPEG ou WebP, audio WAV, MP3 (ID3 ou FF FB), Ogg ou WebM. Le remplacement écrase la version importée en 037. Conserver ses originaux. Restaurer la miniature rétablit la référence antérieure. La 035 ne sait pas afficher une référence fiche37. Les images propres à un usage restent prioritaires dans les vues de jeu. Le Studio et la Galerie 028 conservent leurs données séparées. La synthèse vocale dépend du navigateur et peut utiliser un service distant.

## Recette hors production

Dans une copie de travail, ajouter modele35.php et definitions35.json de php035/tqg-prive à tqg-prive. Exécuter les commandes suivantes avec les chemins privés de recette.

    php tests/service.php installation032.sql images33 /tmp/sample37
    node tests/interface.cjs /tmp/sample37

Le premier test utilise SQLite en mémoire avec adaptation du DDL. Le second simule DOM et API. Pour la recette SQL MySQL 8.4 en base jetable vide, charger la 032, deux fois installation.sql puis tests/mysql.sql. Ne jamais utiliser tests/mysql.sql sur le site. La table preuve037 matérialise la fin du scénario, vérifier aussi le journal sans erreur.
