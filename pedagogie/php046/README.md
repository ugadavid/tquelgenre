# TQG-PED-046 · Galerie par carte

Bibliothèque > Groupe > Collection > Étape > Carte

Sur 045 terminée, 043 suspendue après son 02. Ne jamais reprendre le transfert 043. Retirer ses éventuels scripts de reprise du serveur (admin/reprise43.html, api/v1/reprise43.php et le script privé reprise43.php). Ne pas supprimer les dossiers de médias.

Une carte explicite correspond à irl32_usage. Elle porte une seule clé image_id facultative. Une illustration peut servir à plusieurs cartes. La Galerie gère fichier (64), texte_alt (100) et credit (126). L’image propre à l’usage a priorité lors de la migration. En son absence la carte reçoit la référence du sens une fois pour toutes. Un nom de fichier correspond à une seule ligne, y compris si plusieurs sens le partagent. Les anciennes références de sens inutilisées restent consultables. Aucun binaire en base. Aucun déplacement de fichiers existants. Le préfixe logique images/ correspond au dossier privé images33/. Les nouveaux fichiers suivent par exemple s/i/p/siphon-147.webp. Ni changement du modèle sonore, ni migration des prises. Le Studio conserve son API et son stockage.

## Installation accompagnée

Sauvegarder intégralement SQL avec vues et FTP privé et public. Suspendre les éditions jusqu’à la fin du 05. Conserver les vérifications de clés étrangères. Dans phpMyAdmin choisir la base applicative. Chaque script se lance séparément, une fois, dans l’ordre. Le dépôt générique suppose la base sélectionnée. Arrêt à la première erreur ou différence. Les DDL sont validés séparément. Ne pas relancer une migration partielle. Revenir si nécessaire à la sauvegarde SQL et FTP de la même date.

1. 01_controle.sql en lecture seule. Exiger la bonne base, pret 1, anomalies et conflits 0. Noter le nombre d’images distinctes et les deux compteurs (282 et 282 sur la référence 045).
2. 02_images.sql crée le catalogue et rattache les cartes. Vérifier pret 1 et le même nombre d’images.
3. 03_verifier.sql exige pret 1, zéro écart et zéro perte. Contrôler les deux fichiers de fuite (13.06-01B.webp pour la plomberie, 17.09-04G.webp pour le garage).
4. 04_vue.sql remplace la vue. Exiger les mêmes résultats, cartes et sélections comprises. Fusionner ensuite les deux répertoires de ftp/ avec leurs homologues sur OVH. Conserver les autres fichiers dont stockage38a.php, definitions35.json et la configuration en place. Ne jamais exposer tqg-prive. images33 doit être accessible en lecture et en écriture au PHP.
5. Recharger 035 et 039 sans cache. Galerie → Vérifier les fichiers doit retrouver le total du 01 et zéro fichier absent ou illisible. Contrôler les vignettes dans les deux étapes de fuite, la fiche du siphon et le diagnostic 13/13, 18 tables, 8 vues. Aucune édition à ce stade.
6. Seulement après validation, 05_retrait.sql supprime les anciennes colonnes image des usages et des sens, y compris l’index image de la préparation 043. Vérifier retrait 1, les cartes et le diagnostic. Les champs audio et l’index audio restent intacts. Les contrôles 01 à 04 ne sont plus applicables.

## Utilisation

Ouvrir Galerie depuis le menu ou la rubrique Galerie d’une fiche. Choisir la carte par mot, collection, étape ou numéro. Les filtres de cartes avec et sans image sont séparés du filtre des illustrations inutilisées. Choisir la vignette et confirmer le rattachement. Le remplacement ne change que cette carte. Détacher une image rend la carte non jouable. Les corrections de texte alternatif et de crédit concernent toutes les cartes qui partagent l’image. Enregistrer avant de changer de sélection. Une suppression confirmée et réservée aux images inutilisées retire la ligne puis le fichier privé. Si le retrait physique échoue, son chemin est signalé.

Import PNG, WebP ou JPEG jusqu’à 6 Mo et 16 mégapixels. Les ZIP TQG et les copies depuis les archives rejoignent la Galerie sans affectation automatique. Le ZIP progresse image par image. En cas d’arrêt, vérifier les imports déjà validés avant de reprendre. Les références existantes sont dédoublonnées par chemin à la migration. Deux imports volontaires du même contenu créent deux fichiers.

## Tests hors production

Sur une base jetable 045 avec préparation 043, table tests(ok INT NOT NULL CHECK(ok=1)), sens 1 et usage 1 de l’étape 1 du parcours 1 avec exemple jouable, exécuter tests/fixture.sql, les cinq scripts génériques puis tests/assert.sql. Le test modifie uniquement cette base de recette. Ne jamais utiliser les fixtures sur OVH. Tests applicatifs séparés avec php tests/test.php (PDO SQLite) et node tests/ui.cjs (DOM simulé). Vérifier sur l’hébergement les permissions, la session, l’affichage et les imports réels.
