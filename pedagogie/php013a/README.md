# TQG-PED-013a · Récupérer et déposer une prise

Correctif pour 013 installée. Une réponse HTTP 403 non reconnue lors du dépôt ne permet pas de conclure que le serveur a perdu la prise ni de déterminer quel composant a refusé la requête.

## Avant toute actualisation

**Dans le lecteur de la prise locale, cliquer sur Télécharger le WAV.** Vérifier que le fichier est présent et lisible. Garder l’onglet et ne pas recommencer l’enregistrement avant cette copie. Noter le texte exact et le débit, par exemple 07A · mot · naturel · siphon.

## Transfert FTP

Sauvegarder les trois fichiers homonymes de 013. Remplacer dans cet ordre, en laissant les autres fichiers intacts.

1. tqg-prive/voix.php à côté de config.php, hors du web. Ne pas remplacer le dossier voix.
2. public/api/v1/studio.php dans api/v1/.
3. public/admin/coulisses13.js dans admin/. Le nom du script reste inchangé.

Aucune modification de la configuration, des données existantes, du schéma ou des protections du serveur.

## Récupération

Après sauvegarde du WAV, ouvrir /admin/ dans un nouvel onglet et actualiser avec Ctrl + F5. Vérifier TQG-PED-013a dans F1 → Version après connexion. L’écran de connexion reste celui de 013.

Dans Studio, sélectionner le débit et la ligne de texte exacte. Appuyer sur Actualiser et contrôler les prises existantes. Si la prise voulue est déjà là, l’écouter. Sinon utiliser Importer un WAV, choisir la copie, écouter puis cliquer sur Déposer dans ma bibliothèque. Attendre la confirmation et la référence. Vérifier la réécoute après rechargement. Retenir la prise si elle convient.

## Diagnostic

Le client dépose le WAV sous le champ prise d’un formulaire multipart/form-data. Le navigateur définit la frontière des parties. Le serveur conserve la prise en charge du flux brut de 013, les contrôles d’origine, de session, de format, de taille et d’intégrité. Le nom de fichier du navigateur ne sert jamais de chemin. Les WAV natifs du Studio sont réimportés sans changement d’octets, ce qui conserve la détection des doublons.

Un WAV de 45 secondes à 48 kHz occupe 4 320 044 octets. Vérifier si nécessaire file_uploads, upload_max_filesize, post_max_size avec la marge du formulaire et les droits du répertoire temporaire PHP. Un refus de taille est signalé séparément lorsqu’il est identifiable.

En cas d’échec, conserver le WAV et copier le message complet de 013a avec l’heure UTC, le type de réponse et la référence éventuelle. Si une référence PHP existe, chercher son identifiant dans tqg-prive/var/AAAA-MM.log. Sans référence PHP, comparer l’heure aux journaux HTTP de l’hébergement. Une absence de référence seule ne localise pas le refus. Ne jamais transmettre de clé, cookie ou fichier de configuration.

## Vérification locale

JavaScript du correctif avec FormData et PHP 8.4.29, session 010 de test et SQLite adaptée. Import d’un signal synthétique de 1,89 seconde à 48 kHz, dépôt multipart, second dépôt reconnu, réécoute identique sur 181 484 octets. Refus d’origine incorrecte, accès sans session, WAV brut invalide, choix concurrent, réponse HTML 403 simulée avec conservation du brouillon. La cause du refus de production reste à confirmer sur le site après transfert.
