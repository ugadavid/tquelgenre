[Accueil du dépôt](../README.md) · [Guide de jeu](jouer.md) · [Code du Labo](developper.md)

# Du site universitaire au Labo

[FRONT-011 · Qualification du Jeu et de l’Atelier](atelier/qualification.md)

## Le site d’origine

La [page d’accueil historique](https://ugadavid.github.io/tquelgenre/) reste à la racine du site. Le [plan du site](../plan_du_site.html) recense les pages de ce premier projet. Les deux versions tactiles sont arrivées ensuite, dans leur propre répertoire.

| Parcours | Fichiers à consulter |
| --- | --- |
| Accueil, profil et session | [Accueil](../index.html), [dialogues](../modal.js), [profil](../user.js) |
| Choix du contenu | [Catégories](../categorie.html), [liste personnelle](../choixdemots.html), [choix du jeu](../jeux.html) |
| Jeux | [Glisser-déposer](../jeux/dd/index.html), [jeu spatial](../jeux/si/index.html), [texte à trous](../jeux/tt/index.html) |
| Révision et suivi | [Règles](../regles.html), [retour sur les réponses](../feedback.html), [tableau de bord](../tableau_de_bord.html) |
| Provenance | [Crédits pédagogiques et artistiques](../credits_et_sources.html), [mentions légales](../mentions_legales.html), [notes du premier README](https://github.com/ugadavid/tquelgenre/blob/1e50053e5e838c01b4c96b31916e8783056a7fad/README.md) |

**Pour relancer ce site**, servir la racine du dépôt comme racine HTTP. Certains dialogues utilisent des chemins absolus, dont `/modal.html`. Sous le préfixe `/tquelgenre/` de GitHub Pages, ces chemins peuvent donc pointer hors du projet.

Les pages historiques utilisent une session (`sessionStorage`, clé `user`). La connexion, certaines listes de mots et le retour pédagogique appellent des services sur `tqgapi.skys.fr`. Le code de ces services ne figure pas dans ce dépôt. Leur disponibilité n’est pas vérifiée ici. Pour examiner ces appels, voir [modal.js](../modal.js), [WordManager.js](../jeux/common/WordManager.js) et [feedback.js](../feedback.js).

## Le geste d’abord

La [première maquette tactile](https://github.com/ugadavid/tquelgenre/commit/78f4e53bf6fbc0a9f7158f46439a396d9826f8db) a isolé le choix du genre dans une série de seize cartes illustrées. L’explication s’ouvre à la demande. Le [premier Labo](https://github.com/ugadavid/tquelgenre/commit/92cb3d28c8cfb5c54fbdb0abedebb406331b4806) a ensuite introduit des réglages locaux dans une page distincte. Cette séparation permet encore de [comparer la maquette](https://ugadavid.github.io/tquelgenre/swipe/) au [Labo actuel](https://ugadavid.github.io/tquelgenre/swipe/labo/).

## Repères du Labo

Les numéros ci-dessous indiquent les révisions de la série **alpha-0.1.1**. Les liens vers les commits permettent de comparer deux rendus. Le dernier lien vers l’entraînement ouvre la version en ligne.

| Révisions | Évolutions |
| --- | --- |
| 1 à 5 | [Palettes et sons](https://github.com/ugadavid/tquelgenre/commit/a49afe1abc4a40547522dc32506cce8eb6babceb), [carte MBolo](https://github.com/ugadavid/tquelgenre/commit/c42f40d617da37750127b841f408fa4c71aba619), [vibration au seuil désactivée par défaut](https://github.com/ugadavid/tquelgenre/commit/9221e83e81e46b9b62262dbbd19a11cf1b8f3182), [réactions au geste](https://github.com/ugadavid/tquelgenre/commit/92d13fe857775d96bc683524b7ccc790b9df6ad3) et [célébrations](https://github.com/ugadavid/tquelgenre/commit/fa4d4a509ef599da3f90bd05c1273f0017811369). |
| 6 à 12 | [Premières tenues](https://github.com/ugadavid/tquelgenre/commit/c6c22f7f78e2ddd74d8014d5f7867ae5074c72f5), [décor par moments](https://github.com/ugadavid/tquelgenre/commit/92c9d106bd1e3d14251b24ba7f9914268dfb93b8), [lumières et pannes simulées](https://github.com/ugadavid/tquelgenre/commit/7797fd380ee9d7ba04b99d9eb511a852ebdcfa04), [tenues du jour](https://github.com/ugadavid/tquelgenre/commit/f4c0106fd743223fd3980d92e2c9eed0d31374fd) et [tournis](https://github.com/ugadavid/tquelgenre/commit/0cfbab8a9dbae816a10d267ce8c2968cbf4d0414). |
| 13 à 19 | [Coin à soulever](https://github.com/ugadavid/tquelgenre/commit/9c7580b52660c3f0a33376591f6f8fe9077afad3), [matières](https://github.com/ugadavid/tquelgenre/commit/fdfd6576bfb1fdb35590d4e24f97d05955f3699b), [verso de MBolo sans symbole](https://github.com/ugadavid/tquelgenre/commit/5e24a0d4bc9ca87eff06632da6c68269efc40f46), [polices](https://github.com/ugadavid/tquelgenre/commit/a4669e6c7a78bf18d8c0e7d945fb04cc45a28fd3), [taille](https://github.com/ugadavid/tquelgenre/commit/0b6ba912b2b72ea93cfd49f5d558c88ae386a87f) et [encres](https://github.com/ugadavid/tquelgenre/commit/85205db49bc5f7f065122727a965039ec6cb105f). |
| 20 à 25 | [Scènes de complicité](https://github.com/ugadavid/tquelgenre/commit/ca75bdaa2c2c821566614cdc218afda6e23262c9), [correction des bras croisés](https://github.com/ugadavid/tquelgenre/commit/c2aeb2fd0b49f2b669866902729b94c707b30eb1), [finale du 0/16](https://github.com/ugadavid/tquelgenre/commit/8bc63111ee17732c126ed61d0bb308e82b9fc004), [Fiesta](https://github.com/ugadavid/tquelgenre/commit/dd8336c640a693f0b3f04a21683cfcef420ba004) et photos à enregistrer [pour les deux finales](https://github.com/ugadavid/tquelgenre/commit/8bfed6c0f5ee3a4588e87381f7c66c1bb3897d8c). |
| 26 à 31 | [Deux albums distincts](https://github.com/ugadavid/tquelgenre/commit/b720320124a0b114cbdfcb3879869bdb5a556c11), [rares](https://github.com/ugadavid/tquelgenre/commit/389b2953a0918297ce25fe75c3c2e8b92d843004), [secrètes](https://github.com/ugadavid/tquelgenre/commit/72acbe460521ebd2a49b17c427008ebd37b29fd3), [légendaires](https://github.com/ugadavid/tquelgenre/commit/0c08d4dbef882a475ffb78391f887bc42c93304d), [n° 42](https://github.com/ugadavid/tquelgenre/commit/bb53b07d6ce16fddfdeaeb845da4348c2ce48595) et [feuilletage au doigt](https://github.com/ugadavid/tquelgenre/commit/154d866f1293bff6bab0e30a755e4b1dd1d0d3d3). |
| 32 à 36 | [Bruit du papier et volumes](https://github.com/ugadavid/tquelgenre/commit/285d2152e28831edab0eec569313f08aff76cd15), [déclencheur](https://github.com/ugadavid/tquelgenre/commit/1365c52a3d4cc7cf037ca70631c4e714d2949db2), [soucoupe](https://github.com/ugadavid/tquelgenre/commit/632dac16b23465b71e728ecc81d1723b99dd81c8), [vitre](https://github.com/ugadavid/tquelgenre/commit/a999adc7f5a200174d23abff94302ba0c5911198) et [chiffon sonore](https://github.com/ugadavid/tquelgenre/commit/4d7f8798dac8267d6cb2ee7b00a814f7f2240a3e). |
| 37 et 38 | [Déséquilibre au passage en paysage](https://github.com/ugadavid/tquelgenre/commit/32a540b050ac6cc1270dd233b9d2b19d75d96b38) puis [mouvement inverse au retour en portrait](https://github.com/ugadavid/tquelgenre/commit/23940f341b1a8c37b4203760a4db9ee703e7b82e). |
| 39 | [Aide intégrée](https://github.com/ugadavid/tquelgenre/commit/5dabe62abfea6a64d3ebe2a160471de40073406f) en partie et chez MBolo. Présentation, Raccourcis, Version et Outils sont accessibles au toucher et au clavier. |
| 40 | [Entraînement dans Présentation](https://github.com/ugadavid/tquelgenre/commit/b9b71599343cdac97334692c7ba5d8f1d7524ae6) avec la carte « lune », les deux côtés tactiles et les flèches du clavier. MBolo conserve ses résultats simulés. |
| 41 | Dans [l’entraînement](https://ugadavid.github.io/tquelgenre/swipe/labo/#aide), « lune » et « soleil » alternent après chaque réponse. Annuler le geste garde le même mot. |
| 42 | Le retour du joueur surprend les mascottes après cinq secondes d’absence. [Rejouer chez MBolo](https://ugadavid.github.io/tquelgenre/swipe/labo/#complices). |
| 43 | Discothèque et chifoumi alternent au retour. Deux boutons chez MBolo. [Carnet des 26 scènes et projet d’album](pendant-ton-absence.md). |
| 44 | La [catégorie Surprises](https://ugadavid.github.io/tquelgenre/swipe/labo/#surprises) accueille la sieste clandestine. Trois scènes au hasard sans répétition immédiate. |
| 45 | [Surprises](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.45#surprises) · Boule à facettes et spots, oreiller et doudou, coupe du chifoumi. |
| 46 | [Selfie clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.46#surprises) · Quatrième surprise, avec flash à retardement et grille sur deux colonnes. |
| 47 | [Selfie](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.47#surprises) · Flash et déclic pendant la pose. Légende consignée dans le carnet. |
| 48 | [Cinéma clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.48#surprises) · Le popcorn retombe encore après la séance. |
| 49 | [Cinéma](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.49#surprises) · Les mascottes tiennent le seau à tour de rôle. Les grains jaillissent du seau en mouvement. |
| 50 | [Partie de cartes clandestine](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.50#surprises) · L’as de cœur reste sur le front de la bleue. Six surprises disponibles chez MBolo. |
| 51 | [Goûter clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.51#surprises) · Les gâteaux disparaissent, les moustaches de crème restent. |
| 52 | [Maquillage clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.52#surprises) · Un seul œil maquillé et huit surprises chez MBolo. |
| 53 | [Lecture clandestine](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.53#surprises) · Un livre à l’envers et neuf surprises chez MBolo. |
| 54 | [Lecture clandestine](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.54#surprises) · La lectrice redresse son livre au dernier moment. |
| 55 | [Yoga clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.55#surprises) · Deux tapis, un poirier récalcitrant et dix surprises chez MBolo. |
| 56 | [Concert clandestin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.56#surprises) · Une baguette pour le rappel et onze surprises chez MBolo. |
| 57 | [Concert en son](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.57#surprises) · Guitare, batterie et POC avec trois volumes indépendants. |
| 58 | [Bulles de savon](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.58#surprises) · Douzième surprise et petit plop sur le nez. |
| 59 | [Échange de places](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.59#surprises) · Collision et saut de mouton chez MBolo. |
| 60 | [Sabotage](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.60#surprises) · La bleue déplace la frontière avec l’aide de la rose. |
| 61 | [Dessin interdit](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.61#surprises) · Deux gommes et une demi-moustache tenace. |
| 62 | [Espionnage](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.62#surprises) · Un coin soulevé et deux sifflements innocents. |
| 63 | [Dispute](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.63#surprises) · Une accolade, deux sourires et un regard noir. |
| 64 | [Dispute](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.64#surprises) · Les bras d’origine se retirent pendant l’accolade. |
| 65 | [Portrait du joueur](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.65#surprises) · Une caricature au recto et un cœur signé au verso. |
| 66 | [Tentative d’évasion](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.66#surprises) · Courte échelle et chute sur la complice. |
| 67 | [Évasion](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.67#surprises) · Un seau retourné sert de marchepied. |
| 68 | [Cartons](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.68#surprises) · Deux doublures et deux regards indiscrets. |
| 69 | [Confidence](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.69#surprises) · Un secret et un fou rire contagieux. |
| 70 | [Câlin](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.70#surprises) · Un cœur revient au dernier regard. |
| 71 | [Cadeau](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.71#surprises) · Une marguerite mal dissimulée. |
| 72 | [Réconfort](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.72#surprises) · Un mouchoir pour la bleue. |
| 73 | [Attente](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.73#surprises) · Elles bondissent à ton retour. |
| 74 | [Tu nous as manqué](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.74#surprises) · Les 26 surprises sont jouables. |
| 75 | [Pendant ton absence…](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.75#absence) · 26 photos, 28 légendes et replay chez MBolo. |
| 76 | [Bienvenue chez nous !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.76#bienvenue) · Première rencontre avec Plume et Bulle. |
| 77 | [Accueil](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.77#accueil) · L’île de Plume et Bulle, accès aux activités et reprise en cours de série. |
| 78 | [Pendant ton hésitation…](pendant-ton-hesitation.md) · Alors ? Plume regarde le bouton après cinq secondes. |
| 79 | [Coucou !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.79#accueil) · Bulle salue le joueur et Plume lui baisse le bras. |
| 80 | [La carte mystère](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.80#accueil) · Bulle tente de voir derrière la carte. |
| 81 | [Le bâillement contagieux](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.81#accueil) · Cinq secondes de calme entre les scènes. |
| 82 | [La courte échelle](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.82#accueil) · Bulle et Plume décrochent une étoile. |
| 83 | [La pêche aux nuages](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.83#accueil) · Une drôle de prise pour Bulle. |
| 84 | [Le déménagement](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.84#accueil) · Plume et Bulle prennent leurs quartiers d’été. |
| 85 | [On est là !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.85#accueil) · Plume aide Bulle à remettre le panneau à l’endroit. |
| 86 | [Le pique-nique](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.86#accueil) · Un troisième convive pour la dernière fraise. |
| 87 | [La nuit tombe !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.87#accueil) · La fourmi retrouve Plume et Bulle au coin du feu. |
| 88 | [La civilisation](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.88#accueil) · Première récolte au potager de l’île. |
| 89 | [L’installation définitive](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.89#accueil) · La fourmi conteste le recensement. |
| 90 | [Bienvenue chez nous !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.90#bienvenue) · Miette rejoint officiellement Plume et Bulle. |
| 91 | [Par ici !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.91#accueil) · Plume désigne Jouer. Gustave compte les chargements du Labo. |
| 92 | [Le trampoline](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.92#accueil) · Bulle saute sur Jouer. Plume intervient en plein vol. |
| 93 | [Le trampoline à ressorts](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.93#accueil) · Trois ressorts et une quatrième tentative vite interrompue. |
| 94 | [Un petit coup de pousse](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.94#accueil) · Plume et Bulle poussent ensemble et basculent sur l’île. |
| 95 | [Ça va briller !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.95#accueil) · Un chiffon, des lunettes de soleil et une empreinte de trop. |
| 96 | [Suivez la flèche !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.96#accueil) · Bulle salue son public sous le regard embarrassé de Plume. |
| 97 | [Une petite faute de frappe](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.97#accueil) · Miette et Bulle préfèrent manger. |
| 98 | [La demande de mutation](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.98#accueil) · Bulle fait sa valise. Miette retrouve le doudou. |
| 99 | [Pendant ton hésitation…](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.99#hesitation) · Accès direct aux 19 scènes chez MBolo. |
| 100 | [Accueil aléatoire](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.100#accueil) · 18 scènes mélangées, pauses croissantes et mutation finale. |
| 101 | [Pris sur le fait !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.101#hesitation) · Quatre réactions du trampoline, scène 14. |
| 102 | [Miette prise sur le fait](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.102#hesitation) · Scène 18, autocollant en fuite. |
| 103 | [La pêche aux nuages](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.103#hesitation) · Scène 6, la chaussette suit Plume en partie. |
| 104 | [La courte échelle](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.104#hesitation) · Scène 5, l’étoile suit Bulle en partie. |
| 105 | [La nuit tombe !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.105#hesitation) · Scène 10, le pompon tombe devant l’œil de Bulle en partie. |
| 106 | [Ça va briller !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.106#hesitation) · Scène 16, Plume baisse ses lunettes pour lire le mot. |
| 107 | [Une petite faute de frappe](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.107#accueil) · Cinquième souvenir, Miette traverse la partie avec son autocollant. |
| 108 | [Le déménagement](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.108#hesitation) · Scène 7, la chaise se replie sur Plume. |
| 109 | [On est là !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.109#hesitation) · Scène 8, Bulle présente « PRÊTS ! » à l’envers. |
| 110 | [Le pique-nique](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.110#hesitation) · Scène 9, Miette emporte la nappe entière. |
| 111 | [La civilisation](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.111#hesitation) · Scène 11, la cheminée trahit Plume et Bulle. |
| 112 | [L’installation définitive](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.112#hesitation) · Scène 12, Miette compte le joueur parmi les habitants. |
| 113 | [Par ici !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.113#hesitation) · Scène 13, Bulle enroule le bras de Plume. |
| 114 | [Un petit coup de pousse](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.114#hesitation) · Scène 15, les quatre pieds en l’air et un rebond de plus pour Bulle. |
| 115 | [Suivez la flèche !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.115#hesitation) · Scène 17, Plume applaudit le joueur sous les yeux de Bulle. |
| 116 | [Alors ?](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.116#hesitation) · Scène 1, Plume sursaute et affiche un sourire en deux temps. |
| 117 | [Coucou !](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.117#hesitation) · Scène 2, la main de Bulle salue encore après la sortie du duo. |
| 118 | [La carte mystère](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.118#hesitation) · Scène 3, la carte retombe sur le nez de Bulle. |
| 119 | [Le bâillement contagieux](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.119#hesitation) · Scène 4, Bulle garde ses joues de hamster. |
| 120 | [La demande de mutation](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.120#hesitation) · Miette annule la demande. Les 19 réactions sont jouables. |
| 121 | [Images et polices](atelier/ressources.md) · 105 fichiers séparés, album et impression PNG préservés. |
| 122 | [Sons](atelier/sons.md) · Sept fichiers PCM séparés, mixage et synthèse conservés. |
| 123 | [Styles](atelier/styles.md) · 23 feuilles ordonnées et contrôle des poses dans les deux orientations. |
| 124 | [JavaScript](atelier/modules.md) · 27 scripts, sélection et lecture séparées, fin de scène et retour à la fiche. |
| 125 | [Jeu et Atelier](atelier/interfaces.md) · Réglages directs, relectures personnelles et essais MBolo isolés. |

[Consulter tout l’historique du fichier sur GitHub](https://github.com/ugadavid/tquelgenre/commits/main/swipe/labo/index.html)
