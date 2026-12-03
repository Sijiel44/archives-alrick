> Audit historique du 2 décembre, fondé sur une copie partielle. **État remplacé le 3 décembre** par [la réconciliation intégrale](RECONCILIATION_CB45_INTEGRALE_2026-12-03.md). Les lacunes ci-dessous décrivent cette ancienne copie et ne sont plus des blocages CB45.

# Sources et périmètre de la mise à jour CB45

État documentaire du 2 décembre 2026. Base GitHub vérifiée : `44de81fd8df853edf2856faa02809f8e81a4d398`. Les règles de main (AGENTS, CONTRIBUTING, contrat et séparation du 17 novembre) sont appliquées. Le checkout d’octobre, ses modifications et leur état de préparation n’ont pas été repris comme base ni modifiés.

## Corpus vérifié

Les quinze bruts individuels CB1 à CB44 sont lisibles localement ; les six volumes de référence, l’index v2.3, le bilan CB42 et Volume 2 v1.5 sont accessibles. L’index v2.3 se décrit lui-même après CB42 : ce n’est pas un bilan après CB43. Le Volume 1 regroupé et un bilan autonome après CB43 ne sont pas retrouvés dans ce corpus. Le ZIP Alrick_Kit_Demarrage_Quartz5_v0.1.zip est accessible, mais contient le kit Quartz, pas la séance CB45 manquante.

L’extraction conserve un repère par paragraphe XML Word (y compris certains paragraphes de tableaux), et le texte est recherché par noms et thèmes. Les nombres ci-dessous sont des compteurs d’extraction propres à cette méthode. Les décomptes d’un ancien paquet qui exclut des paragraphes vides ou de tableaux peuvent différer ; ils ne sont pas réécrits ni utilisés comme une pagination Word. L’intégrité binaire est établie par SHA256. Il n’est pas affirmé que tous ces paragraphes ont reçu une validation factuelle exhaustive.

| Fichier local vérifié | Paragraphes XML | SHA256 |
| --- | ---: | --- |
| Campagne Brut 1.docx | 5008 | `dc0aff03aa126964bd52d777700a1723c08896e316721bdedffa601fbb382a97` |
| Campagne Brut 2.docx | 11442 | `d3418bdbedf2ad556da562c41152498a2fe635be4315480c973660865bef770a` |
| Campagne Brut 3.1.docx | 17949 | `4ad2a971c3160fd481fcaec0b60ec3f3e7262d2c9e1ede89a44e64c6756022b8` |
| Campagne Brut 3.2.docx | 17363 | `12d04635dc8a9f873683773212c9597723b70ff019693f48776f36686b819ed2` |
| Campagne Brut 3.3.docx | 8146 | `e2e3ff200cf95d948b126f2db860ea91f23f2509fa26f562dc2e8a73609e86b4` |
| Campagne Brut 3.4.docx | 45488 | `00b3acbd1453f17cd422d2959b7d3be0ddfb28406f26812862b661db92ac5e30` |
| Campagne Brut 3.5.docx | 39141 | `1a68cd29519ddfd1e9be94dd6b45fb66e5e50bd5c2b92719aef018e80c93370a` |
| Campagne Brut 3.6.docx | 26802 | `1a5ea9218fdd7b5deb9a6030fc2123bfce4c3d3d9406fce88cadd0b38e289778` |
| Campagne Brut 3.7.docx | 39046 | `06cc60a3a255119e8c9a587ef5ec602494bac0477d940588bf9a9853058c4e50` |
| Campagne Brut 3.8.docx | 30619 | `7236f1fce0efaf209ef5e48bf9145fbd9d729779c394785964e273e55c44eaa6` |
| Campagne_Brut_3.9.docx | 41550 | `e9aa5a04a44a144a1d485421ef655b07c8ed4515e3e00663a2355df29a103218` |
| Campagne_Brut_4.1.docx | 7126 | `c55545cbaa33ef92ed6c9e01cf7237c59ac968a5cf0b0d3f7134362a965b6166` |
| Campagne_Brut_4.2.docx | 22047 | `faa6ad28c6cb0ac372a5ffbd3c31cf1aa72e8f918d6b2f9d10ee89b644973c8c` |
| Campagne_Brut_4.3.docx | 23694 | `5163f9e50ad4be35b2e779932bcd036c210dfbecad82bae599ee00677de569bc` |
| Campagne_Brut_4.4.docx | 21008 | `e462ac4b37ea0fe153d3e3fc5826d810df22d2355497f0398e61c602f4c62a2f` |
| 00_Index_directeur_campagne_v2.3.docx | 1886 | `1bd15c8b216111f88a7755797058edfab8c88b39e7a0be26c9ecfafca96317dc` |
| 01_Bible_du_monde_et_des_puissances_v1.6.docx | 8728 | `03684fa976c83d3b471ce2ac99b4abfe0fefc937c1f14884d71e3d4252092175` |
| 02_Atlas_des_territoires_et_des_institutions_v1.7.docx | 2823 | `e4327ec7a81182add18d86affb315c613eff2565f5b7a82e5d3c77b21455cfaa` |
| 03_Compendium_des_personnages_et_des_relations_v1.6.docx | 5104 | `d6cb0959655807e526a48580269c1ea905f3dee9223808a44a914b1a8f66ef88` |
| 04_Codex_de_la_magie_et_de_l_ingenierie_v1.6.docx | 1862 | `9d72362371d816c8b149bfee477a83ca795d5f7bb6e7361f346df02a857628db` |
| 05_Orin_la_Maison_et_les_traditions_religieuses_v1.7.docx | 1502 | `aa0470915429915606d1b96f790358e3152b2b02a01404fa9630aa0051eef789` |
| 06_Continuite_de_la_campagne_et_de_l_oeuvre_v1.6.docx | 1730 | `eb8a5e197d95c05c8f1928da11b9450934dacbfc1143eed7c05754a12018ff91` |
| 08_Bilan_CB42_et_reprise_v1.0.docx | 117 | `a5d2df7245492da18d07d4d3076851e444d0540cdbc7ec66431659cb2e568d77` |
| Campagne_brute_regroupee_Volume_2_v1.5.docx | 35306 | `8b5cd2037fdcc95ba0981243fc90d516a96c4ec6837de1c9c73a8b4427e3be26` |

Les bruts, le JSON de conversation, les extractions et le paquet local restent hors des commits. Aucune nouvelle autorisation de publier ces textes intégraux n’est déduite de l’ancienne procédure d’import.

## CB45 réellement accessible

Lecture de la conversation `6ae53176-d990-83ea-be78-c6bfaea8f927` : cinq tours retournés, aucune pièce jointe, aucun curseur suivant. Trois réponses narratives portent explicitement `truncated: true`, chacune à 20 000 caractères. Ce résultat borné ne prouve pas l’absence d’autres scènes dans la conversation originale.

| Message narratif | Chapitre | Couverture |
| --- | --- | --- |
| `9757c366-6688-4576-9c09-c3a2b1ae494c` | CDLIV | I–IX accessibles ; suite absente |
| `df6776d2-fd0d-4850-8c09-6101aed6c4be` | CDLV | I–IX et amorce de X ; suite absente |
| `ee572d05-669a-4131-a4b8-bb2428546d80` | CDLVI | I–XI et XII partiel ; dernière réplique coupée |

Les trois messages du joueur sont identifiés dans le journal. La consigne sur les ponts apparaît deux fois avec le même texte et ne crée pas deux événements. Elle finit également sur une proposition inachevée. La demande documentaire finale ne constitue aucune nouvelle scène jouée.

La transition entre CB44 CCCLXXIII (Elyan attend Orin) et le pont des Saules au début de CDLIV demeure absente. La visite d’Orinor ne doit pas être racontée rétroactivement pour combler cet intervalle.

## Réconciliation effectuée

- Le pont ancien est restauré physiquement (CDLIV IV), mais inspection et réouverture restent à vérifier.
- Le second pont et son pôle de gare sont conçus dans la simulation ; aucun chantier réel n’est attesté.
- Le réseau intérieur de l’Espace est utilisé ; la fabrication sous licence dans les Montagnes est déclarée par le joueur ; aucune ouverture générale du réseau extérieur n’en découle.
- L’industrie ferroviaire d’Orinor, le chariot autopropulsé et le bateau à quille variable restent projets ou représentations.
- La carte nationale et ses critères sociaux sont établis ; les résultats scientifiques de terrain et décisions financières ne sont pas fabriqués.
- Névane et Renald interviennent à distance ; leur présence physique ne doit pas être déduite.
- L’île universitaire est réellement visitée avec enseignement et recherche visibles ; cet état ne s’étend pas automatiquement à toutes les îles prévues.
- Garrik et Maëlys sont distincts d’Édric et Maëlya ; aucun gag ne crée de parenté.
- Mirelda Sornac reste distincte de Mirelda Chêneclair, Dorrik Basse-Pierre de Dorrik Valeclef.
- La vallée des Saules n’est pas confondue avec le terroir contemporain des Sept-Saules sans source géographique.

## Publication et époque

Les récits et la reprise sont réservés aux Archives sur GitHub Pages, sous avertissement et hors index. Les adaptations d’univers sont des fiches historiques lisibles sur place dans les Chroniques, cinq cents ans après l’Odyssée. Aucun chantier de l’époque d’Orin n’est transformé en infrastructure contemporaine. Aucun PNJ mortel historique n’est présenté comme vivant à cette époque.

Les images de requêtes `image_group` dans CB45 ne sont pas des fichiers licenciés. Aucune n’est récupérée. Les adaptations publiques réutilisent les seules ambiances déjà disponibles, avec la provenance et le crédit du Site ; elles ne constituent pas des portraits, relevés ou preuves d’architecture.

## Compléments encore nécessaires

Fin des trois réponses tronquées et début complet de CB45 ; sources des noms et lieux demandés absents ; Volume 1 regroupé et bilan après CB43 si distincts des documents disponibles. Le passage CB46 est préparé avec questions ouvertes et point accessible, mais l’arrêt final exact reste non certifiable. Voir les registres PNJ et lieux pour la couverture fiche par fiche.

## Vérifications et livraison

La PR et le rapport de livraison consignent résultats locaux, CI et publication effective séparément. Une PR, une fusion, une sauvegarde de version Sites et une mise en ligne sont quatre états distincts ; aucun n’est annoncé avant sa confirmation.
