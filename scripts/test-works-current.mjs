import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { WORKS_D080, verifyWorks } from './works.mjs';

test('D080 Works source and built output match the declared custody set', async () => {
  assert.equal(WORKS_D080.basis, 'eafaf40e83d723e577a8cb78469a95946c334edd');
  const source = await verifyWorks('public');
  const built = await verifyWorks('out');
  assert.equal(source.size, built.size);
  assert.equal(source.size, 37);
  for (const [route, bytes] of source) assert.deepEqual(built.get(route), bytes, route);
});

test('D080 dedicated work pages use one active gallery grammar', async () => {
  const shelf = await readFile('public/works/shelf.css', 'utf8');
  assert.match(shelf, /\.shelf \.image-space \{ aspect-ratio: 4 \/ 3;/);
  assert.match(shelf, /max-height: calc\(100svh - clamp/);
  assert.match(shelf, /\.work-page \.context, \.work-page \.museum-note, \.work-page \.reading/);

  const collection = await readFile('public/works/index.html', 'utf8');
  assert.equal((collection.match(/<li>/g) ?? []).length, 6);
  assert.match(collection, /complete available image before our text/);

  const names = ['harriet-powers','johannes-vermeer','anna-atkins','shen-zhou','edmonia-lewis','winslow-homer'];
  for (const name of names) {
    const route = 'public/works/' + name + '/index.html';
    const page = await readFile(route, 'utf8');
    assert.match(page, /<body class="artwork-first">/, route);
    assert.match(page, /<main id="work" class="work-page(?: [^"]+)?">/, route);
    assert.match(page, /<link rel="stylesheet" href="\.\.\/shelf\.css">/, route);
    assert.doesNotMatch(page, /href="(?:\.\/)?work\.css"/, route);
    assert.ok(page.indexOf('<img') < page.indexOf('id="work-details"'), route);
    assert.ok(page.indexOf('<img') < page.indexOf('<nav class="shelf-return"'), route);
    assert.match(page, /<nav class="work-routes" aria-label="Continue or leave">/, route);
    assert.match(page, /href="\.\.\/\.\.\/explore\/#reading-map"/, route);
    assert.match(page, /href="\.\.\/\.\.\/">Back to the opening<\/a>/, route);
  }

  const powers = await readFile('out/works/harriet-powers/index.html', 'utf8');
  const record = JSON.parse(await readFile('out/art/harriet-powers.json', 'utf8'));
  const account = record.creator_account;
  assert.ok(account.letter?.museum_account, 'Powers’s letter needs an attributed source');
  assert.equal(account.catalogue_checked, '2026-12-15');
  assert.ok(powers.includes(record.maker_recorded_title));
  assert.ok(powers.includes(account.letter.museum_account));
  assert.equal(account.letter.year, 1896);
  assert.match(account.letter.copy, /Lorene Diver/);
  assert.ok(powers.includes(account.quilt_history));
  assert.ok(powers.includes(account.catalogue_url));
  assert.equal(account.panel_labels_by, 'Please Start From Here');
  const [intro, rest] = powers.split('<ol class="panel-subjects" aria-labelledby="panel-credit">');
  assert.ok(rest, 'name the panel list from its visible credit');
  assert.match(intro, /summarised the eleven subjects/);
  assert.match(intro, /Smith’s notes on the panels are not reproduced/);
  assert.ok(intro.includes(`datetime="${account.catalogue_checked}"`));
  assert.equal((powers.match(/id="panel-credit"/g) ?? []).length, 1);
  const credit = intro.match(/<p id="panel-credit"[^>]*>([^<]+)<\/p>\s*$/)?.[1];
  assert.equal(credit, 'Panel labels by ' + account.panel_labels_by);
  const panels = [...rest.split('</ol>')[0].matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]);
  assert.deepEqual(panels, account.panel_subjects);
  assert.equal(panels.length, 11);
  assert.equal(panels[2], 'Satan');
  assert.ok(rest.includes('href="../../art/harriet-powers.json"'));
  assert.ok(rest.split('Our response · PSFH')[1].includes(record.project_response.text));
  assert.doesNotMatch(powers + JSON.stringify(account), /maker's recorded account|before the quilt changed hands/i);
  const vermeer = await readFile('public/works/johannes-vermeer/index.html', 'utf8');
  assert.match(vermeer, /At the museum/);
  const cleopatra = await readFile('public/works/edmonia-lewis/index.html', 'utf8');
  assert.equal((cleopatra.match(/<figure>/g) ?? []).length, 2);
  const homer = await readFile('public/works/winslow-homer/index.html', 'utf8');
  assert.match(homer, /Project response, not artist intention/);
});
