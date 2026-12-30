# TQG-FRONT-005 · Préférences et simulations

[Ouvrir la régie](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006#simulations) · [Bureau](bureau.md) · [Missions](missions.md)

## Quatre essais directs

- [Noël à minuit](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006&essai=noel#simulations). Passer au 31 décembre pour voir le Nouvel An. La tenue **Calendrier** utilise la date, y compris le calcul de Pâques. Une tenue fixe prend la priorité.
- [Retour après deux heures](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006&essai=retour#simulations). Comparer 3 s, 5 s et 2 h. Avant 5 s, le jeu ne lance rien. À partir de 5 s, il tire une surprise. À partir de 2 h, la première absence déclenche « Retour ». Décocher **Complicités** inhibe le retour spontané. Chaque essai recommence à neuf, sans historique des absences précédentes.
- [Miette au premier mot](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006&essai=miette#simulations). Choisir aussi les lunettes, le bonnet, la chaussette ou l’étoile. Pour ralentir la scène, utiliser le [lecteur](lecteur.md).
- [Panne simulée](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=006&essai=panne#simulations). Essayer 404, 500, 503 et 504. La régie affiche les illustrations et messages locaux. Aucun serveur ne reçoit de requête de panne.

## Les deux panneaux

**Dans le jeu** permet d’essayer une palette, une matière, une police, une tenue, un éclairage, les décors, les confettis et les complicités. Les valeurs sont fictives. Pour modifier sa vraie partie, ouvrir le jeu puis **Personnaliser**. Les réglages de son et de gestes du joueur restent dans le Labo.

**À la régie** commande le calendrier, l’heure, l’absence, une des 26 surprises imposées, une des cinq fêtes, un des cinq souvenirs, la simulation d’erreur et le refus du stockage. **Pyjama à midi** fixe midi et force une lumière nocturne avec les tenues du jour. Les deux raccourcis de mise en scène ajustent aussi la tenue et la lumière. Une surprise imposée ignore le réglage des complicités spontanées. Aucun essai ne contourne les mouvements réduits.

Le résultat se renouvelle à chaque changement. Sur petit écran, le bouton au bas du formulaire relance la scène et remonte à l’image. Les commandes dessinées dans la copie sont inactives. Le panneau de régie pilote la copie.

- **Rétablir ces préférences** ne change ni la date ni la situation.
- **Effacer les circonstances** revient au jour et à l’heure de l’appareil, sur la première carte. Cela conserve les préférences d’essai.
- Les deux panneaux vivent uniquement en mémoire dans la page. Ni l’un ni l’autre n’efface les favoris et les consultations du lecteur. Un rechargement repart des valeurs initiales et applique le raccourci éventuel de l’adresse.

## Isolement et recette

La régie partage avec le lecteur une unique source du Labo 0.1.1.121 chargée à la demande. Les commandes de simulation existent uniquement dans la copie préparée par projection.js. Le cadre sans origine autorise les scripts locaux, interdit les connexions et ne reçoit ni pixel, ni stockage du joueur, ni réglage sonore personnel. L’essai de stockage appelle réellement la sauvegarde dans ce cadre et vérifie le refus. Le cadre est détruit au changement de scénario ou de rubrique. Le retrait des outils de développement du Labo est prévu pour FRONT-010.

Depuis la racine, lancer **python tests/atelier-simulations.py** avec Playwright et Chromium. Le test ouvre deux onglets de même origine dans un contexte neuf. Le Labo utilise une photo témoin et une palette Lagon, puis reçoit deux réponses. Le test compare avant et après le score, le journal, les mots et leur ordre, l’index, les options, le compteur de l’album et toutes les clés du Labo. Il intercepte le seul pixel du jeu. Il vérifie également les remises à zéro indépendantes, les mouvements réduits et la largeur de 320 px. Relancer aussi les tests du bureau et du lecteur après une modification de projection.js.
