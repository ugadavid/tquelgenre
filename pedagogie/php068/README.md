# TQG-PED-068 · Noms définitifs du stockage et du diagnostic

Correctif de la 067 après retrait des archives OVH. Le dossier images/ de l’ancien catalogue doit déjà avoir été déplacé hors de tqg-prive. Les références MySQL commencent déjà par images/. Aucun SQL, aucun média à transférer.

## Bascule FTP

1. Fermer les Coulisses et sauvegarder les fichiers de la 067 qui seront remplacés, soit tqg-prive/coulisses/images.php, tqgirl/api/v1/index.php et tqgirl/admin/js/aide.js. Garder les deux PHP 011 jusqu’au contrôle final.
2. Ajouter socle.php et diagnostic.php dans tqg-prive. Ce sont les successeurs des fichiers 011. Ne pas les mettre dans le site public.
3. Vérifier que tqg-prive/images est libre. En cas de collision, arrêter sans fusionner. Dans FileZilla, renommer sur le serveur tqg-prive/images33 en images. Les images sont momentanément indisponibles jusqu’à l’étape suivante.
4. Remplacer tqg-prive/coulisses/images.php, puis tqgirl/api/v1/index.php et tqgirl/admin/js/aide.js. Transférer uniquement les fichiers indiqués, sans synchronisation destructive.
5. Recharger /admin/diagnostic/ et /admin/ avec Ctrl+F5. Attendu sur la référence actuelle, 13/13, 144 illustrations, 1 son et 0 anomalie. Vérifier les deux fuites, le siphon et le contrôle de la Galerie.
6. Si tout est bon, déplacer uniquement diagnostic011.php et socle011.php dans tqg-retraite/avant-068 hors du site puis refaire le diagnostic.

## Retour à la 067

Fermer les Coulisses. Restaurer les deux PHP 011 si déplacés, renommer images en images33 et restaurer les trois fichiers sauvegardés. Garder les médias ajoutés entre-temps. Ne pas réintroduire les archives de PNG.

## Vérifications locales

Copie jetable des versions 065 à 067 avec 144 WebP et le WAV du dernier export. Appliquer le correctif et les renommages, puis lancer php tests/diagnostic.php et php tests/galerie.php avec PDO SQLite. Le second test crée et supprime une image de test sur cette copie isolée. Diagnostic avec résultats SQL simulés et contrôle négatif, import en sous-dossier, rattachement, détachement et retrait validés. Recette Chromium 067 rejouée sur la 068 avec API simulées. OVH à valider après installation.
