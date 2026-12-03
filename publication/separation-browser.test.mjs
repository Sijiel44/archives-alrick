import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'node:http';
import { browserFixture } from '../studio-local/tests/browser.mjs';
import { seedQuestCampaign } from '../studio-local/tests/quetes-fixture.mjs';

async function serve(t, root) {
  const types = { html: 'text/html', mjs: 'text/javascript', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp' };
  const server = createServer(async (req, res) => {
    const route = new URL(req.url, 'http://localhost').pathname;
    const filename = path.resolve(root, `.${route}${route.endsWith('/') ? 'index.html' : ''}`);
    if (!filename.startsWith(path.resolve(root) + path.sep)) return res.writeHead(404).end();
    try { const bytes = await readFile(filename); res.writeHead(200, { 'Content-Type': types[filename.split('.').at(-1)] ?? 'application/octet-stream' }).end(bytes); }
    catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}

test('Ancienne origine : récupérer puis restaurer la campagne sur les Chroniques sans effacer la source', { timeout: 45000 }, async t => {
  const f = await browserFixture(t), { page } = await f.open('migration');
  await seedQuestCampaign(page, f.url);
  const before = await page.evaluate(async () => {
    const store = await (await import('./store.mjs')).openStudioStore();
    try { return JSON.parse(await store.exportBackup('table-enquete')); } finally { store.close(); }
  });
  // L'origine historique reste identique ; seule l'interface devient la page de récupération.
  for (const filename of ['recuperation.mjs', 'recuperation.css']) await page.route(`**/${filename}`, route => route.fulfill({ path: `public-archives/studio/${filename}`, contentType: filename.endsWith('mjs') ? 'text/javascript' : 'text/css' }));
  await page.route('**/recuperation.html', route => route.fulfill({ path: 'publication/recuperation.html', contentType: 'text/html' }));
  await page.goto(`${f.url}recuperation.html`);
  await page.locator('#inspect').click(); await page.locator('#campaigns').getByText('Les lanternes disparues').waitFor();
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#campaigns button').click()]);
  const buffer = await readFile(await download.path());
  assert.deepEqual(JSON.parse(buffer), before, 'Format et empreinte inchangés');
  const source = await page.evaluate(async () => {
    const store = await (await import('./store.mjs')).openStudioStore();
    try { return JSON.parse(await store.exportBackup('table-enquete')); } finally { store.close(); }
  });
  assert.deepEqual(source, before, 'Aucun effacement ni changement dans la campagne originale');
  const target = await serve(t, '.publication/chroniques');
  await page.goto(`${target}/studio/#sauvegardes`);
  await page.locator('#save-status').getByText('Stockage local prêt').waitFor();
  await page.locator('#backup-file').setInputFiles({ name: 'campagne.json', mimeType: 'application/json', buffer });
  await page.locator('#backup-preview').waitFor();
  await page.locator('#restore-backup').click();
  await page.locator('#save-status').getByText('Campagne restaurée et sauvegardée').waitFor();
  const restored = await page.evaluate(async () => {
    const store = await (await import('./store.mjs')).openStudioStore();
    try { return JSON.parse(await store.exportBackup('table-enquete')); } finally { store.close(); }
  });
  assert.deepEqual(restored.payload, before.payload, 'Scènes, notes MJ et journal conservés');
});

test('Fiches internes et Studio : bureau, mobile, liens sans GitHub ni Archives', { timeout: 45000 }, async t => {
  const f = await browserFixture(t), { page } = await f.open('bibliotheque', { hasTouch: true });
  const target = await serve(t, '.publication/chroniques');
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  for (const width of [1365, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`${target}/studio/fiches.html`);
    await page.locator('#cards a').first().waitFor();
    const illustrated = width === 1365 ? 'ESP-ER-007' : 'gardien-des-salines';
    await page.locator('#search').fill(illustrated);
    await page.locator('#cards a').first().click();
    await page.locator('#reader:not([hidden])').waitFor();
    assert.ok((await page.locator('#code').textContent()).startsWith(illustrated));
    assert(await page.locator('#body').textContent());
    const illustration = page.locator('#illustration');
    await illustration.waitFor();
    const image = await illustration.evaluate(async element => {
      await element.decode();
      const { width, height } = element.getBoundingClientRect();
      return { ratio: width / height, naturalRatio: element.naturalWidth / element.naturalHeight,
        fit: getComputedStyle(element).objectFit, src: element.currentSrc };
    });
    assert.equal(image.fit, 'contain');
    assert.ok(Math.abs(image.ratio - image.naturalRatio) < .015, 'L’illustration garde son format naturel.');
    const original = page.getByRole('link', { name: /Voir l’image en grand/ });
    assert.equal(await original.getAttribute('href'), image.src);
    const [enlarged] = await Promise.all([
      page.waitForEvent('popup'),
      width === 1365 ? illustration.click() : illustration.tap(),
    ]);
    await enlarged.waitForURL(image.src);
    assert.equal(await enlarged.evaluate(() => window.opener === null), true);
    await enlarged.close();
    if (width === 1365) {
      const [keyboard] = await Promise.all([page.waitForEvent('popup'), original.press('Enter')]);
      await keyboard.waitForURL(image.src);
      await keyboard.close();
    }
    assert.equal(await page.locator('#reader').isVisible(), true);
    await mkdir('artifacts/separation', { recursive: true });
    await page.screenshot({ path: `artifacts/separation/fiche-${width}.png`, fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true,
      JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).map(e => e.tagName + '.' + e.className).slice(0, 10))));
  }
  await page.setViewportSize({ width: 1365, height: 844 });
  await page.goto(`${target}/studio/`);
  await page.locator('#save-status').getByText('Stockage local prêt').waitFor();
  assert.equal(await page.locator('a[href*="github.com"],a[href*="sijiel44.github.io"]').count(), 0);
  await page.locator('#nav-library').click();
  await page.locator('#library-shelves a[href="#rayon/bestiaire"]').click();
  await page.locator('#catalogue-search').fill('Huppe des vergers');
  await page.getByRole('button', { name: 'Voir la fiche de Huppe des vergers', exact: true }).click();
  const preview = page.locator('#resource-dialog');
  const previewImage = preview.locator('#resource-image-link img');
  await previewImage.waitFor();
  const source = await previewImage.evaluate(image => image.currentSrc);
  const [original] = await Promise.all([page.waitForEvent('popup'), previewImage.click()]);
  await original.waitForURL(source);
  await original.close();
  assert.equal(await preview.isVisible(), true);
  await page.goto(`${target}/studio/espace-joueur.html`);
  await page.locator('#player-save-status').waitFor();
  assert.equal(await page.locator('a[href*="github.com"],a[href*="sijiel44.github.io"]').count(), 0);
  assert.deepEqual(errors, []);
});

test('Les épingles de fiches publiques relient le lecteur au Studio sans inclure de fiches privées', { timeout: 45000 }, async t => {
  const fixture = await browserFixture(t);
  const { context, page } = await fixture.open('fiches-epinglees', { viewport: { width: 390, height: 844 } });
  const target = await serve(t, '.publication/chroniques');
  const studio = await context.newPage();
  await page.goto(`${target}/studio/fiches.html#fiche/ESP-ER-007`);
  const readerPin = page.getByRole('button', { name: 'Épingler la fiche', pressed: false });
  await readerPin.waitFor();
  await studio.goto(`${target}/studio/#rayon/epinglees`);
  await studio.getByRole('heading', { name: 'Fiches épinglées' }).waitFor();
  await studio.locator('#catalogue-empty').waitFor();

  await readerPin.press('Enter');
  const openHuppe = studio.getByRole('button', { name: 'Voir la fiche de Huppe des vergers', exact: true });
  await openHuppe.waitFor();
  await page.reload();
  await page.getByRole('button', { name: 'Épingler la fiche', pressed: true }).waitFor();
  await openHuppe.click();
  const resource = studio.locator('#resource-dialog');
  await resource.getByRole('button', { name: 'Épingler la fiche', pressed: true }).click();
  await readerPin.waitFor();
  await resource.getByRole('button', { name: 'Fermer la fiche' }).click();
  await studio.locator('#catalogue-empty').waitFor();
  assert.equal(await openHuppe.count(), 0);

  await studio.goto(`${target}/studio/`);
  await studio.locator('#campaign-name').fill('Table privée de recette');
  await studio.locator('#create-campaign-submit').click();
  await studio.locator('#add-character').click();
  await studio.locator('#character-name').fill('PJ privé de recette');
  await studio.getByRole('button', { name: 'Enregistrer le PJ' }).click();
  await studio.getByRole('button', { name: 'Voir la fiche de PJ privé de recette', exact: true }).click();
  await resource.getByRole('heading', { name: 'PJ privé de recette' }).waitFor();
  assert.equal(await resource.getByRole('button', { name: 'Épingler la fiche' }).count(), 0);
});

test('Un niveau choisi dans la fiche produit le même profil et sa copie dans la scène', { timeout: 45000 }, async t => {
  const fixture = await browserFixture(t);
  const { page } = await fixture.open('bestiaire-niveaux', { viewport: { width: 390, height: 844 }, hasTouch: true });
  const target = await serve(t, '.publication/chroniques');
  await seedQuestCampaign(page, `${target}/studio/`);
  await page.goto(`${target}/studio/fiches.html#fiche/ESP-ER-007`);
  const panel = page.getByRole('region', { name: 'Profil de jeu 5d6' });
  const level = panel.getByRole('slider', { name: 'Niveau de la rencontre', exact: true });
  await panel.getByText('Niveau de référence proposé 1', { exact: false }).waitFor();
  await panel.locator('.bestiaire-stats dd').first().waitFor();
  const referencePV = Number(await panel.locator('.bestiaire-stats dd').first().textContent());
  await level.press('End');
  assert.equal(await level.inputValue(), '25');
  assert.ok(Number(await panel.locator('.bestiaire-stats dd').first().textContent()) > referencePV);
  await panel.getByText('Variante hors de la plage habituelle proposée.').waitFor();
  await level.press('Home');
  await level.press('ArrowRight');
  await level.press('ArrowRight');
  const pv = Number(await panel.locator('.bestiaire-stats dd').first().textContent());
  await panel.getByRole('link', { name: 'Ouvrir ce profil dans le Studio' }).click();
  await page.locator('#workshop-sheet').getByRole('heading', { name: 'Huppe des vergers' }).waitFor();
  assert.equal(await page.locator('#workshop-level').inputValue(), '3');
  assert.equal(await page.locator('#workshop-level-slider').inputValue(), '3');
  await page.getByRole('button', { name: 'Ajouter à la scène · Le quai', exact: true }).click();
  await page.locator('#workshop-destination').getByText(/Le quai/).waitFor();
  const result = await page.evaluate(async () => {
    const { openStudioStore, BESTIARY_PROFILE_KEY } = await import('./store.mjs');
    const store = await openStudioStore();
    try {
      const value = JSON.parse(await store.exportBackup('table-enquete')).payload.campaign;
      const creature = value.creatures.find(item => item.name === 'Huppe des vergers');
      return {
        occurrences: value.creatures.filter(item => item.name === creature.name).length,
        placed: value.scenes.find(scene => scene.id === 'scene-quai').participantIds.includes(creature.id),
        elsewhere: value.scenes.find(scene => scene.id === 'scene-moulin').participantIds.includes(creature.id),
        level: creature[BESTIARY_PROFILE_KEY].card.level, pv: creature[BESTIARY_PROFILE_KEY].card.pvMax,
        source: creature[BESTIARY_PROFILE_KEY].card.documentaryLink.id,
      };
    } finally { store.close(); }
  });
  assert.deepEqual(result, { occurrences: 1, placed: true, elsewhere: false, level: 3, pv, source: 'ESP-ER-007' });
});

test('Une fiche publique prépare son profil même quand le stockage de campagne est indisponible', { timeout: 30000 }, async t => {
  const fixture = await browserFixture(t);
  const { page } = await fixture.open('profil-sans-stockage', { viewport: { width: 390, height: 844 } });
  const target = await serve(t, '.publication/chroniques');
  await page.addInitScript(() => {
    Object.defineProperty(globalThis, 'indexedDB', { value: undefined, configurable: true });
  });
  await page.goto(`${target}/studio/fiches.html#fiche/ESP-ER-007`);
  const panel = page.getByRole('region', { name: 'Profil de jeu 5d6' });
  const level = panel.getByRole('slider', { name: 'Niveau de la rencontre', exact: true });
  await level.press('ArrowRight');
  await panel.getByRole('link', { name: 'Ouvrir ce profil dans le Studio' }).click();
  await page.locator('#workshop-sheet').getByRole('heading', { name: 'Huppe des vergers' }).waitFor();
  assert.equal(await page.locator('#workshop-level').inputValue(), '2');
  await page.locator('#save-status').getByText('Aperçu 5d6 · stockage local indisponible').waitFor();
  assert.ok(await page.locator('#workshop-save').isDisabled());
  assert.ok(await page.locator('#workshop-place').isDisabled());
  assert.ok(await page.locator('#create-campaign-submit').isDisabled());
  const workshopSlider = page.getByRole('slider', { name: 'Ajuster le niveau en glissant' });
  await workshopSlider.press('ArrowRight');
  assert.equal(await page.locator('#workshop-level').inputValue(), '3');
  await page.locator('#workshop-sheet').getByRole('heading', { name: 'Huppe des vergers' }).waitFor();
});

test('Portail Sites actuel et accueil des Archives : parcours et rendus distincts', { skip: !process.env.SITES_CHECKOUT, timeout: 45000 }, async t => {
  const f = await browserFixture(t), { page } = await f.open('portails');
  const base = await serve(t, path.join(process.env.SITES_CHECKOUT, 'dist'));
  const archives = await serve(t, 'public-archives');
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  for (const width of [1365, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base);
    await page.locator('#save-status').getByText('Univers et ressources').waitFor();
    // Le parcours Patrimoine permet de rejoindre volontairement les Archives de campagne.
    assert.equal(await page.locator('a[href*="github.com"], a[href*="sijiel44.github.io"]:not(#view-heritage a)').count(), 0);
    await page.screenshot({ path: `artifacts/separation/chroniques-${width}.png` });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.locator('#path-prepare').click();
    await page.locator('#save-status').getByText('Stockage local prêt').waitFor();
    await page.goto(base); await page.locator('#nav-player').click();
    await page.waitForURL('**/studio/espace-joueur.html');
    await page.goto(archives);
    await page.locator('#alrick-home-title').waitFor();
    await page.screenshot({ path: `artifacts/separation/orin-${width}.png` });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  assert.deepEqual(errors, []);
});
