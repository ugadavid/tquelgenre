[Accueil du dépôt](../README.md) · [Démarrage local](developper.md) · [Guide de jeu](jouer.md)

# Vérifier le Labo

[FRONT-011 · Qualification du Jeu et de l’Atelier](atelier/qualification.md)

Ces parcours décrivent les **résultats attendus**. Choisis les essais qui correspondent à la modification. Pour les tests de collection, utilise un profil de navigateur réservé aux essais, afin de garder ton album personnel intact.

Pour les sons, consulter la [recette audio](atelier/sons.md). Pour les fichiers graphiques, suivre la [recette HTTP et PNG](atelier/ressources.md).

## Jeu et Atelier

Suivre la [recette des interfaces](atelier/interfaces.md) et lancer `python tests/jeu-atelier.py`. Les fiches qui mentionnent MBolo, les réglages de date ou les pannes décrivent la démo. Les ouvrir dans un autre onglet.

## Le tour rapide

Ouvre [le jeu](https://ugadavid.github.io/tquelgenre/swipe/labo/) sans fragment d’adresse. Reste dans cet onglet jusqu’à la fin du parcours.

| Geste | Ce qu’on doit observer |
| --- | --- |
| 1. Retourner « éclair », puis revenir au mot | L’image correspond. Le compteur affiche toujours 01 / 16 et les deux scores sont à zéro. |
| 2. Ouvrir la fiche avec **I** ou le bouton d’information, puis la fermer | La fiche donne « un éclair ». La carte est encore là. |
| 3. Faire un petit glissé lent et revenir au centre avant de relâcher | La carte revient en place. Aucune réponse enregistrée. |
| 4. Envoyer « éclair » à droite puis ouvrir **Mes réponses** | Une seule entrée, « un éclair », 1 OK et 0 KO. Noter le mot de la deuxième carte. |
| 5. Ouvrir **Personnaliser → Carte, gestes et duo** | Modifier la matière et la taille du mot. Aucun envoi de carte. |
| 6. Choisir **Retour au jeu** | Même deuxième carte, 1 OK, 0 KO, une seule entrée dans le journal. |
| 7. Depuis **Mes réponses**, demander à recommencer puis choisir **Continuer la partie** | La demande est annulée. La carte et les compteurs restent identiques. |

**Pour contrôler le bilan**, fais exprès de te tromper une fois. Au besoin, consulte les fiches des autres mots. Le bilan doit donner 15 OK et 1 KO. **Rejouer les erreurs** doit ramener le seul mot manqué, avec des compteurs à zéro. Une réussite sur cette seule carte ne rapporte pas la photo du 16/16.

## Aide intégrée

1. Dans une partie, répondre une fois et retourner la carte suivante. Noter le mot, la face et le score. Toucher **?** en bas à droite. **Présentation** propose « lune ». Glisser à gauche pour lire « Bravo, une lune ! ». Attendre le dessin du soleil et glisser à droite pour obtenir « Bravo, un soleil ! ». La lune revient. Inverser les gestes et vérifier les deux corrections, « Une lune, à gauche ! » puis « Un soleil, à droite ! ».
2. Sur un écran étroit puis en paysage, ouvrir les quatre rubriques dans l’ordre. Le contenu défile verticalement. Les onglets et la croix restent accessibles. Essayer aussi le thème Minuit. Dans **Présentation**, ramener le glissé au centre avant de relâcher. Vérifier que le mot reste en place sans résultat. Toucher deux fois le même côté pendant le retour de la carte. Le mot doit changer une seule fois. Essayer aussi les flèches sur la miniature. Changer de rubrique pendant la correction, puis revenir à **Présentation**. Vérifier que la lune reste en place.
3. Dans **Raccourcis**, vérifier les réglages affichés après une modification de police, de taille ou de son. Dans **Version**, comparer le numéro à la balise `application-version` de la page livrée. Dans **Outils**, déplier les crédits et vérifier les six polices et la licence.
4. Fermer par la croix. Rouvrir avec **F1** puis utiliser les flèches, Début et Fin sur les onglets. **I** ne doit pas ouvrir une fiche pendant la lecture. **Échap** referme seulement l’aide. Vérifier la face, le score et le focus, puis essayer un geste indiqué dans **Raccourcis**.
5. Ouvrir la démo MBolo dans un onglet séparé. Retourner la carte d’essai, puis toucher **?** en haut. Vérifier le KO simulé à gauche et le OK simulé à droite sans changer de miniature, puis le mode **MBolo · sans score**. Fermer l’aide et vérifier le verso et le panneau d’essai. Revenir au jeu et contrôler le score.
6. Dans un nouvel onglet, ouvrir le [lien direct](https://ugadavid.github.io/tquelgenre/swipe/labo/#aide). Vérifier que l’entraînement reste jouable quand les mascottes sont masquées ou les animations réduites. **Échap** doit rendre le clavier à la première carte. Appuyer sur **→** pour obtenir 1 OK sur « éclair ».

## Au doigt, sur téléphone

Avec les mascottes animées, **Expression totale** et **En automatique**, ouvrir [Complicité](https://ugadavid.github.io/tquelgenre/swipe/labo/#complices).

| Essai | Résultat attendu |
| --- | --- |
| Passer du portrait au paysage, laisser le duo se redresser, revenir en portrait. Répéter de l’autre côté. | Un dérapage à chaque changement stabilisé. Le sens et la première mascotte s’inversent au retour. Une ouverture directement en paysage reste calme. |
| Reprendre la carte pendant la bascule | La scène s’interrompt, le glissé répond immédiatement. Aucun envoi dû à la rotation seule. |
| Maintenir puis relâcher un coin inférieur | Le verso conserve la matière. Les deux curieuses détournent les yeux. Aucun OK ni KO. |
| Tapoter deux fois le même nez, puis attendre la fin du nettoyage | Une seule scène du chiffon, avec le son si activé. Tester ensuite un appui simple sur le panneau, qui doit bien compter comme choix simulé. |
| Envoyer cinq fois du même côté | L’autre mascotte boude. Inspecter les bras croisés avec une tenue du jour et une tenue de fête. |
| Passer de Complicité à [Surprises](https://ugadavid.github.io/tquelgenre/swipe/labo/#surprises) puis revenir | Neuf choix puis vingt-six surprises puis neuf duos. Le changement arrête la scène. |
| Rejouer puis interrompre chaque surprise | Les spots et la boule accompagnent la danse, la coupe apparaît au chifoumi et l’ourson sur son oreiller suit la dormeuse. Rien ne reste sur le plateau ni sur les commandes. |
| Rejouer Retour | Les mascottes courent, plaquent leurs mains sur la vitre puis regardent le cœur dans la buée. Vérifier le réglage Retour et le nettoyage après interruption. |
| Revenir après deux heures, page ouverte | Retour est réservé à cette durée ou plus. Deux longues absences consécutives ne répètent pas la scène. |
| Rejouer Attente | Sur deux petits bancs, elles guettent le joueur, joues dans les mains. La rose bondit en premier et la bleue fait un dernier saut. Vérifier les bras, le réglage Attente et le retrait des accessoires après interruption. |
| Rejouer Réconfort | La rose sèche la larme de la bleue en deux gestes. La bleue sourit la première. Elles se serrent puis regagnent leur place. Vérifier le réglage Réconfort et le retrait des accessoires après interruption. |
| Rejouer Cadeau | La bleue offre une marguerite. La rose rougit et la cache derrière son dos. La fleur dépasse près de sa tête. Vérifier le réglage Cadeau et le retrait de la fleur après interruption. |
| Rejouer Câlin | Les deux mascottes se serrent, rougissent et se séparent. Le cœur revient au dernier regard. Vérifier les battements, le silence à zéro et la disparition du cœur après interruption. |
| Rejouer Secret | La rose chuchote, les deux se figent puis rient. La bleue rit encore une fois. Vérifier le réglage Secret et le retrait des bulles à la sortie. |
| Rejouer Cartons | Deux panneaux fixes. Un œil dépasse, puis deux. Les mascottes éjectent les panneaux en deux temps. Vérifier le réglage Cartons et interrompre avant le saut pour contrôler le retour des mascottes. |
| Rejouer Évasion | Debout sur un seau retourné, la bleue porte la rose, à moitié hors du cadre. Le seau bascule et la rose retombe sur la bleue puis chacune regagne son côté. Contrôler le son Chute et le retrait du décor après interruption. |
| Rejouer Portrait | La caricature pivote et laisse place à un cœur qui bat deux fois, avec deux empreintes. Vérifier le son Chevalet et le retour de la carte après interruption. |
| Rejouer Dispute deux fois | Dispute silencieuse, accolade sans pattes en double et deux sourires avec un tintement. Un seul regard noir sous le cœur. La mascotte qui le lance change au second essai. Interrompre restaure les fonds et les pattes. |
| Rejouer Espions deux fois | Le coin change de côté. Le pli affiche trois points d’interrogation. La carte se referme avant les sifflements. Interrompre pendant le pli doit libérer la carte. |
| Rejouer Dessin deux fois | Les lunettes disparaissent et une moitié de moustache repousse après le second gommage. Le côté change. Vérifier le son Gomme et la restitution de la carte. |
| Rejouer Sabotage | La bleue commence à pousser, la rose aide puis rétablit la frontière. Les libellés restent lisibles. Vérifier la symétrie finale, le son Frontière et le nettoyage en cas d’interruption. |
| Rejouer Places deux fois | La bleue commence à gauche, la rose à droite. Les panneaux restent fixes. Après le choc central, chacune retrouve son côté. Celle qui saute change. Interrompre restaure les fonds. |
| Rejouer Bulles deux fois | Les rôles alternent. Après le rangement du flacon et de l’anneau, les bulles montent. La dernière éclate sur le museau vers 3,48 s. Vérifier le plop et le silence à volume nul. |
| Écouter Concert | Guitare et batterie ensemble puis silence. POC au rebond. Couper chaque piste dans Autres sons et vérifier après rechargement. Interrompre avant le rebond annule le POC. |
| Rejouer Concert deux fois | Guitare et batterie alternent. À 2 s les instruments sont cachés. La baguette tourne encore, rebondit sur la tête de la batteuse et tombe. Une interruption retire tous les accessoires. |
| Rejouer Yoga deux fois | Deux poiriers au départ, un seul à 2 s et à 3,25 s malgré deux tentatives. Les deux mascottes sont debout à 4,21 s. Les rôles alternent. Interrompre retire les tapis. |
| Rejouer Lecture deux fois | Un seul livre à l’envers dès le départ. À 2,9 s il est encore inversé. À 3,45 s les deux livres sont à l’endroit. La lectrice change à la deuxième séance. Interrompre la scène retire les livres. |
| Rejouer Maquillage deux fois | La rose passe son pinceau sur une seule paupière de la bleue. Au retour, le fard, les cils et la paillette restent sur ce seul œil pendant le clignement. Interrompre la scène efface le maquillage. |
| Rejouer Goûter deux fois | Les deux gâteaux disparaissent en décalé. La crème entoure les deux bouches pendant leur échange de regards. Interrompre la scène retire aussi les gouttes. |
| Rejouer Cartes deux fois | Chaque mascotte tient trois cartes. L’as de cœur quitte le jeu de la bleue et reste sur son front après la disparition des autres cartes, même à la deuxième lecture. Une interruption retire aussi l’as. |
| Rejouer Cinéma | La fusée traverse le ciel. Sur deux lectures successives, vérifier que le seau change de patte et que les grains partent du bord du seau. L’écran et le seau disparaissent. Les mascottes regardent ailleurs tandis que le popcorn retombe et rebondit. Interrompre pendant la pluie retire tous les grains. |
| Rejouer Selfie | Les deux tirent la langue. Un seul flash et un déclic pendant la pose, puis elles cachent le téléphone. Couper le son ou mettre Déclencheur à zéro conserve le flash seul. Interrompre avant la pose annule les deux. |
| Rejouer Sieste | Les mascottes sont côte à côte. La première tentative échoue, la seconde réveille la dormeuse. Les deux reprennent leur place. |
| Quitter l’onglet 2 s puis 6 s sur « éclair » | Seul le second retour déclenche une scène. Attente, réconfort, cadeau, câlin, secret, cartons, évasion, portrait, dispute, espionnage, dessin interdit, sabotage, échange de places, bulles, concert, yoga, lecture, maquillage, goûter, partie de cartes, cinéma, selfie, sieste, danse ou chifoumi. Refaire une absence de 6 s pour voir une scène différente. Carte, score et album restent identiques. |
| Chez MBolo, couper **En automatique** et revenir après 6 s | Aucune surprise spontanée. Les vingt-six boutons de **Surprises** fonctionnent à la demande. Toucher la carte interrompt la scène. |
| Couper **En automatique** | Tourner le téléphone ne lance plus la scène. Le bouton **Bascule** reste disponible si les animations sont permises. |

En partie réelle, déplacer la carte d’un côté à l’autre avant de répondre. Les regards doivent suivre le geste sans indiquer le genre attendu. Vérifier également que le jeu reste utilisable avec les mascottes masquées et avec la réduction des animations du système.

## Album et son

Ouvrir [Pendant ton absence…](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#absence). Vérifier les 26 images, les deux variantes des numéros 7 et 19, le passage de 26 à 1 et le retour à la même page après replay. Vérifier la première date après un retour en partie, un doublon et un rechargement. Contrôler que les essais, le score, les anciennes collections et les réglages de mouvement restent indépendants.


1. Dans [Fêtes](https://ugadavid.github.io/tquelgenre/swipe/labo/#surprise), essayer **Fiesta** puis **Surprise**. Vérifier les deux photos dans **Essais MBolo**. Le nombre de cases remplies dans **Mes parties** doit rester identique.
2. Enregistrer une photo. Ouvrir le fichier téléchargé et vérifier le format PNG, les dimensions **1 710 × 1 200** et la scène choisie. Le message de demande de téléchargement seul ne confirme pas la présence du fichier.
3. Feuilleter lentement puis ramener la page au départ. La sélection doit rester en place. Terminer le geste suivant et vérifier qu’une seule page tourne.
4. Activer **Papier**, puis couper **Général**. Le feuilletage reste possible et silencieux. Rétablir le son et les réglages de départ après l’essai.
5. Pour une évolution des récompenses, faire une vraie série parfaite et une série entièrement fausse. Vérifier les deux cases de **Mes parties**, puis recharger. Les photos et les réglages restent disponibles si le stockage est autorisé. La partie repart à zéro.

## En cas d’écart

Noter l’adresse complète, la version, le navigateur, l’appareil, l’orientation, le mode de jeu et les réglages qui influencent la scène. Décrire le geste, le résultat attendu et le résultat observé. Préciser si l’essai a été réalisé sur un appareil ou en simulation. Un refus de vibration, par exemple, se vérifie sur le téléphone.

Les écrans **M. et Mme Erreur** dans [Personnaliser → Labo](https://ugadavid.github.io/tquelgenre/swipe/labo/#labo) simulent les codes 404, 500, 503 et 504. Ils permettent de vérifier le rendu et le retour au jeu indépendamment de l’état du serveur.

## Première rencontre

Ouvrir le Labo sans fragment avec un profil vierge. Sur l’île, choisir Jouer. Passer la scène, recharger, choisir Jouer et vérifier qu’elle ne revient pas. Rejouer depuis le bandeau de l’île puis avec [Bienvenue chez nous !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#bienvenue). Vérifier la pancarte « ET MOI ?! », le prénom Miette, la réplique « Vous habitez chez moi. », la révélation « UNE bulle », la pancarte de mutation, la banderole avec et sans prénom, le son coupé, le mouvement réduit, le retour au score inchangé et l’absence du prénom dans le stockage.


Depuis la deuxième carte, toucher le logo, ouvrir Carte, gestes et duo, revenir à l’accueil puis reprendre. Vérifier la carte et le score.

## Accueil aléatoire

Exécuter `python tests/labo-accueil.py` avec Chromium et Playwright. Vérifier les 18 scènes sans doublons, les pauses croissantes et la mutation en dernier. Pour les contrôles visuels ci-dessous, sélectionner les scènes chez MBolo. Réserver les essais de lancement de partie et d’aide à l’accueil normal.

## Pendant ton hésitation… · Alors ?

Plume regarde le bouton, le joueur puis le bouton, en portrait et en paysage. Tester un clic en pleine scène, une reprise, la fin naturelle et la réduction des animations. Quitter l’onglet doit interrompre le gag et le retour doit relancer le délai.

## Pendant ton hésitation… · Coucou !

Vérifier en portrait et paysage que la carte s’écarte, que Bulle salue sans bras en double et que Plume rejoint la main puis la baisse. Vérifier le retour au repos, le clic sur Jouer en plein geste et la désactivation avec les animations réduites.

## Pendant ton hésitation… · La carte mystère

Bulle regarde sur le côté puis par-dessus la carte. Vérifier que Plume masque l’œil les deux fois. Tester le retour au repos, Jouer et l’ouverture de l’aide en touchant la carte déplacée.

## Pendant ton hésitation… · Le bâillement contagieux

Plume bâille. Bulle serre les lèvres, tremble, transpire puis bâille plus grand. Vérifier le retour au repos, Jouer pendant la scène et l’arrêt en cas de réduction des animations.

## Pendant ton hésitation… · La courte échelle

Bulle saute sur Plume et attrape l’étoile. Vérifier la perte d’équilibre, la chute des deux côtés, les yeux en spirale et l’étoile sur le front de Bulle. Tester Jouer, le retour au repos et la réduction des animations.

## Pendant ton hésitation… · La pêche aux nuages

Bulle lance sa ligne dans un nuage. Vérifier le mouvement du bouchon, la chaussette assortie à celle de Plume, le passage sur son visage et le saut final avec la paire. Tester Jouer, la réduction des animations et le retour au repos.

## Pendant ton hésitation… · Le déménagement

Vérifier le déploiement de la chaise longue, du parasol et des lunettes de Plume. Bulle attend, saute et atterrit sur la chaise miniature. Vérifier le changement d’expression, le petit parasol sur la tête, le retour au repos, Jouer pendant la scène et la réduction des animations.

## Pendant ton hésitation… · On est là !

Vérifier que le panneau de Bulle est à l’envers. Plume finit les pieds en l’air. Bulle incline la tête, comprend et retourne le panneau avant que Plume se redresse. Vérifier la lisibilité finale, le retour au repos, Jouer et la réduction des animations.

## Pendant ton hésitation… · Le pique-nique

Vérifier la nappe, le panier et la fraise. La fourmi se glisse sous le fruit, le soulève et salue avant de partir. Les deux mascottes ouvrent la bouche de surprise. Vérifier le retour au repos, Jouer et la réduction des animations.

## Pendant ton hésitation… · La nuit tombe !

Vérifier la transition vers le ciel étoilé, la lune, la tente et le feu. La fourmi revient avec la même fraise rouge, la fait griller et entre sous la tente. Vérifier le clignement des yeux, le retour au thème initial, Jouer et la réduction des animations.

## Pendant ton hésitation… · La civilisation

Vérifier la cabane, la boîte aux lettres, le potager et les trois fraises. La fourmi entre par la gauche avec une brouette vide. Les fruits y tombent un par un et repartent avec elle vers la droite. Vérifier la réaction des mascottes, le retour au repos, Jouer et la réduction des animations.

## Pendant ton hésitation… · L’installation définitive

Vérifier la pancarte de Bulle et le 2 initial. La fourmi doit recouvrir le 2 avec sa plaque 3. Vérifier les deux coups de marteau, la révérence, le cœur et le retour au repos. Tester Jouer pendant la scène et la réduction des animations.

## Comptage des ouvertures et accueil

Avec Playwright pour Python et Chromium installés, lancer `python tests/labo-passage.py` à la racine. Le navigateur intercepte toutes les requêtes. Le test compare l’accueil avec et sans intégration, contrôle les en-têtes, bloque une réponse et parcourt les écrans sans alimenter le compteur réel.

Vérifier les trois gestes de Plume, puis essayer Jouer pendant le dernier geste en portrait et en paysage.

Vérifier que Bulle touche trois fois le haut du bouton, que Plume la rattrape par le pied et que les deux retrouvent leur place. Refaire un essai en cliquant pendant le rebond. Le bouton doit répondre immédiatement.

Vérifier les compressions croissantes et la pause au troisième contact. Après le sauvetage, le bouton oscille encore quand Plume retient Bulle par la tête. Vérifier les trois sons après interaction, puis le silence en mode muet ou mouvements réduits. Interrompre la scène avant le premier impact et vérifier qu’aucun son ne suit.

Vérifier les trois poussées et la double culbute. En paysage, le bouton agrandi doit rester dans la fenêtre. Essayer Jouer pendant la chute et Reprendre pendant la poussée. En mouvements réduits, le duo reste au repos.

Vérifier les passages du chiffon jaune, le reflet, les lunettes et la trace bleue. Plume doit regarder Bulle par-dessus les verres avant de les retirer. Cliquer pendant la scène avec Jouer puis Reprendre. Vérifier la lisibilité des deux libellés et la disparition des accessoires.

Vérifier que la flèche vise le bouton puis Bulle. Contrôler le salut, le « Merci ! », la révérence et le bras de Plume devant les yeux. En portrait et paysage, cliquer pendant le salut et vérifier que les accessoires disparaissent.

Vérifier les deux apparitions de « Manger ». Entre les deux, Plume rétablit le texte de départ. Miette arrive avec la fraise. Vérifier le nom accessible Jouer ou Reprendre, cliquer pendant chaque sabotage et contrôler la disparition des accessoires.

Vérifier les adieux, le départ de Bulle, le regard de Plume, le transport du doudou par Miette, le retour de Bulle et le câlin. Le tampon « Mutation suspendue » doit laisser le bouton libre. Tester Jouer pendant le câlin et Reprendre pendant le transport du doudou.

## Pendant ton hésitation… chez MBolo

Avec Playwright pour Python et Chromium installés, lancer `python tests/labo-hesitation.py`. Le test intercepte le pixel et vérifie les 19 choix, le redémarrage, la navigation circulaire, le clavier et la reprise de partie. Vérifier également que la scène ne s’enchaîne pas après cinq secondes et que quitter le trampoline interrompt les sons restants.

## Trampoline

Exécuter `python tests/labo-trampoline.py` avec Playwright et Chromium. Chez MBolo, scène 14, vérifier les quatre moments du [carnet](pris-sur-le-fait.md), puis le retour à la liste. Sur l’accueil, vérifier le double clic et la reprise au clavier.

## Miette prise sur le fait

Exécuter `python tests/labo-miette.py`. En scène 18, essayer avant son entrée puis vers 9 secondes. Vérifier la lisibilité de Manger, le contact avec l’abdomen et le retour à Jouer ou Reprendre.

## Pêche aux nuages

Exécuter `python tests/labo-peche.py`. Contrôler le rembobinage, la disparition de la canne, le choc puis la chaussette sur la tête. Vérifier le souvenir après la bienvenue et à la reprise, son retrait après cinq secondes ou au retour à l’île et son absence en relecture.

## Courte échelle

Exécuter `python tests/labo-echelle.py`. Vérifier le POC selon le réglage sonore, la chute et la position de l’étoile dorée en portrait et paysage. Le souvenir doit attendre la fin de la bienvenue, disparaître après cinq secondes ou au retour à l’accueil et rester absent du jeu après une relecture.

## La nuit tombe !

Exécuter `python tests/labo-nuit.py`. Vérifier le réveil et le soleil, puis le passage du pompon devant l’œil ouvert. Le bonnet doit disparaître après cinq secondes ou au retour à l’accueil. Vérifier la reprise clavier et la relecture sans souvenir chez MBolo.

## Ça va briller !

Exécuter `python tests/labo-brillance.py`. Vérifier le retrait du chiffon, la descente des lunettes opaques et le mouvement des pupilles. Contrôler le retrait après cinq secondes et le retour anticipé à l’île, la reprise clavier et la relecture chez MBolo.

## Traversée de Miette

Exécuter `python tests/labo-miette.py`. Contrôler le contact du papier à cinq instants, la marche arrière, le passage à la carte suivante, la reprise et la suppression du souvenir. Vérifier la lisibilité du mot dans les deux orientations.

## Le déménagement

Exécuter `python tests/labo-demenagement.py`. Vérifier le pliage avant et après installation, la tête de Plume au-dessus de la toile et les lunettes de travers. La chaise reste sur l’île. Contrôler le double clic, la bienvenue et la reprise au clavier.

## On est là !

Exécuter `python tests/labo-panneau.py`. Vérifier les deux faces de la pancarte, la rotation du texte et le changement de regard après la lecture. Rejouer avant et après le redressement de Plume. Vérifier la reprise au clavier.

## Le pique-nique

Exécuter `python tests/labo-piquenique.py`. Vérifier les deux tractions, le contact avec le coin droit, la sortie complète de la nappe et la rotation de l’assiette. Contrôler le double clic, la bienvenue et la reprise au clavier.

## La civilisation

Exécuter `python tests/labo-civilisation.py`. Vérifier que la maison reste derrière le duo, puis que la cheminée et trois bouffées apparaissent. Contrôler le double clic, la bienvenue et la reprise au clavier.

## L’installation définitive

Exécuter `python tests/labo-recensement.py`. Vérifier le geste de Miette et le passage du 3 au 4, puis le cœur et la révérence. Rejouer avant et après le clouage. Vérifier le double clic, la bienvenue et la reprise au clavier.

## Par ici !

Exécuter `python tests/labo-moulinet.py`. Vérifier le mouvement de la main sur la spirale, la rétraction du bras, le retour aux deux bras habituels et la reprise au clavier.

## Un petit coup de pousse

Exécuter `python tests/labo-poussee.py`. Vérifier la disparition et le retour de la face du bouton, les deux mascottes tête en bas, les étoiles et le rebond de Bulle. Contrôler le double clic, la bienvenue et la reprise au clavier.

## Suivez la flèche !

Exécuter `python tests/labo-fleche.py`. Vérifier aussi en portrait et en paysage que la flèche désigne « TOI ! » pendant le « Merci ! » de Bulle, puis que Bulle écarquille les yeux.

## Alors ?

Exécuter `python tests/labo-alors.py`. En portrait et en paysage, vérifier le sursaut, puis les deux temps du sourire. Le reflet doit apparaître au coin de la bouche et l’auréole au-dessus de la mèche.

## Coucou !

Exécuter `python tests/labo-coucou.py`. En portrait et en paysage, vérifier la prise des mains puis le dernier salut au bord gauche. Relancer la scène pour vérifier que les deux bras de Bulle retrouvent leur position initiale.

## La carte mystère

Exécuter `python tests/labo-carte.py`. En portrait et en paysage, vérifier le regard de Bulle puis la carte de travers sur son visage. Vérifier le POC à l’impact avec le son actif.

## Le bâillement contagieux

Exécuter `python tests/labo-baillement.py`. En portrait et en paysage, vérifier les deux bouches fermées, le gonflement décalé des joues et le regard de Bulle vers Plume. Relancer la scène et vérifier le retour du bâillement normal.

## Mutation interrompue

Exécuter `python tests/labo-mutation.py`. En portrait et en paysage, vérifier le câlin autour du doudou et le tampon de Miette. Avec le son actif, écouter le POC. Rejouer sans intervenir pour retrouver la suspension.

## Feuilles de style

[Comparer la cascade et dix captures](atelier/styles.md) après chaque déplacement de règles. Vérifier également l’export autonome et les lectures dans l’Atelier.

## JavaScript et cycle de vie

[Recette FRONT-009](atelier/modules.md). Interrompre les duos, rejouer les réactions, revenir au bouton de la fiche et confirmer que la série reste intacte. Tester aussi la lecture après export.
