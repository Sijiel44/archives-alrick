# Studio MJ local

## Bestiaire illustré d'Entre-Rives — lot BEST-ER-002

La bibliothèque du Studio propose désormais, en plus des démos et des sept anciennes créatures de rencontre, **vingt-cinq fiches documentaires canoniques du Bestiaire** (**vingt-deux espèces** des berges, prairies, roselières, celliers, vergers, haies, sous-bois, talus calcaires et sources ; **trois individus** illustrés du Studio). Le lot **BEST-ER-006** ajoute dix espèces et dix images originales. Les **trois dragons indépendants** déjà publiés restent **PNJ**, dans le rayon « PNJ et personnages », avec leurs codes et liens historiques préservés. Les cartes donnent accès aux illustrations, aux habitats, aux indices, aux pistes de quêtes et à la source. Les médias sont servis depuis `studio-local/media/` aussi bien en local que sur Pages.

Une référence documentaire canoniquement adoptée ne signifie **ni une rencontre jouée ni un profil 5d6 créé**. « Copier dans la campagne » crée une instance privée et distincte ; les sauvegardes qui utilisent les anciens IDs de démonstration demeurent lisibles. La **Fée des aulnes** est consciente et libre ; un individu nommé et autonome demande sa fiche de **PNJ** séparée. Les 41 candidates B-003.1, les spoilers et les profils M03 non validés ne sont pas ajoutés à cette sélection publique. Le registre B-002 conserve les codes des vingt-deux fiches d'espèces ; les pages Quartz restent séparées des données de campagne.

Pilote local des Chroniques d’Entre-Rives pour préparer, jouer et archiver une séance. Les campagnes sont enregistrées dans le profil du navigateur à l’adresse ci-dessous. La bibliothèque mêle des fiches de démonstration, une sélection des Archives et des ressources privées du MJ.

[Feuille de route et état des lots](FEUILLE-DE-ROUTE.md)

## Lancer

Depuis la racine du dépôt, avec Node.js 24 installé.

```powershell
node studio-local/serve.mjs
```

Ouvrir [l’accueil de découverte](http://127.0.0.1:4380/accueil) ou [le Studio local](http://127.0.0.1:4380/) dans un profil de test. Garder le terminal ouvert pendant l’utilisation. `Ctrl+C` arrête le serveur. Le serveur écoute sur l’interface locale et sert les fichiers de l’application. Pour retrouver les données, revenir avec le même profil et la même adresse, port compris. Voir [l’audit et le lot Accueil](MISSION-LOT-01.md).

Le Studio existe aussi en version statique sur [GitHub Pages](https://sijiel44.github.io/archives-alrick/studio/). Les campagnes sont enregistrées dans le navigateur à l’adresse utilisée. Pour continuer en ligne une campagne commencée sur `127.0.0.1`, la télécharger dans **Sauvegardes** depuis le Studio local, puis la restaurer dans le Studio en ligne. Les fichiers d’aventure privés se sélectionnent depuis le poste du MJ.

## Suivre les quêtes et les indices

Dans une campagne ouverte, **Quêtes et indices** permet de préparer des indices et objectifs, de les relier à plusieurs scènes et de consigner les décisions. Les fiches proposent **Utilisé dans** et leur raccourci Markdown. La projection exige un texte joueur séparé, un aperçu et une sélection explicite. Le suivi et son historique voyagent dans les sauvegardes **v21**. Voir le [guide complet](QUETES-INDICES.md).

Dans **Jouer**, **Fiches liées à la scène** rassemble les références des notes, des repères, de l’aventure et du suivi de quête. **Indices de cette scène** ouvre l’aperçu du texte joueur depuis la scène courante. Relire et sélectionner le texte avant de le présenter.

## Suivre l’ordre des tours

Dans **Jouer → Participants → Ordre des tours**, préparer la liste des participants liés à la scène. Les boutons **Monter**, **Descendre**, **Retirer** et **Ajouter** règlent l’ordre choisi par la table. **Commencer les tours** affiche la manche et le participant actif. Le tour précédent permet de revenir sur un clic. Terminer le suivi laisse la liste prête pour une prochaine rencontre.

Le bandeau de scène donne accès à la fiche et au jet 5d6 du participant actif, puis au tour suivant. Une actualisation du Studio dans **Jouer** reprend la campagne de cet onglet au dernier tour enregistré. L’ordre, la manche et le tour actif sont propres à chaque scène et voyagent dans les sauvegardes privées **v24**.

**Note de table** ouvre un champ de saisie ou de dictée pour la scène en cours. Cochez **À reprendre** pour retrouver la note en tête de **Jouer** et dans le brouillon des repères de fin de séance. Pour retirer le rappel, modifiez la note et décochez-le. Les notes privées voyagent dans les sauvegardes de campagne **v25**.

**Règle d’opposition M03** ouvre le passage correspondant du protocole depuis l’arbitrage et les profils publics du Bestiaire. La fermeture du protocole rend la main à l’arbitrage en cours.

## Créer et jouer son personnage

Ouvrir **Espace joueur** depuis [l’accueil de découverte](http://127.0.0.1:4380/accueil). Le parcours de vie crée un PJ de niveau 5. La création libre vérifie le budget M02 pour un niveau choisi de 1 à 25. Après l’aperçu, enregistrer le personnage pour retrouver sa fiche dans ce navigateur.

- La carte **Donnez-lui une raison de partir** et **1 · Créer mon personnage** ouvrent directement le formulaire. Les deux autres accès du parcours Joueurs déplient les accords de table et les explications des 5d6.
- Dans le formulaire, **Portrait du personnage** accepte un JPG, PNG ou WebP de 3 Mio maximum, réduit sur l’appareil selon le format historique du portrait. Un lien HTTPS direct peut également être utilisé. **Mon portrait** permet de le remplacer ou de le retirer après la création. La sauvegarde personnelle et la fiche M02 destinée au MJ conservent le portrait. Une image par lien reste chez son hébergeur.
- En création libre, les compteurs affichent les 12 points de base, la dépense et le reste du budget du niveau. Chaque caractéristique ou maîtrise donne son coût, son bonus et le prix du prochain point. Les repères des niveaux 1, 5, 10, 15, 20 et 25 utilisent le moteur existant.
- Les maîtrises sont regroupées par armes et défenses, magie et soins, savoirs et métiers. Un domaine personnalisé peut être proposé au MJ. Le mentor, l’école et l’apprentissage déclaré se renseignent dans **Histoire et liens**.
- La fiche se parcourt dans **Fiche**, **Dés**, **Inventaire**, **Capacités**, **Grimoire**, **Notes** et **Sauvegarde**. Les flèches gauche et droite parcourent les onglets au clavier. Les liens directs vers un panneau restent utilisables. **Préparer une action** rejoint les dés.
- Dans **Inventaire**, rechercher un nom, une catégorie ou une description, puis filtrer les objets portés. **Détails** permet de corriger le nom, la quantité, la catégorie et la description, de marquer l’objet comme porté ou de le retirer après confirmation. Le marquage décrit l’équipement choisi. Les effets se règlent avec le MJ.
- Dans **Dés**, annoncer éventuellement l’action, choisir les valeurs et lancer les 5d6. **Consigner ce jet** conserve le résultat et ses modificateurs. L’historique garde les 50 derniers jets consignés. Un enregistrement interrompu peut être réessayé avec le même résultat.
- Depuis l’en-tête de la fiche, **Ajuster PV et mana** ouvre directement les champs de ressources. Dans **Dés**, le détail des bonus suit la caractéristique et la maîtrise sélectionnées avant le lancer.
- **Capacités** propose une recherche par nom, domaine ou description. Chaque fiche se déplie avec sa source, ses limites et l’indication de validation MJ. **Notes** conserve le carnet personnel.
- **Sauvegarder mon personnage** télécharge la fiche et les notes affichées, y compris le texte en cours après un conflit de sauvegarde. **Importer une fiche** vérifie la sauvegarde et affiche son aperçu. La confirmation ajoute une nouvelle copie. Les exports PJ M02 de l’Atelier historique sont également acceptés.
- **Exporter la fiche M02 pour le MJ** télécharge le profil de jeu, le portrait, les capacités et l’inventaire. L’histoire personnelle, les repères d’apprentissage et les notes restent dans la sauvegarde joueur. Le MJ relit et ajoute la fiche dans sa campagne avec **Importer une fiche PJ**.

Chaque espace conserve ses propres enregistrements. Les fichiers se transmettent manuellement. Lorsqu’une fiche joueur a changé dans un autre onglet, copier le texte en cours avant de recharger sa version enregistrée.

Dans **Dés**, choisissez une caractéristique et une maîtrise, nommez l’action, puis utilisez **Épingler cette action**. Trois actions peuvent figurer près des PV et du mana. Un favori remplit la préparation du jet pour que vous indiquiez le seuil annoncé.

Les actions favorites voyagent avec la sauvegarde personnelle **v5** et le carnet **v2**. Les sauvegardes personnelles v1 à v4 et les exports M02 historiques restent importables. La mise à jour du stockage reprend les personnages du même profil. Si un ancien onglet bloque cette mise à jour, le fermer puis recharger l’espace joueur.

### Régie sonore du MJ

Dans **Jouer → Régie sonore**, ouvrir la **Bibliothèque de pistes** et ajouter des liens directs HTTPS avec leurs crédits. Composer une playlist, régler son ordre, puis **Charger** et **Lecture**. Le chargement de la playlist attend la commande de lecture avant de contacter l’hébergeur audio. Pause, arrêt, précédent/suivant, volume et boucle restent accessibles pendant la séance ; **Arrêter le son** reste disponible dans la barre du Studio.

Une playlist associée à une scène est une suggestion : changer de scène conserve le son courant. Changer de campagne arrête le lecteur. Les sauvegardes de campagne v18 conservent les liens, playlists et associations ; les fichiers audio restent chez leur hébergeur. Le son sort uniquement de l’appareil du MJ. Voir [le guide et les limites](REGIE-SONORE.md).

### YouTube, Spotify, Suno et fichiers audio

Dans **Jouer → Régie sonore**, **Ajouter un lien YouTube, Spotify ou Suno** enregistre une source avec son nom et ses crédits. **Ouvrir le média** présente ses commandes sans contacter le service. Un lien YouTube reconnu propose **Charger le lecteur YouTube**, puis les commandes du lecteur officiel restent visibles. La régie sonore se met en pause au chargement. Les restrictions de la vidéo et les annonces du service peuvent s’appliquer. La projection joueur reste indépendante.

Les playlists, albums et titres Spotify s’ouvrent dans Spotify ; les chansons Suno s’ouvrent dans Suno. Leur lecture se pilote dans ces services. Un changement automatique de piste ne lance aucun service. Les paramètres de suivi des liens reconnus sont retirés à l’enregistrement.

**Lire un fichier audio** accepte un MP3, WAV ou OGG de 50 Mio maximum obtenu avec les droits correspondants, par exemple une création téléchargée depuis Suno. Choisir le fichier puis utiliser **Lecture** sur son lecteur. Le fichier reste temporaire sur l’appareil, sans envoi ni intégration à la sauvegarde. Fermer le dialogue, Échap ou quitter la page retire le lecteur ; la régie précédente reste en pause. [Formats de liens, fonctionnement et limites](SERVICE-MEDIAS.md)

### Illustrer directement une scène

Dans **Jouer → Image de scène**, **Ajouter ou modifier l’image** accepte un lien direct HTTPS, une description et des crédits. Choisir **Image entière**, **Panorama recadré** ou **Carte détaillée**, puis demander l’aperçu si nécessaire. Enregistrer conserve ce réglage sans charger ni diffuser l’image. **Préparer cette image** rejoint la régie existante pour relire les champs et confirmer la présentation joueur.

Les sauvegardes de campagne v20 conservent le lien, le cadrage et les crédits ; le fichier reste chez son hébergeur. Les archives antérieures restent lisibles. Retirer l’image de scène retire son association privée. La disponibilité et l’autorisation d’accès de l’hébergeur peuvent limiter l’aperçu ou la préparation de projection.

### Fonds vidéo choisis

Dans **Jouer → Fond vidéo**, configurer un lien HTTPS vers un fichier MP4 ou WebM, une image de remplacement, la boucle et l’assombrissement. **Préparer ce fond** ouvre la régie de projection ; choisir les textes à montrer puis **Préparer la vidéo**. Après relecture, ouvrir ou remplacer la présentation dans la fenêtre joueur. L’enregistrement du réglage ne charge ni ne diffuse le fichier. La vidéo reste muette, avec pause et retrait du fond. Le mouvement réduit affiche d’abord l’image et attend une activation volontaire.

Les sauvegardes v19 conservent ces réglages privés et les liens ; les vidéos restent chez leur hébergeur. Une erreur de remplacement conserve la présentation précédente. Une campagne modifiée pendant le chargement provoque le retrait selon les contrôles de confidentialité existants. [Guide et recette vidéo](FONDS-VIDEO.md)

### Sons et vidéos du catalogue

**Bibliothèque → Sons et vidéos libres**, **Jouer → Régie sonore → Choisir un son libre** et **Jouer → Fond vidéo → Choisir une vidéo libre** ouvrent la même sélection de **55 sons et 55 vidéos**. Chercher plusieurs mots, choisir le type et l’ambiance, puis afficher les résultats suivants si nécessaire. Chaque fiche donne sa source, son auteur et sa licence : **75 médias CC0 et 35 explicitement placés dans le domaine public**. Les dix nouveaux médias illustrent la vie de village : forge, scierie, poterie, roue à eau, toits de village, cloche, cheval, coq et travail du bois. Voir les registres des [sons](MEDIAS-SONS-SOURCES.md) et des [vidéos](MEDIAS-VIDEOS-SOURCES.md).

La consultation et les filtres ne chargent aucun fichier distant. **Écouter** ou **Voir l’extrait** charge uniquement l’aperçu choisi ; écouter un son met la régie sonore en pause. L’aperçu vidéo reste muet et laisse la présentation joueur en cours. **Arrêter l’aperçu**, **Fermer** ou Échap libère ce lecteur. Les fichiers restent chez leur hébergeur et nécessitent une connexion.

**Préparer la piste** ouvre le formulaire audio avec le nom, l’URL et le crédit, à relire avant l’enregistrement dans la campagne. **Préparer ce fond** remplit le réglage de la scène courante ; choisir son image de remplacement avant d’enregistrer. La projection vidéo garde ensuite ses étapes de préparation et de confirmation. Les sources et aperçus se consultent sans campagne ; préparer une copie demande une campagne ouverte et, pour la vidéo, une scène courante.

Les fonds vidéo ont été publiés par les [PR 122](https://github.com/Sijiel44/archives-alrick/pull/122) et [123](https://github.com/Sijiel44/archives-alrick/pull/123), avec [contrôle Pages réussi](https://github.com/Sijiel44/archives-alrick/actions/runs/43757511119). La sélection initiale des 100 médias et le suivi des sauvegardes ont été publiés par les [PR 124](https://github.com/Sijiel44/archives-alrick/pull/124) et [125](https://github.com/Sijiel44/archives-alrick/pull/125), avec [contrôle public réussi](https://github.com/Sijiel44/archives-alrick/actions/runs/43787658828). Les liens de services et les images de scène sont publiés par la PR 128, avec [contrôle public réussi](https://github.com/Sijiel44/archives-alrick/actions/runs/43799116269). Voir le [guide du catalogue](MEDIAS-LIBRES.md) et la [recette du lot précédent](RECETTE-MEDIAS-FIABILITE.md). Une recette automatisée et une publication ne remplacent pas l’essai en séance.

### Compléter l’univers avec ChatGPT

La page **Univers** relie le [guide de contribution](ENRICHIR-UNIVERS.md) et un prompt à copier : sources, recherche des doublons, fiches reliées, brouillons et validation éditoriale. Le catalogue du Studio est un extrait versionné des Archives ; son actualisation et l’édition structurée de l’univers restent des lots à développer. Les créations privées de campagne conservent leur propre usage de table.

### Attribuer une copie d’objet depuis un modèle MJ

Créer une fiche **Objet** dans **Créations**, puis ouvrir sa fiche dans la **Bibliothèque** et choisir **Attribuer une copie à un PJ**. Relire les champs destinés au joueur, choisir le PJ et confirmer la relecture. **Attribuer et préparer l’échange** enregistre une copie indépendante et ouvre l’échange à relire avant téléchargement. Le modèle, ses notes et ses identifiants privés restent dans la campagne. Les versions du PJ permettent le rétablissement ; les PV effectifs et les scènes sont conservés. Voir [le parcours d’attribution](OBJETS-MJ.md).

### Préparer mon équipement depuis le catalogue

Dans **Inventaire → Objets du catalogue**, rechercher une référence publique, filtrer sa catégorie et consulter sa source épinglée. **Préparer une adaptation pour ma table** remplit le formulaire d’ajout ; modifier le nom, la quantité et la description avant **Ajouter l’objet**. Le remplacement d’une saisie en cours demande confirmation. Ces objets documentés appartiennent à l’univers : leur attribution et leurs effets se décident avec le MJ.

Pour un objet déjà saisi, **Détails → Choisir une référence** prépare un lien, confirmé par **Enregistrer l’objet**, en conservant ses autres champs. **Consulter la référence** reste accessible dans la liste. Une source modifiée est signalée ; son actualisation est volontaire. Les références absentes ou futures restent conservées. Les archives peuvent consulter le catalogue et leurs sources.

Le raccourci Markdown de chaque fiche est disponible dans son aperçu. La provenance reste personnelle, conservée dans la sauvegarde v4 et le carnet v1, et exclue des échanges au MJ. Le formulaire libre et les quantités existantes restent utilisables. Voir le [contrat des objets reliés](OBJETS-JOUEUR.md).

### Retrouver et ranger mes personnages

**Parcourir mes personnages** ouvre le répertoire illustré. Rechercher plusieurs mots d’un nom ou d’un métier, choisir **En activité**, **Archives** ou **Toutes les fiches**, puis trier par nom, niveau ou modification récente. Les accents ne changent pas la recherche. Les notes privées ne servent pas de résultats de recherche. Les longues listes s’affichent par groupes de vingt.

**Voir les copies** retrouve les fiches qui partagent la même identité M02, y compris les anciennes versions archivées. Le repère de version d’échange et la date aident à les distinguer ; ils ne remplacent pas la comparaison de la fiche avec le MJ. La fiche ouverte est signalée. La dernière fiche en activité ouverte est retrouvée à la prochaine visite.

**Archiver cette copie** conserve ses données et la retire du sélecteur habituel. Elle reste consultable dans le répertoire et exportable. Ses notes, jets, objets et sorts restent lisibles ; les modifications et les nouveaux jets nécessitent **Remettre cette fiche en activité**. Les valeurs affichées dans une archive sont celles enregistrées. Aucune fiche ni copie liée n’est supprimée automatiquement.

La sauvegarde personnelle v4 conserve cet état d’archive. Restaurer ce fichier ajoute une copie qui garde son état, annoncé dans l’aperçu. Un échange joueur/MJ exclut le rangement privé ; son adoption crée une fiche en activité. Les archives ne sont pas proposées comme copies à comparer avant leur remise en activité. Voir le [contrat de rangement](RANGEMENT-JOUEUR.md).

### Emporter plusieurs personnages

**Sauvegarder mon carnet**, dans **Mes personnages**, propose les fiches enregistrées, archives comprises. Cocher les personnages à emporter, rechercher un nom ou un métier et filtrer les archives si nécessaire. **Cocher les résultats** inclut tous les résultats, même ceux hors écran ; les choix restent conservés lors d’un changement de filtre. Le carnet accepte jusqu’à 100 fiches et 20 Mio. Enregistrer les notes en cours avant l’export si elles doivent être incluses.

Sur un autre appareil, **Restaurer un carnet** vérifie le fichier puis annonce les identités déjà présentes et les contenus identiques. Ces derniers sont décochés par défaut ; leur ajout volontaire reste possible. La confirmation ajoute les copies cochées ensemble et conserve toutes les fiches locales. Une interruption ne laisse aucun import partiel. Un changement depuis un autre onglet impose **Actualiser l’aperçu**.

Le fichier contient les notes, portraits, objets, jets, grimoires et états d’archive. Il reste personnel ; transmettre une fiche au MJ via l’échange individuel. Les sauvegardes individuelles v1 à v4 et le brouillon de création conservent leurs parcours. Le brouillon est transporté séparément. Voir le [contrat du carnet](CARNET-JOUEUR.md).

### Reprendre une création commencée

Le créateur garde automatiquement les choix modifiés dans un **brouillon local**, même si le budget ou le parcours reste incomplet. Le portrait préparé, les champs vides, les domaines personnalisés et les rubriques dépliées suivent ce brouillon. Attendre **Brouillon enregistré dans ce navigateur** ou utiliser **Garder mon brouillon** avant de quitter. **Fermer** et Échap attendent l’enregistrement. Une fermeture forcée avant la confirmation peut perdre les dernières saisies.

**Reprendre mon brouillon** retrouve le formulaire depuis **Mes personnages**. Le navigateur garde un seul brouillon de création à la fois, séparé des PJ enregistrés. **Recommencer** demande confirmation et retire ce brouillon. Après reprise, choisir **Vérifier la fiche**, puis **Enregistrer le personnage** : la création et le retrait du brouillon sont confirmés ensemble. Une erreur d’écriture conserve le brouillon et permet de réessayer.

**Télécharger le brouillon** garde un fichier personnel, y compris les choix non encore enregistrés après un conflit. Sur un autre appareil, utiliser **Importer un brouillon**, lire l’aperçu et confirmer. S’il existe déjà un brouillon local, sa substitution nécessite un choix explicite ; le téléchargement préalable permet d’en garder une copie. L’import reprend une création à terminer et ne modifie aucun PJ enregistré.

Le fichier `chroniques-entre-rives.brouillon-pj` v1 est distinct d’une sauvegarde de personnage ou d’un échange M02. Il conserve les champs du formulaire et le portrait préparé, jusqu’à 512 Kio. Il ne transporte pas les campagnes MJ. Les fichiers altérés, futurs ou contenant des champs inconnus sont refusés. Si deux onglets divergent, télécharger les choix affichés avant de relire le brouillon enregistré. Voir le [contrat des brouillons](BROUILLONS-PJ.md).

### Composer mon grimoire

Dans **Grimoire**, rechercher un sort et filtrer le domaine ou le Cercle indiqué. **Consulter** ouvre sa description, son coût de base, ses limites et sa source. Les six sorts actuels sont des démonstrations du catalogue commun, signalées comme prototypes non canoniques. Les références dépliables donnent accès aux documents sur les écoles, les Cercles et les pratiques.

Choisir **Ajouter à mon grimoire** pour garder une référence avec ses notes personnelles. **Garder à portée de main pour ma séance** la retrouve dans la collection **Pour ma séance**. Ces repères ne valent ni apprentissage ni préparation mécanique d’un sort ; ils n’accordent aucun Cercle et ne changent pas le mana. Chaque personnage conserve son propre grimoire, limité à 80 références.

Si le catalogue change, l’aperçu le signale : **Rattacher à la version affichée du catalogue** est un choix explicite. Une référence absente garde son nom et ses notes. **Retirer du grimoire** demande confirmation. Les notes sont conservées en cas d’échec d’enregistrement ; copier le brouillon avant de recharger après un conflit entre onglets.

La sauvegarde personnelle v4 conserve ces repères, y compris les références absentes. Les échanges joueur/MJ et l’export M02 les excluent. L’adoption d’un échange reporte le grimoire personnel de la fiche comparée sur la nouvelle copie, sans modifier l’originale. Voir le [contrat du grimoire](GRIMOIRE-JOUEUR.md).

### Échanger une version avec le MJ

Dans **Sauvegarde**, **Préparer un échange pour le MJ** télécharge un profil partageable avec son identité et sa version. Transmettre le fichier à la table. Le format M02 historique reste disponible à côté. Dans le Studio, **Importer une fiche PJ** ouvre l’aperçu du fichier et permet de comparer avec un PJ de même identité. Cocher le choix explicite puis importer une nouvelle copie.

Le MJ peut ouvrir **Modifier** sur un PJ M02 ou sa fiche dans la bibliothèque, puis **Préparer un échange pour le joueur**. L’aperçu contient le profil enregistré et les PV courants de la séance. Le téléchargement sélectionne cette seule fiche. Le joueur reçoit le fichier avec **Importer une fiche**, compare les valeurs et adopte s’il le souhaite. La nouvelle copie devient active ; les notes et les jets de la copie comparée sont repris. La fiche précédente reste dans **Mes personnages** et les versions reçues portent un repère dans la liste.

Une divergence est signalée quand la base reçue ne correspond pas au profil local. Une version identique est reconnue. Le choix du fichier et la provenance se déplient pour laisser place aux changements. Une fiche comparée modifiée dans un autre onglet oblige à refaire la comparaison.

Le mode **Créer un nouveau participant** conserve la fiche précédente avec ses notes MJ et ses liens de scène ; le MJ choisit la nouvelle copie dans la scène quand il souhaite l’utiliser. Les échanges restent manuels et l’expéditeur est déclaré dans le fichier. Voir le [contrat d’échange v1](ECHANGE-PJ.md) pour les champs transférés et les limites.

### Actualiser le PJ déjà présent dans une campagne

Dans **Importer une fiche PJ**, charger un échange versionné, puis comparer avec le bon PJ. Le choix **Créer un nouveau participant** reste proposé par défaut. Sélectionner **Actualiser le PJ comparé** pour garder le même participant dans toutes ses scènes. Relire les différences et l’effet annoncé, puis cocher la confirmation. Le nom, le profil et les ressources reçus deviennent actifs ; les notes MJ et les liens restent en place.

Le bouton **Versions**, dans la liste des PJ ou leur fiche, donne accès aux états précédents. Choisir un état pour consulter son profil et ses PV au moment du changement. **Rétablir cette version**, après confirmation, enregistre une nouvelle décision. Les combats et les changements ultérieurs restent consultables. Les anciens impacts sont toujours vérifiés avec le profil utilisé à l’époque.

La sauvegarde privée de campagne passe à la version 17 dès le premier changement de version. Elle conserve les états précédents ; aucune suppression automatique ne les réduit. Si la sauvegarde dépasse la limite existante de 4 Mio, le Studio refuse l’écriture et conserve les données enregistrées. Les sauvegardes antérieures restent importables. Le joueur continue de recevoir uniquement le profil partageable et garde sa sauvegarde personnelle v4.

## Préparer une soirée

Sur [l’accueil public](http://127.0.0.1:4380/accueil), le menu **Parcours** mène à **Univers** et **Joueurs**. Le premier relie l’Atlas, la vie quotidienne et les passages entre les mondes. Le second accompagne la création d’un personnage, la préparation du groupe et une première action 5d6. Les étapes se lisent directement dans l’accueil.

1. À l’accueil, créer un one-shot ou une campagne libre et choisir le niveau de départ entre 1 et 25. Le one-shot donne des repères de préparation. Les deux modes utilisent les mêmes fiches.
2. Dans **Préparer**, enregistrer deux personnages. Dans **Bibliothèque**, copier une créature fictive. Modifier son exemplaire de campagne si nécessaire.
3. Créer une scène, cocher les participants et saisir une note privée MJ. Enregistrer, puis passer à **Jouer** pour retrouver la scène active et ses participants.
4. Choisir **Présenter**, cocher le titre ou le texte de la scène et relire l’aperçu avant de l’afficher dans la fenêtre joueur.
5. Fermer et rouvrir le navigateur. Reprendre la campagne depuis l’accueil et vérifier la scène courante.

En cas de conflit entre deux onglets, le premier enregistrement validé est conservé. Garder ou copier le brouillon du second onglet avant de recharger l’état enregistré. Vérifier les changements puis les reporter depuis cet état.

## Consulter les participants pendant la séance

Dans **Jouer**, ouvrir **Répertoire de séance**, ou **Ouvrir la fiche** sur un participant. Rechercher un nom ou un métier, filtrer par **PJ**, **PNJ** ou **Créature**, puis choisir **Cette scène** ou **Toute la campagne**. Les créations descriptives PNJ et créatures apparaissent aussi dans la campagne ; les consulter ne les rattache pas à la scène et ne leur attribue pas de profil mécanique.

Depuis la liste **Participants**, **Préparer un jet 5d6** ouvre l’arbitrage avec le nom et les valeurs du participant doté d’un profil.

Sur ordinateur, le répertoire reste à côté de la fiche. Sur téléphone, **Choisir une fiche** et **Lire la fiche** alternent les deux vues. **Fiche précédente** et **Fiche suivante** suivent les résultats filtrés. Au clavier, les flèches, Début et Fin déplacent le focus dans la liste, Entrée ouvre la fiche et Échap ferme le dialogue. **Retour à la scène** rend le focus au titre de la scène courante. Les filtres et le dernier choix restent disponibles tant que la campagne et la scène restent les mêmes dans cet onglet.

La consultation conserve la campagne telle quelle. Les notes restent dans la régie MJ, et la projection joueur conserve sa sélection approuvée. Après une sauvegarde dans un autre onglet, **Actualiser les fiches** relit les données avant de permettre une nouvelle action. Les commandes de fiche réutilisent les outils existants : profil natif 5d6, préparation d’action, projection choisie et, pour les PJ, échange et historique de versions.

## Préparer dans la Fresque et improviser

- Dans **Préparer**, la Fresque présente les scènes de gauche à droite. La vue liste donne accès aux mêmes commandes. Déplacer une scène change son ordre dans la préparation. La scène courante reste la même.
- Choisir une taille de carte dans la vue horizontale et filtrer les repères par type. **Ajouter un repère** permet de rédiger un indice, un lieu ou une conséquence possible. Rattacher le repère à une scène ou le placer en réserve. Le titre déplie sa fiche, où son emplacement peut être modifié.
- Relier une scène de départ à une scène d’arrivée et, si utile, nommer la condition. Par exemple, relier **Le gué** à **Le sentier des saules** avec la condition « Si le courant monte ». La piste apparaît dans **Jouer** quand la scène de départ est courante. Le MJ choisit quelle scène lancer.
- Dans **Jouer**, rechercher une scène, une fiche de cette campagne ou une référence de la bibliothèque. Ouvrir une fiche depuis les résultats ou choisir une autre scène.
- Les repères de la scène courante sont disponibles dans **Jouer**, dans un panneau privé MJ. Ajouter un repère depuis ce panneau le rattache à la scène par défaut.
- Utiliser **Improviser une scène** pour créer une scène pendant la séance. Choisir de la jouer tout de suite ou de la garder en réserve. Les deux choix l’ajoutent à la Fresque. Les notes et les conditions des liens restent dans la régie MJ.

Ouvrir **Mini-carte de la Fresque** dans **Préparer**. Le losange indique la scène courante et les points signalent les scènes reliées. Choisir un numéro ou utiliser **Scène à repérer** pour lire les embranchements entrants et sortants de cette scène. Sur les repères, les flèches gauche et droite parcourent la Fresque. **Rejoindre la carte** place le focus sur la carte dans la vue horizontale ou la vue liste. **Repérer la scène courante** ramène la mini-carte au point de reprise.

Le repérage est un geste de préparation. La commande **Jouer** sur une carte reste le geste qui change la scène de la partie.

Dans **Couloirs de campagne**, créez un fil narratif, puis choisissez-le dans le menu **Couloir** des cartes concernées. Le filtre affiche ce fil dans l’ordre général de la Fresque. La mini-carte garde tous les embranchements, et **Rejoindre la carte** réaffiche une destination hors du filtre. Pour déplacer les cartes, revenez à **Tous les couloirs**. Supprimer un couloir replace ses scènes dans **Sans couloir**. La sauvegarde v13 conserve les couloirs et leurs affectations.

### Préparer la Fresque depuis une aventure

1. Créer ou ouvrir une fiche **Aventure** dans la campagne. Dans **Scènes ou jalons**, écrire un titre par ligne. La notation `Le gué :: La passe s’ouvre à minuit.` place ce qui suit `::` dans les notes privées. Relier à l’aventure les lieux, PNJ, rencontres ou missions à garder sous la main.
2. Dans **Préparer → Ouvrir les aventures du MJ**, ouvrir la fiche puis choisir **Préparer la Fresque**. Relire la liste et ouvrir l’aperçu. Pour chaque scène, vérifier le titre, compléter au besoin le texte partageable et choisir les fiches à garder dans la régie. Modifier la liste des jalons reconstruit l’aperçu.
3. Choisir si les scènes doivent être reliées dans l’ordre, puis confirmer l’ajout. Jusqu’à 12 scènes sont ajoutées à la fin de la Fresque dans une seule sauvegarde. La campagne conserve son point de reprise ou prend la première scène si la Fresque était vide.
4. Ouvrir **Fiches de préparation** sur une carte de la Fresque ou dans **Jouer** pour retrouver la source et les références sélectionnées. Une aventure préparée donne ensuite accès à **Voir les scènes dans la Fresque**. Les scènes et leurs embranchements se modifient avec les commandes habituelles.

## Parcourir la bibliothèque et l’Univers

1. Ouvrir **Bibliothèque** pour choisir **Atlas**, **Bestiaire**, **Objets et équipements**, **Sorts et rituels**, **Capacités et actions**, **Aventures et quêtes**, **Imagerie** ou **Fiches de campagne**. La barre de recherche de l’accueil interroge toute la bibliothèque. Dans un rayon, elle cherche dans celui-ci. Les résultats peuvent être filtrés par catégorie, type, origine et statut, ainsi que par niveau exact pour les PJ.
2. Dans l’**Atlas**, filtrer par exemple sur **Villes** ou **Villages**. Les plans et cartes se retrouvent aussi dans **Imagerie**, avec les illustrations du Studio. **Univers** sépare les repères de lore sur les Couronnes, les Failles, les peuples et la magie des outils de préparation.
3. Ouvrir **Voir la fiche** pour lire son résumé, son statut, la source et les **Fiches liées**. Une fiche peut porter le statut **Lore validé**, **Fait joué**, **Proposition de jeu** ou **Prototype**, selon son origine. Les sorts repris du Grimoire servent de références de démonstration. Les capacités et rituels sont consultables depuis leurs dossiers de référence.
4. Utiliser **Copier** dans **Raccourci Markdown**. Insérer `[[GEO-013]]`, `[[GEO-013|Dornaël]]` ou `[Dornaël](#fiche/GEO-013)` dans une description de scène, une note de scène ou un repère. La régie ouvre les références connues dans l’aperçu. **Fiche précédente** revient au document consulté avant le lien. Une adresse de type `/#fiche/GEO-013` ouvre aussi directement la référence à l’arrivée dans le Studio.

Les résultats de recherche proposent **Cartes** pour parcourir les illustrations et **Liste** pour comparer des fiches plus compactes. Le Studio mémorise ce choix dans le profil navigateur. Les filtres se replient sur téléphone et leur titre indique combien sont appliqués.

## Réutiliser une fiche en campagne

- Depuis un lieu de l’Atlas, choisir **Créer une variante**. Le bouton **Créer un lieu** ouvre une fiche privée de lieu. Depuis un repère personnel, **Copier comme repère** permet de réutiliser la fiche dans une autre campagne du profil. Choisir une scène ou la réserve. Depuis **Jouer**, la scène courante est proposée par défaut.
- Dans le **Bestiaire**, une créature peut rejoindre la campagne comme exemplaire descriptif. La copie garde l’identifiant et la version de la référence. L’**Atelier du Bestiaire** permet aussi de préparer des profils mécaniques de créature ou de PNJ.
- Retrouver la variante dans la Fresque, en séance ou dans **Fiches de campagne**. Pour modifier l’original d’une autre campagne, ouvrir la campagne source depuis la fiche.

**Créer un repère** ajoute une fiche personnelle à la campagne active. Les notes de PJ et les notes de scène sont consultables dans leurs écrans MJ respectifs. La recherche de la bibliothèque indexe les descriptions des repères, les noms et niveaux des PJ, et les descriptions de créatures.

## Illustrations du Studio

L’accueil présente une vue des rives au crépuscule. **Imagerie** réunit cinq illustrations du Studio, dont la Lamproie de nacre, un schéma régional et les sept plans de quartiers des Archives. Les plans sont des repères schématiques. La fiche d’une copie de créature retrouve l’image de sa référence quand l’identifiant et la version correspondent. Voir les [illustrations et leurs prompts](media/PROVENANCE.md).

Dans **Bibliothèque → Imagerie**, choisir **Ajouter une image par lien** et coller son adresse HTTPS directe. Renseigner le titre, une description courte et, si disponible, le crédit ou la licence. Le champ **Provenance et droits** distingue les créations du projet, les images générées pour lui, les autorisations indiquées et les droits à vérifier.

Choisir **Image indépendante** pour l’ajouter uniquement au rayon ou sélectionner la fiche de campagne à illustrer. Le même formulaire s’ouvre depuis une fiche de PJ, de PNJ, de créature ou une autre création du MJ. La fiche de l’image permet de corriger son lien, de changer sa fiche associée ou de la retirer. Les images par lien s’affichent dans la régie du Studio. La sauvegarde privée v15 conserve leur adresse et leurs crédits. L’image elle-même reste chez son hébergeur. La projection joueur utilise les illustrations locales.

## Composer ou importer un profil 5d6

Dans **Bestiaire 5d6**, choisir **Composer**, saisir le nom, puis sélectionner le type, l’archétype, le rôle et le niveau. **Prévisualiser le profil** utilise le générateur M04 et la fiche M05 d’origine pour afficher les valeurs brutes, les bonus, les PV maximum, le mana, les maîtrises et les défenses. **Importer une fiche** accepte l’export individuel `alrick.bestiary.v1` de l’Atelier historique. Relire l’aperçu avant de cliquer sur **Ajouter à la campagne**. La copie reçoit son identifiant propre et garde le profil source dans la sauvegarde privée.

Dans **Préparer**, ouvrir **Fiche 5d6** à côté du profil ou rattacher celui-ci à une scène. Dans **Jouer**, la fiche d’un participant peut préremplir un jet simple à partir de la caractéristique et de la maîtrise choisies. Le MJ confirme toujours l’annonce et la conséquence. La fiche affiche les résistances et l’absorption M03 pour consultation.

## Appliquer le protocole de jeu

Le bouton **Protocole de jeu** dans **Jouer** et **Consulter le protocole** dans **Préparer** ouvrent le guide de table. Depuis une scène courante, **Arbitrer une action · 5d6** permet d’annoncer l’intention et l’enjeu. Pour un jet simple, saisir le score brut et le rang de maîtrise, puis valider l’annonce avant de lancer les dés du Studio ou de saisir les cinq dés de la table. Le Studio utilise le moteur M01 des Archives. Pour une action certaine ou impossible, choisir l’issue sans jet.

Saisir la conséquence retenue puis l’enregistrer dans le **Journal de jeu** de la scène. Le journal est privé. Pour préparer la prochaine séance, relire les entrées et écrire séparément la chronique destinée aux joueurs. Voir [le protocole et l’inventaire des raccords historiques](PROTOCOLE-JEU.md).

## Créer des fiches pour la campagne

1. Ouvrir une campagne, puis choisir **Créations**. Les modèles couvrent PNJ, créatures, rencontres, quêtes, missions, aventures, lieux, factions, objets, sorts, rituels et capacités. Les rayons spécialisés de la **Bibliothèque** proposent aussi un accès direct à leur modèle principal.
2. Renseigner le nom, les champs propres au modèle et l’état de préparation. Dans l’Atlas, le type de lieu est obligatoire. Choisir au besoin un parent parmi les lieux de la campagne. Les fiches de lieux donnent accès au parent et aux enfants.
3. Ajouter des fiches liées depuis le catalogue ou depuis la même campagne. La fiche enregistrée fournit un raccourci `[[creation-…]]` à coller dans un champ de fiche ou de repère. **Ajouter comme repère** place le raccourci dans la réserve ou la scène courante. Les notes MJ restent dans la fiche privée.
4. Pour un PNJ ou une créature, **Préremplir un profil 5d6** ouvre le Bestiaire 5d6 avec le nom et la description. Confirmer séparément le profil mécanique. Les sorts, rituels, capacités et objets renseignent la préparation et servent de référence à la table. Leur application reste une décision du MJ.

## Importer une aventure prête à jouer

1. Ouvrir ou créer la campagne de destination. Dans **Préparer**, choisir **Importer une aventure**. La même commande est disponible dans **Bibliothèque → Aventures et quêtes**.
2. Sélectionner un fichier `.cer-aventure.json`. Vérifier l’accroche, les scènes, les fiches et les embranchements dans l’aperçu. **Consulter les scènes et les notes privées du MJ** ouvre le dossier de préparation.
3. Choisir **Ajouter l’aventure à la Fresque**. Les scènes et leurs fiches sont copiées ensemble. Le point de reprise est conservé. Si la Fresque est vide, la première scène importée devient le point de reprise. Les cartes et fiches peuvent ensuite être adaptées dans la campagne. Un deuxième import de la même source dans cette campagne est refusé, y compris quand le fichier porte une version de contenu plus récente.
4. Choisir **Jouer** sur la scène voulue. Les fiches de préparation et les conditions des embranchements sont destinées au MJ. La fenêtre joueur reçoit le titre, le texte ou l’image que le MJ sélectionne dans l’aperçu de projection.

Le fichier local *Le Pain des Fidèles* est fourni séparément dans `private/aventures/le-pain-des-fideles.cer-aventure.json`. C’est une adaptation narrative de Q-DECH-01 pour une table débutante, avec quatre scènes, neuf fiches et six embranchements. Le dossier relève d’une proposition non jouée. Les oppositions chiffrées se règlent avec les profils et le module choisis par la table. Garder le fichier dans un emplacement privé, à part des pages distribuées aux joueurs.

### Format du fichier d’aventure

L’enveloppe `chroniques-entre-rives.aventure` en version `1` est limitée à 512 Kio. Elle contient `format`, `version`, `source`, `adventureId`, `creations`, `scenes` et `links`. La source décrit un identifiant de scénario, une version de contenu et une référence documentaire. Les identifiants internes commencent par `creation-<source.id>-`, `scene-<source.id>-` et `branche-<source.id>-`. Ils sont résolus dans la campagne de destination.

Le paquet contient une fiche **Aventure** et jusqu’à douze fiches liées, ainsi qu’une à douze scènes et jusqu’à trente-six embranchements. Les fiches reprennent les champs de l’atelier et les scènes portent `id`, `title`, `description`, `privateNotes` et `referenceIds`. Les embranchements portent `id`, `fromId`, `toId` et `label`. Toutes les références du paquet pointent vers des fiches ou des scènes du même fichier. Les champs inconnus et dépendances manquantes sont signalés avant l’import. Les données importées sont conservées dans la sauvegarde de campagne v16.

## Créer un PJ libre

1. Dans **Préparer → Personnages joueurs**, choisir **Créer un PJ libre**. Le niveau initial reprend celui de la campagne et peut être ajusté de 1 à 25.
2. Répartir 12 points dans les quatre caractéristiques de départ, avec un score de 1 à 5 chacune. Fixer les valeurs finales et les rangs de maîtrise. Le budget s’actualise selon le niveau et les coûts M02. Le métier, le récit, les liens et le but sont facultatifs.
3. Choisir **Vérifier le budget et la fiche**, relire les valeurs, les bonus et les ressources, puis **Créer le PJ**. La fiche est jouable en régie et peut être préparée pour la vue joueur avec la sélection habituelle.

## Créer un PJ par parcours de vie

1. Dans **Préparer → Personnages joueurs**, choisir **Créer par parcours de vie**. Renseigner le nom, les quatre périodes, le mode de transmission et la lecture. La campagne affiche son niveau de départ à côté du niveau 5 du parcours historique.
2. Si utile, écrire l’histoire, les liens et mentors, et le but du PJ. Ces champs décrivent le personnage. Les quatre périodes orientent le calcul natif M02.
3. Choisir **Prévisualiser le PJ**. Relire le budget, les caractéristiques, les maîtrises, les ressources et le récit. **Revenir aux choix** conserve la saisie pour la modifier. **Créer le PJ niveau 5** ajoute la fiche à la campagne.
4. Rattacher le PJ à une scène et ouvrir sa fiche depuis **Préparer** ou **Jouer**. **Parcours et récit** réunit les choix narratifs dans la fiche privée. Le PJ utilise le même format de sauvegarde v9 que les fiches M02 importées.

## Importer un personnage joueur M02

1. Dans **Préparer → Personnages joueurs**, choisir **Importer une fiche PJ** puis un export JSON `alrick.sheets.v3` de l’Atelier historique.
2. Sélectionner une fiche. L’aperçu montre les caractéristiques, les ressources, les maîtrises, les résistances, les capacités et l’inventaire. L’Atelier M02 fournit le contrôle de budget.
3. Créer un PJ ou rattacher la fiche à un PJ narratif. Le rattachement conserve le nom, les notes et les scènes. Le niveau vient de la fiche. Seule l’entrée sélectionnée est conservée dans la sauvegarde privée.
4. Dans **Jouer**, ouvrir la fiche d’un participant pour préremplir un jet ou la cibler en opposition. Les PV partent de la valeur de l’export et évoluent après validation du MJ.

## Présenter une scène

1. Dans **Jouer**, choisir **Présenter** dans les actions rapides ou **Préparer la projection** dans le panneau de scène.
2. Cocher le titre, le texte ou les deux. Choisir éventuellement une image dans **Carte ou portrait à montrer**. Les illustrations liées à la scène apparaissent dans le premier groupe. La régie affiche un aperçu de la sélection. Les notes privées, repères et fiches de préparation restent dans la régie.
3. Choisir **Ouvrir une fenêtre joueur** pour la déplacer sur un deuxième écran ou partager cette fenêtre. **Montrer sur cet écran** affiche le même aperçu sur place. Le panneau de scène propose aussi un raccourci d’affichage local.
4. Utiliser **Retirer la scène de la fenêtre joueur** depuis la régie. Le changement de scène, la sortie de **Jouer** ou une nouvelle sauvegarde retirent la fenêtre. Chaque présentation reprend avec les champs décochés.

Pour montrer une image seule depuis **Bibliothèque**, ouvrir une fiche illustrée et choisir **Préparer la projection de l’image**. Relire l’aperçu, puis l’afficher dans la fenêtre joueur ou sur place. Les cartes de l’Atlas et les illustrations locales du catalogue sont disponibles. La projection utilise une image par présentation et le choix est temporaire.

## Préparer le carnet d’ambiances

1. Dans **Préparer**, ouvrir **Carnet d’ambiances** sur une carte de la Fresque. Dans **Jouer**, le raccourci **Ambiances** rejoint le carnet de la scène courante.
2. Choisir **Ajouter une ambiance**. Donner un nom privé et composer un titre, un texte ou une image du catalogue. Le bouton **Reprendre le titre et le texte de la scène** fournit un point de départ. Une scène peut conserver jusqu’à 12 ambiances.
3. En séance, choisir **Préparer** sur une ambiance. Vérifier l’aperçu et ajuster les champs ou l’image pour cette présentation. Le nom de travail reste dans la régie. Ouvrir la fenêtre joueur ou afficher la sélection sur place.
4. Utiliser **Modifier** ou **Supprimer** pour gérer les ambiances de la scène. Les sauvegardes privées v12 conservent le carnet et les identifiants des images du catalogue.

Quand la fenêtre joueur est déjà ouverte, **Préparer** affiche la prochaine ambiance dans la régie. **Remplacer dans la fenêtre joueur** confirme l’envoi à cette même fenêtre. **Annuler** laisse la présentation en cours visible. **Retirer la projection en cours** reste accessible dans le dialogue. Si la fenêtre a été fermée, **Ouvrir une fenêtre joueur** permet de la rouvrir avec l’aperçu préparé.

## Présenter une fiche joueur

1. Ouvrir la **Fiche 5d6** d’un PJ de la campagne depuis **Préparer** ou depuis les participants dans **Jouer**. Choisir **Préparer la fiche joueur**.
2. Cocher les champs à montrer et relire l’aperçu. Le nom est facultatif. L’option **Inventaire** affiche uniquement les noms et quantités des objets. Les notes, le récit privé, les liens de source et les détails des objets restent dans la régie.
3. Choisir **Ouvrir une fenêtre joueur** pour un écran séparé ou pour le partage de cette fenêtre dans Discord. **Montrer sur cet écran** utilise la projection locale existante.
4. Utiliser **Retirer la fiche joueur** dans la barre du Studio. Le changement de contexte ou de révision et la fermeture normale du Studio retirent aussi la fiche. Selon le navigateur, la fenêtre se ferme ou garde un message de retrait.

La présentation est une lecture temporaire locale. Les choix sont à refaire à chaque présentation. La fenêtre reçoit seulement le document de la fiche choisie et ne peut pas lire le stockage du Studio.

## Résoudre une opposition M03

1. Dans **Préparer**, rattacher un PJ M02, une créature ou un PNJ doté d’un profil 5d6 à la scène. Dans **Jouer**, choisir **Opposition · M03**. Le bouton **Cibler en opposition** d’une fiche de participant présélectionne sa cible.
2. Annoncer l’intention et l’enjeu. Choisir la cible, le type d’impact et les valeurs brutes de l’attaquant. La fiche de cible donne la résistance et la protection. **Valider l’annonce** fixe ces choix avant le lancer.
3. Lancer les dés ou saisir les cinq faces de la table. Relire le résultat et décrire la conséquence. Si des dégâts sont proposés, cocher **Appliquer ce changement de PV** pour les inscrire avec l’action. Laisser la case vide pour consigner le jet avec les PV actuels.
4. Retrouver le résultat dans le journal de la scène et les PV en jeu dans **Participants** ou dans la fiche. À zéro PV, le participant est hors de combat et le MJ décide de la suite narrative.

L’influence mentale propose un effet narratif. Le raccord magique utilise les valeurs saisies pour l’impact. Les coûts de mana, les soins et les effets des capacités relèvent de raccords ultérieurs. [Protocole détaillé](PROTOCOLE-JEU.md)

## Terminer et reprendre une séance

Le tableau de bord de l’**Accueil** affiche le point de reprise, les PJ et la dernière séance archivée. Dans **Jouer**, la barre d’actions donne accès à la recherche, aux notes, à l’improvisation, à la projection et aux sauvegardes.

1. Dans **Archiver**, ajouter une séance et cocher uniquement les scènes effectivement jouées et confirmées. La Fresque affiche ensuite leur statut. La scène active reste le point de reprise.
2. Écrire le résumé et les repères de la prochaine séance dans les champs **Privé MJ**. Rédiger séparément la chronique destinée aux joueurs.
3. Relire la chronique dans l’archive, puis l’approuver pour copier ou télécharger le texte affiché. Une modification du texte retire son approbation. Les copies déjà faites restent disponibles chez leurs destinataires.

## Jouer et consigner un interlude

1. Ouvrir **Interludes** depuis **Préparer** ou **Jouer**, puis choisir **Préparer un interlude**. Donner un titre, choisir le type d’activité et préciser si elle a lieu après une scène ou entre deux séances.
2. Après l’activité, choisir **Consigner** dans la liste **À jouer**. Indiquer la date de jeu, le résultat et ses conséquences. Les décisions de règles restent à la table.
3. Retrouver l’entrée dans **Archiver → Interludes consignés**. Le journal classe les résultats par date de jeu et permet de corriger un résultat. Les notes de préparation et les résultats font partie de la sauvegarde privée. La chronique destinée aux joueurs se rédige dans l’archive de séance.

## Sauvegarder hors du navigateur

Dans **Sauvegardes**, télécharger l’archive JSON et la déplacer dans un dossier privé hors du dépôt. L’archive contient les notes MJ en clair. Le contrôle SHA-256 sert à détecter une altération accidentelle du fichier.

Le suivi distingue **Dernier téléchargement lancé** et **Dernier fichier relu et vérifié**, avec date et révision. Après le téléchargement, sélectionner le fichier dans **Restaurer une sauvegarde** pour en vérifier l’empreinte SHA-256. L’aperçu peut servir à cette relecture même si la campagne existe déjà ; la restauration reste bloquée en cas de doublon. Une copie de même révision dont le contenu diffère de la campagne enregistrée est signalée et ne valide pas la copie de l’état courant.

Le lancement du téléchargement ne confirme pas la présence du fichier sur le disque. Le suivi appartient au navigateur utilisé et conserve des métadonnées séparées de la campagne. Une modification ultérieure rend la copie à renouveler ; un changement dans un autre onglet demande d’actualiser la campagne avant la comparaison. Dans **Archiver**, un rappel rejoint les sauvegardes lorsque la copie courante reste à vérifier.

**Exporter un diagnostic du stockage** télécharge volontairement les nombres d’entrées lisibles et illisibles, des codes d’erreur et au plus cent identifiants hachés. Le rapport exclut les noms, notes et contenus des campagnes ; les entrées restent en place. Relire le rapport avant de le transmettre.

Si une entrée enregistrée dans ce profil est illisible, le Studio indique le nombre d’entrées concernées et les conserve sur place. Ouvrir chaque campagne encore lisible depuis **Mes campagnes** pour en télécharger une copie. Si le navigateur refuse l’accès à tout le stockage, le Studio affiche l’erreur générale. Le message de lecture partielle concerne les entrées du profil que le navigateur a pu lire.

Pour vérifier la restauration, ouvrir le même Studio dans un autre profil de test, choisir le fichier, lire l’aperçu et confirmer. Une campagne de même identifiant bloque l’importation. Le Studio local accepte les sauvegardes v1 à v21 et v24. Le Site accepte aussi ses formats v22 et v23. Les embranchements et l’improvisation utilisent au minimum le format v2, les archives de séance le format v3, les repères le format v4, les repères copiés avec leur provenance le format v5, le journal d’actions simples le format v6, les profils mécaniques du Bestiaire le format v7, les oppositions M03 le format v8, les fiches PJ M02 le format v9 et les créations privées avec leurs liens le format v10. Le format v11 conserve les scènes issues d’une aventure et leurs fiches de préparation. Le format v12 ajoute le carnet d’ambiances de chaque scène. Le format v13 ajoute les couloirs, le format v14 les interludes, le format v15 les images par lien le format v16 les aventures importées, le format v17 les changements de version des PJ, le format v18 la régie sonore, le format v19 les fonds vidéo choisis , le format v20 les images de scène par lien le format v21 les indices, objectifs et décisions de quête et le format v24 l’ordre des tours par scène. Pour revenir à une version plus ancienne, conserver un export daté d’avant les nouvelles opérations et le restaurer dans un profil vierge. Le bouton **Restaurer** attend une sauvegarde du Studio. Importer les fiches historiques depuis **Préparer** pour les PJ ou **Bestiaire 5d6** pour le Bestiaire.

## Vérifier le pilote

```powershell
npm.cmd --prefix studio-local/tests ci
npm.cmd --prefix studio-local/tests test
node studio-local/build-catalogue.mjs --check
git rev-parse HEAD
```

La recette automatisée ouvre Google Chrome avec des profils de test isolés et des données fictives. Le serveur de recette choisit un port libre. Utiliser `CHROME_BIN` pour indiquer un autre chemin vers un navigateur Chromium installé. Le contrôle du catalogue et la recette historique nécessitent les dépendances installées par `npm.cmd ci` depuis la racine du dépôt. La recette historique se lance ensuite avec `npm.cmd test`. Voir [la décision d’architecture](DECISION.md).

## État du lot et suite

La sélection initiale des 100 médias et le suivi technique des sauvegardes sont publiés par les PR 124 et 125, avec [contrôle public Pages réussi](https://github.com/Sijiel44/archives-alrick/actions/runs/43787658828). Les trois alertes npm héritées de sharp, minimatch et source-map-js ont été traitées ; l’audit communiqué pour les dépendances installées indique **0 vulnérabilité**.

Le complément multimédia est publié par la [PR 128](https://github.com/Sijiel44/archives-alrick/pull/128), avec 110 médias et les liens YouTube, Spotify et Suno. Ses tests finaux passent 182 cas Chrome, 29 Edge et cinq parcours publics ; les réponses des services sont simulées dans les tests. Voir sa [recette détaillée](RECETTE-SERVICES-IMAGES.md).

Le lot courant apporte le suivi des quêtes, indices et objectifs, les liens de retour et la sauvegarde v21. Voir le [guide](QUETES-INDICES.md) et la [recette](RECETTE-QUETES-INDICES.md).

**L’essai avec un MJ et deux PJ n’a pas été réalisé.** Il doit couvrir l’aventure, les sauvegardes, l’audio, la vidéo et les gestes sur téléphone. Le lot **2 · Fiabilité** reste donc ouvert. Le prochain développement recommandé est le lot **4 · Progression et apprentissage** : mentorat, contexte de séance, décisions MJ et rétablissement, en réutilisant les échanges et historiques existants. Voir la [feuille de route](FEUILLE-DE-ROUTE.md#prochains-lots-recommandés).
