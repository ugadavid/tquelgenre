# TQG-PED-039 · Studio

## Installation depuis la 038a opérationnelle

1. Sauvegarder admin/index.html. Fusionner public/admin/039/ avec admin/039/ à la racine du site. Garder la 038a installée, y compris son API et ses fichiers privés. Aucun SQL, PHP ou fichier privé à transférer.
2. Ouvrir /admin/039/#sense/37 dans Chrome ou Edge en HTTPS et actualiser avec Ctrl + F5. Vérifier F1 → Version (interface 039, API 038a), le favori du siphon et la lecture de la prise existante.
3. Après la recette, copier bascule/admin/index.html dans admin/index.html. Pour revenir à l’interface précédente, remettre l’index sauvegardé. Les versions et suppressions sont partagées entre les deux interfaces.

## Calibration et première prise

Sélectionner le micro, lancer Calibrer puis démarrer les trois mesures. Garder le silence trois secondes, lire naturellement, puis recommencer avec énergie. Pour les deux lectures, cliquer sur Arrêter après la phrase. L’assistant évalue le signal, sans reconnaissance du texte. Comparer les deux écoutes à volume modéré. Valider pour enregistrer le profil local. Une annulation laisse le précédent profil intact.

Au retour, Test rapide compare le niveau à la référence et signale un écart supérieur à 4 dB. Recharger réapplique les paramètres du micro. Oublier réinitialise le profil actif sans supprimer les sauvegardes des versions antérieures.

Enregistrer ou importer un WAV de 6 Mo et 60 secondes maximum. Le micro s’arrête automatiquement après 55 secondes. L’original importé conserve ses octets. L’optimisation travaille sur une copie mono à 48 kHz. Les modifications de niveau et de silences sont appliquées à la validation du champ, avant le dépôt. Les deux graphiques utilisent la même échelle d’amplitude. Le gain après capture ne répare pas une saturation. Lectures, calibration et comparaison restent locales.

## Conservation et ZI

- Original et optimisé envoie successivement les deux versions. Si le transfert est interrompu, contrôler la bibliothèque avant de réessayer. Les contenus identiques de la même cible sont dédupliqués.
- Original uniquement garde le fichier source.
- Optimisé uniquement demande confirmation puis envoie le rendu.
- Original vérifié sur ZI et optimisé sur OVH écrit puis relit le WAV et sa fiche JSON dans le dossier choisi avant l’envoi du rendu. Une erreur de vérification interrompt le dépôt.

Sur une version WAV déjà déposée, Archiver sur ZI copie et vérifie la version choisie. Pour archiver le brut, choisir explicitement sa carte. Une version différente doit être retenue sur la même cible pour que le retrait soit proposé. Après confirmation, l’application vérifie une seconde fois la copie locale avant de demander la suppression. Les références partagées sur OVH restent protégées par le service 038a. Les prises déjà retenues peuvent être copiées, jamais supprimées directement.

Mes archives ZI retrouve les fichiers 039 par fiche et cible dans le dossier choisi pour la séance. Conserver les fichiers JSON avec les WAV. Le bouton de lecture manuelle accepte aussi les anciens WAV. L’autorisation du dossier dépend du navigateur. Les essais sur ZI nécessitent Chrome ou Edge sur ordinateur.

Les fichiers OVH restent hors de la racine web. Aucun média n’est ajouté dans MySQL. Voir [l’inventaire permanent](../INVENTAIRE-COULISSES.md) et les limites de recette.
