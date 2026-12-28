import assert from 'node:assert/strict';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';
import { contentDocuments, walk } from './publication-scope.mjs';
const root = path.resolve('public-archives');
const files = await walk(root);
const manifest = JSON.parse(await readFile(path.join(root, 'publication-manifest.json'), 'utf8'));
assert.equal(manifest.profile, 'orin-campaign');
const home = await readFile(path.join(root, 'index.html'), 'utf8');
assert(home.includes('L’Odyssée') && home.includes('d’Orin'));
assert(!home.includes('Commencer une aventure') && !home.includes('href="./jouer/"'));
assert(!files.some(file => /[/\\]studio[/\\](app\.mjs|index\.js|catalogue-.*\.json)$/.test(file)));
const index = JSON.parse(await readFile(path.join(root, 'static/contentIndex.json'), 'utf8'));
const documents = await contentDocuments();
for (const doc of documents) {
  const slug = doc.path.replace(/\.md$/, '').toLowerCase();
  if (!manifest.documents.includes(doc.path)) {
    assert(!files.includes(path.join(root, `${slug}.html`)), `Document hors périmètre publié : ${slug}`);
    assert(!Object.hasOwn(index, slug), `Document hors périmètre dans la recherche : ${slug}`);
  } else if (doc.fm.spoilers || doc.fm.unlisted) {
    const html = await readFile(path.join(root, `${slug}.html`), 'utf8');
    assert(!html.includes('spoiler-disclosure') && html.includes('<article'), `Accès direct absent : ${slug}`);
    assert(!Object.hasOwn(index, slug), `Révélation indexée : ${slug}`);
  }
}
const base = new URL('https://sijiel44.github.io/archives-alrick/');
const failures = [];
const exists = async filename => { try { return (await stat(filename)).isFile(); } catch { return false; } };
let checked = 0;
for (const file of files.filter(file => file.endsWith('.html'))) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const url = new URL(relative.replace(/index\.html$/, ''), base);
  const refs = [];
  visit(fromHtml(await readFile(file, 'utf8')), 'element', node => {
    for (const key of ['href', 'src']) if (node.properties?.[key]) refs.push(String(node.properties[key]));
  });
  for (const ref of refs) {
    if (/^(data:|mailto:|tel:|#)/.test(ref)) continue;
    const target = new URL(ref, url);
    if (target.origin !== base.origin) continue;
    if (!target.pathname.startsWith(base.pathname)) { failures.push(`${relative} → hors base ${ref}`); continue; }
    const filename = path.resolve(root, decodeURIComponent(target.pathname.slice(base.pathname.length)));
    if (!(await Promise.all([filename, `${filename}.html`, path.join(filename, 'index.html')].map(exists))).some(Boolean)) failures.push(`${relative} → ${ref}`);
    checked++;
  }
}
assert.deepEqual(failures, [], 'Liens locaux rompus');
console.log(`ARCHIVES_OK · ${manifest.documents.length} pages sélectionnées · ${checked} liens · recherche limitée à la campagne publiée.`);

const reader=await readFile(path.join(root,'lecture.js'),'utf8')
const entries=JSON.parse(reader.match(/const list=(\[.*\])/)[1])
assert.deepEqual(entries.filter(e=>e.cb==='CB1').map(e=>e.slug),
  ["chroniques/lecture-brumefer","chroniques/lecture-frene","chroniques/lecture-marais","chroniques/lecture-sigrid","chroniques/lecture-chale","chroniques/lecture-forge","chroniques/lecture-carnets","chroniques/lecture-echos","chroniques/lecture-deux-plumes","chroniques/lecture-soren","chroniques/lecture-lys","chroniques/lecture-valbrume","chroniques/lecture-chantier","chroniques/lecture-pousses","chroniques/lecture-roue"])
assert.deepEqual(entries.filter(e=>e.cb==='CB2').map(e=>e.slug),
  ["chroniques/lecture-etreinte","chroniques/lecture-couronne-pierres","chroniques/lecture-moulin","chroniques/lecture-murets","chroniques/lecture-comptes","chroniques/lecture-pont","chroniques/lecture-volontes","chroniques/lecture-siege","chroniques/lecture-belle-rive","chroniques/lecture-brassin","chroniques/lecture-neuf","chroniques/lecture-porte","chroniques/lecture-arches","chroniques/lecture-rive-grise","chroniques/lecture-terrasses","chroniques/lecture-marges","chroniques/lecture-retour-possible","chroniques/lecture-aldren","chroniques/lecture-maquette","chroniques/lecture-appel","chroniques/lecture-marteau"])
const desk=JSON.parse(await readFile(path.join(root,'campagne.json'),'utf8'))
assert.deepEqual(desk.map(e=>e.slug).sort(),manifest.documents.map(x=>x.toLowerCase().replace(/\.md$/,'')).sort())
assert(desk.find(e=>e.slug==='chroniques/lecture-aldren').body.includes('Heimdall'))
assert.deepEqual(entries.filter(e=>/^CB3[1-9]$/.test(e.cb)).map(e=>e.slug),["chroniques/lecture-beurre","chroniques/lecture-gorge","chroniques/lecture-portes","chroniques/evt-cb31-soiree-couronne","chroniques/evt-cb32-colloque-royaume","chroniques/lecture-essayage","chroniques/evt-cb32-jeux-universitaires","chroniques/lecture-chevres","chroniques/lecture-parente","chroniques/lecture-chaises","chroniques/lecture-forgeciel","chroniques/lecture-irindra","chroniques/lecture-crayon","chroniques/lecture-peche","chroniques/lecture-accueil-divin","chroniques/lecture-toiture","chroniques/lecture-etagere","chroniques/lecture-barre","chroniques/evt-cb37-festival-metiers-mer","chroniques/lecture-skeldvik","chroniques/lecture-canard","chroniques/lecture-cassian","chroniques/lecture-deux-maries","chroniques/evt-cb39-mariage-edric-maelya","chroniques/lecture-pompe","chroniques/lecture-aionel"])
assert.equal(entries[0].slug,'chroniques/lecture-brumefer')
assert(entries.some(e=>e.slug==='jdr-alrick/cb46-journal'))
for(const {slug,minutes} of entries){
  const text=await readFile(path.join(root,slug+'.html'),'utf8')
  assert(text.includes('lecture.js') && text.includes('lecture.css') && minutes>=1,slug)
  assert(!text.includes('spoiler-disclosure') && text.includes('campagne.js'),slug)
}
console.log('LECTURE_OK',entries.length)

const galleryJS=await readFile(path.join(root,'campagne.js'),'utf8')
const routes=JSON.parse(galleryJS.match(/const paths=(\{.*\})/)[1])
const scenes=JSON.parse(galleryJS.match(/const scenes=(\{.*\})/)[1])
assert.equal(routes.personnages.length,14)
for(const [slug,,,ids,img] of Object.values(routes).flat()){
  if(img)await stat(path.join(root,img))
  if(slug)await stat(path.join(root,slug+'.html'))
  for(const id of ids.split(' ').filter(Boolean))assert(entries.some(e=>e.slug===scenes[id][0]),id)
}

assert.deepEqual(entries.filter(e=>['CB41','CB43'].includes(e.cb)).map(e=>e.slug),["chroniques/lecture-dix-mille","chroniques/lecture-poignet","chroniques/lecture-loisir","chroniques/lecture-pavillon","chroniques/lecture-receptacle","chroniques/lecture-inventaire","chroniques/lecture-poire","chroniques/lecture-terres"])
assert(reader.includes('integrale.html'))
for(const file of ['integrale.js','integrale.html'])await stat(path.join(root,file))
