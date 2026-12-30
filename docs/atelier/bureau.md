# TQG-FRONT-002 à FRONT-005 · Le bureau de Miette

[Ouvrir l’Atelier](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=020#bureau) · [Portrait officiel](../../swipe/atelier/miette.webp) · [Missions](missions.md)

[Explorer l’archipel](https://ugadavid.github.io/tquelgenre/swipe/atelier/archipel.html?v=020) · [Îles, film et douze départs](iles.md)

[ARCH-008 · Le grand voyage](archipel.md#essayer-arch-008) · Lire les six plans en continu. Comparer avec la reprise express ou le départ en plein trampoline. En mouvements réduits, ces deux fiches ouvrent directement la carte témoin.

[ARCH-007 · Le voyage inverse](archipel.md#essayer-arch-007) · 12,5 s. Suivre la fraise jusque dans la valise et retrouver **Reprendre** à la carte 4 de la série témoin.

[ARCH-006 · La révélation](archipel.md#essayer-arch-006) · Lecture automatique de 12 s. La brume découvre le phare et le moulin. Repérer le changement de cap à 8,65 s.

[ARCH-005 · La traversée des nuages](archipel.md#essayer-arch-005) · Lecture automatique de 10 s. Observer la fraise vers 4,5 s et la coupe à 9 s.

[ARCH-004 · Capitaine Miette](archipel.md#essayer-arch-004) · Lecture automatique de 9,8 s. Retrouver la rafale à 3,6 s et la casquette à 7,5 s.

[ARCH-003 · Décollage !](archipel.md#essayer-arch-003) · Lecture automatique de 6,6 s. Observer la poussée à 3,78 s et la feuille dorée à 5,55 s.

[ARCH-002 · Tous à bord !](archipel.md#essayer-arch-002) · Dans la projection, cliquer sur **Jouer**. **Début** permet de refaire le geste. [Comparer les deux montages](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=020&scene=arch.depart&compare=cuts#bureau).

[ARCH-001 · Au-delà des nuages](archipel.md) · Depuis le bureau, ouvrir le plan de caméra puis comparer la profondeur avec le ciel fixe.

Le bureau est une page publique accessible par son adresse. Aucune entrée dans le jeu, aucun compte, aucune donnée privée, aucun droit d’administration. **Ouvrir le jeu** lance l’accueil ordinaire du Labo dans un nouvel onglet. Seul un départ volontaire vers le Labo charge le jeu et son compteur habituel.

**Ouvrir le jeu** lance la version personnelle. Les raccourcis d’essai portent `demo=1` et leurs données restent dans l’onglet. Voir [les deux interfaces](interfaces.md).

## Faire un tour

Le bouton **Simulations** ouvre la [régie de FRONT-005](simulations.md). On la retrouve aussi dans Laboratoire et Réglages. Chaque changement crée une nouvelle copie de la partie fictive.

1. Choisir **Portrait officiel** ou le profil de Miette. Afficher le portrait en 1 536 × 1 024, le télécharger ou fermer avec Échap.
2. Essayer les raccourcis vers l’île, les surprises, le dressing et les personnages. Le volet latéral donne accès aux douze rubriques. Sur téléphone, utiliser le menu en haut à gauche.
3. Appuyer sur **/** ou **Ctrl + K** (⌘ K sur Mac). Chercher « valise », « chaussette », « étoile » ou « Miette ». Les accents sont facultatifs. Échap efface la recherche. Essayer une recherche sans résultat, puis **Effacer**.
4. Dans « valise », choisir **Réaction**. Miette tamponne la demande. L’inscription reste 1,5 s de plus dans cet aperçu. [Revoir le tampon](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=020&scene=ile.transfer&mode=reaction#catalogue).
5. Dans « chaussette », comparer **Scène**, **Réaction** et **Souvenir**. Dans « Coucou », distinguer le duo et l’île. Sur le trampoline, choisir une des quatre phases. **Copier le lien** conserve le mode et la phase. **Rejouer** relance le même essai. Échap ferme la projection.
6. [Tout le catalogue](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=020#catalogue) propose 73 fiches, 22 réactions avec variantes et 5 souvenirs au premier mot. Filtrer par collection, personnage, durée ou disponibilité. **Surprends-moi !** respecte la sélection. Les repères sonores et les versions de réaction sont aussi recherchables. Les sons identifiés ne forment pas encore une liste exhaustive.
7. L’étoile et les vingt dernières fiches utilisent uniquement les clés locales tquelgenre.atelier.v1.favoris et tquelgenre.atelier.v1.recents. Vider les récents depuis leur onglet. Si le stockage est refusé, la sélection reste en mémoire. Les réglages de densité et de mouvement durent le temps de la page.

## Repères techniques

Le [bureau](../../swipe/atelier/) se sert en HTTP avec le dossier labo voisin. À la première lecture, projection.js récupère le document 0.1.1.125 avec ses 26 scripts communs, 24 feuilles de style, 105 fichiers graphiques et 7 sons une seule fois par page. Il prépare une copie en mémoire avant le démarrage du jeu et exclut le pixel. Chaque essai dispose de son propre cadre isolé sans accès au stockage du joueur, sans connexion externe et sans vibration. La fermeture détruit le cadre. Le son dépend des autorisations de lecture automatique du navigateur. Les mouvements réduits bloquent les lectures.

Après actualisation de [l’inventaire](inventaire.json), exécuter `python tools/catalogue_atelier.py` et versionner catalogue.js. Les registres de l’île, des duos et des fêtes alimentent les fiches sans saisie en double. Les cinq essais hors registre sont explicités dans le générateur. Une nouvelle fiche sans miniature utilise le dessin commun. Les 45 miniatures spécifiques proviennent des 19 scènes de l’île et des 26 photos de l’album. Les autres rubriques conservent leurs liens vers les panneaux existants.

À chaque changement de version du Labo, contrôler le [contrat des modules](modules.md) avec projection.js, la version attendue et les instants de réaction. L’adaptateur dépend encore du HTML et des fonctions internes du Labo. Consulter le [guide du lecteur](lecteur.md) pour les limites de chaque moteur.

Le portrait est une création originale générée pour l’Atelier. Les planches du duo, les tenues d’hiver et la photo du concert proviennent du Labo. La vignette de l’île reprend une capture locale de la mutation interrompue. [Nunito et sa licence](../../swipe/atelier/OFL.txt) proviennent également de la référence.

## Vérification

Depuis la racine, exécuter `python tests/atelier-bureau.py` avec Playwright et Chromium (variable CHROMIUM si nécessaire). Le test local intercepte les destinations externes. Il couvre les douze rubriques et le bureau, les deux modes de navigation, la recherche, le portrait, les réglages, l’absence d’appel externe avant sortie et la destination du bouton de jeu.

Essais de FRONT-002 réussis en 1 920 × 1 080, 1 024 × 768, 390 × 844, 320 × 640 et 568 × 320 dans Chromium. Le dernier clic est vérifié hors ligne par l’ouverture du nouvel onglet et la requête de navigation, sans charger le site distant. Vérification complémentaire de la copie locale du Labo avec le bouton Jouer et un seul appel du pixel intercepté. Le registre de FRONT-001 se régénère à l’identique.

Pour FRONT-003, lancer aussi `python tests/atelier-catalogue.py`. Chromium charge les fichiers locaux via interception HTTP. La recette vérifie le tampon par recherche et lien direct, les favoris, les récents, les deux Coucou, la hauteur du duo sur mobile, le tirage filtré, les 100 lancements et l’absence de requête externe. Elle vérifie les états du moteur et ne juge pas chaque image ni la restitution sonore.
