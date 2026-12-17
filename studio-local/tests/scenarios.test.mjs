import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const base = process.env.SCENARIO_STUDIO_DIR ? pathToFileURL(resolve(process.env.SCENARIO_STUDIO_DIR) + '/').href : new URL('../', import.meta.url).href;
const { SCENARIOS, exportScenario } = await import(new URL('scenarios.mjs', base));
const { readAdventurePackage, CREATIONS_KEY, ADVENTURE_SCENE_KEY, FRESQUE_LINKS_KEY } = await import(new URL('store.mjs', base));
const { QUESTS_KEY } = await import(new URL('quetes.mjs', base));
const clone = value => structuredClone(value);
const parse = value => readAdventurePackage(JSON.stringify(value));

test('bibliothèque : trois scénarios complets et fichiers validés', () => {
  assert.equal(SCENARIOS.length, 3);
  assert.equal(new Set(SCENARIOS.map(s => s.id)).size, SCENARIOS.length);
  assert.equal(SCENARIOS.reduce((n,s) => n + s.bundle.scenes.length,0),14);
  assert.equal(SCENARIOS.reduce((n,s) => n + s.bundle.steps.length,0),10);
  for (const {bundle} of SCENARIOS) {
    assert.deepEqual(parse(bundle), bundle);
    assert.equal(bundle.version, 2);
    assert.ok(bundle.creations.length > 1);
    assert.ok(bundle.links.length);
    assert.ok(bundle.steps.length);
  }
});
test('compatibilité des anciens fichiers sans suivi', () => {
  const bundle = clone(SCENARIOS[0].bundle);
  bundle.version = 1;
  delete bundle.steps;
  assert.deepEqual(parse(bundle), bundle);
});
test('refus des indices orphelins, de références invalides et de l’historique', () => {
  for (const alter of [
    b => { b.steps[0].sceneIds = ['scene-inconnue']; },
    b => { b.steps[0].questId = 'creation-inconnue'; },
    b => { b.steps[0].references = [{id:'creation-inconnue',scope:'campaign'}]; },
    b => { b.steps.push(clone(b.steps[0])); },
    b => { b.steps[0].history = []; },
    b => { delete b.steps; }
  ]) {
    const bundle = clone(SCENARIOS[0].bundle); alter(bundle);
    assert.throws(() => parse(bundle));
  }
});
test('partage limité au scénario et notes privées sur consentement explicite', () => {
  const bundle = clone(SCENARIOS[0].bundle);
  const campaign = {
    [CREATIONS_KEY]: bundle.creations,
    scenes: bundle.scenes.map(s => ({...s, [ADVENTURE_SCENE_KEY]: {adventureId:bundle.adventureId,referenceIds:s.referenceIds}, privateNotes:'SECRET_SCENE', participants:['SECRET_PARTICIPANT']})),
    [FRESQUE_LINKS_KEY]: bundle.links,
    [QUESTS_KEY]: bundle.steps.map(s => ({...s, notes:'SECRET_INDICE', history:[{note:'SECRET_HISTORIQUE'}]})),
    characters:[{name:'SECRET_PJ'}], creatures:[{name:'SECRET_PROFIL'}], sessions:[{notes:'SECRET_JOURNAL'}],
  };
  campaign[CREATIONS_KEY][0].notes = 'SECRET_AVENTURE';
  campaign.scenes.push({id:'scene-autre',title:'SECRET_AUTRE_SCENE',description:'SECRET_AUTRE_SCENE'});
  const plain = exportScenario(campaign,bundle.adventureId);
  const privateCopy = exportScenario(campaign,bundle.adventureId,{includeNotes:true});
  assert.equal(plain.bundle.scenes.length, bundle.scenes.length);
  assert.equal(plain.bundle.steps.length, bundle.steps.length);
  assert.deepEqual(parse(plain.bundle), plain.bundle);
  assert.deepEqual(parse(privateCopy.bundle), privateCopy.bundle);
  for (const secret of ['SECRET_PARTICIPANT','SECRET_HISTORIQUE','SECRET_PJ','SECRET_PROFIL','SECRET_JOURNAL','SECRET_AUTRE_SCENE']) {
    assert.ok(!JSON.stringify(plain.bundle).includes(secret));
    assert.ok(!JSON.stringify(privateCopy.bundle).includes(secret));
  }
  for (const secret of ['SECRET_SCENE','SECRET_INDICE','SECRET_AVENTURE']) {
    assert.ok(!JSON.stringify(plain.bundle).includes(secret));
    assert.ok(JSON.stringify(privateCopy.bundle).includes(secret));
  }
  assert.ok(plain.bundle.scenes.every(s => s.privateNotes === ''));
  assert.ok(plain.bundle.steps.every(s => s.notes === '' && !Object.hasOwn(s,'history')));
});
