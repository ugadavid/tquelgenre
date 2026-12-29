# TQG-PED-014 · Un profil pour chaque micro

Mise à jour FTP des Coulisses 013a. Bibliothèque privée, sans publication. Aucun SQL à lancer. La configuration, le dossier voix, les protections et les scripts précédents restent en place.

## Installation

Télécharger les prises locales en attente et sauvegarder le fichier admin/index.html actuel. Copier les fichiers individuellement, sans synchronisation destructive.

1. Placer tqg-prive/voix14.php à côté de voix.php et config.php, hors du dossier public.
2. Placer public/api/v1/studio14.php dans api/v1/ du site.
3. Placer ouvrir14.js, micro14.js et coulisses14.js de public/admin/ dans admin/.
4. Remplacer admin/index.html en dernier. Ne pas créer de sous-dossier public supplémentaire.
5. Ouvrir les Coulisses en HTTPS, faire Ctrl + F5 et vérifier F1 → Version. L’interface et le catalogue Studio doivent indiquer 014. La relecture reste en 012.

Retour possible en restaurant le seul index sauvegardé et en rechargeant. Les originaux restent accessibles en 013a. Les rendus nécessitent 014. Pour une sauvegarde complète, conserver ensemble la base et les fichiers privés. Une interruption après écriture disque et avant validation SQL peut laisser un WAV sans référence. Ne pas purger les fichiers manuellement.

## Première séance

Dans Studio, choisir **Autoriser et choisir mon micro**, vérifier le nom puis **Calibrer**. Écarter les haut-parleurs du micro. Garder la distance habituelle.

1. Démarrer la mesure et garder le silence trois secondes. Arrêt automatique.
2. Démarrer, lire naturellement puis arrêter.
3. Démarrer, relire avec énergie puis arrêter.

> Putain, c'est encore ce foutu siphon qui fuit !

Écouter la lecture normale originale puis traitée à volume d’écoute modéré. Valider pour mémoriser le gain manuel proposé ou annuler pour recommencer. Ces essais ne sont pas déposés. L’assistant mesure des niveaux, sans reconnaître les mots. Le gain s’applique après capture. Il amplifie aussi le bruit et ne répare pas une saturation. Le navigateur peut ignorer les demandes de désactivation des traitements du micro.

À la séance suivante, autoriser et vérifier le périphérique. **Test rapide** compare une lecture naturelle à la référence. Un écart supérieur à 4 dB suggère de recalibrer. Le profil reste dans le stockage local du navigateur pour ce site et cet identifiant de micro. Une suppression des données ou un nouvel identifiant peut imposer une nouvelle calibration. Dans Son et profil, mémoriser, recharger ou oublier les réglages du micro sélectionné.

## Récupérer le siphon

Filtrer sur siphon, choisir 07A, mot, naturel puis **Retravailler** sous la prise. Essayer la normalisation à −20 dBFS RMS, particulièrement si la prise date d’un ancien réglage. Comparer A et B. Vérifier le début du s et la fin du mot avant de conserver une coupe. Déposer puis actualiser. Vérifier Original et le rendu identifié par le début de son empreinte. Déposer deux fois le même traitement ne crée pas de doublon. Un traitement identique au son source conserve uniquement l’original. Retenir reste un choix de prise par débit. Aucun rendu n’est choisi automatiquement pour le jeu.

## Traitement et contrôles

- WAV mono PCM 16 bits, 44,1 ou 48 kHz, de 0,15 à 45 s. Les WAV natifs restent identiques. Les autres imports compatibles sont convertis en mono 48 kHz avant constitution de l’original Studio.
- Fenêtres de 10 ms. RMS des fenêtres actives à environ 25 dB du maximum, sans mesure LUFS. La calibration garde 3 dB de marge sur les deux lectures. Gain manuel de −12 à +30 dB ou normalisation par prise de −28 à −14 dBFS. Plafond de crête numérique à −1 dBFS. Coupe facultative à −40 dB relatifs avec 150 ms de garde.
- POST multipart authentifié avec prise et mix (début inclus, fin exclue, gain en millionièmes). Le serveur recalcule le rendu, vérifie les bornes, rattache le fichier par original_ref et documente le traitement dans irl_med_validation. Les paramètres du rendu sont enregistrés sans identifiant de micro. Prévoir de la place pour chaque version distincte.
- En cas de dépôt incertain, télécharger A et B avant tout rechargement puis actualiser le catalogue. Réimporter A avec le même texte et le même débit si nécessaire.
- Essais locaux sur signaux synthétiques, deux profils simulés, comparaison binaire JS/PHP, HTTP avec session et base SQLite de test, requêtes rejouées sur MySQL 8.4.13. La recette sur micro physique et hébergement réel reste à effectuer.
