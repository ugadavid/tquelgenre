# TQG-PED-007 · Les Coulisses de TQuel Genre ?

[Retour à la méthode](../README.md) · [Maquette HTML autonome](TQuelGenre-Coulisses.html)

Sur GitHub, ouvre le fichier HTML et utilise **Download raw file**. Si GitHub propose directement **Download**, clique dessus. Ouvre ensuite le fichier téléchargé dans Chrome ou Edge. Les données, les polices et les illustrations sont intégrées. Aucun serveur ni accès au Labo n’est nécessaire.

## Faire un tour avec le plombier

Dans **Atlas**, ouvre la scène 02 « D’où vient l’eau ? », puis **un tuyau**. Parmi les sept exemples, retrouve le bon tuyau pour trouver un plombier pas cher. Déplie la définition si besoin. Clique sur **Modifier**, puis sur **Retour** trois fois. Tu dois retrouver successivement le mot, la scène et l’Atlas. La croix ferme toutes les fenêtres superposées. La touche `/` ouvre la recherche hors des champs de saisie.

| Espace | Ce que tu peux essayer |
| --- | --- |
| Atlas | Parcourir 30 univers et 300 situations. Seule la fuite d’eau (13.06) est détaillée. Ses 12 scènes contiennent chacune 6 cartes. Le cœur ajoute une scène aux favoris. |
| Dictionnaire | Filtrer les 72 noms par genre et par texte. Cherche « siphon », passe à la Galerie puis reviens avec Retour. Le filtre et les neuf exemples du siphon doivent être retrouvés. |
| Atelier | Corriger une définition ou un exemple, ajouter une phrase, la mettre en premier ou la retirer. Clique sur Enregistrer avant de changer de mot. |
| Studio | Filtrer les 471 textes du catalogue initial. Pour une prise, autorise le micro si le navigateur le demande, écoute puis télécharge le son avant de changer de texte ou de quitter le Studio. |
| Galerie | Consulter les dix propositions et essayer une image PNG, JPEG ou WebP de 400 000 octets au maximum par fichier. |
| Observatoire | Examiner les indicateurs du corpus et suivre les corrections. Le corpus initial compte 239 exemples. |
| Diffusion | Essayer une carte sans score et exporter les scènes et fiches actuelles en JSON. Aucune publication automatique. |

## Garder ses essais

Les fiches enregistrées, les favoris et les images d’essai utilisent le stockage du navigateur (`tqg_coulisses_v1`). En session temporaire, les changements disparaissent à la fermeture. Déplacer le HTML, changer de navigateur ou vider le stockage peut rendre les essais inaccessibles. Le bouton D donne accès aux préférences et à l’effacement des essais locaux.

Exporte les corrections avant de changer de fichier. Le JSON ne contient ni images, ni sons, ni favoris. La maquette ne propose pas de réimport. Les corrections ne réécrivent ni [la base du plombier](../relationnel/plombier.sqlite), ni [le catalogue sonore](../patrimoine/README.md). Le Studio garde les textes initiaux.

## Référence graphique et recette

Cette archive conserve la maquette validée avec le bouton Retour, sans modification du HTML. La mention TQG-PED-006 dans les préférences correspond à la version embarquée. TQG-PED-007 désigne son archivage et sa documentation. Les illustrations des scènes appartiennent à l’interface et restent distinctes des images à préparer dans la Galerie.

- Source pédagogique au commit `df4e1fe7aad0dc7d80363d7f7e8db7131ea6e99c`.
- Fichier de 2 649 198 octets. SHA-256 `0d2025170cfeb5a587c8824531ee95df36d4b359b3a44ac4f14d84b797162805`.
- Sous PowerShell, dans le dossier du fichier, exécuter `Get-FileHash .\TQuelGenre-Coulisses.html -Algorithm SHA256` et comparer la valeur Hash.
- Navigation vérifiée dans Chrome sur l’aperçu local, dont les deux parcours ci-dessus. La prise de son sur microphone physique reste à tester.
