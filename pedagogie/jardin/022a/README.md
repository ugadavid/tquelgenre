# TQG-PED-022a · Toutes les branches et actions par lot

Extension autonome de la [022](../022/README.md). Même corpus, mêmes codes et [cartographie initiale](../022/TQG-PED-022-Cartographie.md). Aucune opération sur OVH.

## Reprendre un Jardin

Exporter le JSON dans la 022 puis l’importer dans la 022a. Conserver cette première copie. Les deux éditions utilisent des emplacements locaux distincts. La 022a ajoute un dictionnaire facultatif tags indexé par code de branche. Un JSON avec tags nécessite la 022a. Exporter à nouveau après les modifications.

## Traiter les cartes

1. Filtrer les cartes puis les cocher ou utiliser Tout cocher.
2. Choisir Actions par lot, vérifier la branche de départ et l’état initial. Toutes les branches vise les liens directs des cartes sélectionnées, y compris ceux hors de la famille affichée. Une famille sans lien direct ne figure pas parmi les sources.
3. Choisir un état, Déplacer ou Retirer. Déplacer exige une source précise et conserve les états. Les destinations déjà liées sont ignorées. Retirer efface le lien. Refusé garde une trace.
4. Déplier Voir les changements, contrôler les cartes qui perdraient leur dernière branche puis appliquer. Un clic sur Annuler défait le lot entier. Pour ajouter une branche aux cartes, utiliser Ajouter à la branche sous le sélecteur de destination.

## Toutes les branches

La vue générale affiche les 27 racines et 246 domaines de départ. Le tri est local à chaque fratrie. Un parent peut rester visible comme titre pour situer les résultats. Un même identifiant rencontré dans plusieurs familles ne compte qu’une fois dans la sélection. Cliquer sur un nom pour ouvrir les cartes ou sur le crayon pour modifier la branche.

Cocher les lignes à traiter. Saisir un ou plusieurs tags séparés par des virgules puis choisir + Tags ou − Tags. Les tags sont convertis en minuscules et dédoublonnés. Ils restent attachés aux branches choisies sans transmission aux enfants. Changer les filtres désélectionne les lignes masquées. La recherche de l’arbre accepte aussi les tags.

## Construction et vérification

Utiliser la procédure de la 022 depuis ce dossier avec les entrées privées. Le fichier produit est TQG-PED-022a-Jardin.html. Lancer node test.cjs TQG-PED-022a-Jardin.html pour les contrôles avec DOM simulé. Le guide est aussi inclus dans le HTML. Vérifier visuellement dans le navigateur cible la barre de sélection, les filtres et le dialogue de confirmation.
