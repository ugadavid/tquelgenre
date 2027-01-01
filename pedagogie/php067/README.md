# TQG-PED-067 · Médias actifs des Coulisses

Correctif de la 066. Aucun SQL. Les anciennes archives OVH disparaissent de la Galerie, du Studio et du contrôle. L'API répond 410 aux anciennes demandes d'archives après authentification. La sauvegarde des prises sur ZI, les imports locaux WAV, images et ZIP ainsi que les optimisations restent disponibles.

## Sauvegarde hors site

Conserver TQG-Archives-ZI.zip sur Zenith Ice, hors de la racine du site. Il contient les 149 PNG, 7 WAV et catalogue011.json du ZIP de production du 1er janvier à midi. Les 156 empreintes SHA-256 concordent avec ce catalogue. Si les dossiers OVH ont évolué depuis, sauvegarder aussi les différences avant déplacement. Aucun original n’est inclus dans le correctif FTP.

## Déploiement OVH

1. Sauvegarder les neuf fichiers remplacés et conserver les anciens médias. Fermer les onglets des Coulisses.
2. Transférer tqg-prive/coulisses/audio.php puis api.php, ensuite tqg-prive/diagnostic011.php. Ne pas déplacer images33, sons, socle011.php ou var.
3. Transférer tqgirl/api/v1/index.php, les trois JS sous tqgirl/admin/js et les deux fichiers sous tqgirl/admin/diagnostic. Ne pas remplacer les dossiers entiers.
4. Ctrl+F5 sur l’administration et le diagnostic. Attendu sur la base de référence, 13/13, 144 illustrations, 1 enregistrement, 0 anomalie. Vérifier les deux fuites, le son du siphon et la sauvegarde ZI. La Galerie et le Studio ne doivent plus proposer la reprise du catalogue OVH.
5. Seulement après validation et sauvegarde locale, déplacer hors de tqg-prive vers tqg-retraite/archives-avant-067 les quatre éléments images/, voix/, catalogue011.json et archives011.php. Refaire le contrôle. Pour revenir à la 066, restaurer ces quatre éléments avant les neuf fichiers sauvegardés.

## Portée

Le diagnostic lit chaque référence des tables irl32_image et irl32_audio, y compris les médias sans carte. Il vérifie chemins et lisibilité, identification du format d’image, longueur déclarée WebP et format WAV PCM mono du Studio. Il détecte aussi les références de cartes et de sens pointant sur des identifiants absents. Il ne parcourt pas les fichiers sans référence, ne décode pas les pixels intégralement et ne compare pas les contenus actifs à des empreintes historiques.

Tests sur une copie de travail avec les fichiers de la 065 et de la 066 complétés par la 067. PHP 8.4 avec résultats SQL simulés et les 145 vrais fichiers de l’export dans tests/diagnostic.php. Chromium avec les API simulées comme en 066, via tests/recette.cjs avec les fichiers de la 066 complétés par les JS du correctif, son dossier compatibilite et la variable MEDIA pointant vers le dossier de duo.webp. Validation OVH à faire.
