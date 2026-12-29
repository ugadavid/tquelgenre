# TQG-PED-022 · Jardin autonome

[Cartographie complète et mode d’emploi](TQG-PED-022-Cartographie.md) · [Dimensions de classement](../README.md)

27 familles, 246 domaines, 39 observations. Le classement initial propose 226 liens sur 144 cartes. Les 10 graphies communes restent comparables dans leurs deux contextes. Les codes F identifient les catégories, indépendamment des codes de l’Atlas. Les liens proposés ne sont pas des décisions de relecture en base.

## Construction locale

Depuis un répertoire privé contenant les deux réponses JSON de l’édition 020, nommées 13.06.json et 17.09.json, lancer avec Python 3.10+ et Node 20+ en adaptant les chemins.

```sh
python3 chemin/vers/022/build.py .
node chemin/vers/022/test.cjs TQG-PED-022-Jardin.html
```

Le gabarit jardin.html doit être assemblé avant ouverture. Le deuxième argument facultatif du générateur est un fichier JSON privé de miniatures WebP encodées en base64, indexé par code complet (par exemple 13.06-01A). Sans ce fichier, une pousse remplace chaque illustration. Utiliser uniquement des entrées locales de confiance. Garder hors du dépôt les réponses API, les images, le HTML assemblé et les sauvegardes.

Chaque réponse fournit data.sc (code puis nom de scène) et data.cards (id, w, a, genre, d et x dont la troisième colonne contient l’exemple). Les propositions dans build.py suivent strictement les identifiants de cette édition, soit 12 × 6 et 8 × 9 cartes. Revoir la correspondance si le corpus change. Le code compact 709 désigne F07.09. Les fichiers domaines.txt et observations.txt sont ordonnés et séparés par des barres verticales. Ne pas renuméroter les codes dans une même version.

## Contrôles

Le test Node exécute le script avec un DOM simulé. Il vérifie les sélections, le comparateur, les liens multiples, la restauration, les cycles et les incohérences de données. Pour la recette visuelle, tester le parcours du guide, le glisser-déposer, le téléchargement et la réouverture dans le navigateur cible. Aucun déploiement, accès distant ou changement de schéma.
