# TQG-PED-022b · Ajout multiple

Exporter le JSON de la 022a et l’importer dans la 022b. Les copies locales restent séparées. La sélection passée ne figure pas dans le JSON. Recocher les cartes attendues, y compris celles déjà liées si plus simple.

Dans la 022a, le bouton de fiche ajoutait uniquement la carte ouverte et vidait la sélection. Créer une branche faisait aussi perdre la sélection. Désormais les deux boutons d’ajout affichent le nombre de cartes cochées et partagent la destination. Le glisser-déposer suit les coches. Sans coche, la fiche et le glisser-déposer restent individuels. Créer une branche avec des cartes cochées prépare la destination sans écrire de lien avant confirmation.

Dans Actions par lot, choisir Ajouter un lien puis la destination. Les liens actifs existants gardent leur état, les refus demandent confirmation. Après application, le bilan compte les liens directs et permet d’ouvrir la branche. Annuler défait uniquement les ajouts du dernier lot. Les autres actions de la fiche restent individuelles.

[Guide de la vue générale et des tags](../022a/README.md). Construction selon la [022](../022/README.md) dans ce dossier. Contrôles Node avec DOM simulé sur le HTML généré.

~~~sh
node test.cjs TQG-PED-022b-Jardin.html
node lot.cjs TQG-PED-022b-Jardin.html
~~~

Recette dans Edge · Cocher quatre cartes dont sol, créer Mouaip et vérifier le nombre affiché sur les deux boutons. Ajouter depuis la fiche puis ouvrir Mouaip. Attendre quatre liens directs et quatre cartes. Répéter avec un lien existant, exporter puis réimporter. Vérifier trois ajouts et quatre cartes au total.
