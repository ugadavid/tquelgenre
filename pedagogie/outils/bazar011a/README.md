# BAZAR-011a · Filtres de présence et contrôles MySQL

Correctif sur la 011. Remplacer les trois fichiers dans tqgirl/admin/039/ et actualiser avec Ctrl + F5. Les filtres comptent les fiches distinctes avec au moins une version déposée, y compris les prises sans choix. Studio et Galerie conservent séparément leur filtre pendant la session de la page. Une prise locale en cours empêche le changement automatique de fiche. Les miniatures et les archives non recopiées sont exclues.

Le paquet SQL remplace les trois scripts 011. Même procédure, même verrou et mêmes contrôles. CAST AS BINARY remplace l’opérateur unaire obsolète. Exécuter uniquement 01 à ce stade. Se reporter au guide 011 avant tout retrait. Les modèles Git contiennent des effectifs fictifs bloquants. Vérifications sur MySQL 8.4.13 et Chromium avec bibliothèque simulée.
