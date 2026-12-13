import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,writeFile,access,rm,readdir} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {execFileSync} from "node:child_process";
const root=resolve(import.meta.dirname,".."),script=join(root,"scripts/build-public-catalog.mjs");
const sectors=Array.from({length:18},(_,i)=>"SC"+String(i+1).padStart(2,"0"));
const services=["predictive-models","optimization","automation-ai","modelling-scenarios","simulations","bi-reporting","custom-apps"];
const present=async p=>{try{await access(p);return true;}catch{return false;}};
async function run(t,publicSectors,publicServices){
 const d=await mkdtemp(join(tmpdir(),"sc-release-"));t.after(()=>rm(d,{recursive:true,force:true}));
 const m=join(d,"manifest.json"),out=join(d,"public-catalog-build");
 await writeFile(m,JSON.stringify({publicSectors,publicServices}));
 execFileSync(process.execPath,[script,out,m],{cwd:root,stdio:"pipe"});
 const manifest=JSON.parse(await readFile(join(out,"industry-lab/releases.json"),"utf8"));
 assert.deepEqual(manifest.publicSectors,sectors.filter(id=>publicSectors.includes(id)));
 assert.deepEqual(manifest.publicServices,services.filter(id=>publicServices.includes(id)));
 for(const id of sectors)for(const file of ["index.html","overview/index.html","try/index.html"])
  assert.equal(await present(join(out,"industry-lab",id.toLowerCase(),file)),publicSectors.includes(id),id+" "+file);
 for(const id of services)assert.equal(await present(join(out,id,"index.html")),publicServices.includes(id),id);
 assert.equal(await present(join(out,"industry-lab/experience.html")),false);
 assert.equal(await present(join(out,"shared/service-experience.html")),false);
 return out;
}
test("zero release remains locked",async t=>{const out=await run(t,[],[]);assert.equal(await present(join(out,"industry-lab/models.js")),false);});
test("logistics is an identical three-layer commercial experience; pharma inaccessible",async t=>{
 const out=await run(t,["SC01"],[]);
 for(const p of ["industry-lab/sc01/index.html","industry-lab/sc01/overview/index.html","industry-lab/sc01/try/index.html","industry-lab/sc01/logistics.js","industry-lab/sc01/try/presentation-lab.js","industry-lab/journey.js","shared/deep-commercial.js"])
 assert.deepEqual(await readFile(join(out,p)),await readFile(join(root,p)),p);
 assert.equal(await present(join(out,"industry-lab/sc05")),false);
 const nav=await readFile(join(out,"industry-lab/commercial-navigation.js"),"utf8");
 assert.match(nav,/published=new Set\(\["SC01"\]\)/);
});
test("multiple sectors and services: deep experience kept, direct URL overrides disabled",async t=>{
 const out=await run(t,["SC01","SC02"],["optimization"]);
 const exp=await readFile(join(out,"industry-lab/experience.js"),"utf8");
 assert.match(exp,/const requested=\(document.body.dataset.initialSector\|\|""\)/);
 assert.doesNotMatch(exp,/const requested=.*query.get/);
 const html=await readFile(join(out,"industry-lab/services/index.html"),"utf8");
 assert.match(html,/public-service-entry\.js/);assert.doesNotMatch(html,/data-audience="public"/);
 const entry=await readFile(join(out,"industry-lab/services/public-service-entry.js"),"utf8");
 assert.match(entry,/allowed=\["optimization"\]/);assert.match(entry,/ids.length===1/);
 assert.deepEqual(await readFile(join(out,"optimization/index.html")),await readFile(join(root,"optimization/index.html")));
});
test("each individual service and all sectors are packageable",async t=>{for(const id of services)await run(t,[],[id]);for(const id of sectors)await run(t,[id],[]);await run(t,sectors,services);});
test("invalid or duplicate releases fail before output",async t=>{
 const d=await mkdtemp(join(tmpdir(),"sc-release-"));t.after(()=>rm(d,{recursive:true,force:true}));
 const m=join(d,"m.json"),out=join(d,"public-catalog-build");
 for(const v of [{publicSectors:["../SC05"],publicServices:[]},{publicSectors:["SC01","SC01"],publicServices:[]},{publicSectors:[],publicServices:["all"]}]){
 await writeFile(m,JSON.stringify(v));assert.throws(()=>execFileSync(process.execPath,[script,out,m],{stdio:"pipe"}));assert.equal(await present(out),false);
 }
});
