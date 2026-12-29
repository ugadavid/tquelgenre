# TQG-PED-005 · Les 72 cartes à l’épreuve

> **Archive du premier audit.** Les résultats et les commandes ci-dessous correspondent au [commit de PED-005](https://github.com/ugadavid/tquelgenre/tree/8df7d66313da9517059d86ad42ab813c5c07009b/pedagogie/relationnel). [Consulter les résultats et la base actuels](usages.md).

[Base SQLite à télécharger](https://github.com/ugadavid/tquelgenre/blob/8df7d66313da9517059d86ad42ab813c5c07009b/pedagogie/relationnel/plombier.sqlite) · [Cartes originales](https://github.com/ugadavid/tquelgenre/blob/8df7d66313da9517059d86ad42ab813c5c07009b/pedagogie/situations/13-06/cartes.md) · [Relecture structurée](https://github.com/ugadavid/tquelgenre/blob/8df7d66313da9517059d86ad42ab813c5c07009b/pedagogie/relationnel/revue.tsv) · [Import et tests](https://github.com/ugadavid/tquelgenre/blob/8df7d66313da9517059d86ad42ab813c5c07009b/pedagogie/relationnel/plombier.py) · [Modèle](README.md)

**72 cartes conservées, 66 proposées au glissé, 6 orientées ailleurs.** La comparaison des genres avec la grille rédigée pour cette recette ne révèle aucune inversion. Une réponse correcte dans la base peut néanmoins être donnée par l’indice, ou accompagnée d’une phrase qui contredit la scène.

| Avis de première relecture | Nombre | Traitement |
| --- | ---: | --- |
| OK | 29 | Admissibles, sans réserve locale relevée |
| R | 37 | Admissibles pour l’essai, avec une proposition de révision |
| X | 6 | Cinq en exploration, une en accord, hors score binaire |

Les 37 réserves ne sont pas 37 fautes de français. Elles vont du manque de naturel à un changement de point de vue. Les six exclusions sont des choix éditoriaux prudents. La relecture a été faite dans ce chantier, sans second évaluateur ni essai auprès d’apprenants.

## Six cartes à revoir avant de les noter

- **02A · robinet** — Le pronom objet « le » révèle le masculin avant la réponse. On tourne la poignée pour faire couler l’eau.
- **04C · sinistre** — La déclaration est présentée comme une condition pour qu’un sinistre existe. Événement qui a causé les dommages que je signale.
- **07A · siphon** — « sec » peut signifier vide à l’intérieur alors que l’indice décrit une garde d’eau. Sous l’évier, de l’eau y reste pour bloquer les odeurs. → L’extérieur du siphon est sec.
- **08E · pression** — Force et pression sont confondues dans l’indice. Ce que mesure un manomètre, par exemple en bars. → La pression est revenue à la normale.
- **08F · écoulement** — L’indice évoque l’évacuation normale et l’exemple une fuite persistante. Le dialogue annonce une évacuation régulière. L’eau repart par le siphon. → L’écoulement est régulier.
- **10F · pièce jointe** — « jointe » affiche déjà le féminin. Risque de mesurer le décodage de l’accord. Masquer l’adjectif au glissé, puis faire compléter « une pièce joint… » en activité d’accord.

## Un joueur peut-il réussir sans connaître le genre ?

Oui, si on présente les cartes dans l’ordre et que la correction est visible après chaque essai. Après la première carte, jouer le genre opposé à la dernière **bonne réponse affichée** donne les résultats suivants.

| Ordre | Transitions gagnantes | Taux hors première réponse |
| --- | ---: | ---: |
| 72 cartes du document | 59/71 | 83,1 % |
| 66 cartes de la sélection SQL intégrale | 49/65 | 75,4 % |

Les scènes 03, 04, 05, 06, 08, 09 et 10 alternent intégralement. Le total de 36 féminins et 36 masculins masquait cette régularité. Le filtre laisse 34 féminins et 32 masculins. Ce test ne décrit pas l’ordre réel du Labo, où ces cartes ne sont pas intégrées. Conserver la chronologie pour le récit. Pour une épreuve autonome, mélanger les cartes sélectionnées, conserver l’ordre effectivement joué et examiner aussi les séries de réponses identiques. Ne pas imposer une alternance pour équilibrer.

## Autres faiblesses de la série

- **Priorité.** La règle « A et B d’abord » place *goutte* avant *évier* et *majoration* avant *déplacement*. Pourtant la séance de deux minutes demande *évier* et *déplacement*. Faire choisir les priorités selon l’action « obtenir une visite » ou « vérifier la facture ». La base reproduit encore le duo de départ.
- **Temps du récit.** L’exercice demande de parler de travaux terminés avec « Le remplacement est prévu ». La vétusté est présentée comme acquise alors que l’offre ne détaille pas ce calcul. Les variantes doivent annoncer les changements d’hypothèse.
- **Rôle.** « Donnez-moi une adresse complète » prépare surtout à comprendre le professionnel. Pour préparer l’appel, faire produire « Je vous donne mon adresse complète ». Distinguer compréhension et production dans la prochaine édition.
- **Indices.** Un contexte peut convenir à plusieurs noms. Si le mot reste visible, cela n’empêche pas forcément de travailler le genre. Pour une devinette sans le mot, accepter plusieurs solutions ou préciser l’indice. Un terme épicène comme *amiable* ne donne pas le même indice que *jointe*.
- **Couverture.** Les dialogues contiennent aussi *eau*, *prix*, *duplicata* et *versement*. Aucun n’est une carte autonome du lot. Les mentionner comme candidats, sans porter artificiellement le total au-delà de 72.

## Réemploi et traçabilité

Une base neuve charge 12 scènes, 12 étapes, 72 usages, 72 cibles nominales au singulier, 72 emplois et 144 textes. Les réponses sont liées au sens et les exemples à l’usage. Les ressources des six X restent en brouillon. Les exemples des R sont disponibles dans cet essai malgré les réserves. Les définitions de revue sont distinctes des contextes originaux. La restitution des cinq colonnes depuis les tables métier est comparée aux 72 lignes, soit **360 valeurs** après suppression des espaces de présentation Markdown. Les recommandations ne remplacent jamais le texte.

Les 72 graphies sont distinctes. Les candidats au partage entre scènes sont notamment *fuite*, *devis*, *facture*, *justificatif* et *virement*. La réponse « une facture » peut accompagner le dentiste. L’exemple avec un doublon de déplacement doit rester chez le dépanneur. Distinguer *pièce* et *pièce jointe*, *indemnité* et *remboursement*, *arrivée d’eau* et *remise en eau*. Le modèle traite chaque groupe comme une cible entière. Les liens entre la tête du groupe et ses composants restent à documenter.

Les identifiants sont propres à ce peuplement. [facture.sql](facture.sql) est un jeu fictif séparé, déjà porteur du repère 09A. Ne pas l’ajouter à cette base. L’import ne fusionne pas de base existante. Les étapes regroupent parfois plusieurs canaux, en particulier la scène 04. Les rôles, définitions, priorités et orientations ont valeur de propositions.

## Recette reproductible

Depuis la racine de la branche pédagogique, avec le même environnement que [PED-004](limites.md), exécuter :

```bash
python3 pedagogie/relationnel/plombier.py
python3 pedagogie/relationnel/plombier.py --sortie essai-13-06.sqlite
```

Sous Windows, remplacer `python3` par `py -3`. La seconde commande exige un chemin neuf. Le script vérifie les repères, mots, articles, genres, diagnostics, restitutions, références et intégrité. La table locale `audit_source` garde la source et les propositions. La copie publiée est un instantané de travail, à régénérer après modification du corpus.

Pour la simulation, une personne fictive a réussi sans aide *facture* au garage et *fuite* dans la situation 13.06. La première visite sans historique propose les 66 cartes admissibles. Après simulation :

| Sélection | Résultat |
| --- | --- |
| Intégrale | 66 cartes, même après réussite |
| Découverte | 64, sans les deux sens rencontrés |
| Mixte, quota 1 | 64 nouveautés, 1 consolidation (*fuite*), 1 transfert (*facture*) |
| Mixte, quota 0 | 65, sans le transfert |

Le scénario fictif, les sessions et les tentatives sont annulés avant l’export. La base publiée ne contient aucune donnée personnelle. Les 27 tests historiques et 38 tests de limites tournent à part. Pour inspecter les réserves dans la base :

```sql
SELECT a.repere, a.mot, a.indice, a.reponse, a.exemple, a.avis,
       d.etat, a.observation, a.proposition
FROM audit_source a JOIN ped_diagnostic d USING(carte)
WHERE a.avis <> 'OK'
ORDER BY a.repere;
```

## Les 72 arbitrages, scène par scène

Chaque ligne conserve l’indice et le réemploi initiaux. La dernière colonne contient seulement des pistes de réécriture.


### [Scène 01](../situations/13-06/cartes.md#c01)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 01A · une goutte | Ça tombe une fois par seconde. → Une goutte vient de tomber. | **R** La cadence d’une seconde paraît définitoire et la goutte déjà tombée renseigne peu sur la fuite. | De petites perles d’eau tombent du tuyau. → Une goutte se forme au raccord. |
| 01B · une fuite | De l’eau s’échappe là où elle ne devrait pas. → J’ai repéré une fuite. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 01C · un évier | Je fais la vaisselle ici. → Un évier est installé ici. | **R** Le réemploi répète « ici » et décrit une installation sans localiser la fuite. | Je fais la vaisselle à cet endroit. → La fuite est sous l’évier. |
| 01D · une flaque | L’eau s’est accumulée par terre. → Une petite flaque s’est formée. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 01E · un placard | J’y range mes produits ménagers. → Le placard est trempé. | **R** Le rangement des produits dépend du logement. | Rangement fermé par des portes sous l’évier. |
| 01F · un sol | Je marche dessus. → Le sol est humide. | **R** L’indice conviendrait aussi à un tapis ou un trottoir. | Surface de la cuisine où l’eau s’accumule sous mes pieds. |

### [Scène 02](../situations/13-06/cartes.md#c02)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 02A · un robinet | Je le tourne pour faire couler l’eau. → Le robinet est fermé. | **X** Le pronom objet « le » révèle le masculin avant la réponse. | On tourne la poignée pour faire couler l’eau. |
| 02B · une arrivée d’eau | L’eau entre dans le logement par là. → Où est l’arrivée d’eau principale ? | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 02C · un tuyau | L’eau circule dedans. → Un tuyau passe derrière le meuble. | **R** « dedans » sans référent et chevauchement avec canalisation. | Conduit visible juste derrière le meuble. |
| 02D · une vanne | Permet d’interrompre la circulation de l’eau. → La vanne est accessible. | **R** La fonction recouvre celle du robinet. Contraster les usages sans en faire une distinction universelle. | Ici, on coupe l’alimentation de tout le logement à cet endroit. |
| 02E · une canalisation | Transporte l’eau à travers le bâtiment. → Une canalisation passe dans le mur. | **R** La définition ne distingue guère le tuyau de la conduite du bâtiment. | Le plombier cherche le tracé de la conduite dans le mur. |
| 02F · un compteur | Indique ma consommation. → Le compteur tourne encore. | **R** Le domaine est implicite. Plusieurs compteurs sont possibles. | Permet de lire le volume d’eau consommé. |

### [Scène 03](../situations/13-06/cartes.md#c03)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 03A · une tache | Marque visible sur la peinture. → Une tache s’étend. | **R** Marque trop générale pour contraster avec auréole. | Zone de peinture plus sombre, sans contour régulier. |
| 03B · un plafond | Surface au-dessus de nos têtes. → Le plafond a jauni. | **R** Sans la scène, le ciel pourrait convenir. | Surface intérieure au-dessus de nos têtes dans la cuisine. |
| 03C · une auréole | Marque en forme de cercle. → Une auréole apparaît. | **R** La cause de la marque disparaît hors contexte. | Trace en anneau laissée par l’humidité. |
| 03D · un mur | Surface verticale entre les pièces. → Le mur est humide. | **R** La formulation limite le mur à une séparation intérieure. | Paroi verticale humide derrière l’évier. |
| 03E · une infiltration | L’eau pénètre peu à peu dans le bâtiment. → Une infiltration est possible. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 03F · un étage | Niveau d’un immeuble. → Je descends d’un étage. | **OK** Aucune réserve locale relevée à cette lecture. | — |

### [Scène 04](../situations/13-06/cartes.md#c04)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 04A · un dégât des eaux | Sinistre provoqué par l’eau. → Je signale un dégât des eaux. | **R** Le mot sinistre peut être plus difficile que la cible. Offrir un indice concret en complément. | L’eau a abîmé le meuble et le plafond du dessous. |
| 04B · une assurance | Peut couvrir certains risques du logement. → J’ai une assurance habitation. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 04C · un sinistre | Événement dommageable déclaré au titre du contrat. → Je déclare un sinistre. | **X** La déclaration est présentée comme une condition pour qu’un sinistre existe. | Événement qui a causé les dommages que je signale. |
| 04D · une déclaration | Démarche qui signale les faits à la compagnie. → Ma déclaration est enregistrée. | **R** « compagnie » peut être opaque dans une carte détachée. | Démarche pour signaler les faits à l’assurance. |
| 04E · un contrat | Précise les conditions de couverture. → Je relis mon contrat. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 04F · une référence | Code qui permet de retrouver ma demande. → Notez cette référence. | **R** Le code pourrait être confondu avec le digicode de la scène suivante. | Identifiant communiqué par l’assurance pour retrouver le dossier. |

### [Scène 05](../situations/13-06/cartes.md#c05)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 05A · un rendez-vous | Moment convenu pour se rencontrer. → Je voudrais un rendez-vous. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 05B · une adresse | Numéro, rue et ville. → Donnez-moi une adresse complète. | **R** L’injonction convient mieux au professionnel qu’à la personne qui appelle. | Je vous donne mon adresse complète. |
| 05C · un créneau | Plage horaire disponible. → Avez-vous un créneau ce matin ? | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 05D · une intervention | Le professionnel vient agir sur place. → Une intervention est prévue. | **R** « vient agir » sonne peu naturel et ne précise pas le service. | Le plombier vient sur place pour effectuer le dépannage. |
| 05E · un digicode | Clavier à l’entrée de l’immeuble. → Il y a un digicode. | **R** Un clavier est seulement la partie visible du dispositif. | Système qui ouvre la porte de l’immeuble quand on tape un code. |
| 05F · une urgence | La situation ne peut pas attendre. → C’est une urgence. | **OK** Aucune réserve locale relevée à cette lecture. | — |

### [Scène 06](../situations/13-06/cartes.md#c06)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 06A · un devis | Proposition chiffrée avant travaux. → Je souhaite un devis écrit. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 06B · une majoration | Supplément appliqué au tarif normal. → Y a-t-il une majoration le soir ? | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 06C · un déplacement | Trajet du professionnel jusqu’ici. → Le déplacement est compris. | **R** Le trajet et les frais sont confondus dans le réemploi elliptique. | Le déplacement est compris dans le prix. |
| 06D · la main-d’œuvre | Travail facturé en plus des fournitures. → La main-d’œuvre est comprise. | **R** La facturation séparée dépend du devis. | Temps de travail du plombier, par opposition aux fournitures. |
| 06E · un tarif | Prix pratiqué pour une prestation. → Quel est le tarif horaire ? | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 06F · une pièce | Composant à remplacer. → Il faut une pièce neuve. | **OK** Aucune réserve locale relevée à cette lecture. | — |

### [Scène 07](../situations/13-06/cartes.md#c07)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 07A · un siphon | Sous la cuve, garde de l’eau contre les odeurs. → Le siphon est sec. | **X** « sec » peut signifier vide à l’intérieur alors que l’indice décrit une garde d’eau. | Sous l’évier, de l’eau y reste pour bloquer les odeurs. → L’extérieur du siphon est sec. |
| 07B · une évacuation | Les eaux usées repartent par là. → Une évacuation est bouchée. | **R** « Une évacuation » sans localisation est peu informatif. | L’évacuation de l’évier est bouchée. |
| 07C · un joint | Assure l’étanchéité entre deux éléments. → Le joint est usé. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 07D · un raccord | Relie deux conduites. → Ce raccord fuit. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 07E · une fissure | Fente très fine dans le matériau. → Je vois une fissure. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 07F · un flexible | Conduit souple qui alimente le robinet. → Le flexible est intact. | **R** La formulation fait du robinet la seule destination possible. | Ici, le tuyau souple relie le robinet à son alimentation. |

### [Scène 08](../situations/13-06/cartes.md#c08)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 08A · une réparation | On remet ce qui fuit en état de fonctionner. → La réparation est terminée. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 08B · un remplacement | On retire un élément pour en mettre un neuf. → Le remplacement est prévu. | **R** Le remplacement reste « prévu » dans la scène de vérification terminée. | Le remplacement du joint a suffi. |
| 08C · une remise en eau | On rétablit l’alimentation après les travaux. → La remise en eau est faite. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 08D · un essai | On fait couler l’eau pour vérifier. → Faisons un essai. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 08E · une pression | Force exercée par l’eau dans la conduite. → La pression est normale. | **X** Force et pression sont confondues dans l’indice. | Ce que mesure un manomètre, par exemple en bars. → La pression est revenue à la normale. |
| 08F · un écoulement | Mouvement de l’eau qui s’en va. → Un écoulement persiste. | **X** L’indice évoque l’évacuation normale et l’exemple une fuite persistante. Le dialogue annonce une évacuation régulière. | L’eau repart par le siphon. → L’écoulement est régulier. |

### [Scène 09](../situations/13-06/cartes.md#c09)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 09A · une facture | Document qui indique ce qu’il faut payer. → La facture est détaillée. | **R** La formulation peut aussi désigner un avis de paiement. La comparaison avec le devis mérite un exemple réel. | Document qui détaille les prestations facturées et leur prix. → La facture mentionne deux déplacements. |
| 09B · un montant | Somme exprimée en euros. → Le montant est erroné. | **R** La devise ne définit pas la notion. | Somme indiquée en bas de la facture. |
| 09C · une ligne | Sur le document, on y décrit un poste facturé. → Cette ligne apparaît deux fois. | **R** « Sur le document, on y » alourdit la phrase et laisse le référent de « y » incertain. | Chaque poste occupe une rangée sur la facture. |
| 09D · un écart | Différence entre deux sommes. → Il y a un écart de trente euros. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 09E · une correction | Modification qui rétablit le bon chiffre. → Je demande une correction. | **R** L’erreur peut porter sur un poste entier et non un chiffre. | Modification demandée pour supprimer le doublon. |
| 09F · un reçu | Preuve remise après paiement. → Gardez ce reçu. | **OK** Aucune réserve locale relevée à cette lecture. | — |

### [Scène 10](../situations/13-06/cartes.md#c10)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 10A · un constat amiable | Document partagé pour consigner les faits entre personnes concernées. → On remplit un constat amiable. | **R** Définition abstraite. L’adjectif amiable ne distingue pas les genres à l’écrit. | On y décrit avec la voisine les traces laissées par l’eau. |
| 10B · une photo | Image prise avec le téléphone. → Une photo montre la marque. | **R** Une photo ne suppose pas de téléphone. Préciser le dommage montré. | Image de l’auréole prise ce matin. → Une photo montre le plafond abîmé. |
| 10C · un justificatif | Document qui prouve une dépense. → Il manque un justificatif. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 10D · une attestation | Écrit qui certifie un fait. → Je joins une attestation. | **R** La définition est correcte mais l’attestation ne figure pas dans l’échange principal. | Variante explicite → Je joins une attestation du plombier. |
| 10E · un dossier | Ensemble des documents réunis pour la demande. → Mon dossier est complet. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 10F · une pièce jointe | Fichier ajouté au courriel. → La pièce jointe est lisible. | **X** « jointe » affiche déjà le féminin. Risque de mesurer le décodage de l’accord. | Masquer l’adjectif au glissé, puis faire compléter « une pièce joint… » en activité d’accord. |

### [Scène 11](../situations/13-06/cartes.md#c11)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 11A · une expertise | Examen des dommages par un spécialiste. → Une expertise est prévue. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 11B · un dommage | Préjudice matériel à évaluer. → Ce dommage est visible. | **R** Le réemploi n’identifie aucun dégât. | Le dommage est visible sur le meuble. |
| 11C · une garantie | Protection prévue par le contrat. → Quelle garantie s’applique ? | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 11D · un meuble | Équipement de rangement endommagé. → Le meuble a gonflé. | **R** L’indice réduit meuble au rangement. Signaler l’emploi local. | Sous l’évier, on y range les produits ménagers. |
| 11E · la vétusté | Perte de valeur liée à l’âge et à l’usage. → La vétusté a été prise en compte. | **R** Le récit ne chiffre pas la vétusté. L’exemple affirme sa prise en compte sans preuve. | La vétusté a-t-elle été prise en compte ? |
| 11F · une remise en état | Travaux qui restaurent les parties abîmées. → La remise en état peut commencer. | **OK** Aucune réserve locale relevée à cette lecture. | — |

### [Scène 12](../situations/13-06/cartes.md#c12)

| Carte et réponse | Indice puis réemploi d’origine | Avis | Proposition |
| --- | --- | --- | --- |
| 12A · une indemnité | Somme accordée en compensation du dommage. → Une indemnité est proposée. | **R** Associer la notion à une question concrète de règlement. | Quel est le montant de l’indemnité ? |
| 12B · une franchise | Part contractuelle qui reste à ma charge dans cet exemple. → La franchise est déduite. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 12C · un virement | Transfert d’argent entre comptes. → Le virement est arrivé. | **OK** Aucune réserve locale relevée à cette lecture. | — |
| 12D · un remboursement | Restitution de dépenses avancées. → Je demande un remboursement. | **R** Le récit exclut la réparation. La demande peut faire croire qu’elle sera acceptée. | Puis-je demander le remboursement du dépannage ? |
| 12E · une contestation | Démarche pour exprimer mon désaccord sur la décision. → Ma contestation est motivée. | **R** « Ma contestation est motivée » paraît bureaucratique à l’oral. | Je vous envoie ma contestation par écrit. |
| 12F · un relevé | Document qui récapitule les opérations bancaires. → Je vérifie mon relevé. | **R** Le réemploi perd la précision bancaire. | Je vérifie le virement sur mon relevé bancaire. |
