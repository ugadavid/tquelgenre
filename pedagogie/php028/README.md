# TQG-PED-028 · Bibliothèque et observatoire des besoins lexicaux

## Installer sur une 027 fonctionnelle

Sauvegarder le brouillon dans MySQL, exporter le JSON et conserver une copie de l’ancien index. Fermer les onglets Collections. Copier les six fichiers de public/admin dans le dossier admin existant, index.html en dernier, sans supprimer les anciens fichiers. Conserver ce guide hors du site. L’API collections26.php reste en place. Aucun SQL, aucun réimport. Ctrl + F5 dans les Coulisses puis ouvrir Collections.

## Explorer

La bibliothèque montre les collections de la base ou du brouillon. Rechercher un titre ou un nom, trier par couverture ou nombre de besoins, puis ouvrir une vignette. La couverture compte les identifiants de cartes disponibles parmi les entrées résolues, règles et exclusions comprises. Elle ne mesure ni les médias ni la relecture.

Dans Besoins lexicaux, sélectionner Partagés, puis ouvrir un nom. La recherche porte sur le nom, le code et les exemples. Un filtre de collection limite les candidats, mais le nombre de parcours et les exemples restent globaux. Les compteurs du haut portent sur toute la bibliothèque. Le total des dix premiers suit le tri et les filtres. Un même identifiant de besoin compte une fois par collection. Deux sens portant des identifiants différents restent séparés.

## Modifier

Corriger le nom ou rattacher une carte existante affecte tous les parcours concernés. Vérifier les exemples et le genre avant confirmation. Les exemples restent locaux. Pour revenir sur un changement, utiliser Annuler. Enregistrer dans MySQL puis attendre la confirmation avant de recharger. Les boutons d’ajout de la 027 restent accessibles dans la bibliothèque.

## Vérifier et dépanner

Sur les quatre parcours initiaux avec la clé du logement distincte, attendre 77 besoins dont 27 partagés pour 114 entrées. Chercher tiroir, vérifier les trois exemples puis ouvrir un parcours et revenir à l’observatoire. Les chiffres évoluent avec les modifications. Si l’affichage reste ancien, fermer les anciens onglets et vérifier collections28.html. En cas d’erreur de sauvegarde, exporter le brouillon et noter la référence avant toute actualisation. Restaurer l’ancien index rétablit l’accès 027 sans annuler les données déjà enregistrées.

Test depuis php028 avec les dossiers voisins php023 à php026 disponibles, via node tests/biblio.cjs. DOM, carte de rattachement et écriture simulés. Recette sur navigateur et hébergement réel à effectuer.
