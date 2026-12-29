# Modèle relationnel · PED-003 et PED-004

> **[Relecture des 72 cartes selon le principe du genre par l’usage](../situations/13-06/relecture.md)**. Les six exclusions de PED-005 décrivent l’état historique du prototype. Le pronom de *robinet* et l’accord de *pièce jointe* sont des appuis légitimes. Les propositions restent à discuter.

**TQG-PED-005** · [Relecture des 72 cartes](plombier.md) · [Base SQLite 13.06](plombier.sqlite). Les six cartes hors score restent consultables. Aucun changement dans le Labo.

[Douze cas limites et diagnostic des cartes](limites.md) · Lancer aussi `python3 pedagogie/relationnel/limites.py` depuis la racine pour les 38 contrôles complémentaires.

[Accueil pédagogique](../README.md) · [Modèle conceptuel](../modelisation.md) · [Carte 09A du plombier](../situations/13-06/cartes.md#c09)

**Premier modèle relationnel expérimental, 29 décembre 2026.** Si une personne retrouve seule le féminin de *facture* chez le plombier, on peut lui proposer de le retrouver chez le dentiste. On garde le sens commercial, on change l’usage et on observe une nouvelle réponse. « Un violon de belle facture » reste hors de cette inférence.

## Essayer le modèle

Depuis la racine du dépôt avec Python 3.10+ et SQLite 3.25+ disposant des fonctions de fenêtrage, exécuter `python3 pedagogie/relationnel/recette.py` ou, sous Windows, `py -3 pedagogie/relationnel/recette.py`. Le script crée une base en mémoire et s’arrête au premier échec. Résultat de référence sur SQLite 3.55.0 : **27 contrôles**. Aucun fichier de données durable ni accès réseau.

| Fichier | Rôle |
| --- | --- |
| [modele.sql](modele.sql) | 32 tables, intégrité, index, vues et déclencheurs |
| [facture.sql](facture.sql) | Données fictives, dont la carte 13.06-09A et deux autres usages commerciaux |
| [selection.sql](selection.sql) | Cartes binaires selon la session, la situation, la compétence et le quota |
| [ressource.sql](ressource.sql) | Choix d’un texte compatible et validé |
| [recette.py](recette.py) | Tests positifs, refus attendus et vérification des références |

SQLite sert à éprouver les relations. Les préfixes matérialisent cinq schémas logiques. Le choix du moteur de production reste ouvert. Le Labo ne lit aucun de ces fichiers.

## Du mot à la carte

```mermaid
erDiagram
    LEXEME ||--o{ FORME : possede
    LEXEME ||--o{ SENS : exprime
    SENS ||--o{ GENRE : admet
    SENS ||--o{ USAGE : mobilise
    ETAPE ||--o{ USAGE : motive
    USAGE o|--o{ CARTE : situe
    SENS ||--o{ CARTE : cible
    FORME ||--o{ CARTE : affiche
    CARTE ||--o{ REPONSE : accepte
    GENRE ||--o{ REPONSE : autorise
```

| Grain et clé métier | Ce que l’on mutualise | Ce qui varie |
| --- | --- | --- |
| Lexème, langue + lemme + catégorie + numéro d’homonyme | Identité, dérivations | Formes et prononciations, y compris deux nombres de même graphie comme *devis* |
| Sens, identifié par son ID | Définition et relations sémantiques entre emplois précis | Genres recevables, conditions, traductions et nuances |
| Étape, situation + scénario + action + canal + interlocuteur + registre | Action réutilisable dans plusieurs parcours | Une demande orale au dentiste et un courriel à l’hôtel ont deux contextes |
| Usage, étape + sens | Référence au même document commercial | Priorité et justification locales |
| Édition de carte, repère + révision | Cible lexicale | Forme affichée, consigne, usage facultatif et réponses retenues |
| Ressource, identité + révision | Texte ou fichier versionné avec provenance | Portées, langue d’appui et activités compatibles |
| Tentative, événement identifié | Même personne et même compétence comparables dans le temps | Session, édition, motif, réponse, résultat, aide, durée et versions consultées |

Les identifiants restent stables quand change un libellé. L’identifiant textuel de situation reprend ici le repère historique. Ne pas le renuméroter à chaque reclassement. Un sens peut être relié à un autre par contraste, traduction ou synonymie. La dérivation, elle, relie des lexèmes. Aucune colonne de niveau CECRL.

### Pourquoi une étape entre l’action et l’usage ?

```mermaid
erDiagram
    UNIVERS ||--o{ CLASSEMENT : regroupe
    SITUATION ||--o{ CLASSEMENT : figure
    SITUATION ||--o{ ETAPE : comprend
    SCENARIO ||--o{ ETAPE : situe
    ACTION ||--o{ ETAPE : reutilise
    ETAPE ||--o{ USAGE : mobilise
```

La paire action + sens ne suffit pas. Dans le jeu d’essai, « demander un document » avec le même sens de *facture* reçoit la priorité 1 chez le dentiste et 3 à la réservation de l’hôtel. L’étape enregistre seulement les combinaisons effectivement rédigées. Un univers supplémentaire ne duplique ni étape ni usage. Convention d’essai : 1 indispensable, 2 utile, 3 complémentaire, 4 facultatif. La spécialisation relève d’un autre axe.

Les clés étrangères composites empêchent de rattacher le sens artistique à l’usage commercial ou de lui attribuer le genre d’un autre sens. Le déclencheur contrôle la forme. Une carte sans usage est possible pour une révision lexicale libre. Les tables lex_emploi et ped_relecture relient les formes aux genres admis et orientent chaque édition vers sa tâche. Après comparaison du corrigé aux emplois déclarés, la vue binaire ne retient que les cartes avec exactement un genre distinct accepté parmi F et M. La rédaction doit vérifier les conditions d’emploi et l’exhaustivité des réponses. Le SQL ne peut pas deviner une variante oubliée.

## Réutiliser les ressources sans fabriquer toutes les combinaisons

Une version de texte ou d’illustration peut accompagner plusieurs usages. Une photo générique relève du sens commercial, une facture avec déplacement en double relève de l’usage plomberie. Une définition simplifiée, une collocation ou une explication peuvent être des textes de types différents. Une version peut être limitée à certaines activités. La langue d’appui est celle choisie pour cette aide, indépendamment de la nationalité.

Pour un exemple textuel, éliminer les brouillons, les versions retirées et les incompatibilités. Essayer dans l’ordre suivant. En l’absence de correspondance, retourner zéro ligne et laisser l’aide absente. Ne jamais emprunter un exemple à un autre sens.

| Usage | Appui demandé | Version de démonstration choisie |
| --- | --- | --- |
| Plombier | Espagnol | 4 · usage et langue |
| Plombier | Aucun | 2 · usage seul |
| Dentiste | Espagnol | 3 · sens et langue, brouillon 5 écarté |
| Dentiste | Aucun | 1 · sens seul |

À portée égale, le SQL départage par révision puis identifiant. Ce choix technique reste provisoire. Les numéros de révision de ressources distinctes ne mesurent pas la qualité. Prévoir un classement éditorial explicite. Pour une aide contrastive, tester l’inversion des deux rangs intermédiaires.

## Décision C + D · Le choix de la personne prime

| Mode de session | Sens commercial réussi seul en plomberie, encore inédit chez le dentiste |
| --- | --- |
| Découverte stricte | Exclu, même si le quota est positif |
| Situation intégrale | Inclus avec toutes les cartes binaires admissibles de cette situation |
| Mixte | Proposé comme transfert dans la limite du quota demandé |

Dans le prototype, « nouveau » signifie sans tentative enregistrée pour cette personne, ce sens et cette compétence. Une personne peut déjà connaître le mot ailleurs. Un nouvel usage du même sens ne redevient pas une nouveauté. Une réponse aidée ou inobservable ne suffit pas pour déclencher un transfert.

Le seuil expérimental du mode mixte est une réussite autonome dans une autre situation et aucune tentative ici. Après le premier essai chez le dentiste, la carte passe en consolidation dans cette situation. Elle peut rester candidate au transfert à l’hôtel. Le quota limite les transferts dans la sélection retournée. Il ne planifie pas les révisions ni les répétitions entre sessions. La consolidation reste disponible sans intervalle calculé. Le mode intégral couvre les cartes du jeu d’essai, sans promettre que le corpus réel d’une situation soit exhaustif.

## Ce qu’on sait réellement de la personne

```mermaid
erDiagram
    PERSONNE ||--o{ SESSION : choisit
    SESSION ||--o{ TENTATIVE : regroupe
    CARTE ||--o{ TENTATIVE : presente
    ACTIVITE ||--o{ TENTATIVE : propose
    COMPETENCE ||--o{ TENTATIVE : observe
    TENTATIVE ||--o{ EXPOSITION : documente
    VERSION ||--o{ EXPOSITION : apparait
```

Une réponse correcte au glissé, une production « la facture détaillée » et une reformulation « ça coûte cher » n’apportent pas la même information. La dernière peut réussir en communication sans rendre le genre observable. Conserver les événements. Dériver les estimations de maîtrise par personne, sens et compétence, puis comparer les contextes, les délais et les aides. Aucun indicateur binaire de connaissance globale.

La vue learn_observation récupère le sens et la situation via la carte. Pour examiner le parcours fictif, exécuter après le chargement des deux scripts SQL :

```sql
SELECT instant_utc, situation, competence, reponse, resultat, aide
FROM learn_observation
WHERE personne = 1 AND sens = 1
ORDER BY instant_utc, id;
```

## Frontières de cette première version

- Les scripts d’essai utilisent seulement des données synthétiques. Les historiques réels resteraient hors du dépôt. Rien n’est collecté par le jeu.
- Le numéro d’édition protège la consigne contre une mise à jour directe. Les liens de réponses, formes, genres, usages et contenus ne sont pas tous immuables. Avant exploitation, prévoir une publication atomique, figer les dépendances historiques et garantir un seul contenu par version. La sélection ignore désormais les brouillons plus récents et respecte les retraits explicites.
- La sélection démontre le glissé binaire. Les observations de production sont conservées séparément. La réussite est fournie par l’activité. Aucun moteur de notation automatique de la parole.
- La durée, les intervalles, l’effet des expositions antérieures, les seuils de maîtrise et les préférences persistantes restent à étudier. Une vérification sur un autre contexte du même sens diffère du transfert d’une régularité vers un nom inédit.
- La démonstration facture.sql reste séparée du peuplement des 72 cartes. Les cas linguistiques sont éprouvés avec des données de test isolées.
