# TQG-PED-033 · Les Coulisses sur irl32_

Première tranche autonome après les 35 contrôles de la 032. Réutilise la connexion HTTPS, la session et la configuration des Coulisses. Aucun changement de schéma ni de fichier 028. Le compte MySQL doit lire les objets 032 et pouvoir modifier la colonne phrase de irl32_exemple pour corriger les exemples.

## Installation par FTP

1. Dans le dossier privé tqg-prive existant, hors de la racine publique, ajouter modele33.php et le dossier images33 contenant les 144 miniatures WebP du ZIP privé. Ne jamais placer ce dossier sous admin ou api. Conserver config.php, var et les fichiers existants. Pour reconstruire le paquet à partir du dépôt, ces images proviennent du dossier images du lot privé 031.
2. Ajouter public/api/v1/coulisses33.php dans api/v1 sur le site. Copier public/admin/033 dans admin. Ne pas créer de niveau public supplémentaire. Ne pas remplacer admin/index.html. Garder les polices existantes. Ne pas publier les tests.
3. Ouvrir /admin/033/ en HTTPS, avec la clé habituelle si nécessaire. L’adresse /admin/ reste en 028. Les corrections 033 ne modifient ni les anciennes tables ni les sources de la 028. La déconnexion ferme la session commune.

## Découverte

Les six parcours alimentés apparaissent en premier. Rechercher un titre ou un nom. Ouvrir une étape, puis Tester. Une partie ne tire qu’une occurrence de chaque sens. Les usages manuels privilégient leur propre contexte. Le Jardin suit les descendants et pioche parmi les exemples du sens, sans filtrer les phrases par lieu. Les univers ATL ouvrent leurs collections. La simulation ne persiste pas les réponses.

Le dictionnaire rassemble les occurrences d’un sens, sa définition à la demande et ses classements. Les besoins sont classés par nombre de parcours. Le tableau de bord compte les données réellement lues. Les contenus sont chargés en une fois pour ce lot de travail.

## Vérification et correction

Attendu sur la 032 d’origine, 304 collections, 51 étapes, 135 sens, 77 besoins, 260 usages jouables, 541 exemples et 144 miniatures. Rechercher facture dans le dictionnaire, ouvrir les six usages. Rechercher siphon, retrouver la phrase témoin dans les deux parcours. Pour tester une correction, conserver la phrase initiale, modifier un seul exemple, enregistrer, actualiser puis vérifier l’autre occurrence et restaurer l’original. Seule la phrase de l’usage et du rang choisis est mise à jour. Pas d’historique de versions. Une modification concurrente entraîne un refus, même si les deux phrases étaient initialement identiques.

La structure des parcours et les règles, les rattachements de besoins, le classement, le lexique et les médias restent en consultation. Le Studio, la Galerie et la relecture historiques restent sur /admin/ et ne synchronisent rien vers irl32_.

## Diagnostic

F1 ou Guide, puis Tableau de bord. Pour une erreur, relever l’action, la référence et la phase. Les logs privés existants reçoivent l’identifiant technique, sans contenu de phrase ni clé. En cas de conflit, copier la correction, fermer la fenêtre et actualiser avant de comparer. Si la session expire, se reconnecter. Si les miniatures manquent, vérifier le dossier privé images33, la casse et les permissions. Revenir à /admin/ laisse les données 032 intactes.

## Tests hors ligne

Avec PHP et PDO SQLite, exécuter depuis ce dossier dans un environnement privé en adaptant les chemins. Le JSON produit contient les miniatures et doit rester hors Git.

```sh
php tests/service.php /chemin/032/01_installation.sql /chemin/031/images > /chemin/prive/test033.json
node tests/interface.cjs /chemin/prive/test033.json
```

Le test PHP adapte le DDL à SQLite, vérifie les compteurs, l’écriture ciblée, le refus d’un conflit et la restauration. Le test Node simule le DOM. Les requêtes SQL ont également été exécutées sur un MySQL 8.4.13 local isolé. Vérifier la connexion réelle, l’affichage et le transfert FTP sur l’hébergement.
