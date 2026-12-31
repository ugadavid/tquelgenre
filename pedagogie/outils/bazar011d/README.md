# BAZAR-011d · Retrait direct

Alternative manuelle à 02 de 011c en cas de réponse ambiguë de phpMyAdmin. Ne jamais enchaîner les deux scripts. Ce modèle exige le remplacement de BASE_CIBLE. La copie privée est déjà ciblée.

Le DROP TABLE unique est immédiat, sans verrou logique ni retour par ROLLBACK. Ne procéder qu’après sauvegarde complète vérifiée, écritures suspendues, confirmation de 129 tables dont 78 historiques et 9 vues conservées, 11/11 de 011c toujours valable. Conserver les clés étrangères actives. Exécuter uniquement dans la base prévue.

Contrôler ensuite avec 03 de 011c même en cas d’erreur. Attendre 51 tables et 9 vues, zéro ancien objet et diagnostic 13/13. Ne pas rejouer en cas de doute.
