# TQG-PED-027 · Deux collections à ajouter

La 026 doit déjà fonctionner. On conserve son API, ses fichiers et sa base. Aucune migration SQL. M04 reste en sommeil.

1. Exporte ta bibliothèque actuelle et sauvegarde ton index 026.
2. En FTP, copie les six fichiers de public/admin dans le dossier admin existant, index.html en dernier. Ne supprime rien. Les deux documents Markdown restent chez toi.
3. Actualise les Coulisses avec Ctrl + F5 puis ouvre Collections. Si la bibliothèque est vide, utilise « Initialiser la bibliothèque 026 ».
4. Clique sur « Ajouter les deux parcours ». Vérifie les rapprochements proposés, en particulier « clé ». Pour la porte du logement, garde un besoin distinct de la clé du garage. En cas de doute sur un besoin renommé ou remplacé, vérifie le sens avant de partager sa fiche.
5. Clique sur « Ajouter au brouillon ». Contrôle les étapes et les exemples. Tu peux annuler avant de cliquer sur « Enregistrer dans MySQL ». Recharge pour vérifier la persistance. Sur une 026 intacte tu obtiens quatre collections et 77 besoins distincts si tu conserves les 42 nouveaux besoins.
6. « Les 35 de la cuisine » compare les propositions initiales. « À créer » suit les modifications du brouillon. Une entrée à créer reste un besoin éditorial jusqu’au rattachement à une carte jouable.

L’import ignore un parcours de même titre, avec le même premier besoin inédit et son exemple, ou avec au moins 28 couples étape/exemple identiques. Vérifie les parcours largement réécrits ou les homonymes. Restaurer l’index 026 rétablit l’ancienne interface sans annuler une sauvegarde MySQL.

[Tableau et parcours complets](REEMPLOI.md)

Depuis php027, lancer `node tests/import.cjs` avec les dossiers voisins php023 à php026. Le test utilise un DOM et une sauvegarde simulés. Valider ensuite dans le navigateur avec le serveur réel.
