# Publication documentaire des lots BEST-ER-009 et BEST-ER-010

Date : 2026-11-28. Destination : `univers_partage`.

Les fiches préparées dans le dépôt n’apparaissaient pas sur le Site indépendant. La version 52 du Site existant publie désormais les vingt propositions illustrées, avec leur texte intégral dans le lecteur de la bibliothèque.

- [Bibliothèque du Bestiaire](https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site/bibliotheque?category=bestiaire)
- [BEST-ER-009 — Les mystères des forêts anciennes](https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site/bibliotheque?category=bestiaire&q=BEST-ER-009) : dix fiches, identifiants de travail `BEST-ER-009-043` à `BEST-ER-009-052`.
- [BEST-ER-010 — Les profondeurs et les souterrains](https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site/bibliotheque?category=bestiaire&q=BEST-ER-010) : dix fiches, identifiants de travail `BEST-ER-010-053` à `BEST-ER-010-062`.

## Statut et périmètre

Le créateur a demandé la publication progressive des lots, puis signalé leur absence sur cette bibliothèque. Cette autorisation est appliquée à leur visibilité documentaire comme propositions. Elle n’est pas interprétée comme une validation canonique ou mécanique.

Chaque fiche porte la mention « Proposition · non canonique · sans profil 5d6 ». La source reste `en_chantier`, `publish: false`, `canonValidated: false`, `candidateRegistryId: null`. L’adaptateur du Site porte `publish: true`, `sourcePublish: false`, `publicationStatus: published_proposal`, `permanentRegistryId: null`, et conserve le statut `proposition_non_jouee`. Aucun identifiant ESP permanent ni profil de combat n’a été attribué.

Les fiches comprennent description, habitat, écologie et cycle de vie, comportements, capacités descriptives avec limites et contre-mesures, fragilités, variantes, évolution, ressources, quatre amorces et provenance. Les usages artisanaux et alchimiques restent des propositions.

Vingt illustrations WebP originales déjà produites avec les lots sont intégrées, une par fiche. Les originaux et leurs données de provenance restent dans les dossiers sources. Aucun secret MJ ou paquet de campagne privé n’entre dans cette publication.

## Doublons et réserves

L’intégration vérifie les identifiants et les collisions exactes de noms avec le catalogue courant. Les réserves de rapprochement des lots sont conservées dans les fiches. La Ronce-pèlerine (`BEST-ER-009-045`) reste à distinguer du Veilleur des racines ; la Nacreuse des siphons (`BEST-ER-010-059`) pourrait devenir une variante de la Filtreuse du lac de Nacrecombe. La publication ne tranche pas ces arbitrages.

Le lot BEST-ER-008 n’est pas ajouté par cette livraison : les illustrations et les rapprochements signalés dans son audit restent à résoudre.

## Provenance de la mise en ligne

- Site existant : `appgprj_6aefa21ad1bc819198e86d83a74b3484`, même domaine et même audience publique.
- Source actuelle reprise avant intégration : version 51, commit `4dcd63af1fcd27caffdcb689d0b84dbbc1568514`. Les ajouts contemporains de l’Atlas d’Orinor sont conservés.
- Source publiée : `6cbb39bb22577920a0f33fb4c0fa259f7f83b759`.
- Version enregistrée : **52**, identifiant `appgprj_6aefa21ad1bc819198e86d83a74b3484~appgver_371f15f7d3748191ad8e4fbbe1bdcdd0`.
- Publication réussie : `appgdep_6b0b07caa5508191ac1ed674ae37750e`, 2026-11-28T16:56:49Z.
- Archive de déploiement : SHA-256 `2ddcef55d2f5577dca77be120416d638f79297c31f03abbf3485e5dadc4c8b09`.
- Sources éditoriales : lot 009 au commit `603fde12f0469474251cf06c9742f33911369caf` ; lot 010 au commit `9d94f5ea4f05e010f727a2158da27d664dbfb9b5`.

Le manifeste adjacent conserve les vingt identités et les empreintes des articles et illustrations. Le script `scripts/integrate-bestiaire-proposals-sites.mjs` prépare l’adaptation sur un checkout du projet Sites existant. Il ne publie pas à lui seul : l’enregistrement et le déploiement passent par Sites.

## Vérification

- `npm test` du dépôt : réussi avant préparation de cette publication.
- Contrôle des vingt propositions : textes complets, quatre amorces par fiche, trois capacités avec contre-mesures, illustrations et empreintes conformes, liens internes présents, statuts conservés.
- Bibliothèque : **451 cartes préexistantes intégralement préservées, 20 ajoutées, 471 au total** ; catégorie Bestiaire : **69 cartes**. Ce nombre inclut les entrées déjà présentes dans cette catégorie ; il ne correspond pas à 69 espèces validées.
- Catalogue canonique de 35 créatures et catalogue du Studio : inchangés. Les nouvelles fiches ont une variante de lecture seule, sans fiche de jeu mécanique.
- Recette locale : vingt lecteurs sur ordinateur, trois sur mobile à 390 pixels, images chargées, quatre amorces visibles, retour aux filtres, recherche avec accents, état vide, absence de débordement et d’erreurs de chargement.
- Site public : 44 ressources des lots et catalogues contrôlées par SHA-256, toutes conformes à la source publiée.
- Recette répétée depuis le domaine public : vingt fiches sur ordinateur, trois sur mobile, filtres restaurés, images lisibles, zéro erreur de chargement ou de débordement. Le contrôle attend la restauration effective du formulaire après navigation, pour tenir compte du délai réseau.
- Atlas d’Orinor conservé : 40 dossiers et 254 liens narratifs contrôlés ; 52 ressources publiques comparées à la source après publication.

Aucune fusion sur `main`, modification des Archives personnelles d’Orin ou utilisation du workflow Pages. Le dépôt GitHub assure ici le versionnement ; la mise en ligne a bien été effectuée séparément sur le projet Sites existant.
