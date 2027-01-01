# TQG-PED-064 · Retrait des révisions globales

Livraison différentielle pour la 063. Aucune migration SQL. La correction d’un exemple compare encore la phrase d’origine et verrouille uniquement la ligne concernée sur MySQL. Les transactions, validations PHP, contrôles d’accès et références de diagnostic restent en place. Le contrôle distinct de l’ancien outil de reprise 043 est hors périmètre.

Les lectures et écritures des Coulisses ne calculent plus d’empreinte sur huit ou neuf tables. Les fiches enrichies utilisent la requête des sens et la liste des audios est chargée une seule fois. La lecture initiale charge toujours la Bibliothèque complète. Deux onglets modifiant le même champ peuvent désormais écraser une modification précédente. Actualiser avant de reprendre une ancienne fiche.

## FTP

Fermer les onglets des Coulisses et sauvegarder les six fichiers PHP et admin/039/index.html de la 063. Pendant le transfert, suspendre les écritures. Respecter les chemins sous ftp et garder tqg-prive hors de la racine publique.

1. Envoyer les cinq nouveaux scripts de tqgirl/admin/039.
2. Remplacer dans tqg-prive les fichiers modele35.php, modele37.php, modele38a.php et galerie46.php puis dans tqgirl/api/v1 les deux fichiers coulisses35.php et coulisses38a.php.
3. Remplacer tqgirl/admin/039/index.html en dernier. Conserver les anciens scripts et les styles de la 063. Recharger avec Ctrl+F5.
4. Vérifier 13/13, Les artisans, les 77 fiches à relire et le son du siphon. Basculer deux fois le favori du siphon avec sauvegarde et rechargement entre les deux. Vérifier les illustrations des deux fuites et le contrôle des 144 images. Dans Réseau, aucune propriété revision dans les échanges des deux API. La référence MySQL peut toujours changer.

Pour revenir à la 063, restaurer ensemble les six PHP et index.html sauvegardés puis recharger.

## Tests locaux

PHP 8.4.27, six vérifications de syntaxe et php tests/modele.php avec PDO SQLite en mémoire. Groupe, fiche, annulation de transaction, exemple concurrent, légende et détachement d’un son partagé. Chromium et Playwright avec API simulées sur ordinateur et mobile via `CHROME=/chemin/chrome MEDIA=/chemin/ressources node tests/recette.cjs`. Ressources de la 039 avec les styles et repères 063 et duo.webp. Test OVH MySQL à effectuer après déploiement.
