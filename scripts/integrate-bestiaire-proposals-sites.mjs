import fs from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'

const projectId='appgprj_6aefa21ad1bc819198e86d83a74b3484'
const repository=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const checkout=path.resolve(process.argv[2]??'')
if(!process.argv[2])throw Error('Usage: node scripts/integrate-bestiaire-proposals-sites.mjs <checkout-Sites>')
const hosting=JSON.parse(await fs.readFile(path.join(checkout,'.openai/hosting.json'),'utf8'))
if(hosting.project_id!==projectId||hosting.static?.directory!=='dist')throw Error('Projet Sites ou sortie statique inattendus')
const dist=path.join(checkout,'dist')
const load=async p=>JSON.parse(await fs.readFile(p,'utf8'))
const hash=b=>createHash('sha256').update(b).digest('hex')
const norm=v=>String(v??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('fr').replace(/[^a-z0-9]+/g,' ').trim()
const indexPath=path.join(dist,'library-index.json')
const index=await load(indexPath)
const existing=new Map(index.entries.map(e=>[e.id,e]))
const originalEntries=new Map(index.entries.filter(e=>!/^BEST-ER-(009|010)-/.test(e.id)).map(e=>[e.id,JSON.stringify(e)]))
const readerIds=new Set(index.entries.filter(e=>e.variants.some(v=>v.kind==='reading')).map(e=>e.id))
const roots=['BEST_ER_009_SITES','BEST_ER_010_SITES']
const lots=await Promise.all(roots.map(p=>load(path.join(repository,'docs/bestiaire',p,'lot-v0.1.json'))))
const proposed=lots.flatMap((lot,i)=>lot.entries.map(entry=>({lot,root:path.join(repository,'docs/bestiaire',roots[i]),entry})))
if(proposed.length!==20||new Set(proposed.map(x=>x.entry.id)).size!==20)throw Error('Vingt identités distinctes attendues')
const allNewIds=new Set(proposed.map(x=>x.entry.id))
const availableReaderIds=new Set([...readerIds,...allNewIds])
const names=new Map(index.entries.map(e=>[e.id,e.title]))
const snapshot=await load(path.join(repository,'docs/bestiaire/BEST_ER_010_SITES/snapshot-sources-v0.1.json'))
for(const corpus of [...snapshot.github.corpora,...snapshot.sites.corpora])for(const e of corpus.identities)if(!names.has(e.id))names.set(e.id,e.name)
proposed.forEach(({entry:e})=>names.set(e.id,e.name))
for(const {entry:e}of proposed){
 if(e.portee!=='univers_partage'||e.canon_statut!=='proposition_non_jouee'||e.canonValidated!==false||e.candidateRegistryId!==null||e.mechanics?.profile!==null||e.mjSecrets!==null)throw Error('Statut ou contenu sensible inattendu : '+e.id)
 if(e.publish!==false||e.playedFact!==false)throw Error('La source doit rester une préparation non jouée : '+e.id)
 if(e.quests.length!==4)throw Error('Quatre amorces attendues : '+e.id)
 const collision=index.entries.find(old=>old.id!==e.id&&norm(old.title)===norm(e.name))
 if(collision)throw Error('Nom déjà présent : '+e.name+' / '+collision.id)
 if(existing.has(e.id)&&!existing.get(e.id).variants.every(v=>v.status==='Proposition · non canonique · sans profil 5d6'))throw Error('Identité préexistante à préserver : '+e.id)
}
const label={diet:'Alimentation',lifeCycle:'Cycle de vie',role:'Rôle écologique',seasonality:'Rythmes et saisonnalité',ordinary:'Vie ordinaire',warningSigns:'Indices avant la rencontre',firstContact:'Premier contact',escalation:'Si la situation se tend',retreat:'Retraite',coexistence:'Coexistence',naturalStages:'Développement ordinaire',possibleAdaptations:'Adaptations individuelles possibles',limits:'Limites',renewable:'Collecte renouvelable',harmful:'Prélèvements nuisibles',proposedUses:'Pistes artisanales',material:'Matière récupérable',proposedUse:'Usage alchimique expérimental',conditions:'Conditions'}
const textList=(items)=>items.map(x=>'- '+x).join('\n')
const paragraphs=(object)=>Object.entries(object).map(([k,v])=>`**${label[k]??k} :** ${v}`).join('\n\n')
const referenceName=ref=>names.get(ref)??names.get(ref.match(/(?:BEST-ER-\d{3}-\d{3}|ESP-ER-\d{3}|INDC-ER-\d{3}|P\d{2})/)?.[0])??ref
const manifest=[]
const entries=[]
await fs.mkdir(path.join(dist,'media/bestiaire-propositions'),{recursive:true})
for(const {entry:e,lot,root}of proposed){
 const imageBytes=await fs.readFile(path.join(root,e.illustration.path))
 if(hash(imageBytes)!==e.illustration.sha256||imageBytes.length>3*1024*1024||imageBytes.toString('ascii',8,12)!=='WEBP')throw Error('Illustration invalide : '+e.id)
 const image='./media/bestiaire-propositions/'+e.id+'.webp'
 await fs.writeFile(path.resolve(dist,image),imageBytes)
 const caveat=e.id==='BEST-ER-010-059'?' Son identité reste à arbitrer : elle pourrait être une variante de la Filtreuse du lac de Nacrecombe.':e.id==='BEST-ER-009-045'?' Sa distinction avec le Veilleur des racines reste à confirmer.':''
 const notice='Création proposée pour vos aventures. Elle n’est pas encore canonique et n’a pas été jouée par Orin. Les variantes, évolutions, ressources et capacités décrites restent à valider ; aucun profil 5d6 homologué.'+caveat
 const blocks=[
 `---\ntitle: ${JSON.stringify(e.name)}\nid_travail: ${e.id}\nportee: univers_partage\ncanon_statut: proposition_non_jouee\netat_editorial: en_cours\nsource_etat_editorial: en_chantier\npublication_documentaire: proposition_visible_sur_demande_du_createur\npublish: true\nvisibilite: publique\nspoilers: false\nunlisted: false\n---`,
 `# ${e.name}`,`> [!info] Proposition — non canonique\n> ${notice}`,
 `## Silhouette\n\n${e.description}`,`## Habitat\n\n${e.habitat}`,`## Écologie et cycle de vie\n\n${paragraphs(e.ecology)}`,
 `## Comportements et rencontres\n\n${paragraphs(e.behavior)}`,
 ...(e.strengths?.length?[`## Forces et possibilités de jeu\n\n${textList(e.strengths)}`]:[]),
 '## Capacités descriptives',...e.abilitiesDescriptive.map(a=>`### ${a.name}\n\n${a.effect}\n\n**Conditions :** ${a.conditions}\n\n**Limites :** ${a.limits}\n\n**Contre-mesures :** ${a.counterplay}`),
 `## Fragilités\n\n${textList(e.weaknesses)}`,'## Variantes proposées',...e.variants.map(v=>`### ${v.name}\n\n${v.description}`),
 ...(e.evolution?[`## Évolutions possibles\n\n${paragraphs(e.evolution)}`]:[]),
 `## Ressources et artisanat\n\n**Collecte renouvelable**\n\n${textList(e.resources.renewable)}\n\n**Prélèvements nuisibles**\n\n${textList(e.resources.harmful)}\n\n**Pistes artisanales proposées**\n\n${textList(e.resources.proposedUses)}`,
 ...(e.resources.alchemy?[`## Piste alchimique expérimentale\n\n${paragraphs(Object.fromEntries(Object.entries(e.resources.alchemy).filter(([k])=>k!=='status')))}\n\nAucune recette ou propriété d’objet n’est homologuée.`]:[]),
 '## Quatre amorces de jeu',...e.quests.map((q,i)=>`### ${i+1}. ${q.title}\n\n${q.situation}\n\n**Choix possibles :** ${q.choice}\n\n**Issue ouverte :** ${q.openOutcome}`),
 '## Identités et parentés à discuter',...e.relatedReferencesToReview.map(r=>`**${referenceName(r.reference)} :** ${r.distinction}\n\n${r.residualRisk}`),
 `## Provenance et statut\n\n${e.provenance}\n\nCette publication documentaire rend la proposition lisible sur le Site à la demande du créateur ; elle n’attribue aucun code permanent, aucune validation canonique ni statistique de combat. L’identifiant de travail reste ${e.id}.\n\nIllustration originale créée pour ${lot.lot}, texte alternatif et provenance conservés. La source de préparation demeure au statut en chantier ; sa publication initiale dans le dépôt reste désactivée.`
 ]
 const article=blocks.join('\n\n')+'\n',articlePath='./articles/'+e.id+'.md'
 await fs.writeFile(path.resolve(dist,articlePath),article)
 const peers=lot.entries.filter(x=>x.id!==e.id).slice(0,2).map(x=>x.id)
 const related=e.relatedReferencesToReview.map(r=>r.reference).filter(r=>availableReaderIds.has(r))
 const entry={id:e.id,type:'creatures',name:e.name,subtitle:lot.theme+' · création proposée',symbol:'✧',status:'Proposition · non canonique · sans profil 5d6',description:e.description.split(/(?<=[.!?])\s/)[0],introduction:e.description,art:{src:image,alt:e.illustration.alt,credit:'Illustration originale de création · '+lot.lot+' · proposition graphique.'},sections:[{title:'État de la création',body:notice},{title:'Habitat proposé',body:e.habitat},{title:'Pour jouer',body:'Quatre amorces ouvertes et des capacités descriptives encadrées ; aucun profil 5d6 attribué.'}],notice,articlePath,links:[...new Set([...related,...peers])],provenance:`${lot.lot} · version ${lot.version} · création du ${lot.date} · identifiant de travail ; publication documentaire de proposition autorisée, sans validation canonique.`,sourceVersion:hash(Buffer.from(article)),sourcePath:`docs/bestiaire/${roots[lots.indexOf(lot)]}/fiches/${e.id}-${e.slug}.md`,canon_statut:'proposition_non_jouee',canonValidated:false,sourceEditorialStatus:e.etat_editorial,sourcePublish:e.publish,publish:true,publicationStatus:'published_proposal',permanentRegistryId:null,mechanics:{status:'non_valide',profile:null}}
 entries.push(entry)
 manifest.push({id:e.id,name:e.name,lot:lot.lot,preparationPublish:e.publish,sourceEditorialStatus:e.etat_editorial,canonValidated:false,permanentRegistryId:null,articlePath,articleSha256:entry.sourceVersion,image,imageSha256:hash(imageBytes)})
}
await fs.writeFile(path.join(dist,'bestiary-proposals.mjs'),`// Propositions documentaires visibles sur demande du créateur ; aucun canon ou profil 5d6 attribué.\nexport const bestiaryProposalEntries = ${JSON.stringify(entries,null,2)};\n`)
let app=await fs.readFile(path.join(dist,'app.mjs'),'utf8')
if(!app.includes("from './bestiary-proposals.mjs'"))app=app.replace("import { bestiaryEntries } from './bestiary-data.mjs';","import { bestiaryEntries } from './bestiary-data.mjs';\nimport { bestiaryProposalEntries } from './bestiary-proposals.mjs';")
if(!app.includes('...bestiaryProposalEntries'))app=app.replace('...bestiaryEntries, ...guideEntries','...bestiaryEntries, ...bestiaryProposalEntries, ...guideEntries')
app=app.replace('Trente-cinq fiches validées, illustrées et lisibles ici','Fiches validées et nouvelles propositions illustrées à lire ici')
await fs.writeFile(path.join(dist,'app.mjs'),app)
const additions=entries.map(e=>({id:e.id,title:e.name,description:e.description,category:'bestiaire',image:e.art.src,imageAlt:e.art.alt,variants:[{kind:'reading',title:e.name,description:e.description,status:e.status,href:'./#fiche/'+e.id}]}))
index.entries=[...index.entries.filter(e=>!allNewIds.has(e.id)),...additions].sort((a,b)=>a.title.localeCompare(b.title,'fr'))
for(const [id,original]of originalEntries)if(JSON.stringify(index.entries.find(e=>e.id===id))!==original)throw Error('Carte existante modifiée : '+id)
await fs.writeFile(indexPath,JSON.stringify(index)+'\n')
let html=await fs.readFile(path.join(dist,'index.html'),'utf8')
html=html.replace(/(data-library-type="creatures"[^>]*>Bestiaire <span>)\d+(<\/span>)/,'$155$2')
await fs.writeFile(path.join(dist,'index.html'),html)
let types=await fs.readFile(path.join(dist,'library-types.mjs'),'utf8')
types=types.replace('35 fiches publiques validées : 32 espèces et 3 individus. Écologie, indices, cohabitation et aventures possibles, sans profil M03 inventé.','35 fiches validées et 20 propositions illustrées à explorer. Chaque création conserve son statut ; aucun profil 5d6 n’est ajouté aux propositions.')
await fs.writeFile(path.join(dist,'library-types.mjs'),types)
let libraryHtml=await fs.readFile(path.join(dist,'bibliotheque.html'),'utf8')
const note='<aside id="bestiary-proposal-note" class="bestiary-proposals" hidden><strong>20 nouvelles créations illustrées</strong><p>Forêts anciennes et profondeurs : des fiches proposées pour vos aventures, avec leur écologie, leurs capacités et leurs rencontres. Elles restent non canoniques ; les parentés à discuter sont signalées.</p><nav aria-label="Nouveaux lots du Bestiaire"><a href="./bibliotheque.html?category=bestiaire&amp;q=BEST-ER-009">Forêts anciennes · 10 fiches</a><a href="./bibliotheque.html?category=bestiaire&amp;q=BEST-ER-010">Profondeurs et souterrains · 10 fiches</a></nav></aside>'
if(!libraryHtml.includes('id="bestiary-proposal-note"'))libraryHtml=libraryHtml.replace('<form id="filters"',note+'<form id="filters"')
await fs.writeFile(path.join(dist,'bibliotheque.html'),libraryHtml)
let libraryJs=await fs.readFile(path.join(dist,'bibliotheque.mjs'),'utf8')
if(!libraryJs.includes("$('bestiary-proposal-note')"))libraryJs=libraryJs.replace('const s=state();if(updateURL)',"const s=state();const note=$('bestiary-proposal-note');if(note)note.hidden=s.category!=='bestiaire';if(updateURL)")
await fs.writeFile(path.join(dist,'bibliotheque.mjs'),libraryJs)
const cssPath=path.join(dist,'bibliotheque.css');let css=await fs.readFile(cssPath,'utf8')
if(!css.includes('.bestiary-proposals{'))css+='\n.bestiary-proposals{border:1px solid #806244;background:#202322;padding:1.1rem 1.25rem;margin:1rem 0 1.5rem;border-radius:.5rem}.bestiary-proposals strong{font-size:1.15rem;color:#f1d6a6}.bestiary-proposals p{max-width:70ch;margin:.65rem 0;line-height:1.6}.bestiary-proposals nav{display:flex;flex-wrap:wrap;gap:.75rem 1.5rem}.bestiary-proposals a{font-size:1rem;overflow-wrap:anywhere}\n'
await fs.writeFile(cssPath,css)
let checker=await fs.readFile(path.join(checkout,'scripts/check-public-library.mjs'),'utf8')
if(!checker.includes("from '../dist/bestiary-proposals.mjs'"))checker=checker.replace("import { bestiaryEntries, bestiarySource } from '../dist/bestiary-data.mjs';","import { bestiaryEntries, bestiarySource } from '../dist/bestiary-data.mjs';\nimport { bestiaryProposalEntries } from '../dist/bestiary-proposals.mjs';")
if(!checker.includes('...bestiaryProposalEntries'))checker=checker.replace('...bestiaryEntries, ...guideEntries','...bestiaryEntries, ...bestiaryProposalEntries, ...guideEntries')
checker=checker.replace(/(data-library-type="creatures"\[\^>\]\*>Bestiaire <span>)35/,'$155')
await fs.writeFile(path.join(checkout,'scripts/check-public-library.mjs'),checker)
// Conserver la recette de l’Atlas arrivé entre-temps, avec les seuls ajouts de ce lot.
const atlasCheckPath=path.join(checkout,'scripts/check-orinor-atlas.mjs')
try{
 let atlasCheck=await fs.readFile(atlasCheckPath,'utf8')
 if(!atlasCheck.includes("from '../dist/bestiary-proposals.mjs'"))atlasCheck="import {bestiaryProposalEntries} from '../dist/bestiary-proposals.mjs';\n"+atlasCheck
 atlasCheck=atlasCheck.replace('originalLibrary.entries.length+40);','originalLibrary.entries.length+40+bestiaryProposalEntries.length);')
 const permittedEnd="'dist/library-index.json']);"
 if(!atlasCheck.includes("permitted.add('dist/bestiary-proposals.mjs')"))atlasCheck=atlasCheck.replace(permittedEnd,permittedEnd+"\npermitted.add('dist/bestiary-proposals.mjs');\nfor(const file of ['dist/bibliotheque.css','dist/bibliotheque.mjs','dist/library-types.mjs'])permitted.add(file);\nfor(const entry of bestiaryProposalEntries){permitted.add('dist/'+entry.articlePath.replace(/^\\.\\//,''));permitted.add('dist/'+entry.art.src.replace(/^\\.\\//,''));}")
 await fs.writeFile(atlasCheckPath,atlasCheck)
}catch(error){if(error.code!=='ENOENT')throw error}
await fs.mkdir(path.join(checkout,'docs'),{recursive:true})
await fs.writeFile(path.join(checkout,'docs/BESTIAIRE_009_010_PUBLICATION.json'),JSON.stringify({schema:'entre-rives.bestiaire.documentary-publication.v1',projectId,date:'2026-11-28',scope:'univers_partage',authorization:'Le créateur a demandé la publication progressive puis signalé que les fiches manquaient sur cette bibliothèque. Visibilité documentaire des propositions, sans canonisation.',sourceCommits:{lot009:'603fde12f0469474251cf06c9742f33911369caf',lot010:'9d94f5ea4f05e010f727a2158da27d664dbfb9b5'},canonicalCatalogueUnchanged:35,proposalsPublished:20,permanentCodesAssigned:0,profilesAssigned:0,priorLibraryCards:originalEntries.size,libraryCards:index.entries.length,entries:manifest},null,2)+'\n')
console.log(JSON.stringify({proposals:entries.length,libraryCards:index.entries.length,bestiaryCards:index.entries.filter(e=>e.category==='bestiaire').length,canonicalCatalogueUnchanged:35,existingCardsPreserved:originalEntries.size}))
