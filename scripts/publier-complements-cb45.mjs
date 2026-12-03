import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root=fileURLToPath(new URL('../',import.meta.url));
const dist=resolve(process.argv[2]??'');
assert(process.argv[2], 'Usage : node scripts/publier-complements-cb45.mjs <checkout-Sites/dist>');
assert.equal(JSON.parse(readFileSync(join(dist,'../.openai/hosting.json'),'utf8')).project_id,'appgprj_6aefa21ad1bc819198e86d83a74b3484');
const patches=JSON.parse(readFileSync(join(root,'publication/cb45-complements-historiques.json'),'utf8'));
const breganSource=readFileSync(join(root,'publication/cb45-bregan-historique.md'));
patches['PER-CB44-BREGAN-BATISSEURS'].sourcePath='publication/cb45-bregan-historique';
patches['PER-CB44-BREGAN-BATISSEURS'].sourceVersion=createHash('sha1').update('blob '+breganSource.length+'\0').update(breganSource).digest('hex');
const moduleText=`// Compléments historiques CB45 ; mêmes identifiants et lecteur commun.\nconst patches=${JSON.stringify(patches,null,2)};\nexport function appliquerComplementsCb45(entries){\n for(const [id,patch] of Object.entries(patches)){\n  const entry=entries.find(e=>e.id===id);\n  if(!entry)throw new Error('Fiche historique absente : '+id);\n  for(const key of ['description','introduction','sections','provenance','sourcePath','sourceVersion'])if(patch[key])entry[key]=patch[key];\n  if(patch.addition&&!entry.sections.some(s=>s.title===patch.addition.title))entry.sections.push(patch.addition);\n  if(patch.links)entry.links=[...new Set([...(entry.links??[]),...patch.links])];\n }\n}\n`;
const appPath=join(dist,'app.mjs');let app=readFileSync(appPath,'utf8');
const anchor='const readingById = new Map(readingEntries.map((entry) => [entry.id, entry]));';
const insertion="import { appliquerComplementsCb45 } from './cb45-complements-historiques.mjs';\nappliquerComplementsCb45(readingEntries);\n";
assert(app.includes(anchor),'Lecteur commun à réconcilier avant intégration');
if(!app.includes(insertion))app=app.replace(anchor,insertion+anchor);
const catalogPath=join(dist,'library-index.json');const catalog=JSON.parse(readFileSync(catalogPath,'utf8'));
const id='PER-CB44-BREGAN-BATISSEURS';const bregan=patches[id];
const existing=catalog.entries.find(e=>e.id===id);
if(existing){existing.description=bregan.description;}
else catalog.entries.push({id,title:'Brégan',description:bregan.description,category:'personnages',image:'./media/portraits/bregan-batisseurs-v01.webp',imageAlt:'Portrait artistique existant de Brégan.',sourceCollection:'publication/cb45',variants:[{kind:'reading',title:'Brégan',description:bregan.description,status:'',href:'./index.html#fiche/'+id}]});
// The existing article URL now serves the reusable historical portrait, not campaign scenes.
const article=breganSource;
writeFileSync(join(dist,'cb45-complements-historiques.mjs'),moduleText);
writeFileSync(appPath,app);writeFileSync(catalogPath,JSON.stringify(catalog,null,2)+'\n');
writeFileSync(join(dist,'articles/PER-CB44-BREGAN-BATISSEURS.md'),article);
console.log('Brégan et Orignac enrichis dans leurs fiches et URL existantes.');
