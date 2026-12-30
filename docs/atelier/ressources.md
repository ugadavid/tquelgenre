# TQG-FRONT-006 · Images et polices

[Labo 0.1.1.121](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.121#accueil) · [Atelier](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006#bureau) · [Inventaire](inventaire.json) · [Missions](missions.md)

Cette fiche décrit la version 0.1.1.121. Depuis [FRONT-007](sons.md), le dossier assets contient aussi les sept sons.

## Ce qui change

Le jeu reste en HTML, CSS et JavaScript natifs. Déployer ensemble index.html et [assets](../../swipe/labo/assets/). Les chemins partent du document et fonctionnent sous le préfixe GitHub Pages du projet. Les options, clés de progression, 24 fragments et le pixel sont conservés.

| Mesure | Avant | Après |
|---|---:|---:|
| Document HTML | 11 461 257 octets | 1 232 777 octets |
| WebP intégrés | 99 | 0 |
| Polices intégrées | 6 | 0 |
| Échantillons PCM intégrés | 7 | 7 |
| Fichiers graphiques distincts du HTML | 0 | 105, soit 7 672 704 octets |

Le HTML diminue de 89,24 %. Ce pourcentage concerne le document seul. Le navigateur charge les illustrations selon les écrans. L’Atelier demande le jeu et les 105 ressources lors du premier aperçu pour préparer une copie en mémoire sans accès réseau. Les aperçus suivants partagent cette source. Aucun chargement du pixel dans l’Atelier.

## Retrouver un élément

| Dossier sous assets | Contenu |
|---|---|
| characters | Duo classique et quatre illustrations de panne |
| costumes | 16 tenues du calendrier et huit du quotidien |
| backgrounds | Huit paysages |
| cards | Papier, bois et métal |
| illustrations | 16 cartes de mots |
| album | Cuir, cinq rares, cinq secrètes, cinq légendaires et une mythique |
| album/absence | 26 photos de scènes |
| fonts | Nunito, Caveat, Fraunces, Barlow Condensed, Lora et DM Mono |

Les six polices conservent leurs données et leurs mentions originales. Voir les [attributions et la licence SIL OFL 1.1](../../swipe/labo/assets/fonts/OFL.txt). Les mentions intégrées au document restent disponibles pour l’export autonome.

Chaque nom de fichier finit par les dix premiers caractères hexadécimaux du SHA-256 du contenu. Lors d’un remplacement, mettre à jour le nom et les références dans le HTML, puis régénérer le registre avec `python tools/inventaire_front.py`. Vérifier le nombre de fichiers et les formats acceptés dans projection.js si le registre évolue. Le rendu PNG lit les chemins relatifs des portraits et accepte également le format autonome. Garder les fichiers sur la même origine pour que le navigateur autorise l’export du canvas.

## Contrôles de livraison

Comparaison avec [la version 0.1.1.120](https://github.com/ugadavid/tquelgenre/blob/9107307fe3de358fbae4319734aeadeb6e2e8bc3/swipe/labo/index.html). Les 112 empreintes SHA-256 du registre, y compris les sept échantillons, sont identiques dans leur ordre d’origine. Aucun changement de ligne des repères. La copie autonome reconstruite diffère aux lignes 7 (version) et 8309 (lecture des portraits).

Depuis la racine, avec Python et Chromium via Playwright, utiliser les commandes suivantes. Le dernier argument du test HTTP est facultatif. Pour reproduire la comparaison, fournir le HTML de référence extrait du commit indiqué ci-dessus.

```sh
python tools/inventaire_front.py --check
python tests/labo-ressources.py reference-120.html
python tests/labo-passage.py
python tests/atelier-bureau.py
python tests/atelier-lecteur.py
python tests/atelier-simulations.py
```

Sous Chromium en 390 × 844 avec mouvements réduits, le premier affichage local a demandé trois ressources graphiques en plus du HTML. Le serveur de test sans compression et avec dix minutes de cache a transféré 1 536 545 octets, en-têtes compris. Au second passage, les quatre éléments provenaient du cache, sans octets transférés. Dans cet essai, le premier contenu est apparu en 236 ms à froid, 196 ms à chaud et 484 ms sur le document de référence. Ces observations ponctuelles dépendent de la machine et ne mesurent pas GitHub Pages.

Accueil et textures papier, bois et métal identiques pixel par pixel. Les 99 images sont décodables et les six polices chargées. Comparaison exacte des 29 PNG 1 710 × 1 200, dont les 16 photos spéciales. Relecture des 26 photos d’absence et reconstruction d’une vignette après rechargement. Le contrôle de fréquentation intercepte sept requêtes pour sept chargements, sans rappel interne.

## Export et restauration

Pour une démonstration, lancer `python tools/export_labo.py demo.html` avec une destination neuve. La copie embarque les fichiers, conserve le pixel du Labo et ne doit pas servir de seconde source de développement. Un fichier ouvert localement utilise un stockage distinct de GitHub Pages.

Pour annuler cette extraction, rétablir ensemble la version précédente du Labo, l’adaptateur de l’Atelier, le registre, les guides et les tests à partir du commit de référence. Conserver les fichiers graphiques tant que des navigateurs peuvent posséder le HTML 0.1.1.121 en cache. Ne pas réinitialiser les données de partie.
