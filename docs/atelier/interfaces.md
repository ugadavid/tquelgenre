# TQG-FRONT-010 · Le Jeu et l’Atelier

[Jeu 0.1.1.125](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125#accueil) · [Bureau 010](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=010#bureau) · [Catalogue](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=010#catalogue) · [Démo MBolo](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.125&demo=1#labo)

## Quelle porte ouvrir ?

| Entrée | Commandes | Données |
|---|---|---|
| Jeu | Jouer, reprendre, personnaliser et revoir ses découvertes | Série en mémoire. Réglages, progression de l’album et accueil déjà vu dans le stockage local existant |
| Atelier | Catalogue, lecteur, comparateur, régie et accès aux essais | Favoris et préférences de l’Atelier. Scènes dans des cadres jetables sans accès au stockage du joueur |
| Démo MBolo en onglet | Anciens panneaux de test, dates forcées, galerie complète et pannes | Stockage de session sous le préfixe `demo.`. Une actualisation du même onglet conserve ses essais |
| Coulisses pédagogiques | Hors de ce déploiement | Aucun accès à l’administration ni identifiant dans les interfaces publiques |

Le bureau est public par adresse sur GitHub Pages. Le jeu ne contient aucun lien vers le bureau. Cette organisation des commandes ne protège aucun secret. Les deux pages sont de même origine et le moteur reste téléchargeable. Ne pas y placer de clés privées, de données personnelles d’administration ou de fonctions nécessitant des droits.

## Ce qui change

Dans le Jeu, **Mon album** occupe seul le bas de l’île. **Personnaliser → Carte, gestes et duo** réemploie les six panneaux de réglages sans démarrer une simulation. La lumière et les tenues du jour restent réglables. La commande de célébration et celle des scènes spontanées se trouvent dans Duo. Le [guide joueur](../jouer.md) et l’aide intégrée suivent ce parcours.

**Pendant ton absence…** commence par une invitation si la collection est vide. Seules les rencontres datées apparaissent. La vue, les flèches et la mosaïque utilisent la même sélection. **Rejouer** rend le plateau inerte. La fin de la scène, Échap ou le bouton de retour ramènent à la photo. Une relecture ne valide ni réponse ni découverte. Les réglages de mouvements réduits restent prioritaires.

**Ouvrir le jeu** dans l’Atelier mène au vrai jeu. Les liens de travail ouvrent une démo avec `demo=1`. Les fragments historiques de test, dont `#labo`, `#cartes`, `#polices`, `#hesitation`, `#surprises`, `#absence` et `#album`, sélectionnent aussi cette interface au chargement. La liste est dans [00-environnement.js](../../swipe/labo/js/00-environnement.js). Les adresses de présentation, de tenues, d’aide et de son restent personnelles sauf démo explicite. Ouvrir les liens en page neuve. Modifier uniquement le fragment de la page courante ne la recharge pas.

Les [essais détaillés](demo.md) restent disponibles. Les anciennes données MBolo déjà présentes sur le navigateur ne sont ni effacées ni importées dans la démo. Le stockage de session sépare les essais des réglages personnels. Il ne garantit pas la confidentialité entre applications de même origine.

## Recette et limites

Depuis la racine avec Python, Playwright et Chromium, lancer les contrôles suivants.

```sh
python tools/inventaire_front.py --check
python tests/jeu-atelier.py
python tests/labo-entrees.py
python tests/labo-passage.py
python tests/labo-hesitation.py
python tests/labo-modules.py
python tests/labo-ressources.py
python tests/labo-sons.py
python tests/atelier-bureau.py
python tests/atelier-lecteur.py
```

- Parcours sans compte, six onglets sur quatre formats de 320 × 640 à 1 280 × 800, retour à la deuxième carte après changement de matière et relectures interrompue puis complète. La rencontre témoin est injectée dans le profil temporaire du test.
- Les 24 anciennes entrées ouvrent les surfaces attendues. Les 26 photos de test restent accessibles sans changer le stockage personnel.
- Deux chargements du Jeu produisent deux requêtes interceptées. Aucune depuis le bureau, ses cadres ou les démos explicites. Comme auparavant, une ancienne adresse du Labo ouverte directement sans `demo=1` compte une ouverture du document. La navigation interne ne déclenche aucun rappel. Test distinct de refus du pixel et de l’absence de cookie et de provenance.
- Vérification locale sous Chromium. Consulter les [mesures, les guides et les limites de la qualification FRONT-011](qualification.md). Firefox et WebKit restent à vérifier.

Pour diagnostiquer un écart, relever la version, le fragment, la présence de `demo=1`, la taille d’écran et la première erreur de console. Aucun rapport n’est envoyé automatiquement. Pour revenir en arrière, restaurer ensemble le Jeu, l’Atelier, les outils, les tests et la documentation de la [référence 124](https://github.com/ugadavid/tquelgenre/commit/a62d25465c7d04ea801e8ae8ccefe0fa577e6848).
