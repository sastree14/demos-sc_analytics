import {visualIcon} from "../shared/commercial-visuals.js";
import {installCommercialNav} from "./commercial-navigation.js";
// Technical layer uses the same assumptions without replacing the advanced models.
export function installCaseContext(target,{title,story,formula,limits,inputs,lang="es"}){
 if(!target)return;installCommercialNav({lang,context:title,addContact:false});const w=(es,ca,en)=>({es,ca,en})[lang]||es;
 let block=target.parentElement.querySelector(":scope > .deep-case-context");if(!block){block=document.createElement("section");block.className="deep-case-context";target.before(block);}
 const node=(tag,text,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el;};
 const head=node("h3",title),icon=node("span","","dc-section-icon");icon.setAttribute("aria-hidden","true");icon.innerHTML='<svg viewBox="0 0 24 24">'+visualIcon.allocation+'</svg>';head.prepend(icon);block.replaceChildren(node("p",w("ANTES DE DECIDIR","ABANS DE DECIDIR","BEFORE DECIDING"),"deep-context-kicker"),head,node("p",story),node("h4",w("Supuestos de esta vista","Supòsits d’aquesta vista","Assumptions for this view"),"dc-facts-title"));
 const facts=document.createElement("div");facts.className="deep-context-facts";
 for(const item of inputs){const el=document.createElement("div");el.append(node("span",item.label),node("strong",item.value));facts.append(el);}
 block.append(facts);
 if(formula){const rule=document.createElement("details");rule.className="deep-context-rule";rule.append(node("summary",w("Qué calcula esta vista","Què calcula aquesta vista","What this view calculates")),node("p",formula));block.append(rule);}
 if(limits){const d=document.createElement("details");d.append(node("summary",w("Supuestos y límites","Supòsits i límits","Assumptions and limits")),node("p",limits));block.append(d);}
}
