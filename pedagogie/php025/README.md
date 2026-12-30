# TQG-PED-025 · Les lieux dans le Jardin

Extension de la [024](../php024/README.md) déjà initialisée. [Cartographie et 144 emplois](LIEUX.md). Les six tables de la 024 accueillent M03. Aucune nouvelle table ni commande SQL manuelle. L’initialisation insère seulement les données M03 et ne réinitialise aucun autre axe.

## Déploiement FTP

1. Vérifier que Nature et Domaine s’ouvrent dans la 024 et que les changements sont enregistrés. Sauvegarder la base et les dossiers. Conserver tous les anciens fichiers, dont config.php, galerie20.php, jardin23.php et les fichiers de la 024.
2. Ajouter axes25.php et lieux25.json dans tqg-prive hors de la racine publique. Fusionner le contenu de public avec la racine du site. Ajouter api/v1/jardin25.php et les scripts et la page 25 de admin. Remplacer admin/index.html en dernier. Ne pas publier les guides ou tests sur le site.
3. Recharger /admin/ avec Ctrl + F5. Vérifier 025 dans F1. Ouvrir Jardin puis cliquer sur Initialiser Lieux · M03. Les droits habituels de lecture et écriture sur irl_axe et ses tables sont nécessaires. En cas d’échec, noter la référence, vérifier la 024 et les droits avant de réessayer.
4. Attendre 25 racines et 184 branches. Sur le corpus initial, 127 cartes ont des propositions et 17 restent sans lieu. Les 232 liens sont proposés. Les cartes ajoutées depuis restent sans lieu jusqu’à leur classement.

## Visite et recette

- Cliquer sur Dans la voiture. Le coffre est bien une carte et la boîte à gants ne figure pas parmi les lieux. Le garage privé est séparé du garage automobile. L’atelier et l’accueil appartiennent à ce dernier.
- Essayer Sous l’évier pour croiser Objets et constructions, Plomberie et sanitaires et Cuisine. Les propositions initiales donnent huit cartes. Les choix éditoriaux peuvent faire varier ce total. Vérifier le siphon, puis la salle de bains. Les lieux ne sont pas déduits automatiquement de la situation.
- Éditer seulement la dimension colorée. Les deux autres sont des instantanés en lecture. Les filtres se cumulent. Enregistrer dans MySQL avant de changer de dimension, vérifier la révision et recharger. Les boutons Annuler et Rétablir portent sur la session. Si un autre onglet a enregistré une version plus récente, exporter le brouillon avant de recharger.
- Vérifier les quatre cartes de Mouaip dans Domaine et les décisions dans Nature. Aucun réimport des anciens classements à faire. Les JSON 025 et 024 sont propres à leur axe. Les fichiers 022 et 023 restent réservés au Domaine.
- Les favoris sont locaux au navigateur. Les anciens croisements de la 024 sont repris à la première utilisation sans filtre de lieu. Le nouveau format mémorise les cinq menus et la case de validation.
- En cas de retour à la 024, restaurer son admin/index.html et retirer les nouveaux fichiers publics 025. Conserver les données de M03. La 024 ne les affiche pas.

## Vérification hors production

Dans le dépôt, exécuter node tests/axes.cjs et python tests/base.py depuis php025. Les tests utilisent les propositions de départ et des cartes de test portant les codes et noms du corpus. Ils couvrent les trois vues avec DOM simulé et les clés du modèle 024 adapté à SQLite en mémoire. L’installation PHP/MySQL et le rendu dans Edge restent à contrôler sur l’hébergement.
