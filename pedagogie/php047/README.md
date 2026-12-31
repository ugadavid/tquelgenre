# TQG-PED-047 · Le Studio par sens

Bibliothèque > Groupe > Collection > Étape > Carte

Mise à jour incrémentale après 046 terminée. Ne pas reprendre la 043. Aucune intervention sur les images, le pluriel ou les archives historiques. Cette migration est réservée à une ancienne table irl38a_media vide et à une colonne irl32_sens.audio entièrement NULL. Aucune ancienne prise ne sera importée automatiquement.

## Installation

1. Sauvegarder la base complète avec ses vues et le FTP privé et public. Fermer les onglets d’édition, suspendre les écritures, garder les clés étrangères actives. Dans phpMyAdmin sélectionner la base applicative. Lancer chaque fichier séparément. Toujours arrêter à la première erreur ou différence. Les scripts du dépôt sont génériques.
2. Exécuter uniquement sql/01_controle.sql. Vérifier la base, pret = 1, anciens_medias = 0 et anciennes_refs = 0. Noter les effectifs de graphies, sens, genres, images, cartes et sélections. Si une ancienne référence existe, la préserver et arrêter ici.
3. Exécuter 02_audio.sql une fois. Vérifier pret = 1 et les mêmes effectifs. Lancer ensuite 03_verifier.sql qui remplace la vue puis vérifie la liaison. Exiger pret = 1, les deux zéros et tous les effectifs inchangés. Les scripts DDL ne sont pas transactionnels. Ne pas relancer après une erreur partielle.
4. Fusionner le contenu de ftp/tqg-prive/ avec la racine privée et ftp/tqgirl/ avec la racine publique. Conserver les autres fichiers dont galerie46.php, galerie46.js, les archives et la configuration. Le PHP doit pouvoir écrire dans le dossier privé var et créer sons dans la racine privée (ou créer soi-même sons avec les mêmes droits que images33). Ne rien déplacer depuis voix ou medias38a.
5. Recharger 035 et 039 sans cache. Vérifier le diagnostic 13/13, 18 tables du socle, 8 vues et 282 cartes sur la référence 046. L’ancienne table reste en dehors du socle jusqu’au 04. Vérifier les 144 illustrations dans la Galerie. Dans le Studio, ouvrir le siphon, tester la calibration, enregistrer « un siphon », comparer les deux rendus et valider sur OVH. Recharger, contrôler le filtre Avec son, écouter sur la fiche, tester la carte et vérifier que le lecteur est caché avant la réponse. Tester la copie ZI sur Chrome ou Edge. Contrôler le compteur Enregistrements audio du diagnostic. Ne pas utiliser une ancienne version des Coulisses en parallèle.
6. Si tout est validé, sauvegarder à nouveau la base et les dossiers, puis exécuter 04_retrait.sql une seule fois. Il vérifie encore les anciennes données, retire uq_audio43 et audio, puis irl38a_media. Exiger retrait = 1 et les effectifs cartes et sélections inchangés. Refaire le diagnostic et écouter le son après rechargement. Ne plus exécuter les scripts 01 à 04. En cas d’incident, restaurer ensemble base et FTP de la même sauvegarde. Aucun nettoyage de fichiers historiques par cette mission.

## Règles

irl32_audio contient uniquement id INT AUTO_INCREMENT et fichier VARCHAR(64) unique obligatoire. irl32_sens.audio_id est une FK facultative avec suppression restreinte. Le lecteur privé passe par la session des Coulisses. Le fichier est rangé par exemple dans sons/s/i/p/siphon-1.wav. La vue conserve audio_ref et les cartes sans son restent jouables.

Une seule lecture du nom avec son article. Pour après-midi, choisir un article admis. Le Studio propose le partage explicite avec les autres sens de même graphie et de mêmes genres, par exemple les deux souris. Les deux voiles ont des genres différents. Le partage est facultatif. Un remplacement confirmé actualise tous les sens liés. Détacher conserve le WAV tant qu’il reste un lien. Le dernier retrait efface le fichier. Sauvegarder au préalable sur ZI. Avant de changer le genre ou la graphie d’une fiche sonorisée, détacher le son. 

Le Studio conserve le filtre de présence, le micro, la calibration, l’optimisation et la comparaison. Il envoie un WAV mono PCM 16 bits, sans optimisation ou optimisé, jusqu’à 60 secondes et 6 Mo. En mode ZI, il vérifie la copie locale du brut avant de transmettre le rendu. Le mode historique à deux dépôts devient optimisé seul. Une nouvelle prise est écrite et relue avant la bascule SQL. L’ancien fichier est retiré après validation de la transaction. Un échec de suppression physique est signalé avec son chemin. Une interruption entre disque et base peut laisser un fichier isolé.

## Recette hors production

Dans une base jetable issue de la recette 046 avec tests(ok INT NOT NULL CHECK(ok=1)), sens 1 à double genre et trois cartes, lancer tests/fixture.sql, 01, 02, 03, tests/bloquer.sql, 04 (refus attendu), tests/verifier_blocage.sql, 04, tests/assert.sql. Ne jamais envoyer les fichiers tests sur OVH. Tests applicatifs avec php tests/audio.php (PDO SQLite et fichiers temporaires) et node tests/ui.cjs (DOM et ZI simulés). Matériel, permissions et session réelle à vérifier sur place.
