# Labo 0.1.1.101 · Pris sur le fait !

Le [carnet](../docs/pris-sur-le-fait.md) décrit les 19 réactions et cinq souvenirs possibles. Seul le trampoline est animé au clic dans cette version.

## Vérifications locales sous Chromium avec Playwright

- labo-trampoline.py · Quatre moments dans la scène 14. Sur une copie en mémoire avec trampoline en premier et pause raccourcie, double clic en vol, passage de la bienvenue, reprise par Entrée au moment du pied, apparition du POC et conservation de la carte 2 sur 16.
- Contrôle visuel sur petits écrans en portrait et paysage. Le regard descend puis revient vers le joueur. Le son reste à apprécier à l’oreille.
- labo-accueil.py · Cinq ordres différents, pauses de 5 à 22 secondes, mutation finale et mouvements réduits.
- labo-hesitation.py · Les 19 relectures, navigation, clavier et progression.
- labo-passage.py · Sept chargements, sept requêtes interceptées, aucun appel interne, aucun cookie ou référent envoyé. Échec réseau simulé sans effet sur l’accueil.

Les essais interceptent le pixel avant tout contact avec le compteur.
