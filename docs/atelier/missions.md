# TQuel Genre ? · Les onze missions du front

[Inventaire de référence](README.md) · [Conception fonctionnelle](conception.md) · [Contrôles](recette.md)

Les onze missions sont réalisées. Voir la [qualification sous Chromium et ses limites](qualification.md). Chaque étape conserve un Labo jouable et met à jour son guide, sa recette et ses repères dans la même livraison.

## Chantier A · Accéder à notre travail

### TQG-FRONT-001 · Inventaire et conception — réalisée

Figer les repères de la 0.1.1.120, inventorier le patrimoine visuel, sonore et fonctionnel, cartographier les accès et les dépendances, distinguer les trois publics. Livrables vérifiables par régénération du catalogue et essai des 24 entrées. Aucun changement dans le jeu.

### TQG-FRONT-002 · Première interface de l’Atelier — réalisée

[Ouvrir le bureau](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=003#bureau) · [Guide et recette](bureau.md)

Dessiner le studio de Miette, le tableau de bord, les douze destinations et les états de recherche. Tester une première navigation sur ordinateur et téléphone, au clavier et au toucher. Un clic ouvre le jeu, sans forcer une situation. Valider le mode d’accès avant toute exposition publique. Un aperçu ne doit pas compter comme une visite du jeu.

### TQG-FRONT-003 · Catalogue et accès directs — réalisée

[Catalogue](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=003#catalogue) · [Le tampon en un clic](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=003&scene=ile.transfer&mode=reaction#catalogue) · [Recette et limites](bureau.md)

Brancher les fiches sur les fonctions existantes via des commandes partagées. Commencer par mutation, pêche, trampoline et les deux Coucou, puis couvrir les registres et les animations hors registre. Ajouter métadonnées, miniatures, filtres, favoris, historique local, tirage aléatoire et liens partageables. Depuis le résultat « valise », une action montre le tampon, sans traverser les menus ni attendre le final. Une scène ajoutée au registre apparaît automatiquement. Préserver les anciens fragments.

### TQG-FRONT-004 · Lecteur et comparaison — réalisée

[Guide et recette](lecteur.md) · [Miette au ralenti](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=004&scene=ile.typo&mode=souvenir&speed=0.25#catalogue)

Unifier progressivement l’horloge des moteurs. Réaliser les commandes de [lecture et inspection](conception.md), la projection privée et le comparateur. Vérifier pause et reprise, pas dans les deux sens, boucle sans fuite, sélection de l’instant du gag et arrêt des sons. Comparer les quatre phases du trampoline puis les moteurs à dessin continu. Afficher les limites de chaque moteur.

### TQG-FRONT-005 · Préférences et simulations — réalisée

[Ouvrir les simulations](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=005#simulations) · [Guide, limites et recette](simulations.md)

Distinguer ce que le joueur choisit de ce que l’équipe force. Séparer données, commandes et réinitialisations. Faire une série témoin, ouvrir l’Atelier, y provoquer une absence, une fête et un souvenir, puis contrôler score, historique, préférences, album et progression du joueur. Conserver les préférences existantes, respecter le silence et les mouvements réduits.

## Chantier B · Organiser le code et les ressources

### TQG-FRONT-006 · Images et polices — réalisée

[Mesures, recette, licences et retour arrière](ressources.md)

Extraire par lots les 99 WebP et 6 polices en contrôlant les empreintes des octets décodés. Stabiliser les chemins relatifs sous GitHub Pages et les licences. Vérifier polices chargées, textures, illustration des mots, capture PNG, photos spéciales et reconstitution d’album. Comparer le premier affichage et le cache chaud. N’enlever les données intégrées qu’après validation des usages.

### TQG-FRONT-007 · Sons — réalisée

[Guide et recette audio](sons.md) · [Mixage du Labo](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.122#sons)

Séparer les 7 charges PCM mono 24 kHz des sons de synthèse. Conserver les 28 libellés de mixage, les niveaux par timbre, les préférences et la reprise après geste utilisateur. Comparer les échantillons, le son de page, le flash, la guitare, la batterie et les POC. Tester l’échec de chargement, le silence et l’interruption.

### TQG-FRONT-008 · Feuilles de style — réalisée

[Plan des feuilles et recette comparative](styles.md) · Labo 0.1.1.123 et Atelier 008.

Extraire d’abord à ordre constant puis regrouper fondations, écrans, composants, personnages, mouvements et adaptations. Vérifier cascade, sélecteurs, unités de conteneur, superpositions, thème Minuit, portrait, paysage et mouvements réduits. Comparer les captures aux mêmes instants. Repères de régression : carte sur le nez, bras uniques, tampon et valise.

### TQG-FRONT-009 · Modules JavaScript — réalisée

[Plan du code partagé et recette](modules.md) · Labo 0.1.1.124 et Atelier 009.

Dégager état, stockage, horloge, son et cycle de vie avant les contrôleurs d’écrans. Découpler le choix d’une scène de son exécution. Migrer une famille à la fois en gardant la même implémentation pour les deux interfaces. Démarrer, interrompre, rejouer et fermer sans écouteur, minuterie, décor ou son résiduel. Maintenir les URL, la série et le retour direct à la fiche.

### TQG-FRONT-010 · Deux interfaces distinctes — réalisée

[Accès et recette](interfaces.md) · Jeu 0.1.1.125 et Atelier 010.

Assembler le Jeu et l’Atelier autour des composants communs. Retirer les outils de production des menus du Jeu. Test d’entrée sans compte, reprise, mode démo isolé, anciennes URL et contrôle des accès. Vérifier une mesure par chargement du Jeu et aucune pour l’Atelier. Le contenu privé ne doit jamais être livré par un fichier public.

### TQG-FRONT-011 · Qualification et transmission — réalisée sous Chromium

Comparer les deux interfaces à la référence. Vérifier les 19 scènes, réactions et variantes, les 5 souvenirs, les 35 scènes du duo, les fêtes, albums, apparences, gestes, sons, erreurs simulées, données existantes et accessibilité. Mesurer poids et requêtes sur chargement froid puis chaud. Documenter les écarts acceptés, la procédure de retour arrière et les guides propres à chaque public.

## Proposition initiale pour mémoire · [implantation retenue](interfaces.md)

- `swipe/labo/` reste la référence jouable pendant la transition. `swipe/jeu/` et `swipe/atelier/` sont des destinations proposées.
- `src/` regroupe `core`, `game`, `characters`, `animations`, `cards`, `audio`, `screens`, `settings` et `atelier`. Les services communs ignorent les boutons de l’Atelier.
- `assets/` distingue `characters`, `costumes`, `accessories`, `backgrounds`, `illustrations`, `sounds` et `fonts`. Styles, données, tests, documentation et rapports ont chacun leur emplacement.
- Exemple de dossier `src/animations/hesitation/19-mutation/` avec `scene.js`, `reaction.js`, `styles.css`, `metadata.json` et `preview.webp`. Les accessoires communs sont référencés, pas recopiés.
- Conserver HTML, CSS et JavaScript natifs. Étudier une exportation autonome en un seul HTML pour démonstration et archive, générée depuis les sources communes. Ne jamais entretenir deux moteurs à la main.

**Retour arrière** · Chaque extraction doit pouvoir être annulée indépendamment. Conserver les anciennes ressources pendant la vérification des caches et des liens. En cas de régression, restaurer le dernier lot fonctionnel sans réinitialiser les données utilisateur. La branche pédagogique reste indépendante.
