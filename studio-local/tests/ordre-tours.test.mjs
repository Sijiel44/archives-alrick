import assert from 'node:assert/strict';
import { test } from 'node:test';
import { browserFixture } from './browser.mjs';

async function setup(page, url) {
  await page.goto(url);
  await page.locator('#save-status').getByText('Stockage local prêt', { exact: true }).waitFor();
  await page.evaluate(async () => {
    const { openStudioStore } = await import('./store.mjs');
    const store = await openStudioStore();
    let revision = 0;
    const send = async (type, data) => {
      const saved = await store.execute({
        id: 'table-tours', operationId: crypto.randomUUID(), expectedRevision: revision, type, data,
      });
      revision = saved.revision;
    };
    try {
      await send('create', { name: 'La table du gué', description: '', style: 'one-shot', startingLevel: 1 });
      await send('save-character', { id: 'eloise', name: 'Éloïse', level: 1, notes: '' });
      await send('save-character', { id: 'lio', name: 'Lio', level: 1, notes: '' });
      await send('copy-creature', { id: 'renarde', name: 'Renarde', description: '', source: { id: 'renarde-test', version: 1 } });
      await send('save-scene', { id: 'gue', title: 'Le gué', description: '', privateNotes: '', participantIds: ['eloise', 'lio', 'renarde'] });
      await send('save-scene', { id: 'auberge', title: 'L’auberge', description: '', privateNotes: '', participantIds: ['eloise'] });
      localStorage.setItem('entre-rives:derniere-campagne', 'table-tours');
    } finally {
      store.close();
    }
  });
  await page.goto(url + '?recette=1#reprendre');
  await page.locator('#current-scene-title').getByText('Le gué', { exact: true }).waitFor();
}

test('Les tours suivent la scène et reprennent à la bonne manche sur téléphone', { timeout: 45000 }, async t => {
  const f = await browserFixture(t);
  const { page } = await f.open('tours-mobile', { viewport: { width: 360, height: 800 } });
  await setup(page, f.url);
  const tracker = page.locator('#scene-turns');
  const list = tracker.locator('ol');
  const marker = tracker.locator('#scene-turn-status');
  const status = value => marker.getByText(value, { exact: true }).waitFor();
  const current = () => list.locator('[aria-current="step"] strong').textContent();
  await tracker.locator('summary').click();
  await tracker.getByRole('button', { name: 'Préparer l’ordre', exact: true }).click();
  await list.getByText('Renarde', { exact: true }).waitFor();
  await list.getByRole('button', { name: 'Monter Lio dans l’ordre', exact: true }).press('Enter');
  await list.locator('li:first-child').getByText('Lio', { exact: true }).waitFor();
  assert.ok(await list.getByRole('button', { name: 'Descendre Lio dans l’ordre', exact: true })
    .evaluate(button => button === document.activeElement));
  await tracker.getByRole('button', { name: 'Commencer les tours' }).click();
  await status('Manche 1 · Lio');
  const summary = page.locator('#play-turn-actions');
  await summary.getByText('Manche 1 · Lio', { exact: true }).waitFor();
  assert.equal(await current(), 'Lio');
  assert.equal(new URL(page.url()).hash, '#jouer');
  await summary.getByRole('button', { name: 'Tour suivant', exact: true }).click();
  await status('Manche 1 · Éloïse');
  await tracker.getByRole('button', { name: 'Tour précédent', exact: true }).click();
  await status('Manche 1 · Lio');
  const next = tracker.getByRole('button', { name: 'Tour suivant' });
  const previous = tracker.getByRole('button', { name: 'Tour précédent' });
  assert.ok(await previous.isDisabled());
  for (const name of ['Manche 1 · Éloïse', 'Manche 1 · Renarde', 'Manche 2 · Lio']) {
    await next.click();
    await status(name);
  }
  await previous.click();
  await status('Manche 1 · Renarde');
  await list.getByRole('button', { name: 'Retirer Renarde de l’ordre', exact: true }).click();
  await status('Manche 1 · Lio');
  assert.equal(await page.locator('#participant-list').getByText('Renarde', { exact: true }).count(), 1);
  await tracker.getByRole('combobox', { name: 'Participant à ajouter' }).selectOption('renarde');
  await tracker.getByRole('button', { name: 'Ajouter', exact: true }).click();
  await list.locator('li:last-child').getByText('Renarde', { exact: true }).waitFor();
  await page.locator('#jump-scene').selectOption('auberge');
  await page.locator('#current-scene-title').getByText('L’auberge', { exact: true }).waitFor();
  assert.equal(await marker.textContent(), '');
  await page.locator('#jump-scene').selectOption('gue');
  await status('Manche 1 · Lio');
  await page.evaluate(async () => {
    const { openStudioStore } = await import('./store.mjs');
    const store = await openStudioStore();
    try {
      await store.execute({
        id: 'autre-table', operationId: crypto.randomUUID(), expectedRevision: 0, type: 'create',
        data: { name: 'Autre campagne', description: '', style: 'one-shot', startingLevel: 1 },
      });
      localStorage.setItem('entre-rives:derniere-campagne', 'autre-table');
    } finally {
      store.close();
    }
  });
  await page.reload();
  await status('Manche 1 · Lio');
  await summary.getByText('Manche 1 · Lio', { exact: true }).waitFor();
  assert.equal(await page.locator('#current-scene-title').textContent(), 'Le gué');
  assert.ok(await tracker.evaluate(element => element.open && element.scrollWidth <= element.clientWidth + 1));
  await tracker.getByRole('button', { name: 'Terminer les tours' }).click();
  await tracker.getByRole('button', { name: 'Commencer les tours' }).waitFor();
  assert.deepEqual(await list.locator('strong').allTextContents(), ['Lio', 'Éloïse', 'Renarde']);
});

test('Les sauvegardes des tours préservent la reprise et refusent les participants hors scène', { timeout: 45000 }, async t => {
  const f = await browserFixture(t);
  const { page } = await f.open('tours-sauvegarde');
  await setup(page, f.url);
  const result = await page.evaluate(async () => {
    const { openStudioStore, SCENE_TURNS_KEY } = await import('./store.mjs');
    const store = await openStudioStore();
    const backupStore = await openStudioStore({ name: 'restauration-tours-test' });
    const id = 'table-tours';
    let campaign = await store.get(id);
    const form = (type, data) => ({ id, operationId: crypto.randomUUID(), type, data, expectedRevision: campaign.revision });
    const send = async (type, data) => { campaign = await store.execute(form(type, data)); };
    const errorCode = async work => { try { await work(); return null; } catch (error) { return error.code; } };
    try {
      const previous = JSON.parse(await store.exportBackup(id));
      const oldPreview = await backupStore.previewBackup(JSON.stringify(previous));
      const foreign = await errorCode(() => send('set-scene-turn-order', { sceneId: 'auberge', order: ['lio'] }));
      await send('set-scene-turn-order', { sceneId: 'gue', order: ['eloise', 'lio', 'renarde'] });
      await send('mark-scene-turn', { sceneId: 'gue', action: 'start' });
      const stale = form('mark-scene-turn', { sceneId: 'gue', action: 'next' });
      const step = form('mark-scene-turn', { sceneId: 'gue', action: 'next' });
      campaign = await store.execute(step);
      const duplicate = await store.execute(step);
      const conflict = await errorCode(() => store.execute(stale));
      const { id: sceneId, title, description, privateNotes } = campaign.scenes[0];
      await send('save-scene', { id: sceneId, title, description, privateNotes, participantIds: ['eloise', 'renarde'] });
      const saved = JSON.parse(await store.exportBackup(id));
      const wrongVersion = await errorCode(() => backupStore.previewBackup(JSON.stringify({ ...saved, version: 23 })));
      const preview = await backupStore.previewBackup(JSON.stringify(saved));
      const restored = await backupStore.restoreBackup(preview);
      return {
        oldId: oldPreview.id, foreign, conflict, wrongVersion, version: saved.version,
        repeatedOnce: duplicate.revision === step.expectedRevision + 1,
        first: restored.scenes[0][SCENE_TURNS_KEY], second: restored.scenes[1][SCENE_TURNS_KEY] ?? null,
      };
    } finally {
      store.close();
      backupStore.close();
    }
  });
  assert.deepEqual(result, {
    oldId: 'table-tours', foreign: 'foreign-key', conflict: 'conflict', wrongVersion: 'backup-version', version: 24,
    repeatedOnce: true, first: { order: ['eloise', 'renarde'], round: 1, activeId: 'eloise' }, second: null,
  });
});
