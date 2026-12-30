# TQG-PED-026 · Les collections éditoriales

Décision du 30 décembre 2026 · M04 reste en sommeil. On teste la sélection par métier ou par activité à travers les collections, sans en faire une dimension supplémentaire. Réexaminer ce choix si plusieurs parcours exigent la même relation métier-activité et qu’une règle ne suffit plus. Les collections personnelles des apprenants restent distinctes de cette bibliothèque éditoriale.

## Installation sur la 025

1. Sauvegarder la base et les dossiers. Vérifier que les trois dimensions du Jardin sont initialisées. Fermer les onglets de travail.
2. Ajouter collections26.php et depart26.json dans tqg-prive, hors de la racine publique. Conserver config.php, galerie20.php, jardin23.php, axes25.php, var et les médias.
3. Fusionner le contenu de public avec le site. Ajouter les fichiers 26 de admin et api/v1. Remplacer uniquement admin/index.html en dernier. Conserver les fichiers antérieurs, notamment le Jardin 025. Ne pas transférer ce guide ni les tests dans la racine publique.
4. Recharger /admin/ avec Ctrl + F5. Vérifier 026 dans F1. Ouvrir Collections puis cliquer une seule fois sur Initialiser les deux collections. MySQL crée irl_collection_revision avec les droits CREATE, SELECT et INSERT nécessaires. Aucun lancement manuel de SQL si ces droits sont disponibles. La lecture verrouillée peut également nécessiter UPDATE sur cette table selon le compte MySQL. Les tables du corpus et du Jardin restent intactes.
5. Contrôler les totaux ci-dessous puis recharger. Dupliquer une collection, modifier une phrase dans la copie et enregistrer dans MySQL. Vérifier la révision confirmée, recharger et contrôler que l’original est inchangé. Supprimer la copie de test et enregistrer à nouveau.

## Deux parcours

| Collection | Étapes | Disponibles | À créer | Total |
|---|---:|---:|---:|---:|
| Le français du plombier | 8 | 51 | 0 | 51 |
| Je refais ma cuisine moi-même | 7 | 32 | 35 | 67 |

Le comparateur rapproche les identifiants. Il doit afficher 88 entrées distinctes, 30 communes, 21 réservées au plombier et 37 à la cuisine. Les 30 entrées communes ont chacune deux phrases, dont le siphon. Les exemples sont des propositions éditoriales. Les deux sélections initiales sont manuelles pour que les classements ultérieurs ne changent pas les décomptes de départ. Le rattachement de la boîte à outils du garage est intentionnel.

## Utilisation

- Parcours permet d’ajouter plusieurs cartes ou besoins à une étape. Modifier adapte l’exemple et l’étape à la collection courante. Dupliquer conserve les codes de besoins partagés et copie les phrases. Les ajustements locaux ne modifient pas les exemples du dictionnaire.
- Les règles se combinent par union et utilisent les situations, scènes et branches des trois dimensions avec leurs descendants. Les liens refusés sont ignorés. Une sélection manuelle prime sur une règle. Retirer une carte l’exclut durablement jusqu’à réautorisation ou ajout manuel. Une collection uniquement fondée sur des règles est dynamique. Elle devient hybride avec des ajouts manuels. Les changements externes sont relus à la prochaine ouverture.
- À créer regroupe les besoins en les triant selon le nombre de parcours concernés. Utiliser Ajouter des cartes pour réemployer un besoin existant. Corriger son libellé agit sur tous les parcours concernés. Une proposition ne crée aucune entrée lexicale, aucun média et aucune carte jouable. Après création dans le corpus, recharger et utiliser Rattacher une carte. Les candidats sont filtrés par genre et le nom est prérempli. Vérifier le sens et l’exemple avant de confirmer. L’opération remplace ce besoin dans toutes les collections et conserve les phrases. Un doublon manuel bloque le rattachement. En retirant la dernière utilisation d’un besoin, on le retire de la liste de production.
- Les sauvegardes sont explicites. Le bouton Annuler conserve 40 modifications de la session. Enregistrer de nouveau après une annulation. Le JSON exporté est une copie de secours sans médias, sans import automatique. En cas de conflit, exporter avant de recharger, comparer puis reprendre les changements.

## Persistance et contrôles

Une ligne JSON par révision pour toute la bibliothèque éditoriale, avec acteur, date, validation des codes de cartes, contrôle de version et relecture transactionnelle. Le calcul des règles se fait au chargement depuis le catalogue de la 025. Le plafond du contenu sauvegardé est de 7,8 Mo. Surveiller la croissance de l’historique. Une carte retirée du catalogue alors qu’elle est encore référencée bloque la lecture de la sélection pour éviter une perte silencieuse.

Retour à la 025 en restaurant son admin/index.html puis en retirant les fichiers publics ajoutés par la 026. Conserver la table et les fichiers privés. Tests du dépôt avec node tests/collections.cjs et php tests/validation.php depuis php026. Le test Node utilise un DOM et une API simulés. Le test PHP et le parcours complet sur Edge, PHP et MySQL restent à exécuter dans un environnement équipé.
