# TQG-FRONT-002 · Le bureau de Miette

[Ouvrir l’Atelier](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=002#bureau) · [Portrait officiel](../../swipe/atelier/miette.webp) · [Missions](missions.md)

Le bureau est une page publique accessible par son adresse. Aucune entrée dans le jeu, aucun compte, aucune donnée privée, aucun droit d’administration. **Ouvrir le jeu** lance l’accueil ordinaire du Labo dans un nouvel onglet. Seul un départ volontaire vers le Labo charge le jeu et son compteur habituel.

## Faire un tour

1. Choisir **Portrait officiel** ou le profil de Miette. Afficher le portrait en 1 536 × 1 024, le télécharger ou fermer avec Échap.
2. Essayer les raccourcis vers l’île, les surprises, le dressing et les personnages. Le volet latéral donne accès aux douze rubriques. Sur téléphone, utiliser le menu en haut à gauche.
3. Appuyer sur **/** ou **Ctrl + K** (⌘ K sur Mac). Chercher « valise », « chaussette », « étoile » ou « Miette ». Les accents sont facultatifs. Échap efface la recherche. Essayer une recherche sans résultat, puis **Effacer**.
4. Le lien d’une fiche ouvre la collection ou le panneau indiqué du Labo. Par exemple, pour le tampon, chercher « valise », choisir **Les 19 scènes**, puis la scène 19 et **Pris sur le fait !**. Les commandes de lecture directe et la sélection automatique de l’instant sont prévues pour les missions suivantes.
5. Les réglages de densité et de réduction des mouvements ne durent que le temps de la page. Aucun réglage du joueur n’est lu ni écrit.

## Repères techniques

Le [dossier autonome](../../swipe/atelier/) réunit HTML, CSS, JavaScript natif et ressources locales. L’index de départ donnees.js reprend 132 entrées de [l’inventaire](inventaire.json) de la 0.1.1.120, complétées par les raccourcis éditoriaux de studio.js. Les repères de recherche sont partiels. Le catalogue partagé et son alimentation automatique relèvent de FRONT-003. Ne pas modifier le Labo pour mettre à jour ce bureau.

Le portrait est une création originale générée pour l’Atelier. Les planches du duo, les tenues d’hiver et la photo du concert proviennent du Labo. La vignette de l’île reprend une capture locale de la mutation interrompue. [Nunito et sa licence](../../swipe/atelier/OFL.txt) proviennent également de la référence.

## Vérification

Depuis la racine, exécuter `python tests/atelier-bureau.py` avec Playwright et Chromium (variable CHROMIUM si nécessaire). Le test local intercepte les destinations externes. Il couvre les douze rubriques et le bureau, les deux modes de navigation, la recherche, le portrait, les réglages, l’absence d’appel externe avant sortie et la destination du bouton de jeu.

Essais de FRONT-002 réussis en 1 920 × 1 080, 1 024 × 768, 390 × 844, 320 × 640 et 568 × 320 dans Chromium. Le dernier clic est vérifié hors ligne par l’ouverture du nouvel onglet et la requête de navigation, sans charger le site distant. Vérification complémentaire de la copie locale du Labo avec le bouton Jouer et un seul appel du pixel intercepté. Le registre de FRONT-001 se régénère à l’identique.
