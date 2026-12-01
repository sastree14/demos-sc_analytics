import assert from "node:assert/strict";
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
