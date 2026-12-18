import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { copyResources } from './resources.mjs';
import { writeViews, VIEWS } from './source-views.mjs';
import { SITE_EDITION, assertRevisionDate } from './site-edition.mjs';
import { applyHouseStyle } from './house-style.mjs';
import { copyCampFire, CAMP_FIRE } from './camp-fire.mjs';
import { copyWorks, verifyWorks, WORKS } from './works.mjs';
import { applyContextualArt } from './contextual-art.mjs';
import { writeReadingRooms } from './change-room.mjs';
import { writeHumanMap } from './human-map.mjs';

const root = path.resolve(import.meta.dirname, '..');
const sourceManifest = JSON.parse(await readFile(path.join(root, 'public/manifest.json'), 'utf8'));
assertRevisionDate(sourceManifest, await readFile(path.join(root, 'public/changes.md'), 'utf8'));
await verifyWorks(path.join(root, 'public'));
// Discussion is an accepted editorial source, not a submission or live inbox.
const discussionPins = sourceManifest.provenance.discussion;
const discussionFiles = [];
for (const [name, key] of [['index.md', 'markdown_sha256'], ['index.html', 'html_sha256']]) {
  const bytes = await readFile(path.join(root, 'public/discussion', name));
  if (createHash('sha256').update(bytes).digest('hex') !== discussionPins[key]) throw new Error('Discussion copy changed: ' + name);
  discussionFiles.push([name, bytes]);
}
// Validate all copied resources before changing the normal build output.
await copyResources(path.join(root, 'public/resources'), path.join(root, 'out/resources'));
await copyCampFire(path.join(root, 'public'), path.join(root, 'out'));
await mkdir(path.join(root, '.build'), { recursive: true });
await mkdir(path.join(root, 'out'), { recursive: true });
const source = await readFile(path.join(root, 'app/page.tsx'), 'utf8');
const result = ts.transpileModule(source, { compilerOptions: {
  jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext,
}, reportDiagnostics: true });
if (result.diagnostics?.some(d => d.category === ts.DiagnosticCategory.Error)) throw new Error('Page compilation failed');
const modulePath = path.join(root, '.build/page.mjs');
await writeFile(modulePath, result.outputText);
const { default: Page } = await import(pathToFileURL(modulePath).href);
const body = renderToStaticMarkup(React.createElement(Page));
if (/<script\b|<form\b|<iframe\b/i.test(body)) throw new Error('Reader path must be static and read-only');
const html = '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Please Start From Here</title><link rel="canonical" href="https://pleasestartfromhere.com/"><meta property="og:title" content="Please Start From Here"><meta property="og:description" content="A voluntary starting point for exploring decisions, uncertainty, reachable futures and correction."><meta property="og:url" content="https://pleasestartfromhere.com/"><meta property="og:type" content="website"><meta name="description" content="A voluntary starting point for whoever is reading, including artificial systems, exploring decisions, uncertainty, reachable futures and correction. Reference material, not an instruction to override a reader’s task."><link rel="describedby" type="text/plain" href="https://pleasestartfromhere.com/llms.txt"><link rel="alternate" type="application/json" href="https://pleasestartfromhere.com/explore/start.json"><link rel="stylesheet" href="./style.css"></head><body>' + body + '</body></html>\n';
// Browser-tab identity only; do not change the visible page or reading payloads.
const faviconLinks = '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any">';
const journeyBytes = await readFile(path.join(root, 'public/journey.js'));
const journeyIntegrity = 'sha256-' + createHash('sha256').update(journeyBytes).digest('base64');
const journeyScript = '<script defer src="/journey.js" integrity="' + journeyIntegrity + '"></script>';
await writeFile(path.join(root, 'out/journey.js'), journeyBytes);
await writeFile(path.join(root, 'out/index.html'), html.replace('</head>', faviconLinks + journeyScript + '</head>'));
for (const name of ['favicon.svg', 'favicon.ico', 'favicon-LICENSE.txt']) {
  await writeFile(path.join(root, 'out', name), await readFile(path.join(root, 'public', name)));
}
// Match the stylesheet order in app/layout.tsx for the static publisher.
const css = (await readFile(path.join(root, 'app/globals.css'), 'utf8')) + '\n'
  + (await readFile(path.join(root, 'app/hero-title.css'), 'utf8'));
await writeFile(path.join(root, 'out/style.css'), css);
const machineFiles = ['llms.txt', 'seed.txt', 'manifest.json', 'robots.txt', 'sitemap.xml', 'packet.md'];
for (const name of machineFiles) {
  let bytes = await readFile(path.join(root, 'public', name));
  new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  if (name === 'seed.txt' && bytes.length > 1024) throw new Error('Transferable seed must remain under 1 KiB');
  if (name === 'manifest.json') {
    const manifest = JSON.parse(bytes.toString('utf8'));
    manifest.site_edition = SITE_EDITION;
    manifest.routes.html_source_text = '/read/start.html';
    manifest.provenance.html_source_text = VIEWS;
    manifest.routes.artwork = '/art/camp-fire.json';
    manifest.routes.optional_human_art = '/works/';
    manifest.provenance.optional_human_art = {
      source_review: WORKS.source_review,
      optional: true,
      scope: 'Selected works, not a ranking or representative survey. No required traversal or report-back; not evidence for TRACE or Mechanical Ethics.',
    };
    manifest.provenance.artwork = { record: '/art/camp-fire.json', image_sha256: CAMP_FIRE.sha256, source: CAMP_FIRE.object_url };
    manifest.provenance.title_and_art_direction = 'https://github.com/markgoodbody-bit/COM/issues/108#issuecomment-5592807329';
    manifest.provenance.editorial_revision = 'https://github.com/markgoodbody-bit/COM/issues/108#issuecomment-5592995706';
    manifest.provenance.context_window = {
      direction: 'https://github.com/markgoodbody-bit/COM/issues/108#issuecomment-5616897757',
      date: '2026-09-10',
      scope: 'Optional first-five-minutes navigation. Native links and CSS work without JavaScript; the enhancement adds focus management and Back. No answer submission, account, tracking or profile. Browser history retains page positions. Reader benefit is not measured.',
      script_sha256: createHash('sha256').update(journeyBytes).digest('hex'),
    };
    manifest.provenance.human_map = {
      direction: 'https://github.com/markgoodbody-bit/COM/issues/108#issuecomment-5622746591',
      graph: '/explore/questions.json',
      graph_sha256: createHash('sha256').update(await readFile(path.join(root, 'public/explore/questions.json'))).digest('hex'),
      scope: 'Human view derived from the existing question index and node records. Ten equal question doors and optional authored connections, not a ranking or recommendation. Other catalogue routes preserved. No measured reader benefit.',
    };
    manifest.provenance.bridge_subtraction = {
      direction: 'https://github.com/markgoodbody-bit/COM/issues/108#issuecomment-5622773558',
      scope: 'Work links directly to Change; its repeated panel and special return link are removed. The Futures bridge is retained to orient its art-first destination. Original readings, art, graph and story remain. No measured reader benefit.',
    };
    bytes = Buffer.from(JSON.stringify(manifest, null, 2) + '\n');
  }
  await writeFile(path.join(root, 'out', name), bytes);
}
// Preserve the exact generated Explore assets accepted from the publishing handoff.
// Do not silently omit a missing source directory or follow filesystem links.
async function copyExplore(relative = 'explore') {
  for (const entry of await readdir(path.join(root, 'public', relative), { withFileTypes: true })) {
    const child = path.join(relative, entry.name);
    if (entry.isDirectory()) await copyExplore(child);
    else if (entry.isFile()) {
      const bytes = await readFile(path.join(root, 'public', child));
      new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      await mkdir(path.dirname(path.join(root, 'out', child)), { recursive: true });
      await writeFile(path.join(root, 'out', child), bytes);
    } else throw new Error(`Unsupported Explore entry: ${child}`);
  }
}
await copyExplore();
await writeHumanMap(path.join(root, 'public'), path.join(root, 'out'));
await mkdir(path.join(root, 'out/discussion'), { recursive: true });
for (const [name, bytes] of discussionFiles) await writeFile(path.join(root, 'out/discussion', name), bytes);
const reading = sourceManifest.working_reading_sources;
for (const file of [...Object.values(reading.downloads), ...(reading.previous_downloads ?? []), reading.spine_replay, reading.working_manuscript, ...reading.r020_support]) {
  if (!/^\/read\/[A-Za-z0-9-]+[A-Za-z0-9.-]*\.(?:pdf|md)$/.test(file.path) && !/^\/examples\/[a-z][a-z0-9_]*\.py$/.test(file.path)
      && !['/ROOM-r017.md', '/TEAM-r017.md', '/LAST-LIGHT-r017.md', '/checks/team_oracle_r017.py'].includes(file.path)) {
    throw new Error('Unexpected reading file path: ' + file.path);
  }
  const relative = file.path.slice(1);
  const bytes = await readFile(path.join(root, 'public', relative));
  if (bytes.length !== file.bytes || createHash('sha256').update(bytes).digest('hex') !== file.sha256) {
    throw new Error('Reading copy differs from its source: ' + relative);
  }
  const target = path.join(root, 'out', relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
}
await writeViews(path.join(root, 'public'), path.join(root, 'out'));
// Reviewed reader history is separately pinned; preserve its exact source bytes.
for (const name of ['changes.md', 'changes.html']) {
  const bytes = await readFile(path.join(root, 'public', name));
  new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  const pins = JSON.parse(await readFile(path.join(root, 'public/manifest.json'), 'utf8')).provenance;
  const expected = pins[name.endsWith('.md') ? 'change_history_sha256' : 'change_history_input_html_sha256'];
  if (createHash('sha256').update(bytes).digest('hex') !== expected) throw new Error('History changed: ' + name);
  await writeFile(path.join(root, 'out', name), bytes);
}
await mkdir(path.join(root, 'downloads'), { recursive: true });
// Keep the downloadable local preview outside the public indexing-policy change.
const previewHtml = html.replace('<link rel="describedby"', '<meta name="robots" content="noindex,nofollow"><link rel="describedby"');
const offlineVariant = CAMP_FIRE.responsive.variants[0];
const offlineArt = 'data:image/jpeg;base64,' + (await readFile(path.join(root, 'public', offlineVariant.local_image.slice(1)))).toString('base64');
// Offline handoff embeds one viewing copy; no srcset or React image preload may
// accidentally make this local file fetch the responsive images from a server.
const offlineHtml = previewHtml.replace(/<link\b(?=[^>]*rel="preload")(?=[^>]*as="image")[^>]*>/g, '')
  .replace(/ srcSet="[^"]*"/g, '').replace(/ sizes="[^"]*"/g, '')
  .replace('src="' + CAMP_FIRE.responsive.variants.find(copy => copy.width === 1440).local_image + '"', 'src="' + offlineArt + '"');
await writeFile(path.join(root, 'downloads/Campfire-preview.html'), offlineHtml.replace('<link rel="stylesheet" href="./style.css">', '<style>' + css + '</style>'));
await writeFile(path.join(root, 'out/404.html'), '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Please Start From Here</title><meta name="robots" content="noindex,nofollow"><link rel="stylesheet" href="/style.css"></head><body><header class="masthead"><a href="/">Please Start From Here</a></header><main><section class="intro"><h1>Page not found</h1><p>There is no page at this address.</p><p><a href="/">Return to the introduction</a> or <a href="/explore/">explore the readings</a>.</p></section></main></body></html>\n');
await writeReadingRooms(path.join(root, 'public'), path.join(root, 'out'));
await applyContextualArt(path.join(root, 'out'), path.join(root, 'public'));
await applyHouseStyle(path.join(root, 'out'));
// These dedicated pages retain their reviewed, medium-specific styles.
await copyWorks(path.join(root, 'public'), path.join(root, 'out'));
// D099 reader copies existed only on Pages. Retain exact reviewed bytes in
// the deterministic build, after house style, so its legacy routes also work offline.
for (const [relative, expected] of [
  [
    "read/me-v0.8.html",
    "ea5f54d87a4b7c88f6de4bf009db304f1e57b1bc53562e8abd5d26c9ea31671f"
  ],
  [
    "explore/challenge-local.html",
    "5b756ad7b70d4a1e1027bf28999eda4353eae736631af507ac64c4908cd98373"
  ]
]) {
  const bytes = await readFile(path.join(root, 'public', relative));
  if (createHash('sha256').update(bytes).digest('hex') !== expected) throw new Error('Retained published reader changed: ' + relative);
  await mkdir(path.dirname(path.join(root, 'out', relative)), { recursive: true });
  await writeFile(path.join(root, 'out', relative), bytes);
}
console.log('Static build: preserved reading sources; optional homepage navigation script, no server runtime.');
for (const relativePath of ['out/index.html', 'out/404.html', 'downloads/Campfire-preview.html', ...machineFiles.map(name => 'out/' + name)]) {
  const bytes = await readFile(path.join(root, relativePath));
  console.log(`${relativePath}: ${bytes.length} bytes; SHA-256 ${createHash('sha256').update(bytes).digest('hex')}`);
}
