# TQG-PED-004 · Douze cas qui mettent le genre à l’épreuve

[Modèle relationnel](README.md) · [Tests exécutables](limites.py) · [Retour à la méthode](../README.md)

**Un corrigé avec une seule réponse peut être incomplet.** L’ancienne vue comptait les genres saisis sur la carte. Pour *après-midi*, oublier une réponse suffisait à rendre l’autre obligatoire. Désormais on compare ce corrigé aux emplois documentés pour le sens et la forme, puis on exige une décision éditoriale.

## Résultat expérimental

Sur [PED-003](https://github.com/ugadavid/tquelgenre/tree/366aea571e9d3d3c2be7385645d7986f9fb671eb/pedagogie/relationnel), 16 des 26 contrôles communs réussissent. Les dix échecs se répartissent ainsi.

| Manque observé | Cas qui échouent |
| --- | --- |
| Destination pédagogique absente | *livre* isolé, *gens* en accord, production « sur Internet » |
| Réponse valide oubliée | *artiste*, *amours*, *après-midi* |
| Forme incompatible avec le corrigé ou le sens | *amour* singulier courant corrigé au féminin, *vacance* au sens de congés |
| Publication | Carte non relue déjà notée, révision vide masquant 09A |

Sur PED-004, les 26 contrôles communs et 12 contrôles propres aux corrections réussissent. Les 27 contrôles historiques restent couverts, avec les données de relecture ajoutées. Les 65 contrôles portent sur le prototype et ses jeux d’essai, pas sur les progrès d’apprenants.

## Arbitrages par cas

Les formulations sont des exemples de conception. Les codes F et M désignent le genre lexical attendu dans la tâche. Une exclusion du glissé peut conduire à une activité plus intéressante.

| Cas | Présentation et décision | Ce que le test vérifie |
| --- | --- | --- |
| Facture | « Document à payer » et « manière de réaliser un violon » → F | Deux sens, même genre, aucun transfert automatique de la connaissance du sens |
| Livre | « Ouvrage à lire » → M, « unité de poids » → F. Isolé, demander le sens. | Deux homonymes, graphie identique, carte nue orientée vers l’exploration |
| Pièce | Composant, salle, justificatif → F | Trois sens, une forme. Le succès au glissé ne prouve pas qu’on distingue les sens. |
| Artiste | « Personne qui crée » sans autre précision → explorer *un artiste* et *une artiste* | Une réponse manquante puis deux réponses acceptées, aucune pénalité binaire |
| Amour | Sentiment au singulier courant → M. Au pluriel, comparer *mes premiers amours* et *mes premières amours*. | Le masculin reste possible au pluriel. Le féminin littéraire interdit ici une correction unique hors registre précisé. |
| Après-midi | Comparer *un bel après-midi* et *une belle après-midi* | Une préférence éditoriale ne suffit pas à exclure l’autre genre. |
| Vacances | *Les vacances scolaires* → F pluriel. *La vacance du poste* → F singulier. | La graphie au singulier ne suffit pas pour l’emploi « période de repos ». Un linguiste pourra choisir deux lexèmes sans changer cette règle. |
| Gens | « Ces bonnes gens sont accueillants. » Faire observer les deux accords. | Le banc route cette tâche vers les accords. Il ne calcule pas les accords de la phrase. |
| Clé / clef | Deux graphies pour ouvrir une serrure → F | Une seule identité de sens, deux formes reliées. Le suivi par sens doit rester commun. |
| Pomme de terre | « Tubercule » → F | L’espace intérieur est conservé dans la cible. |
| Main-d’œuvre | « Travail facturé hors fournitures » → F | Trait d’union, apostrophe et ligature restent ensemble. Pas de test de normalisation des saisies. |
| Internet | « Sur Internet » ne montre aucun accord. Question explicite sur le genre lexical du réseau → M. | La production est laissée hors score, la question lexicale reste possible. L’absence d’article ne prouve pas une erreur. |

## Règles de sélection

1. **Lexique.** `lex_emploi` autorise un triplet sens, forme et genre documenté. La forme porte le nombre. Un même lexème peut avoir des emplois différents selon le sens ou le nombre. Les lignes sont des exemples locaux, sans prétention d’exhaustivité.
2. **Relecture.** `ped_relecture` affecte à chaque édition une destination motivée. Sans décision, c’est un brouillon. Une entrée ambiguë doit être signalée même si le rédacteur connaît, lui, le sens visé.
3. **Vérification.** `ped_diagnostic` expose le premier obstacle. Pour une destination binaire, il faut au moins un emploi, aucune réponse étrangère à cet ensemble, aucun emploi oublié et un seul genre distinct F ou M. Les erreurs restent consultables en base de travail sans entrer dans le score.
4. **Révisions.** `ped_binaire` évalue chaque édition. [La sélection](selection.sql) garde la plus récente admissible par repère. Un brouillon ou une correction incomplète ne dépublie pas sa devancière. Une décision explicite de retrait, d’accord ou d’exploration bloque les révisions antérieures. Une réédition admissible peut suivre.

```sql
SELECT repere, revision, etat
FROM ped_diagnostic
WHERE etat <> 'eligible'
ORDER BY repere, revision;
```

La requête est à exécuter sur une base chargée avec des cartes litigieuses. La fixture commerciale saine peut retourner zéro ligne. Pour diagnostiquer les expériences, regarder les lignes « diagnostic » de la recette.

## Reproduire les deux versions

Depuis la racine du dépôt, sur une copie de travail de PED-004, utiliser un répertoire temporaire neuf pour extraire l’ancienne version. Le script ouvre exclusivement des bases en mémoire. Sous Windows, remplacer la commande Python par `py -3` si nécessaire.

```bash
python3 pedagogie/relationnel/recette.py
python3 pedagogie/relationnel/limites.py
ancien=$(mktemp -d)
git archive 366aea571e9d3d3c2be7385645d7986f9fb671eb pedagogie/relationnel | tar -x -C "$ancien"
python3 pedagogie/relationnel/limites.py "$ancien/pedagogie/relationnel"
```

La dernière commande doit sortir avec le code 1 et afficher 16/26. Les deux précédentes recettes doivent sortir avec le code 0. Le script détecte la présence de la table de relecture pour ajouter les assertions spécifiques. Les cartes défectueuses sont injectées uniquement dans la base temporaire.

## Limites avant import

- La base ne lit pas la consigne en français. Un rédacteur qui valide *livre* isolé comme « ouvrage » peut encore faire passer une carte injuste. Relire l’écran réellement présenté, ainsi que l’image et le son.
- L’exhaustivité dépend de la référence lexicale. Si une variante manque à la fois au lexique et à la carte, le contrôle d’ensemble ne la retrouve pas. Les conditions régionales ou de registre restent textuelles. Le modèle écarte prudemment certains cas qui deviendraient jouables avec un contexte plus fin.
- La sélection protège le parcours courant. La table des tentatives n’impose pas cette sélection aux insertions directes. Ne pas traiter la vue comme un verrou d’écriture. L’historisation des dépendances reste ouverte.
- Aucun import des 72 cartes, aucune migration de base persistante, aucune modification du Labo. Les destinations éditoriales ne créent pas de nouveaux écrans.

## Repères linguistiques consultés

Les arbitrages de jeu restent propres à TQuel Genre. Ces repères servent à vérifier les formes et leurs conditions d’emploi.

- OQLF — [Amour](https://vitrinelinguistique.oqlf.gouv.qc.ca/23489/la-grammaire/le-nom/genre-des-noms/genre-du-nom-amour), [Gens](https://vitrinelinguistique.oqlf.gouv.qc.ca/23428/la-grammaire/le-nom/genre-des-noms/genre-du-nom-gens), [Internet et déterminant](https://vitrinelinguistique.oqlf.gouv.qc.ca/21637/la-grammaire/les-determinants/determinants-definis/internet-intranet-et-extranet-determinant-majuscule-et-nombre).
- Académie française — [Après-midi](https://www.dictionnaire-academie.fr/article/A9A2293?history=0).
- Larousse — [Artiste](https://www.larousse.fr/dictionnaires/francais-arabe/artiste/2357).
