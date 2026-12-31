# TQG-PED-054 · Titres de 64 caractères

Après 053. Groupe, collection et étape partagent la limite de 64 caractères. Le groupe est déjà conforme. Le script ne renomme aucun titre. Les limites des exemples, des règles et des fiches restent inchangées.

## Déploiement OVH

Sauvegarder la base complète avec ses vues et les trois fichiers remplacés. Fermer les Coulisses et suspendre les écritures. Garder les contrôles de clés actifs. Le dépôt utilise BASE_TQG à remplacer par le nom de la base. Le ZIP privé contient déjà les noms qualifiés.

1. Exécuter 01_controle.sql en lecture seule. Attendu après correction de la 2010, dans l’ordre du résultat, 1 | 1 | 12 | 305 | 62 | 59 | 40 | 0. Si pret vaut 0 ou si les chiffres diffèrent, examiner les données avant de poursuivre.
2. Exécuter 02_titres.sql. Le script refait le contrôle avant les deux ALTER et active le mode strict pour la session pendant la modification. En cas d’erreur ou de operation_bloquee, arrêter. Les deux ALTER sont indépendants. Le résultat pret confirme les conditions initiales uniquement.
3. Exécuter 03_verifier.sql. Vérifier les trois résultats SHOW COLUMNS, chacun doit indiquer varchar(64) et Null = NO. Le bilan doit être identique au 01. Si le 02 a été interrompu, utiliser ce contrôle pour identifier la structure réelle avant toute reprise.
4. Remplacer ftp/tqg-prive/modele35.php dans le privé puis app.js et index.html dans tqgirl/admin/035. Aucune modification du répertoire 039. Recharger la 035 avec Ctrl+F5. En cas de retour complet, restaurer ensemble la base dans un schéma propre et les fichiers sauvegardés.
5. Contrôler Diagnostic 13/13 et vérifier la 2010 et le groupe Les artisans. Ouvrir Dupliquer sur la collection 109. Son titre de 62 caractères avec le préfixe de copie doit afficher 70 / 64. Vérifier que le formulaire bloque la validation puis raccourcir la proposition et fermer sans enregistrer.

## Recette locale

Sur le socle synthétique MySQL 8.4.13 après les tests 053, charger tests/fixture.sql et lancer 02 seul. Vérifier le blocage à 65 caractères. Remplacer ce titre par 64 caractères et mettre une étape à 64. Copier les tables collection et etape dans avant54c et avant54e. Jouer les trois scripts qualifiés et tests/assert.sql dans la base de recette contenant tests(ok INT NOT NULL CHECK(ok=1)). Les contrôles du catalogue sont réservés au laboratoire. Les titres sont comparés octet par octet. PHP avec PDO SQLite via php tests/test.php et DOM simulé via node tests/ui.cjs. Les neuf opérations de création, modification et duplication couvrent les accents et les caractères hors du plan multilingue de base.
