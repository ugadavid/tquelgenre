# Les films de TQuel Genre ?

[Voir La fraise](https://ugadavid.github.io/tquelgenre/cinema/fraise.html) · [Le voyage interactif de l’Atelier](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=020&scene=arch.voyage#bureau)

## TQG-SOC-007 · Les 44 affiches

[Collection](https://ugadavid.github.io/tquelgenre/cinema/collection/) · [La triche](https://ugadavid.github.io/tquelgenre/cinema/collection/#triche)

Onze illustrations en quatre mises en page JPEG. Les dessins de 640 × 800 ou 793 × 992 sont agrandis pour les exports. Les onze originaux en 4:5 gardent le cadrage complet. Le billet horizontal, le talon carré et le bandeau vertical préservent les visages et les accroches.

## TQG-SOC-006 · La galerie des affiches

[Voir les neuf propositions](https://ugadavid.github.io/tquelgenre/cinema/affiches/) · [Voir « Moi ? »](https://ugadavid.github.io/tquelgenre/cinema/affiches/#triche-complicite)

La fraise, La triche et Le grand voyage ont chacun trois affiches d’essai au format 4:5 (PNG, 640 × 800). Cinéma présente le film, Complicité privilégie une expression et Curiosité pose une question. Les illustrations ont été générées à partir des dessins des films. Aucune direction artistique n’est encore validée.

Cliquer sur une affiche pour l’agrandir et la télécharger. Les flèches du clavier ou un glissement sur l’image font défiler les affiches visibles. Échap ferme la vue. Le cœur retient une proposition par film dans le navigateur. Mes choix les regroupe et Copier mes choix prépare le texte de la sélection. Aucun vote n’est envoyé au serveur.

## TQG-SOC-005 · Les 44 MP4

[Ouvrir le lecteur](https://ugadavid.github.io/tquelgenre/cinema/exports/) · [La triche en vertical](https://ugadavid.github.io/tquelgenre/cinema/exports/#triche/9x16) · [Le grand voyage en paysage](https://ugadavid.github.io/tquelgenre/cinema/exports/#voyage/16x9)

Choisir un titre dans le menu ou dans la rangée de vignettes. Changer de film garde le format et revient au début. Changer de format conserve la position. Chaque repère ouvre une scène. Le lien dans la barre d’adresse partage le film et le format. Les anciens liens de La fraise restent valables.

Le lecteur assemble le MP4 sélectionné à la demande et conserve en mémoire jusqu’à quatre vidéos. Le téléchargement fournit un fichier complet. Les dimensions sont celles du tableau SOC-004. La piste AAC vient de chaque film original. Le grand voyage conserve le mixage sans voix off.

| Films | Durée | Images par format |
|---|---:|---:|
| La fraise à La sieste | 29,6 s | 888 |
| La mutation | 33 s | 990 |
| Le grand voyage | 60 s | 1 800 |

Pour régénérer les dix nouveaux films avec les dépendances indiquées en SOC-004, exécuter `python cinema/exports/serie.py` puis `python cinema/exports/catalogue.py`. Utiliser le même dossier OUTPUT pour les deux commandes. Un dossier vide permet un rendu complet. Le premier script reprend les fichiers manquants et accepte aussi des numéros, par exemple `python cinema/exports/serie.py 7 8` pour La triche et La sieste. Le second script actualise les vignettes, les morceaux de 3 000 000 octets et les données du lecteur. Les originaux de La fraise peuvent rester sous leur forme segmentée.

## TQG-SOC-004 · La fraise en MP4

[Voir les quatre exports](https://ugadavid.github.io/tquelgenre/cinema/exports/) · [Ouvrir en vertical](https://ugadavid.github.io/tquelgenre/cinema/exports/#9x16)

Le lecteur garde la position quand on change de format. Il rassemble les morceaux du format sélectionné dans le navigateur. Le bouton de téléchargement fournit un MP4 complet.

Les quatre exports utilisent le dessin recomposé de SOC-003, avec ses marges par défaut et sans habillage de réseau social. Chaque film contient 888 images sur 29,6 secondes en H.264 à 30 images/s et la piste AAC de fraise.m4a sans réencodage.

| Format | Dimensions en pixels |
|---|---|
| Paysage | 1920 × 1080 |
| Vertical | 1080 × 1920 |
| Carré | 1080 × 1080 |
| Portrait | 1080 × 1350 |

Pour refaire les rendus à partir de cette version du dépôt, installer Python, Playwright avec Chromium et FFmpeg avec libx264. Depuis la racine, lancer `python cinema/exports/fraise.py`. La variable OUTPUT permet de choisir la destination et CHROMIUM le chemin du navigateur.

## TQG-SOC-003 · Recomposition des onze films

[Comparer les six manches](https://ugadavid.github.io/tquelgenre/cinema/atelier.html#triche) · [Voir le tampon de Miette](https://ugadavid.github.io/tquelgenre/cinema/atelier.html#mutation) · [Survoler les îles](https://ugadavid.github.io/tquelgenre/cinema/atelier.html#voyage)

Le bouton **Recomposé** adapte chaque scène aux proportions de la zone utile en 16:9, 9:16, 1:1 et 4:5. Les cartes et les personnages du Canapé, de La fourmi et d’Après-midi ont des trajectoires distinctes. Les trois scènes clandestines séparent instruments et alerte, livres et regards, écran et spectateurs. La triche rapproche les joueurs puis espace les cinq as et la fraise. La sieste maintient le coussin sous les dormeurs. La mutation déplace le formulaire, les réactions et la bulle finale.

Le grand voyage conserve le son du montage de 60 secondes. Les plans de 14 à 38 secondes sont redessinés depuis le moteur de jeu des personnages et de vol. Les six escales de 38 à 50 secondes reprennent les dessins animés des îles avec leur propre disposition. Les plans d’ouverture, de retour et de générique utilisent le montage vidéo, des cadrages animés, des prolongements de ciel et un espacement variable entre le logo et la valise. Les repères des escales visent le milieu de chaque visite.

Il s’agit d’un comparateur interactif. Les dimensions affichées indiquent les cibles de diffusion. Les films d’origine sont inchangés.

## TQG-SOC-002 · Utilisation du comparateur

[Ouvrir l’atelier](https://ugadavid.github.io/tquelgenre/cinema/atelier.html) · [La triche](https://ugadavid.github.io/tquelgenre/cinema/atelier.html#triche) · [Le grand voyage](https://ugadavid.github.io/tquelgenre/cinema/atelier.html#voyage)

Choisir un film dans la bande de vignettes ou le menu. Les quatre vues partagent la même horloge et une seule bande-son. La première lecture démarre au début, sauf si un repère ou le curseur a déjà été utilisé.

Le recadrage brut remplit chaque cadre. Le mode Recomposé de la version 003 remplace le mode Plan entier de la version 002. En mode Manuel, choisir le format et ajuster le zoom et la position. Chaque couple film et format garde ses réglages jusqu’au rechargement. Les interfaces et les zones masquées sont des simulations indicatives.

## TQG-SOC-001 · La fraise sur quatre écrans

[Ouvrir la maquette](https://ugadavid.github.io/tquelgenre/cinema/formats.html) · [Retrouver le film original](fraise.html)

Le fichier autonome formats.html intègre le dessin, les personnages, la police et la bande-son de La fraise. Un seul lecteur audio pilote les quatre canevas pendant 29,6 secondes. La première lecture part de zéro. Les repères et le curseur permettent de choisir un autre départ.

Comparer les modes Recomposé et Recadrage brut au même instant. Le second centre le plan original dans chaque cadre. Dans le premier, les personnages, les cartes, le texte et les accessoires sont repositionnés dans la zone utile. Les entrées et sorties traversent volontairement les bords. Agrandir une vue avec son bouton et appuyer sur Échap pour revenir aux quatre cadres.

Les valeurs 1920 × 1080, 1080 × 1920, 1080 × 1080 et 1080 × 1350 indiquent les dimensions cibles. Les zones de risque et les commandes sociales sont des simulations réglables, sans garantie de correspondance aux interfaces réelles. Les marges sociales sont communes aux trois formats de téléphone. L’atelier ne publie rien sur les réseaux.

## TQG-CINE-011G · Le grand voyage

[Regarder le film](https://ugadavid.github.io/tquelgenre/cinema/voyage.html) · 1 min · 1 800 images · 1280 × 720 · 30 images/s

Le lecteur présente le montage 011F approuvé, avec musique et bruitages. La voix off reste à enregistrer. Le texte facultatif se trouve dans le lecteur et dans le [fichier SRT](grand-voyage/Voix-off.srt). Le volet Studio fournit le kit ZIP avec les pistes WAV séparées et les consignes de prise.

La pancarte arrive à 9 s, le départ à 14 s et la découverte de l’archipel à 35 s. Après les six escales, attendre la fin du logo pour retrouver Miette.

Le navigateur réunit les huit parties de chaque fichier à la demande et vérifie leur empreinte sur HTTPS avant lecture ou téléchargement. Pour reconstituer les originaux depuis la racine du dépôt sous Bash, utiliser les commandes suivantes.

```sh
cat cinema/grand-voyage/film.0[0-7] > TQG-CINE-011F-Le-grand-voyage.mp4
cat cinema/grand-voyage/studio.0[0-7] > TQG-CINE-011F-Studio.zip
```

## TQG-CINE-001 · La fraise

Premier spot sans dialogue. Le format retenu pour cet essai est le 16:9, 1280 × 720, 30 images/s. Le film dure 29,6 secondes avec le gag après le logo. Dans le lecteur, cliquer ou utiliser Espace pour suspendre et reprendre. Le son démarre sur demande. Le navigateur synchronise le dessin sur la piste sonore.

| Repère | Mise en scène |
|---|---|
| 0 s | Sur la musique, la fraise occupe tout le cadre. |
| 1,6 s | Recul de caméra. Miette s’approche, sous le charme. |
| 5 s | Découverte du plateau, Plume à gauche et Bulle à droite. |
| 7,2 s | La carte FRAISE surgit entre les deux genres. |
| 9,4 s | Bulle prend son élan et envoie la carte du côté masculin. |
| 11,9 s | LE FRAISE. La musique s’arrête. Après le bruit de la carte, presque quatre secondes de silence. |
| 12,4 s | Gros plan sur la paupière de Miette et son antenne qui tremble. |
| 16 s | Une goutte de sueur trahit Bulle. La carte repart vers le féminin. |
| 18,4 s | LA FRAISE. La musique revient. Miette embrasse le fruit. |
| 21,9 s | Logo et signature « Il y a des erreurs qu’il vaut mieux éviter. » |
| 25,5 s | Miette revient en courant chercher la fraise oubliée et repart avec elle sur la tête. |

### Fabrication

Le film emploie la planche originale du duo et la police du Labo. Miette reprend la silhouette de la fourmi du pique-nique avec un œil, une paupière, des pattes et des antennes articulés pour le gros plan. La fraise reprend le tracé du jeu. Les déplacements de caméra et les expressions sont dessinés sur une chronologie Canvas. La musique instrumentale et les bruitages originaux ont été générés avec Sound. Les deux prises de travail sont conservées séparément. Le mixage final est fourni dans ce dossier.

Depuis la racine du dépôt, avec Playwright, Chromium et FFmpeg installés, exécuter les commandes suivantes. Définir CHROMIUM si le navigateur n’est pas à l’emplacement par défaut.

```sh
python cinema/test.py
python cinema/render.py
ffmpeg -i film.mp4 -i cinema/fraise.m4a -c copy -movflags +faststart TQG-CINE-001-La-fraise.mp4
```

Le rendu produit 888 images. Vérifier le sens de lecture féminin à gauche et masculin à droite, la correction avant le logo et les pattes de Miette après le logo. Pour remonter le son avec les deux prises WAV privées, utiliser `python cinema/mix.py musique.wav bruitages.wav` avec NumPy et SciPy puis encoder mix.wav en AAC à 128 kbit/s. Aucune connexion au Jeu, au compteur ou au corpus. Le retour arrière consiste à retirer le dossier et son lien dans le README principal.

## TQG-CINE-002 · Le canapé

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/canape.html) · 29,6 s · 1280 × 720 · 30 images/s

Plume et Bulle tentent deux fois de franchir la porte. À 6 s, LA reçoit une croix rouge. À 7,2 s, disparition du meuble et double chute. À 12,25 s, LE CANAPÉ est validé. La musique se coupe à 14 s. Les regards montent l’un après l’autre. Impact à 18,55 s. Miette s’installe, puis revient après le logo avec son goûter.

```sh
SPOT=canape python cinema/test.py
SPOT=canape python cinema/render.py
ffmpeg -i canape.mp4 -i cinema/canape.m4a -c copy -movflags +faststart TQG-CINE-002-Le-canape.mp4
```

Le lecteur utilise le mixage fourni. Pour le reconstruire depuis les prises privées Sound, lancer `python cinema/mix2.py musique24.wav effets9.wav effets7.wav` (dernière prise commune avec La fraise), puis encoder mix2.wav en AAC à 128 kbit/s. Le jeu et son compteur restent indépendants des films.

## TQG-CINE-003 · La fourmi

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/fourmi.html) · 29,6 s · 1280 × 720 · 30 images/s

Miette hésite entre LA et LE. Deux dictionnaires atterrissent à 3,23 et 6,98 s. À 10,55 s, sa monture dorée grossit le mot entre FOURCHE et FOURNEAU. Plume glisse FOURMI à gauche. La musique s’interrompt à 15,2 s. Les lunettes descendent. « Je savais. » Après la signature, Miette remplace LA par MA devant la fraise.

### Recette et reproduction

Contrôler le cadrage de l’œil au-dessus du dictionnaire, la validation de LA FOURMI et le retour de Miette après le logo. Le lecteur se lance au clic et se met en pause avec Espace. Le rendu utilise le même dessin que le lecteur et le mixage AAC livré.

```sh
SPOT=fourmi python cinema/test.py
SPOT=fourmi python cinema/render.py
ffmpeg -i fourmi.mp4 -i cinema/fourmi.m4a -c copy -movflags +faststart TQG-CINE-003-La-fourmi.mp4
```

Pour refaire le mixage à partir des prises Sound privées, exécuter `python cinema/mix3.py musique24.wav livres9.wav effets7.wav` puis encoder mix3.wav en AAC à 128 kbit/s. Les effets de sept secondes viennent du premier film. Aucune modification du Labo ni du compteur.

## TQG-CINE-004 · Après-midi

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/apres-midi.html) · 29,6 s · 1280 × 720 · 30 images/s

Bulle obtient UN APRÈS-MIDI à droite dès 2,15 s. Plume obtient UNE APRÈS-MIDI à gauche à 5,1 s. Les deux formes sont admises. Après dix essais, les deux cartes restent affichées ensemble. Miette met fin au débat avec sa pancarte à 18,3 s. Après le logo, elle applique son verdict au goûter.

### Recette et reproduction

Contrôler la lisibilité des deux articles, le regard croisé, les deux coches, la pancarte et les deux fraises. Le lecteur et le rendu utilisent les mêmes dessins et la même piste son.

```sh
SPOT=apres-midi python cinema/test.py
SPOT=apres-midi python cinema/render.py
ffmpeg -i apres-midi.mp4 -i cinema/apres-midi.m4a -c copy -movflags +faststart TQG-CINE-004-Apres-midi.mp4
```

Le mixage est fourni. Pour le reconstruire depuis les prises Sound privées, lancer `python cinema/mix4.py musique26.wav effets9.wav effets7.wav` puis encoder mix4.wav en AAC à 128 kbit/s. Les effets viennent du Canapé et de La fraise.

## Campagne 1 · C’est pourtant simple !

Le genre d’un nom provoque une conséquence complètement disproportionnée. Le premier épisode est **La fraise**. Le deuxième est **Le canapé**. Le troisième est **La fourmi**. Le quatrième est **Après-midi**.

- **Le canapé**. Plume et Bulle essaient de faire entrer un énorme canapé dans une maison. Mauvaise réponse, le canapé disparaît. Chute sur les fesses. Bonne réponse, il réapparaît… sur elles. « Le français, ça se travaille. Le mobilier aussi. »
- **La fourmi**. Miette hésite devant FOURMI. Elle ouvre un dictionnaire, puis un deuxième, puis sort ses lunettes. Plume pousse la carte vers le féminin. Miette est profondément vexée. « Même les spécialistes ont parfois besoin de s’entraîner. »
- **Après-midi**. Bulle propose le masculin et Plume le féminin. Les deux réponses sont acceptées. Elles recommencent encore et encore. Miette brandit « OUI, LES DEUX ! ». « Le français réserve de belles surprises. »

## Campagne 2 · Pendant que vous apprenez…

Signature commune « TQuel Genre ? Vous allez finir par les aimer. » Adapter les scènes existantes en spots autonomes.

### TQG-CINE-005 · Le concert clandestin

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/concert.html) · 29,6 s · 1280 × 720 · 30 images/s

Plume joue de la batterie, Bulle de la guitare. Miette donne l’alerte et le groupe se tait à 13,2 s. Les instruments disparaissent. La baguette continue seule sa trajectoire. À 17,5 s (image 525, numérotation depuis zéro), elle touche la tête de Plume. Après le logo, Miette s’offre un rappel.

Le POC original du Labo est lu en mono signé 16 bits petit-boutiste à 24 kHz. Le mixage le rééchantillonne à 48 kHz sans superposer aucun autre son à l’impact. Le rappel reprend la batterie du jeu. Les assets du Labo restent inchangés.

```sh
SPOT=concert python cinema/test.py
SPOT=concert python cinema/render.py
ffmpeg -i concert.mp4 -i cinema/concert.m4a -c copy -movflags +faststart TQG-CINE-005-Le-concert-clandestin.mp4
```

Le lecteur utilise la piste AAC fournie. Pour refaire le mix depuis les prises Sound privées, lancer `python cinema/mix5.py musique22.wav effets7.wav` puis encoder mix5.wav en AAC à 128 kbit/s. Contrôler la coupure du groupe, la trajectoire, le POC isolé et le rappel.

### TQG-CINE-006 · La lecture clandestine

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/lecture.html) · 29,6 s · 1280 × 720 · 30 images/s

Plume et Bulle dévorent Miette Superstar. Miette donne l’alerte. La revue disparaît, remplacée par LA LUNE et LE SOLEIL. Plume regarde le livre de Bulle. Le titre, les chiffres et le marque-page de Bulle restent à l’envers jusqu’à 19,65 s. Le demi-tour se termine à 20,06 s, juste avant le logo à 20,65 s. Miette propose sa propre méthode après le logo.

```sh
SPOT=lecture python cinema/test.py
SPOT=lecture python cinema/render.py
ffmpeg -i lecture.mp4 -i cinema/lecture.m4a -c copy -movflags +faststart TQG-CINE-006-La-lecture-clandestine.mp4
```

Contrôler le sens du livre à 19,6 s et à 20,2 s, le bruit du papier pendant le demi-tour et la réplique de Miette. Le mixage AAC est fourni. Pour le reconstruire depuis les prises Sound privées, lancer `python cinema/mix6.py musique23.wav livres9.wav effets7.wav` puis encoder mix6.wav en AAC à 128 kbit/s.

### TQG-CINE-007 · Le cinéma clandestin

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/cinema.html) · 29,6 s · 1280 × 720 · 30 images/s

Sur l’écran, Miette poursuit une fraise géante. Plume tient le seau. À l’alerte, l’écran et le seau disparaissent en moins d’une seconde. Trente-quatre grains retombent devant les deux complices qui sourient déjà. Dans la salle, Miette ajuste sa position à 18,64 s. Le dernier grain arrive à 20 s et reste visible entre ses mandibules avant le CROC. Après le logo, elle réclame la suite.

```sh
SPOT=cinema python cinema/test.py
SPOT=cinema python cinema/render.py
ffmpeg -i cinema.mp4 -i cinema/cinema.m4a -c copy -movflags +faststart TQG-CINE-007-Le-cinema-clandestin.mp4
```

Contrôler le seau au premier plan, la chute après disparition de l’écran, la prise à 20,1 s et le croquement à 20,24 s. Le mixage AAC est fourni. Pour le reconstruire depuis les prises Sound privées, lancer `python cinema/mix7.py musique21.wav popcorn7.wav effets7.wav` puis encoder mix7.wav en AAC à 128 kbit/s.

### TQG-CINE-008 · La triche

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/triche.html) · 29,6 s · 1280 × 720 · 30 images/s

Miette donne l’alerte. Plume et Bulle cachent leur jeu, mais l’as de cœur se colle sur le front de Bulle à 8,48 s. Elle louche. À 13,42 s, passage en vue de dessus. Les six manches de Miette révèlent successivement quatre as, un deuxième as de cœur et une fraise. Garder la dernière carte pour le plan après le logo.

```sh
SPOT=triche python cinema/test.py
SPOT=triche python cinema/render.py
ffmpeg -i triche.mp4 -i cinema/triche.m4a -c copy -movflags +faststart TQG-CINE-008-La-triche.mp4
```

Contrôler la trajectoire, les deux yeux sous la carte, le décompte des six manches et le retournement après le logo. Pour reconstruire le mixage AAC fourni depuis les prises Sound privées, lancer `python cinema/mix8.py musique22.wav papier9.wav effets7.wav` puis encoder mix8.wav à 128 kbit/s.

### TQG-CINE-009 · La sieste

[Voir le film](sieste.html) · 29,6 s · 1280 × 720 · 30 images/s

Tapotements, plume, réveil et cymbales échouent. Le biscuit craque à 18,60 s. Après le logo, à 24,50 s, Plume dort et les deux complices préparent leurs cymbales.

```sh
SPOT=sieste python cinema/test.py
SPOT=sieste python cinema/render.py
ffmpeg -i sieste.mp4 -i cinema/sieste.m4a -c copy -movflags +faststart TQG-CINE-009-La-sieste.mp4
```

Le mixage est fourni. Pour le reconstruire avec la prise originale privée, lancer `python cinema/mix9.py musique22.wav` puis encoder mix9.wav en AAC à 128 kbit/s.

### TQG-CINE-010 · La mutation

[Voir le film](https://ugadavid.github.io/tquelgenre/cinema/mutation.html) · 33 s · 1280 × 720 · 30 images/s

Bulle part avec sa valise et oublie son doudou. Miette le soulève et le porte jusqu'au retour de Bulle. Après les retrouvailles, Miette suspend la mutation à 19,12 s. Après le logo, elle annule la nouvelle demande à 27,98 s, en pleine rédaction du motif. Plume proteste.

```sh
SPOT=mutation python cinema/test.py
SPOT=mutation python cinema/render.py
ffmpeg -i mutation.mp4 -i cinema/mutation.m4a -c copy -movflags +faststart TQG-CINE-010-La-mutation.mp4
```

Le lecteur utilise la piste AAC fournie. Pour refaire le mixage avec la prise Sound privée, lancer `python cinema/mix10.py musique33.wav` puis encoder mix10.wav en AAC à 128 kbit/s. Le doudou vient de la scène de l’île du Labo (bear98).

### Programme de la campagne

1. **Le concert**. Au retour du joueur, dissimulation des instruments et dernier POC sur la tête.
2. **La lecture**. Bulle retourne son livre au tout dernier moment.
3. **Le cinéma**. L’écran est caché, le popcorn continue de retomber.
4. **La triche**. Une carte reste collée sur le front de Bulle.
5. **La sieste**. Plume tente désespérément de réveiller sa complice.
6. **La mutation**. Miette tamponne la demande de Bulle.

## Campagne 3 · Le film institutionnel

Adapter le grand voyage en film de 45 à 60 secondes. Montrer la pancarte APRÈS-MIDI puis l’île qui décolle, la traversée et la découverte de l’archipel. Proposition de voix off à retravailler pour rappeler que les deux genres sont admis pour « après-midi ».

> Une langue, c’est un monde. Un monde peuplé de milliers de mots. Certains sont masculins. D’autres sont féminins. Et parfois… personne ne semble vraiment d’accord.
>
> Heureusement, vous ne voyagerez pas seul.
>
> TQuel Genre ? Le français, toute une aventure.

## Déclinaisons envisagées

Conserver le trio et ses expressions, les cartes, les décors illustrés et vectoriels, avec zooms, travellings, panoramiques et profondeur de champ. Prévoir musique originale, bruitages synchronisés, générique et gags après le logo. Recomposer les plans selon la diffusion. Le 16:9 sert à la vitrine, à YouTube et aux présentations. Le 9:16 servira aux Shorts, Reels et TikTok, le carré aux publications sociales. Aucune diffusion sur les réseaux n’est programmée.
