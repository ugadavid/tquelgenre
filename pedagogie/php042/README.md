# TQG-PED-042 · Exemples écrits

**Bibliothèque > Groupe > Collection > Étape > Carte**

Vocabulaire permanent de TQuel Genre, à reprendre dans toutes les missions.
Un groupe facultatif rassemble des collections sur un seul niveau. Le joueur choisit librement une étape et peut la rejouer. Le Jardin donne un autre accès aux mêmes sens. Les anciens noms SQL restent internes.
Le genre dépend exclusivement du sens (irl32_sens_genre). Après réponse, le joueur lit lui-même la phrase. La cible sonore pédagogique est l’article avec le nom. Aucun fichier ni enregistrement média modifié ici.

## Installation après 041 et renumérotation
1. Sauvegarder la base complète, vues comprises, et les six fichiers remplacés. Suspendre les éditions. Sélectionner la base TQG dans phpMyAdmin. Exécuter sql/01_avant.sql. Vérifier la base, conserver les compteurs. Arrêter si trop_longs dépasse zéro. Les annotations seront perdues.
2. Transférer le contenu de ftp en respectant les deux racines existantes. Remplacer les fichiers seuls, sans effacer les dossiers. Ne pas publier sql ou tests.
3. Exécuter sql/02_migration.sql une seule fois dans la même base. Laisser les clés étrangères actives. Les DDL sont validés séparément. En cas d’erreur arrêter et contrôler les vues avant toute reprise. Le mode strict empêche une réduction silencieuse.
4. Exécuter sql/03_apres.sql. Vérifier usage_id et rang en clé primaire, phrase varchar(150) NOT NULL, effectif et longueur maximum inchangés. Les cartes et sélections peuvent augmenter pour les doubles genres libérés. Recharger 035 et 039 sans cache, vérifier le diagnostic 13/13, la correction et le test du siphon.
5. Retour arrière au besoin sur base isolée depuis la sauvegarde, puis restaurer les fichiers et la base ensemble avant reprise.

## Tests
PHP 8.4 avec PDO SQLite via php tests/test.php. Syntaxe JS via node --check sur les deux app.js.
MySQL 8.4 sur schéma de test vide avec les vues avant migration et un sens 1 de graphie 1 sans genre. Charger tests/double.sql, les trois scripts SQL puis tests/check.sql avec une table de contrôle tests(ok INT NOT NULL CHECK(ok=1)). Ne jamais charger les tests en production.
