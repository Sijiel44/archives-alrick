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

// Vérifier les rattachements AUBE sans modifier les fiches historiques.
if (byId.has('AUBE-004-ATLAS')) {
  for (const id of ["AUBE-004-COEUR","AUBE-004-SUD","AUBE-004-NORD"]) assert(inTerritory(byId.get(id),{territoire:'montagnes-de-laube',region:id,kind:'region'}),id);
  for (const [id,[region,kind]] of Object.entries({"GEO-001":[null,"guide"],"REG-MDA-001":[null,"guide"],"REG-MDA-002":["AUBE-004-COEUR","guide"],"REG-MDA-003":["AUBE-004-COEUR","guide"],"REG-MDA-004":["AUBE-004-COEUR","guide"],"ATL-SUD-001":["AUBE-004-SUD","guide"],"ATL-NOR-001":["AUBE-004-NORD","guide"],"REG-MER-001":["AUBE-004-SUD","guide"],"REG-RIV-001":["AUBE-004-SUD","city"],"REG-VAL-001":["AUBE-004-SUD","city"],"GEO-CB1-VALBRUME":["AUBE-004-SUD","city"],"GEO-CB2-ENTRE-RIVES":["AUBE-004-SUD","locality"],"GEO-021":["AUBE-004-SUD","guide"],"CULT-MDA-001":["AUBE-004-COEUR","lore"],"CULT-VAL-001":["AUBE-004-SUD","lore"],"CULT-MER-001":["AUBE-004-SUD","lore"],"GEO-007":["AUBE-004-COEUR","city"],"GEO-008":["AUBE-004-COEUR","city"],"GEO-009":["AUBE-004-COEUR","city"],"GEO-010":["AUBE-004-COEUR","city"],"GEO-011":["AUBE-004-COEUR","city"],"GEO-012":["AUBE-004-COEUR","city"],"GEO-013":["AUBE-004-COEUR","city"],"village-banc-de-roche":["AUBE-004-COEUR","locality"],"village-brumecaille":["AUBE-004-COEUR","locality"],"village-chantemarches":["AUBE-004-COEUR","locality"],"village-clair-reflet":["AUBE-004-COEUR","locality"],"village-courtil-daube":["AUBE-004-COEUR","locality"],"village-degel-court":["AUBE-004-COEUR","locality"],"village-garde-ponts":["AUBE-004-COEUR","locality"],"village-haut-soufflet":["AUBE-004-COEUR","locality"],"village-mousselune":["AUBE-004-COEUR","locality"],"village-perron-vieux":["AUBE-004-COEUR","locality"],"village-pied-des-cendres":["AUBE-004-COEUR","locality"],"village-quatre-bornes":["AUBE-004-COEUR","locality"],"village-rive-cendre":["AUBE-004-COEUR","locality"],"village-trois-foyers":["AUBE-004-COEUR","locality"]})) {
    if (!byId.has(id)) continue;
    assert(inTerritory(byId.get(id),{territoire:'montagnes-de-laube',...(region?{region}:{}),kind}),id);
    assert(!inTerritory(byId.get(id),{territoire:'orinor'}),id);
  }
  for(const f of fichesPubliques.filter(f=>f.id.startsWith('AUBE-004-'))) assert(inTerritory(byId.get(f.id),{territoire:'montagnes-de-laube',...(f.geographie.region?{region:f.geographie.region}:{}),kind:f.geographie.type}),f.id);
  assert(!inTerritory(byId.get('GEO-007'),{territoire:'montagnes-de-laube',region:'AUBE-004-SUD'}));
  console.log('Atlas AUBE : trois ensembles et rattachements historiques vérifiés.');
}
