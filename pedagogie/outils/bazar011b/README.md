# BAZAR-011b · Contexte SQL explicite

Remplace les trois scripts 011a, sans changement FTP. Les noms de base et d’objet sont explicitement qualifiés. Le script ne change pas la base active. Les modèles du dépôt sont neutralisés avec BASE_CIBLE et des effectifs à -1.

1. Quitter les anciens résultats phpMyAdmin. Sélectionner la base cible à gauche puis utiliser son onglet Importer. Exécuter uniquement 01. Vérifier base_active et les onze indicateurs à 1. S’arrêter à la moindre différence.
2. Confirmer la sauvegarde récente de la base complète, des médias, des dossiers privés et du site, la recette applicative et la mise hors ligne des anciennes API. Suspendre les écritures. Revenir à la base cible avant chaque import. Ne jamais utiliser un ancien 02 déjà déverrouillé.
3. Seulement si tout est vérifié, dans une copie du nouveau 02 remplacer SET @accord011='NON'; par SET @accord011='SAUVEGARDE_ET_RECETTE_OK'; puis importer le fichier entier en une session. Garder les contrôles de clés étrangères actifs. Les 20 vues puis les 78 tables sont supprimées en deux opérations avec validation implicite. Aucune annulation globale par ROLLBACK. Les effectifs ne garantissent pas que le contenu soit inchangé.
4. Si erreur ou BLOQUE, arrêter. Ne pas relancer 02. Utiliser uniquement 03 pour le constat. En cas de retrait partiel, conserver les écritures suspendues et vérifier la restauration des objets manquants sur copie.
5. Avec 03, attendre 51 tables, 9 vues, anciens à zéro pour chaque ligne. Refaire le diagnostic, les parcours 039 et les contrôles des applications voisines.
