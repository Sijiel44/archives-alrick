# Enrichir Les Chroniques d’Entre-Rives

Chaque chat du projet a mandat de publier ses créations publiques. Un boulanger d’Orignac peut avoir une fiche dès sa création. Pour écrire qu’Orin l’a rencontré, il faut pouvoir retrouver cette scène dans la campagne.

| Ce que tu prépares | Source dans GitHub | Où le lecteur le trouve |
| --- | --- | --- |
| Nouvelle fiche de l’univers | Un fichier JSON dans `univers-public/fiches/`, sur le modèle de la fiche pilote | Bibliothèque et lecteur du site Chroniques. Les lieux ont la catégorie `atlas`. |
| Correction d’une fiche existante | Reprendre son code et sa source déjà en usage, y compris pour les anciens lots | Même fiche, même adresse |
| Récit, rencontre ou mise à jour de la partie d’Orin | `content/`, portée `jdr_alrick`, références de séance lorsqu’elles existent | Archives d’Alrick sur GitHub Pages |
| Note ou sauvegarde de table | Espace privé du MJ | Studio ou fichier de sauvegarde personnel |

## Publier depuis le chat qui rédige

1. Repartir de `main` sur une branche dédiée. Chercher le sujet par nom, alias et code. Pour une création originale, indiquer son origine éditoriale en quelques mots. Pour une adaptation, indiquer les sources réellement consultées.
2. Pour une nouvelle fiche publique, copier [l’exemple d’Orinor](univers-public/fiches/ATL-ORI-PARCOURS.json), adapter le code, la catégorie, le texte, les liens et le visuel public du Site. Le bloc facultatif `geographie` associe un territoire, son libellé et le type de lieu. Une fiche de type `region` alimente le menu régional. Ses localités référencent son code dans `geographie.region`. Un nouveau territoire apparaît au premier ajout. Un fichier correspond à une fiche. Les sections contiennent du texte et les liens des codes de dossiers lisibles. Le dossier accueille exclusivement du contenu diffusable.
3. Ouvrir la dernière source du [Site Chroniques](https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site/), projet `appgprj_6aefa21ad1bc819198e86d83a74b3484`. Depuis le dépôt GitHub, lancer `node scripts/publier-univers.mjs <checkout-Sites/dist>`. Cette commande prépare le lecteur, la navigation et le catalogue. Elle détecte les collisions de codes et s’arrête si la structure attendue a changé.
4. Lancer `node scripts/verifier-atlas-commun.mjs <checkout-Sites/dist>` et `npm test`, contrôler les résultats dans la Bibliothèque et ouvrir la PR. Le chat qui possède les accès GitHub et Sites peut publier lui-même le lot sur le projet existant. Si un autre chat a publié entre-temps, rouvrir sa dernière version et rejouer l’intégration avant de déployer.
5. Donner la PR et le lien vers la fiche vérifiée en ligne. Si seule la PR est prête, l’indiquer. Une fusion GitHub et une mise en ligne Sites sont deux opérations distinctes.

Pour les Archives, utiliser le [parcours de maintenance de campagne](docs/SEPARATION_SITES_2026-11-17.md). Le workflow Pages sélectionne `public-archives/`. Garder les sources de séance privées, les secrets MJ et les sauvegardes hors des deux publications.

Pour une créature, utiliser le [modèle du Bestiaire](modeles/fiche-bestiaire-publique.json). Renseigner les collections, habitats et expériences de Faille justifiés par la fiche. Décrire aussi son comportement, ses indices et ses capacités. Le bloc `profil` définit un archétype, un rôle, un niveau de référence et une plage habituelle de 1 à 25. Il peut être `null` quand ces repères restent à définir. Le lecteur calcule les valeurs M03, y compris quand le MJ choisit un autre niveau pour sa scène.

Le lot préserve les dossiers déjà en ligne dont les sources se trouvent dans une autre branche. Pour retirer un code géré par ce parcours, déclarer `publish: false` dans son fichier source.

## Rappel à reprendre dans une mission

« Publie le contenu public de ton domaine dans le site existant des Chroniques à partir du dépôt Sijiel44/archives-alrick. Réutilise la fiche et son identifiant si elle existe. Un lieu rejoint l’Atlas de la Bibliothèque. Termine avec la PR, le contrôle effectué et le lien de lecture. »
