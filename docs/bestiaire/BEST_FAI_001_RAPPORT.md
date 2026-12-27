# BEST-FAI-001 — Dix menaces mineures des Failles

Atelier 22.2 · 3 décembre 2026 · création originale destinée aux Chroniques (univers partagé), environ cinq siècles après L’Odyssée d’Orin. Aucune scène jouée attribuée à Orin. Base main 6e729563fd69448abed0cf4720a24f8388692050.

Mandat permanent : publier sur le Site Chroniques existant, utiliser GitHub comme source, préserver les identités et les contenus privés. AGENTS.md, CONTRIBUTING.md, CONTRAT_EDITORIAL.md et le modèle fiche-bestiaire-publique.json consultés.

## Programme

360 créations visées : 100 mineures N1–5, 100 locales N6–10, 60 supérieures N11–15, 50 régionales N16–20, 30 épiques N21–25, 20 exceptionnelles (hors extrapolation automatique M03). Les trois expériences EXPEDITION, INCURSION, COSMIQUE sont des axes combinables, non trois catégories d'origine exclusives. Les niveaux de profils ne fixent pas le danger collectif. Les stades, variantes et doublons ne gonflent pas le compte des espèces.

## Lot

- ESP-FAI-001 — Phalène du Néant — N1 (1–2), faune, soutien
- ESP-FAI-002 — Pince-quartz — N2 (1–3), gardien, defensif
- ESP-FAI-003 — Rampant des fissures — N4 (2–5), predateur, offensif
- ESP-FAI-004 — Sangsue astrale — N3 (1–4), mystique, offensif
- ESP-FAI-005 — Griffe-miroir — N3 (2–5), predateur, offensif
- ESP-FAI-006 — Croque-os translucide — N4 (2–5), predateur, offensif
- ESP-FAI-007 — Crache-spores des brèches — N4 (2–5), mystique, soutien
- ESP-FAI-008 — Mordeur des interstices — N5 (3–5), predateur, offensif
- ESP-FAI-009 — Sifflet de givre — N2 (1–3), faune, soutien
- ESP-FAI-010 — Éponge des retours — N1 (1–2), faune, soutien

Décisions éditoriales : remplacer Frélin des cendres (BEST-ER-008-033, original à retrouver, lien aux Failles non établi), Chasse-Faim juvénile (variante d'une fiche existante) et Larve cristalline (stade, pas une espèce indépendante) par Sifflet de givre, Éponge des retours et Pince-quartz. Les anciens dossiers demeurent inchangés. Harpiste, Mâche-Rune et Ver des Frontières devront être réconciliés sans duplication. Les 41 B-003/B-003.1, 10 BEST-ER-008 et 20 BEST-ER-009/010 sont des chantiers distincts, non comptés automatiquement parmi les 360. La PR #186 rapporte la publication des 20 derniers sur Sites ; vérification actuelle non disponible.

## Validation et limites

Les fiches sont compatibles en structure avec le modèle public et les taxonomies lues dans studio-local/bestiaire-reperes.mjs (collections, habitats, trois expériences et profils à cinq champs). Contrôle de préparation : dix identifiants et plages N1–5 distincts/valides, valeurs d'habitat et d'expérience issues du référentiel. Aucun nouveau calcul moteur. Profils calculables via M03, mais non homologués. Les tags COSMIQUE signifient possibilité de rencontre lors d'une déchirure cosmique, pas puissance épique.

L'accès au navigateur/Sites est indisponible dans ce chat, le clone réseau local échoue. Pas de npm test global, recette navigateur, illustration livrée, contrôle du catalogue Sites ni publication. Les chemins de média sont réservés, pas des fichiers existants. Les dix fiches restent publish:false exclusivement pour éviter un déploiement incomplet (leur existence dans l'univers et leur diffusion sont distinctes). Ne pas lancer de publication avec les codes sans vérifier qu'ils sont absents du catalogue Sites (un publish:false peut retirer une fiche de même code).

## Sortie suivante

Ouvrir la dernière source du Site Chroniques appgprj_6aefa21ad1bc819198e86d83a74b3484 (identifiant exact dans CONTRIBUTING.md, à reprendre depuis ce fichier), vérifier les codes/noms/alias, produire dix planches originales dans la direction artistique existante, déposer les fichiers publics et vérifier les crédits, passer publish:true, exécuter npm test, publier-univers.mjs et les vérifications du Site, contrôler la lecture et le transfert vers Studio à N de référence et en variante. Ne pas déployer sur Pages, ne pas introduire de secrets MJ. Aucun profil supérieur à 25 automatiquement.
