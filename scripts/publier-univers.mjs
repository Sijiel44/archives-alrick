import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import {descriptionOrinor, texteOrinor} from '../publication/orinor-lecture.mjs';
import {bestiaryIndexRows, validBestiaryMetadata} from '../studio-local/bestiaire-reperes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
assert(process.argv[2], 'Usage : node scripts/publier-univers.mjs <checkout-Sites/dist>');
const dist = resolve(process.argv[2]);
const read = name => readFileSync(join(dist, name), 'utf8');
assert.equal(JSON.parse(read('../.openai/hosting.json')).project_id, 'appgprj_6aefa21ad1bc819198e86d83a74b3484');
const pending = new Map();
function edit(file, before, after) {
  const previous = pending.get(file) ?? read(file);
  if (previous.includes(after)) return;
  const target = typeof before === 'string' ? before : previous.match(before)?.[0];
  assert(target && previous.includes(target), 'Structure à réconcilier dans ' + file + ' : ' + String(before).slice(0,80));
  assert.equal(previous.indexOf(target), previous.lastIndexOf(target), 'Point de modification ambigu dans ' + file);
  pending.set(file, previous.replace(target, () => after));
}

const catalog = JSON.parse(read('library-index.json'));
const { categories } = await import(pathToFileURL(join(dist,'library-model.mjs')));
const sources = join(root,'univers-public/fiches');
const owned = 'univers-public/fiches';
const filenames = readdirSync(sources).filter(name => name.endsWith('.json')).sort();
const touched = new Set(filenames.map(name => basename(name, '.json')));
// Les lots déjà publiés peuvent provenir d’une autre branche. Seuls les codes
// présents dans cette source sont remplacés ou retirés sur décision explicite.
const entries = catalog.entries.filter(entry => entry.sourceCollection !== owned || !touched.has(entry.id));
const publicModule = join(dist, 'univers-public.mjs');
const previousDossiers = existsSync(publicModule) ? (await import(pathToFileURL(publicModule))).fichesPubliques : [];
const retainedDossiers = previousDossiers.filter(entry => !touched.has(entry.id));
const publicIds = new Set(entries.map(entry => entry.id));
const rows = [];
const typeFor = {personnages:'characters',bestiaire:'creatures',factions:'groups',regles:'guides',magie:'magic'};
const text = value => typeof value === 'string' && value.trim().length > 0;
for (const filename of filenames) {
  const f = JSON.parse(readFileSync(join(sources, filename), 'utf8'));
  assert(/^[A-Z0-9]+(?:-[A-Z0-9]+)+$/.test(f.id) && basename(filename,'.json') === f.id, filename + ' : code invalide');
  if (f.publish === false) continue;
  const allowed = ['id','portee','publish','category','name','description','introduction','provenance','links','art','sections','geographie','bestiaire'];
  assert(Object.keys(f).every(key => allowed.includes(key)), filename + ' : champ non déclaré dans une fiche publique');
  assert(f.publish === true && f.portee === 'univers_partage' && !f.spoilers && !f.unlisted, filename + ' : diffusion publique requise');
  assert(!publicIds.has(f.id), filename + ' : code déjà utilisé');
  assert(categories.some(([id]) => id === f.category), filename + ' : catégorie inconnue');
  assert([f.name,f.description,f.introduction,f.provenance,f.art?.alt].every(text), filename + ' : texte incomplet');
  assert(Array.isArray(f.sections) && f.sections.every(s => text(s.title) && text(s.body)), filename + ' : sections invalides');
  assert(Array.isArray(f.links) && f.links.every(text), filename + ' : liens invalides');
  assert(/^\.\/media\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(webp|png|jpg|jpeg|avif)$/.test(f.art.src) && statSync(join(dist,f.art.src)).isFile(), filename + ' : visuel public introuvable');
  if (f.geographie) {
    const g = f.geographie;
    assert(Object.keys(g).every(key=>['territoire','nomTerritoire','region','type'].includes(key)) && /^[a-z0-9-]+$/.test(g.territoire ?? '') && text(g.nomTerritoire) && ['region','city','locality','terroir','lore','guide'].includes(g.type) && (!g.region || text(g.region)), filename+' : géographie invalide');
  }
  if (f.bestiaire !== undefined) assert(f.category === 'bestiaire' && validBestiaryMetadata(f.bestiaire), filename + ' : repères du Bestiaire invalides');
  const {id,name,description,introduction,provenance,links} = f;
  const art = {src:f.art.src,alt:f.art.alt,credit:f.art.credit ?? ''};
  rows.push({geographie:f.geographie,bestiaire:f.bestiaire,id,name,description,introduction,provenance,links,art,sections:f.sections.map(({title,body})=>({title,body})),subtitle:'',status:'',type:typeFor[f.category] ?? 'world',symbol:'✦'});
  entries.push({id,title:name,description,category:f.category,bestiaire:f.bestiaire,image:art.src,imageAlt:art.alt,sourceCollection:owned,variants:[{kind:'reading',title:name,description,status:'',href:'./index.html#fiche/'+id}]});
  publicIds.add(id);
}
const readable = new Set(entries.filter(e=>e.variants.some(v=>v.kind==='reading')).map(e=>e.id));
for (const row of rows) for (const link of row.links) assert(readable.has(link), row.id + ' : dossier lié introuvable ' + link);
const {orinorEntries} = await import(pathToFileURL(join(dist,'orinor-atlas-data.mjs')));
const regionIds = new Set(orinorEntries.map(entry => entry.id));
for (const entry of entries.filter(entry => regionIds.has(entry.id))) {
  const place = orinorEntries.find(place => place.id === entry.id);
  entry.description = 'Orinor · ' + descriptionOrinor(place.description);
  for (const variant of entry.variants.filter(v => v.kind === 'reading')) {
    variant.description = descriptionOrinor(place.description);
    variant.status = entry.id === 'ORI-CIT-000' ? 'Nom historique inconnu' : '';
  }
  assert(/^\.\/articles\/orinor\/[A-Z0-9-]+\.md$/i.test(place.articlePath));
  pending.set(place.articlePath, texteOrinor(read(place.articlePath)));
}
edit('app.mjs', 'const readingEntries = [', "import { fichesPubliques } from './univers-public.mjs';\nimport { descriptionOrinor } from './orinor-lecture.mjs';\nfor (const place of orinorEntries) {\n  place.description = descriptionOrinor(place.description);\n  place.status = place.id === 'ORI-CIT-000' ? 'Nom historique inconnu' : '';\n  if (place.introduction.includes('ce dossier ne les inscrit pas au canon')) place.introduction = place.description;\n}\nconst readingEntries = [...fichesPubliques, ");
catalog.entries = entries.sort((a,b)=>a.title.localeCompare(b.title,'fr'));
pending.set('library-index.json', JSON.stringify(catalog,null,2)+'\n');
const bestiaryPath = 'studio/bestiaire-index.json';
const previousBestiary = existsSync(join(dist, bestiaryPath)) ? JSON.parse(read(bestiaryPath)) : [];
const publishedDossiers = [...retainedDossiers, ...rows];
const declaredHabitats = new Map(publishedDossiers.map(row => [row.id, row.sections?.find(section => /^(habitat|milieu)/i.test(section.title))?.body]));
pending.set(bestiaryPath, JSON.stringify(bestiaryIndexRows(catalog.entries, previousBestiary, declaredHabitats))+'\n');
pending.set('univers-public.mjs','export const fichesPubliques = '+JSON.stringify(publishedDossiers,null,2)+';\n');

const atlas = './bibliotheque.html?category=atlas#recherche';
edit('shared-navigation.mjs',"['Atlas d’Orinor', './atlas-orinor.html']", "['Atlas', '"+atlas+"']");
edit('shared-navigation.mjs','if (canonicalPath(new URL(path, root).pathname) === currentPath)',"if (canonicalPath(new URL(path, root).pathname) === currentPath && (!['Atlas','Bibliothèque'].includes(name) || (name === 'Atlas') === (new URLSearchParams(location.search).get('category') === 'atlas')))");
edit('index.html', /<a class="nav-guide-link" href="\.\/atlas-orinor\.html">[^<]*<\/a>/, '<a class="nav-guide-link" href="'+atlas+'">Atlas</a>');
edit('index.html', /<section class="panel" aria-label="Nouvel Atlas d’Orinor"[\s\S]*?<\/section>/, '<section class="panel" aria-label="Atlas des Chroniques"><p class="eyebrow accent">ATLAS</p><h2>Où commence votre voyage ?</h2><p>Des Montagnes de l’Aube aux villages d’Orinor, retrouvez les lieux du monde et les gens qui les habitent.</p><a class="archive-read-link" href="'+atlas+'">Explorer les lieux</a></section>');
edit('index.html','Retrouvez les sources, les créations validées et les propositions clairement distinguées.','Retrouvez les lieux, les gens et leurs histoires dans la Bibliothèque.');
edit('index.html', 'Elle reste disponible pour poursuivre cette aventure, mais n’est ni le passage obligé des lecteurs ni le canon automatique des Chroniques.', 'Retrouvez ses séances et ses sources dans <a href="https://sijiel44.github.io/archives-alrick/">les Archives de L’Odyssée d’Orin</a>.');
edit('index.html','Les <strong>propositions et exemples</strong> dans une catégorie distincte des éléments approuvés.','Les <strong>amorces de jeu</strong> que chaque table peut faire évoluer.');
edit('app.mjs','fiche(s) à découvrir · les propositions restent distinctes du canon.','fiche(s) à découvrir.');
edit('app.mjs',"if (entry.id.startsWith('ORI-') || entry.id.startsWith('LORE-ORI-') || new URLSearchParams(location.search).has('orinor'))", "if (new URLSearchParams(location.search).has('orinor'))");
edit('app.mjs','Revenir à l’Atlas d’Orinor','Retrouver ces lieux dans l’Atlas');

edit('bibliotheque.html', /<aside class="contribution"><div><p class="eyebrow">ATLAS ET LORE D’ORINOR[\s\S]*?<\/aside>/i, '<aside class="contribution"><div><p class="eyebrow">ATLAS DES CHRONIQUES</p><h2>Explorer par territoire</h2><p>Partez d’un royaume, puis choisissez une région, une cité ou un village.</p></div><a href="./bibliotheque.html?category=atlas&amp;territoire=orinor#recherche">Parcourir Orinor</a></aside>');
edit('bibliotheque.html','Les statuts restent propres à chaque source.','Recherchez un lieu, un personnage ou une ressource par son nom ou son code.');
edit('bibliotheque.html','Préparez une nouvelle fiche avec ses sources et son statut.','Ajoutez une fiche ou enrichissez un lieu déjà décrit.');
if (!read('bibliotheque.mjs').includes('const territory = setupTerritories(')) {
  edit('bibliotheque.mjs',"let entries=[],limit=24;", "import {setupTerritories,inTerritory} from './atlas-territoires.mjs';\nlet entries=[],limit=24;\nconst territory = setupTerritories(() => {limit=24;render();});");
  edit('bibliotheque.mjs',"const state=()=>({q:", "const state=()=>({...territory.state(),q:");
  edit('bibliotheque.mjs',"function readURL(){const p=new URLSearchParams(location.search);", "function readURL(){const p=new URLSearchParams(location.search);territory.read(p);");
  edit('bibliotheque.mjs','const matches=searchLibrary(entries,s);','const matches=searchLibrary(entries,s).filter(entry=>inTerritory(entry,s));');
  edit('bibliotheque.mjs','function reset(){','function reset(){territory.read(new URLSearchParams());');
  edit('bibliotheque.mjs',"$('category').value=id;$('search').value='';","territory.read(new URLSearchParams());$('category').value=id;$('search').value='';");
}
edit('bibliotheque.mjs', /group\.append\(a,node\('small',[\s\S]*?\)\);links\.append\(group\);/, "group.append(a);const note = ({test:'En test',hypothese:'Hypothèse',a_verifier:'À vérifier'})[v.status] ?? v.status;if (note && /en test|hypothèse|à vérifier|expérimental|optionnel|inconnu/i.test(note)) group.append(node('small',note));links.append(group);");
edit('contribuer.html',/<p class="lead">Un personnage, un lieu ou une créature peut appartenir[\s\S]*?<h2>Les outils disponibles<\/h2>/, '<p class="lead">Chaque chat du projet peut publier une fiche publique. Une création entre dans l’univers dès sa rédaction.</p><h2>Publier depuis votre chat</h2><ol><li>Donnez le nom du lieu, du personnage ou de la ressource. Joignez votre texte et les références utiles.</li><li>Le chat retrouve la fiche dans GitHub ou crée son identifiant. Un lieu rejoint l’Atlas de la Bibliothèque.</li><li>Il vérifie les liens et les illustrations, ouvre la PR et publie sur le site des Chroniques avec les accès du projet.</li></ol><h2>Un exemple à copier</h2><blockquote>Enrichis Orignac avec ces traditions de vendanges. Retrouve sa fiche, relie-la aux terroirs concernés et publie la mise à jour. Donne-moi le lien de lecture et la PR.</blockquote><h2>Les séances d’Orin</h2><p>Pour poursuivre la campagne, retrouvez le récit et ses sources dans les <a href="https://sijiel44.github.io/archives-alrick/">Archives de L’Odyssée d’Orin</a>. Un événement attribué à Orin garde sa référence de séance.</p><h2>Les outils disponibles</h2>');

for (const file of ['orinor-lecture.mjs','atlas-territoires.mjs','atlas-orinor-retour.mjs']) pending.set(file,readFileSync(join(root,'publication',file),'utf8'));
pending.set('atlas-orinor.html','<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orinor · Atlas des Chroniques</title><script type="module" src="./atlas-orinor-retour.mjs"></script><main><h1>Orinor</h1><a href="./bibliotheque.html?category=atlas&amp;territoire=orinor#recherche">Ouvrir Orinor dans l’Atlas des Chroniques</a></main></html>\n');
// ÉCONOMIE-004 : module local, insertion dans le lecteur existant, idempotente.
pending.set('orinor-economie.mjs',readFileSync(join(root,'publication','orinor-economie.mjs'),'utf8'));
const economyApp=pending.get('app.mjs') ?? read('app.mjs');
const economyImport="import { ajouterSimulateursOrinor } from './orinor-economie.mjs';";
const economyHook="  ajouterSimulateursOrinor(article,entry.id);";
if (!economyApp.includes(economyHook)) {
  const marker="  if (entry.links.length) {";
  assert(economyApp.includes(marker) && economyApp.indexOf(marker)===economyApp.lastIndexOf(marker),'Point de montage économie absent ou ambigu');
  pending.set('app.mjs',economyImport+'\n'+economyApp.replace(marker,economyHook+'\n'+marker));
}
for (const [name, content] of pending) writeFileSync(join(dist,name),content);
console.log(rows.length+' fiche(s) GitHub intégrée(s), '+entries.length+' notices dans le catalogue.');
