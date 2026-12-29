# TQG-PED-008 · La relecture dans les Coulisses

[Guide pédagogique](../../README.md) · [Archive 007](../README.md) · [Ouvrir la fiche du HTML](TQuelGenre-Coulisses-008.html)

Télécharger le HTML avec **Download raw file** puis l’ouvrir dans Chrome ou Edge. L’interface et le corpus sont embarqués. Aucun serveur requis. La référence 007 reste inchangée. Les essais locaux de 007 ne sont pas importés.

## Faire une visite sans toucher à son travail

1. Dans l’Atlas, cliquer sur **Voir six mois de démo ↗**. Le bandeau jaune identifie la simulation dans les sept espaces.
2. Dans **Mon activité**, choisir **Mois**. Les courbes montrent les premières lectures, les validations et les prises de son. Cliquer sur les légendes pour changer les séries. **Production · relecture · diffusion** compte en cumul les objets distincts créés, validés ou diffusés au moins une fois. Le mode personnel contient dès le départ les 877 objets du corpus. Il ne publie rien.
3. Changer la période, le regroupement ou cliquer sur une colonne du graphique. Les semaines commencent le lundi. Les périodes aux extrémités sont tronquées à la plage demandée. **Chiffres par période** donne le détail sans survol.
4. Dans **Calendrier**, un carré représente une journée. L’intensité correspond au nombre d’événements, y compris les créations et les révisions. Ouvrir un jour pour retrouver les contenus. **Mes victoires** présente les séries de jours actifs et les jalons.
5. Ouvrir **Atlas → D’où vient l’eau ? → un tuyau**. Cliquer sur le violet, comparer les textes, saisir une question puis choisir le rose. Dans **GPTouille**, filtrer sur la question et cliquer sur **Télécharger pour GPTouille**. Le fichier texte inclut les contenus sélectionnés et les notes. Le joindre à une conversation pour demander une reprise. La décision reste en attente jusqu’à sa modification manuelle.
6. Cliquer sur **Retour à mes données**. Les essais fictifs ne quittent pas la mémoire de l’onglet. Le journal personnel et les corrections restent séparés. Recharger efface la simulation et redémarre en mode personnel.

## Relire le corpus

**Relecture** ouvre une sélection transversale. Le sélecteur de contenu est initialement sur Carte. Filtrer par état, scène, genre, ancienneté, mot ou note. Un filtre de genre s’applique aux cartes, définitions et exemples associés. Le délai mesure le temps depuis la dernière décision ou révision connue. Les objets jamais examinés n’ont pas de délai. Le tri de progression ordonne les états, avec les validations en tête. L’Atlas présente les fractions validées par scène. La cartographie générale est consultable, seule la situation 13.06 est peuplée.

Cliquer sur un titre pour le replacer en contexte, sur la pastille pour décider. **Commencer** suit la sélection. **Valider et continuer** passe au suivant. **Reprendre** rouvre le dernier contenu repéré. **Surprends-moi !** pioche dans la sélection ou, depuis l’Atlas, dans les cartes non validées.

| État | Usage |
| --- | --- |
| Gris · À découvrir | Pas de décision ou remise à zéro volontaire. |
| Bleu · Consulté | Premier examen. Une nouvelle ouverture préserve les décisions manuelles. |
| Orange · À revoir | Doute que je souhaite reprendre moi-même. |
| Vert · Validé | Contenu accepté dans sa version actuelle. |
| Violet · Modifié depuis | Le texte validé a changé. Comparer avant de décider de nouveau. |
| Rose · À resoumettre à GPTouille | Question à transmettre avec le contenu. Aucun envoi automatique. |

Les décisions sur la situation, une scène, une carte, sa définition et ses exemples sont indépendantes. La jauge de la scène compte ses six cartes. Valider la scène ne valide pas ses enfants. Le compteur « vues » regroupe les états autres que gris. Le journal conserve les premières lectures après remise à zéro. Le Studio suit les textes à lire, la Galerie les propositions d’images. Les enregistrements restent temporaires, à télécharger séparément.

Dans l’Atelier, enregistrer les changements de texte avant d’évaluer la nouvelle version. Une phrase déplacée conserve son identifiant. Une correction d’exemple validé rend aussi violette la carte si elle était validée. Une note s’enregistre en choisissant un état. Déplier le journal pour revoir les événements. Hors saisie sur une fiche, 1 à 4 choisissent les quatre premiers états, 5 ouvre la note, les flèches changent d’objet, Ctrl + Entrée valide et avance. Ctrl + Z annule la dernière décision de la session, sans supprimer son historique. Les commandes de l’Atelier portent sur la dernière version enregistrée.

## Ce qui est conservé

Le HTML utilise le stockage local du navigateur, clé tqg_coulisses_v008. En cas de quota atteint, les essais suivants peuvent rester uniquement en mémoire. Changer de chemin ou vider le navigateur peut les faire perdre. **Diffusion → Exporter le corpus JSON** inclut cartes, scènes, états, journal et minutes, sans images ni sons. Pas de réimport automatique. Les notes peuvent être personnelles, vérifier le fichier avant de le partager.

Le temps actif est une estimation en minutes entières, dans un onglet visible avec interaction récente. Les compteurs distinguent les actions des contenus distincts. Trois validations d’une carte donnent trois actions et une seule carte. Les prises comptent après arrêt avec données audio. Aucun son fictif n’est généré. Les dates suivent le calendrier du navigateur.

## Modèle SQLite séparé

- [Schéma](suivi.sql) · [Recette transactionnelle](recette.sql) · [Chargeur](charger.py)
- Avec Python 3 et SQLite 3.38 ou ultérieur, réunir ces trois fichiers et le HTML dans le même dossier. Lancer `python charger.py` ou `py charger.py essai.sqlite` sous Windows. Utiliser un nom neuf. Le script teste le modèle, annule les données de test puis injecte les 877 objets réels et 876 liens. Il ne lit aucune donnée privée du navigateur.
- Les objets sont reliés par ContextLink. Une définition peut avoir plusieurs parents. Une version est immuable et numérotée par objet. Le producteur doit créer une nouvelle version du parent quand une modification liée affecte aussi le sens de ce parent. Le schéma ne propage pas une validation aux enfants.
- ReviewState calcule la dernière décision de chaque personne et compare sa version à la version actuelle. Le violet est dérivé. Les consultations sans décision n’écrasent pas les états. Pour annuler, ajouter un événement undo avec la décision et la version à rétablir. Publication garde la dernière version publiée indépendamment de la relecture. DailyActivity distingue actions et objets. Les horodatages sont en millisecondes Unix et local_day est la date locale fournie à l’écriture. Activer les clés étrangères à chaque connexion.
- Le HTML est une maquette autonome. Il n’écrit pas dans SQLite. Le schéma prévoit plusieurs personnes et des sessions. L’interface présente un seul relecteur, sans synchronisation ni diffusion en ligne.

```sql
SELECT status, count(*) FROM ReviewState
WHERE actor=1 AND space=1 AND object IN
 (SELECT id FROM EditorialObject WHERE space=1 AND kind='card')
GROUP BY status;

SELECT local_day, action, actions, distinct_objects
FROM DailyActivity WHERE actor=1 AND space=1 ORDER BY local_day DESC;
```

## Vérifications du 29 décembre 2026

Le chargement initial donne 72 cartes au statut 0 et un journal vide. La recette vérifie huit assertions sur le partage, les décisions, le changement de version, la publication, les acteurs, les espaces et les décomptes. Intégrité et clés étrangères contrôlées. La simulation déterministe dépend du calendrier courant. Au 29 décembre, les totaux affichés dans Chrome correspondent au calcul indépendant à partir du journal simulé.

| Mois 2026 | Juil. | Août | Sept. | Oct. | Nov. | Déc. au 29 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Validations | 192 | 189 | 173 | 164 | 177 | 221 |
| Prises | 147 | 149 | 150 | 117 | 137 | 169 |

Vérifiés sur l’aperçu local, le retour aux données vierges, le calendrier, les victoires, la comparaison du tuyau et la décision rose avec note. Révision d’un exemple et de sa carte testée par script. Microphone physique et conservation à long terme sur ZI non testés.

SHA-256 du HTML : `6c7fe78ada4c63faa314b1d56751cc4f4aab5875d5f26c28a4c5f1da6084a501`.
