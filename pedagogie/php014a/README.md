# TQG-PED-014a · Effacer une prise

Correctif FTP pour le Studio 014 déjà installé. Sauvegarder admin/index.html et conserver les fichiers de 014, dont micro14.js. Aucune migration SQL. Ne remplacer ni la configuration ni le dossier voix.

1. Copier tqg-prive/voix14a.php à côté de voix14.php, hors du web.
2. Copier public/api/v1/studio14a.php dans api/v1/.
3. Copier public/admin/ouvrir14a.js et coulisses14a.js dans admin/.
4. Remplacer admin/index.html en dernier par public/admin/index.html.
5. Faire Ctrl + F5 et vérifier 014a dans F1 → Version.

Dans Studio → Mes prises, cliquer sur **Effacer** à côté de Retenir. Vérifier le texte, le débit, le numéro et le nombre de WAV avant de confirmer. L’original et tous ses rendus sont supprimés définitivement. Télécharger les versions à garder avant de confirmer. Une prise étoilée est protégée. Retirer le choix la rend effaçable. Les événements de séance restent comptabilisés. Le numéro le plus élevé peut être réutilisé après effacement.

Le serveur contrôle la session, le texte, le débit, la prise et la liste des rendus sous verrou. Les références externes protégées par clés étrangères bloquent la suppression. Les fichiers sont renommés temporairement dans le stockage privé puis supprimés après validation SQL. En cas d’interruption ou de nettoyage incomplet, vérifier les fichiers .pending et les empreintes en base avant toute intervention. Ne jamais purger ce dossier en bloc.

Essais locaux sur données fictives avec deux prises, annulation et confirmation, protection de la prise retenue, refus après changement des rendus, suppression physique des WAV et rejeu SQL MySQL 8.4.13. Pour tester en ligne, utiliser une prise jetable. Restaurer l’ancien index permet de revenir à 014 sans récupérer les sons déjà effacés.
