# TQG-PED-015 · Où garder ma voix ?

Mise à jour FTP du Studio 014a installé. Aucun SQL à exécuter. Ne pas supprimer micro14.js, la configuration, les dossiers privés ou les anciennes prises. Sauvegarder l’index actuel, les fichiers audio et la base avant toute opération de déplacement.

## Installer

1. Copier tqg-prive/voix15.php à côté de voix14a.php, hors du web.
2. Copier public/api/v1/studio15.php dans api/v1/ du site.
3. Copier public/admin/ouvrir15.js et coulisses15.js dans admin/.
4. Remplacer admin/index.html par public/admin/index.html en dernier. Fermer les onglets précédents.
5. Ouvrir les Coulisses en HTTPS, Ctrl + F5 puis F1 → Version. Vérifier 015 pour l’interface et le catalogue. La relecture reste en 012.

Le transfert seul ne modifie aucun son. Revenir à l’ancien index restaure l’interface précédente, qui ignore les nouveaux statuts et peut afficher un optimisé comme original. Éviter les écritures depuis les anciennes versions. Un retour d’interface ne restaure aucun WAV retiré.

## Une nouvelle prise

Sous les lecteurs A et B, choisir le stockage avant le dépôt. Cocher « Mémoriser sur ce navigateur » pour le réutiliser après fermeture, quel que soit le micro. Décocher pour revenir aux deux WAV au prochain chargement.

| Choix | Sur le serveur | Sur le PC |
|---|---|---|
| Les deux (défaut) | Original et rendu, un seul WAV si identiques | Rien d’automatique |
| Optimisé seul | B uniquement, après confirmation | Télécharger A avant dépôt pour en garder une copie |
| Original seul | A uniquement, retravaillable | Rien d’automatique |
| ZI | B uniquement | A et sa fiche JSON vérifiés avant envoi |

A est le WAV du Studio. Pour un import non natif il s’agit du son converti en mono PCM. Un WAV natif est repris à l’identique. Un rendu B identique à A contient les mêmes octets. Les modes de dépôt ne purgent jamais une prise déjà enregistrée. Retravailler ajoute un rendu au son source en ligne.

## Dossier ZI

Sur ZI, utiliser Chrome ou Edge sur ordinateur et choisir un dossier dédié, par exemple TQuelGenre/Originaux. Le navigateur demande l’autorisation. Le Studio ne peut pas identifier la machine ou garantir que le dossier choisi est sur le bon disque. Le nom du dossier est affiché et son accès reste en mémoire pour la séance. Si le sélecteur est indisponible ou refusé, le mode ZI s’arrête sans basculer vers un autre mode.

Le fichier TQG-<empreinte SHA-256>.wav est accompagné d’une fiche JSON avec le texte, les identifiants, le débit et les empreintes. Garder les deux ensemble. Le Studio relit les fichiers et compare les empreintes. Un fichier non vide différent n’est jamais remplacé. Une erreur peut laisser une copie locale même si le dépôt échoue. Après vérification, Écouter sur ZI relit l’original depuis ce dossier. Le badge d’archive indique une vérification passée. Prévoir une deuxième sauvegarde du dossier.

## Déplacer une ancienne prise, une à la fois

1. Dans Mes prises, écouter les rendus. Si seul l’original existe, utiliser Retravailler puis déposer un rendu distinct.
2. Ouvrir Archiver l’original sur ZI, vérifier le dossier puis cliquer sur Garder suivi de l’identifiant du rendu souhaité.
3. Le Studio télécharge et vérifie l’original. Annuler à la confirmation laisse la copie sur ZI et l’original en ligne. Confirmer pour retirer l’original du serveur après une dernière relecture locale.
4. Le rendu choisi devient le son principal en ligne. Les autres rendus et l’étoile sont conservés. Une prise alignée ou liée à une autorisation est protégée. Vérifier Optimisé et Écouter sur ZI après actualisation. Effacer agit uniquement sur les sons en ligne.

## Fonctionnement et recette

Le navigateur confirme l’empreinte relue. PHP ne peut pas inspecter le disque distant. Les chemins locaux restent privés. Le mode, les empreintes et les réglages applicables sont tracés dans irl_med_validation, décision stockage-015. Le fichier principal reste accessible via master_ref. Pour un déplacement, les liens des autres rendus sont rattachés au nouveau principal et le lien historique avec l’original est conservé dans la validation. Le serveur compare les empreintes et les rendus sous verrou. Le retrait sur disque utilise un renommage temporaire puis une suppression après validation SQL. Si une interruption laisse un fichier .pending, vérifier les références en base avant toute intervention. Ne jamais purger le dossier en bloc.

Essais locaux sur WAV synthétiques avec adaptateur disque simulant le sélecteur, client JS et PHP HTTP avec SQLite, rejeu des requêtes de déplacement sous MySQL 8.4.13. Quatre politiques, mémorisation, relecture locale, refus de copie corrompue, conflit de rendus, écoute après transfert et effacement vérifiés. Pour la première recette réelle, utiliser une prise jetable, annuler une première fois et comparer les deux lectures avant de confirmer.
