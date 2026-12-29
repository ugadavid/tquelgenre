# TQG-PED-016 · La Galerie privée des Coulisses

Mise à jour FTP de 015. Les dix emplacements du corpus 009 restent distincts. Le robinet isolé et la goutte au bec du robinet ont chacun leur sélection. Aucun SQL à importer. Le transfert seul ne modifie aucune donnée.

## Installation

Sauvegarder admin/index.html. Garder les fichiers existants, notamment micro14.js, le Studio 015, la relecture 012, les protections et la configuration. Copier les cinq fichiers individuellement.

1. Déposer tqg-prive/galerie16.php à côté de config.php, hors du web. PHP crée le dossier privé images au premier dépôt. Au besoin créer tqg-prive/images à côté de voix et donner au compte PHP les droits de lecture et écriture.
2. Copier public/api/v1/galerie16.php dans api/v1/ du site.
3. Copier public/admin/ouvrir16.js et coulisses16.js dans admin/.
4. Remplacer admin/index.html en dernier avec public/admin/index.html.
5. Fermer les anciens onglets, faire Ctrl + F5 dans les Coulisses, ouvrir Galerie puis F1 → Version. Vérifier 016 pour l’interface et le catalogue Galerie. Le Studio reste en 015 et la relecture en 012.

Rétablir l’index précédent permet de retrouver 015 sans supprimer les fichiers ni les décisions. Cette ancienne interface ignore les images en base. Sauvegarder ensemble la base et les dossiers privés.

## Du premier essai au choix

- Filtrer sur À illustrer. Ouvrir « Siphon sous un évier » puis choisir un PNG, JPEG ou WebP de 12 Mo et 40 mégapixels maximum. Le navigateur crée une copie PNG statique, sans agrandir la source, avec un grand côté de 1536 px maximum. Il réduit encore les dimensions si nécessaire pour passer sous 1,9 Mo. Conserver le fichier source sur son ordinateur.
- Examiner l’aperçu. Décrire ce que montre l’image dans le texte alternatif, indiquer l’auteur et la provenance puis cliquer sur Déposer dans ma galerie. L’aperçu seul disparaît à la fermeture. Le crédit est privé et ne vaut pas autorisation de diffusion.
- Vérifier le retour avec référence. Déposer une deuxième proposition, comparer et cliquer sur Retenir. Le choix peut être remplacé. Télécharger le PNG pour récupérer la copie conservée. Corriger le texte enregistre la nouvelle description de cette proposition.
- Actualiser et vérifier le filtre Retenues puis l’Observatoire. La pastille de relecture reste indépendante. Retirer le choix garde les fichiers. Effacer exige une confirmation et concerne une proposition non retenue. Un PNG partagé reste disponible sur les autres fiches. Le dernier retrait supprime le fichier privé si aucune autre référence ne le protège.
- En démo, les essais locaux restent limités à 400 Ko. Aucune image n’est publiée dans le jeu, envoyée au Labo ou incluse dans l’export JSON.

## Stockage et diagnostic

Le navigateur communique avec galerie16.php via la session privée des Coulisses. PHP vérifie le PNG, ses dimensions et ses blocs, retire les métadonnées et contrôle son empreinte SHA-256. Le fichier est conservé dans tqg-prive/images. La base associe les tables irl_med_fichier, irl_med_image et irl_med_credit. Le journal irl_med_validation conserve les propositions, textes, choix et retraits par illustration. irl_med_illustration pointe vers l’image retenue. Une fiche est prévue, en brouillon ou validée. Les traces de décision restent après effacement. Aucun droit applicatif n’est ajouté.

En cas de conflit, actualiser la galerie et vérifier les propositions avant de réessayer. En cas de refus HTTP vérifier la session, les versions, les limites PHP de formulaire et les droits du dossier privé. PHP doit disposer de zlib. Conserver la référence affichée. Après une interruption disque, rapprocher les fichiers .pending ou .part de la base avant toute intervention.

Essais locaux sur images synthétiques avec le client JS et PHP HTTP, base SQLite de test et rejeu des requêtes sur MySQL 8.4.13. Contrôles de sélection, changement, texte, lecture, partage, effacement, conflit, format incorrect et session. Interface contrôlée avec données simulées. La recette visuelle dans le navigateur et le transfert réel sur OVH restent à effectuer.
