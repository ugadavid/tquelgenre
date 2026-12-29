# TQG-PED-023 · Le Jardin dans les Coulisses

Mise à jour de la 020 pour PHP et MySQL 8.4. Les sept espaces continuent à utiliser les API 020. Le huitième ouvre un onglet indépendant de la situation active, avec la même session privée. L’API du Jardin lit toutes les cartes binaires et les illustrations disponibles dans la Galerie. Une image retenue est prioritaire, sinon le Jardin essaie une version disponible. Une pousse signale une image indisponible.

## Installation FTP

1. Dans le Jardin autonome 022b, exporter le JSON si tu souhaites conserver tes modifications, notamment Mouaip. Sauvegarder la base et les dossiers de la 020 avant installation. Fermer les anciens onglets des Coulisses.
2. Ajouter les trois fichiers de tqg-prive à côté de config.php, hors de la racine publique. Conserver config.php, galerie20.php, les autres fichiers existants, var et les médias. Ne jamais déposer le dossier privé sous public.
3. Fusionner le contenu de public avec la racine du site. Ajouter api/v1/jardin23.php et les fichiers 23 de admin. Remplacer admin/index.html en dernier. Conserver la 020 et ses dépendances. Aucun fichier de tests ou guide à publier sur le site.
4. Ouvrir /admin/, recharger avec Ctrl + F5 et se connecter. Vérifier 023 dans F1. Cliquer sur Jardin puis sur Initialiser le Jardin une seule fois après la sauvegarde. Aucun passage par phpMyAdmin avec un compte disposant des droits nécessaires. Si la session expire, se reconnecter dans les Coulisses avant de reprendre.
5. Le premier chargement doit afficher 27 racines et 246 branches. Avec les deux corpus complets, attendre 144 cartes, 10 graphies communes et 226 liens proposés. Les nouvelles cartes extérieures à ces propositions arrivent sans branche. Vérifier un exemple du siphon et les deux compteurs.

## Récupération et travail

Importer le JSON 022, 022a ou 022b. Il remplace le classement en cours dans le brouillon. Une carte supplémentaire en base conserve ses liens si les branches correspondantes existent encore. Les identifiants absents du catalogue ou les références invalides bloquent l’import. Vérifier Mouaip, les quatre cartes et les tags. Sans export local, la base ne peut pas retrouver les ajouts faits sur ZI.

Cliquer sur **Enregistrer dans MySQL** et attendre la coche, la révision et la référence. Recharger et contrôler les quatre cartes. Le bouton Annuler porte sur les modifications de cet onglet. Pour conserver une annulation, enregistrer de nouveau. F1 explique les actions par lot, les tags et la vue générale. Les états des liens ne modifient pas la relecture personnelle de la 020.

Aucune sauvegarde automatique du brouillon. Exporter le JSON avant de quitter si la confirmation manque. En cas de conflit, conserver cette copie, recharger le classement serveur et comparer avant de réappliquer les décisions utiles. Un import complet peut remplacer les décisions plus récentes. Limite de 8 Mo par requête et 3 000 catégories. Les fichiers JSON ne contiennent ni illustrations ni mots de passe.

## Exploitation et retour arrière

L’installation PHP lit schema23.sql et crée six tables irl_jardin_ avec CREATE IF NOT EXISTS. MySQL valide les créations de tables séparément. Après une interruption, vérifier les droits et relancer l’initialisation. Le chargement initial et les sauvegardes utilisent une transaction InnoDB. Les écritures verrouillent la révision, remplacent les quatre ensembles de classement, relisent les lignes et inscrivent une version JSON dans historique. Une ancienne révision est refusée. La base conserve une copie complète par enregistrement, à surveiller lorsque le corpus grandira.

Prévoir CREATE et REFERENCES à l’installation, SELECT sur le corpus et la Galerie, SELECT, INSERT, UPDATE et DELETE sur les tables du Jardin. Aucun changement de structure des tables de la 020. Le journal privé var conserve les références techniques. Pour désactiver l’accès, restaurer admin/index.html de la 020 et retirer les nouveaux fichiers publics 023. Conserver les tables et sauvegardes. Aucun script de suppression n’est fourni.

## Contrôles de livraison

MySQL 8.4.13 isolé, via script d’initialisation · double exécution du schéma, 226 propositions, quatre liens supplémentaires dans Mouaip, 144 cartes binaires. Test distinct PHP sur copie SQLite en mémoire avec interface Node et DOM simulé · quatre liens et un tag relus, refus d’une révision périmée, d’un cycle, d’une carte absente et d’un état inconnu, puis retour arrière sur erreur SQL. Ni session HTTPS réelle, ni visuel Edge, ni connexion PHP à MySQL par socket testés ici.

Pour reproduire le second test depuis une copie du dépôt, travailler dans un répertoire privé avec la fixture SQLite q20.db de la 020 contenant les deux situations. Utiliser uniquement des données de test. Les deux JSON intermédiaires restent locaux.

~~~sh
php chemin/php023/tests/recette.php
node chemin/php023/tests/lot.cjs payload23.json request23.json
php chemin/php023/tests/recette.php request23.json
~~~
