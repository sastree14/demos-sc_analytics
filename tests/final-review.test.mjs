import test from 'node:test';
import assert from 'node:assert/strict';
import {INDUSTRY_CATALOG} from '../industry-lab/catalog.js';
import {EXTRA_CASES} from '../industry-lab/sector-expanded.js';
import {MODELS,modelNames,defaultInputs,calculate,metricLabel} from '../industry-lab/models.js';
import {services,extraIds} from '../shared/service-journey-catalog.js';
import {runExtra,extraControls,extraDefaults} from '../shared/service-journey-models.js';
import {cases,byId,initial as forecastDefaults,controlSpecs,runCase} from '../predictive-models/studio-engine.js';
import {optimizationModule,optimizationCase,initialOptimization,runOptimizationCase} from '../shared/optimization-engine.js';
import {moduleById,caseById,initial,run} from '../shared/portfolio-engine.js';
import {evaluateDecision,number} from '../shared/decision-engine.js';
import {SERVICE_CONTROL_COPY} from '../shared/service-editorial-copy.js';
import {SERVICE_METRIC_COPY} from '../shared/service-commercial-metrics.js';
function values(controls,base){
 const choices=c=>c.choices||c.values;
 const edge=(c,hi)=>choices(c)?.length?choices(c)[hi?choices(c).length-1:0][0]:(hi?c.max:c.min);
 return [base,...[false,true].map(hi=>Object.fromEntries(controls.map(c=>[c.key,edge(c,hi)??base[c.key]]))),...controls.flatMap(c=>[false,true].map(hi=>({...base,[c.key]:edge(c,hi)??base[c.key]})))];
}
function check(x,label){assert.ok(x?.metrics?.length>=2,label+' lacks KPIs');for(const m of x.metrics){assert.ok(m.label||m.key,label+' unlabeled metric');assert.ok(typeof m.value==='number'?Number.isFinite(m.value):String(m.value).trim()&&!/NaN|Infinity|undefined/.test(m.value),label+' '+JSON.stringify(m));}
 if(x.visual){assert.ok(x.visual.series.length,label+' empty visual');for(const ser of x.visual.series){assert.equal(ser.values.length,x.visual.labels.length,label+' axis mismatch');assert.ok(ser.values.every(v=>Number.isFinite(v)||v===null),label+' nonfinite visual');}}
 if(x.chart?.series){assert.ok(x.chart.series.length,label+' empty chart');assert.ok(x.chart.series.every(z=>Number.isFinite(z.a??z.value??z.y)),label+' nonfinite chart');}
}
test('all sector models: base and extreme inputs produce consistent finite metrics and charts',()=>{
 let count=0,scenarios=0;for(const id of modelNames){const model=MODELS[id];assert.ok(model,id);const base=defaultInputs(id,0);for(const p of values(model.inputs,base)){const x=calculate(id,p);check(x,id);assert.deepEqual(x,calculate(id,p),id+' not reproducible');scenarios++;}count++;}
 console.log('SECTOR_MODEL_AUDIT',JSON.stringify({count,scenarios}));
});
test('all service paths: base, extremes and single-control variations',()=>{
 let count=0,scenarios=0;const gaps=[];for(const f of services)for(const c of f.paths){let base,controls,runner;
 if(extraIds.has(c.id)){base=extraDefaults(c.id);controls=extraControls(c.id);runner=p=>runExtra(c.id,p);}
 else if(f.id==='predictive-models'){const p=byId(c.id);assert.equal(p.id,c.id);base=forecastDefaults[c.id];controls=controlSpecs[(p.kind==='classification'||p.kind==='regression')?p.id:p.kind]||controlSpecs.forecast;runner=p=>runCase(c.id,p);}
 else if(f.id==='optimization'){const p=optimizationCase(c.id);assert.equal(p.id,c.id);base=initialOptimization(c.id);controls=p.inputs;runner=p=>runOptimizationCase(c.id,p);}
 else{const p=caseById(f.id,c.id);assert.equal(p.id,c.id);base=initial(f.id,c.id);controls=p.inputs;runner=p=>run(f.id,c.id,p);}
 assert.ok(['es','ca','en'].every(l=>c.title[l]?.trim()),c.id);
 for(const p of values(controls,base)){const x=runner(p);check(x,f.id+'/'+c.id);assert.deepEqual(x,runner(p),c.id+' not reproducible');scenarios++;}
 const result=runner(base);
 for(const m of result.metrics)if(!SERVICE_METRIC_COPY[m.label]&&!SERVICE_METRIC_COPY[m.label?.toUpperCase()])gaps.push([c.id,m.label]);
 count++;
 }
 console.log('SERVICE_MODEL_AUDIT',JSON.stringify({count,scenarios,metricCopyGaps:gaps}));
});
test('forecast revenue uses sales target, not a physical capacity ceiling',()=>{
 const low=runCase('revenue',{...forecastDefaults.revenue,capacity:2500}),high=runCase('revenue',{...forecastDefaults.revenue,capacity:100});
 assert.equal(low.metrics[2].label,'REVENUE SHORTFALL');assert.ok(number(low.metrics[2].value)>0);assert.equal(number(high.metrics[2].value),0);
 assert.equal(evaluateDecision({id:'revenue',result:low,params:low.params}).level,'review');
 assert.equal(evaluateDecision({id:'revenue',result:high,params:high.params}).level,'wait');
});
test('number parsing preserves compact magnitude and rejects intervals',()=>{assert.equal(number('11.0k'),11000);assert.equal(number('2.34m'),2340000);assert.equal(number('17.461 €'),17461);assert.ok(Number.isNaN(number('9.524 € – 11.715 €')));});
