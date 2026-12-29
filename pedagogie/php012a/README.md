# TQG-PED-012a · Aide des Coulisses

Correctif de l’interface 012 du 29 décembre 2026. Nécessite 012 déjà installée. Les scripts PHP, le schéma MySQL, la configuration et le diagnostic restent inchangés.

## Installation FTP

Enregistrer tout travail en cours. Sauvegarder admin/coulisses12.js puis remplacer uniquement ce fichier par public/admin/coulisses12.js dans la racine du domaine. Ouvrir /admin/ et actualiser avec Ctrl + F5. Vérifier dans ? → Version que l’interface affiche TQG-PED-012a. La page de connexion et l’API gardent leur numéro 012. Pour revenir en arrière, restaurer le fichier sauvegardé et actualiser.

## Utilisation

Le bouton ? ouvre l’aide. F1 permet aussi de l’ouvrir depuis une fenêtre de relecture et de la fermer. Échap ou la croix ferment l’aide seule. Les raccourcis de relecture sont suspendus pendant sa consultation.

- **Présentation** propose une pastille d’entraînement indépendante. Cliquer sur Consulté, essayer une note et choisir À revoir. L’exercice est réinitialisé à chaque ouverture et n’écrit rien dans le journal. Le guide explique aussi les six états, la sélection pour GPTouille, les sauvegardes et les sept espaces.
- **Raccourcis** précise quand employer les chiffres, les flèches, la recherche, la validation et l’annulation.
- **Version** distingue la version de l’interface de celle de l’API et affiche le mode actif et la référence de la dernière réponse.
- **Outils** décrit les composants, la police et sa licence et donne accès au diagnostic.

Pour changer une vraie décision, sortir de l’aide, ouvrir une fiche puis cliquer sur sa pastille en haut à gauche des flèches. Saisir la note avant de choisir l’état. Le mode personnel nécessite une connexion. Le guide ne prolonge pas la session.

## Vérification

Sur une copie à données fictives dans Chromium, F1 depuis une note en cours, passage à À revoir dans l’exercice, visite des quatre rubriques et fermeture par Échap. Le texte et le focus étaient conservés. Une nouvelle ouverture a réinitialisé l’exercice. Présentation vérifiée dans un cadre de 360 pixels. Aucun accès à la base de production requis pour ces essais.
