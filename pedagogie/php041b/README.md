# TQG-PED-041b · Correctif du 02 de la 041a

Après erreur, ne pas rejouer le 02. Annuler la transaction si elle est encore ouverte dans la session d’origine (ROLLBACK), puis fermer cette session. Exécuter uniquement 00_etat dans une connexion neuve et sans écritures concurrentes. Vérifier les effectifs et identifiants avant toute reprise. Si application partielle ou terminée, ne pas rejouer. Un ROLLBACK ne défait pas un COMMIT.

Uniquement après confirmation de l’état initial et sauvegarde complète, réutiliser les étapes de 041a en remplaçant son 02 par celui de ce dossier. Le 02 comporte un COMMIT. Ne pas continuer sur erreur.

Test MySQL 8.4.13 avec la fixture 041a et SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci avant le contrôle. Ancien 02 en erreur 1267, nouveau 02 suivi de 03 et 04 et des assertions 041a validé. La conversion du numéro utilise explicitement la collation de cible.
