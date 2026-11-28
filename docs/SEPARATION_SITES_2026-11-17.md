# Deux sites, deux responsabilités — décision du créateur du 17 novembre 2026

| Destination | Contenu | Maintenance |
| --- | --- | --- |
| `https://sijiel44.github.io/archives-alrick/` | L’Odyssée d’Orin : récit, personnes rencontrées, lieux, faits, projets et documents de campagne | Dépôt `Sijiel44/archives-alrick`, branche dédiée, PR et workflow Pages |
| `https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site/` | Les Chroniques d’Entre-Rives : univers, jeu de rôle, fiches, Studio MJ et espace joueur | Projet Sites existant `appgprj_6aefa21ad1bc819198e86d83a74b3484` ; ouvrir, vérifier, enregistrer et déployer une version |

Depuis le 28 novembre, chaque chat du projet publie les créations publiques de son domaine sur les Chroniques. L’appartenance à l’univers est acquise dès la création. L’attribution d’un événement à Orin demeure documentée dans les Archives. Les notes et sauvegardes de table restent privées. Voir le [parcours commun](../CONTRIBUTING.md) et le [bilan des parcours publics](AUDIT_PARCOURS_2026-11-28.md).

## Contrat de construction

- `npm run build` / `npm run build:archives` produit **public-archives/**. C’est le seul répertoire accepté par le workflow Pages.
- La sélection repose sur `portee: jdr_alrick`, `publish: true`, et une liste fermée de sources historiques sans portée : `config/campaign-legacy.json`. Toute nouvelle fiche doit expliciter sa portée. Les identifiants et les originaux restent intacts.
- Les sommaires de campagne sont reconstruits, les liens vers les fiches exclues deviennent du texte ; recherche, sitemap et liens locaux sont contrôlés. Les révélations gardent leur avertissement et restent hors index.
- `npm run build:integration` génère l’ancien assemblage dans **public/** uniquement pour les tests de compatibilité. **Ne jamais publier ce répertoire.**
- `node scripts/export-studio-sites.mjs <checkout-Sites/dist>` apporte les assets publics autorisés du Studio et les références lisibles sur place. L’export est additif : il ne remplace pas le parcours d’univers existant. Relire le diff du Site avant chaque nouvelle synchronisation pour préserver ses évolutions propres.
- Le Site conserve ses 211 fiches de lecture v22 (95 articles complets vérifiés) et ajoute un accès aux 357 références du catalogue commun. L’export du Studio ne copie pas les fiches de campagne sensibles : seules les adaptations publiques du catalogue sont proposées. Aucun renvoi de lecture ne doit conduire vers GitHub ou les Archives.

## Sauvegardes et continuité technique

Les campagnes créées sur le domaine des Chroniques gardent leur base IndexedDB et sont ouvertes par le Studio complet. Le portail public ne lit plus les campagnes.

GitHub Pages et Sites ont des origines distinctes : leurs données ne peuvent pas migrer toutes seules. Les anciennes adresses `/studio/` et `/studio/espace-joueur.html` servent uniquement à retrouver puis télécharger campagnes, fiches et brouillon, sans effacement ni envoi réseau. L’utilisateur importe ensuite chaque fichier dans le Studio ou l’espace joueur des Chroniques et vérifie l’aperçu. Les fichiers conservent les formats validés et les sommes de contrôle existants. Garder ce dispositif tant que des joueurs peuvent encore avoir des données sur l’ancienne origine.

## Prompts de maintenance

**Campagne :** « Mets à jour les Archives de L’Odyssée d’Orin avec le texte joint [code de source]. Recherche les fiches touchées, distingue les faits des intentions, conserve les identifiants, teste puis publie le lot autorisé sur Pages. »

**Univers ou outil :** « Mets à jour le Site Chroniques d’Entre-Rives existant, projet appgprj_6aefa21ad1bc819198e86d83a74b3484. Préserve ses contenus et données, ajoute [lot] avec des liens internes, vérifie bureau/mobile et publie sur la même adresse. Ne crée pas un nouveau Site. »

## Suite prioritaire

1. Recette en séance avec un MJ et deux joueurs : sauvegarde, restauration, projection choisie et médias. Ce test humain reste à faire.
2. Rapprocher les deux catalogues de lecture internes (parcours éditorial et références de jeu), sans perdre les fiches, leurs codes ni leurs statuts.
3. Progression des PJ : mentorat, décisions MJ, historique et rétablissement.
4. Dossier joueur imprimable et exports de contenus approuvés.
5. Enrichissement de l’Atlas et des renvois « utilisé dans ».
6. Jeu distant : étude d’authentification, permissions et reconnexion avant développement. Le site actuel ne synchronise pas des parties entre appareils.

Tests automatisés réussis et publication ne valent pas homologation en séance.

Recette du 17 novembre : périmètre 2/2 ; construction des Archives et 31 676 liens contrôlés ; Chrome 3/3 sur la récupération/restauration avec notes privées, le lecteur interne et les deux portails à 1365 et 390 pixels. Captures relues. Le débordement des codes documentaires sur mobile a été corrigé. Aucune donnée réelle utilisée.
