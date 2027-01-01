# TQG-PED-057 · Retrait des exclusions après 056

La 056 a retiré le Jardin et les règles. Les étapes sont manuelles. Seule la liste des objets attendus change dans les Coulisses. Aucune modification du jeu, des médias, des interfaces ou des autres tables.

## OVH

Utiliser le ZIP privé déjà qualifié. Dans le dépôt uniquement, remplacer BASE_TQG par la base cible. Fermer les Coulisses et suspendre les écritures jusqu’au contrôle final. Conserver les clés étrangères actives. Sauvegarder la base complète après 056 avec structure, données et vues, ainsi que le fichier privé socle011.php. Ne pas utiliser l’export antérieur à 056 pour ce retour.

1. Exécuter sql/01_controle.sql en lecture seule. Attendre 1 | 0 | 430 | 282 | 282 | 597.
2. Remplacer uniquement tqg-prive/socle011.php par la copie de ftp/tqg-prive/ hors du site public. Actualiser le diagnostic. Attendre 13/13, 10 tables et 5 vues. Ce contrôle vérifie les objets attendus, la table supplémentaire existe encore.
3. Si tout est conforme, exécuter sql/02_retrait.sql une fois. Le contrôle initial est répété, puis le script supprime uniquement irl32_exclusion_etape si elle est toujours vide. Le contrôle et le DROP sont distincts, garder les écritures suspendues. À la moindre erreur ou si operation_bloquee apparaît, arrêter sans relancer.
4. Lancer sql/03_verifier.sql séparément. Vérifier 10 tables et 5 vues dans la liste irl32, sans irl32_exclusion_etape. Attendre 1 | 430 | 282 | 282 | 597 | 144 | 1 puis trois comptes positifs. Actualiser le diagnostic et vérifier 13/13, les trois artisans, le son du siphon et les deux fuites avant reprise.

Le DROP ne peut pas être annulé par ROLLBACK. Avant retrait, un retour à la 056 ne demande que l’ancien fichier. Après retrait, restaurer la structure de la table vide avec ses contraintes depuis la sauvegarde post-056 vérifiée et remettre le fichier 056. Contrôler 11 tables, 5 vues et 13/13.

## Recette de laboratoire

Depuis php057, php tests/diagnostic.php simule les résultats SQL et les archives avec le diagnostic 056. Le script python tests/lab.py génère le SQL pour --init-file sur une instance MySQL 8.4.13 jetable en initialisation hors réseau. Attendre lab57.recette_terminee sans erreur. Vérifier le refus sur table non vide et le succès après vidage des données synthétiques. Ne jamais déposer les tests sur OVH.
