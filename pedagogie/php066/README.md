# TQG-PED-066 · Les Coulisses sous /admin/

Mise à jour de la 065. Le dossier ftp contient uniquement les ressources de la nouvelle interface. Aucun changement de PHP, de SQL ou de média. L’API reste sous /api/v1/. Les préférences du navigateur gardent leurs clés historiques. Les noms de ressources et les URL de chargement des scripts et styles ne portent plus de numéro de mission.

## Installation sur OVH

1. Sauvegarder tqgirl/admin/index.html, qui redirige actuellement vers 039. Conserver intégralement admin/039 et les autres éléments de admin, notamment diagnostic et duo.webp.
2. Ajouter les dossiers js et css depuis ftp/tqgirl/admin dans tqgirl/admin. Ne pas synchroniser avec suppression des autres fichiers.
3. Copier ftp/tqgirl/admin/index.html en dernier. Recharger https://tqgirl.skys.fr/admin/ avec Ctrl+F5.
4. Vérifier que l’adresse reste sous /admin/ sans 039 après connexion. Tester les trois collections des Artisans, les 77 fiches à relire, le favori et la voix du siphon, les deux fuites, l’aide et le diagnostic 13/13. Ouvrir le Studio et tester une prise locale sans publication. Recharger une collection et essayer le bouton Retour.

## Après validation seulement

Fermer les anciens onglets. Déplacer le dossier admin/039 entier dans tqg-retraite/admin-avant-066/039, hors de la racine publique. Pour préserver les favoris, recopier alors le petit dossier 039 de compatibilite dans admin. Il ne contient qu’un index.html qui renvoie vers le nouvel accueil avec la recherche et le fragment d’origine. Tester /admin/039/#edition/books qui doit aboutir à /admin/#edition/books. Sans ce dossier facultatif, les anciennes adresses ne fonctionneront plus.

Pour revenir à la 065, remettre le vrai dossier 039 avant de restaurer l’ancien admin/index.html afin d’éviter deux redirections opposées. Recharger avec Ctrl+F5.

## Recette locale

Les tests Chromium servent les ressources sur un port local temporaire et simulent les API. Avec Playwright, lancer `CHROME=/chemin/chrome MEDIA=/dossier/contenant/duo.webp node tests/recette.cjs`. Le test charge les huit scripts, les cinq styles, le module AudioWorklet inclus dans les huit scripts et le bandeau. Il vérifie la navigation depuis un ancien favori, les écritures simulées et la largeur mobile. La capture par un microphone physique et OVH restent à valider.
