# TQG-PED-024 · Nature et Domaine dans les Coulisses

Mise à jour incrémentale de [la 023](../php023/README.md) déjà initialisée. Lire [La nature des choses](ONTOLOGIE.md) pour les 18 familles, 114 sous-catégories et les 156 propositions portant sur 144 emplois. Le catalogue des cartes et les illustrations restent lus par les services précédents.

## Mise en ligne

1. Dans la 023, enregistrer les changements, vérifier la confirmation et exporter le JSON en sécurité. Sauvegarder la base et les dossiers de la 023. Fermer les onglets de travail.
2. Ajouter les trois fichiers axes24.php, nature24.json et schema24.sql au dossier tqg-prive existant, hors de la racine publique. Conserver toute la 023, config.php, jardin23.php, galerie20.php, les médias et var.
3. Fusionner le contenu de public avec la racine du site. Ajouter api/v1/jardin24.php et les fichiers 24 de admin. Remplacer uniquement admin/index.html en dernier. Les guides et tests restent hors du site.
4. Recharger /admin/ avec Ctrl + F5. Vérifier 024 dans F1. Cliquer sur Jardin puis sur **Initialiser Nature · M01**. La création des six tables est automatique avec les droits CREATE et REFERENCES. Il faut aussi les droits habituels de lecture et d’écriture sur ces tables. Aucun import du JSON 023 ni lancement manuel du SQL à prévoir.
5. Contrôler 18 racines et 114 branches de Nature. Dans Domaine, retrouver ses propres racines, tags et classements après réinitialisation de la vue. La branche de test Mouaip doit toujours compter quatre cartes si elle avait été enregistrée avec les quatre liens. En cas d’écart, conserver le JSON de secours et la référence affichée avant toute nouvelle écriture.

## Parcours de découverte

- Cliquer sur **Essayer avec les factures**. Dans le classement de départ, Document et Devis et facturation se croisent sur les deux devis, les deux factures et le reçu. Les décisions déjà prises dans Domaine peuvent modifier le résultat. Cocher uniquement le féminin pour garder les deux factures.
- Rechercher « fuite » après réinitialisation. Ouvrir les deux cartes. L’écoulement et l’incident peuvent être traités indépendamment. Examiner aussi évacuation et écoulement.
- La dimension colorée est modifiable. L’autre est un instantané lu à l’ouverture. L’aperçu en fiche présente les liens actifs de cette autre dimension. La sauvegarde enregistre seulement l’axe ouvert. Actualiser après une modification dans un autre onglet.
- Les croisements combinent les critères par ET, descendants compris. Le mode normal exclut les refus. Le mode validé exige un lien validé dans chaque branche filtrée, ou dans l’axe ouvert si aucune branche ne filtre le résultat. La présence d’image indique une référence fournie par la Galerie. Les compteurs de l’arbre ignorent les filtres.
- Un favori conserve localement les quatre sélecteurs du panneau et la case de validation dans ce navigateur. La recherche, la situation et la branche de navigation sont réinitialisées lors du rappel. Les favoris ne sont pas inclus dans le JSON du classement.
- Enregistrer dans MySQL puis attendre la coche avant de changer d’axe. Les modifications non enregistrées restent en mémoire. En cas de conflit, exporter le brouillon avant de recharger. Les JSON 024 portent le code de l’axe. Les anciens JSON 022 et 023 sont réservés à Domaine. L’import remplace le brouillon de l’axe actif après confirmation.

## Architecture et reprise

M02 continue à lire et écrire les tables irl_jardin_ de la 023. L’installation de M01 ne copie ni ne réinitialise ces tables. Les nouvelles tables irl_axe, irl_axe_branche, irl_axe_parent, irl_axe_tag, irl_axe_lien et irl_axe_historique identifient les données par dimension. Les clés étrangères composées interdisent les parents étrangers à un axe. Les codes comme F01 sont locaux à chaque axe. Les futurs axes hiérarchiques nécessiteront une définition et leur activation explicite. Les relations orientées et les profils personnels demandent une modélisation distincte.

L’installation peut reprendre après interruption des créations DDL. Les données de départ ne s’insèrent que sur un axe vierge. L’API sauvegarde dans une transaction avec verrou de révision, validation, relecture et historique par axe. Le plafond de 3 000 catégories et 8 Mo par envoi subsiste. Les nouvelles cartes sans proposition arrivent sans branche. Le classement porte sur la carte contextualisée. La mutualisation au niveau du sens reste à étudier.

Pour revenir à la 023, restaurer son admin/index.html et retirer les fichiers publics ajoutés par la 024, après sauvegarde. Conserver les tables et fichiers privés. M02 reste utilisable avec ses dernières décisions, M01 reste en base.

## Essais

MySQL 8.4.13 isolé via script d’initialisation, schéma exécuté deux fois, quatre liens de test M02 conservés. [Requête de contrôle](tests/controle.sql). Test séparé de l’interface Node avec DOM simulé et de PHP avec PDO SQLite en mémoire. Avec la fixture de test q20.db de la 020 dans un répertoire privé, depuis une copie du dépôt, exécuter les commandes suivantes en adaptant les chemins.

~~~sh
php chemin/php024/tests/recette.php
node chemin/php024/tests/axes.cjs
php chemin/php024/tests/recette.php requete24.json
~~~

Les JSON intermédiaires sont locaux. Vérifier sur l’hébergement le parcours dans Edge, la session HTTPS et la liaison directe PHP/MySQL.
