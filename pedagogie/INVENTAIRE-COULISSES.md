# Inventaire permanent des Coulisses

Référence initiale du 30 décembre 2026 · TQG-PED-039. Mettre à jour à chaque version. Aucun retrait sans décision explicite de David. Un contrôle simulé ne valide pas le périphérique physique.

## Contrôles automatisés

Depuis php039, utiliser le JSON de recette privé généré par php038a/tests/service.php, puis exécuter les commandes suivantes.

    python tests/zip.py /tmp/test39.zip
    node tests/interface.cjs /tmp/sample38a /tmp/test39.zip

Le test rejoue la recherche du siphon sur le jeu initial, les changements de fiche avec relecture et conflit, l’aide, les deux espaces et le décodage du ZIP. Il simule le DOM, le réseau et le dossier ZI. Les tests de données et de reprise sont conservés dans php038a/tests.

| Fonction à préserver | Résultat attendu | Recette 039 |
|---|---|---|
| Recherche universelle, codes et accents | MOT-0037, quatre collections du jeu initial, douze exemples, six branches | Node |
| Fiche, favori, notes, relecture | Modification relue, conflit préservant le brouillon | Node et service 038a, favori à vérifier sur OVH |
| Aide F1, présentation, raccourcis, version, outils | Quatre rubriques accessibles | Node, clavier à essayer |
| Studio et Galerie depuis une fiche | Studio par sens et Galerie par carte, ZIP sans affectation automatique | 046 et 047 |
| Mesures, bruit, saturation et test rapide | Trois étapes, validation explicite, référence mémorisée | Node sur signal synthétique |
| Gain manuel ou automatique, silences, profil par micro | Comparer, mémoriser, recharger, oublier | Node partiel, changer de micro sur ZI |
| Capturer et importer un WAV, retravailler une version | Original intact, optimisé mono, deux graphiques et deux écoutes | Node sur tampons, matériel à essayer |
| Quatre politiques de conservation | Sélection des données originales ou traitées, choix mémorisable | Node sur brouillon, envois à essayer |
| ZI | Copie vérifiée du brut avant dépôt en mode ZI, sauvegarde manuelle avant retrait | Dossier simulé |
| Studio 047 | Un fichier par sens, partage, remplacement confirmé, retrait, archivage ZI | PHP et Node, matériel à vérifier |
| Médias sur disque privé | Catalogue image par carte et audio par sens, aucun binaire en base | 046 et 047 |
| Archives 028 et ZI | Copier depuis les anciens espaces, écouter les WAV et retrouver les archives 039 | Recette manuelle |
| Retour, favoris, parcours, filtres, jeu, Jardin, exemples | Préserver le contexte et les choix après retour et rechargement | Recette manuelle complémentaire |

## Écarts connus à conserver au suivi

L’édition complète des parcours et la conversion des besoins passent encore par la 035. La création automatique de fiches à l’import, l’administration complète du Jardin et les lots, la relecture avancée, l’Observatoire et la Diffusion restent à consolider. Les archives 014/015 demeurent accessibles dans les anciens espaces. Les fichiers ZI antérieurs à la 039 sont lisibles manuellement. Aucun abandon de ces fonctions n’est acté.


**TQG-PED-043 · [Médias du sens](php043/README.md)** · Une image et un WAV au maximum par sens. Article et nom dans une prise, y compris les deux formes du double genre. Le joueur lit les exemples. Filtres de présence, remplacement confirmé, calibration, optimisation et copie ZI. Cette décision remplace les anciennes options de versions multiples sur OVH.


**043 SUSPENDUE après 02. Ne pas copier les images, basculer ou retirer les références.** Conserver les illustrations contextuelles. [044 · Retrait du pluriel](php044/README.md) se déploie sur 042 avec préparation 043. La modélisation audio reste ouverte.


[045 · Graphie et besoin 40, transcription API 64 partagée](php045/README.md). Après 044. La 043 reste suspendue après son 02.


[046 · Galerie par carte](php046/README.md) après 045. Catalogue irl32_image partagé par les cartes, Studio conservé. Ne pas reprendre la 043.


[047 · Studio et son par sens](php047/README.md) après 046. Catalogue irl32_audio, retrait protégé de la table 038a. Ne pas reprendre la 043.


[049 · Fiche et relecture](php049/README.md) après 048. Définition unique de 150 caractères maximum, filtre À relire et note indépendante de 64 caractères. Tests locaux MySQL, PHP et DOM simulé.


[050 · Les 77 fiches à relire](php050/README.md) après 049. Conversion des 148 cartes, renommage en irl32_carte et retrait des besoins. Socle de 16 tables et 7 vues.


[051 · Une carte, ses exemples](php051/README.md) après 050. carte_id dans les exemples, les vues, le PHP et les interfaces 035 et 039.


[052 · Groupes de la Bibliothèque](php052/README.md) après 051a. Une collection appartient à zéro ou un groupe. Classement transversal dans le Jardin. 16 tables et 7 vues.


[053 · Étape et collection](php053/README.md) après 052. irl32_etape.collection_id et uq_collection_rang, PHP et écrans 035 et 039.


[054 · Titres de 64 caractères](php054/README.md) après 053. Contrôle MySQL, PHP et compteur pour les neuf formulaires de la 035.


[055 · Identifiant unique des collections](php055/README.md) après 054. Retrait de code_atlas et de son index. Recherche par COL-1306 ou 13.06, médias inchangés.

## 1er janvier 2027 · Reprise après TQG-PED-055

David confirme sur OVH la migration SQL, le transfert FTP et le diagnostic **13/13**. Ne pas rejouer les scripts. La 035 reste utilisée pour l’édition et la 039 pour la recherche, le Studio et la Galerie.

- **Bibliothèque > Groupe > Collection > Étape > Carte**. Une collection peut rester hors groupe. Vérifier après rechargement les trois collections ordonnées de « Les artisans ». Le Jardin reste un classement transversal interne.
- Les titres des groupes, collections et étapes sont limités à 64 caractères. Vérifier le refus à 70/64 sans troncature.
- Rechercher la même collection par COL-1306 et 13.06. La colonne code_atlas et son index ont disparu. Conserver les noms des fichiers.
- Vérifier les deux illustrations de la fuite chez le plombier et chez le garagiste. L’image dépend de la carte. Vérifier aussi la voix partagée du siphon via le sens. Seules les références des fichiers sont en base.

Repères de la recette 055 — 305 collections, 144 images, 430 cartes dont 282 illustrées, 282 jouables et 282 sélections. Ces effectifs évolueront avec les contenus.


## [056 · Étapes manuelles et archivage du Jardin](php056/README.md)

1er janvier 2027 · Retrait demandé du Jardin et des règles dynamiques en V1. Cette décision remplace les contrôles antérieurs concernant les branches, les règles et les exclusions. Préserver la recherche, les étapes manuelles, les médias et les groupes. Diagnostic attendu 13/13 avec les illustrations. David confirme la 056 sur OVH, 11 tables, 5 vues et diagnostic 13/13.


## [057 · Retrait des exclusions](php057/README.md)

Après la 056, retirer uniquement la table vide irl32_exclusion_etape. Le diagnostic attend 10 tables et 5 vues. Refus sur table non vide et diagnostic testés sur données simulées. David confirme la 057 sur OVH, 10 tables, 5 vues et diagnostic 13/13.


## [058 · Un sens par étape](php058/README.md)

Unicité sur etape_id et sens_id, index et clés étrangères harmonisés. Préserver les cartes du même sens dans plusieurs étapes, les exemples multiples et les homographes. Retirer v_jouable et v_selection après validation du PHP. Diagnostic 13/13 attendu, 10 tables et 3 vues. David confirme la 058 sur OVH, 10 tables, 3 vues et diagnostic 13/13.


## [059 · Genre par sens](php059/README.md)

0 masculin, 1 féminin, NULL les deux. Choix explicite obligatoire en création. Conserver les deux réponses pour MF et le partage audio uniquement entre graphies et genres compatibles. Remplacer les associations et la vue des genres après contrôle par sens. Tests locaux réussis. David confirme la 059 sur OVH, 9 tables, 2 vues et diagnostic 13/13.


## [060 · Exemples](php060/README.md)

Validation des phrases en PHP, fk_exemple_carte, lecture directe des exemples et retrait de la vue après transfert de quatre PHP privés. Tests locaux réussis. David confirme la 060 sur OVH, 9 tables, 1 vue et diagnostic 13/13.


## [061 · Contraintes et index](php061/README.md)

Définitions identiques admises pour une graphie, index simple, quatre CHECK textuels retirés et quatre CHECK métier conservés. Vue simplifiée et modele35.php adapté. Tests locaux réussis. David confirme la 061 sur OVH, 9 tables, 1 vue, 4 CHECK et diagnostic 13/13.

## [062 · Bibliothèque intégrée](php062/README.md)

Édition des groupes, collections, étapes, cartes et sens dans la 039. Conserver les API et la 035. Quatre nouveaux fichiers puis index.html. David confirme la 062 sur OVH, effectifs rétablis, diagnostic 13/13.


## [063 · Repères visuels](php063/README.md)

062 validée sur OVH. Couleurs par niveau, codes et fil d’Ariane, commandes unifiées. 063 testée sous Chromium avec API simulées, transfert OVH à faire.

## [064 · Retrait des révisions globales](php064/README.md)

063 installée, admin/035 et definitions35.json retirés, diagnostic 13/13. 064 testée en local, validation OVH attendue.

## [065 · Modules PHP des Coulisses](php065/README.md)

064 validée sur OVH, diagnostic 13/13 et favori persistant. 065 testée en local, validation OVH attendue avant retrait des six anciens PHP.

## [066 · Accueil des Coulisses sous /admin/](php066/README.md)

065 validée sur OVH, six anciens PHP retirés, diagnostic 13/13. 066 testée localement sous Chromium, validation OVH attendue avant de déplacer le dossier 039.

## [067 · Diagnostic des médias actifs](php067/README.md)

066 validée sur OVH, 039 retirée. 067 testée localement. Conserver les archives sur ZI. Validation OVH attendue avant retrait du catalogue et des anciens dossiers.

## [068 · Stockage et diagnostic](php068/README.md)

067 validée sur OVH, archives sauvegardées sur ZI et retirées du répertoire actif. 068 testée localement. Renommer images33 en images sans modifier les références SQL. Validation OVH attendue.
