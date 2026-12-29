# TQG-PED-017 · Importer une collection dans la Galerie

Correctif FTP pour les Coulisses 016. L’API Galerie 016, le Studio 015 et la relecture 012 restent en place. Aucun SQL, aucun changement de configuration. Ne pas remplacer le dossier admin entier.

1. Sauvegarder admin/index.html. Déposer public/admin/ouvrir17.js et public/admin/coulisses17.js dans admin/ du site.
2. Copier public/admin/index.html dans admin/ en dernier. Conserver les anciens fichiers.
3. Fermer les onglets précédents, faire Ctrl + F5 puis F1 → Version. Vérifier 017 pour l’interface et l’import ZIP. Le catalogue Galerie affiche 016.
4. Pour revenir à 016, restaurer l’ancien index. Les propositions déposées restent accessibles.

## Import du ZIP Jouet 3D

Dans l’espace personnel, ouvrir Galerie → Importer un ZIP et sélectionner directement TQG-Galerie-Jouet-3D.zip. Aucune extraction nécessaire. Le ZIP de mise à jour sert au FTP uniquement.

Le navigateur lit l’archive et consulte le catalogue. Vérifier les aperçus et les titres, modifier au besoin le crédit commun, la provenance et les textes alternatifs. Le crédit du ZIP est une suggestion. Chaque proposition est rattachée par identifiant de fiche, jamais par ordre des fichiers. Les fiches déjà illustrées sont décochées. Il est possible de les cocher pour ajouter une variante. Un PNG déjà présent sur la même fiche avec la même empreinte normalisée est ignoré. Une image réencodée, même visuellement identique, peut avoir une autre empreinte. Pour modifier la description d’une image existante, utiliser Corriger le texte sur sa fiche.

Cliquer sur Importer la sélection. Chaque dépôt est confirmé séparément. Arrêter après cette image termine la requête en cours. Les dépôts réussis restent en base. Après une erreur, actualiser la Galerie puis rouvrir le ZIP pour contrôler les correspondances avant de reprendre. Les modifications non déposées sont perdues à la fermeture du dialogue. Retenir reste manuel et indépendant de la pastille de relecture. Aucun envoi vers le jeu.

## Format de collection

ZIP simple, non chiffré, sans dossiers, stocké ou Deflate. Maximum 180 Mo avant et après décompression, 100 PNG et un fichier UTF-8 Textes-alternatifs.txt de 200 Ko maximum. Chaque PNG doit être statique, RVB ou RVBA 8 bits non entrelacé, 1536 px maximum, 12 Mo maximum avant normalisation et 1,9 Mo après. Pour d’autres formats, passer par le dépôt individuel. Garder les sources. La copie normalisée conserve les données de pixels et ne reprend pas les métadonnées.

Exemple pour un petit lot de deux fiches existantes, à la racine avec 01-robinet.png et 09-siphon.png.

    Crédit suggéré — Nom du créateur
    Provenance — Origine des illustrations

    p0 · 01-robinet.png
    Robinet blanc à deux poignées.

    p8 · 09-siphon.png
    Siphon sous un évier.

Un seul texte alternatif par ligne. Noms uniques avec lettres ASCII, chiffres, tirets ou tirets bas et extension .png. Un seul fichier par fiche dans chaque lot. Un nouvel emplacement doit déjà exister dans le catalogue. L’import ne crée aucune nouvelle carte.

## Essais locaux

Archive Jouet 3D réelle, dix dépôts via PHP HTTP avec SQLite de test, relecture des crédits et textes, détection des doublons et d’un CRC erroné, deuxième archive Deflate. Rejeu des requêtes sur MySQL 8.4.13 avec dix brouillons et aucune diffusion. Contrôles de l’interface, arrêt et reprise sur DOM simulé. Le sélecteur de fichiers, les aperçus dans le navigateur et le transfert OVH restent à vérifier sur le poste réel.
