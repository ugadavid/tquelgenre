# TQG-PED-011 · Les Coulisses sur MySQL

Mise à jour additive du [socle 010](../php010/README.md). Prérequis — diagnostic 010 opérationnel sur le schéma 009, HTTPS et clé d’administration existante. Aucun SQL à rejouer. Aucun fichier de configuration dans cette livraison.

## Transfert SFTP ou FTPS

1. Sauvegarde tout fichier du même nom déjà présent. **Fusionne** les dossiers, sans synchronisation avec suppression.
2. Hors des racines web, ajoute uniquement `tqg-prive/corpus.php` à côté de `config.php` et de `diagnostic.php`. Conserve le dossier var et ses droits.
3. Dans la racine du domaine, ajoute `public/api/v1/coulisses.php` dans `api/v1/`, à côté de l’index PHP existant.
4. Copie le contenu de `public/admin/` dans `admin/`, index.html en dernier. Garde le sous-dossier diagnostic. Ne crée pas de niveau public supplémentaire. Le README reste sur ton poste.
5. Ouvre **/admin/** en HTTPS. Si nécessaire, utilise la clé de 010. Le mot de passe MySQL reste exclusivement dans le dossier privé.

## Recette sur le site

- Vérifie le bandeau MySQL et la référence dans Connexion. Dans l’Atlas, ouvre 13.06. Les 12 scènes donnent accès aux 72 cartes.
- Recherche « siphon », vérifie « C’est encore ce foutu siphon qui fuit ! », puis Retour. Le dictionnaire doit afficher 36 féminins et 36 masculins au premier chargement.
- Essaie une correction dans l’Atelier, consulte le Studio (471 textes) et la Galerie (10 projets). La voix et les images restent sur ton poste.
- Dans l’Observatoire, ouvre la démo des six mois puis quitte-la. Vérifie que le journal de l’onglet revient. La Diffusion exporte un JSON local. Aucun envoi au Labo.
- Clique sur Connexion puis Relire la base. La correction doit disparaître. Vérifie que /admin/diagnostic/ indique toujours 20/20 et 0 événement si la base initiale est inchangée. Après Déconnexion, /api/v1/coulisses.php doit répondre 401.

## Limites et exploitation

Le navigateur reçoit un instantané authentifié à l’ouverture. GET /api/v1/coulisses.php lit les tables et vues irl_ via PDO dans une transaction REPEATABLE READ, READ ONLY. La session de 010 est partagée. Les journaux techniques et sessions restent sur disque. Le corpus ne figure pas dans les ressources statiques. Aucun repli sur la maquette en cas de panne.

Le périmètre est celui de 009, espace 1, acteur 1, situation 13.06, 30 univers et 300 situations. Les identifiants de relecture et la répartition des 72 cartes par groupes de six sont contrôlés. Les genres proviennent de la vue irl_ped_binaire. Les transcriptions sont rapprochées par graphie exacte pour ce corpus pilote. Un changement de structure demande une adaptation du lecteur.

Les compteurs de l’Observatoire incluent les essais de l’onglet dès la première consultation. Connexion affiche séparément le nombre d’événements lus en base. Les essais, notes, favoris et prises ne sont jamais sauvegardés sur le serveur. **Rechargement automatique après 30 minutes même en cours de travail.** L’heure limite est affichée. Télécharge les exports et prises utiles avant de quitter. Une perte de session au retour dans l’onglet peut aussi déclencher le rechargement. Les exports sont privés.

En cas d’erreur relève la référence et l’étape, sans transmettre de clé. Vérifie le diagnostic et le journal privé de 010. Pour revenir à 010, retire seulement les fichiers ajoutés par cette livraison, restaure les éventuels homonymes sauvegardés et conserve admin/diagnostic, api/v1/index.php et la configuration privée.

## Vérifications de livraison

Requêtes exécutées sur une réinstallation locale MySQL 8.4.13 du corpus 009. Assemblage PHP testé à partir des résultats exportés. Authentification et refus HTTP testés avec PHP 8.4, configuration jetable et résultats injectés pour la lecture réussie. Rendu logique des sept espaces, navigation et séparation de la démo testés sous Node avec DOM simulé. Le parcours complet navigateur → PHP → PDO sur OVH reste à valider après dépôt.
