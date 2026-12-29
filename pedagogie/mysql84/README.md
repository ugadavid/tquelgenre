# TQG-PED-009 · TQuel Genre dans la vraie vie

Installation initiale sur MySQL 8.4, InnoDB, utf8mb4, collation utf8mb4_0900_as_cs (accents et casse distincts). Les données proviennent des travaux 001 à 008, arrêtés au commit 0f57912ffbd586d112415985648148ab40a4b3fb. Aucun mot de passe, compte MySQL, historique privé ou mois de démonstration. La maquette HTML 008 continue de fonctionner en local. L’API de connexion reste à construire.

## Installation dans phpMyAdmin

**Édition générique.** Les scripts ne sélectionnent aucune base. Choisir la cible dans le client. Vérifier le serveur et le nom affiché avant chaque import.

1. Si tu veux aussi copier la base universitaire, termine cette copie **avant** l’installation. Une copie ultérieure qui remplace la destination ferait perdre les objets irl_. Sauvegarde la cible et garde un inventaire de l’existant.
2. Sélectionne la base, puis importe [00_avant.sql](00_avant.sql) seul, en UTF-8. Il lit le nom, le moteur, le mode strict, les clés étrangères et les objets préexistants. Continuer seulement si le nom correspond et le verdict vaut **PRET**. Le contrôle est manuel et ne vérifie pas les droits de ton compte.
3. Importe [01_schema.sql](01_schema.sql) pour créer les 65 tables et inscrire la version du schéma, puis [02_vues.sql](02_vues.sql) pour les 20 vues. Requiert les droits habituels de création, références, lecture, insertion et CREATE VIEW. Aucune routine, aucun déclencheur, aucun compte DEFINER explicite. Les vues utilisent SQL SECURITY INVOKER.
4. Si tu souhaites charger le corpus, importe [03_corpus.sql](03_corpus.sql) une seule fois dans les tables neuves. Conserve une seule connexion, sans fractionnement ni option de poursuite sur erreur. La transaction DML est distincte du DDL. Les acteurs David, GPTouille et Import initial sont des identités éditoriales sans identifiants de connexion.
5. Lance [04_controle.sql](04_controle.sql) immédiatement après le chargement. Attendu : **20 OK**, neuf exemples du siphon et sept catégories en état 0 pour David. Un contrôle après modification des données peut légitimement différer.

**En cas d’erreur**, arrêter au premier message et relever le numéro du fichier, la requête et le code MySQL. Un DDL valide implicitement la transaction. Un lot de CREATE n’est donc pas atomique. Ne pas rejouer le lot entier. Comparer les tables déjà créées avec SHOW CREATE TABLE et reprendre à la première instruction manquante après correction. Pour un échec pendant 03, exécuter ROLLBACK dans la même session encore ouverte, ou fermer la connexion avant COMMIT, puis vérifier les effectifs. Un client qui continue après erreur pourrait valider un chargement partiel. Aucune suppression automatique. Ne jamais désactiver les clés étrangères pour forcer le chargement.

## Carte du modèle

| Famille | Tables | Fonction |
| --- | ---: | --- |
| irl_lex_ | 10 | Langues, lemmes, formes, sens, genres conditionnels, prononciations, relations et liens vers les cibles du catalogue |
| irl_sit_ | 7 | Univers, classement multiple des situations, scénarios, actions, étapes et textes de scènes |
| irl_ped_ | 14 | Usages contextualisés, cartes, réponses, audit historique, exemples ordonnés, support et parcours d’apprentissage |
| irl_med_ | 25 | Ressources versionnées, textes, graphies, API, syllabes, prises, fichiers, illustrations, droits et crédits |
| irl_rev_ | 5 | Objets, liens, révisions, sessions et événements individuels |
| irl_pub_ | 1 | Publication ou retrait par application, objet, espace et version |
| irl_sys_ | 3 | Version du schéma, identités et espaces personnel et démonstration |

Les fichiers multimédias restent externes. Le catalogue conserve chemins et empreintes. Les vues de diffusion des médias tiennent compte des autorisations. Une clé générée limite chaque combinaison énoncé, voix et débit à une seule prise retenue. La vue irl_med_anomalies détecte les extraits incohérents et les alignements hors durée. Ces deux contrôles intertables doivent aussi être exécutés par le futur service avant validation.

Les 30 univers et 300 situations sont classés. Seule 13.06 est développée, avec 12 scènes, 72 cartes, 80 sens et 239 exemples. Les 471 textes du Studio sont distincts des prises réelles. Les 10 illustrations sont des propositions. Le corpus contient 877 objets individuels de suivi pour ce parcours et 876 liens. Les 299 autres situations ne sont pas dans la file de relecture initiale.

## Contrat éditorial

- Les codes c36, x36_0 et autres identifiants de 008 sont figés à l’import. Conserver les identifiants lors des tris. Les nouveaux contenus doivent recevoir une clé durable. Le repère 07A du parcours correspond à la carte 13.06-07A.
- La destination pédagogique de irl_ped_relecture indique l’admissibilité au jeu. Elle est distincte de la relecture personnelle de David. Un contenu jouable peut être encore gris.
- Écrire les révisions et événements par ajout. Une correction doit produire une nouvelle révision avec contenu complet et, si nécessaire, une nouvelle version de la carte parente dans la même transaction. L’application doit gérer ces écritures, l’ordre des versions et l’interdiction des modifications en place. Le schéma sans déclencheur ne les impose pas tous. Les vues de jeu lisent les données métier, la publication lit l’instantané éditorial.
- Une consultation sans décision ne remplace jamais une réserve. État 0 à découvrir, 1 consulté, 2 à revoir, 3 validé, 4 modifié depuis validation (calculé), 5 à resoumettre à GPTouille. La vue irl_rev_gptouille prépare une liste, sans envoi réseau. Une annulation ajoute un événement avec l’ancien état de décision et la révision concernée. L’ordre des événements est celui des identifiants.
- La dernière version publiée reste visible jusqu’au retrait ou à une publication plus récente. Les espaces distinguent les historiques, mais partagent le référentiel d’objets. Les droits applicatifs et la séparation des accès restent à implémenter.
- Horodatages en UTC, jour civil local fourni par le client. Découper les sessions au changement de jour. Les vues jour, semaine ISO et mois recalculent les distincts sur leur propre période. Le temps actif provient des sessions.

```sql
SELECT * FROM irl_rev_progression WHERE espace=1 AND acteur=1;
SELECT objet, note, contenu FROM irl_rev_gptouille WHERE espace=1 AND acteur=1;
SELECT * FROM irl_rev_mois WHERE espace=1 AND acteur=1 ORDER BY mois,action_code;
SELECT repere,ordre,phrase FROM irl_ped_exemples WHERE repere='07A' ORDER BY ordre;
```

## Recette du 29 décembre 2026

MySQL Community Server 8.4.13 lancé localement en mode initialisation avec un fichier SQL, sur un schéma jetable contenant une table témoin historique. Les scripts privés 00 à 04 (même contenu avec USE explicite) ont été exécutés dans l’ordre. Le bilan a renvoyé 20 contrôles conformes sur 20. La valeur témoin 1984 a été conservée. Un scénario transactionnel annulé a confirmé la persistance du rose après consultation, le violet pour David après révision, le gris pour un autre acteur, la publication maintenue à la version 1 et deux validations pour un objet distinct. Après annulation, les 877 objets étaient de nouveau gris. Les droits propres à OVH et l’import via son interface ne sont pas testés.
