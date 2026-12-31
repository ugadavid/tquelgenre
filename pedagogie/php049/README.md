# TQG-PED-049 · Fiche et relecture

Mise à jour incrémentale après 048. La table irl32_sens conserve id, graphie_id, definition, favori, relecture, note et audio_id. Définition obligatoire de 150 caractères maximum, unique par graphie selon utf8mb4_0900_ai_ci. Le nouvel index unique couvre également graphie_id. Retrait de l’ancien index simple après contrôle de sa structure. Les colonnes de graphie et les médias restent inchangés.

## Déploiement OVH

1. Sauvegarder la base avec ses vues et le FTP. Fermer les onglets des Coulisses, suspendre les écritures jusqu’au déploiement complet. Conserver les clés étrangères actives. Sélectionner la base applicative dans phpMyAdmin. Les scripts du dépôt sont génériques.
2. Exécuter uniquement sql/01_controle.sql. Vérifier la base, pret = 1, sens = 135, differences_exactes = 0, definitions_invalides = 0, statuts = 0, notes_longues = 0 et index_ok = 1. Une différence de casse, d’accent ou d’espace bloque la suppression. Aucun statut renseigné ne sera converti automatiquement. Arrêter en cas de différence.
3. Préparer les deux répertoires FTP. Lancer sql/02_sens.sql une seule fois. Le contrôle est répété avant un seul ALTER TABLE. Exiger migration = 1. Arrêter en cas d’erreur. Le DDL est validé indépendamment du transfert FTP. Les anciennes interfaces sont incompatibles avec la nouvelle structure.
4. Lancer sql/03_verifier.sql. Vérifier sept colonnes, l’unicité, les deux clés étrangères et les compteurs. Sur la référence 048, 135 sens, un favori, zéro relecture et zéro note, un sens sonorisé, un son, 144 images, 282 cartes et 282 sélections.
5. Fusionner les contenus de ftp/tqg-prive et ftp/tqgirl avec leurs répertoires respectifs. Conserver tous les autres fichiers. Recharger 035 et 039 sans cache. En cas de retour arrière restaurer base et FTP de la même sauvegarde.
6. Contrôler le diagnostic 13/13. Ouvrir le siphon, activer À relire, écrire une note et enregistrer. Recharger et retrouver la fiche dans À relire. Décocher, enregistrer et vérifier après rechargement la conservation de la note, du favori et du WAV. Effacer la note de test et enregistrer. Contrôler la définition unique dans la 035 et le Studio.

## Recette isolée

Sur la base de test 048 avec tests(ok INT NOT NULL CHECK(ok=1)), sens 1 sonorisé et trois cartes, lancer tests/fixture.sql, tests/ecart.sql, sql/02_sens.sql (blocage attendu), tests/blocage.sql, puis les scripts SQL 01 à 03 et tests/assert.sql. Les fichiers de test modifient les données de recette. Ne jamais les installer sur OVH. Tests applicatifs séparés avec php tests/test.php (PDO SQLite) et node tests/ui.cjs (DOM simulé).
