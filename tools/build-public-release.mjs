#!/usr/bin/env node
// Assemble ONLY the public artifact. Never deploy the commercial checkout.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args=process.argv.slice(2);
const arg=(name,fallback)=>{const i=args.indexOf(name);return i<0?fallback:args[i+1];};
const manifestPath=path.resolve(arg('--manifest',path.join(root,'industry-lab/releases.json')));
assert(args.includes('--out'),'Specify an empty output directory with --out.');
const out=path.resolve(arg('--out',''));
const source=arg('--source',null)?path.resolve(arg('--source')):null;
assert(out!==root&&!out.startsWith(root+path.sep)&&!root.startsWith(out+path.sep),'Output must be outside the public source checkout.');
if(source)assert(out!==source&&!out.startsWith(source+path.sep)&&!source.startsWith(out+path.sep),'Output must not overlap commercial source.');
const manifest=JSON.parse(await fs.readFile(manifestPath,'utf8'));
assert(Array.isArray(manifest.publicSectors),'Explicit publicSectors required.');
const allowed=[...new Set(manifest.publicSectors)];
assert(allowed.length===manifest.publicSectors.length&&allowed.every(x=>typeof x==='string'&&/^SC(0[1-9]|1[0-8])$/.test(x)),'Invalid or duplicate sector.');
if(allowed.length)assert(source,'Commercial source checkout required for an opening.');
await fs.mkdir(out,{recursive:true});
assert((await fs.readdir(out)).length===0,'Refusing to overwrite an existing output directory.');
const shell=['index.html','vercel.json','industry-lab/index.html','industry-lab/app.js','industry-lab/app.css','industry-lab/executive-index.css','industry-lab/language.css','industry-lab/editorial-layout.js','industry-lab/sector-copy.js','industry-lab/language.js','industry-lab/demo-analytics.js','industry-lab/services/index.html','shared/applied-cases.js','shared/service-journey.js','shared/service-journey-catalog.js','shared/service-journey-models.js','shared/service-journey.css','shared/service-experience.html','shared/portfolio-engine.js','shared/optimization-engine.js','predictive-models/studio-engine.js','optimization/model.js'];
async function copy(src,rel){
  const dest=path.resolve(out,rel);
  assert(dest.startsWith(out+path.sep),'Path escapes output: '+rel);
  const stat=await fs.lstat(src);assert(stat.isFile()&&!stat.isSymbolicLink(),'Not a regular file: '+src);
  await fs.mkdir(path.dirname(dest),{recursive:true});await fs.copyFile(src,dest);
}
for(const rel of shell)await copy(path.join(root,rel),rel);
const lab=path.join(out,'industry-lab');
await fs.writeFile(path.join(lab,'releases.json'),JSON.stringify({publicSectors:allowed,publicServices:manifest.publicServices||[],mode:'public',version:2})+'\n');
const permitted=/\.(?:html|css|js|mjs|json|svg|png|jpe?g|webp|woff2?|ico)$/i;
const excluded=/(?:^|[.\/_-])(?:test|tests|spec|qa|browser_qa|journey-browser-qa)(?:[.\/_-]|$)/i;
async function copySector(dir,rel){
  for(const entry of await fs.readdir(dir,{withFileTypes:true})){
    if(entry.isSymbolicLink())throw Error('Symlink forbidden: '+entry.name);
    if(entry.name.startsWith('.')||excluded.test(entry.name))continue;
    const dest=path.join(rel,entry.name);
    if(entry.isDirectory())await copySector(path.join(dir,entry.name),dest);
    else if(entry.isFile()&&permitted.test(entry.name))await copy(path.join(dir,entry.name),dest);
  }
}
if(allowed.length){
  const from=path.join(source,'industry-lab');
  // Shared JS remains public code; never copy root demo HTML entry points or closed sector directories.
  for(const entry of await fs.readdir(from,{withFileTypes:true})){
    const rel='industry-lab/'+entry.name;
    if(entry.isSymbolicLink())throw Error('Symlink forbidden: '+entry.name);
    if(!entry.isFile()||entry.name.startsWith('.')||excluded.test(entry.name)||shell.includes(rel)||entry.name==='releases.json'||entry.name.endsWith('.html')||!permitted.test(entry.name))continue;
    await copy(path.join(from,entry.name),rel);
  }
  for(const code of allowed){
    const rel='industry-lab/'+code.toLowerCase();
    await copySector(path.join(source,rel),rel);
    for(const entry of ['index.html','overview/index.html','try/index.html'])await fs.access(path.join(out,rel,entry));
  }
  const exp=path.join(lab,'experience.js');
  const js=await fs.readFile(exp,'utf8');
  const old='const requested=(query.get("sector")||query.get("industry")||document.body.dataset.initialSector||"SC01").toUpperCase();';
  assert(js.includes(old),'Review changed sector selector before releasing.');
  await fs.writeFile(exp,js.replace(old,'const requested=String(document.body.dataset.initialSector||"").toUpperCase();\nif(!'+JSON.stringify(allowed)+'.includes(requested))throw new Error("Sector not released");'));
  const catalogue=path.join(lab,'catalog.js');
  await fs.appendFile(catalogue,'\n// Public release guard: only published sectors are selectable.\nINDUSTRY_CATALOG.sectors=INDUSTRY_CATALOG.sectors.filter(s=>'+JSON.stringify(allowed)+'.includes(s.code));\n');
}
const entries=await fs.readdir(lab,{withFileTypes:true});
assert.deepEqual(entries.filter(x=>x.isDirectory()&&/^sc\d{2}$/i.test(x.name)).map(x=>x.name.toUpperCase()).sort(),allowed.slice().sort());
const publicJs=await fs.readFile(path.join(lab,'app.js'),'utf8');
assert(publicJs.includes('const onPublicPages=true;')&&publicJs.includes('let publicSectors=new Set();'),'Public shell must fail closed.');
console.log(JSON.stringify({output:out,publicSectors:allowed,locked:18-allowed.length},null,2));
