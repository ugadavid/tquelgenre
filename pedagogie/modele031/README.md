# TQG-PED-031 · Épreuve du modèle 030

## Résultat sur les sources initiales du Jardin 022b et des collections 026 et 027

Les deux situations occupent leurs emplacements 13.06 et 17.09. Les quatre collections éditoriales s’ajoutent aux 300. Sur 304 collections, six contiennent des étapes et 298 restent vides.

| Parcours | Étapes | Usages | Jouables | À compléter | Exemples |
|---|---:|---:|---:|---:|---:|
| Fuite d’eau | 12 | 72 | 72 | 0 | 239 |
| Véhicule | 8 | 72 | 72 | 0 | 72 |
| Français du plombier | 8 | 51 | 51 | 0 | 51 |
| Cuisine | 7 | 67 | 32 | 35 | 67 |
| Appartement | 8 | 56 | 22 | 34 | 56 |
| Restaurant | 8 | 56 | 11 | 45 | 56 |
| Total | 51 | 374 | 260 | 114 | 541 |

La vue carte admet 260 usages, soit 135 sens proposés sur 134 graphies. Une partie normale réunissant les six parcours peut donc proposer au maximum 135 sens distincts. Les 114 usages incomplets renvoient à 77 besoins distincts, dont 10 utilisés trois fois et 17 deux fois. Les exemples restent attachés aux usages. On compte 535 chaînes distinctes. Le témoin du siphon existe dans la situation et dans le parcours professionnel. La facture traverse les six parcours.

## Ce qui résiste et ce qui casse

1. Sur dix graphies communes, proposition de partage pour fuite, rendez-vous, devis, main-d’œuvre, tarif, pièce, réparation, facture et garantie. Garder deux sens de compteur, volume et vitesse. Ne pas rattacher la clé du logement à celle de voiture. Le script garde la première définition de chaque sens partagé dans la base et archive les formulations concurrentes dans sources.json. Une révision humaine reste nécessaire, notamment pour pièce et fuite. Les images restent propres aux usages. Le test ne tranche pas les autres sens hors des cartes jouées.
2. Les 614 propositions de classement M01/M02/M03 donnent 596 liens distincts par sens (146, 218, 232). La table 030 perd le statut proposé et l’origine des liens. Le fichier privé conserve les correspondances. Ne pas en déduire une validation éditoriale.
3. Une règle M03/F17.02 (atelier automobile) retrouve le sens fuite. La 030 offre ensuite six exemples dont un sous l’évier. C’est conforme au tirage libre depuis le Jardin. Si on souhaite rester dans le lieu, la variante facultative 04 associe les 232 liens M03 aux usages sources et filtre ensemble exemple et image. Le test obtient le seul exemple automobile. La vue ne remplace pas le moteur 030. Elle est stricte, sans repli pour les usages sans lieu. Une alternative sans changement de schéma consiste à garder le tirage libre. À arbitrer avant intégration.
4. Le statut jouable de la vue ne garantit pas la qualité pédagogique. Miniatures WebP vérifiées et décodées, pas de médias originaux, sons, textes alternatifs ou transcriptions importés. Les genres illustrés restent non annotés. Un exemple isolé ou une définition peut mériter une retouche. La sélection dynamique est testée dans une transaction temporaire.

## Reproduire et vérifier

Dans le dépôt complet, Python 3.10+ avec Pillow et Node 20+. Utiliser uniquement le fichier privé autonome original 022b et un dossier neuf hors Git. Les contrôles Python doivent être activés.

```sh
python charger.py /chemin/prive/TQG-PED-022b-Jardin.html /chemin/prive/lot031
node essai.cjs /chemin/prive/lot031/TQG-PED-031.html
```

Le chargeur lit les données initiales intégrées au HTML sans exécuter son script. Les choix enregistrés dans le navigateur ou sur OVH ne sont pas inclus. Il vérifie chaque étape, rattachement, graphie, genre, image et phrase, les clés étrangères, les compteurs, puis le cas de la fuite. SQLite en mémoire avec adaptation des options MySQL et de UNION DISTINCT. Le test Node simule le DOM. Pas de validation native MySQL 8.4 ni de test sur OVH.

## Utiliser le paquet privé

Ouvrir TQG-PED-031.html hors ligne, sans serveur. Les boutons filtrent les noms exacts, la recherche libre parcourt aussi les phrases. Les fichiers SQL sont destinés exclusivement à une base de test vide isolée, encodage utf8mb4, échappement standard MySQL. Exécuter 01, 02, 03_charge puis éventuellement 04_lieux_option. Ne pas ajouter la démonstration 030. Ne rien transférer par FTP. Les chemins images sont relatifs au dossier du lot. Les requêtes suivantes permettent de contrôler le chargement.

```sql
SELECT COUNT(*) FROM irl_v_jouable;
SELECT COUNT(*) FROM irl_v_selection;
SELECT COUNT(*), SUM(emplois) FROM irl_v_priorite;
-- Uniquement avec la variante 04
SELECT l.phrase FROM irl_v_usage_lieu l JOIN irl_sens s ON s.id=l.sens_id
JOIN irl_graphie g ON g.id=s.graphie_id WHERE l.code='F17.02' AND g.forme='fuite';
```
