# TQG-PED-063 · Se repérer dans la Bibliothèque

Mise à jour des Coulisses 039 sur la 062 validée. Bibliothèque violette, groupe bleu, collection turquoise, étape orange, carte rose et fiche du dictionnaire jaune. Les libellés, codes et liens vers les parents distinguent aussi les homonymes. Le fil reste visible au défilement sur grand écran. Les commandes communes et l’aide sont réunies dans la barre des Coulisses.

## Installation OVH

1. Sauvegarder admin/039/index.html de la 062.
2. Depuis ftp/tqgirl/admin/039/ envoyer aide63.js, app63.js, edition63.js, reperes63.js, cadre63.css, couleurs63.css et edition63.css dans admin/039/.
3. Envoyer index.html en dernier. Conserver les anciens fichiers, admin/duo.webp et les modules média existants. Aucun changement SQL ou PHP.
4. Recharger /admin/039/#edition/books avec Ctrl+F5. Ouvrir Les artisans, vérifier les trois collections et les retours du fil. Vérifier une collection sans groupe, une étape, une carte et la fiche du siphon. Contrôler F1 et le diagnostic 13/13.

Pour revenir à la 062, remettre son index.html puis recharger.

## Recette locale

Chromium avec API simulées sur ordinateur et mobile, dont deux collections homonymes dans des groupes différents. Les données de démonstration restent locales. Validation OVH à faire après transfert.

Dans le dépôt avec Playwright installé, lancer `CHROME=/chemin/chrome MEDIA=/chemin/ressources node tests/recette.cjs`. Réunir dans le répertoire de ressources les modules média de la 039 et duo.webp.
