# TQG-PED-012 · Les Coulisses en écriture

Mise à jour de 011 pour David, espace Personnel 1, acteur 1, situation 13.06. PHP et MySQL restent derrière l’API du même domaine. Cette livraison utilise le schéma 009 sans migration. Elle nécessite les fichiers de 010 et 011.

## Installation

1. Sauvegarder la base et l’actuel `admin/index.html`. Fermer les onglets 011. Le compte MySQL utilisé par PHP doit pouvoir lire les données et insérer dans les tables citées plus bas. Le verrou SELECT FOR UPDATE sur irl_sys_espace requiert aussi les droits MySQL correspondants. Un compte limité à la lecture ne suffit plus.
2. En SFTP ou FTPS, hors de toutes les racines web, déposer `tqg-prive/redaction.php` à côté de corpus.php et config.php. Conserver intégralement le dossier privé existant.
3. Dans la racine du domaine, ajouter `public/api/v1/redaction.php` dans `api/v1/`. Attention aux deux fichiers redaction.php différents.
4. Dans `admin/`, ajouter ouvrir12.js et coulisses12.js puis remplacer index.html en dernier. Fusionner sans suppression. Conserver les illustrations, polices, scripts et diagnostic de 011. Ne pas transférer ce guide ni un niveau public supplémentaire.
5. Ouvrir **/admin/** en HTTPS, actualiser avec Ctrl + F5 et utiliser la clé d’administration habituelle. Vérifier la mention « MySQL · Édition ». Ne jamais communiquer une clé ou un mot de passe dans le fil.

## Travailler

- Une consultation est journalisée. La première marque l’élément consulté. Une simple visite ne valide rien. Les notes sont enregistrées au clic sur une pastille d’état dans la fenêtre de relecture. Le statut « À resoumettre à GPTouille » prépare une sélection à exporter manuellement. Aucun message envoyé automatiquement.
- Dans l’Atelier, modifier la définition ou les exemples, ajouter, retirer ou passer une phrase en premier. Cliquer sur **Enregistrer**. Attendre la confirmation MySQL. Un retrait enlève la phrase de la version active, sans destruction de l’historique. « Revenir à la fiche originale » prépare le brouillon de départ. L’enregistrer crée une nouvelle version si nécessaire.
- La validation porte sur une révision. Une correction après validation déclenche « Modifié depuis ». Consulter l’avant et l’après dans le journal. Ctrl + Z hors champ de saisie annule la dernière décision de relecture de l’onglet, y compris sa note. Une sauvegarde de fiche vide cette pile. Les révisions plus anciennes restent consultables.
- Les minutes actives complètes et les durées des prises terminées alimentent l’Observatoire. Favoris, aperçus d’images et fichiers son restent temporaires. Télécharger les prises utiles. Aucun dépôt de média, envoi au Labo ou publication. La démo fonctionne en mémoire et ne transmet aucune écriture.
- Garder un seul onglet de travail. Le journal est rechargé à chaque réponse pour ce corpus pilote. Chaque minute active est une estimation, à la minute entière et par onglet. Le serveur date les événements en Europe/Paris et garde leur instant UTC.

## Recette sur le site

1. Chercher siphon, ouvrir 07A et sa pastille. Saisir une note identifiable puis choisir « À revoir ». Attendre la confirmation et recharger. Retrouver la note et le statut.
2. Sur un élément que tu veux réellement corriger, valider la version en cours, corriger une phrase dans l’Atelier et enregistrer. Fermer puis rouvrir les Coulisses. Vérifier le texte, la pastille violette et le journal. Ces essais comptent dans l’historique.
3. Ouvrir la démo, changer une décision, sortir de la démo et vérifier la séparation. Le diagnostic 010 compare toujours les compteurs à l’import vierge. Après les premières écritures, le nombre d’événements et celui des éléments encore à découvrir changent. Les ajouts font aussi évoluer les liens et le nombre d’exemples. Ne jamais réimporter 009 pour retrouver 20/20.

## Données, erreurs et reprise

GET et POST /api/v1/redaction.php partagent la session HTTPS de 010. POST exige l’origine configurée, JSON et l’en-tête X-TQG égal à 012. L’API accepte voir, decision, annuler, fiche, minute et prise. Elle verrouille la ligne de l’espace personnel, compare la dernière modification éditoriale connue, insère les versions et événements, relit le résultat puis valide la transaction. Aucune requête SQL libre. Les statistiques et consultations sans décision ne rendent pas obsolètes les autres brouillons.

Les versions éditoriales sont dans irl_rev_version, les événements dans irl_rev_evenement et le temps dans irl_rev_session. Les ajouts créent également des entrées dans irl_med_ressource, irl_med_version, irl_med_texte, irl_ped_exemple, irl_rev_objet et irl_rev_lien. Les corrections restent dans les versions éditoriales. Le texte initial des ressources, le catalogue sonore et les publications restent intacts. Pour retrouver la fiche de travail complète, consulter la dernière version de la carte dans l’espace 1 via 012. Les vues sources de 009 et le lecteur de 011 ne restituent pas les corrections éditoriales.

Une saisie refusée (422) peut être corrigée. Limites de 40 exemples, 8 000 octets par champ et 128 Kio par envoi. En cas de conflit (409), de session expirée (401), de coupure ou d’échec MySQL (503), les envois sont suspendus. Copier les brouillons et notes avant de recharger, se reconnecter si besoin, puis vérifier le journal avant de recommencer. Une réponse perdue ne prouve pas l’échec de la transaction. Pour un diagnostic, relever la référence et l’étape dans le journal privé de 010. Les sessions expirent après 30 minutes sans appel ou 8 heures au total.

Pour désactiver 012, fermer les onglets, retirer l’API publique redaction.php et restaurer l’ancien index.html. Retirer les deux scripts 012 et le fichier privé redaction.php. Les données restent en base. L’ancien lecteur ne présente pas les versions de travail.

## Vérifications locales

MySQL 8.4.13 sur import 009 isolé. Rejeu du SQL produit par les fonctions PHP avec paramètres de test, relecture des résultats exportés et assemblage PHP des versions 2 et 3. Contrôles de validation, note accentuée et emoji, modification, ajout, retrait, ordre, annulation de décision, minutes et durée de prise, rollback. PHP 8.4 sur serveur de test avec résultats injectés pour les lectures réussies, refus 401, 403, 409, 422 et panne de connexion 503. JavaScript sous Node avec DOM et requêtes simulés pour les sept espaces, le retour, le cloisonnement de la démo et le refus d’écriture. Le parcours navigateur, PDO et serveur OVH réel reste à vérifier après transfert.
