# TQG-PED-034 · Collections et étapes

## Installer après la 033

Aucune migration SQL. La 034 partage les données irl32_ avec la 033. Avant les essais, faire un export de sauvegarde. Fermer les onglets d’édition concurrents. Le compte MySQL doit pouvoir lire les objets 032, verrouiller les lignes et insérer, modifier et supprimer dans les tables éditoriales concernées.

1. Ajouter tqg-prive/modele34.php à côté de modele33.php, hors du site public. Conserver config.php, var et images33 avec les 144 miniatures.
2. Copier public/api/v1/coulisses34.php dans api/v1.
3. Copier le dossier public/admin/034 complet dans admin. Ne pas remplacer admin/index.html. Garder les polices existantes.
4. Ouvrir /admin/034/ en HTTPS. Contrôler le numéro 034, les vignettes et la mention MySQL. Le bouton Guide ou F1 ouvre l’aide.

La racine /admin/ reste la 028 historique, avec Studio, Galerie et relecture sur les anciennes tables. Le lien dans la barre latérale y retourne. Ces données ne se synchronisent pas avec irl32_. /admin/033/ et /admin/034/ utilisent les mêmes tables et la même session. Revenir à la 033 ne défait aucune modification.

## Faire un premier essai

Ouvrir « J’emménage dans mon premier appartement » puis Dupliquer. Donner un titre de test. Vérifier les huit étapes, modifier une phrase dans la copie et actualiser. La phrase du parcours initial doit rester intacte. La duplication ajoute des usages et des exemples au corpus réel. Supprimer la copie de test après la recette pour retrouver les compteurs d’origine.

Dans une collection de test, ajouter une étape, puis joindre un sens du dictionnaire avec un exemple. Tester la carte. Monter ou descendre une étape ou un usage enregistre immédiatement son nouvel ordre. Les autres actions passent par une fenêtre de validation. Retour conserve les recherches.

## Composer et classer

- Un parcours contient des étapes. Une collection de regroupement contient seulement des parcours, chacun accessible séparément. Détacher conserve l’enfant. Retirer un parcours de ses groupes avant de le supprimer. Dupliquer un groupe réutilise ses parcours.
- La copie d’un parcours ou d’une étape reprend les usages, exemples, règles et exclusions en conservant les références aux sens et besoins. Le nouveau parcours ne reçoit ni le code Atlas ni les classements du modèle.
- Ajouter une règle pour obtenir une étape dynamique. Une étape peut aussi mélanger ajouts manuels et règles. Les critères d’un même groupe se cumulent. Les groupes sont des alternatives. Tester M03 puis F17.02. Le sens fuite peut être illustré par n’importe lequel de ses exemples en sélection dynamique. Un sens ne sort qu’une fois par partie. Les exclusions priment.
- Les règles de double genre et de contraste peuvent renvoyer zéro carte sur le corpus initial. Les données de démonstration de la 030 n’ont pas été installées.
- On peut utiliser les besoins actifs et les sens existants. La création de nouveaux sens ou besoins, le classement du Jardin et les médias restent hors de cet éditeur.
- Une suppression confirmée est définitive. Retirer un usage supprime ses exemples. Une suppression de parcours retire aussi ses étapes, règles et classements. Les sens sont conservés. Une sélection dynamique peut changer si un sens perd son dernier exemple jouable. Un besoin sans usage reste en base mais disparaît de l’observatoire des besoins actifs.

## Comprendre un échec

Chaque opération de structure vérifie une révision commune aux collections avant écriture, sous transaction et verrouillage, puis l’interface relit la base. Pour ce corpus de travail, la vérification est globale. Une modification ailleurs peut donc demander une actualisation même pour un autre parcours. Les corrections de phrases sont vérifiées séparément sur leur texte d’origine. En cas de conflit, conserver son texte avant de fermer et d’actualiser. En cas d’interruption, relire avant de recommencer. Noter la référence et l’action. Les journaux privés existants ne contiennent ni clé ni phrase.

## Tests locaux hors du site public

Avec PHP et PDO SQLite, Node et le lot privé 032 et ses images 031. Le JSON produit contient des médias privés, à conserver hors Git.

```sh
php tests/service.php /chemin/032/01_installation.sql /chemin/031/images > /chemin/prive/test034.json
node tests/interface.cjs /chemin/prive/test034.json
```

Le test PHP adapte le DDL à SQLite, vérifie les conflits, les copies, le regroupement, les règles, les rangs et le retour aux données initiales. Le test Node simule le DOM. Les écritures SQL ont également été rejouées sur MySQL 8.4.13 local. La session HTTPS et l’ergonomie dans le navigateur restent à vérifier après transfert.
