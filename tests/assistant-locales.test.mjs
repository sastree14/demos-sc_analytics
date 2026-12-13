import test from "node:test";import assert from "node:assert/strict";
import {answerGuide} from "../shared/decision-engine.js";
import {runCase,initial} from "../predictive-models/studio-engine.js";
test("decision guide uses the selected language",()=>{const result=runCase("cost",initial.cost);for(const lang of ["es","ca"]){const ctx={id:"cost",result,params:initial.cost,lang,controls:[]};const response=answerGuide(lang==="ca"?"Per què aquesta decisió?":"¿Por qué esta decisión?",ctx);assert.ok(response.length>20);assert.doesNotMatch(response,/This is advisory|estimated cost|I am the SC-Analytics/i);assert.match(answerGuide("hola",ctx),lang==="ca"?/Puc interpretar/:/Puedo interpretar/);}});
