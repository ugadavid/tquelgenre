# TQG-FRONT-007 · Les sons du Labo

[Mixage](https://ugadavid.github.io/tquelgenre/swipe/labo/?v=0.1.1.122#sons) · [Le concert](https://ugadavid.github.io/tquelgenre/swipe/atelier/?v=007&scene=absence.concert&mode=scene#catalogue) · [Fichiers](../../swipe/labo/assets/sounds/) · [Registre](inventaire.json)

## Déménagement des échantillons

Les sept fichiers PCM bruts contiennent chacun un canal à 24 000 Hz. Chaque échantillon est un entier signé sur 16 bits, octet faible en premier. Aucun en-tête WAV. Les données totalisent 285 696 octets, soit 142 848 valeurs. Le HTML passe de 1 232 777 à 853 441 octets. Les autres sons restent produits par Web Audio.

| Usage | Identifiant | Échantillons | Durée |
|---|---|---:|---:|
| Papier, deux sens | page | 19 200 | 2 × 400 ms |
| Déclencheur | shutter | 5 760 | 240 ms |
| Soucoupe | saucer | 28 080 | 1 170 ms |
| Chiffon | cloth | 14 208 | 592 ms |
| Guitare | guitar | 34 800 | 1 450 ms |
| Batterie | drums | 34 800 | 1 450 ms |
| POC | poc | 6 000 | 250 ms |

Le POC du concert et celui du tampon partagent le même fichier. Son SHA-256 est `437739036f081f6d12d7334853819b2240ebb8d1400a6fdc2b9b0f17cd9d5718`. Les empreintes complètes figurent dans inventaire.json. Les dix premiers caractères composent le suffixe de chaque nom de fichier.

## Lecture et silence

Le jeu prépare les six effets quand le son et le volume général sont actifs. Le papier suit son propre interrupteur. Le chargement ne démarre aucune lecture. La fonction arm conserve la reprise du contexte audio après un geste. Les 28 libellés, les niveaux par timbre et les clés de préférences restent inchangés.

Le moteur vérifie la réponse HTTP et le nombre d’octets. Une requête en attente est annulée après dix secondes. Si les données manquent à l’instant du gag, le jeu continue sans ce son. Aucun rattrapage tardif. Une préparation ultérieure peut réessayer après échec. La synthèse reste disponible. L’Atelier prépare une copie autonome en mémoire. Un fichier PCM absent ne bloque pas la projection. Recharger l’Atelier pour renouveler la copie. Le lecteur est muet par défaut. Activer **Son** pour repartir à 1× sur la vue A.

## Vérification et livraison

Servir le dossier complet par HTTP. Pour transporter un seul fichier, produire un export dans une destination neuve. Depuis la racine du dépôt avec Playwright et Chromium, utiliser les commandes suivantes. Pour la comparaison, extraire le registre de [la 0.1.1.121](https://github.com/ugadavid/tquelgenre/blob/0bb11b5fe6f2481cc3e94d59567d1312a67950f7/docs/atelier/inventaire.json) sous le nom reference-121.json.

```sh
python tools/inventaire_front.py --check
python tools/export_labo.py demo.html
python tests/labo-sons.py reference-121.json demo.html
python tests/labo-passage.py
python tests/atelier-bureau.py
python tests/atelier-lecteur.py
```

Le test audio compare les tableaux Web Audio reconvertis en entiers aux sept fichiers et à leurs empreintes. Il surveille les départs du concert, le déclencheur du selfie, la coupure avant le POC, les deux sens du papier, le tampon, le retour après suspension, les niveaux persistés et les échecs HTTP 503 et fichier tronqué. Les deux arguments du test sont facultatifs. Sans eux, les contrôles de référence et du fichier autonome sont omis.

Pour une écoute sur appareil, essayer le POC à faible volume dans le mixage, puis le concert et le selfie. Couper le son pendant la scène et reprendre par un geste. Les tests automatisés contrôlent les données et le déclenchement dans Chromium. Ils ne mesurent pas la latence des haut-parleurs.

Pour revenir à la version précédente, rétablir ensemble le document, les fichiers de l’Atelier, les outils et les guides de la 0.1.1.121. Conserver les fichiers sonores tant que des copies du HTML 0.1.1.122 peuvent rester en cache. Ne pas effacer les préférences ni les souvenirs du joueur.
