# TQG-FRONT-011 · Qualification et transmission

**30 décembre 2026 · BON POUR PRODUCTION sur le périmètre du Labo testé sous Chromium.** La livraison conserve le [Jeu 0.1.1.125](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#accueil) et l’[Atelier 010](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=010#bureau) du [commit qualifié](https://github.com/ugadavid/tquelgenre/commit/a40de50606172bdadb9e88812f4e4d93fa1836ef). Seuls les contrôles et la documentation changent.

## À chacun son entrée

- **Jouer** · [Première partie, gestes, personnalisation et albums](../jouer.md). F1 ouvre l’aide. Échap revient à l’accueil depuis cette aide. Une partie reste en mémoire dans son onglet.
- **Mettre en scène** · Depuis le [bureau de Miette](bureau.md), choisir une fiche puis une réaction ou un souvenir. [Lecteur et comparateur](lecteur.md) · [Simulations](simulations.md) · [Essais MBolo](demo.md).
- **Maintenir** · [Démarrage et architecture](../developper.md) · [Recette](../recette.md) · [Inventaire](catalogue.md) · [Export autonome](ressources.md) · [Sons](sons.md).

## Ce qui a été vérifié

La [référence 120](README.md) contenait les essais dans le Labo. L’Atelier séparé n’existait pas encore. La comparaison porte sur les ressources, les tables du moteur, des poses fixes et les comportements repris dans les deux parcours.

| Contrôle FRONT-011 | Résultat |
|---|---|
| Référence et moteur | 112 fichiers identiques après décodage et comparaison SHA-256, dont 99 WebP, six polices et sept PCM. Déclarations des scènes, durées et repères comparées. |
| Catalogue | 64 scènes ouvertes (19 de l’île, 9 complicités, 26 surprises, 5 fêtes et 5 essais), 22 réactions dont 4 phases du trampoline, 5 souvenirs. Les 91 lectures sont contrôlées à un instant fixe. |
| Rendu | 8 captures identiques au pixel près sur les zones comparées en 390 × 844 et 844 × 390. Boudeuse à 1 000 ms, dispute à 2 500 ms, carte à 800 ms et mutation à 1 080 ms. Champ du duo ou bande centrale de l’île. Bras, tampon et annulation contrôlés. |
| Continuité | Préférences et deux albums créés dans la 120 sur une origine locale. Stockage inchangé à l’ouverture du Jeu, apparence bois et palette minuit relues, son désactivé, photo et dispute retrouvées. Reprise et relecture sans modifier le score. |
| Commandes | F1, Échap, flèche droite, glissé de 25 px sans réponse puis de 155 px avec une seule réponse. Réglages sur petits écrans et aperçu fixe en mouvements réduits. |
| Régie | Noël, nuit, pyjama, retours courts et longs, festivités, pannes 404, 500, 503, 504 et écriture refusée. Données du joueur intactes. |
| Fréquentation | Deux ouvertures du Jeu, deux mesures interceptées. Aucune mesure supplémentaire pendant les changements internes, la démo et les projections. |

Les contrôles de FRONT-010 sur ces mêmes fichiers complètent la recette. Ils couvrent notamment les modules, le lecteur, les ordres aléatoires avec mutation finale, le POC, les polices et le comptage sans cookie ni référent (sept chargements, sept requêtes interceptées). Voir [les parcours et leurs tests](interfaces.md).

## Chargements observés

Chromium 143.0.7499.0, serveur HTTP local sans compression, cache public de 600 secondes. Un contexte neuf par entrée puis seconde visite de la même URL via une page blanche. Les valeurs comptent les réponses de fichiers réellement servies et les octets de leur corps, hors en-têtes, favicon et compteur bloqué localement.

| Entrée | Requêtes à froid | Octets à froid | Requêtes à chaud | Octets à chaud |
|---|---:|---:|---:|---:|
| Ancien accueil 120 | 1 | 11 461 257 | 1 | 11 461 257 |
| Accueil 125 | 61 | 1 415 146 | 0 | 0 |
| Bureau 010 | 22 | 808 149 | 0 | 0 |
| Projection de la mutation, en supplément du bureau | 163 | 8 823 030 | 0 | 0 |

Le Jeu transfère 87,7 % d’octets en moins à l’ouverture, avec 60 requêtes de plus. Le bureau diffère le chargement du moteur jusqu’à la projection. Celle-ci prépare les ressources du cadre isolé en mémoire. Un cache chaud évite ici les transferts, mais la préparation du cadre reste nécessaire. Ces mesures locales ne prédisent ni la latence ni la compression sur GitHub Pages.

## Écarts et limites

Les commandes MBolo et les surprises forcées ont quitté l’accueil public. Les anciens fragments d’essai ouvrent la démo isolée. L’Atelier reste public par adresse, sans lien depuis le Jeu. La séparation des interfaces ne fournit aucune authentification. Les Coulisses pédagogiques restent indépendantes.

La qualification ne couvre pas Firefox, Safari/WebKit, les gestes sur appareil physique, les lecteurs d’écran ni l’écoute sur matériel réel. Avant d’étendre le verdict, reprendre la [recette manuelle](../recette.md) sur ces cibles, contrôler focus, libellés, glissé, audio et reprise. Les captures ne couvrent pas chaque image des animations.

## Reproduire depuis la racine

Avec Python, Playwright et Chromium installés, définir CHROMIUM si le navigateur est externe. Utiliser une copie Git avec l’historique de la référence.

```sh
set -eu
ref=$(mktemp)
trap 'rm -f "$ref"' EXIT
git show 389aa1620f3f938a8941d88e36f27409cdefcd22:swipe/labo/index.html > "$ref"
python tools/inventaire_front.py --check
python tests/qualification-front.py "$ref"
python tests/labo-styles.py "$ref" --scenes
python tests/atelier-catalogue.py
python tests/atelier-simulations.py
python tests/jeu-atelier.py
```

Le mode --scenes exclut les commandes remaniées. Le contrôle intégral de la cascade reste disponible sans cette option avec une référence de même structure. Les mesures réseau utilisent un vrai cache. Le Jeu et la référence sont ouverts en mouvements réduits, le lecteur avec les animations autorisées.

## Retour arrière

1. Relever URL, version, appareil, version du navigateur, étape et première erreur. Reproduire avec un profil de test. Conserver les données du joueur.
2. Pour annuler FRONT-011 seul, inverser son commit avec git revert sur une branche de correction. Les fichiers servis au joueur sont déjà ceux de la 125.
3. En cas de régression ultérieure, repartir du commit qualifié a40de50606172bdadb9e88812f4e4d93fa1836ef. Pour annuler aussi la séparation FRONT-010, utiliser la [124](https://github.com/ugadavid/tquelgenre/commit/a62d25465c7d04ea801e8ae8ccefe0fa577e6848). Restaurer ensemble les deux interfaces, les ressources, l’export, les tests et les guides correspondants. Examiner le diff pour préserver les changements indépendants. Garder les ressources versionnées encore demandées par les caches.
4. Exécuter les contrôles de la version cible avant publication. Vérifier le SHA déployé, les deux entrées à froid puis à chaud, la reprise, les albums, le tampon et le comptage. Ne jamais effacer le stockage pour masquer une incompatibilité.
