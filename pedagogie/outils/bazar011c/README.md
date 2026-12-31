# BAZAR-011c · Retrait des 78 tables historiques

Uniquement après retrait des 20 vues historiques. Les fichiers Git sont des modèles verrouillés. Remplacer BASE_CIBLE et les 78 effectifs sentinelles (-1) par les valeurs vérifiées de la sauvegarde dans 01 et 02. La livraison privée est déjà renseignée.

1. Suspendre les écritures, conserver une sauvegarde complète vérifiée et les fichiers médias. Vérifier les neuf vues restantes et le diagnostic 039.
2. Sélectionner la base dans phpMyAdmin. Exécuter 01 seul dans SQL. Vérifier la base active et les onze indicateurs à 1.
3. Après validation, dans une copie de 02 remplacer uniquement 'NON' par 'SAUVEGARDE_ET_RECETTE_OK'. Resélectionner la base. Exécuter le fichier complet dans SQL avec les clés étrangères actives. Un seul DROP TABLE nominatif, irréversible par ROLLBACK. Ne jamais extraire le DROP.
4. Même en cas de réponse ambiguë, exécuter 03 avant toute autre action. Attendu 51 tables et 9 vues, anciens à zéro sur les deux lignes. Vérifier le diagnostic 13/13, les 282 sélections et les médias. En cas d’écart, arrêter sans relancer.

Essai local MySQL 8.4 sur schéma de sauvegarde avec données irl uniquement. Vérifications de blocage avec vues historiques présentes, mauvaise base et verrou fermé, puis retrait et contrôle des survivants.
