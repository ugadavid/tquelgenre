# TQG-PED-051a · Correctif SQL

Remplace les quatre scripts SQL de 051. Dans le dépôt, remplacer BASE_TQG par la base cible. Le ZIP privé est prêt à importer. Les noms de tables et de vues sont qualifiés dans chaque instruction. Aucun changement FTP par rapport à 051.

1. Après sauvegarde complète, fermer les Coulisses et garder les contrôles de clés actifs. Exécuter uniquement 01_controle.sql. SHOW CREATE TABLE permet de vérifier visuellement que usage_id référence irl32_carte(id). La dernière ligne doit donner 1 | 1 | 597 | 0 | 430 | 282 | 282. Le premier chiffre contrôle les effectifs et les liens de données. Le deuxième indique si le contrôle des clés est actif. Aucun des deux ne certifie la déclaration de la contrainte.
2. Seulement après validation de la clé et des chiffres, lancer 02_renommer.sql une fois puis 03_vues.sql immédiatement si succès. Arrêter à la première erreur. Les DDL sont indépendants.
3. Exécuter 04_verifier.sql. Même bilan et même contrainte avec carte_id. Vérifier également la clé primaire (carte_id, rang).
4. Copier les deux PHP de ftp/tqg-prive dans le privé puis app.js et index.html dans chaque dossier public 035 et 039 correspondant. Recharger avec Ctrl+F5. Vérifier Diagnostic 13/13, la fiche du siphon et ses exemples. Si restauration nécessaire, restaurer ensemble la base dans un schéma propre et les six fichiers sauvegardés.
