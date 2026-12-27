# BEST-FAI-002 — Prédateurs et gardiens du seuil

Atelier 22.2 · 3 décembre 2026 · Chroniques, univers partagé. Mandat permanent de création/publication du 28 novembre ; AGENTS.md, CONTRIBUTING.md, CONTRAT_EDITORIAL.md, MON-FAI-02, modèle public et référentiel bestiaire consultés sur main 6e729563fd69448abed0cf4720a24f8388692050. Aucun fait joué attribué à Orin.

Lot indépendant de BEST-FAI-001 (PR #246, brouillon non fusionné). Identifiants 011–020 ; les dix fiches du premier lot sont préservées. Traqueur sans yeux : développement du concept déjà discuté, pas une variante d'une espèce enregistrée sur main. Ravaudeuse d'écarts : espèce distincte du concept d'Arachnide des Interstices, qui n'est pas développé ni compté dans ce lot ; ne pas créer une seconde espèce sans réexaminer leur parenté. La mention du Frélin n'établit pas de lien aux Failles. Aucun changement à la taxonomie ou au moteur. Les noms ont été comparés aux concepts et lots connus dans l'atelier, mais pas à l'intégralité du catalogue Sites (indisponible).

## Repères numériques de conception

Reproduction indépendante des valeurs du générateur generateCreatureProfileM03 pour les niveaux 6–10. Les fiches natives conservent exclusivement les paramètres de génération afin de ne pas figer une seconde source de vérité. Maîtrise = rang de référence, non bonus effectif. Ces valeurs n'ont pas été exécutées dans le moteur applicatif.

| ID | Créature | Niveau | Plage | Archétype | Rôle | Physique/Agilité/Esprit/Présence | PV | Mana | Rang maîtrise |
|---|---|---:|---|---|---|---|---:|---:|---:|
| ESP-FAI-011 | Traqueur sans yeux | 8 | 6–10 | predateur | offensif | 7/9/4/5 | 49 | 0 | 3 |
| ESP-FAI-012 | Aiguille de contreciel | 6 | 6–8 | predateur | offensif | 6/8/3/4 | 38 | 0 | 2 |
| ESP-FAI-013 | Étreigneur des vannes | 7 | 6–9 | gardien | defensif | 9/5/6/7 | 60 | 0 | 2 |
| ESP-FAI-014 | Veine-lueur | 6 | 6–8 | mystique | soutien | 3/4/9/7 | 34 | 42 | 2 |
| ESP-FAI-015 | Bélier de l'angle mort | 9 | 7–10 | colosse | offensif | 12/4/5/5 | 102 | 0 | 3 |
| ESP-FAI-016 | Ravaudeuse d'écarts | 8 | 6–10 | mystique | defensif | 4/5/10/8 | 43 | 54 | 3 |
| ESP-FAI-017 | Bec de suie | 7 | 6–9 | predateur | offensif | 7/9/4/5 | 43 | 0 | 2 |
| ESP-FAI-018 | Fend-écume | 9 | 7–10 | predateur | offensif | 8/10/5/6 | 54 | 0 | 3 |
| ESP-FAI-019 | Porte-épines de la brèche | 10 | 8–10 | gardien | defensif | 10/6/7/8 | 83 | 0 | 4 |
| ESP-FAI-020 | Pisteur des secondes perdues | 10 | 8–10 | mystique | offensif | 5/6/11/9 | 53 | 66 | 4 |

Les repères M03 permettent au lecteur de calculer attaque, défense, protection et dégâts. Les aptitudes supplémentaires sont descriptives ; leur implémentation, coûts, oppositions et durées relèvent de MATH/COMBAT/MAG. Un profil de niveau 6–10 ne classe pas automatiquement une crise ni un groupe entier.

## Contrôles et état

Contrôle structurel indépendant : 10 codes distincts, 10 noms distincts, plages incluses dans N6–10, valeurs taxonomiques connues, sections non vides, JSON sérialisé. Vérification de la branche principale et des fichiers modifiés de la PR #246 : pas de collision d'identifiant dans ces sources. Les éventuels doublons du site et des autres branches restent à contrôler. Aucun npm test global ni recette navigateur exécutés ici. Les illustrations sont à produire ; les chemins et descriptions sont des réservations, pas des médias livrés. publish:false maintenu pour prévenir une mise en ligne incomplète ; vérifier les codes sur Sites avant toute intégration car publish:false peut retirer une entrée existante du même code. Canon de création distinct de la diffusion et de l'homologation mécanique. Aucun secret MJ ni sauvegarde privée.

Destination : Site Chroniques existant appgprj_6aefa21ad1bc819198e86d83a74b3484. Après contrôle du catalogue actuel, produire dix illustrations, passer publish:true, exécuter npm test, scripts/publier-univers.mjs et recette de lecture/filtrage/transfert Studio. Pas de Pages. PR indépendante sur main ; pas de fusion automatique.

## Suivi

20/360 espèces documentées sur deux PR, 10/100 mineures et 10/100 locales ; zéro publication confirmée pour ces deux lots. Les anciens lots et variantes ne sont pas inclus dans ce décompte. Suite : BEST-FAI-003, dix mineures des profondeurs cristallines, avec espèces distinctes plutôt que dix stades d'un seul organisme.
