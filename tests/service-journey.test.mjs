import test from 'node:test';
import assert from 'node:assert/strict';
import {services,extraIds} from '../shared/service-journey-catalog.js';
import {runExtra,extraControls,extraDefaults} from '../shared/service-journey-models.js';
import {byId,initial as predictionDefaults,controlSpecs,runCase} from '../predictive-models/studio-engine.js';
import {caseById,initial,run} from '../shared/portfolio-engine.js';
import {optimizationCase,initialOptimization,runOptimizationCase} from '../shared/optimization-engine.js';
function engine(s,c){
 if(extraIds.has(c.id))return {controls:extraControls(c.id),defaults:extraDefaults(c.id),run:p=>runExtra(c.id,p)};
 if(s.id==='predictive-models'){const p=byId(c.id);assert.equal(p.id,c.id);return {controls:controlSpecs[(p.kind==='classification'||p.kind==='regression')?p.id:p.kind]||controlSpecs.forecast,defaults:predictionDefaults[c.id],run:p=>runCase(c.id,p)};}
 if(s.id==='optimization'){assert.equal(optimizationCase(c.id).id,c.id);return {controls:optimizationCase(c.id).inputs,defaults:initialOptimization(c.id),run:p=>runOptimizationCase(c.id,p)};}
 assert.equal(caseById(s.id,c.id).id,c.id);return {controls:caseById(s.id,c.id).inputs,defaults:initial(s.id,c.id),run:p=>run(s.id,c.id,p)};
}
function valid(r){
 assert.equal(r.metrics.length,4);for(const m of r.metrics){assert.ok(m.label&&m.hint);assert.doesNotMatch(m.value,/NaN|Infinity|undefined/);}
 assert.ok(r.decision.summary);assert.ok(r.methodology);assert.ok(r.chart);
}
test('seven balanced services, 89 navigation paths, 86 unique decisions',()=>{
 assert.equal(services.length,7);assert.equal(services.flatMap(s=>s.paths).length,89);assert.equal(new Set(services.flatMap(s=>s.paths.map(c=>c.id))).size,86);
 assert.ok(Math.max(...services.map(s=>s.paths.length))-Math.min(...services.map(s=>s.paths.length))<=5);
 for(const s of services)assert.equal(new Set(s.paths.map(c=>c.id)).size,s.paths.length);
});
for(const s of services)for(const c of s.paths)test(s.id+' / '+c.id+' baseline and alternatives',()=>{
 const e=engine(s,c);const b=e.run(e.defaults);valid(b);assert.deepEqual(e.run(e.defaults).metrics,b.metrics);
 for(const ctrl of e.controls){if(ctrl.kind==='range'||ctrl.kind==='slider'){for(const v of [ctrl.min,ctrl.max])valid(e.run({...e.defaults,[ctrl.key]:v}));}
 else{for(const [v] of ctrl.values||ctrl.choices||[])valid(e.run({...e.defaults,[ctrl.key]:v}));}}
});
test('new models are data-dependent and image examples contain the classified pixels',()=>{
 const im=runExtra('vision',{noise:30});assert.equal(im.imageSamples.length,6);assert.ok(im.imageSamples.every(s=>s.pixels.length===64));
 for(const id of extraIds){const c=extraControls(id)[0],lo=runExtra(id,{[c.key]:c.min}),hi=runExtra(id,{[c.key]:c.max});assert.notDeepEqual(lo.metrics,hi.metrics,id);}
});
