# TQG-PED-065 · PHP des Coulisses

Mise à jour de la 064 validée. Aucun SQL, aucune modification du stockage, des titres ou des données. Déploiement OVH à effectuer. Le ZIP contient le dossier ftp et ce guide.

## Installation

1. Sauvegarder tqgirl/admin/039/index.html de la 064. Fermer les onglets des Coulisses.
2. Ajouter le dossier coulisses complet dans tqg-prive, à côté du fichier config.php. Ne jamais déposer ce dossier privé dans la racine publique.
3. Ajouter bibliotheque.php et coulisses.php dans tqgirl/api/v1/. Garder index.php pour la connexion.
4. Ajouter bibliotheque.js, coulisses.js, aide-coulisses.js et illustrations.js dans tqgirl/admin/039/. Conserver les autres ressources, notamment media64.js.
5. Envoyer index.html dans ce même répertoire en dernier. Recharger avec Ctrl+F5.

Ne supprimer aucun ancien fichier à ce stade. Pour revenir à la 064, restaurer son index.html et recharger. Les six anciens PHP doivent rester en place pendant la recette.

## Contrôle OVH

- Diagnostic 13/13. Dans les outils réseau, vérifier bibliotheque.php en ouvrant la Bibliothèque, coulisses.php pour la fiche et les médias. Vérifier l’absence des deux anciens points d’entrée au fil des essais.
- Contrôler Les artisans et les trois collections dans l’ordre. Créer un groupe vide TEST 065, le renommer, puis le supprimer.
- Vérifier les 77 fiches à relire et le favori du siphon en le modifiant puis en le remettant après rechargement. Écouter sa voix. Contrôler les deux fuites et les 144 illustrations.
- Après validation et contrôle des autres clients éventuels, archiver hors du Web les deux anciens points d’entrée coulisses35.php et coulisses38a.php, puis les quatre anciens modules privés modele35.php, modele37.php, modele38a.php et galerie46.php. Conserver la sauvegarde complète pour le retour arrière.

## Organisation

Les deux points d’entrée publics fixent le service. Le client ne choisit aucun chemin PHP. Le dossier privé coulisses contient huit fichiers.

| Module | Responsabilité |
|---|---|
| api.php | Session, domaine, connexion, routage, transactions de lecture, réponses et erreurs |
| commun.php | Validation et exécution SQL |
| bibliotheque.php | Groupes, collections, étapes et cartes |
| dictionnaire.php | Graphies, sens, favoris, notes et relecture |
| exemples.php | Validation, correction et détection de conflit sur une phrase |
| lecture.php | Assemblage des fiches et des références audio |
| audio.php | Studio, WAV privés et partage |
| images.php | Galerie, rattachement aux cartes et contrôle des fichiers |

Les contrôles de session existants, le verrou de stockage et les transactions sont conservés. Le paramètre de contrôle de la Galerie devient controleImages. Les archives historiques, le diagnostic, le protocole de connexion et les chemins admin/039, api/v1, images33 et sons sont inchangés.

## Essais locaux

PHP 8.4.27, syntaxe des dix PHP et tests/modele.php avec PDO SQLite en mémoire. Les deux points d’entrée ont également été exercés sur des copies temporaires avec session simulée et SQLite en remplacement de MySQL. Chromium et Playwright avec API simulées sur ordinateur et mobile via `CHROME=/chemin/chrome MEDIA=/chemin/ressources node tests/recette.cjs`. Ressources attendues dans MEDIA provenant de la 064 installée, dont media64.js, studio.js, micro14.js, duo.webp, les styles et reperes63.js. La validation OVH reste à faire.
