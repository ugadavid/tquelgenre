# BAZAR-011 · Coulisses 039 et retrait historique

La 039 s’appuie sur la 035 pour l’édition, sur coulisses38a.php pour les médias et sur index.php pour la session. Le contrat HTTP et le nom du cookie restent compatibles. Le diagnostic utilise les objets 032, 037 et 038a. Les exemples distincts du siphon sont lus dans les usages actuels. Aucune requête au premier modèle dans les nouveaux parcours. Conserver irl38_media, sa reprise est indépendante de cette intervention.

## 1. Mise à jour FTP seule

Sauvegarder le site en service, les fichiers privés et une exportation complète récente. Fermer les onglets d’édition. Le paquet est un correctif sur la 039 déjà installée, pas une installation autonome. La version Git ne contient pas le catalogue privé.

- Fusionner tqg-prive/ dans le dossier privé existant hors web, y compris catalogue011.json du ZIP privé. Ne jamais déposer ce dossier sous le site. Ne déplacer ni images/, ni voix/, ni images33/, ni medias38a/, ni var/, ni config.php.
- Fusionner tqgirl/api/ puis tqgirl/admin/ dans leurs dossiers respectifs en remplaçant seulement les fichiers fournis. Le nouvel accueil ouvre 039. Ne supprimer aucun dossier. Recharger avec Ctrl + F5.
- Dans admin/diagnostic/ attendre 13/13, 19 tables du socle, 8 vues et le siphon. Les objets des autres générations ne font pas partie de ce compteur. Les volumes éditoriaux évoluent. Ce résultat seul ne valide pas le retrait.
- Dans admin/ vérifier Aide → Version, la connexion, la recherche du siphon, une étoile après rechargement puis son rétablissement, l’éditeur 035, les collections et le Jardin. Vérifier la préécoute, l’image et Préparer la copie depuis les archives dans le Studio et la Galerie. Sur copie, tester aussi une modification réversible, un enregistrement et un import. Vérifier Gustave et les autres sites.

La liste historique est figée à la date du dump. Les fichiers restent à leur place. Le catalogue privé est nécessaire pour les anciennes copies, il ne contient aucun binaire. Les archives nouvelles ou modifiées depuis la sauvegarde exigent une nouvelle comparaison avant retrait.

## 2. Avant tout retrait

Valider sur une copie de l’hébergement et conserver une procédure de restauration testée. Vérifier les journaux et les autres consommateurs avec le propriétaire. Les anciens écrans 028 et leurs prédécesseurs perdront leur accès. Si encore utilisés, suspendre la bascule. Sinon, mettre leurs points d’entrée et les anciennes API hors ligne en les déplaçant dans une sauvegarde hors du web. Le fichier anciens-endpoints.txt recense les API concernées dans le ZIP de référence. Ne pas déplacer index.php, coulisses35.php ou coulisses38a.php. Les anciennes pages 033 à 038 ne sont pas l’objet de ce nettoyage. Ne pas supprimer les fichiers du diagnostic 010 dont certains anciens parcours vérifient encore la présence.

Pendant une fenêtre sans écriture, refaire une sauvegarde SQL complète et conserver les médias avec elle. Le retrait est limité aux noms littéraux irl_ de l’inventaire. Aucun changement sur les modèles numérotés, les autres applications ou Gustave. Des droits insuffisants peuvent masquer des dépendances. Les contrôles ne repèrent pas le SQL dynamique ni une modification de données à effectif inchangé.

## 3. SQL séparé, jamais sur FTP

Dans la livraison privée, la base est préremplie. Pour essayer sur une copie, adapter uniquement le nom de base dans les scripts 01 et 02. La version générique contient BASE_CIBLE.

1. Exécuter 01 seul. Les onze indicateurs doivent tous valoir 1. Une erreur ou un autre résultat impose de refaire l’analyse. Les effectifs des 78 anciennes tables doivent être inchangés.
2. Seulement après validation des étapes précédentes, dans une copie de 02 remplacer le seul littéral 'NON' par 'SAUVEGARDE_ET_RECETTE_OK'. Exécuter le fichier intégralement en une connexion, arrêt à la première erreur. Il refait les contrôles. BLOQUE signifie que le retrait n’a pas été autorisé. Les suppressions des vues puis des tables sont deux opérations distinctes avec validation implicite. Ne jamais lancer les fragments séparément ni désactiver les contraintes. Si une erreur survient, arrêter et inventorier ce qui reste avant toute restauration.
3. Exécuter 03. Sur le périmètre de référence, 51 tables, 9 vues et zéro ancien objet. Refaire la recette applicative et vérifier les journaux avant de rouvrir les écritures.

Retour avant SQL en restaurant les fichiers sauvegardés. Après SQL, restaurer d’abord le lot historique depuis la sauvegarde fraîche sur une copie isolée, vérifier les effectifs et les dépendances, puis rétablir les objets manquants et les fichiers correspondants avec les écritures suspendues. Ne jamais écraser les autres applications par une restauration globale improvisée.

## Vérifications locales

MySQL 8.4.13 isolé, structures reconstituées, données pédagogiques, autres applications sans leurs données. Contrôle du verrou, retrait puis contrôle des vues restantes. Requêtes de lecture testées avant et après. PHP et Chromium testés séparément. Pas de test bout en bout sur OVH. Le test PHP attend comme argument une copie privée contenant tqg-prive et les archives. Rediriger sa sortie JSON vers un fichier temporaire privé et fournir ce chemin à tests/diagnostic.cjs avec Playwright et CHROME.

Dans les modèles SQL Git, les effectifs privés ont été remplacés par -1 pour bloquer toute exécution sans inventaire. Utiliser le paquet privé validé pour le relevé concerné.
