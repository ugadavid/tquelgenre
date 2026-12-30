# TQG-PED-032 · Installation parallèle MySQL 8.4

## Essai OVH dans phpMyAdmin

La livraison privée est autonome. Aucun script des missions 029, 030 ou 031 à exécuter sur le serveur. Le lot 031 sert uniquement à régénérer la livraison hors ligne.

Extraire le ZIP sur le poste. Dans phpMyAdmin, sélectionner la base de test voulue à gauche. Si elle héberge déjà les Coulisses, en faire un export avant l’essai. Rester dans la même base. Utiliser l’onglet Importer en UTF-8 pour chaque fichier séparément et interrompre au premier échec. Aucun transfert FTP.

1. 00_avant.sql en lecture seule. Vérifier le nom de la base, MySQL 8.4, zéro objet irl32_ et le feu vert OK. Si STOP, ne pas lancer 01. Ce contrôle séparé ne bloque pas techniquement le fichier suivant.
2. 01_installation.sql une seule fois. Il crée 17 tables InnoDB et 8 vues SQL SECURITY INVOKER, puis charge les données dans une transaction. Il faut notamment les droits CREATE, REFERENCES, CREATE VIEW, INSERT et SELECT. Aucune suppression, aucune désactivation des clés étrangères. Le DDL MySQL valide implicitement les créations. En cas d’interruption, des objets peuvent subsister. Ne pas rejouer 01 par-dessus. Garder la première erreur et le résultat de 00.
3. 02_controle.sql en lecture seule. Vérifier les 35 lignes attendues avec verdict OK, y compris les deux occurrences du siphon. Afficher toutes les lignes si la pagination les masque.
4. 03_jeu.sql facultatif en lecture seule. Tirage de 135 sens sur les 144 cartes historiques, un exemple par sens. Une seule fuite, deux compteurs. Les colonnes de réponse sont visibles pour la recette. Relancer pour changer le tirage.

## Périmètre

Le préfixe irl32_ isole cet essai des objets irl_ et tqg_. Aucune bascule de l’API, aucune reprise de la base en ligne. Sources initiales de la 031. Les deux parcours historiques occupent leurs places 13.06 et 17.09 parmi les 300. Les quatre collections supplémentaires portent le total à 304. Six parcours alimentés, 298 vides, 51 étapes, 374 usages, 260 usages jouables dans la vue, 77 besoins pour 114 usages incomplets. Les 596 liens du Jardin restent des propositions. Les définitions mutualisées sont à revoir. Les exemples sont tirés librement par sens depuis le Jardin. Aucune table usage_noeud.

Les chemins images/ pointent vers les miniatures du paquet privé 031. Le SQL charge les références et ne publie aucun fichier. Conserver localement les médias de la 031. Le contrôle SQL ne vérifie pas leur disponibilité HTTP. Le Studio, les relectures et les publications de l’ancienne application restent séparés.

## Recette locale

Sur MySQL Community Server 8.4.13 lancé en initialisation isolée, vérification des 35 résultats avant et après un test transactionnel annulé, du témoin irl_graphie préexistant, des contrôles avant et après installation, du tirage sans répétition et des règles dynamiques. Les entrées de démonstration voile et après-midi ne sont pas conservées. Pas de test sur l’hébergement distant.

## Génération depuis le dépôt

Depuis ce dossier, lancer `python construire.py DOSSIER_PRIVE_031 SORTIE_NEUVE` puis `python verification.py SORTIE_NEUVE essai-local.sql`. Utiliser Python 3.10+ avec assertions actives. Les deux sorties contiennent le corpus privé et doivent rester hors Git. Le second script génère un fichier d’initialisation exclusivement réservé à une instance locale jetable vierge. Ne jamais le lancer sur OVH. En local, le charger avec --initialize-insecure et --init-file dans un répertoire neuf privé hors réseau, sans démarrer de service ensuite. Vérifier la fin sans erreur et la création de preuve_finale. Ne pas conserver une instance initialisée sans mot de passe.
