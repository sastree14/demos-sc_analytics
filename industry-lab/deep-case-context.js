import {installCommercialNav} from "./commercial-navigation.js";
export function installCaseContext(target,{title,story,formula,limits,inputs=[],lang="es"}){
 if(!target)return;installCommercialNav({lang,context:title,addContact:false});const w=(es,ca,en)=>({es,ca,en})[lang]||es;
 let block=document.querySelector(".deep-case-context");if(!block){block=document.createElement("section");block.className="deep-case-context";target.before(block);}
 const node=(tag,text,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=text;return el;};
 const head=node("h3",w("Cómo funciona el modelo","Com funciona el model","How the model works")),icon=node("span","","dc-section-icon");icon.setAttribute("aria-hidden","true");icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="7"/></svg>';head.prepend(icon);
 block.replaceChildren(head);
 const summary=node("div","","dc-context-summary");
 const first=node("article","");first.append(node("h4",w("Qué calcula","Què calcula","What it calculates")),node("p",formula||story||title));summary.append(first);
 const second=node("article","");second.append(node("h4",w("Qué puedes modificar","Què pots modificar","What you can change")));const list=node("ul","","dc-model-inputs");for(const v of inputs.slice(0,5))list.append(node("li",v.label));second.append(list);summary.append(second);block.append(summary);
 // Limits remain in the technical report / tailored-service section, not as duplicate loose copy.
}
