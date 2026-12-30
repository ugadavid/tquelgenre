[Accueil du dépôt](../README.md) · [Guide de jeu](jouer.md) · [Recette](recette.md)

# Travailler sur le Labo

## Démarrer en local

Depuis la racine du dépôt, lance un serveur statique lié à la machine locale. Avec Python 3 sous Windows, utilise PowerShell.

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

Sous macOS ou Linux, utilise `python3 -m http.server 8000 --bind 127.0.0.1`. Ouvre ensuite l’une de ces adresses. **Ctrl+C** arrête le serveur.

| Adresse locale | Premier écran attendu |
| --- | --- |
| `http://127.0.0.1:8000/swipe/labo/` | Accueil sur l’île, puis « éclair » après Jouer |
| `http://127.0.0.1:8000/swipe/labo/#aide` | Aide ouverte sur Présentation, en mode partie |
| `http://127.0.0.1:8000/swipe/labo/#bascule` | MBolo et les scènes de Complicité avec les réglages d’origine |
| `http://127.0.0.1:8000/swipe/` | Première maquette, sans les réglages du Labo |

Aucune compilation ni installation de paquets pour ces deux pages. Le serveur local n’est accessible que sur l’ordinateur qui l’exécute. Pour essayer la version publiée sur téléphone, [ouvrir le Labo sur GitHub Pages](https://ugadavid.github.io/tquelgenre/swipe/labo/).

## Où intervenir ?

Le [Labo](../swipe/labo/index.html) utilise désormais le dossier voisin [assets](../swipe/labo/assets/). Toujours servir et livrer le dossier complet en HTTP. Le [prototype](../swipe/index.html) reste indépendant. Pour une démonstration autonome, lancer `python tools/export_labo.py demo.html` depuis la racine en choisissant un fichier neuf.

Les [24 feuilles de style](atelier/styles.md) sont à côté de l’index. Les [27 scripts du jeu](atelier/modules.md) sont dans [js](../swipe/labo/js/). Le HTML conserve les SVG et le déclenchement du pixel. Les images WebP, les polices et les [sept sons PCM](atelier/sons.md) sont séparés. Suivre le [guide des ressources](atelier/ressources.md) pour remplacer un fichier, contrôler ses usages ou reconstruire un export.

| Pour modifier… | Chercher dans le fichier |
| --- | --- |
| Un mot, l’article ou l’illustration | `words`, `pictures`, `draw`, `info` |
| Le geste et le pli du papier | `holdPaper`, `paintCurl`, `changeDrag`, `release`, `launch` |
| Une réponse, le bilan ou la reprise | `ui`, `round`, `play`, `showLog`, `showFinish` |
| Les options et la lisibilité | `defaults`, `readOptions`, `setOptions`, `themes`, `stocks`, `typefaces`, `inks`, `fitLetters` |
| Les quatre rubriques de l’aide | `guide`, `openGuide`, `fillGuide`, `guidePage`, `guideCredits` |
| Le glissé de la miniature dans Présentation | `guidePractice`, `guideScene`, `guideCue`, `dragThreshold` |
| Une scène du duo | `friendship`, `pairSceneList`, `cast`, `watchRotation`, `balance` |
| Les tenues et le décor | `automaticSuit`, `daylightAt`, `outfitFor`, `dress`, `scenery` |
| Les effets sonores et les vibrations | `arm`, `volumeDefaults`, `answerSound`, `pulses`, `pulse` |
| Les fêtes et les photos | `earnedParty`, `showParty`, `souvenirs`, `souvenirPNG` |
| La collection et le feuilletage | `discoveries`, `hiddenShots`, `goldOutcomes`, `scrapbook`, `leaves` |

### Suivre une réponse

1. `round` prépare la série. Au chargement, « éclair » précède les autres cartes mélangées. `draw` affiche le mot ou l’image selon `ui.image`.
2. `release` distingue un pli, un retournement, un geste annulé et un envoi. Un mouvement court et lent revient au centre. Un geste bref et rapide peut suffire à valider.
3. `play(g)` reçoit le côté choisi. **0 = gauche = féminin**, **1 = droite = masculin**. Seule la fin du vol actif autorise la comptabilisation. Pendant cet intervalle, une deuxième réponse doit rester sans effet.
4. Si `ui.trial` est vrai, MBolo simule le résultat selon le côté. En partie, `play` compare le côté à `t.gender`, ajoute une entrée à `ui.log`, avance `ui.idx` et met à jour `ui.yes` ou `ui.no`.
5. Le bilan permet de relancer `round` sur les seuls mots manqués. Vérifie que le nombre de réponses et la somme des deux compteurs correspondent à l’index dans la série courante.

### Garder l’aide indépendante de la partie

Les deux boutons **?**, les raccourcis et le lien direct ouvrent le même dialogue natif. `fillGuide` lit `ui.trial`, les options et la balise `application-version` à chaque ouverture. Les exemples « lune » et « soleil » sont indépendants du paquet. Le panneau Outils réutilise les mentions des polices intégrées en fin de page.

Pendant la lecture, `usable` bloque les réponses, `present` suspend les scènes automatiques et les flèches changent de rubrique sur les onglets et répondent dans la zone d’entraînement. Préserver la face, le score, le panneau d’essai et le retour du focus lors d’une modification. L’aide n’ajoute aucune donnée au stockage.

`guidePractice` gère son propre pointeur et son retour visuel. Le seuil tient compte de `dragFactor` et de la largeur disponible. Seule la miniature capture le glissé. Chaque essai se termine dans `respond` ou `cancel` sans appeler `play`. En mode partie, `respond` affiche le résultat sur le mot joué. Pendant ce bref délai, la miniature ignore les doubles réponses. Puis `advance` change à la fois le mot, le dessin et le nom accessible. Un geste annulé conserve le mot. Fermer l’aide ou changer de rubrique annule la transition. **Présentation** recommence toujours par « lune ». Chez MBolo, la miniature reste en place pour simuler un KO à gauche ou un OK à droite.

### Corriger une carte

Dans `words`, chaque ligne contient le mot, le genre numérique, une phrase et une astuce. Son **indice dans le tableau** devient son identifiant et désigne l’entrée de `pictures`. Déplacer une ligne seule peut donc associer une guitare à la photo d’un vélo. Vérifie la carte retournée et la fiche après modification.

La taille de la série intervient dans les défis, les légendes des photos et les célébrations. Avant d’ajouter un dix-septième mot, recherche aussi `16/16`, `0/16` et `rareOutcomes`. Plusieurs règles utilisent explicitement le nombre 16.

## Ce qui reste dans le navigateur

L’état de la partie vit en mémoire. Un rechargement crée une nouvelle série. Les entrées suivantes utilisent `localStorage` avec le préfixe commun `tquelgenre.swipe.labo.`.

| Suffixe | Contenu |
| --- | --- |
| `prefs.v1` | Réglages, dont volumes et apparence |
| `album.v1.<groupe>.<identifiant>.<type>` | Première prise de la case, enregistrée sous la forme `[palette, horodatage en millisecondes]`. Groupes `play` et `demo` séparés. |
| `chifoumi.v1` et `afterZero.v1` | Progression partielle de deux défis |

L’album recompose les images à la demande. Une case n’est donc pas une copie du PNG. Si l’écriture échoue, les nouvelles prises peuvent rester temporaires. **Par défaut** restaure les réglages et laisse les collections en place.

Le stockage dépend de l’origine et du profil du navigateur. Les adresses locales et GitHub Pages ont des collections distinctes. Sur GitHub Pages, plusieurs projets peuvent partager la même origine. Pour vérifier un premier lancement, utilise un profil de test séparé et préserve les données du profil habituel.

## Liens directs et ressources

Les fragments d’adresse sont lus au chargement, autour de `initWardrobe` et de `friendship.boot`. Ouvre un lien dans un nouvel onglet pour conserver une série en cours. Plusieurs liens ouvrent le même panneau. Par exemple, `#vitre` et `#bascule` affichent les scènes puis attendent le choix du joueur.

Le Labo utilise HTML, CSS, JavaScript, SVG, Canvas, Web Animations et Web Audio. Il utilise le vibreur quand le navigateur le permet. La rotation dépend de l’orientation de l’écran, avec repli sur les signaux disponibles.

Les six polices sont Nunito, Caveat, Fraunces, Barlow Condensed, Lora Italic et DM Mono. Leurs mentions et les textes de la SIL Open Font License 1.1 figurent à la fin du HTML. Le [duo du README](mascottes.webp) reprend l’image intégrée aux deux versions tactiles. Les [crédits du site universitaire](../credits_et_sources.html) concernent le projet d’origine.

## Avant de livrer

Relire le diff, vérifier la balise `application-version` du Labo et suivre les [contrôles adaptés au changement](recette.md). À chaque évolution, vérifier les quatre rubriques de l’aide, le [guide](jouer.md), les contrôles et les autres documents concernés. Les actualiser avec le code dans la même livraison. Une modification documentaire seule ne change pas la version du jeu.


## Retour du joueur

Dans `friendship.boot`, `suspend` mémorise le premier départ. `resume` consomme cet instant une seule fois après cinq secondes ou plus hors du jeu, si le plateau est libre et les scènes automatiques actives. `cast` réutilise les signes de Chifoumi sous l’identifiant `caught` pour préserver le compteur de duels et les photos. La liste `surprises` alimente le tirage hors `lastReturn` et le filtre `category` de MBolo. Le lien `#surprises` ouvre ce filtre. Les aperçus laissent le tirage intact. Dans `cast`, `nap` rapproche les deux mascottes selon la largeur réelle du plateau pendant une scène de 3,05 s. Chaque scène respecte les réglages de mouvement et se termine au premier geste.

Pour partager un essai, utiliser `?v=0.1.1.125#surprises` avec le numéro de la version publiée. Le fragment choisit la rubrique. Le paramètre distingue les versions dans le cache sans figer le contenu de la page. `returnDecor` gère les lumières, la boule et la coupe. `cast` attache le groupe `cuddle` à la dormeuse. `run.dispose` libère les accessoires à la fin ou à l’interruption.

Dans `cast`, `selfie` place le téléphone derrière le corps de la mascotte. Il est masqué à 1 390 ms. Le flash local commence à 500 ms. La même boucle déclenche une seule fois `effect('shutter')` pendant la pose avec les niveaux Général et Déclencheur. Aucun accès à la caméra, aucun minuteur indépendant.

`cinemaScene` dessine le film et les seize grains sur le plateau. Le seau se glisse entre le corps et la patte avant de la mascotte choisie. Chaque grain conserve au départ les coordonnées du bord du seau dans le repère du plateau. L’écran disparaît à 1 290 ms, le seau à 1 370 ms. Les grains poursuivent leur trajectoire pendant la pose innocente dès 1 540 ms. La scène dure 3 600 ms. `run.dispose` retire le décor même si un geste interrompt la scène.

Dans `cast`, la surprise `cards` place chaque éventail sous la patte avant. Le groupe `stuckAce` appartient uniquement à la bleue, indépendamment de la mascotte qui mène la scène. Il suit sa tête de 1 440 ms à la fin de la scène à 3 650 ms. `sceneKit` retire les cartes en cas d’interruption.

Dans `cast`, `snack` utilise le repère de la bouche de chaque tenue pour le gâteau et la crème. Les bouchées sont décalées de 190 ms. Les deux gâteaux ont disparu à 1 310 ms, la crème reste visible sur les deux visages jusqu’au fondu à 3 370 ms. `sceneKit` retire les accessoires à la fin ou au premier geste.

`makeupScene` utilise le premier œil de la bleue dans `eyeData` pour placer le fard et guider la pointe du pinceau depuis la patte de la rose. Les cils suivent le clignement. Le pinceau disparaît à 1 280 ms et le fard reste jusqu’au fondu final. `sceneKit` retire les deux calques à la sortie.

Dans `cast`, la surprise `reading` retourne uniquement le groupe `storybook` de la première mascotte choisie. Les pattes restent en place. Le livre passe de 180° à 0° entre 2,96 et 3,32 s sur les quatre secondes de la scène.

Dans `cast`, les tapis de `yoga` restent fixes sous les mascottes. La première choisie amorce son retour à 3,56 s, sa complice à 1,04 s. La fin de scène restaure le pivot initial.

Dans `cast`, `concert` place la baguette `flyingStick` à côté du groupe `band` pour continuer sa trajectoire après le rangement des instruments à 1,8 s. Le rebond commence à 2,91 s.

Le concert utilise trois sons originaux synthétisés et stockés en PCM mono 24 kHz. Les deux instruments démarrent ensemble sur l’horloge Web Audio. Le POC suit le rebond à 2,91 s avec compensation de latence. La scène arrête ses sources à la sortie.

Dans `soapScene`, la position de l’anneau est mesurée avant son rangement. Les bulles continuent dans le repère du terrain. Le plop utilise le canal `soap`, indépendant des sons de réponse. La sortie retire la couche SVG et déconnecte le son.

Dans `swapScene`, les fonds temporaires passent derrière les deux zones de réponse fixes. `cast` calcule le déplacement selon la distance entre les panneaux. Le choc utilise le canal `bump`. La fin de scène retire les fonds et restaure les transformations.

Dans `sabotageScene`, seuls les fonds, les libellés et les mascottes suivent la frontière. Les boutons de réponse gardent leur géométrie. Le canal `slide` accompagne le déplacement et le rebond. Les fonds temporaires sont communs à Places et Sabotage.

`doodleScene` superpose un SVG à la carte. Le soleil apparaît chez MBolo et sur la face texte. La face illustrée garde son image. La sortie retire le dessin et déconnecte le canal `rub`.

`spyScene` appelle `paintCurl` sans créer de geste de jeu. Le verso temporaire affiche « ??? » et ne révèle aucun genre. Le canal `whistle` accompagne le lâcher et les sifflements. La sortie retire les pattes, le pli et le son.

Dans `rowScene`, le cœur et les bras occupent un calque commun aux deux mascottes. `cast` anime les sourires et le regard en coin. Le canal `grin` accompagne uniquement le reflet sur les dents.

Dans `cast`, Dispute et Bouderie partagent les découpes de `sulkEdges` via `separatePaws`. Les pattes d’origine disparaissent avant que les bras de l’accolade se déploient. `restorePaws` retire les découpes à la sortie.

`portraitScene` superpose un chevalet à la carte sans modifier sa face. Le changement de dessin se fait lorsque la toile est vue de profil. Le canal `canvas` accompagne le pivot et les deux battements. La sortie retire le SVG et déconnecte le son.

Dans `escapeScene`, la trappe, le seau et les fonds temporaires sont retirés à la sortie. `cast` calcule le déplacement selon la taille de chaque mascotte et la hauteur du panneau. Le canal `tumble` accompagne la chute.

`standinScene` ajoute les doublures SVG, masque les poses et synchronise le canal `flap`. La sortie de scène rétablit les opacités et supprime les panneaux, même en cas d’interruption.

`secretScene` gère les fonds et le canal `giggles`. `cast` rapproche les deux mascottes pour la confidence et décale les rires. Les bulles SVG sont retirées avec les accessoires de scène.

`hugScene` anime le cœur partagé et programme les trois doubles battements sur le canal `beatHeart`. `cast` décale la séparation de 210 ms et place les rougeurs sous les yeux de chaque mascotte.

`giftScene` gère les fonds et le canal `petal`. Dans `cast`, la marguerite passe derrière la mascotte rose à 2,73 s puis dépasse à nouveau au dernier regard.

`comfortScene` gère les fonds et le canal `soothe`. Dans `cast`, la larme suit les coordonnées de l’œil. Après les deux gestes du mouchoir, la classe `consoled` permet au cœur de passer devant la rose. Elle est retirée à la sortie.

`reunionScene` gère les bancs, l’horloge et le canal `bounceHome`. Dans `cast`, `separatePaws` isole les bras pendant la pose assise. La bleue réagit avec un décalage de 270 ms.

`resume` réserve `missed` aux absences de deux heures ou plus, sans répétition automatique. `missedScene` anime le cœur dans la buée et gère le canal `paneTap`. `cast` isole les bras avant de montrer les mains contre la vitre.

## Collection des absences

`absenceAlbum` associe des captures WebP du Labo aux identifiants de `surprises`. `resume` appelle `record` uniquement en partie. Une clé `tquelgenre.swipe.labo.absences.v1.` suivie de l’identifiant conserve le premier horodatage. Ces souvenirs sont indépendants des photos secrètes et du calcul des récompenses. `#absence` ouvre la collection dans les essais. `friendship.replayAlbum` utilise la scène originale et rend la main à l’album à son terme.

## Bienvenue chez nous !

`welcomeTour` réutilise `mountFriend` avec des identifiants SVG distincts. La clé `tquelgenre.swipe.labo.bienvenue.v1` conserve uniquement le fait que la présentation a été fermée. Le lien `#bienvenue` force son ouverture. Les autres liens directs la contournent. L’animation et le bus Web Audio sont arrêtés à la fermeture. Le prénom est affiché par `textContent` et ne fait partie ni des réglages ni de l’album.

## Jeu et démo

[Contrat des deux interfaces](atelier/interfaces.md). `laboHost.player` sélectionne le parcours personnel. Les anciennes entrées de production et le paramètre `demo=1` utilisent le stockage de session dédié. Pour les relectures personnelles, `ui.albumReplay` rend le plateau inerte. La fin ou l’interruption rend la photo active sans entrer chez MBolo.

## Y a quelqu’un ?

Le modèle HTML inerte `#gustave` conserve le pixel du Labo. Le navigateur ne charge pas directement son image. Un seul gestionnaire de `load` lit son adresse et sa politique de provenance et lance un GET sans cookies, sans cache et sans nouvelle tentative. Le jeu ne dépend jamais de la réponse. Garder ce bloc hors des fonctions d’affichage, de reprise et de navigation. Le cadre de l’Atelier exclut le modèle et la démo explicite `?demo=1` ignore le compteur. La clé fixe désigne le Labo et ne varie pas selon le joueur.

## Le trampoline

Dans le Labo, `trampoline()` mesure les positions de Plume, de Bulle et du bouton au début de la scène. Les arcs de Bulle et la main de Plume partagent la même chronologie. La zone de clic reste fixe. Le contenu de Jouer ou Reprendre se déforme autour du bord inférieur. La pause de 320 ms au troisième impact décale le dernier son et la fin du saut. Les sons Web Audio passent par le canal `bounceHome` (Attente). Conserver les animations dans `poses` pour permettre leur interruption par `resetIdle()`.

## Un petit coup de pousse

`pushTogether()` utilise la même face mobile de Jouer ou Reprendre. Le grossissement dépend de la marge la plus étroite autour du bouton. Les déplacements partent des positions mesurées à l’écran. La classe `pushing` et les animations enregistrées dans `poses` sont nettoyées par `resetIdle()`.

## Ça va briller !

`polish()` mesure le bouton et anime le bras de Bulle et le chiffon ensemble. Les accessoires SVG sont décoratifs et ignorent les clics. L’empreinte est réduite pour Reprendre. La classe `shining` et les animations de `poses` sont retirées lors de l’interruption de la scène.

## Suivez la flèche !

`spotlight()` calcule les deux cibles depuis les positions du bouton et de Bulle. Le point de transformation du SVG est sa pointe. Sur les écrans en paysage où le bouton est à droite, la flèche change d’orientation. Les deux bras réutilisent ceux de « Coucou ! ». Les accessoires décoratifs ignorent les clics. La classe `spotlight` et les animations de `poses` sont retirées par `resetIdle()`.

## Une petite faute de frappe

`typo()` masque visuellement le libellé par une animation d’opacité. Le texte accessible et le gestionnaire du bouton demeurent inchangés. Les éléments décoratifs ignorent les clics. L’autocollant et Miette réutilisent les dessins du pique-nique. La classe `typo` et les animations de `poses` sont retirées par `resetIdle()`.

## La demande de mutation

`transfer()` lance le final de seize secondes. Sa rareté vient de la durée d’attente sur l’accueil. Les positions du doudou et de Miette suivent les mêmes dix pas. Les accessoires sont décoratifs. `resetIdle()` annule les animations et retire la classe `transfer` lors d’une interruption.

## Relecture des scènes de l’île

Le fragment `#hesitation` ouvre le catalogue dans l’essai Duo de MBolo. Dans `mountHome`, le tableau `scenes` associe les titres aux fonctions de l’accueil. L’indice `replay` vaut −1 hors aperçu. En aperçu, `finishScene` ne programme aucune suite. `watch` annule les animations et sons précédents via `resetIdle`, puis joue la scène sélectionnée. L’essai reste ouvert sous les dialogues. Fermer l’aperçu restaure les commandes de l’accueil et replace le focus dans la liste. Le catalogue est soumis aux mêmes conditions d’animation que les autres scènes de Duo.

## Ordre et pauses sur l’accueil

Depuis la 0.1.1.100, `shuffleHome()` copie les fonctions du catalogue, écarte `transfer`, mélange les autres par Fisher-Yates puis ajoute le final. `scheduleHome()` attend 5 s au départ puis 5 à 22 s entre les scènes, à partir de leur fin. Le curseur avance au démarrage de chaque scène. Une interruption annule le geste et la minuterie. Au retour dans l’onglet, le délai reprend depuis le début pour la prochaine scène. Rouvrir l’accueil crée un nouveau tirage. Aucun enchaînement en relecture chez MBolo.

## Pris sur le fait !

Dans le trampoline, caught() lit le temps de l’animation de Bulle (11 400 ms). Si sa durée change, ajuster la détection et les seuils de 680, 6 568 et 8 300 ms. finishCatch() libère les animations et les minuteries avant de lancer la partie ou de rendre la main à MBolo.

En scène 18, caught() conserve les transformations de Miette et du papier avant resetIdle(). Les deux suivent ensuite les mêmes bonds, calculés selon la taille de Jouer. Leurs éléments restent décoratifs et le clic atteint le bouton.

Pour la pêche (scène 6), caught() récupère les transformations en cours. finishCatch() transmet le souvenir uniquement lors du lancement réel. wear() réutilise le SVG de la scène dans la mascotte de gauche après la bienvenue éventuelle. Retrait après cinq secondes ou au retour à l’accueil, sans stockage.

Pour la courte échelle (scène 5), le POC accompagne la chute à 45 % de la réaction. wear() place une copie de l’étoile et de son dégradé dans la mascotte de droite pour conserver sa couleur quand le dialogue d’accueil est masqué.

Pour la nuit (scène 10), le réveil dure 1,15 seconde. wear() copie le bonnet sur Bulle après la bienvenue éventuelle. La rotation de la pointe du bonnet entraîne le pompon autour de sa couture. Le souvenir est décoratif et temporaire. Aucun stockage.

Pour le polissage (scène 16), Bulle rétracte le bras et cache le chiffon. wear() reprend les lunettes et les yeux de Plume. La direction du regard dépend des positions de la mascotte et de la carte au début du souvenir. Le balayage se fait de gauche à droite.

Pour la scène 18, crossWithBerry() place Miette et son étiquette dans un même groupe SVG au bas du terrain. Le papier pivote près de son abdomen. La traversée ignore les interactions et disparaît après cinq secondes ou au retour à l’accueil. Les relectures restent sur l’île.

Pour le déménagement (scène 7), caught() relève les positions avant le retrait des animations. Le dossier reste derrière Plume tandis que le panneau rayé fold108 se rabat au premier plan. Le POC coïncide avec la fermeture à 34 % des 1,2 seconde de réaction.

Pour la pancarte (scène 8), le recto se rétracte sur son axe vertical et le verso apparaît à 19 % de la réaction. Il reste tourné de 180 degrés. La réaction de Plume commence après la lecture. Les deux faces restent sur l’île.

Pour le pique-nique (scène 9), haul110 déplace la nappe et Miette ensemble après la prise du coin droit. Une copie de l’assiette reste indépendante pendant la réaction. Les accessoires disparaissent à la fin de la scène.

Pour la civilisation (scène 11), la maison passe derrière les mascottes. La cheminée se déploie après leur rapprochement. Les trois bouffées démarrent à 150 ms d’intervalle. La réaction utilise la minuterie commune de 1,2 seconde et ne laisse aucun accessoire en partie.

Pour le recensement (scène 12), le recto et la plaque du 3 pivotent ensemble. Le verso affiche un 4 fixe et Miette salue. Ce nombre appartient au décor. Aucun enregistrement de joueur ni appel réseau supplémentaire.

Pour Par ici ! (scène 13), la spirale de deux tours, le déplacement de la main et la longueur du bras de Bulle sont calculés à partir des mêmes 97 points. La longueur déjà enroulée détermine la portion visible du tracé rose.

Pour la poussée (scène 15), seule la face du bouton se dérobe. Le clic reste sur la cible habituelle. Les animations repartent des positions au clic et tiennent compte de la rotation en cours. Les étoiles suivent les deux réceptions décalées, puis Bulle rebondit une dernière fois.

Pour la flèche (scène 17), la réaction clap conserve la position de la flèche et des mascottes au clic. La pointe du SVG rejoint « TOI ! » au centre de l’île. Les mains de Plume suivent le rythme des éclats jaunes. Bulle regarde la flèche puis le joueur.

Pour « Alors ? » (scène 1), la réaction grin reprend la position de Plume et de ses deux pupilles avant resetIdle(). Le sourire, le reflet et l’auréole suivent le visage dans le même SVG. La réaction dure 1,2 seconde.

Pour « Coucou ! » (scène 2), la réaction tug reprend la position des deux bras au clic. Après la prise, les mascottes suivent une trajectoire commune. Le décalage tient compte de la position de l’île dans la fenêtre. La main libre de Bulle reste visible au bord gauche avant de disparaître à la fin des 1,2 seconde.

Pour « La carte mystère » (scène 3), la réaction card reprend les transformations au clic. La carte hDemo passe devant Bulle pendant 1,2 seconde. La descente, le sursaut et le son poc partagent le même repère à 56 % de la durée.

Pour le bâillement (scène 4), la réaction puff conserve les poses au clic et réutilise les visages de sleepyFace. Les bouches se ferment en 120 ms. Les joues de Bulle gonflent avec 144 ms de décalage. La réaction dure 1,2 seconde.

Pour la mutation (scène 19), la réaction hug reprend les poses au clic et détache la valise de Bulle. Le tampon, la mention « DEMANDE ANNULÉE » et le son poc partagent le même repère à 53 % des 1,2 seconde. La scène sans interruption conserve « Mutation suspendue ♥ ».
