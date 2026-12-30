# TQG-PED-029 · Une bibliothèque pour les 300 situations

> [!IMPORTANT]
> **V1 · À REPRENDRE EN PRIORITÉ — Le tribunal du genre**
>
> **Après-midi reste en V1.** Accepter les deux genres pour le même sens. Revoir [les neuf cas en attente, à commencer par amour](../decisions.md#à-reprendre-en-priorité--le-tribunal-du-genre) avant d’automatiser leur sélection. Ne jamais sanctionner une réponse valable.

[Explorateur HTML à télécharger](TQG-PED-029.html) · [Dessin](modele.svg) · [Catalogue CSV](catalogue.csv) · [Modèle SQL](01_modele.sql) · [Données](02_catalogue.sql)

![Relations du cœur pédagogique](modele.svg)

## Décision de conception

L’Atlas devient une vue de la Bibliothèque. Chaque situation devient une collection de type P et chaque scène devient conceptuellement une étape. Les codes historiques restent des repères facultatifs. Les identifiants initiaux sont les codes sans point. Les futures collections utilisent des identifiants libres, indépendants du classement. Les quatre collections 026 et 027 ne portent aucun des 300 titres exacts. L’explorateur détaille leurs rapprochements. On recommande de garder les quatre distinctes dans un premier temps.

Une collection G ordonne des parcours P. Un parcours peut figurer dans plusieurs groupes. Les clés étrangères composites et les constantes contrôlées G et P interdisent les groupes imbriqués et les étapes directement sur un groupe. Les flèches vont du référencé vers les lignes qui le référencent. Une référence correspond à zéro ou plusieurs lignes dépendantes. La composition et les liens du Jardin matérialisent les associations plusieurs à plusieurs.

## Carte et usage

Graphie 1 → 0 à plusieurs sens et prononciations. Un sens a un genre et peut choisir une prononciation de la même graphie. Le modèle autorise donc aussi /fis/ et /fil/ pour fils. Une illustration principale par sens avec remplacement possible par usage. Une étape porte des usages ordonnés. Un usage référence exactement un sens ou un besoin. Le rang permet de revoir le même sens. Plusieurs exemples peuvent accompagner chaque usage.

La vue carte demande un sens, une référence d’image non vide et au moins un exemple. Le client doit vérifier le chargement de l’image, garder le genre et les exemples révélateurs masqués avant la réponse et proposer la définition à la demande. Pour un visuel ambigu, ajouter un indice neutre. La vue ne contrôle pas les fichiers. Le besoin est une proposition partagée identifiée indépendamment de sa graphie. Après validation du sens et du genre, remplacer dans une même transaction besoin_id par NULL et sens_id par la cible. Les exemples restent liés à l’usage. La priorité compte les parcours distincts et les usages séparément, sans recompter les groupes.

## Jardin

M01, M02 et M03 reprennent les nœuds et arêtes génériques des versions 024, 023 et 025. La clé inclut l’axe car les mêmes codes se répètent. La racine est un nœud sans parent. Les contrôles de cycles à chaque édition restent à développer. Les 30 univers de l’Atlas deviennent des étiquettes ATL indépendantes des 27 racines M02 initiales. Par exemple les univers 12 et 13 convergent vers F07. Les suggestions CSV par univers ne sont pas appliquées. Classer un sens ou une collection reste indépendant. On peut retrouver les étapes via les usages. Pas de classement direct des étapes à ce stade. M04 reste en sommeil.

## Portée et recette

Prototype sur base vide isolée MySQL 8.4 uniquement. Ne pas exécuter sur la base des Coulisses. Aucune commande de suppression. Exécuter 01 puis 02 une seule fois. Résultat attendu de 13 tables, 2 vues, 300 parcours, 30 univers, 614 nœuds supplémentaires, 544 arêtes, 300 liens ATL. Les parcours restent vides dans ce jeu de départ. Le corpus, les 4 parcours récents, les règles dynamiques, les sélections personnelles, le Studio, la Galerie, la relecture et la publication ne sont pas migrés. Les 13 tables ne remplacent donc pas à elles seules les 65 tables de la 009. Aucune modification PHP ou FTP.

Sources du dépôt sur pedagogie/methode · [Atlas](../atlas.md), [schéma initial](../mysql84/01_schema.sql), [026](../php026/README.md), [027](../php027/README.md), [028](../php028/README.md).

Lancer python verifier.py depuis ce dossier. Le test adapte les options moteur, transaction et encodage à SQLite en mémoire. Il compare le CSV et le catalogue SQL, contrôle les cycles du jeu initial, les contraintes de groupe, les usages, les genres et le rattachement partagé avec des données synthétiques. Aucun essai MySQL natif ni déploiement OVH. Le HTML autonome a été contrôlé sous Node avec DOM simulé. Le diagramme est régénérable avec dot -Tsvg modele.dot -o modele.svg.
