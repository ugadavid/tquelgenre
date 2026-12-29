# TQG-PED-020 · Une situation active dans les sept espaces

Cette mise à jour s’installe sur la 019 et conserve le schéma MySQL 009. La Galerie, les enregistrements et les fiches du garage déjà importés restent en place. Aucun ZIP de contenu à réimporter. Aucune commande phpMyAdmin à lancer.

## Installation sur l’hébergement

1. Sauvegarder la base et les dossiers privés et publics, puis fermer les anciens onglets. La première ouverture d’une nouvelle situation complète automatiquement ses objets de relecture et ses entrées du Studio dans une transaction. Utiliser le compte applicatif de 019 avec lecture et insertion sur les tables concernées.
2. Hors de la racine publique, ajouter les trois fichiers de tqg-prive/ dans le dossier privé existant, à côté de config.php. Conserver les médias, les sessions et la configuration.
3. Dans la racine du domaine, fusionner le contenu de public/ avec les dossiers existants. Ajouter les deux scripts de api/v1/ puis les deux scripts JavaScript de admin/. Deux fichiers galerie20.php et deux redaction20.php ont des rôles différents selon leur chemin.
4. Remplacer admin/index.html en dernier. Ne supprimer aucun ancien fichier. Recharger avec Ctrl + F5 et vérifier 020 dans F1. En cas de retour à 019 après initialisation, les contrôles historiques de 012 peuvent refuser les nouveaux objets. Pour un retour intégral, rétablir ensemble la sauvegarde de la base et les fichiers correspondants, après avoir préservé les changements plus récents.

## Utilisation

Le sélecteur Situation active propose les situations disposant de cartes jouables. Le changement conserve l’espace courant et recharge les données. Le bouton de retour du navigateur retrouve la situation précédente. L’Atlas répertorie aussi les entrées à écrire. Une situation vide ne reçoit aucun contenu fictif.

- Atlas et Dictionnaire calculent les scènes, mots, genres et exemples à partir des données. Dans le garage, la deuxième scène contient neuf cartes, dont la roue.
- Atelier enregistre les corrections comme versions privées. Les cartes de jeu et le JSON utilisent les modifications personnelles.
- Studio propose les mots, groupes avec article et phrases initiales. Une phrase corrigée dans l’Atelier ne réécrit pas les prises ni le texte source déjà enregistré. Les sons identiques peuvent servir dans plusieurs situations. Un changement de prise retenue concerne le texte partagé.
- Galerie filtre les fiches de la sélection. Importer un ZIP accepte les anciens lots pour leurs fiches existantes et les manifestes TQG-019 ou TQG-020 au format de 019. Pour une nouvelle situation de l’Atlas, utiliser des codes comme 17.08-03Z. Une scène a deux chiffres et une carte une lettre de A à Z. La création concerne les noms singuliers binaires illustrés en Jouet 3D. Le corpus historique 13.06 reste protégé contre la création par ce format. Un sens strictement identique déjà présent pour le même nom demande une vérification manuelle. Après import, recharger puis choisir la situation.
- Observatoire filtre les événements par objet de la sélection. Les objets audio réutilisés apparaissent dans chaque situation liée. Les minutes de session et le compteur des publications restent globaux.
- Diffusion exporte le corpus privé de la situation active. Aucune publication vers le Labo.

Jouer ouvre les séries de la situation. Le jeu présente l’illustration retenue ou la proposition la plus récente, puis le nom et la définition à la demande. Les commandes de genre se partagent la largeur. L’article et un exemple apparaissent après la réponse. Le score reste temporaire.

## Vérification

Sur copie locale du schéma 009 et des lots 018 et 019, les écritures rejouées sur MySQL 8.4.13 conservent 144 cartes binaires, 149 fiches Galerie et zéro anomalie média. Le test PHP avec base SQLite adaptée vérifie le changement de situation, la modification de la première carte 17.09, l’ajout d’un exemple et la relecture indépendante de 13.06. Le Studio garde 471 textes côté plomberie et propose 288 entrées côté garage sur ce jeu de données. Le test HTTP local couvre la Galerie avec le lot 019 et une carte fictive 17.08. Le test JavaScript avec DOM simulé parcourt les sept espaces et les séries de ces trois situations. La validation graphique en navigateur réel et la recette OVH restent à effectuer.
