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
