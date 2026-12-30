# TQG-FRONT-001 · Vérifications et limites

[Retour au dossier](README.md) · [Missions](missions.md)

## Reproduire sur la 0.1.1.120

Utiliser une copie de travail contenant le dossier de mission et le fichier `swipe/labo/index.html` du commit `389aa1620f3f938a8941d88e36f27409cdefcd22`. Le SHA-256 du HTML est `43b80ae55342e1ea8b7087f86081d292ac102f42c30c84dc3232299b3dba96c3`. Pour éviter la conversion des fins de ligne, conserver les octets du dépôt.

Depuis la racine, avec Python 3.10 ou plus récent :

```sh
python tools/inventaire_front.py --check
python tests/labo-entrees.py
```

Le [générateur](../../tools/inventaire_front.py) utilise uniquement la bibliothèque standard. Sans `--check`, il réécrit le catalogue et le JSON. Travailler dans une copie pour comparer une version future. Les assertions sont propres à cette référence et doivent être réexaminées quand le schéma évolue. Ne pas utiliser Python avec les assertions désactivées.

Le [test d’entrée](../../tests/labo-entrees.py) utilise Playwright Python avec Chromium, comme les tests du Labo. La variable `CHROMIUM` permet de choisir un exécutable. Il ouvre le fichier local, intercepte la requête du pixel et change le paramètre de test pour forcer un vrai chargement par fragment.

## Résultats

- Correspondance du fichier local avec le blob GitHub `528acfc736d3b7f2edbd8e64f607f0d360d0fbf4`. Aucune modification du document autonome.
- Décodage strict des 112 charges Base64 répertoriées. Vérification des signatures RIFF et WEBP des 99 images. Sommes, tailles et empreintes dans [inventaire.json](inventaire.json).
- Registres confrontés entre eux pour les 35 entrées du duo et leurs durées, les 26 surprises et les photos d’absence. Les 19 scènes de l’île sont reliées à 22 clés de réaction et 5 souvenirs.
- Chromium en 390 × 844. Les 24 entrées identifiées ont ouvert les dialogues ou onglets attendus, avec 19 choix sur Hésitation. 24 requêtes du pixel interceptées et bloquées, aucune erreur JavaScript remontée. Aucune visite envoyée au cockpit.

## Portée

Le JSON indexe le HTML statique (dont 10 dialogues, 156 boutons et 150 balises SVG), les fonctions et déclarations nommées repérées par motifs, les mouvements CSS, les écouteurs littéraux et les clés locales. Ce relevé ne compte pas les éléments créés à la volée comme des balises initiales. Une fonction nommée peut exister dans plusieurs portées. Une référence à une ligne n’est valable que pour la version analysée.

Le rapprochement des réactions, des accessoires et des souvenirs comporte une part de lecture humaine. Les clés des scènes du duo et de l’île sont qualifiées pour éviter les homonymes. Le registre ne reconstitue pas les trajectoires, les sons synthétiques, les images de canvas ou toutes les variantes de posture. Le classement sémantique et les vignettes relèvent de FRONT-003.

Le test d’entrée contrôle la surface ouverte, sans prétendre avoir rejoué chaque animation ni testé tous les appareils ou vérifié le rendu audio. Les scénarios fonctionnels de la [recette existante](../recette.md) restent la référence pour les évolutions du moteur.
