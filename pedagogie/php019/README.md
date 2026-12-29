# TQG-PED-019 · Import intelligent et garage

Prérequis : Coulisses 017, schéma 009, Galerie 016 opérationnelle. Le lot 018 du plombier peut déjà être installé. Aucun script SQL à lancer. Sauvegarder la base, les images et admin/index.html avant installation. Le compte applicatif doit pouvoir lire les tables et insérer dans les tables de lexique, de situation, de pédagogie, de médias et de relecture, avec les droits de la Galerie 016.

## Transfert par fusion
1. Placer tqg-prive/galerie19.php dans le dossier privé existant, à côté de config.php et hors de la racine publique.
2. À la racine du site, déposer le contenu de public/ en respectant les sous-dossiers. Copier api/v1/galerie19.php (différent du fichier privé), puis admin/ouvrir19.js et admin/coulisses19.js. Remplacer admin/index.html en dernier. Garder les anciennes versions et les autres fichiers intacts.
3. Fermer les anciens onglets, recharger avec Ctrl + F5. Vérifier 019 dans F1. Pour rétablir l’interface 017, restaurer son index. Cette opération conserve les données importées.

## Importer puis jouer
Dans Galerie → Importer un ZIP, sélectionner directement TQG-019-Garagiste.zip, fourni séparément. La première lecture est locale avec consultation du catalogue. Déplier les intitulés pour lire les réponses, définitions et exemples. Contrôler les crédits, modifier les textes alternatifs si besoin, décocher les lignes indésirables puis importer la sélection. Aucun choix automatique d’image retenue. Les images et les cartes restent privées.

Chaque envoi crée ensemble la scène manquante, le vocabulaire, la carte binaire et son exemple, la cible, la fiche de Galerie, sa première version de relecture et la proposition illustrée. Le lien carte-image passe par le sens et irl_lex_cible. Le verrou de l’espace protège l’allocation des numéros. Transaction par image avec nettoyage du nouveau fichier en cas d’erreur avant validation. Arrêter après une image conserve les dépôts confirmés. Télécharger le rapport JSON avant fermeture. Après coupure, recharger puis rouvrir le ZIP. Les doublons sont ignorés, les variantes sur fiche illustrée sont décochées et une divergence de contenu pédagogique bloque la ligne. Les modifications de crédit portent sur les nouveaux dépôts.

Après rechargement, choisir Galerie → Filtrer le garage ou Jouer au garage dans Galerie, Atelier ou Atlas → 17.09. Choisir une scène ou toute la série. La définition est facultative. Une réponse révèle l’article et l’exemple. La partie et son score sont temporaires. La prévisualisation utilise le choix retenu ou la proposition la plus récente.

Le module de jeu 17.09 est indépendant de l’éditeur de cartes, des statistiques pédagogiques 13.06 et du Studio qui conservent le périmètre précédent. Les fiches de Galerie bénéficient du suivi de relecture habituel. Pas de publication dans le jeu public. L’ancien diagnostic 010 peut signaler des écarts sur les volumes désormais augmentés.

## Format et vérification
ZIP à la racine, 1 à 72 PNG RVB ou RVBA de 8 bits et galerie.json UTF-8. Le manifeste comprend format TQG-019, auteur, source, style Jouet 3D et images. Chaque entrée indique code (17.09-01A à 17.09-08I), scene, mot, sens, genre M ou F, reponse avec article, exemple, description, alt, fichier et sha256 du PNG source. Les anciens ZIP à Textes-alternatifs.txt restent acceptés pour les fiches existantes. La création pédagogique est limitée à 17.09. Aucun SQL ni chemin serveur dans le manifeste.

Essais locaux sur le schéma 009 avec 018. Rejeu des insertions pédagogiques sous MySQL 8.4.13, 144 cartes binaires et 149 fiches, zéro anomalie média. API PHP en HTTP local avec base SQLite de test, session, échec volontaire et reprise, 72 dépôts puis reconnaissance des 72 doublons. Tests JavaScript des huit séries et du lecteur 018. Recette sur hébergement à effectuer.
