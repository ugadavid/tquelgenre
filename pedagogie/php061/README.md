# TQG-PED-061 · Contraintes et index

Départ 060 validée. Suspendre les modifications, conserver un export complet 060 avec données et vue, ainsi que le fichier privé modele35.php. Laisser les clés étrangères activées. Dans les scripts du dépôt, remplacer BASE_TQG par la base cible. Le ZIP privé est prêt pour les fichiers sql/ uniquement.

## Déploiement OVH

Exécuter séparément dans phpMyAdmin. Arrêt sur erreur, operation_bloquee ou écart. Le bilan attendu est 1, 212, 0, 430, 282, 597, 144, 1 (prêt, sens, blancs, cartes, jouables, exemples, images, audios). Le premier chiffre indique que les préconditions sont réunies. Contrôler aussi les définitions retournées et les messages SQL. Aucun verrou à modifier.

1. 01_controle.sql en lecture seule. Sauvegarder les six SHOW CREATE TABLE complets. Vérifier les huit CHECK de départ dont ck_sens_genre actif et les noms fournis pour la 060. Le décompte des blancs inspecte définitions, titres de groupe et chemins média.
2. 02_sens.sql remplace l’unicité graphie/définition par ix_sens_graphie sur graphie_id seul. Vérifier fk_sens_graphie, ix_sens_audio, fk_sens_audio, les CHECK favori, relecture et genre. Le défaut 2 reste interdit. Seul chk_sens_definition disparaît sur cette table.
3. 03_index.sql retire les CHECK textuels du groupe, de l’image et de l’audio et renomme les index uniques uq_audio_fichier, uq_image_fichier et uq_graphie_forme. Quatre ALTER indépendants, ne pas rejouer le fichier après un échec partiel.
4. 04_vue.sql garde les jointures, la gestion du double genre, le son facultatif et la présence d’un exemple. Vérifier 282 jouables.
5. Transférer uniquement ftp/tqg-prive/modele35.php dans tqg-prive/ sur OVH. Le PHP accepte deux sens de même définition. La confirmation explicite pour une graphie déjà connue reste en place. Le PHP contrôle les textes. La Galerie et le Studio génèrent les chemins. Les imports SQL directs doivent contrôler eux-mêmes les blancs.
6. 05_final.sql en lecture seule. Vérifier les noms précédents, ck_collection_rang et la vue. Diagnostic 13/13, 9 tables et 1 vue. Vérifier les exemples, l’image et le son du siphon et les deux illustrations de fuite. Reprendre les écritures après validation.

## Récupération uniquement

Les DDL persistent séparément. Pour revenir en arrière avant reprise des écritures, restaurer la sauvegarde complète 060 en base isolée et comparer les SHOW CREATE TABLE à ceux de 01. L’export de structure examiné omettait les huit CHECK. Si les huit manquent, secours/checks_060.sql les reconstitue sur la copie après remplacement de BASE_TQG par le nom de cette copie. Ne jamais le lancer dans la migration. En cas de manque partiel, reprendre seulement les clauses manquantes. Vérifier aussi moteur, collations, auto-incréments et vue avant de rétablir ensemble la base et le PHP 060. Après reprise, préserver les nouvelles données et résoudre les éventuels doublons avant tout retour à l’unicité.

## Tests locaux du dépôt

PHP avec PDO SQLite via php tests/test.php. La copie de modele37.php dans tests sert uniquement au test. Depuis ce dossier, python tests/lab.py génère une recette pour une instance MySQL 8.4 vierge isolée avec données fictives. Vérifier lab61.recette_terminee et l’absence d’erreur. Ne jamais importer les tests en production.
