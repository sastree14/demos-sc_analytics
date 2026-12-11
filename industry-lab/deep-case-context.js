import {visualIcon} from "../shared/commercial-visuals.js";
import {installCommercialNav} from "./commercial-navigation.js";
// Shared, visible context for every specialized industry. Technical facts are preserved.
export function installCaseContext(target,{title,story,formula,limits,inputs,lang="es"}){
 if(!target)return;installCommercialNav({lang,context:title,addContact:false});const w=(es,ca,en)=>({es,ca,en})[lang]||es;
 let block=target.parentElement.querySelector(":scope > .deep-case-context");if(!block){block=document.createElement("section");block.className="deep-case-context";target.before(block);}
 const node=(tag,text,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el;};
 const head=node("h3",w("Escenario y parámetros","Escenari i paràmetres","Scenario and inputs")),icon=node("span","","dc-section-icon");icon.setAttribute("aria-hidden","true");icon.innerHTML='<svg viewBox="0 0 24 24">'+visualIcon.allocation+'</svg>';head.prepend(icon);
 block.replaceChildren(head);
 const summary=node("div","","dc-context-summary");
 for(const [label,copy] of [[w("Situación de partida","Situació de partida","Starting situation"),story],[w("Qué calcula el modelo","Què calcula el model","What the model calculates"),formula]]){if(!copy)continue;const card=node("article","");card.append(node("h4",label),node("p",copy));summary.append(card);}
 if(summary.childElementCount)block.append(summary);
 if(limits)block.append(node("p",limits,"dc-context-note"));
 // The input controls directly below already show all current values; avoid a duplicate grid.
}
