# TQG-PED-059 · Le genre appartient au sens

Après 058, irl32_sens.genre vaut 0 pour le masculin, 1 pour le féminin et NULL pour les deux. NULL ne représente jamais une information manquante. Les deux interfaces continuent d’utiliser M, F et MF. Chaque création exige un choix. Une correction partielle de fiche conserve le genre si la clé est absente. La voix reste liée au sens et le partage exige même graphie et même genre, y compris pour deux doubles genres.

Le 02 ajoute la colonne avec DEFAULT 2, remplit les fiches et ajoute ck_sens_genre. La valeur technique 2 sert pendant la migration puis la contrainte l’interdit. Un INSERT ordinaire qui omet genre échoue. Pour les deux genres, écrire explicitement NULL. Ne pas utiliser INSERT IGNORE pour saisir les fiches. Ne jamais interpréter 0 avec un test de présence ou de vérité.

## Déploiement OVH

Le ZIP privé qualifie déjà la base. Pour les SQL du dépôt uniquement, remplacer BASE_TQG par la base cible. Fermer les onglets et suspendre toute écriture jusqu’à la fin, y compris pendant la recette intermédiaire. Conserver les clés étrangères actives. Conserver un export complet 058 avec structure, données et vues, et une copie des cinq fichiers FTP concernés. Vérifier la sauvegarde. Exécuter un seul fichier entier à la fois. Arrêter dès la première erreur, valeur inattendue ou operation_bloquee. Ne jamais relancer automatiquement un script de modification.

1. sql/01_controle.sql en lecture seule. Noter les trois effectifs masculins seuls, féminins seuls, doubles. Leur somme doit être 212. Attendre ensuite 1 | 212 | 0 | 0 | 430 | 282 | 597 (prêt, sens, sans genre, invalides, cartes, jouables, exemples). La comparaison binaire refuse toute écriture non canonique de M et F, les liens orphelins et les fiches sans genre bloquent aussi la migration.
2. sql/02_genre.sql une fois. Vérifier dans SHOW CREATE TABLE le TINYINT nullable, DEFAULT 2 et CHECK ck_sens_genre limitant les valeurs à NULL, 0 et 1. Les anciennes associations sont conservées.
3. sql/03_cartes.sql vérifie chaque sens puis remplace irl32_v_carte. Attendre ecarts = 0 puis 1 | 212 | M | F | MF | 430 | 282 | 597. Les trois effectifs doivent correspondre à ceux du 01.
4. Dans le dossier privé tqg-prive hors Web, remplacer seulement les cinq fichiers fournis sous ftp/tqg-prive. Transférer modele35.php, modele37.php, modele38a.php, diagnostic011.php et socle011.php. Ne pas remplacer le dossier entier. Aucun média ou fichier public à transférer. Recharger 035 et 039 avec Ctrl+F5. Attendre Diagnostic 13/13, 9 tables et 2 vues attendues. Les anciens objets existent encore. Sans enregistrer, vérifier la fiche du siphon, sa voix, son favori, les deux fuites, les deux clés, la lecture d’une étape, le Studio et la Galerie. Vérifier les genres sur les fiches existantes et la sélection obligatoire en création, puis annuler.
5. Une fois la recette validée, dans une copie de 04_retrait.sql changer uniquement SET @ftp59=0 en SET @ftp59=1. Exécuter une fois. Le script contrôle à nouveau les associations, réapplique la vue des cartes puis retire irl32_v_genres et irl32_sens_genre. Ne pas modifier les fiches entre 02 et 04.
6. 05_final.sql doit restituer les mêmes effectifs que le 03 et 9 tables et 2 vues irl32 (irl32_v_carte et irl32_v_exemple). Refaire les vérifications du point 4. Après le 13/13, reprendre les écritures.

Les DDL ne sont pas annulables par ROLLBACK. En cas d’interruption conserver les écritures suspendues et relever les erreurs et la structure effective. Pour revenir à 058 restaurer ensemble la base 058 dans un schéma propre, ses vues et les cinq fichiers PHP sauvegardés. Vérifier le diagnostic 10 tables et 3 vues avant reprise.

## Tests hors production

Dans php059, php tests/test.php (PDO SQLite et fichiers témoins temporaires) et php tests/diagnostic.php. python tests/lab.py produit le SQL d’initialisation pour une instance jetable MySQL 8.4.13 hors réseau, via --init-file. Vérifier la création finale de lab59.recette_terminee sans erreur. Les comptes M, F et MF du laboratoire sont fictifs. Essais de fiche sans genre, code invalide, comparaison des 282 cartes avec les mêmes identifiants et réponses, retrait verrouillé, divergence volontaire, retrait réussi et refus de l’omission. Aucun test physique du micro ni accès à la production.
