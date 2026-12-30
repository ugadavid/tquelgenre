# TQG-FRONT-008 · La cascade de Miette

Le Labo 0.1.1.123 charge 23 feuilles à la place des 34 blocs de style de la 0.1.1.122. Le HTML passe de 853 441 à 642 175 octets. Les feuilles totalisent 212 484 octets et ajoutent 23 requêtes à froid. Ces chiffres mesurent le découpage du code. Ils ne permettent pas de conclure à un chargement plus rapide.

## Où intervenir

Dans [le Labo](../../swipe/labo/), le numéro de chaque fichier style-NN indique son ordre de lecture. Les liens de l’index font foi.

| Feuilles | Contenu |
|---|---|
| 01–02 | Fondations du plateau et adaptations à sa taille |
| 03–04 | Réglages et écrans MBolo |
| 05–07 | Expressions, fêtes, costumes |
| 08–10 | Décors, éclairage, pannes et mimiques du quotidien |
| 11–13 | Mouvements des cartes, matières, typographie puis poses du duo et accessoires |
| 14–16 | Récompenses, albums et mixage |
| 17–19 | Aide, absence et bienvenue |
| 20–23 | Île, mouvements, relectures et réactions à Jouer |

Garder les règles de conteneur et les adaptations locales auprès des sélecteurs concernés. À priorité égale, une règle déplacée en fin de fichier peut prendre le dessus. Pour les bras, contrôler ensemble les masques de la silhouette, les deux calques de pattes et les bras dessinés pour la pose.

Les feuilles partagent le répertoire de l’index. Ainsi les URL assets/ des propriétés personnalisées fonctionnent aussi dans les styles appliqués par JavaScript. Dans un sous-dossier, ../assets/ peut viser le mauvais dossier depuis un style en ligne.

L’Atelier 008 lit les feuilles en parallèle puis les replace dans l’ordre des liens avant d’isoler la scène. L’export autonome vérifie leurs empreintes et suit le même ordre. Pour ajouter une feuille, numéroter son fichier, ajouter le lien versionné à l’index, puis régénérer l’inventaire et le catalogue.

## Reproduire la comparaison

Depuis la racine, avec Python, Playwright et Chromium, choisir des fichiers temporaires neufs. La référence est le [dernier index avant extraction](https://github.com/ugadavid/tquelgenre/blob/5a518f3951b62194d8ab20fdf638270cd99eaf08/swipe/labo/index.html).

```sh
git show 5a518f3951b62194d8ab20fdf638270cd99eaf08:swipe/labo/index.html > /tmp/ref122.html
python tools/inventaire_front.py --check
python tests/labo-styles.py /tmp/ref122.html
python tests/labo-ressources.py /tmp/ref122.html
python tests/labo-carte.py
python tests/labo-mutation.py
python tests/labo-passage.py
python tools/export_labo.py /tmp/demo123.html
```

Sous Chromium, le test compare les 1 753 règles de premier niveau dans leur ordre de lecture, puis les pixels en 390 × 844 et 844 × 390. L’horloge et le hasard sont fixés dans le test. La boudeuse à 1 000 ms et la dispute à 2 500 ms utilisent Minuit. La carte sur le nez à 800 ms et la valise avec tampon à 1 080 ms sont mesurées depuis le clic. L’accueil utilise les mouvements réduits. Ces contrôles ne couvrent pas les autres moteurs de navigateur.

En cas de régression, restaurer ensemble le Labo, l’Atelier, les outils et leur inventaire depuis la référence, puis refaire les contrôles avant publication.
