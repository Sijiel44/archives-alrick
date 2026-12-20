import { readFile,writeFile,copyFile } from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'

// Liste éditoriale fermée. Aucun titre sensible ni extrait dans le sommaire.
const parcours = [
  ['CB1','chroniques/lecture-soren','La cité engloutie'],
  ['CB1','chroniques/lecture-valbrume','Valbrume'],
  ['CB2','chroniques/lecture-pont','Le vieux pont'],
  ['CB31','chroniques/evt-cb31-soiree-couronne','La Soirée de la Couronne'],
  ['CB32','chroniques/evt-cb32-colloque-royaume','Le colloque du Royaume'],
  ['CB32','chroniques/evt-cb32-jeux-universitaires','Les Jeux universitaires'],
  ['CB37','chroniques/evt-cb37-festival-metiers-mer','Le festival des Métiers de la Mer'],
  ['CB39','chroniques/evt-cb39-mariage-edric-maelya','Un mariage à Valbrume'],
  ...['Corven','Chez Elyra','Au Palais','Les audiences','Les métiers','Corvelis','Sur le lac','Les engagements','La compagnie','Aldhammar','Le Conseil'].map((name,i)=>['CB42','chroniques/c42-'+String(i+1).padStart(2,'0'),name]),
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
    episodes.push({cb,slug,title,minutes:Math.max(1,Math.ceil(words/210)),warning:html.includes('spoiler-disclosure')})
  }
  assert.equal(new Set(episodes.map(e=>e.slug)).size,episodes.length)
  const js=await readFile('publication/lecture.js','utf8')
  await writeFile(path.join(output,'lecture.js'),js.replace('/*PARCOURS*/[]',()=>JSON.stringify(episodes)))
  await copyFile('publication/lecture.css',path.join(output,'lecture.css'))
  // Le script reste présent lors des changements de page internes de Quartz.
  for(const slug of selected){
    const file=path.join(output,slug+'.html')
    const html=await readFile(file,'utf8')
    const root='../'.repeat(slug.split('/').length-1)||'./'
    const assets='<link rel="stylesheet" data-persist="true" href="'+root+'lecture.css"><script defer data-persist="true" src="'+root+'lecture.js"></script>'
    await writeFile(file,html.replace('</head>',assets+'</head>'))
  }
  console.log('Lecture · '+episodes.length+' épisodes disponibles')
}
