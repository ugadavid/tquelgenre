# TQG-PED-040 · Favori par sens

Correctif pour Coulisses 039 après BAZAR-011a. Tous les favoris repartent à zéro. L’ancien JSON, ses événements et les deux colonnes binaires disparaissent avec la table. Aucune intervention sur les fichiers médias ni sur irl38_media. Le nom fiche37/ dans image_ref reste un marqueur compatible avec le client.

## Installation

1. Fermer les onglets et suspendre les écritures. Sauvegarder la base avec données et les huit fichiers FTP actuels. Conserver ces copies hors du site.
2. Sélectionner la base TQG dans phpMyAdmin. Exécuter 01 seul une fois, puis 02 séparément. Vérifier la base active et les deux compteurs a_preserver et images_a_verifier à zéro. Sinon arrêter. Le lot vise les anciennes lignes contenant uniquement log et pin et aucun binaire. Les favoris doivent être à zéro avant les essais.
3. Fusionner seulement le contenu de ftp avec les dossiers correspondants. Remplacer les huit fichiers sans effacer les autres. Ne jamais déposer les scripts SQL sur le site. Recharger sans cache. Le nouveau diagnostic doit afficher Favoris et 18 tables du socle. Tester le changement d’étoile, sa persistance au rechargement, la Galerie et le Studio.
4. Relancer 02. Les deux compteurs de sécurité doivent toujours être nuls. Si les essais réussissent, exécuter uniquement alors 03 dans la bonne base. Le DROP est direct, sans verrou logiciel ni retour par ROLLBACK. Ne jamais répéter un script après une erreur sans contrôler le résultat. Vérifier le diagnostic et les fonctionnalités avant reprise des écritures.
5. Avant 03, un retour aux fichiers FTP sauvegardés retrouve les anciennes fiches. Les nouveaux champs restent ignorés par cette version. Après 03, restaurer également la seule table irl37_fiche depuis la sauvegarde avant de revenir au PHP antérieur. Les essais réalisés avec la nouvelle version ne sont pas synchronisés avec l’ancienne.

## Choix et essais

La colonne favori est commune à la fiche. Note, pluriel, statut et deux valeurs de secours de la Galerie restent dans des champs dédiés de irl32_sens pour conserver les fonctions 039. Les médias retenus et leurs crédits viennent de irl38a_media. La révision globale intègre les sens et médias sans compteur version_fiche.

Essai SQL sur MySQL 8.4.13 en initialisation locale, structure TQG de l’export et ligne synthétique. Essai PHP 8.4 séparé sur SQLite avec données fictives. Pour rejouer, copier le lot dans un dossier de test vierge et ajouter modele35.php et definitions35.json sous ftp/tqg-prive puis exécuter php tests/test.php. Ne jamais tester dans le stockage de production. Vérification syntaxique JS par Node. Aucun essai OVH.
