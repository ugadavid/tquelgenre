# TQG-PED-062 · Bibliothèque intégrée

Départ production 061. Aucun changement SQL ou PHP. L’éditeur utilise toujours api/v1/coulisses35.php pour sa révision et ses écritures. Les fiches, le Studio et la Galerie utilisent leur API actuelle. Les deux lectures sont renouvelées après enregistrement. L’édition ne charge aucune page de /admin/035/.

## Installation

1. Sauvegarder localement l’ancien index.html de tqgirl/admin/039. Fermer les brouillons.
2. Depuis ftp/tqgirl/admin/039, ajouter app62.js, aide62.js, edition62.js et edition62.css dans ce même répertoire sur OVH.
3. Remplacer index.html en dernier. Ne pas synchroniser avec suppression. Conserver tous les autres fichiers, les API et la 035. Actualiser avec Ctrl + F5.
4. Retour interface possible avec le seul ancien index.html. Les corrections de données déjà enregistrées restent en base.

## Parcours de contrôle

- Ouvrir Bibliothèque puis Les artisans. Vérifier les trois collections dans l’ordre. Entrer dans une collection et une étape, tester une carte, revenir. Les deux ou trois colonnes sont disponibles dans l’éditeur.
- Depuis la recherche, ouvrir une collection puis Modifier la collection. Les listes Groupes, Collections et Dictionnaire permettent aussi de créer directement.
- Vérifier les commandes de groupe (associer, détacher, ordonner), collection (affecter, ajouter une étape), étape (ajouter, déplacer ou retirer une carte), ainsi que renommer, dupliquer et supprimer. Les déplacements sont immédiats. Tester les écritures uniquement sur du contenu d’essai.
- Ouvrir le dictionnaire de la Bibliothèque, filtrer, consulter les sens similaires et ouvrir une fiche complète. Vérifier les exemples, favoris, relecture et audio du siphon. Contrôler que la Galerie ouvre la bonne carte pour chaque fuite.
- Vérifier le tableau de bord, les quatre rubriques d’aide et le diagnostic 13/13. Pour tester une correction, vérifier sa persistance après actualisation et remettre le texte d’origine.
- URL directe de la Bibliothèque dans /admin/039/#edition/books. Les liens #sense existants restent valides.

## Recette locale

Le dépôt contient tests/recette.cjs. Avec Playwright, définir MEDIA vers la copie locale de admin/039 contenant les scripts média d’origine et CHROME vers Chromium, puis lancer node tests/recette.cjs. Les API sont simulées, aucune requête de production. Les enregistrements réels, la session OVH et les suppressions définitives restent hors test local.
