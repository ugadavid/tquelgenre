# TQG-PED-050 · Les 77 fiches à relire

Bibliothèque > Groupe > Collection > Étape > Carte

Correctif incrémental après 049, sur MySQL 8.4. Le dépôt utilise la base courante. Le ZIP privé sélectionne la base OVH dans chaque fichier. Exécuter un fichier entier à la fois, dans l’ordre, clés étrangères actives. Arrêter au premier écart. Aucune intervention sur les fichiers médias.

1. Export SQL complet avec vues, structure et données. Sauvegarder les fichiers FTP remplacés. Suspendre les écritures jusqu’à la fin. Exécuter 01_controle.sql en lecture seule. Examiner les 77 correspondances, notamment la précision d’origine face à la définition proposée. Le dernier résultat doit être 1 | 77 | 148 | 597 | 282 | 282. Ne pas poursuivre si une nuance doit être conservée autrement. La précision d’origine reste dans la sauvegarde uniquement après retrait.
2. 02_fiches.sql convertit dans une transaction. Résultat attendu 1 | 210 | 212 | 0. Une seule graphie « clé », deux sens. Les fiches ajoutées sont à relire, sans note, favori ni son. Les 148 cartes gardent identifiant, rang, étape et exemples. Elles attendent leurs illustrations. Ne pas réexécuter la conversion.
3. Fermer les Coulisses. 03_carte.sql doit rendre renommage = 1. La table devient irl32_carte, sens_id obligatoire. Les vues sont temporairement indisponibles. Le nom usage_id reste dans irl32_exemple et les résultats des vues pour compatibilité. La clé étrangère suit le renommage.
4. Immédiatement après, 04_vues.sql doit rendre 430 | 282 | 282 | 597. Les vues des exemples et cartes sont adaptées. La vue de priorité disparaît.
5. Fusionner le contenu de ftp/tqg-prive dans le répertoire privé correspondant puis ftp/tqgirl/admin dans le dossier public admin, en conservant les chemins 035 et 039. Ne supprimer aucun dossier. Recharger avec Ctrl+F5. Contrôler Diagnostic 13/13, socle 16 tables et 7 vues, puis À relire (77 nouvelles fiches en plus de celles déjà cochées), les deux clés, la voix du siphon et la Galerie. Ne rien modifier avant 05.
6. Seulement après validation, 05_retrait.sql supprime irl32_besoin_genre et irl32_besoin ensemble. Attendu 1 | 430 | 282 | 282. Actualiser Diagnostic. La 035 conserve l’édition des collections et l’ajout par sens. Les anciens liens #needs ouvrent le dictionnaire. Le fichier privé definitions35.json est désormais inutilisé par cet éditeur.

Les DDL sont distincts et ne s’annulent pas ensemble. En cas d’interruption, conserver l’erreur et vérifier le dernier état avant toute reprise. Pour revenir à 049, restaurer ensemble la sauvegarde SQL complète dans un schéma propre et les fichiers FTP précédents.

## Recette locale

MySQL 8.4.13, socle synthétique 049 de la recette précédente (un sens et trois cartes), puis tests/fixture.sql, les cinq scripts sans modification et tests/assert.sql avec tests(ok INT NOT NULL CHECK(ok=1)). La préparation des identifiants dans la fixture est réservée à cette base jetable. Les 77 propositions sont issues de definitions35.json. Vérifications de la clé étrangère des exemples, des 148 liens, des deux sens de clé et du retrait. PHP avec PDO SQLite via php tests/test.php, puis node tests/ui.cjs pour le filtre sur DOM simulé. Aucun essai en production.
