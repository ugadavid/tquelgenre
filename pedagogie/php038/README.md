# TQG-PED-038 · Studio et Galerie des Coulisses

## Installation FTP après 037

1. Sauvegarder la base, les médias privés et le fichier admin/index.html. Fermer les onglets qui éditent la 037.
2. Dans la base de la 037, exécuter uniquement installation.sql. La nouvelle table irl38_media est vide au premier passage. Le résultat versions_038 = 0 est normal. Aucune ancienne prise ni sélection ne change.
3. Déposer tqg-prive/modele38.php dans le répertoire privé existant, à côté de modele37.php et modele35.php. Conserver la configuration et tous les fichiers précédents.
4. Fusionner le contenu de public/ avec la racine publique. Les seuls ajouts sont admin/038/ et api/v1/coulisses38.php. Ne publier ni le dossier privé, ni le SQL, ni le guide.
5. Ouvrir /admin/038/#sense/37 en HTTPS. Contrôler le favori du siphon et les quatre usages. Faire la recette ci-dessous avant la bascule.
6. Copier bascule/admin/index.html dans admin/index.html, actualiser /admin/ avec Ctrl+F5. Pour revenir en arrière, restaurer l’ancien index. La 037 reste accessible directement. Les écritures et les médias restent en base.

## Premier essai

- Ouvrir Studio depuis la fiche. Choisir le micro. Cliquer sur Calibrer, lire « C’est encore ce foutu siphon qui fuit ! », puis Arrêter. La calibration seule ne dépose aucun son.
- Choisir le mot en débit normal. Enregistrer, arrêter, écouter puis déposer. Pour reprendre une prise existante, ouvrir Reprendre depuis les archives 028, vérifier la phrase, le débit et la version, puis préparer la copie. Le filtre peut être effacé. Le dépôt crée une proposition. Retenir la rend active. Recharger et écouter sur la fiche. Seul le mot en débit normal alimente le lecteur principal.
- Ouvrir Galerie. Vérifier la miniature et l’étoile. Préparer une image, vérifier le texte alternatif et le crédit, déposer, retenir puis recharger. Retirer le choix rétablit la référence de base si elle existe. Réutiliser Retenir pour retrouver la version voulue.
- Effacer n’est disponible que sur une version non retenue. L’effacement est définitif dans la 038. Les archives restent intactes.

## Organisation

Les deux espaces proposent la même liste de fiches, filtrable par mot, code, collection et favori. Le filtre sans choix porte sur la sélection principale 038. Les fiches 037 restent visibles. Copier le média actuel permet de préparer une proposition depuis une miniature ou une prise WAV. La première sélection principale conserve aussi une éventuelle version binaire 037 antérieure dans la bibliothèque. Une miniature reste une miniature. Pour retrouver la pleine résolution, choisir l’original dans les archives.

Les prises sont liées au sens et à une cible (mot, article, pluriel renseigné ou exemple par usage et rang), en débit normal ou lent. Après correction d’un texte, contrôler de nouveau les sons correspondants. Pour les deux genres, l’article proposé au singulier est masculin. Les prises ne sont pas publiées. Les images particulières d’un usage restent prioritaires dans les vues de jeu. Le Studio et la Galerie historiques servent de sources de copie à la demande via studio15.php et galerie20.php. Aucune fusion automatique sur la graphie. Éviter les modifications de médias en parallèle dans la 037 après la bascule.

Le micro nécessite HTTPS et une autorisation du navigateur. Les profils et le choix de stockage sont propres au navigateur. Les anciens réglages 014 et 015 sont lus comme valeurs initiales. Le gain automatique vise le niveau des passages actifs avec une marge de crête. Les prises durent au maximum 55 secondes. Les quatre choix portent sur les enregistrements et les retravaux. Un fichier importé directement est déposé tel quel. Pour garder le brut sur ZI et envoyer le rendu, utiliser Chrome ou Edge et sélectionner un dossier. Le fichier est relu et comparé avant envoi. Un dépôt double est constitué de deux opérations. En cas d’interruption, actualiser et vérifier la première avant de reprendre.

Les versions sont privées dans MySQL (MEDIUMBLOB), avec une copie du choix principal dans irl37_fiche pour compatibilité. Prévoir la place dans le quota MySQL distinct de l’espace FTP. Limite de 6 000 000 octets par version, éventuellement moins selon les limites HTTP et MySQL. PNG, JPEG, WebP jusqu’à 16 mégapixels, WAV pour le Studio. Un fichier identique pour la même cible réutilise la version existante. Modifier permet de corriger les métadonnées. Le navigateur doit pouvoir décoder le média. Les journaux privés identifient les opérations par référence. En cas de conflit, actualiser avant de reprendre.

## ZIP Galerie

Le ZIP contient à sa racine des PNG aux noms simples et galerie.json. Exemple pour la fiche MOT-0037.

```json
{"format":"TQG-038","auteur":"Atelier","source":"Création originale","images":[{"motId":37,"fichier":"siphon.png","alt":"Siphon sous un évier"}]}
```

Les manifestes Jouet 3D 019/020 et les anciens Textes-alternatifs.txt sont également lus. Vérifier les destinations proposées par code ou référence de miniature. Les anciennes clés p… demandent un choix manuel. Les lignes sans fiche sont ignorées. Aucune création automatique de sens. Les dépôts sont successifs et reprenables. Les choix actifs restent inchangés.

## Tests hors production

Dans une copie jetable du répertoire, ajouter les dépendances privées génériques de php035 et php037 à tqg-prive. Le JSON produit par le test contient les miniatures et doit rester privé.

    php tests/service.php installation032.sql installation037.sql images33 /tmp/sample38
    python tests/zip.py /tmp/test38.zip
    node tests/interface.cjs /tmp/sample38 /tmp/test38.zip

Tests PHP sur SQLite en mémoire avec DDL adapté, DOM et API simulés dans Node. Pour la vérification MySQL 8.4, charger dans une base de recette vide 032, 037, deux fois installation.sql puis tests/mysql.sql. Vérifier le journal et la table preuve038. Ne jamais charger les tests sur la production.
