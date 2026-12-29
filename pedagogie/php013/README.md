# TQG-PED-013 · Le Studio de David

Mise à jour des Coulisses 012 ou 012a. Le guide de 012a est inclus. Conserver la configuration, les API de 010 à 012, les polices et les images existantes. Aucun SQL à importer. Les prises temporaires antérieures ne sont pas récupérables en base. Les WAV déjà téléchargés peuvent être importés un à un.

## Installation sur le domaine

1. Sauvegarder la base et admin/index.html. Fermer les anciennes pages après avoir enregistré les fiches et téléchargé les sons à conserver.
2. En SFTP ou FTPS, hors de **toutes** les racines web, placer **tqg-prive/voix.php** à côté de config.php. Créer le sous-dossier **tqg-prive/voix/** accessible en lecture et écriture par PHP si le script ne peut pas le créer lui-même. Ne jamais le placer dans public, admin ou api. Ne pas ouvrir les droits à tout le monde.
3. Placer **public/api/v1/studio.php** dans **api/v1/**. Ajouter **public/admin/micro13.js**, **coulisses13.js** et **ouvrir13.js** dans **admin/**. Remplacer **admin/index.html** en dernier. Fusionner sans suppression. Garder ce guide sur le poste.
4. Ouvrir **/admin/** en HTTPS, actualiser avec Ctrl + F5 et vérifier F1 → Version. L’interface et le Studio sont en 013. L’API de relecture reste en 012. Utiliser la clé habituelle.
5. Le compte SQL conserve les droits de 012, avec SELECT sur les tables et vues utilisées, INSERT sur irl_med_locuteur, irl_med_credit, irl_med_fichier, irl_med_audio, irl_med_prise, irl_med_validation et irl_rev_evenement, UPDATE du statut de irl_med_prise et possibilité de verrouiller la ligne personnelle de irl_sys_espace. Aucune suppression nécessaire. Prévoir des requêtes HTTP POST de 4 320 044 octets au maximum. Le serveur doit servir micro13.js en JavaScript.

## Premier essai et vérification après reconnexion

- Dans Studio, choisir Naturel et saisir « siphon ». Cliquer sur la ligne exacte à lire. La recherche filtre la liste, la grande carte indique le texte actif. Les textes viennent du catalogue sonore de 006, indépendant des corrections de fiches en cours.
- Cliquer sur Enregistrer ma voix, autoriser le micro, lire le texte affiché et cliquer sur Arrêter. Contrôler le niveau et écouter la prise locale. La barre représente les crêtes du signal, sans mesure calibrée. La prise reste sur le poste jusqu’au clic sur **Déposer dans ma bibliothèque**. En cas de doute, télécharger sa copie WAV avant de changer de texte.
- Attendre la confirmation et la référence. Cliquer sur Écouter puis sur Retenir. Recharger la page, retrouver le même texte et le même débit, puis réécouter la prise marquée ★. Faire un second essai, le retenir et vérifier que le premier est toujours lisible.
- Le débit Lent a sa propre sélection. Le bouton Prochain à enregistrer suit les filtres et saute les textes déjà enregistrés pour ce débit. Le compteur distingue les textes sans prise, avec prise mais sans choix, et avec une prise retenue. La pastille concerne la relecture du texte. La sélection audio est indépendante.
- L’Observatoire comptabilise chaque nouveau dépôt et sa durée. Les statistiques antérieures de 012 incluent des essais locaux. Le compteur du Studio se fonde sur les fichiers référencés. La démo interdit les dépôts. Une prise retenue reste privée et n’accorde aucune autorisation de diffusion.

## Formats et fonctionnement

Web Audio et AudioWorklet, navigateur récent, HTTPS, micro autorisé. Le Studio produit du WAV mono 48 kHz PCM signé 16 bits, de 0,15 à 45 secondes. Il demande la désactivation des traitements automatiques au navigateur. Les WAV mono ou stéréo importés (18 Mo maximum) sont décodés et convertis au format du Studio. Garder séparément les originaux d’import. Le contrôle automatique rejette le silence numérique intégral, sans vérifier les mots prononcés. Écouter avant de retenir.

Le serveur conserve les WAV dans le dossier privé sous leur empreinte SHA-256. MySQL enregistre le chemin relatif, le format, la durée, le profil David, le crédit privé et le texte du catalogue. Le serveur vérifie l’empreinte à chaque lecture. Les données privées passent par la session HTTPS de 010. Les dépôts et les choix passent en POST avec contrôle de l’origine. Aucun accès direct au répertoire audio depuis le navigateur.

Le dépôt d’un WAV strictement identique pour le même texte et débit retrouve la prise existante. Une autre affectation de ce même fichier est refusée. Le choix précédent redevient brut. Les décisions sont journalisées et les fichiers conservés. Une transaction SQL protège les références et la sélection. Le système de fichiers reste distinct de la transaction. Un échec après écriture peut laisser un WAV sans référence, réutilisable en renvoyant le même fichier.

## Sauvegarde et dépannage

- Sauvegarder **ensemble la base et tqg-prive/voix/** pendant une pause des enregistrements. Compter environ 96 ko par seconde, soit 136 Mo pour 471 prises de trois secondes chacune. Prévoir de la place pour les variantes. Garder les sauvegardes et les WAV hors de Git.
- Si le micro ne s’ouvre pas, vérifier HTTPS, les permissions du site, le périphérique choisi et le transfert de micro13.js. L’import WAV reste disponible. Si le navigateur refuse la lecture automatique, lancer le lecteur affiché.
- En cas d’échec, télécharger la prise locale avant tout rechargement. Actualiser le catalogue pour contrôler le résultat. Une réponse perdue ne prouve pas l’échec du dépôt. En cas de session expirée, se reconnecter puis importer le WAV si nécessaire. Pour un conflit, actualiser avant de choisir de nouveau. Relever la référence pour consulter le journal privé de 010.
- Pour revenir à 012, restaurer l’ancien index, retirer studio.php et les scripts ajoutés par 013. Conserver le répertoire voix et les données SQL. Le lecteur 012 ne donne pas accès aux sons déposés.

## Recette de livraison

- Chromium avec signal synthétique et service de dépôt simulé. Capture AudioWorklet, arrêt, contrôle du format WAV, dépôt, choix, compteur et prochain texte.
- PHP 8.4.29 et HTTP avec session de test 010 et base SQLite adaptée. WAV encodé par le JavaScript livré, dépôt, récupération identique à l’octet près, doublon, choix concurrent, origine interdite, fichier invalide et accès après déconnexion. Contrôle séparé d’un WAV altéré.
- Rejeu SQL des opérations sur MySQL 8.4.13 après réinstallation isolée de 009. Trois prises, deux débits, deux retenues, six décisions, trois événements, aucune anomalie média et aucun son diffusé. Le serveur local n’a pas pu ouvrir son socket MySQL. Le client PHP et MySQL ont donc été testés séparément. La chaîne complète avec le micro réel et l’hébergement reste à vérifier après transfert.
