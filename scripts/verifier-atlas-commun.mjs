import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

assert(process.argv[2], 'Usage : node scripts/verifier-atlas-commun.mjs <checkout-Sites/dist>');
const dist = resolve(process.argv[2]);
const read = file => readFileSync(join(dist,file),'utf8');
const load = file => import(pathToFileURL(join(dist,file)));
const {inTerritory} = await load('atlas-territoires.mjs');
const {orinorEntries,orinorRegions} = await load('orinor-atlas-data.mjs');
const {fichesPubliques} = await load('univers-public.mjs');
const {entries} = JSON.parse(read('library-index.json'));
const byId = new Map(entries.map(e=>[e.id,e]));
assert.equal(entries.length,byId.size);
for (const place of orinorEntries) {
  const item = byId.get(place.id);
  assert(item, place.id);
  assert.equal(item.category, place.kind === 'lore' ? 'univers' : 'atlas');
  assert(inTerritory(item,{territoire:'orinor',kind:place.kind}));
  assert(read(place.articlePath).includes(place.name) || read(place.articlePath).includes(place.id));
}
for (const region of orinorRegions) {
  for (const id of [region.id,region.cityId,...region.localityIds]) {
    assert(inTerritory(byId.get(id),{territoire:'orinor',region:region.id}),id);
  }
}
for (const item of fichesPubliques) {
  assert(byId.has(item.id));
  assert(item.links.every(id=>byId.get(id)?.variants.some(v=>v.kind==='reading')));
}
assert.equal(entries.filter(e=>inTerritory(e,{territoire:'orinor',kind:'terroir'})).length,6);
const regionCapitale = { territoire: 'orinor', region: 'capital' };
const ancienneAdresseCapitale = { territoire: 'orinor', region: 'ORI-CIT-000' };
assert(inTerritory(byId.get('ORI-CIT-000'), regionCapitale));
assert(inTerritory(byId.get('ORI-CIT-000'), ancienneAdresseCapitale));
for (const fiche of fichesPubliques.filter(({ geographie }) => geographie?.territoire === 'orinor' && geographie.region === 'ORI-CIT-000')) {
  assert(inTerritory(byId.get(fiche.id), regionCapitale), fiche.id);
  assert(inTerritory(byId.get(fiche.id), ancienneAdresseCapitale), fiche.id);
}
assert(entries.filter(e=>e.category==='atlas').some(e=>!inTerritory(e,{territoire:'orinor'})));
for (const [old,expected] of [['?q=port&region=ORI-REG-002&kind=city',{q:'port',region:'ORI-REG-002',kind:'city',category:'atlas'}],['#lore',{kind:'lore'}],['#terroirs',{kind:'terroir'}],['#groupe-ORI-REG-001',{region:'ORI-REG-001'}]]) {
  let result;
  vm.runInNewContext(read('atlas-orinor-retour.mjs'),{URL,location:{href:'https://example.org/atlas-orinor'+old,replace:url=>{result=new URL(url);}}});
  assert.equal(result.pathname,'/bibliotheque.html');
  assert.equal(result.hash,'#recherche');
  assert.equal(result.searchParams.get('territoire'),'orinor');
  for (const [key,value] of Object.entries(expected)) assert.equal(result.searchParams.get(key),value);
}
assert.match(read('shared-navigation.mjs'),/\['Atlas', '\.\/bibliotheque\.html\?category=atlas#recherche'\]/);
assert(!read('index.html').includes('href="./atlas-orinor.html"'));
assert.match(read('contribuer.html'),/https:\/\/sijiel44\.github\.io\/archives-alrick\//);
console.log('Atlas vérifié : '+orinorEntries.length+' dossiers régionaux, '+orinorRegions.length+' régions, '+fichesPubliques.length+' fiche(s) GitHub et quatre anciens liens.');
