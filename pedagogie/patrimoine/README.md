# TQG-PED-006 · Bibliothèque sonore et visuelle du français

[Accueil pédagogique](../README.md) · [Catalogue SQLite](catalogue.sqlite) · [Schéma](bibliotheque.sql) · [Import WAV](studio.py) · [Construction](catalogue.py) · [Recette](recette.py)

**Une prise de voix peut servir à plusieurs applications.** Une seule référence au fichier original suffit. Chaque application possède ses propres repères, sa sélection de textes et ses autorisations. Le modèle fonctionne sans interface. La base du plombier reste intacte.

Le catalogue public est un instantané de préparation. Il contient **471 textes distincts**, 10 propositions de transcription, 10 descriptions d’illustrations à réaliser et **zéro prise, fichier ou profil de locuteur**. Le schéma comporte 19 tables et quatre vues. Les médias et les prises de David resteront dans une bibliothèque privée. Ne pas remplacer un catalogue privé enrichi par cet instantané.

## Démarrer par une petite séance

| Sélection | Lectures distinctes | Contenu |
| --- | ---: | --- |
| 13.06 seul, priorité 1 | 214 | 72 mots, 72 groupes définis et 70 indéfinis |
| Compléments de priorité 1 | 10 | Deux sens de livre, clé et gens |
| Priorité 2 | 8 | Clef et sept groupes ou répliques |
| Priorité 3 | 239 | Répertoire d’usage, y compris les registres et changements de sens |

Les 214 premières lectures font partie des 471. Les 472 emplois partagent un même texte isolé pour *livre*. Garder *la main-d’œuvre* et *la vétusté* dans les situations de ce corpus. Ne pas fabriquer mécaniquement des formes indéfinies. Chaque groupe est à enregistrer d’un seul tenant, y compris les liaisons et les enchaînements.

Pour préparer uniquement la série du plombier, exécuter dans le catalogue :

```sql
SELECT DISTINCT s.texte, s.id
FROM studio AS s JOIN lien AS l ON l.enonce=s.id
WHERE l.application='tqg' AND s.priorite=1 AND s.retenues=0
ORDER BY s.texte;
```

Pour démarrer à petite échelle, ajouter la condition `AND l.repere='13.06-02A'` avant le tri. On obtient *robinet*, *le robinet* et *un robinet*. La vue studio compte les prises retenues toutes voix confondues. Pour une séance personnelle, filtrer aussi sur la voix et le débit souhaités avec NOT EXISTS dans prise.

## Ce qui est partagé

```mermaid
erDiagram
    CIBLE ||--o{ EMPLOI : contextualise
    ENONCE ||--o{ EMPLOI : exprime
    APPLICATION ||--o{ LIEN : choisit
    EMPLOI ||--o{ LIEN : reference
    ENONCE ||--o{ TRANSCRIPTION : propose
    ENONCE ||--o{ PRISE : enregistre
    LOCUTEUR ||--o{ PRISE : lit
    AUDIO ||--o| PRISE : original
    FICHIER ||--o| AUDIO : decrit
    FICHIER ||--o{ AUTORISATION : requiert
    APPLICATION ||--o{ AUTORISATION : accorde
```

- **Texte** — La clé SHA-256 est calculée sur la langue, le texte NFC et une clé de lecture séparés par des caractères nuls. La casse, les accents et la ponctuation restent significatifs. Pour deux homographes qui se prononcent différemment, fournir deux clés de lecture à identifiant et au champ lecture. La construction actuelle utilise la lecture par défaut pour ce corpus vérifié. Réexaminer ce point à chaque nouvel homographe.
- **Sens** — L’image et les marques du genre visent un emploi, même si plusieurs sens partagent un son. Les codes fr-XX restent des identifiants locaux de démonstration. Un nouveau client réutilise l’identifiant d’énoncé et déclare ses propres liens. Les correspondances de sens restent à vérifier à l’import.
- **Formes** — Graphie principale et variante, nombre et quelques terminaisons écrites d’essai. Les points des transcriptions proposent un découpage oral. Une terminaison graphique ne démontre ni un suffixe ni une prononciation. Les expressions et contrastes thématiques restent hors score.
- **Son** — Prise distincte par texte, voix, débit et numéro. Un seul choix retenu par combinaison. Le remplacement garde les originaux, journalise la décision et n’hérite pas automatiquement des droits de la prise précédente. Le champ api_realisee et les bornes en millisecondes servent à annoter une prise après écoute. Aucune durée n’est inventée pour les textes en attente.
- **Image** — Description prévue au niveau du sens ou d’un exemple précis. La validation requiert un fichier et un texte alternatif. Style, point focal normalisé, dimensions et transparence sont prévus. La provenance, la licence, l’attribution et la méthode de génération éventuelle sont dans credit. Les déclinaisons référencent le fichier maître.
- **Accès** — Les vues sons, images et rendus_audio appliquent les liens et autorisations. Une déclinaison sonore exige le droit sur le maître et sur le rendu. Ces vues ne protègent pas un fichier SQLite remis à un tiers. Une application distribuée devra recevoir un export filtré. Ne jamais distribuer le catalogue privé complet. Désactiver une autorisation n’efface pas les copies déjà distribuées.

## Huit fiches témoins

| Entrée | Décision testée |
| --- | --- |
| [Robinet](https://fr.wiktionary.org/wiki/robinet) | Mot, articles, groupe, exemple et deux illustrations prévues |
| [Évier](https://fr.wiktionary.org/wiki/évier) | Élision, *un nouvel évier*, *les éviers*. Nouvel et nouvelle sont homophones |
| [Assurance](https://fr.wiktionary.org/wiki/assurance) | *Mon* ne révèle pas le féminin. *Une bonne assurance* l’explicite |
| [Livre](https://fr.wiktionary.org/wiki/livre) | Deux sens et deux illustrations, même texte isolé, groupes distincts |
| [Clé](https://fr.wiktionary.org/wiki/clé) | *Clé* et *clef* partagent leur sens et la même proposition API. Deux textes sont conservés |
| [Gens](https://fr.wiktionary.org/wiki/gens) | Pluriel, exemple d’accord sans génération d’un singulier |
| [Pression](https://fr.wiktionary.org/wiki/pression) | Deux prononciations de référence et plusieurs usages |
| [Siphon](https://fr.wiktionary.org/wiki/siphon) | Marque écrite de *foutu*, groupe familier et phrase complète |

Les liens servent de repères de vérification des transcriptions proposées. Aucun enregistrement externe n’est importé. Les marques indiquent si l’extrait lui-même distingue le genre, à l’écrit et à l’oral. Les positions commencent à zéro, en points de code Unicode. La couverture est partielle. Consulter les propositions avec :

```sql
SELECT e.texte,t.api,t.statut,t.source FROM transcription t
JOIN enonce e ON e.id=t.enonce ORDER BY e.texte,t.api;
```

## Fonctionnement local et vérification

Depuis la racine du dépôt, avec Python 3.10+ et SQLite 3.25+ :

```bash
python3 pedagogie/patrimoine/recette.py
python3 pedagogie/patrimoine/catalogue.py --sortie essai-006.sqlite
```

Sous Windows, remplacer python3 par `py -3`. La reconstruction exige un chemin neuf. Seul le constructeur lit les sources de 13.06. Le module studio et le SQL de la bibliothèque sont autonomes. Pour utiliser un WAV privé, ouvrir une copie de travail via studio.connexion, renseigner locuteur et credit, puis appeler importer avec la racine privée et un chemin relatif. Le fichier doit rester à cet emplacement. Une prise brute ne sort pas dans les vues de diffusion. Après écoute humaine, retenir la prise et documenter les autorisations explicites de chaque application. Le client appelle retrouver avec sa propre clé. Le module vérifie le chemin et l’empreinte au moment de la lecture.

**Recette sur données temporaires.** Les 40 contrôles couvrent notamment la réouverture, deux clients sur le même WAV, le retrait partiel, la sélection d’une nouvelle prise, les doublons, les textes incompatibles, les limites temporelles et la détection d’un fichier altéré. Les WAV sont du silence PCM. Les essais image et Opus utilisent seulement des métadonnées fictives. Aucun test d’accent, d’écoute humaine, de rendu graphique ou de qualité du micro n’a été réalisé.

**Avant un usage réel.** Il reste à gérer l’import incrémental vers un catalogue déjà enrichi, le partage explicite d’une même prise entre graphies distinctes, la génération des fichiers optimisés et leur contrôle effectif, ainsi que l’interface de saisie. Les règles de validation sur insertion ne remplacent pas un contrôle des modifications directes. Les index temporels ne contrôlent pas encore les chevauchements. Les prises privées ne doivent pas être déposées sur cette branche publique.
