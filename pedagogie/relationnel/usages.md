# 13.06 · La base après les arbitrages

[Ouvrir les exemples](../situations/13-06/usages.md) · [Télécharger la base](plombier.sqlite) · [Import](plombier.py) · [Premier audit historique](plombier.md)

Les six exclusions sont levées. **72 cartes au glissé, 36 féminins et 36 masculins.** Le diagnostic SQL porte sur l’admissibilité. Les 37 suggestions orange sont closes. Les colonnes observation et proposition de `audit_source` conservent leurs formulations historiques. La carte 01C présente désormais « L’évier est complètement bouché. » La grille de relecture intermédiaire et ses neuf pistes d’enrichissement sont conservées dans [l’historique](../situations/13-06/relecture.md).

## Explorer la base

La vue `cartes_apprentissage` donne les formulations de la scène, le nom et sa réponse, sans imposer de définition. La vue `definitions` répond à une demande explicite. La vue `usages` permet aussi de sélectionner un registre ou une fin de récit. Choisir la branche pertinente avant de servir un exemple. Les contextes ne décrivent pas une succession obligatoire.

```sql
SELECT mot, contexte, phrase
FROM usages WHERE repere = '07A' ORDER BY ordre;

SELECT phrase FROM usages
WHERE repere = '08F' AND contexte IN ('réussite','contrôle');

SELECT definition FROM definitions WHERE repere = '08E';
```

| Portée | Répliques | Présentation |
| --- | ---: | --- |
| scène | 210 | Usage en contexte, réponse consultable |
| familier | 4 | Répliques avec *foutu* ou *foutue* |
| ailleurs | 19 | Réemploi hors dépannage, dont l’inondation et les pneus |
| contraste | 3 | *Bière pression* et comparaison *tache / tâche* |
| expression | 3 | Goutte d’eau, compteurs à zéro et araignée au plafond |

Les 239 textes distincts comprennent les 72 phrases principales. Les 54 ajouts des deux audiences sont dédoublonnés. Le bon tuyau, les vannes humoristiques, le compteur de vitesse, la tache injurieuse et les emplois figurés de plafond ont leurs propres sens. Les expressions et contrastes restent liés à la carte sans attribution automatique au sens de plomberie. Les formulations de la relecture identiques à un original ont été dédoublonnées et complétées par neuf nouvelles variantes. Les 72 groupes réponses restent séparés. Les deux sens supplémentaires de *pression* (contrainte et boisson) partagent le lexème. La phrase de contraste est reliée à la carte, sans être admise comme exemple du genre par la table des portées.

## Reproduire sur base neuve

Depuis la racine, lancer les trois commandes. Sous Windows, remplacer `python3` par `py -3`. Choisir un chemin de sortie inexistant. Ne pas charger la démonstration facture.sql dans cette base.

```bash
python3 pedagogie/relationnel/recette.py
python3 pedagogie/relationnel/limites.py
python3 pedagogie/relationnel/plombier.py --sortie essai-usages.sqlite
```

Résultats de référence sur SQLite 3.55.0 : 27 et 38 contrôles historiques réussis. L’import compare les 360 champs des cartes à la source courante, vérifie les trois dénouements, la définition de pression, la présence du siphon familier, les sens séparés et la couverture. Dans le test avec historique fictif, les parcours intégral, découverte, mixte et mixte sans transfert donnent respectivement 72, 70, 72 et 71 cartes. La simulation est annulée avant export.

Les 55 alternances de genre sur 71 transitions en ordre SQL rappellent que cet ordre de sélection ne convient pas tel quel à une mesure de rappel autonome. L’interface du Labo reste indépendante. Le script reconstruit un instantané de travail sans migration de données individuelles.
