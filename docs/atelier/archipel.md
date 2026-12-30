# Au-delà des nuages · carnet de vol

**Décision du 30 décembre 2026** · L’île de Plume, Bulle et Miette devient leur moyen de transport. Les deux mouvements ont des rôles distincts. La caméra révèle le monde autour de l’île. L’île elle-même prendra son élan et voyagera à partir de la troisième mission. La destination reste ouverte pendant les travaux de l’Atlas et du Jardin.

[Rejouer le plan](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=011&scene=arch.camera#bureau) · [Comparer les deux vues](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=011&scene=arch.camera&compare=depth#bureau) · [Guide du lecteur](lecteur.md)

## Huit missions

| Mission | Plan | Ce que l’on doit pouvoir observer | État |
|---|---|---|---|
| TQG-ARCH-001 | Caméra et profondeur de champ | Recul continu, horizon, nuages à différentes distances, netteté et comparaison avec le ciel fixe | Essai dans l’Atelier 011 |
| TQG-ARCH-002 | Disparition de l’interface | Au clic, Jouer s’enfonce. Le titre et les commandes quittent la scène sans déplacer les personnages | À faire |
| TQG-ARCH-003 | Décollage de l’île | Léger tremblement, herbe et feuilles au vent, prise d’élan vers le bas puis montée. Distinguer la poussée du recul de caméra | À faire |
| TQG-ARCH-004 | L’équipage | Plume et Bulle lèvent les yeux. Bulle s’agrippe à Plume. Miette accourt avec sa valise | À faire |
| TQG-ARCH-005 | La traversée | Oiseaux, défilement à plusieurs vitesses, entrée dans le grand nuage blanc. Tester la coupe masquée par le nuage | À faire |
| TQG-ARCH-006 | La révélation | La brume découvre des silhouettes d’îles, des cascades et des montgolfières. L’île rejoint le monde sans imposer de catégories pédagogiques | À faire |
| TQG-ARCH-007 | Voyage inverse | Revenir du large et retrouver le cadrage familier, les commandes, le focus et la série en cours | À faire |
| TQG-ARCH-008 | Intégration et variantes | Assembler le voyage, comparer version complète et reprise courte, prévoir le passage immédiat en mouvements réduits | À faire |

Gags à essayer dans la quatrième mission · Plume sort un gouvernail d’une touffe d’herbe, Bulle déploie une voile démesurée, Miette enfile sa casquette de capitaine. « Bienvenue à bord du vol TQG-001. La durée du voyage dépendra essentiellement des compétences de Bulle. »

À l’intégration, respecter [les règles du clic](../pris-sur-le-fait.md). Garder un seul appui, la pose, les accessoires, les 19 réactions et leurs variantes, les cinq souvenirs au premier mot, le silence et les volumes. Tester le départ au repos et en plein trampoline. Aucune mesure de fréquentation supplémentaire.

## Essayer ARCH-001

Dans [le bureau de Miette](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=011#bureau), choisir **Au-delà des nuages**. Le plan commence une fois les commandes hors champ. Le bouton Jouer du Jeu conserve son comportement actuel.

- En 4,8 secondes la largeur apparente de l’île passe de 100 % à 42 %. Ce minutage sert à examiner le mouvement.
- Choisir **Comparer → A · Profondeur / B · Ciel fixe**. La trajectoire de l’île est identique. En A, observer les bords du cadre, les nuages proches deviennent nets et l’horizon varie peu. En B, le ciel garde son cadrage initial.
- Passer à 0,25×, marquer une pause, avancer d’un pas ou sélectionner **Portrait / paysage**. En mouvements réduits le lecteur désactive la projection.
- Si la projection reste indisponible, vérifier le chargement par HTTP, les préférences de mouvement et la première erreur de console. Relever le format et copier le lien avec le minutage.

## Maintenance et contrôle

[Caméra](../../swipe/atelier/camera.js) utilise les éléments originaux de l’accueil dans le cadre isolé du [projecteur](../../swipe/atelier/projection.js). Le lecteur pilote les animations par son horloge commune. La fiche de l’Atelier est ajoutée au chargement, en dehors du catalogue généré du Jeu. Aucun asset ni script supplémentaire dans le Jeu.

Depuis la racine avec Python et Playwright Chromium, exécuter les contrôles suivants.

```sh
python tests/atelier-camera.py
python tests/atelier-catalogue.py
python tests/atelier-bureau.py
```

Contrôler la première et la dernière image, le rapport des échelles, la comparaison, les formats, le lien en pause, la fermeture, les mouvements réduits et l’absence de requête externe. Pour revenir à l’Atelier 010, inverser le commit ARCH-001 en conservant les changements ultérieurs indépendants.
