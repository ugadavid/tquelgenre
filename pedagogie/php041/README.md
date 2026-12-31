# TQG-PED-041 · Identifiants numériques du socle 040

Périmètre limité aux huit clés primaires id INT déjà existantes. Aucune renumérotation. Les relations à clé composée et les médias restent inchangés. Le PHP 035 est partagé par les éditeurs 035 et 039.

1. Sélectionner la base TQG. Exécuter uniquement 01 et relever les huit lignes. Stop si non_positifs > 0, si maxi approche 2147483647 ou en cas de structure différente. Une marge faible demande une décision sur la capacité avant l’intervention. Pour une table vide mini et maxi sont NULL.
2. Après validation, sauvegarder structure ET données et le fichier privé modele35.php. Suspendre les écritures. En session dédiée, exécuter 02 en entier. Les contrôles FK sont désactivés dans cette session pendant les huit ALTER puis réactivés. Aucune écriture de données pendant cette fenêtre. Les ALTER sont indépendants et ne sont pas annulables par ROLLBACK. En cas d’erreur réactiver immédiatement SET SESSION foreign_key_checks=1 dans la même session ou la fermer, conserver le PHP précédent et contrôler le résultat avant reprise. Réactiver les contrôles ne revalide pas les données.
3. Exécuter 03. Vérifier huit lignes int PRI auto_increment, FK actives et les mêmes relations qu’avant. Rejouer 01 et comparer les effectifs et bornes. Garder les écritures suspendues en cas d’écart.
4. Remplacer uniquement tqg-prive/modele35.php par celui de ftp. Tester diagnostic 13/13, création d’une collection, étape, ajout et duplication. Vérifier les exemples après rechargement. Reprendre ensuite les écritures. Retour temporaire possible au PHP sauvegardé qui fournit des ID explicites. Une restauration complète nécessite la sauvegarde et la prise en compte des éventuelles écritures intervenues.

Essais locaux sur MySQL 8.4.13 avec structure 040 et données fictives, dont une graphie numérotée 2100000000. Essais PHP 8.4 séparés sur SQLite en mémoire via php tests/test.php. Aucun déploiement OVH.
