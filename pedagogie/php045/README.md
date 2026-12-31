# TQG-PED-045 · Graphie 40 et transcription 64

Bibliothèque > Groupe > Collection > Étape > Carte

Après 044 appliquée, avec la 043 suspendue après son 02. Ne pas déployer le reste de la 043. Aucune modification du stockage des images ni des sons. La transcription facultative appartient à la graphie, donc sa correction ou son effacement concerne tous les sens associés. La forme reste sensible aux accents. La vue conserve la priorité aux illustrations contextuelles et son alias audio_ref vide pour compatibilité. Le Studio reste sur irl38a_media.

1. Exécuter uniquement sql/01_controle.sql. Arrêter si pluriel_restant, sons ou conflits non nuls, forme ou besoin au-delà de 40 ou transcription au-delà de 64. Noter les effectifs. Un pluriel restant impose de terminer la 044 avant la suite.
2. Sauvegarder la base complète avec ses vues et les fichiers FTP concernés. Suspendre les éditions. Garder les clés étrangères actives. Exécuter 02 puis 03. Exiger pertes = 0, tailles et effectifs conformes. Les DDL sont validés séparément. Arrêter à la première erreur.
3. Fusionner le contenu de ftp/ dans les deux racines sans effacer les autres fichiers. Recharger 035 et 039 sans cache. Vérifier le diagnostic, le siphon et les transcriptions en lecture. Le diagnostic attend 17 tables du socle et 8 vues même si la table historique existe encore.
4. Si le retrait est souhaité, seulement après validation, sans avoir modifié les fiches et avec sauvegarde, lancer 04_retrait_optionnel.sql. Il vérifie encore le contenu des anciennes lignes avant suppression de la FK, de la colonne et de la table. Ne pas relancer 03 après ce retrait. Vérifier le diagnostic et tester alors une correction de transcription sur une fiche puis son rétablissement. En cas de retour arrière, restaurer ensemble base et FTP de la même sauvegarde.

Tests locaux sur schéma de recette MySQL 8.4.13 après 044, avec une graphie après-midi 1, sens 1 à double genre et table tests(ok INT NOT NULL CHECK(ok=1)). Charger tests/fixture.sql, scripts SQL en ordre, tests/assert.sql. PHP 8.4 avec PDO SQLite via php tests/test.php. Syntaxe JS via node --check. Aucun fichier de test à installer sur OVH.
