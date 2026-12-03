import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const production = 'https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site';
const release = 'e73a1021a5a75a4b3e1246683be448595a1a823c';
const expectedDigest = '619e04d10c2e5fff81fd42687dd691bca15d0aa655445d6807fea36b7c245c0f';
const knownCorrections = ["ATL-ORELYS-002-47A9EC7E53","ATL-ORELYS-002-0A8B5F8DA2","ATL-ORELYS-002-D4860DBB31","ATL-ORELYS-002-533BB30F65","ATL-ORELYS-002-FFA52C5CA2","ATL-ORELYS-002-355CB3B3D1","ATL-ORELYS-002-899B8F92B3","ATL-ORELYS-002-EC8B24EE65","ATL-ORELYS-003-C69AAFBF77","ATL-ORELYS-003-7BB8951A72","ATL-ORELYS-003-F81E3192C0","ATL-ORELYS-003-340312555A","ATL-ORELYS-003-C25D322EE9","ATL-ORELYS-003-B595F311F1","ATL-ORELYS-003-B0CB202F17","ATL-ORELYS-003-6CF4D79BA1","ATL-ORELYS-003-067496C11D","ATL-ORELYS-003-2D704A6050","ATL-ORELYS-003-01CB42FF03","ATL-ORELYS-003-79EA269149","ATL-ORELYS-003-7FDDAA5D40","ATL-ORELYS-003-2C4A99005C","ATL-ORELYS-003-3E833E10AE","ATL-ORELYS-004-BDEA186DA2","ATL-ORELYS-004-84A9B9C344","ATL-ORELYS-004-361CB4DE53","ATL-ORELYS-004-082B6C5535","ATL-ORELYS-004-37DA90342D","ATL-ORELYS-004-3911B5CD25","ATL-ORELYS-004-63A961C0C9","ATL-ORELYS-004-608DF8EA0C","ATL-ORELYS-004-34E8518DF0","ATL-ORELYS-004-0C4A5A850C","ATL-ORELYS-004-F347815FCE","ATL-ORELYS-004-36A8373A56","ATL-ORELYS-004-C95F84BD1E","ATL-ORELYS-004-83EE61D27F","ATL-ORELYS-004-1147208660","ATL-ORELYS-005-3F1253D2E5","ATL-ORELYS-005-C27F8CBA45","ATL-ORELYS-005-D7AC95C303","ATL-ORELYS-005-D5CF60A55C","ATL-ORELYS-005-74854A6817","ATL-ORELYS-005-6BACA1DC3D","ATL-ORELYS-005-C9A6CD8E27","ATL-ORELYS-005-8078893268","ATL-ORELYS-006-73D08E36CC","ATL-ORELYS-006-22D6AD2639","ATL-ORELYS-006-5AA0A33B1A","ATL-ORELYS-006-04A15CC05B","ATL-ORELYS-006-104AA4944D","ATL-ORELYS-006-EB2FEDAD5A","ATL-ORELYS-006-8C15CB5ADA","ATL-ORELYS-006-E9A612DC8A","ATL-ORELYS-006-D6ABE6975E","ATL-ORELYS-006-0C99D69A33","ATL-ORELYS-006-C94A4619E7","ATL-ORELYS-006-5B9CC5C34E","ATL-ORELYS-006-4ED3F071CD"];
const edited = new Set(["ATL-ORELYS-002-47A9EC7E53","ATL-ORELYS-002-0A8B5F8DA2","ATL-ORELYS-002-D4860DBB31","ATL-ORELYS-002-533BB30F65","ATL-ORELYS-002-FFA52C5CA2","ATL-ORELYS-002-355CB3B3D1","ATL-ORELYS-002-899B8F92B3","ATL-ORELYS-002-EC8B24EE65","ATL-ORELYS-003-C69AAFBF77","ATL-ORELYS-003-7BB8951A72","ATL-ORELYS-003-F81E3192C0","ATL-ORELYS-003-340312555A","ATL-ORELYS-003-C25D322EE9","ATL-ORELYS-003-B595F311F1","ATL-ORELYS-003-B0CB202F17","ATL-ORELYS-003-6CF4D79BA1","ATL-ORELYS-003-067496C11D","ATL-ORELYS-003-2D704A6050","ATL-ORELYS-003-01CB42FF03","ATL-ORELYS-003-79EA269149","ATL-ORELYS-003-7FDDAA5D40","ATL-ORELYS-003-2C4A99005C","ATL-ORELYS-003-3E833E10AE","ATL-ORELYS-004-BDEA186DA2","ATL-ORELYS-004-84A9B9C344","ATL-ORELYS-004-361CB4DE53","ATL-ORELYS-004-082B6C5535","ATL-ORELYS-004-37DA90342D","ATL-ORELYS-004-3911B5CD25","ATL-ORELYS-004-63A961C0C9","ATL-ORELYS-004-608DF8EA0C","ATL-ORELYS-004-34E8518DF0","ATL-ORELYS-004-0C4A5A850C","ATL-ORELYS-004-F347815FCE","ATL-ORELYS-004-36A8373A56","ATL-ORELYS-004-C95F84BD1E","ATL-ORELYS-004-83EE61D27F","ATL-ORELYS-004-1147208660","ATL-ORELYS-005-3F1253D2E5","ATL-ORELYS-005-C27F8CBA45","ATL-ORELYS-005-D7AC95C303","ATL-ORELYS-005-D5CF60A55C","ATL-ORELYS-005-74854A6817","ATL-ORELYS-005-6BACA1DC3D","ATL-ORELYS-005-C9A6CD8E27","ATL-ORELYS-005-8078893268","ATL-ORELYS-006-73D08E36CC","ATL-ORELYS-006-22D6AD2639","ATL-ORELYS-006-5AA0A33B1A","ATL-ORELYS-006-04A15CC05B","ATL-ORELYS-006-104AA4944D","ATL-ORELYS-006-EB2FEDAD5A","ATL-ORELYS-006-8C15CB5ADA","ATL-ORELYS-006-E9A612DC8A","ATL-ORELYS-006-D6ABE6975E","ATL-ORELYS-006-0C99D69A33","ATL-ORELYS-006-C94A4619E7","ATL-ORELYS-006-5B9CC5C34E","ATL-ORELYS-006-4ED3F071CD","ATL-ORELYS-002-9280BD2944","ATL-ORELYS-002-3BC8D19F99","ATL-ORELYS-001-17FE97651A","ATL-ORELYS-001-454944955C","ATL-ORELYS-003-4EBF57E7B6","ATL-ORELYS-005-E5D3120D08"]);
const tmp = await mkdtemp(join(tmpdir(), 'orinor-integration-'));
const source = join(tmp, 'source');
const web = join(tmp, 'site');
const dist = join(web, 'dist');
const primary = ['library-index.json','library-model.mjs','univers-public.mjs','orinor-atlas-data.mjs',
  'index.html','app.mjs','shared-navigation.mjs','bibliotheque.html','bibliotheque.mjs','contribuer.html','studio/bestiaire-index.json'];
const git = args => execFileSync('git', args, { stdio: 'inherit' });

async function capture(path) {
  assert(!path.split('/').includes('..') && !path.includes(':'), path);
  const response = await fetch(new URL(path, `${production}/`), { cache: 'no-store', signal: AbortSignal.timeout(30_000) });
  assert.equal(response.status, 200, `${path}: ${response.status}`);
  assert.equal(new URL(response.url).origin, production);
  const output = join(dist, path);
  await mkdir(dirname(output), { recursive: true });
  const payload = Buffer.from(await response.arrayBuffer());
  await writeFile(output, payload);
}

async function captureBatch(files) {
  for (let offset = 0; offset < files.length; offset += 10) {
    await Promise.all(files.slice(offset, offset + 10).map(capture));
  }
}

const readIndex = async () => JSON.parse(await readFile(join(dist, 'library-index.json'), 'utf8'));
git(['fetch', '--no-tags', '--depth=1', 'origin', release]);
git(['worktree', 'add', '--detach', source, release]);
await mkdir(join(web, '.openai'), { recursive: true });
await writeFile(join(web, '.openai', 'hosting.json'), JSON.stringify({
  project_id: 'appgprj_6aefa21ad1bc819198e86d83a74b3484', static: { directory: 'dist' },
}));
await captureBatch(primary);
const identity = createHash('sha256').update(await readFile(join(dist, 'library-index.json'))).digest('hex');
assert.equal(identity, expectedDigest, 'Le catalogue public a changé. Refaire le rapprochement des codes.');
const before = await readIndex();
const sources = join(source, 'univers-public/fiches');
const files = (await readdir(sources)).filter(filename => filename.endsWith('.json'));
const cards = await Promise.all(files.map(async filename => JSON.parse(await readFile(join(sources, filename), 'utf8'))));
const readable = new Set(before.entries.filter(entry => entry.variants.some(variant => variant.kind === 'reading')).map(entry => entry.id));
for (const card of cards) if (card.publish) readable.add(card.id);
const linksWithoutPublicReader = cards.filter(card => card.publish).flatMap(card => card.links.filter(id => !readable.has(id)).map(id => ({ fiche: card.id, target: id })));
console.log('ORINOR_LINKS_TO_REVIEW=' + JSON.stringify(linksWithoutPublicReader));
assert.equal(linksWithoutPublicReader.length, 0, 'Mises à jour des liens requises');
const images = [...new Set(cards.filter(card => card.publish).map(card => card.art.src))];
const { orinorEntries } = await import(pathToFileURL(join(dist, 'orinor-atlas-data.mjs')));
await captureBatch(orinorEntries.map(entry => entry.articlePath));
await captureBatch(images);

const run = name => execFileSync(process.execPath, [join(source, 'scripts', name), dist], { stdio: 'inherit' });
run('publier-univers.mjs');
run('verifier-atlas-commun.mjs');
const after = await readIndex();
const byId = new Map(after.entries.map(entry => [entry.id, entry]));
assert.equal(after.entries.length - before.entries.length, 283, 'Nombre de nouvelles notices');
for (const entry of before.entries) {
  const updated = byId.get(entry.id);
  assert(updated, entry.id);
  if (edited.has(entry.id)) assert.deepEqual(updated.variants.map(v => v.href), entry.variants.map(v => v.href), entry.id);
  else assert.deepEqual(updated, entry, entry.id);
}
for (const id of knownCorrections) assert.equal(byId.get(id).category, 'personnages', id);
console.log('INTÉGRATION ORINOR OK · ' + before.entries.length + ' notices de départ · ' + after.entries.length + ' notices après import · 59 personnages reclassés et 6 fiches enrichies');
