# Bibliothèque de scénarios — Studio MJ

La vue `#scenarios` permet de filtrer le catalogue par titre, région, thème, format et niveau. Chargez un scénario dans une campagne existante ou créez une campagne préremplie puis confirmez l’import. La Fresque reçoit les scènes, les embranchements et les fiches réunies par l’aventure ; les indices et objectifs sont initialisés sans historique dans Quêtes et indices.

Les trois premières aventures adaptent les contrats et lieux publics AUBE-011 et AUBE-012. Ce sont des propositions jouables libres, sans nouveau fait historique attribué à Orin, ni profil de combat inédit. Le MJ peut utiliser les fonctions existantes du Bestiaire pour préparer les affrontements.

## Partage
- Depuis Mes aventures, choisir un scénario de la campagne et relire le fichier exact avant téléchargement. Une case permet d'inclure les notes de préparation privées ; elle est décochée par défaut. Les champs narratifs peuvent contenir des révélations : échanger entre MJ.
- Format portable JSON `chroniques-entre-rives.aventure`, version 2 : créations, scènes, embranchements, indices et objectifs sans historique. Les fichiers version 1 restent lisibles. Limites : 512 Kio, 12 scènes, 13 fiches dont l'aventure principale, 36 embranchements, 60 indices/objectifs.
- Les liens externes ne deviennent pas automatiquement des données de la campagne destinataire. Les PJ, profils de combat et archives de séance ne sont pas exportés par scénario.
- Pour transférer toute la campagne, utiliser Sauvegardes et partage de campagne, puis restaurer le fichier dans le Studio sur l'autre navigateur. Une sauvegarde complète inclut des données privées.
- Aucun compte, dépôt communautaire ou stockage distant de campagnes n'est ajouté. Toutes les données de campagne restent locales ; aucune publication automatique.

## Recette
`npm run test:scenarios` : formats V1/V2, intégrité des références, exclusion des historiques et des données de table, notes MJ opt-in. Recette interactive sur le Site : créer Le refuge aux deux clefs, importer, trouver 4 scènes et 3 embranchements, retrouver 3 objectifs/indices, ouvrir le dialogue de partage et vérifier le changement de statut des notes, filtrer les mini-campagnes.
