import { readFile,writeFile,copyFile } from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'

// Liste éditoriale fermée. Aucun titre sensible ni extrait dans le sommaire.
const parcours = [
  ['CB1','chroniques/lecture-brumefer','Brumefer'],
  ['CB1','chroniques/lecture-frene','Le vieux frêne'],
  ['CB1','chroniques/lecture-marais','Sur le fleuve'],
  ['CB1','chroniques/lecture-sigrid','Le Champ des Noms'],
  ['CB1','chroniques/lecture-chale','L’atelier d’Elyra'],
  ['CB1','chroniques/lecture-forge','Chez le forgeron'],
  ['CB1','chroniques/lecture-carnets','À la bibliothèque'],
  ['CB1','chroniques/lecture-echos','La cérémonie'],
  ['CB1','chroniques/lecture-deux-plumes','La route de l’ouest'],
  ['CB1','chroniques/lecture-soren','La cité engloutie'],
  ['CB1','chroniques/lecture-lys','Auprès du luthier'],
  ['CB1','chroniques/lecture-valbrume','Valbrume'],
  ['CB1','chroniques/lecture-chantier','Le chantier'],
  ['CB1','chroniques/lecture-pousses','Les jeunes arbres'],
  ['CB1','chroniques/lecture-roue','Le retour'],
  ['CB2','chroniques/lecture-etreinte','Les retrouvailles'],
  ['CB2','chroniques/lecture-couronne-pierres','La fête du retour'],
  ['CB2','chroniques/lecture-moulin','Les plans des deux rives'],
  ['CB2','chroniques/lecture-murets','Chez les Nahrim'],
  ['CB2','chroniques/lecture-comptes','Autour de la carte'],
  ['CB2','chroniques/lecture-pont','Le vieux pont'],
  ['CB2','chroniques/lecture-volontes','À l’écoute'],
  ['CB2','chroniques/lecture-siege','Les plans des enfants'],
  ['CB2','chroniques/lecture-belle-rive','À Belle-Rive'],
  ['CB2','chroniques/lecture-brassin','Chez Elda'],
  ['CB2','chroniques/lecture-neuf','La Compagnie du Mérien'],
  ['CB2','chroniques/lecture-porte','Sur la route'],
  ['CB2','chroniques/lecture-arches','Les témoignages de Lethrann'],
  ['CB2','chroniques/lecture-rive-grise','Au Seuil'],
  ['CB2','chroniques/lecture-terrasses','Sur les terrasses du Sud'],
  ['CB2','chroniques/lecture-marges','Dans la bibliothèque'],
  ['CB2','chroniques/lecture-retour-possible','Les cartes et les foyers'],
  ['CB2','chroniques/lecture-aldren','Dans les bois du Mérien'],
  ['CB2','chroniques/lecture-maquette','Les projets du Mérien'],
  ['CB2','chroniques/lecture-appel','La dernière écoute'],
  ['CB2','chroniques/lecture-marteau','Vers les Montagnes de l’Aube'],
  ["CB31","chroniques/lecture-beurre","Le couteau à beurre"],
  ["CB31","chroniques/lecture-gorge","La carte et la roche"],
  ["CB31","chroniques/lecture-portes","Pour une nuit, le palais"],
  ["CB31","chroniques/evt-cb31-soiree-couronne","La Soirée de la Couronne"],
  ["CB32","chroniques/evt-cb32-colloque-royaume","Le colloque du Royaume"],
  ["CB32","chroniques/lecture-essayage","Revenez dans trois jours"],
  ["CB32","chroniques/evt-cb32-jeux-universitaires","Les Jeux universitaires"],
  ["CB32","chroniques/lecture-chevres","Une carte incomplète"],
  ["CB33","chroniques/lecture-parente","Le mot le moins mauvais"],
  ["CB33","chroniques/lecture-chaises","Encore une chaise"],
  ["CB34","chroniques/lecture-forgeciel","Quelques amis à Forgeciel"],
  ["CB34","chroniques/lecture-irindra","Est-ce que je peux le garder ?"],
  ["CB34","chroniques/lecture-crayon","L’histoire d’une main"],
  ["CB35","chroniques/lecture-peche","À la pêche, méthodiquement"],
  ["CB35","chroniques/lecture-accueil-divin","La liberté de repartir"],
  ["CB36","chroniques/lecture-toiture","Le charpentier de la Couronne"],
  ["CB36","chroniques/lecture-etagere","La liste de Marek"],
  ["CB37","chroniques/lecture-barre","Le poids du trophée"],
  ["CB37","chroniques/evt-cb37-festival-metiers-mer","Le festival des Métiers de la Mer"],
  ["CB37","chroniques/lecture-skeldvik","La rue entre les tavernes"],
  ["CB38","chroniques/lecture-canard","La boîte du voyageur"],
  ["CB38","chroniques/lecture-cassian","Ce que voit Cassian"],
  ["CB39","chroniques/lecture-deux-maries","Avant que la salle ne les réclame"],
  ["CB39","chroniques/evt-cb39-mariage-edric-maelya","Un mariage à Valbrume"],
  ["CB39","chroniques/lecture-pompe","La pièce de rechange"],
  ["CB39","chroniques/lecture-aionel","Même pour vous ?"],
  ["CB41","chroniques/lecture-dix-mille","Dans dix mille ans"],
  ["CB41","chroniques/lecture-poignet","À hauteur de poignet"],
  ["CB41","chroniques/lecture-loisir","L’objection de Corven"],
  ...['Corven','Chez Elyra','Au Palais','Les audiences','Les métiers','Corvelis','Sur le lac','Les engagements','La compagnie','Aldhammar','Le Conseil'].map((name,i)=>['CB42','chroniques/c42-'+String(i+1).padStart(2,'0'),name]),
  ["CB43","chroniques/lecture-pavillon","Les fenêtres du Palais"],
  ["CB43","chroniques/lecture-receptacle","Avant de dire oui"],
  ["CB43","chroniques/lecture-inventaire","Trois jours de vivres"],
  ["CB43","chroniques/lecture-poire","L’avis de Phénix"],
  ["CB43","chroniques/lecture-terres","Une carte avant les promesses"],
  ['CB44','chroniques/cb44-la-bicoque-le-canard-et-les-caves','La bicoque et les caves'],
  ['CB45','jdr-alrick/cb45-journal-canon','De chez Elyan aux routes d’Orinor'],
  ['CB46','jdr-alrick/cb46-journal','Du circuit à la tonnellerie']
]
export async function lecture(output,pages){
  const selected=new Set([...pages.keys()].map(x=>x.toLowerCase().replace(/\.md$/,'')))
  const episodes=[]
  for (const [cb,slug,title] of parcours) {
    if(!selected.has(slug)) continue
    const html=await readFile(path.join(output,slug+'.html'),'utf8')
    const article=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]
    assert(article,slug)
    const words=article.replace(/<[^>]*>/g,' ').trim().split(/\s+/).length
    episodes.push({cb,slug,title,minutes:Math.max(1,Math.ceil(words/210))})
  }
  assert.equal(new Set(episodes.map(e=>e.slug)).size,episodes.length)
  const js=await readFile('publication/lecture.js','utf8')
  await writeFile(path.join(output,'lecture.js'),js.replace('/*PARCOURS*/[]',()=>JSON.stringify(episodes)))
  await copyFile('publication/lecture.css',path.join(output,'lecture.css'))
  const { buildDesk } = await import('./recherche-archives.mjs')
  await buildDesk(output,pages,episodes)
  // Le script reste présent lors des changements de page internes de Quartz.
  for(const slug of selected){
    const file=path.join(output,slug+'.html')
    const html=await readFile(file,'utf8')
    const root='../'.repeat(slug.split('/').length-1)||'./'
    const assets='<link rel="stylesheet" data-persist="true" href="'+root+'lecture.css"><script defer data-persist="true" src="'+root+'lecture.js"></script>'
    const desk='<link rel="stylesheet" data-persist="true" href="'+root+'campagne.css"><script defer data-persist="true" src="'+root+'campagne.js"></script>'
    await writeFile(file,html.replace('</head>',assets+desk+'</head>'))
  }
  console.log('Lecture · '+episodes.length+' épisodes disponibles')
}
