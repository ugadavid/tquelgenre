# L’Atelier · Carnet de conception

[Inventaire](README.md) · [Feuille de route](missions.md)

## Le premier geste à réussir

David écrit **valise**. Une vignette montre la demande de mutation. Il clique sur **Réaction**. Bulle abandonne sa valise, serre Plume et le doudou. Miette tamponne « DEMANDE ANNULÉE ». Aucun passage par les préférences, aucun clic à synchroniser. La scène reste sélectionnée pour un second visionnage. Un lien copiable permet de revenir exactement au même essai.

Trois autres recherches de référence :

- **Chaussette** retrouve la pêche, sa réaction et le souvenir sur Plume au premier mot.
- **Miette** filtre toutes ses apparitions, même lorsque son prénom est absent du titre.
- **Coucou** distingue le salut du duo en partie et la scène sur l’île. Les intitulés identiques ne doivent jamais écraser une fiche.

## Trois espaces

| Jeu | Atelier | Coulisses |
|---|---|---|
| Apprendre, personnaliser et retrouver ses découvertes | Concevoir, tester et comparer le front | Créer, classer et administrer les contenus pédagogiques |
| Apprenant | Équipe graphique et développement | Équipe éditoriale |
| Réglages, score et souvenirs du joueur | Préférences d’essai, données fictives et favoris | Données éditoriales et médias autorisés |

Le jeu conserve les tenues, l’apparence des cartes, les préférences sonores, les gestes, l’accessibilité et l’album personnel. Les surprises restent spontanées. Les boutons de développement MBolo et Surprise quittent l’accueil public au moment de la séparation. Depuis FRONT-010, les relectures personnelles portent sur les découvertes. Le catalogue complet reste en démonstration.

L’Atelier reçoit les simulations d’absence, les dates et saisons forcées, les commandes de réaction, la galerie complète, les pannes simulées, les réglages techniques et les prototypes. Les préférences du joueur sont accessibles directement dans le Jeu, sans détour obligatoire par MBolo. Les Coulisses restent sur leur branche. Aucun identifiant d’administration dans le front.

## Studio de cinéma d’animation

Une grande surface de travail lumineuse, une barre latérale persistante sur ordinateur, un tiroir sur téléphone. Recherche et bouton **Ouvrir le jeu** toujours accessibles. Planches de personnages, bobines, projecteur, clap, vignettes et étagères d’accessoires servent de repères. Aucun décor ne réduit l’espace de lecture ni ne masque les commandes. Les animations d’accueil respectent la réduction des mouvements.

À son bureau, Miette porte des lunettes, un crayon derrière l’oreille, une petite tasse de café à portée de patte. Sur sa plaque :

> **MIETTE**  
> Directrice générale de la production  
> Direction artistique, ressources humaines et approvisionnement en fraises.

### Les douze rubriques

| Destination | Travail proposé |
|---|---|
| L’île | Accueil, introduction, hésitations, réactions et souvenirs |
| Les animations | Galerie, filtres, fiches, lecteur et projection |
| Les personnages | Plume, Bulle, Miette, expressions, poses et points d’attache |
| Le dressing | Costumes, accessoires, dates et variations saisonnières |
| Les cartes | Matières, palettes, typographie, couleurs, mouvements et coins |
| Les décors | Fonds, éclairages, saisons, météo visuelle et moments de la journée |
| La sonothèque | Audition isolée, volume, synchronisation et silence |
| Les interactions | Glissé, seuils, vibrations, souris, clavier et tactile |
| Les écrans | Accueil, série, fiche, réponses, bilan, aide et album |
| Le laboratoire | Expériences et prototypes isolés |
| Le contrôle technique | Versions, ressources, performances, pannes et tests |
| Les réglages | Préférences propres à l’Atelier, remise à zéro limitée à cet espace |

## Galerie et fiche

La galerie ouvre sur les favoris, les consultations récentes et la recherche. Les filtres combinent collection, personnage, accessoire, son, version, durée, type de déclenchement et disponibilité d’une réaction ou d’un souvenir. Conserver la liste et sa position au retour. Prévoir un état vide avec retrait des filtres, une miniature de repli et une navigation clavier.

Collections à couvrir : présentation et accueil, Pendant ton hésitation…, Pris sur le fait !, souvenirs en partie, Pendant ton absence…, complicités, réponses, encouragements et consolations, gestes et interactions, saisons, fêtes et expériences. Une ressource peut appartenir à plusieurs filtres.

**Fiche pilote** · La demande de mutation, n° 19, 16 secondes, Plume, Bulle et Miette, valise, doudou, cœur et tampon. Version initiale 0.1.1.98, réaction 0.1.1.120. Lancer au choix la scène normale ou la réaction vers 2,3 secondes. Aucune commande de souvenir pour cette fiche. Pour le trampoline, offrir les quatre variantes, dont les pieds dans le vide.

Chaque fiche porte un identifiant stable indépendant du titre et du rang, le nom, les alias, la famille, les personnages, les accessoires, les sons, la durée, la version d’introduction, la version de modification, une miniature, les commandes disponibles et les scènes liées. Le carnet de fabrication associe intention, scénario, problèmes, décisions, pistes d’amélioration, sources et tests GitHub. Les métadonnées devront alimenter automatiquement la galerie. L’inventaire actuel donne la base technique. Le renseignement éditorial complet relève de FRONT-003.

## Lecteur et outils de travail

- **Scène originale**, **Réaction**, **Souvenir en partie** quand ils existent. Prévoir un départ automatique à l’instant conseillé ou un déclenchement manuel, avec un curseur pour modifier cet instant.
- Lecture, pause, arrêt, début, fin, scène précédente ou suivante, déplacement dans le temps, pas avant et arrière, ralenti à 25 % et 50 %, vitesse normale et accélérée, boucle, son, capture d’image et plein écran.
- **Mes favoris** et **Récemment consulté** restent locaux à l’Atelier. **Surprends-moi !** respecte les filtres. **Projection privée** enchaîne une collection et permet de quitter sans perdre la sélection.
- **Comparateur** synchronisé sur deux vues. Portrait et paysage, ordinateur et téléphone, avant et après, avec et sans accessoires. Un seul son à la fois. Ne pas charger deux pages publiques instrumentées.
- **Lien de travail** · Voir les paramètres du [lecteur FRONT-004](lecteur.md). Les anciens liens restent opérationnels.
- Pour chaque moteur, indiquer les commandes réellement possibles. Les animations Web, les minuteries, le dessin par image et Web Audio doivent partager une horloge ou pouvoir être rejoués depuis un état initial déterministe. Une recherche temporelle ne doit ni doubler un son, ni comptabiliser un geste, ni produire une découverte. Rendre explicite le pas temporel retenu pour les animations sans images fixes.

## Séparation et limites

**État FRONT-005** · Les [simulations](simulations.md) sont publiques par adresse, sans compte ni données privées. La séparation des commandes est documentée dans [FRONT-010](interfaces.md).

Une route discrète sur GitHub Pages reste publique. Décision à prendre avant publication de l’Atelier : démonstrateur sans données privées ou accès authentifié sur un hébergement adapté, par exemple OVH. Le serveur doit contrôler l’accès aux ressources privées. Les outils graphiques ne reçoivent aucun droit d’écriture dans les Coulisses.

Isoler les données d’essai en mémoire ou dans un stockage dédié. Un préfixe distinct prévient les collisions accidentelles, pas les lectures entre applications de même origine. Prévoir un véritable isolement d’origine si nécessaire. Une remise à zéro de l’Atelier ne touche jamais au Jeu. Garder Gustave hors de l’Atelier, y compris les aperçus. Conserver le pixel du Labo à un seul chargement, sans rappel interne, cookie, identifiant ni référent.

## Après les deux chantiers

L’archipel reste une idée à reprendre. En appuyant sur Jouer, la caméra s’éloigne de l’île et les nuages découvrent les territoires de l’Atlas. Maison, commerces, santé, transports, restauration, nature, éducation et travail sont des exemples à confronter à la pédagogie. Plume et Bulle accompagnent l’exploration. Miette réclame une fraise au péage. Aucun développement de l’archipel dans ces onze missions.
