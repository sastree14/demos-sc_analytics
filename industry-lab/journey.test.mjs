import assert from "node:assert/strict";
import {metricChanges,scenarioStory} from "./journey-story.js";
import {towerEconomics,inputOrigin} from "./journey-provenance.js";
import {fullTower} from "./tower-economics.js";
import {modelMechanism} from "./journey-assumptions.js";
import {caseEconomics} from "./case-economics.js";
import {MODELS,calculate,defaultInputs} from "./models.js";
import {INDUSTRY_CATALOG} from "./catalog.js";
import {EXTRA_CASES} from "./sector-expanded.js";
import {LOG_ROUTES,LOG_CASES,LOG_MODELS,direction} from "./journey-impact.js";
assert.equal(INDUSTRY_CATALOG.sectors.length,18);
assert.equal(LOG_ROUTES.length,16);
assert.equal(new Set(LOG_ROUTES).size,16);
for(const s of INDUSTRY_CATALOG.sectors){
 const cases=[...s.pain_points,...(s.code==="SC01"?LOG_CASES:EXTRA_CASES[s.code])];
 assert.equal(cases.length,16,s.code);
 assert.equal(new Set(cases.map(p=>p.id)).size,cases.length,s.code);
}
for(const [key,d] of Object.entries(LOG_MODELS)){
 const [a,b]=d.inputs;
 const initial=d.run(a.value,b.value);
 assert.ok(initial.every(x=>Number.isFinite(x.value)),key);
 assert.ok([d.run(a.min,b.value),d.run(a.max,b.value),d.run(a.value,b.min),d.run(a.value,b.max)].some(r=>r.some((m,i)=>Math.abs(m.value-initial[i].value)>.001)),key);
}
assert.equal(direction("cost"),-1);
assert.equal(direction("profit"),1);
assert.equal(direction("delta"),0);
console.log("18 sectors, 288 unique routes within sectors; synthetic logistics models and polarity checks passed");

const sample=LOG_MODELS.journeyLog0,base={a:45,b:6,c:45},scenario={a:45,b:5,c:60},calc=v=>({metrics:sample.run(v.a,v.b,v.c)});
const changes=metricChanges(sample.inputs,base,scenario,calc(base),calc(scenario),calc);
assert.equal(changes.length,2);
assert.equal(changes.reduce((n,x)=>n+x.after[1].value-x.before[1].value,0),calc(scenario).metrics[1].value-calc(base).metrics[1].value);
assert.ok(scenarioStory("journeyLog0","es","").includes("seis horas"));

assert.deepEqual(towerEconomics(45,6,45),{capacity:36,covered:36,pending:9,exposure:405});
assert.deepEqual(towerEconomics(45,6,100),{capacity:36,covered:36,pending:9,exposure:900});
assert.equal(towerEconomics(45,8,45).exposure,0);
assert.ok(inputOrigin("journeyLog0",sample.inputs[2],"es").includes("valoración"));

assert.ok(Math.abs(fullTower(45,6,45,80,25).total-909)<1e-8);
assert.ok(Math.abs(fullTower(45,8,45,80,25).total-635)<1e-8);
assert.equal(fullTower(45,6,45,0,25).total,2205);

assert.ok(modelMechanism("sc02Advanced8","es","","").includes("500"));
for(let i=0;i<10;i++)for(const lang of ["es","ca","en"]){assert.ok(modelMechanism("sc02Advanced"+i,lang,"",""));assert.ok(modelMechanism("journeyLog"+i,lang,"",""));}

let mechanisms=0;
for(const s of INDUSTRY_CATALOG.sectors){
 for(const p of [...s.pain_points,...(s.code==="SC01"?LOG_CASES:EXTRA_CASES[s.code])]){
  const key=p.id==="SC01-P03"?"journeyRoute":p.model,d=LOG_MODELS[key]||MODELS[key];assert.ok(d,p.id);
  const values=LOG_MODELS[key]?Object.fromEntries(d.inputs.map(x=>[x.key,x.value])):defaultInputs(key,p.scenario_seed);
  const result=LOG_MODELS[key]?{metrics:LOG_MODELS[key].run(values.a,values.b,values.c,values.d,values.e)}:calculate(key,values);
  assert.ok(result.metrics.every(m=>Number.isFinite(m.value)),p.id);
  assert.ok(modelMechanism(key,"es",result.formula,""),"Missing mechanism "+p.id+" "+key);
  mechanisms++;
 }
}
assert.equal(mechanisms,288);
console.log("Checked baseline calculations and actual mechanism coverage for 288 journeys.");
