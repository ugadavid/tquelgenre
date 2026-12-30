# TQG-FRONT-004 · Lecteur et comparateur

[Bureau](bureau.md) · [Catalogue](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019#catalogue) · [Missions](missions.md)

[ARCH-008 · Le grand voyage](archipel.md#essayer-arch-008) · Lire les six plans en continu. Comparer avec la reprise express ou le départ en plein trampoline. En mouvements réduits, ces deux fiches ouvrent directement la carte témoin.

[ARCH-007 · Le voyage inverse](archipel.md#essayer-arch-007) · 12,5 s. Suivre la fraise jusque dans la valise et retrouver **Reprendre** à la carte 4 de la série témoin.

[ARCH-006 · La révélation](archipel.md#essayer-arch-006) · Lecture automatique de 12 s. La brume découvre le phare et le moulin. Repérer le changement de cap à 8,65 s.

[ARCH-005 · La traversée des nuages](archipel.md#essayer-arch-005) · Lecture automatique de 10 s. Observer la fraise vers 4,5 s et la coupe à 9 s.

[ARCH-004 · Capitaine Miette](archipel.md#essayer-arch-004) · Lecture automatique de 9,8 s. Retrouver la rafale à 3,6 s et la casquette à 7,5 s.

[ARCH-003 · Décollage !](archipel.md#essayer-arch-003) · Lecture automatique de 6,6 s. Observer la poussée à 3,78 s et la feuille dorée à 5,55 s.

[ARCH-002 · Tous à bord !](archipel.md#essayer-arch-002) attend un clic sur **Jouer** dans le cadre ou sur **Lire** dans le lecteur. En comparaison, un seul clic lance les deux vues. La projection enchaînée démarre automatiquement. [Comparer les deux montages](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019&scene=arch.depart&compare=cuts#bureau) pour voir le départ en 4,5 s à gauche et le montage original de 1,8 s à droite. La vue B attend sur son image finale.

[ARCH-001 · Comparer le recul avec et sans parallaxe](archipel.md)

## Étudier la marche arrière de Miette

[Ouvrir le souvenir à 0,25×](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019&scene=ile.typo&mode=souvenir&speed=0.25#catalogue). Cinq secondes de scène durent environ vingt secondes. [S’arrêter à 2,450 s](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019&scene=ile.typo&mode=souvenir&speed=0.25&pause=2450#catalogue) puis avancer avec **+ 1**. Le papier repart avec Miette. **− 1** revient au pas précédent.

- Un pas représente 1/60 s du temps de la scène, quelle que soit la vitesse ou la fréquence de l’écran. Déplacer le curseur puis le relâcher pour examiner une pose. **Arrêt** revient au début en pause. **Rejouer** relance.
- Dans une scène de l’île, cliquer sur **Pris sur le fait ici !** ou choisir **Réaction** puis déplacer **Interrompre à**. Le lecteur montre 320 ms de préparation avant la réaction. Miette conserve son tampon 1,5 s de plus. **Souvenir** montre le premier mot lorsque la fiche le permet.
- **Boucle** répète la fiche. **Projection** enchaîne la sélection filtrée, puis revient à la première. Les deux modes sont exclusifs. Fermer avec la croix ou Échap pour retrouver la liste. En plein écran, Échap quitte d’abord le plein écran.
- Activer **Son** relance la scène à vitesse normale. Seule la vue A est sonorisée. Les recherches, les autres vitesses et les pauses coupent le son. Après interruption, rejouer pour retrouver toute la bande sonore. Le navigateur peut bloquer la lecture automatique.
- **Image SVG** fige la vue A et télécharge une illustration autonome. L’ouvrir dans un navigateur compatible avec foreignObject. Ce rendu expérimental dépend des polices, du format de fenêtre et du traitement des pseudo-éléments. Il peut différer de l’écran.
- **Copier le lien** conserve la scène, le mode, la vitesse, le point de déclenchement t en ms, le comparateur et sa phase B. En pause, le lien inclut aussi le temps arrêté. Les liens ne contiennent ni favoris ni données de partie.

## Deux vues

[Comparer le vol et le rattrapage à 580 ms](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019&scene=ile.trampoline&mode=reaction&t=3400&compare=phase&b=7200&pause=580#catalogue). Les quatre repères sont 300, 3 400, 7 200 et 9 600 ms. La vue la plus courte reste sur sa dernière pose.

Les formats comparent deux tailles de fenêtre simulées. Le mode avant / après avance B de 500 ms. Le masquage en B concerne uniquement les éléments repérés dans horloge.js, par exemple le cortège de Miette ou la chaussette. Les éléments fusionnés avec le dessin restent visibles.

## Maintenance et contrôle

Le lecteur pilote deux copies isolées au maximum, issues du même chargement du Labo. Chaque vue confirme le temps dessiné avant le pas suivant. La fermeture détruit les cadres. Le Labo, les liens publics et le compteur restent inchangés.

- Les animations Web et CSS sont mises en pause et positionnées par le lecteur. Les souvenirs se rembobinent directement. Ailleurs, revenir en arrière reconstruit la vue puis avance en silence. Un délai de préparation est normal.
- Les minuteries et les dessins par requestAnimationFrame progressent par intervalles de 1/30 s au maximum. Les échéances intermédiaires sont respectées. Les effets liés au rafraîchissement, au son ou à une promesse native restent approximatifs. Les gestes sans durée enregistrée ont une fenêtre de lecture estimée. Le dernier instant précède le nettoyage de 0,1 ms.
- Depuis la racine, lancer avec Playwright et Chromium les scripts Python tests/atelier-bureau.py, tests/atelier-catalogue.py et tests/atelier-lecteur.py. Le dernier vérifie la vitesse, la pose à l’aller et au retour, le SVG rouvert, les phases synchronisées, le concert, la boucle, le tampon en accès direct, la projection filtrée et la fermeture. Contrôler à l’oreille le son sur le navigateur cible.

À la fermeture du lecteur, la fiche affichée retrouve le focus sur le bouton du mode utilisé si elle figure dans la liste. Cela vaut aussi pour un [lien direct vers le tampon](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=019&scene=ile.transfer&mode=reaction&pause=1100#catalogue).
