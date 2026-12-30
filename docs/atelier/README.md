# TQG-FRONT-001 · Inventaire de l’Atelier

[Archipel · Les huit missions et le premier plan](archipel.md)

[FRONT-011 · Qualification du Jeu et de l’Atelier](qualification.md)

**État au 30 décembre 2026** · Inventaire réalisé sur [le Labo 0.1.1.120](https://github.com/ugadavid/tquelgenre/blob/389aa1620f3f938a8941d88e36f27409cdefcd22/swipe/labo/index.html). Le [bureau de Miette et ses lectures directes](bureau.md) sont livrés séparément en FRONT-002 à FRONT-005. Le site universitaire, le prototype tactile et les Coulisses pédagogiques ne font pas partie de cette mesure.

[Simulations et préférences d’essai](simulations.md) · [Lecteur et comparateur](lecteur.md)

[Catalogue des scènes et ressources](catalogue.md) · [Inventaire JSON](inventaire.json) · [Conception de l’Atelier](conception.md) · [11 missions](missions.md) · [Recette](recette.md)

## Labo actuel · 0.1.1.125

[FRONT-010 · Jeu et Atelier](interfaces.md) · [FRONT-009 · JavaScript](modules.md) · [FRONT-008 · Styles](styles.md) · [FRONT-007 · Sons](sons.md) · [FRONT-006 · Images, polices et export](ressources.md) · Le document pèse 129 238 octets. L’inventaire et le catalogue suivent cette version. Les mesures historiques ci-dessous décrivent la version avant extraction. Pour lancer le tampon depuis l’Atelier, chercher « valise » puis choisir **Réaction**.

## Référence avant extraction · 0.1.1.120

| Charge de la référence | Occurrences | Octets dans le HTML |
|---|---:|---:|
| WebP en Base64 | 99 | 9 791 980 |
| Polices WOFF et TTF en Base64 | 5 + 1 | 438 448 |
| Échantillons PCM en Base64 | 7 | 380 928 |
| Tout le reste, y compris les préfixes des ressources, SVG, styles, texte et logique | — | 849 901 |
| **Document autonome** | **12 823 lignes** | **11 461 257** |

Les 112 charges ont chacune une empreinte distincte. Elles représentent 10 611 356 octets, soit 92,6 % du fichier. Décodées, elles pèsent 7 958 400 octets. Ces mesures portent sur les fichiers, pas sur le transfert HTTP compressé ni la mémoire graphique. Le découpage permet une mise en cache indépendante. Le gain au démarrage dépendra de ce qui sera réellement chargé.

Les 99 WebP se répartissent entre 25 planches de mascottes (une commune, 16 saisonnières et 8 du jour), 8 décors, 4 illustrations de panne, 4 textures dont la couverture mythique, 16 cartes, 16 images spéciales et 26 photos d’absence. Les dessins SVG et les décors générés sur canvas seront à préserver séparément.

## Unités à distinguer

- **Île** · 19 scènes, 19 réactions par scène d’origine, 22 variantes techniques car le trampoline en a quatre. Cinq réactions laissent un souvenir en début de partie. Les 18 premières scènes sont mélangées, la mutation clôt la série.
- **Complicité** · 35 entrées dans le registre du duo, dont 9 ordinaires et 26 surprises. Les 26 entrées de l’album des absences documentent ces mêmes surprises.
- **Fêtes** · 5 animations de résultat. Les 13 tenues et 2 fins produisent 26 cases classiques, auxquelles s’ajoutent 5 rares, 5 secrètes, 5 légendaires et 1 mythique. Les cases ne sont pas autant de nouvelles animations.
- **Hors registres** · introduction, mimiques, gestes, tournis, réactions aux réponses, feuilletage, décors, transitions et accessibilité sont aussi du patrimoine. Les 45 noms de mouvements CSS ne constituent donc pas un total de scènes.

## Carte fonctionnelle de la référence

Les numéros de ligne sont ceux du commit de référence. Les noms permettent de retrouver les points d’entrée après déplacement.

| Domaine | Points d’entrée et dépendances | Destination proposée |
|---|---|---|
| Accueil, présentation | `homeScreen`, `welcomeTour`, `seen`, `#home`, `#welcome` | Jeu, aperçu dans l’Atelier |
| Île | `scenes` L11687, `watch`, `caught`, `finishCatch`, `begin`, `wear`, `#islandList` | Exécution commune, choix forcé en Atelier |
| Série | `words` et `pictures` L3891, `round`, `draw`, `release`, `ui.log`, `#modal` | Jeu, série témoin de 16 mots en Atelier |
| Aide | `guidePractice`, `#guide`, F1, présentation, raccourcis, version, outils | Jeu, contrôle clavier en Atelier |
| Cartes | `stocks`, `typefaces`, `inks`, retournement, coin relevé, image, fiche et seuil | Rendu partagé, préférences et essais séparés |
| Personnages et décor | `dress`, `automaticSuit`, `daylightAt`, `scenery` L9170, tenues, palette, lumières | Jeu automatique, date et conditions forcées en Atelier |
| Duo et absences | `friendship` L4477, `pairSceneList`, `cast`, `durations`, `surprises`, `absenceAlbum` L10743 | Jeu contextuel, commandes et simulations en Atelier |
| Son et toucher | `arm`, `channel`, `effect`, `answerSound`, `pulses`, `volumeDefaults` | Niveaux du joueur, audition et diagnostic en Atelier |
| Score et photos | `earnedParty`, `showParty`, `souvenirs`, `souvenirPNG`, `discoveries`, `hiddenShots` | Récompenses réelles dans le jeu, simulation séparée |
| Albums | `scrapbook` L9684, `leaves`, `#book`, `#album`, `#absenceBook` | Collections personnelles et galerie de démonstration distinctes |
| Personnalisation | `#prefs`, couleurs, tenues, décor, sons, Labo. MBolo réunit animations, carte, police, geste, vibrations, duo et fêtes | À répartir commande par commande |
| Diagnostic | `#repairs`, pannes 404, 500, 503 et 504, réglages d’essai, `ui.trial` | Atelier |
| Fréquentation | Pixel Gustave, chargement du document | Une fois dans le Labo actuel. Futur Atelier sans mesure |

## Les 24 entrées déjà reconnues

| Fragments | Destination observée ou groupe de commandes |
|---|---|
| `#accueil`, `#bienvenue`, `#aide` | Île, présentation du duo, aide |
| `#tenues`, `#labo`, `#sons` | Préférences |
| `#chiffon`, `#soucoupe`, `#declencheur` | Mixage et commande ciblée |
| `#cartes`, `#polices` | Essai MBolo, matière ou police |
| `#complices`, `#vitre`, `#bascule`, `#surprises` | Duo. Les trois premiers partagent le chemin Complicité |
| `#hesitation`, `#absence` | Liste de l’île ou album des absences |
| `#surprise`, `#sans-faute` | Fêtes. Le singulier n’ouvre pas les 26 surprises |
| `#album`, `#rares`, `#secretes`, `#legendaires`, `#mythique` | Album de démonstration et collections |

Les liens MBolo ouvrent désormais la [démo isolée](interfaces.md). Sans fragment, l’accueil s’ouvre. Le paramètre `?v=0.1.1.125` distingue des URL de cache. Seul le commit fige le contenu. Aucun de ces fragments ne sélectionne une réaction à un instant donné.

## Ce qu’il faut protéger

La série vit en mémoire. Un rechargement la réinitialise. Sous `tquelgenre.swipe.labo.`, les six familles locales sont `prefs.v1`, `album.v1.` (groupes play et demo), `chifoumi.v1`, `afterZero.v1`, `absences.v1.` et `bienvenue.v1`. Ne jamais effacer ces données pour faire un essai. Les chemins d’une même origine partagent le stockage. Un simple changement d’URL ne l’isole pas.

Le [registre](inventaire.json) contient aussi l’index des éléments statiques identifiés et des contrôles, des déclarations et des écouteurs repérés, les réglages, les textes des photos et les empreintes des ressources. Ce n’est pas une analyse de tous les états possibles à l’exécution. Voir les [limites et contrôles](recette.md).
