# TQG-PED-010 · Allô, le plombier ?

Page de diagnostic et API PHP en lecture seule sur le schéma MySQL 8.4 de TQG-PED-009. Aucun Composer, aucun script SQL à réimporter. La maquette 008 reste autonome. Aucun connecteur MCP, compte apprenant ni écriture éditoriale ici.

## Installation

PHP 8.2 ou ultérieur avec PDO MySQL et sessions sur fichiers, port 3306, hébergement accessible en HTTPS, domaine dédié à la racine du site. La page et son API doivent utiliser la même origine. Préférer un compte MySQL limité à la lecture quand disponible. Les requêtes utilisent une transaction READ ONLY. Aucun accès aux tables historiques tqg_.

1. Identifier le dossier racine du domaine dans la configuration multisite de l’hébergement. Le nom de ce dossier peut différer du domaine. Sauvegarder les éventuels fichiers de même nom. Ne pas modifier le dossier racine des autres sites.
2. Sur ton ordinateur, ouvrir **Configurer.html** directement depuis le disque dans Chrome ou Edge. Saisir le domaine sans protocole, le serveur MySQL exact indiqué par OVH, la base, le compte et son mot de passe. Le configurateur fonctionne hors ligne. Il ne fonctionne pas depuis une URL web.
3. Générer la clé d’administration, la conserver dans un gestionnaire de mots de passe et télécharger **config.php**. Vérifier le nom exact, y compris si le navigateur ajoute un suffixe. Placer ce fichier dans **tqg-prive** à côté de diagnostic.php. Le fichier contient les accès MySQL en encodage réversible et seulement l’empreinte de la clé aléatoire. Le traiter comme un secret. Ne jamais le publier, le mettre dans Git ou le transmettre en conversation.
4. Via SFTP ou FTPS, transférer **tqg-prive** au même niveau que le dossier racine du domaine et hors de toutes les racines web. Ce dossier doit être lisible par PHP, avec **var/** accessible en écriture pour les sessions, les limites d’essais et les journaux. Inclure les fichiers cachés .htaccess. Si le client les filtre, créer var/ manuellement et transférer les fichiers cachés. Ne jamais ouvrir les droits à tout le monde. Si ce placement est impossible, ne pas installer la configuration dans un répertoire web.
5. Transférer uniquement les deux sous-dossiers **admin** et **api** contenus dans public/ dans la racine du domaine. Le dossier public lui-même n’est pas à ajouter au chemin. Aucun index à la racine n’est remplacé. Garder Configurer.html et les documents sur l’ordinateur.
6. Ouvrir en HTTPS le chemin **/admin/diagnostic/** ou **/admin/diagnostic/index.html**. Entrer la clé d’administration générée à l’étape 3. Le mot de passe de la base n’est jamais demandé dans ce formulaire.

Exemple pour une racine FTP nommée « mon-site ». Les chemins sont relatifs au dossier parent commun.

| Chemin distant | Rôle |
| --- | --- |
| mon-site/admin/diagnostic/index.html | Page et fichiers associés dans le même dossier |
| mon-site/api/v1/index.php | Point d’entrée PHP |
| tqg-prive/config.php | Paramètres créés localement |
| tqg-prive/diagnostic.php et tqg-prive/inventaire.php | Requêtes et inventaire 009 |
| tqg-prive/var/ | Fichiers temporaires et journaux privés |

## Recette sur le domaine

- Avant connexion, la page demande une clé. La requête GET /api/v1/index.php?action=diagnostic doit renvoyer HTTP 401 sans résultat métier. Ne jamais placer la clé dans une URL.
- Après identification, vérifier les versions, les six indicateurs techniques, les 65 tables et les 20 vues par leur nom et leur type. Les 20 contrôles correspondent au chargement initial de 009. Un travail éditorial ultérieur peut expliquer des écarts légitimes.
- Déplier les neuf exemples. Le témoin doit apparaître une seule fois dans la carte masculine 13.06-07A. La page distingue le nombre de contrôles conformes et le verdict global. Vérifier **Actualiser**, puis **Copier le bilan**. Le bilan contient les versions, la référence et les contrôles, sans paramètres de connexion. Le relire avant partage.
- Se déconnecter et vérifier à nouveau le refus d’accès. Une nouvelle clé installée en remplaçant config.php invalide les anciennes sessions à la requête suivante. Fermer les onglets précédents.

## API v1

Le point d’entrée est /api/v1/index.php?action=ACTION. Les POST utilisent JSON, l’en-tête X-TQG de valeur 010 et l’origine HTTPS configurée. Aucun accès interdomaines n’est requis.

| Méthode | Action | Résultat |
| --- | --- | --- |
| GET | session | État de connexion sans données du corpus |
| POST | login | Champ cle, ouverture d’une session individuelle d’administration |
| GET | diagnostic | Rapport complet après authentification |
| GET | siphon | Extrait du diagnostic limité à 07A après authentification |
| POST | logout | Corps JSON vide {}, fermeture |

Session de 30 minutes d’inactivité, huit heures au maximum. Cookie Secure, HttpOnly et SameSite Strict. Après huit échecs de connexion en dix minutes pour la même adresse apparente, l’API limite les essais. L’adresse peut être partagée derrière un proxy. Les journaux mensuels de var/ sont à conserver en privé et à purger selon les besoins. Le répertoire contient aussi les sessions et fichiers de limitation. Ne pas l’écraser lors d’une mise à jour.

## En cas de difficulté

| Signal | Vérification |
| --- | --- |
| 404 ou réponse HTML à la place du JSON | Contrôler le chemin de l’API, les réécritures du site et la version PHP. |
| 403 | Vérifier le HTTPS et le domaine exact. PHP doit recevoir HTTPS=on ou 1. Ne pas faire confiance à un en-tête de proxy fourni par le client. |
| 401 ou 429 | Vérifier la clé et les cookies ou laisser expirer la temporisation. |
| 503 configuration | Vérifier le placement du dossier privé, les restrictions de chemins PHP et les droits de var/. |
| 503 connexion | Vérifier serveur, base, utilisateur et mot de passe. |
| 503 corpus ou siphon | Vérifier les vues 009 et leurs droits de lecture. |
| 500 | Vérifier les journaux PHP et les directives .htaccess compatibles avec l’hébergement. |

Rechercher la référence affichée dans tqg-prive/var/AAAA-MM.log. Le fichier contient l’heure UTC, la mission, la référence, l’étape et le résultat. Si le dossier est inaccessible, consulter le journal de l’hébergeur. Pour retirer le diagnostic, retirer ses fichiers publics et privés après sauvegarde. Aucun retour arrière SQL n’est nécessaire.

## Recette locale du 29 décembre 2026

Les cinq requêtes PHP ont tourné sur MySQL Community 8.4.13 après chargement du corpus 009 de test. Les résultats ont été rejoués dans une copie de test de l’API sous PHP 8.4.29 avec indicateur HTTPS simulé. Contrôles de session, refus d’accès, rotation du cookie, origine, limitation, erreur PDO, déconnexion et détection d’une phrase manquante malgré un compteur global inchangé. Affichage vérifié dans Chrome sur un aperçu des résultats locaux. Pas de jeu de réponses simulées dans les fichiers livrés. Le test de connexion PDO réussie de bout en bout, le certificat, les droits et la disposition FTP réels restent à confirmer sur l’hébergement.

Les mascottes et la présentation reprennent les Coulisses 008. La licence de la police Nunito est jointe au dossier du diagnostic.
