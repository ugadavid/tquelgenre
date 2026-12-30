# TQG-FRONT-009 · Le moteur du Labo et de l’Atelier

Le [Labo 0.1.1.124](../../swipe/labo/) charge 27 fichiers JavaScript classiques avec `defer`. Ils partagent la portée de la page, avec des fermetures pour les contrôleurs. L’ordre des balises est déterminant. Ce choix garde l’ouverture locale, le déploiement statique sans compilation et l’export autonome. Les fichiers ne sont pas des modules ES indépendants.

L’index passe de 642 175 à 128 555 octets. Les scripts occupent 517 095 octets et ajoutent 27 requêtes à froid. Cette extraction organise le code. Elle ne démontre aucun gain de vitesse. Le HTML garde notamment la structure, les dessins SVG, les licences et le seul déclencheur du pixel.

## Retrouver le code

Les numéros renvoient au dossier [js](../../swipe/labo/js/). Le [registre](inventaire.json) indique le chemin et la ligne des symboles.

| Fichiers | Rôle |
|---|---|
| 00–02 | Environnement, stockage, horloge, sélection et fin de scène, état de la partie |
| 03–07 | Apparence, mixage, préférences, éclairage, pannes, moteur audio |
| 08–09 | Décors créés avant ou après les personnages, poses et lecture des duos |
| 10–14 | Réglages MBolo, série, papier, personnages et gestes |
| 15–19 | Fêtes, photos, réponses, tenues et paysage |
| 20–24 | Collections, album, aide, absences et bienvenue |
| 25–26 | Accueil, réactions, souvenirs du premier mot et démarrage |

Les fonctions de sélection `islandOrder` et `returnChoice` acceptent un générateur de hasard. Elles ne lancent aucune animation. La mutation garde la dernière place. MBolo relit le catalogue sans le mélanger. Une représentation du duo possède sa trame et ses opérations de nettoyage. L’arrêt est répétable, même après une interruption. Le contrôleur d’accueil suit séparément ses délais et ses animations de réaction.

## Deux environnements, les mêmes scènes

Le jeu utilise l’environnement neutre 00. Pour le lecteur, [projection.js](../../swipe/atelier/projection.js) exclut le compteur, fournit l’environnement du cadre puis insère les 26 scripts communs dans leur ordre d’origine. Les points d’entrée de cet environnement règlent le son initial, la date simulée, le retour d’absence, les 1 500 ms supplémentaires du tampon et la prise de contrôle de l’accueil. Aucun remplacement du corps des fonctions du jeu n’est nécessaire. Les préférences et la série du joueur restent hors du cadre.

Lors d’un ajout, modifier les liens versionnés de l’index, le contrôle du nombre et de l’ordre des fichiers dans projection.js et la version de l’Atelier. Régénérer le registre avec `python tools/inventaire_front.py`, puis le catalogue avec `python tools/catalogue_atelier.py`. L’export vérifie les empreintes des scripts, des feuilles et des ressources avant de les inclure dans un HTML neuf.

## Recette locale

Depuis la racine avec Python, Playwright et Chromium, utiliser des chemins temporaires libres. Les deux comparaisons reposent sur les feuilles et ressources inchangées de la [référence 123](https://github.com/ugadavid/tquelgenre/commit/b577641a55402b8eb5507c0c29b8f3def5b8ef2f).

```sh
git show b577641a55402b8eb5507c0c29b8f3def5b8ef2f:swipe/labo/index.html > /tmp/ref123.html
git show b577641a55402b8eb5507c0c29b8f3def5b8ef2f:docs/atelier/inventaire.json > /tmp/inv123.json
python tools/inventaire_front.py --check
python tools/export_labo.py /tmp/demo124.html
python tests/labo-modules.py
python tests/labo-entrees.py
python tests/labo-styles.py /tmp/ref123.html
python tests/labo-ressources.py /tmp/ref123.html
python tests/labo-sons.py /tmp/inv123.json /tmp/demo124.html
python tests/labo-passage.py
python tests/labo-mutation.py
python tests/atelier-bureau.py
python tests/atelier-lecteur.py
python tests/atelier-simulations.py
```

- Les 35 duos sont interrompus à 125 et 650 ms. Le test vérifie les éléments du plateau, les appels d’animation, les délais et les écouteurs suivis pendant l’essai, ainsi que l’ordre des cartes et le score.
- Les 19 scènes de l’île sont interrompues à quatre instants chacune, avec 22 variantes distinctes et retour au bouton de départ.
- Les 24 entrées, 10 captures en deux orientations, 29 PNG, trois matières, six polices et sept échantillons sonores sont contrôlés. Pour la dispute, figer le flottement initial avant de mesurer les épaules évite un décalage du cœur et des bras dans la comparaison.
- Le lecteur couvre la comparaison, le ralenti, le son, la fermeture, la file et le lien direct. Les requêtes du pixel sont interceptées localement. Ces essais ne mesurent ni la mémoire à long terme ni les autres moteurs de navigateur.

En cas d’erreur, relever le chemin, la version, le fragment, la scène et la première exception dans la console ou la sortie des tests. Aucune donnée personnelle à publier. Aucun envoi vers My Tickets n’est ajouté. Pour revenir en arrière, restaurer ensemble le Labo, l’Atelier, les outils, les tests et les documents de la référence 123.
