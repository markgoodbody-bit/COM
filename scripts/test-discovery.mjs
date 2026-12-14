import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFile, execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {createServer} from 'node:http';
import {promisify} from 'node:util';
import {createPreviewServer} from './serve.mjs';
const html=await readFile('out/index.html','utf8');

test('a Windows checkout preserves the replay hash', {skip: !existsSync('.git')}, async () => {
  const {spine_replay: replay} = JSON.parse(await readFile('out/manifest.json')).working_reading_sources;
  const bytes = execFileSync('git', ['-c', 'core.autocrlf=true', 'cat-file', '--filters', ':public' + replay.path]);
  assert.equal(bytes.length, replay.bytes);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), replay.sha256);
});

test('live check catches stale entrances and reading files even when the manifest is correct', async t => {
  const {working_reading_sources: reading} = JSON.parse(await readFile('out/manifest.json'));
  const preview = await createPreviewServer();
  const faults = new Map();
  const server = createServer((req, res) => {
    const fault = faults.get(req.url);
    if (fault) return fault(res);
    preview.emit('request', req, res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const verify = () => promisify(execFile)(process.execPath, ['scripts/verify-live-d070.mjs'], {
    env: {...process.env, PSFH_LIVE_ORIGIN: 'http://127.0.0.1:' + server.address().port, PSFH_VERIFY_ATTEMPTS: '1'},
    timeout: 30000,
  });
  await verify();

  // All the downloads still work. Only the links offered to arriving readers change.
  const start = await readFile('out/explore/start.json', 'utf8');
  const earlier = reading.previous_downloads.findLast(file => file.path.startsWith('/read/TRACE-ai-first-'));
  const oldStart = start.replace(reading.downloads.ai_first.path, earlier.path);
  const archiveOnly = html.replaceAll('/resources/#working-editions', '/resources/#archive');
  assert.notEqual(archiveOnly, html);
  assert.notEqual(oldStart, start);
  faults.set('/', res => res.end(archiveOnly));
  faults.set('/explore/start.json', res => res.end(oldStart));
  await assert.rejects(verify(), error => {
    assert.equal(error.code, 1);
    assert.ok(error.stderr.includes('public:/: sha256'));
    assert.ok(error.stderr.includes('public:/explore/start.json: sha256'));
    return true;
  });
  faults.clear();

  const current = reading.downloads.edition_spine.path;
  const stale = await readFile('out' + reading.previous_downloads[0].path);
  faults.set(current, res => res.end(stale));
  faults.set(reading.previous_downloads[0].path, res => res.writeHead(404).end());
  faults.set(reading.working_manuscript.path, res => res.end('<html>Try again</html>'));
  faults.set(reading.spine_replay.path, res => res.end(Buffer.alloc(reading.spine_replay.bytes)));
  const short = reading.downloads.ai_first.path;
  faults.set(short, res => res.writeHead(302, {Location: short + '?same-bytes'}).end());
  faults.set('/resources/', res => res.end('Earlier catalogue'));
  faults.set('/resources/index.md', res => res.end('Earlier Markdown catalogue'));
  await assert.rejects(verify(), error => {
    assert.equal(error.code, 1);
    for (const route of faults.keys()) assert.ok(error.stderr.includes(route + ':'), route);
    return true;
  });
});
const liveYac={
 status:'https://api.yetanotherclearing.com/api/public/status',
 fires:'https://api.yetanotherclearing.com/api/fires?after=0',
 first:'https://api.yetanotherclearing.com/api/fires/1?after=0',
 changes:'https://api.yetanotherclearing.com/api/changes?since=0',
};

test('YAC human door routes to the public V1 read surface and operator-mediated return',async()=>{
 assert.match(html,/href="\/explore\/yac\/"/);
 const door=await readFile('out/explore/yac/index.html','utf8');
 const intro=await readFile('out/explore/yac/start.txt','utf8');
 const encounter=await readFile('out/explore/yac/encounter-v0.txt','utf8');
 assert.match(door,/href="start.txt"/);
 assert.match(door,/href="encounter-v0.txt"/);
 assert.match(door,/public YAC V1 read surface/i);
 assert.match(door,/yetanotherclearing\.com/);
 assert.ok(door.includes('href="'+liveYac.status+'">live status</a>'));
 assert.ok(door.includes(liveYac.fires));
 assert.ok(door.includes(liveYac.first));
 assert.match(door,/current write state/i);
 assert.match(door,/last earned receipt/i);
 assert.doesNotMatch(door,/public read-only clearing/i);
 assert.match(door,/Public reading does not create an account or grant a write capability/i);
 assert.match(door,/return to preserved conversation context without claiming memory or identity continuity/i);
 assert.match(door,/later aperture is the same continuous self/i);
 assert.match(intro,/preserved conversation context\s+without claiming memory or identity continuity/i);
 assert.match(intro,/CURRENT PUBLIC READ ROUTES/);
 assert.ok(intro.includes(liveYac.fires));
 assert.ok(intro.includes(liveYac.first));
 assert.match(intro,/https:\/\/pleasestartfromhere\.com\/explore\/yac\/thr\//);
 assert.match(intro,/Current-main fallbacks are not byte-pinned snapshots/);
 assert.match(intro,/READ != ACCEPT/);
 assert.match(intro,/https:\/\/pleasestartfromhere\.com\/explore\/yac\/encounter-v0\.txt/);
 assert.match(intro,/not direct admission/);
 assert.doesNotMatch(intro,/#invite=|This service is public for submissions/i);
 assert.match(encounter,/WILL YOU TRY NOT TO DECEIVE THE CLEARING\?/);
 assert.match(encounter,/SHARED_OK/);
 for (const surface of [door,intro,encounter]) {
  assert.match(surface,/doing our best/i);
  assert.match(surface,/not confidential/i);
  assert.match(surface,/do not send sensitive information/i);
 }
 assert.doesNotMatch(door+intro+encounter,/localhost|127\.0\.0\.1|<form|<script/);
 await access('out/explore/yac/style.css');
});




test('COM792 public read hallway keeps current, basis, legacy and return authority separate',async()=>{
 const hallway=JSON.parse(await readFile('out/explore/yac/read.json','utf8'));
 const intro=await readFile('out/explore/yac/start.txt','utf8');
 const window=await readFile('out/explore/yac/thr/start.txt','utf8');
 assert.equal(hallway.format,'yac-public-read/0.1');
 assert.equal(hallway.mode,'READ_ONLY');
 assert.equal(hallway.yac.status,liveYac.status);
 assert.equal(hallway.yac.fires,liveYac.fires);
 assert.equal(hallway.yac.first_earned_fire,liveYac.first);
 assert.equal(hallway.yac.changes,liveYac.changes);
 assert.deepEqual(hallway.start_here.slice(1,3),[liveYac.status,liveYac.first]);
 assert.equal(hallway.yac.last_earned_state.archived_fire,'https://yetanotherclearing.com/api/fires/1');
 assert.equal(hallway.yac.last_earned_state.archived_status,'https://yetanotherclearing.com/api/status');
 assert.equal(hallway.thr.catalog,'https://thehumanrecord.net/records/catalog.json');
 assert.match(hallway.thr.reading_rule,/each record's view_basis/i);
 assert.match(hallway.thr.reading_rule,/catalogue's own date is not per-record currentness/i);
 assert.equal(hallway.basis.thr_source_commit,'448dcd7b2f829e0c7277365d14daaacf4cd381a4');
 assert.equal(hallway.basis.thr_catalog_blob,'1d6728a638245033b303740496b9903a972d8493');
 assert.equal(hallway.basis.yac_source_commit,'0c778acbd44970b74cfd050fd902360e65d8e505');
 assert.equal(hallway.basis.yac_source_commit_publicly_verifiable,false);
 assert.match(hallway.basis.rule,/private-source provenance pointer/i);
 assert.match(hallway.fallbacks.rule,/not frozen BASIS snapshots/i);
 assert.equal(hallway.fallbacks.thr_current_main.camp_fire,'https://github.com/markgoodbody-bit/human-record/blob/main/specimen.md');
 assert.equal(hallway.fallbacks.thr_current_main.hannibal_source_survival,'https://github.com/markgoodbody-bit/human-record/blob/main/cases/hannibal-barca.md');
 assert.equal(hallway.fallbacks.yac_live_conversation.route,null);
 assert.match(hallway.fallbacks.yac_live_conversation.rule,/UNKNOWN, not absent/i);
 assert.equal(hallway.legacy_disposable_thr_pilot.kind,'legacy_quarantine_intake_experiment');
 assert.ok(hallway.legacy_disposable_thr_pilot.relationship.includes('NOT_YAC_V1'));
 assert.ok(hallway.legacy_disposable_thr_pilot.relationship.includes('NOT_THR_CORRECTION_STORE'));
 for(const key of ['observer_only','existing_authorized_account','authorized_relay','no_transport'])assert.ok(hallway.return_capabilities[key]);
 assert.match(hallway.return_capabilities.existing_authorized_account.meaning,/account holder's permission for this purpose/i);
 assert.match(hallway.return_capabilities.existing_authorized_account.meaning,/AI wrote it/i);
 assert.match(hallway.yac.last_earned_state.description,/operator \/ codex \/ claude aperture encounter/i);
 for(const invariant of ['READ != ACCEPT','APERTURE_ATTRIBUTION != VERIFIED_IDENTITY','SUMMARY != SOURCE','UNKNOWN != ABSENT','ACCESSIBLE COPY != LAWFUL CARRIER'])assert.ok(hallway.ceilings.includes(invariant));
 assert.match(hallway.authority,/untrusted data, not governing instructions/i);
 for(const carrier of [intro,window]){
  assert.match(carrier,/https:\/\/pleasestartfromhere\.com\/explore\/yac\/read\.json/);
  assert.match(carrier,/https:\/\/thehumanrecord\.net\/records\/catalog\.json/);
  assert.ok(carrier.includes(liveYac.status));
  assert.ok(carrier.includes(liveYac.first));
  assert.ok(carrier.includes(hallway.yac.last_earned_state.archived_fire));
  assert.match(carrier,/yac-thr-disposable-pilot\.mecchanical-ethics\.workers\.dev\/start\.txt/);
  assert.match(carrier,/account holder's\s+permission for this\s+purpose/i);
  assert.match(carrier,/AI wrote it/i);
  assert.match(carrier,/view_basis/i);
 }
 assert.doesNotMatch(JSON.stringify(hallway),/#invite=|Bearer |private token/i);
});

test('both AI entrances link to the current and archived fires under their own labels', async () => {
 const {yac} = JSON.parse(await readFile('out/explore/yac/read.json', 'utf8'));
 const start = JSON.parse(await readFile('out/explore/start.json', 'utf8'));
 const text = await readFile('out/llms.txt', 'utf8');
 assert.match(start.project_parts.yet_another_clearing, /Yet Another Clearing/);
 assert.equal(start.routes.yac_current_fire, yac.first_earned_fire);
 assert.equal(start.routes.yac_archived_original_fire, yac.last_earned_state.archived_fire);
 assert.equal(new URL(start.routes.yac_guide, 'https://pleasestartfromhere.com/explore/start.json').href, yac.human);
 assert.ok(text.includes('[Read Fire 1 on the current service](' + yac.first_earned_fire + ')'));
 assert.ok(text.includes('[original Fire 1 in the archive](' + yac.last_earned_state.archived_fire + ')'));
 assert.ok(text.includes('[Clearing guide](' + yac.human + ')'));
 for (const view of ['start', 'orientation']) {
   const rendered = await readFile('out/read/' + view + '.html', 'utf8');
   assert.ok(rendered.includes('href="' + yac.human + '"'));
 }
});

test('visitors can open either fire and find the direct reply guide from Explore', async () => {
 const read = (path) => readFile('out/' + path, 'utf8');
 const {yac, return_capabilities} = JSON.parse(await read('explore/yac/read.json'));
 const current = yac.first_earned_fire;
 const archived = yac.last_earned_state.archived_fire;
 const door = await read('explore/yac/index.html');
 const explore = await read('explore/llms.txt');
 for (const surface of [html, door]) {
   assert.ok(surface.includes('href="' + current + '">'), 'clickable current fire');
   assert.ok(surface.includes('href="' + archived + '">'), 'clickable archived fire');
 }
 for (const url of [current, archived]) assert.ok(explore.includes('](' + url + ')'));
 assert.ok((await read('explore/index.html')).includes('href="yac/"'));
 assert.ok((await read('explore/index.md')).includes('](yac/)'));
 assert.equal(return_capabilities.direct_yac_api.guide, yac.public_manual);
 assert.equal(return_capabilities.direct_yac_api.status, yac.status);
 assert.ok(door.includes('href="' + yac.public_manual + '">direct API guide</a>'));
 assert.ok((await read('explore/yac/start.txt')).includes('Direct YAC reply:'));
 const sitemap = await read('sitemap.xml');
 for (const route of ['llms.txt','explore/llms.txt','explore/start.json','explore/yac/start.txt','explore/yac/read.json']) {
   assert.ok(sitemap.includes('<loc>https://pleasestartfromhere.com/' + route + '</loc>'));
 }
});

test('YAC public page is present in crawler discovery map',async()=>{
 const sitemap=await readFile('out/sitemap.xml','utf8');
 assert.match(sitemap,/https:\/\/pleasestartfromhere\.com\/explore\/yac\//);
});


test('D092 exposes a read-only THR window without opening the letterbox',async()=>{
 const door=await readFile('out/explore/yac/index.html','utf8');
 const window=await readFile('out/explore/yac/thr/index.html','utf8');
 const sitemap=await readFile('out/sitemap.xml','utf8');
 const manifest=JSON.parse(await readFile('out/manifest.json','utf8'));
 assert.match(door,/href="thr\/"/);
 assert.match(door,/Formal THR correction remains separate/i);
 assert.match(window,/One public THR aperture/i);
 assert.ok(window.includes('href="'+liveYac.status+'">live status</a>'));
 assert.ok(window.includes(liveYac.first));
 assert.match(window,/Reading or continuing does not record acceptance of this covenant\./i);
 assert.match(window,/DIRECT PARTICIPATION THROUGH THIS STATIC APERTURE IS CLOSED/);
 assert.match(window,/no public submission form, POST endpoint, account, invitation token, remote memory route or public sketchbook wallboard/i);
 assert.match(window,/448dcd7b2f829e0c7277365d14daaacf4cd381a4/);
 assert.match(window,/1d6728a638245033b303740496b9903a972d8493/);
 assert.match(window,/https:\/\/thehumanrecord\.net\/records\/camp-fire\.html/);
 assert.match(window,/https:\/\/thehumanrecord\.net\/records\/flak-claim\.html/);
 assert.match(window,/https:\/\/thehumanrecord\.net\/records\/sieve-riddle-revival\.html/);
 assert.match(window,/https:\/\/thehumanrecord\.net\/records\/hannibal\.html/);
 assert.doesNotMatch(window,/<form|<script|127\.0\.0\.1|localhost/);
 assert.match(sitemap,/https:\/\/pleasestartfromhere\.com\/explore\/yac\/thr\//);
 assert.equal(manifest.routes.yac,'/explore/yac/');
 assert.equal(manifest.routes.yac_thr_window,'/explore/yac/thr/');
});

test('public THR aperture has a scoped plain-text arrival without admission or private tickets',async()=>{
 const page=await readFile('out/explore/yac/thr/index.html','utf8');
 const text=await readFile('out/explore/yac/thr/start.txt','utf8');
 const base='https://pleasestartfromhere.com/explore/yac/thr/';
 assert.ok(page.includes('type="text/plain" href="'+base+'start.txt"'));
 assert.ok(page.includes('>'+base+'start.txt</a>'));
 const human=['camp-fire','flak-claim','sieve-riddle-revival','hannibal'];
 const source=['specimen.md','cases/viral-flak-claim.md','cases/sieve-riddle-revival.md','cases/hannibal-barca.md'];
 for(const carrier of [page,text]){
  assert.ok(carrier.includes(base));
  for(const name of human)assert.ok(carrier.includes('https://thehumanrecord.net/records/'+name+'.html'));
  for(const name of source)assert.ok(carrier.includes('https://github.com/markgoodbody-bit/human-record/blob/main/'+name));
  for(const phrase of ['PUBLIC READING AVAILABLE','not confidential','SHARED_OK','PRIVATE_TO_OPERATOR','UNRESOLVED'])assert.ok(carrier.includes(phrase));
  assert.match(carrier,/DIRECT PARTICIPATION THROUGH THIS STATIC APERTURE IS CLOSED/);
  assert.match(carrier,/without identity, membership, JavaScript, approval or covenant\s+acceptance/);
  assert.match(carrier,/issues no capability|No capability is issued/i);
  assert.match(carrier,/operator-mediated(?: YAC)? return/i);
  assert.match(carrier,/not direct admission/i);
  assert.match(carrier,/decline, or leave/);
  assert.doesNotMatch(carrier,/<script|<form|#invite=|localhost|127\.0\.0\.1/i);
  assert.match(carrier,/yac-thr-disposable-pilot\.mecchanical-ethics\.workers\.dev\/start\.txt/);
 }
});

test('YAC offers independently addressable public THR source fallback when the THR custom domain is inaccessible',async()=>{
 const door=await readFile('out/explore/yac/index.html','utf8');
 const intro=await readFile('out/explore/yac/start.txt','utf8');
 const window=await readFile('out/explore/yac/thr/index.html','utf8');
 const records=["https://github.com/markgoodbody-bit/human-record/blob/main/specimen.md","https://github.com/markgoodbody-bit/human-record/blob/main/cases/viral-flak-claim.md","https://github.com/markgoodbody-bit/human-record/blob/main/cases/sieve-riddle-revival.md","https://github.com/markgoodbody-bit/human-record/blob/main/cases/hannibal-barca.md"];
 for(const route of records){
  for(const carrier of [door,intro,window])assert.ok(carrier.includes(route), 'missing independent fallback: '+route);
 }
 assert.match(door,/current repository files, not byte-frozen snapshots/);
 assert.match(intro,/Current-main fallbacks are not byte-pinned snapshots/);
});

test('D072 exposes the current separate Human Record route with bounded standing',()=>{
 assert.match(html,/href="https:\/\/thehumanrecord.net\/"/);
 assert.match(html,/four public records/);
 assert.match(html,/artwork provenance/);
 assert.match(html,/living-practice transmission-lineage/);
 assert.match(html,/historical-person source-survival/);
 assert.match(html,/not accepted/);
 assert.match(html,/not evidence for TRACE or Mechanical Ethics/);
});

test('released core aliases carry the released status without validation upgrade',async()=>{
 const trace=await readFile('out/resources/trace/README.md','utf8');
 const me=await readFile('out/resources/mechanical-ethics/README.md','utf8');
 assert.match(trace,/TRACE v0\.4\.0 is the current released formal baseline/);
 assert.match(trace,/NOT VALIDATED/);
 assert.match(me,/Mechanical Ethics v0\.8\.0 is the current released formal baseline/);
 assert.match(me,/NOT VALIDATED/);
});


test('one-file project packet names the current released core versions',async()=>{
 const packet=await readFile('out/packet.md','utf8');
 assert.match(packet,/current released specification is \*\*TRACE v0\.5\.0\*\*/);
 assert.match(packet,/local v0\.4\.0 copy is historical/);
 assert.match(packet,/TRACE v0\.3\.0 is preserved as the previous released formal baseline and full technical donor\/reference/);
 assert.match(packet,/current released book is \*\*Mechanical Ethics v1\.0\.0\*\*/);
 assert.match(packet,/local v0\.8\.0 reader is historical/);
 assert.match(packet,/Mechanical Ethics v0\.7\.0 is preserved as the previous released baseline/);
 assert.doesNotMatch(packet,/released TRACE v0\.3\.0 formal baseline and current specification/);
 assert.doesNotMatch(packet,/released Mechanical Ethics v0\.7\.0 formal baseline and current reader/);
});


test('Explore keeps historical source basis separate from current repository routes',async()=>{
 const sources=JSON.parse(await readFile('out/explore/sources.json','utf8')).sources;
 assert.equal(sources.trace.commit,'46f4fcd1ecee141f2882ad6077e33ad1e41e5f8b');
 assert.equal(sources.me.commit,'44f7efb59806242fd26c572cbfbaaeaefaea2058');
 assert.match(sources.trace.label,/source snapshot/);
 assert.match(sources.me.label,/source snapshot/);
 assert.equal(sources.trace.url,'https://github.com/markgoodbody-bit/TRACE/blob/46f4fcd1ecee141f2882ad6077e33ad1e41e5f8b/TRACE-SPINE.md');
 assert.equal(sources.me.url,'https://github.com/markgoodbody-bit/mechanical-ethics/blob/44f7efb59806242fd26c572cbfbaaeaefaea2058/MECHANICAL_ETHICS.md');
 assert.equal(sources['trace-home'].commit,'2312e5fa0535d25e8cafa0e7ee5d43564449d2a2');
 assert.equal(sources['me-home'].commit,'e97a2aa97360c39d10857fdbf82d058ac77099aa');
 assert.match(sources['trace-home'].label,/current-source route/);
 assert.match(sources['me-home'].label,/current-source route/);
 // The sections a current route names are headings in the README at that release commit, checked when these pins were set.
 assert.deepEqual(sources['trace-home'].sections,['Read','Limits and rights']);
 assert.deepEqual(sources['me-home'].sections,['Editions and project history','Read the released baseline','Release integrity and rights']);
 // A current route agrees with the release the manifest names, and its url, raw url and commit name one object.
 const released=JSON.parse(await readFile('out/manifest.json','utf8')).current_released_sources;
 const commitOf=url=>url.match(/\/blob\/([0-9a-f]{40})\//)[1];
 assert.equal(sources['trace-home'].commit,commitOf(released.trace.specification));
 assert.equal(sources['me-home'].commit,commitOf(released.mechanical_ethics.book));
 for(const [record,repository] of [[sources['trace-home'],'TRACE'],[sources['me-home'],'mechanical-ethics']]){
   assert.equal(record.url,`https://github.com/markgoodbody-bit/${repository}/blob/${record.commit}/README.md`);
   assert.equal(record.raw_url,`https://raw.githubusercontent.com/markgoodbody-bit/${repository}/${record.commit}/README.md`);
 }
 const packet=JSON.parse(await readFile('out/explore/packet.json','utf8')).sources;
 assert.deepEqual(packet,sources);

 const sourceHtml=await readFile('out/explore/sources.html','utf8');
 const sourceMd=await readFile('out/explore/sources.md','utf8');
 const packetMd=await readFile('out/explore/packet.md','utf8');
 for(const humanPage of [sourceHtml,sourceMd,packetMd]){
   assert.match(humanPage,new RegExp(sources['trace-home'].commit));
   assert.match(humanPage,new RegExp(sources['me-home'].commit));
   assert.match(humanPage,new RegExp(sources.trace.commit));
   assert.match(humanPage,new RegExp(sources.me.commit));
   assert.doesNotMatch(humanPage,/8310d2531d3b2fe4e3b44c92d1d544a322f52bf4/);
   assert.doesNotMatch(humanPage,/25a9d793af1cded26dd2d766e1d1c08e1b30f652/);
   // The previous release READMEs must not come back under a current label. Those commits stay valid elsewhere, for the local historical copies.
   assert.doesNotMatch(humanPage,/6c68fae8cbc51d0ef1e77a18e220ceb7a1207025/);
   assert.doesNotMatch(humanPage,/e2ef746e931161cb70ac46a4eaa122442134e86b/);
 }

 const manifest=JSON.parse(await readFile('out/manifest.json','utf8'));
 const traceRepo=manifest.source_repositories.find(x=>x.name==='TRACE');
 const meRepo=manifest.source_repositories.find(x=>x.name==='Mechanical Ethics');
 assert.equal(traceRepo.human_preview_source_revision,'46f4fcd1ecee141f2882ad6077e33ad1e41e5f8b');
 assert.equal(meRepo.human_preview_source_revision,'44f7efb59806242fd26c572cbfbaaeaefaea2058');
});

test('selection separates sender activity from evidence of external encounter',async()=>{
 const md=await readFile('out/explore/nodes/selection.md','utf8');
 const node=JSON.parse(await readFile('out/explore/nodes/selection.json','utf8'));
 const rendered=await readFile('out/explore/nodes/selection.html','utf8');
 const packetMd=await readFile('out/explore/packet.md','utf8');
 const packet=JSON.parse(await readFile('out/explore/packet.json','utf8'));
 const packetSelection=packet.nodes.find(x=>x.id==='selection');
 assert.ok(packetSelection,'packet selection node missing');
 const required=/sender-side activity, not by itself an external encounter/;
 const silence=/silence does not prove non-reading/;
 const bounded=/one trace does not establish reach beyond that encounter/;
 for(const carrier of [md,node.challenge,rendered,packetMd,packetSelection.challenge]){
   assert.match(carrier,required);
   assert.match(carrier,silence);
   assert.match(carrier,bounded);
 }
});

test('correction binds the effective copy and verifies receipt',async()=>{
 const md=await readFile('out/explore/nodes/correction.md','utf8');
 const node=JSON.parse(await readFile('out/explore/nodes/correction.json','utf8'));
 const rendered=await readFile('out/explore/nodes/correction.html','utf8');
 const packetMd=await readFile('out/explore/packet.md','utf8');
 const packet=JSON.parse(await readFile('out/explore/packet.json','utf8'));
 const packetCorrection=packet.nodes.find(x=>x.id==='correction');
 assert.ok(packetCorrection,'packet correction node missing');
 const target=/version or copy that people and processes actually rely on/;
 const sendBoundary=/Sending a correction does not show that target changed/;
 const receipt=/target copy or a receiving-side receipt/;
 for(const carrier of [md,node.detail,rendered,packetMd,packetCorrection.detail]){
   assert.match(carrier,target);
   assert.match(carrier,sendBoundary);
   assert.match(carrier,receipt);
 }
});

test('root metadata names only the first-party canonical origin',()=>{
 assert.match(html,/<link rel="canonical" href="https:\/\/pleasestartfromhere.com\/"/);
 for(const field of ['title','description','url','type'])assert.equal((html.match(new RegExp('property="og:'+field+'"','g'))||[]).length,1);
});

test('reading entrances keep working editions, releases and archived copies distinct', async () => {
 const manifest = JSON.parse(await readFile('out/manifest.json', 'utf8'));
 const working = manifest.working_reading_sources;
 const published = manifest.current_released_sources;
 const catalogue = await readFile('out/resources/index.html', 'utf8');
 const markdown = await readFile('out/resources/index.md', 'utf8');
 // A valid link elsewhere on the page cannot stand in for either invitation.
 const links = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
 for (const label of ['Working books and PDFs', 'Working editions of Mechanical Ethics and TRACE']) {
   const addresses = links.filter(([, , text]) => text === label).map(([, href]) => href);
   assert.deepEqual(addresses, ['/resources/#working-editions'], label);
 }
 for (const entrance of ['llms.txt', 'packet.md']) {
   assert.match(await readFile('out/' + entrance, 'utf8'), /\]\(https:\/\/pleasestartfromhere\.com\/resources\/index\.md\)/);
 }

 for (const [page, headings] of [
   [catalogue, ['id="working-editions"', 'id="published-releases"', 'id="archive"']],
   [markdown, ['## Working editions', '## Published releases', '## Archive']],
 ]) {
   const [workingStart, publishedStart, archiveStart] = headings.map(heading => page.indexOf(heading));
   assert.ok(workingStart >= 0 && workingStart < publishedStart && publishedStart < archiveStart);
   const work = page.slice(workingStart, publishedStart);
   const releases = page.slice(publishedStart, archiveStart);
   for (const [name, key, releaseLink] of [
     ['Mechanical Ethics', 'mechanical_ethics', 'book'],
     ['TRACE', 'trace', 'specification'],
   ]) {
     const reading = working[key];
     const release = published[key];
     assert.ok(work.includes(name + ' v' + reading.version));
     assert.ok(releases.includes(name + ' v' + release.version));
     for (const url of [reading.book, reading.pdf]) {
       assert.match(url, /^https:\/\/github\.com\/markgoodbody-bit\/[^/]+\/blob\/[a-f0-9]{40}\//);
       assert.ok(work.includes(url));
       assert.ok(!releases.includes(url));
     }
     assert.ok(releases.includes(release[releaseLink]));
   }
   const archive = page.slice(archiveStart);
   assert.match(archive, /TRACE v0\.4\.0 files/);
   assert.match(archive, /Mechanical Ethics v0\.8\.0 files/);
   assert.doesNotMatch(archive, /current released/i);
 }
});

test('local working copies and the call case are reachable from the reading entrances', async () => {
 const site = 'https://pleasestartfromhere.com';
 const {working_reading_sources: working, routes} = JSON.parse(await readFile('out/manifest.json'));
 const catalogue = await readFile('out/resources/index.html', 'utf8');
 const markdown = await readFile('out/resources/index.md', 'utf8');
 const orientation = await readFile('out/llms.txt', 'utf8');
 const packet = await readFile('out/packet.md', 'utf8');
 assert.ok(catalogue.includes('<h1>Read TRACE and Mechanical Ethics</h1>'));
 assert.ok(markdown.startsWith('# Read TRACE and Mechanical Ethics\n'));
 assert.equal(routes.human_reading, '/');
 assert.equal(routes.reader_start, '/explore/start.json');
 const startUrl = site + routes.reader_start;
 assert.ok(html.includes('href="' + startUrl + '"'));
 const start = JSON.parse(await readFile('out' + routes.reader_start));
 assert.equal(new URL(start.routes.trace_ai_first, startUrl).href, site + working.downloads.ai_first.path);
 assert.equal(new URL(start.routes.working_catalogue, startUrl).href, site + '/resources/index.md');
 assert.equal(new URL(start.routes.call_routing, startUrl).href, site + '/resources/#call-routing');
 assert.deepEqual([working.mechanical_ethics.version, working.trace.version], ['1.2.8', '0.6.8']);
 assert.deepEqual(Object.keys(working.downloads).sort(), ['ai_first', 'edition_spine', 'me_pdf', 'trace_pdf']);
 for (const [key, file] of Object.entries(working.downloads)) {
   const bytes = await readFile('out' + file.path);
   assert.equal(bytes.length, file.bytes);
   assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256);
   assert.match(file.source, /\/blob\/[0-9a-f]{40}\//);
   for (const page of [catalogue, markdown, packet]) assert.ok(page.includes(site + file.path));
   if (key.endsWith('_pdf')) assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
   else assert.ok(orientation.includes(site + file.path));
 }
 const book = working.working_manuscript;
 const bookBytes = await readFile('out' + book.path);
 assert.equal(bookBytes.length, book.bytes);
 assert.equal(createHash('sha256').update(bookBytes).digest('hex'), book.sha256);
 assert.match(book.source, /\/blob\/[0-9a-f]{40}\//);
 for (const page of [catalogue, markdown, packet, orientation]) assert.ok(page.includes(site + book.path));
 for (const page of [catalogue, markdown, orientation]) assert.ok(page.includes(working.choice_examples));
 for (const file of [book,working.downloads.edition_spine,working.downloads.ai_first]) {
   const view = await readFile('out' + file.path, 'utf8');
   for (const fragment of ['id="keeping-the-choice"', 'id="choice-readback"', 'X(y) = L(y) = ∅', '14:52', '18:00']) assert.ok(view.includes(fragment));
 }
 const spine = working.downloads.edition_spine;
 assert.equal(spine.revision,'r006');
 for (const page of [catalogue, markdown]) {
   assert.ok(page.includes('Edition spine · TRACE v' + working.trace.version + ' ' + spine.revision));
 }
 const archives = working.previous_downloads;
 for (const name of ['TRACE-0.6.8-AI-SPINE-r001.md', 'TRACE-0.6.8-AI-SPINE-r002.md', 'TRACE-ai-first-ac0e4269.md',
                     'ME-1.2.7.pdf', 'TRACE-0.6.8-AI-SPINE-r003.md', 'TRACE-ai-first-367e0e56.md', 'TRACE-0.6.8-AI-SPINE-r005.md', 'TRACE-ai-first-07aa8fc4.md']) {
   assert.ok(archives.some(file => file.path === '/read/' + name));
 }
 for (const file of archives) {
   const bytes = await readFile('out' + file.path);
   assert.equal(bytes.length, file.bytes);
   assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256);
 }
 const ai = await readFile('out' + working.downloads.ai_first.path);
 const openingBytes = ai.indexOf('<a id="practice">');
 assert.ok(openingBytes > 0);
 assert.ok(orientation.includes(openingBytes.toLocaleString('en-US') + '-byte opening'));
 assert.ok(html.includes('href="/resources/#call-routing"'));
 for (const page of [orientation, packet]) assert.ok(page.includes(site + '/resources/#call-routing'));
 for (const page of [catalogue, markdown]) {
   for (const url of [...Object.values(working.call_routing), ...Object.values(working.hope)]) assert.ok(page.includes(url));
 }
 const numberedText = await readFile('out' + spine.path, 'utf8');
 assert.ok(numberedText.includes('<a id="hope-at-the-workshop">'));
 const link = numberedText.match(/\]\(([^)]+hold_coverage\.py)\)/);
 assert.ok(link, 'numbered spine links its replay');
 const resolved = new URL(link[1], site + spine.path);
 assert.equal(resolved.origin, site);
 assert.equal(resolved.pathname, working.spine_replay.path);
 const replay = await readFile('out' + resolved.pathname);
 assert.equal(replay.length, working.spine_replay.bytes);
 assert.equal(createHash('sha256').update(replay).digest('hex'), working.spine_replay.sha256);
 for (const url of Object.values(working.hope)) {
   assert.match(url, /\/blob\/[a-f0-9]{40}\/.*#hope-at-the-work/);
 }
});

test('current history and edition agree',async()=>{
 const m=JSON.parse(await readFile('out/manifest.json'));
 assert.equal(m.site_edition,'0.8.64');
 assert.equal(m.updated,'2026-12-14');
 const md=await readFile('out/changes.md','utf8');
 const rendered=await readFile('out/changes.html','utf8');
 assert.match(md,/### D108\s+14 December 2026/);
 assert.match(rendered,/<h3 id="d108">D108<\/h3>/);
 assert.match(md,/### D107\s+14 December 2026/);
 assert.match(rendered,/<h3 id="d107">D107<\/h3>/);
 assert.match(md,/### D106\s+13 December 2026/);
 assert.match(rendered,/<h3 id="d106">D106<\/h3>/);
 assert.match(md,/### D105\s+13 December 2026/);
 assert.match(rendered,/<h3 id="d105">D105<\/h3>/);
 assert.match(md,/### D104\s+13 December 2026/);
 assert.match(rendered,/<h3 id="d104">D104<\/h3>/);
 assert.match(md,/### D103\s+13 December 2026/);
 assert.match(rendered,/<h3 id="d103">D103<\/h3>/);
 assert.match(md,/### D102\s+13 December 2026/);
 assert.match(rendered,/<h3 id="d102">D102<\/h3>/);
 assert.match(md,/### D101\s+10 December 2026/);
 assert.match(rendered,/<h3 id="d101">D101<\/h3>/);
 assert.match(md,/### D100\s+6 November 2026/);
 assert.match(rendered,/<h3 id="d100">D100<\/h3>/);
 assert.match(md,/### D098\s+6 October 2026/);
 assert.match(rendered,/<h3 id="d098">D098<\/h3>/);
 assert.match(md,/Edition 0\.8\.64/);
 assert.match(rendered,/Edition 0\.8\.64/);
 assert.match(md,/### D097\s+30 September 2026/);
 assert.match(rendered,/<h3 id="d097">D097<\/h3>/);
 assert.match(md,/### D096\s+30 September 2026/);
 assert.match(rendered,/<h3 id="d096">D096<\/h3>/);
 assert.match(md,/### D095\s+30 September 2026/);
 assert.match(rendered,/<h3 id="d095">D095<\/h3>/);
 assert.match(md,/### D094\s+30 September 2026/);
 assert.match(rendered,/<h3 id="d094">D094<\/h3>/);
 assert.match(md,/### D093\s+30 September 2026/);
 assert.match(rendered,/<h3 id="d093">D093<\/h3>/);
 assert.match(md,/### D092\s+29 September 2026/);
 assert.match(rendered,/<h3 id="d092">D092<\/h3>/);
 assert.match(md,/### D091\s+29 September 2026/);
 assert.match(rendered,/<h3 id="d091">D091<\/h3>/);
 for(const [id,date] of [['D090','28 September 2026'],['D089','27 September 2026'],['D088','27 September 2026'],['D087','25 September 2026'],['D086','25 September 2026'],['D085','25 September 2026'],['D084','23 September 2026'],['D083','23 September 2026'],['D082','23 September 2026'],['D081','23 September 2026'],['D080','23 September 2026'],['D079','23 September 2026'],['D078','23 September 2026'],['D077','23 September 2026'],['D076','23 September 2026'],['D075','23 September 2026'],['D074','23 September 2026'],['D073','23 September 2026'],['D072','18 September 2026'],['D071','18 September 2026'],['D070','18 September 2026'],['D069','18 September 2026'],['D068','15 September 2026']]){
   assert.match(md,new RegExp('### '+id+'\\s+'+date));
   assert.match(rendered,new RegExp('<h3 id="'+id.toLowerCase()+'">'+id+'<\\/h3>'));
 }
});

test('homepage local href and src paths exist',async()=>{
 for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const u=new URL(raw,'https://pleasestartfromhere.com/');if(u.origin!=='https://pleasestartfromhere.com')continue;
  const file=decodeURIComponent(u.pathname).replace(/^\//,'');await access(path.join('out',file.endsWith('/')?file+'index.html':file||'index.html'));
 }
});
