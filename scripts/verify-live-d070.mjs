import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {readingFiles} from './resources.mjs';

const origin=(process.env.PSFH_LIVE_ORIGIN || 'https://pleasestartfromhere.com').replace(/\/$/,'');
const inventoryPath=process.argv[2] || 'out/resources/inventory.json';
const attempts=Number(process.env.PSFH_VERIFY_ATTEMPTS || 12);
const delayMs=Number(process.env.PSFH_VERIFY_DELAY_MS || 5000);

const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const inventory=JSON.parse(await readFile(inventoryPath,'utf8'));

const targets=[];
for(const project of inventory.projects || []){
  for(const file of project.files || []){
    for(const field of ['current','snapshot']){
      if(!file[field]) continue;
      const expected = field === 'snapshot' && file.snapshot_identity
        ? file.snapshot_identity.sha256
        : file.sha256;
      if (!expected) continue;
      targets.push({
        label:`${project.id}:${file.path}:${field}`,
        path:file[field],
        expected
      });
    }
  }
}

// Take expectations from the reviewed build. A stale host can serve a
// self-consistent older manifest and an older set of reading copies.
const manifest=await readFile('out/manifest.json');
const reading=readingFiles(JSON.parse(manifest).working_reading_sources);
for(const file of reading){
  targets.push({label:'reading:'+file.path,path:file.path,expected:file.sha256,size:file.bytes});
}
targets.push({label:'public:/manifest.json',path:'/manifest.json',expected:sha256(manifest)});
// A current catalogue can still sit behind a stale homepage or JSON entrance.
for(const path of [
  '/', '/explore/start.json', '/resources/', '/resources/index.md',
  '/resources/inventory.json', '/llms.txt', '/packet.md', '/changes.md',
]){
  const local=await readFile('out'+path+(path.endsWith('/') ? 'index.html' : ''));
  targets.push({label:'public:'+path,path,expected:sha256(local)});
}

let lastErrors=[];
for(let attempt=1; attempt<=attempts; attempt++){
  const errors=[];
  for(const target of targets){
    try{
      const response=await fetch(origin+target.path,{
        cache:'no-store',
        redirect:'manual',
        signal:AbortSignal.timeout(15000),
        headers:{'cache-control':'no-cache','pragma':'no-cache'}
      });
      if(response.status!==200){
        errors.push(`${target.label}: HTTP ${response.status}`);
        await response.body?.cancel();
        continue;
      }
      const bytes=Buffer.from(await response.arrayBuffer());
      const actual=sha256(bytes);
      if(target.size!==undefined && bytes.length!==target.size){
        errors.push(`${target.label}: bytes ${bytes.length} != ${target.size}`);
      }else if(actual!==target.expected){
        errors.push(`${target.label}: sha256 ${actual} != ${target.expected}`);
      }
    }catch(error){
      errors.push(`${target.label}: ${error?.message || String(error)}`);
    }
  }
  if(errors.length===0){
    console.log(`LIVE_PSFH_D070_VERIFIED targets=${targets.length} attempt=${attempt} reading_files=${reading.length}`);
    process.exit(0);
  }
  lastErrors=errors;
  console.error(`live verification attempt ${attempt}/${attempts} failed (${errors.length} target(s))`);
  if(attempt<attempts) await sleep(delayMs);
}

console.error('LIVE_PSFH_D070_VERIFY_FAILED');
for(const error of lastErrors) console.error(error);
process.exit(1);
