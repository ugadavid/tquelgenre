# TQG-PED-030 · Étapes dynamiques et genres admis

[Essai hors ligne à télécharger](TQG-PED-030.html) · [Modèle](01_modele.sql) · [Catalogue](02_catalogue.sql) · [Démo](03_demo.sql) · [Tirage](04_partie.sql)

![Les quatre nouvelles tables en jaune](modele.svg)

## Utilisation

Prototype complet pour une base vide isolée MySQL 8.4. Ne pas appliquer sur OVH, sur la 029 ou dans les Coulisses actuelles. Aucun effacement, aucune migration, aucun FTP. Charger 01 puis 02 dans une base de test. Vérifier 300 collections et les axes du Jardin. Le catalogue ne fournit pas les usages de production. Les collections récentes de la 028 restent à migrer.

03 est facultatif. Il ajoute deux collections de démonstration portant le total à 302. La première fournit les usages de deux étapes manuelles. La seconde comporte les étapes dynamiques 53 et 54. Les références aux images sont fictives. Les pictogrammes de l’essai HTML remplacent temporairement les images. 04 contient trois exemples de requêtes indépendantes avec des paramètres littéraux à remplacer par des paramètres liés dans le serveur. Conserver le tirage pendant une partie et ne transmettre la correction et les exemples qu’après la réponse. L’essai autonome contient volontairement les réponses et un instantané des résultats.

## Décisions

Une collection P ordonne des étapes qui peuvent combiner les modes. Une collection G regroupe des P sur un seul niveau. Les étapes dynamiques ne copient aucune carte et ne servent pas à leur tour de source dynamique. Seuls les usages physiques alimentent le vivier.

- irl_sens_genre porte les réponses admises. Deux lignes M et F pour un seul sens d’après-midi. Deux sens distincts pour voile, chacun avec une seule réponse. Un sens sans réponse reste hors jeu.
- irl_besoin_genre permet une ou deux propositions avant validation. Un besoin peut rester sans proposition. Le rattachement doit faire vérifier les genres, le sens et les exemples par l’éditeur.
- irl_exemple.genre_illustre est facultatif. Il décrit la phrase et ne décide jamais de la correction. Une annotation incompatible est écartée de la vue des exemples exploitables. Un sens double exige au moins un exemple marqué par genre dans ses usages. À la révélation, privilégier la phrase locale et compléter avec une autre phrase du sens si nécessaire. Pour chaque sens, vérifier aussi les fichiers et l’absence d’ambiguïté visuelle avant diffusion.
- irl_regle_etape évalue toutes les lignes du même groupe ensemble (ET). Un groupe satisfait suffit (OU). Les critères typés ne contiennent aucun SQL libre.
- irl_exclusion_etape retire un sens de l’étape même en présence d’un ajout manuel. La sélection unionne les résultats et les usages jouables explicites, en privilégiant ces derniers. Une ligne par étape et sens. Pour plusieurs étapes, 04 déduplique encore par sens et privilégie un exemple manuel de ces étapes. Le tirage aléatoire sur les exemples ne garantit pas un ordre pédagogique. Pour un parcours ordonné, conserver les rangs avant de tirer un exemple.
- Les autres difficultés de genre restent en attente selon le [journal des décisions](../decisions.md). La 030 ne traite ni les accords dépendant du nombre ni les changements de registre.

## Critères et vues

GENRES_DISTINCTS exige deux sens jouables strictement opposés sur une même graphie. DOUBLE_GENRE exige les deux genres sur le même sens. GENRE désigne une réponse admise, donc M inclut un sens double. TERMINAISON compare un suffixe littéral sans distinguer la casse. BRANCHE prend un axe et un code, descendants compris. Le classement direct d’une collection ne classe pas ses sens.

Exemple à essayer après 03 dans la base de test. Le premier groupe sélectionne les noms en « oile » acceptant le féminin. Le deuxième ajoute les sens doubles. Le résultat attendu contient la voile et après-midi.

```sql
INSERT INTO irl_etape(id,parcours_id,rang,titre) VALUES(55,5002,3,'Essai composé');
INSERT INTO irl_regle_etape(id,etape_id,groupe,critere,valeur) VALUES
(11,55,1,'TERMINAISON','oile'),(12,55,1,'GENRE','F'),(13,55,2,'DOUBLE_GENRE',NULL);
SELECT * FROM irl_v_selection WHERE etape_id=55;
```

Les huit vues exposent les priorités, les genres par sens, les exemples valides, les cartes par usage, les sens jouables, les branches héritées, les correspondances dynamiques et la sélection finale. Pour une grande bibliothèque, mesurer le coût du croisement règles × sens et du tri aléatoire sous MySQL avant déploiement.

## Contrôles

Lancer `python verifier.py` puis `node essai.cjs`. Le premier adapte à SQLite en mémoire les directives moteur, transactions, UNION DISTINCT et fonctions de longueur et de tirage. Le second simule le DOM. Vérifier sur MySQL 8.4 natif avant intégration. Le diagramme se régénère avec `dot -Tsvg modele.dot -o modele.svg`. Les flèches vont de la référence vers les lignes dépendantes.
