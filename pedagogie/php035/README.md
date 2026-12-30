# TQG-PED-035 · Dictionnaire et besoins lexicaux

## Installer après la 034

Exporter la base avant toute conversion. Fermer les onglets d’édition concurrents. Aucun SQL à importer. Le compte MySQL doit pouvoir lire, verrouiller et modifier les tables lexicales et éditoriales irl32_. La 035 partage la base de la 034. Changer de version ne défait pas les écritures.

1. Copier modele35.php et definitions35.json dans le dossier privé tqg-prive existant, hors du site public. Conserver config.php, var et images33.
2. Ajouter public/api/v1/coulisses35.php dans api/v1.
3. Copier public/admin/035 dans admin. Ne pas remplacer l’index de la racine.
4. Ouvrir /admin/035/ en HTTPS. Contrôler le numéro et les miniatures. La racine /admin/ reste en 028. Le Studio et la Galerie historiques ne sont pas synchronisés avec irl32_.

## Découvrir les fiches

Depuis Dictionnaire, créer un sens ou en ouvrir un pour corriger la graphie, le genre admis, le libellé, la définition et la transcription API. Une correction concerne tous les usages de cette fiche. Changer sa graphie ou sa prononciation laisse les autres sens intacts. Les illustrations ne sont pas modifiées. La définition courte proposée sert aussi de libellé par défaut. Les deux champs sont modifiables individuellement.

Deux sens distincts peuvent partager une graphie. Pour un seul sens qui admet les deux genres, choisir « Masculin et féminin ». Dans Corriger, préciser le genre montré par chaque phrase si pertinent. Le jeu exige une illustration et au moins un exemple exploitable par genre pour un sens double. La transcription est facultative. Une fiche peut rester sans usage.

## Transformer les besoins

Le jeu initial propose 77 définitions éditoriales à relire. Le bouton « Préparer les fiches par lot » présente les besoins actifs reconnus et leurs phrases. Rien n’est coché au départ. Les boutons de sélection du lot portent sur tous les besoins admissibles, indépendamment du filtre de la page précédente. Pour personnaliser une définition avant validation, ouvrir le besoin seul. La validation MySQL crée les fiches, conserve les identifiants des usages et leurs exemples, puis supprime les besoins résolus et leurs propositions de genre. Un conflit annule le lot. Pas de retour automatique au statut de besoin après validation.

Avec les données de départ, 76 fiches sont proposées en lot. Pour « clé », vérifier les phrases et choisir « Créer la fiche » puis confirmer le sens distinct pour la serrure du logement. « Rattacher à un sens existant » convient seulement quand le sens est identique. Un rattachement ne fusionne pas deux occurrences dans une étape. Les besoins supplémentaires ou renommés se traitent individuellement.

Sur la copie initiale, après les 77 conversions, attendre 210 graphies représentées, 212 sens, 0 besoin actif, 374 usages rattachés, 541 exemples inchangés. Le filtre Hors jeu retrouve les fiches qui n’ont pas encore de carte jouable. Les 114 usages convertis attendent des images. Les duplications et modifications personnelles peuvent changer ces nombres.

## Affichage et diagnostic

Sur écran large, le bouton Deux colonnes ou Trois colonnes mémorise le choix dans le navigateur si le stockage local est disponible. La grille d’usages s’adapte à deux puis une colonne sur écran étroit. Le premier exemple reste visible. Déplier les autres pour les corriger. Une étape ne répète plus son titre dans chaque fiche.

En cas d’erreur, noter la référence et l’action. Si l’enregistrement est confirmé mais la relecture échoue, actualiser avant toute nouvelle tentative. Si la révision a changé, conserver son texte avant d’actualiser. Ne pas rouvrir une ancienne version pour tenter une annulation.

## Vérification hors ligne

Avec PHP et PDO SQLite, Node et le lot privé 032 et ses images 031. Le JSON produit contient des médias privés, à conserver hors Git.

```sh
php tests/service.php /chemin/032/01_installation.sql /chemin/031/images > /chemin/prive/test035.json
node tests/interface.cjs /chemin/prive/test035.json
```

Le test PHP adapte le DDL à SQLite, contrôle les éditions 034, le rejet transactionnel d’un lot ambigu, les 76 conversions et la clé distincte, l’édition, le double genre, l’annotation et un rattachement. Le test Node simule le DOM. Rejeu des écritures de conversion sur MySQL 8.4.13 local. La connexion et le rendu réel dans le navigateur restent à vérifier sur l’hébergement.
