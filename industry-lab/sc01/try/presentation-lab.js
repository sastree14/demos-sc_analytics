import {finalPresentationCSS,startingPanel} from "../../../shared/commercial-visuals.js";
// Commercial SC01 layer-two review: five cases use a common decision-first narrative.
// Original journey renders and calculates the synthetic model; this adapter only changes presentation and when inputs are committed.
import "../../journey.js";
import {LOG_MODELS} from "../../journey-impact.js";

const CASES={
 "SC01-P07":{model:"journeyLog0",context:[
  ["Cada día llegan incidencias de transporte que requieren revisión.","Cada dia arriben incidències de transport que requereixen revisió.","Transport exceptions arrive every day and require review."],
  ["El equipo dispone de capacidad limitada; los avisos pendientes pueden tener un coste.","L’equip té capacitat limitada; els avisos pendents poden tenir un cost.","The team has limited capacity; outstanding alerts may carry a cost."]],
  problem:["Las incidencias sin revisar acumulan riesgo y trabajo pendiente.","Les incidències sense revisar acumulen risc i feina pendent.","Unreviewed exceptions accumulate risk and outstanding work."],
  solution:["Priorizar las revisiones y dimensionar la capacidad de respuesta según el coste y el riesgo.","Prioritzar les revisions i dimensionar la capacitat de resposta segons el cost i el risc.","Prioritise reviews and size response capacity according to cost and risk."],
  question:["¿Qué cambiaría si ajustáramos la capacidad de revisión?","Què canviaria si ajustéssim la capacitat de revisió?","What would change if we adjusted review capacity?"],
  kpis:[
   [["Coste diario estimado","Cost diari estimat","Estimated daily cost"],["Equipo, refuerzo y pérdidas esperadas por incidencias, según las hipótesis del caso.","Equip, reforç i pèrdues esperades per incidències segons les hipòtesis del cas.","Team, extra capacity and expected exception losses under the case assumptions."]],
   [["Incidencias pendientes","Incidències pendents","Outstanding exceptions"],["Avisos que no se pueden revisar con la capacidad disponible.","Avisos que no es poden revisar amb la capacitat disponible.","Alerts that cannot be reviewed with available capacity."]]]},
 "SC01-P08":{model:"journeyLog1",context:[
  ["Una flota de 80 vehículos necesita revisiones preventivas.","Una flota de 80 vehicles necessita revisions preventives.","A fleet of 80 vehicles needs preventive inspections."],
  ["Revisar tiene un coste, pero una avería también genera pérdidas.","Revisar té un cost, però una avaria també genera pèrdues.","Inspections cost money, but breakdowns also create losses."]],
  problem:["Las averías imprevistas pueden elevar los costes y afectar al servicio.","Les avaries imprevistes poden elevar els costos i afectar el servei.","Unexpected breakdowns can increase costs and disrupt service."],
  solution:["Comparar el coste esperado de averías y mantenimiento para elegir la cobertura de revisión.","Comparar el cost esperat d’avaries i manteniment per triar la cobertura de revisió.","Compare expected breakdown and maintenance costs to choose inspection coverage."],
  question:["¿Qué cambiaría si revisáramos más vehículos?","Què canviaria si reviséssim més vehicles?","What would change if we inspected more vehicles?"],
  kpis:[
   [["Coste estimado","Cost estimat","Estimated cost"],["Coste de inspecciones más pérdidas esperadas por averías.","Cost d’inspeccions més pèrdues esperades per avaries.","Inspection costs plus expected breakdown losses."]],
   [["Averías esperadas","Avaries esperades","Expected breakdowns"],["Número esperado de averías con el riesgo y las revisiones actuales.","Nombre esperat d’avaries amb el risc i les revisions actuals.","Expected breakdown count under current risk and inspection coverage."]]]},
 "SC01-P10":{model:"journeyLog3",context:[
  ["La operación registra 1.000 servicios en el ejemplo.","L’operació registra 1.000 serveis en l’exemple.","The example covers 1,000 services."],
  ["Parte de los servicios puede generar sobrecostes que los controles no identifican.","Part dels serveis pot generar sobrecostos que els controls no identifiquen.","Some services may incur extra costs that controls miss."]],
  problem:["Los sobrecostes no detectados dificultan conocer el margen real de la operación.","Els sobrecostos no detectats dificulten conèixer el marge real de l’operació.","Undetected extra costs obscure actual operating margins."],
  solution:["Introducir controles de detección de desviaciones y priorizar su revisión.","Introduir controls de detecció de desviacions i prioritzar-ne la revisió.","Introduce deviation detection controls and prioritise review."],
  question:["¿Qué cambiaría si detectáramos más desviaciones?","Què canviaria si detectéssim més desviacions?","What would change if we detected more deviations?"],
  kpis:[
   [["Sobrecoste no detectado","Sobrecost no detectat","Undetected extra cost"],["Importe esperado de desviaciones que siguen sin identificar; no es dinero recuperado.","Import esperat de desviacions que continuen sense identificar; no són diners recuperats.","Expected value of deviations still undetected; not recovered cash."]],
   [["Desviaciones detectadas","Desviacions detectades","Detected deviations"],["Número esperado de servicios con desviaciones que el control identifica.","Nombre esperat de serveis amb desviacions que el control identifica.","Expected number of service deviations identified by the control."]]]},
 "SC01-P16":{model:"journeyLog9",context:[
  ["El equipo revisa 1.000 documentos de entrega y facturación.","L’equip revisa 1.000 documents de lliurament i facturació.","The team reviews 1,000 delivery and billing documents."],
  ["Una parte puede procesarse más rápido sin eliminar las comprobaciones necesarias.","Una part es pot processar més ràpid sense eliminar les comprovacions necessàries.","Some can be processed faster without removing necessary checks."]],
  problem:["La revisión manual de documentos repetitivos consume horas de trabajo y aumenta el coste operativo.","La revisió manual de documents repetitius consumeix hores de feina i augmenta el cost operatiu.","Manual review of repetitive documents consumes working hours and increases operating costs."],
  solution:["Automatizar los pasos repetitivos y mantener la revisión humana de excepciones.","Automatitzar els passos repetitius i mantenir la revisió humana d’excepcions.","Automate repetitive steps while retaining human review of exceptions."],
  question:["¿Qué cambiaría si parte de la revisión documental se automatizara?","Què canviaria si s’automatitzés part de la revisió documental?","What would change if part of document review were automated?"],
  kpis:[
   [["Coste estimado","Cost estimat","Estimated cost"],["Coste de las horas de revisión, valoradas a 28 €/hora en este ejemplo.","Cost de les hores de revisió, valorades a 28 €/hora en aquest exemple.","Cost of review hours, valued at €28/hour in this example."]],
   [["Horas de revisión","Hores de revisió","Review hours"],["Tiempo total para revisar los 1.000 documentos, incluidos los elegibles para automatización.","Temps total per revisar els 1.000 documents, inclosos els elegibles per a automatització.","Total review time for all 1,000 documents, including those eligible for automation."]]]},
 "SC01-P03":{model:"journeyRoute",context:[
  ["Un vehículo debe atender seis paradas dentro de un turno limitado.","Un vehicle ha d’atendre sis parades dins d’un torn limitat.","One vehicle must serve six stops within a limited shift."],
  ["La capacidad y el tiempo disponibles condicionan cuántas entregas se pueden completar.","La capacitat i el temps disponibles condicionen quants lliuraments es poden completar.","Available capacity and time determine how many deliveries can be completed."]],
  problem:["Un plan de ruta que no respeta capacidad y tiempo puede dejar pedidos sin entregar.","Un pla de ruta que no respecta capacitat i temps pot deixar comandes sense lliurar.","A route plan that ignores capacity and time can leave orders unserved."],
  solution:["Optimizar el recorrido y comparar la capacidad del vehículo y la duración del turno.","Optimitzar el recorregut i comparar la capacitat del vehicle i la durada del torn.","Optimise the route and compare vehicle capacity and shift duration."],
  question:["¿Qué cambiaría con otra capacidad o duración del turno?","Què canviaria amb una altra capacitat o durada del torn?","What would change with a different vehicle capacity or shift length?"],
  kpis:[
   [["Coste estimado","Cost estimat","Estimated cost"],["Coste por distancia recorrida y por entregas que quedan sin servir.","Cost per distància recorreguda i per lliuraments que queden pendents.","Distance cost plus the cost of unserved deliveries."]],
   [["Entregas pendientes","Lliuraments pendents","Unserved deliveries"],["Paradas que no caben en la ruta calculada con estas restricciones.","Parades que no caben en la ruta calculada amb aquestes restriccions.","Stops that do not fit into the calculated route under these constraints."]]]}
};
export function presentationFor(caseId){return CASES[caseId]||null;}
const STYLE=`
body[data-logistics-presentation="unified"]{--lp-ink:#183647;--lp-border:#d5e0e6;--lp-muted:#506777;--lp-green:#205655}
body[data-logistics-presentation="unified"] .j-try-head{padding-bottom:18px}
body[data-logistics-presentation="unified"] .j-try-head h1{color:#205655;max-width:1020px}
body[data-logistics-presentation="unified"] .lp-section-title{font:700 clamp(20px,2.1vw,27px)/1.25 Inter,Arial,sans-serif;letter-spacing:-.025em;color:var(--lp-ink);margin:0 0 12px}
body[data-logistics-presentation="unified"] .lp-context{border:1px solid var(--lp-border);border-left:4px solid #6e9790;border-radius:8px;background:#f7faf9;padding:20px 24px;margin-top:22px}
body[data-logistics-presentation="unified"] .lp-context ul{padding-left:22px;margin:0;display:grid;gap:7px;line-height:1.55;font-size:16px;color:var(--lp-ink)}
body[data-logistics-presentation="unified"] .lp-case-question{font-weight:650;font-size:clamp(20px,2.3vw,27px);line-height:1.35;color:var(--lp-ink);margin:24px 0 13px}
body[data-logistics-presentation="unified"] .lp-problem-solution{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
body[data-logistics-presentation="unified"] .lp-problem-solution article{border:1px solid var(--lp-border);border-radius:8px;padding:20px;background:#f6f7f9;min-width:0}
body[data-logistics-presentation="unified"] .lp-problem-solution article+article{background:#edf5f1;border-color:#c9ddd1}
body[data-logistics-presentation="unified"] .lp-problem-solution h3{font:750 17px/1.3 Inter,Arial,sans-serif;letter-spacing:0;color:var(--lp-ink);margin-bottom:8px}
body[data-logistics-presentation="unified"] .lp-problem-solution p{font-size:16px;line-height:1.5;color:var(--lp-ink)}
body[data-logistics-presentation="unified"] .j-simulator{border:0;background:transparent;box-shadow:none;padding:0;border-radius:0}
body[data-logistics-presentation="unified"] .j-start{display:block;gap:0;padding:24px;margin:12px 0 22px;background:#fff;border:1px solid var(--lp-border);border-radius:9px}
body[data-logistics-presentation="unified"] .j-start h2,body[data-logistics-presentation="unified"] .j-controls h2,body[data-logistics-presentation="unified"] .j-results h2{font:700 clamp(23px,2.5vw,32px)/1.25 Inter,Arial,sans-serif;letter-spacing:-.025em;color:var(--lp-ink);margin:0 0 15px}
body[data-logistics-presentation="unified"] .j-story-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:0 0 16px}
body[data-logistics-presentation="unified"] .j-story-facts>div{display:flex;flex-direction:column;grid-row:auto;background:#edf3f5;border:1px solid #d5e0e6;border-left:3px solid #64879a;padding:20px;gap:7px;border-radius:7px}
body[data-logistics-presentation="unified"] .j-story-facts>div span{font-size:15px;font-weight:650;color:var(--lp-ink);line-height:1.4}
body[data-logistics-presentation="unified"] .j-story-facts>div strong{font-size:clamp(30px,4vw,47px);line-height:1.1;letter-spacing:-.035em;color:#183647}
body[data-logistics-presentation="unified"] .j-story-facts>div .lp-kpi-desc{font-size:14px;font-weight:400;line-height:1.45;color:var(--lp-muted);margin:3px 0 0;max-width:600px}
body[data-logistics-presentation="unified"] .lp-source-note{font-size:13px!important;color:var(--lp-muted);margin:12px 0 0;line-height:1.5}
body[data-logistics-presentation="unified"] .j-start details.j-more{margin:12px 0 0;background:#f8fafb;border:1px solid var(--lp-border)}
body[data-logistics-presentation="unified"] .j-sim{display:flex;flex-direction:column;gap:22px}
body[data-logistics-presentation="unified"] .j-controls{border:1px solid #d3e2e4;background:#eaf1f3;border-radius:9px;padding:24px}
body[data-logistics-presentation="unified"] .lp-control-intro{font-size:15px;color:var(--lp-muted);margin:-4px 0 18px}
body[data-logistics-presentation="unified"] .lp-control-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:0 0 18px}
body[data-logistics-presentation="unified"] .lp-control-unit{min-width:0;background:white;border:1px solid var(--lp-border);border-radius:7px;padding:17px}
body[data-logistics-presentation="unified"] .lp-control-unit label.j-control{margin:0!important}
body[data-logistics-presentation="unified"] .lp-control-unit .lp-meaning{font-size:13px;color:var(--lp-muted);line-height:1.45;margin:9px 0 0}
body[data-logistics-presentation="unified"] .lp-apply-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
body[data-logistics-presentation="unified"] .lp-apply{background:var(--lp-green);color:white;min-height:48px;cursor:pointer;border:1px solid var(--lp-green);font:700 15px/1.3 Inter,Arial,sans-serif}
body[data-logistics-presentation="unified"] .lp-status{font-size:14px;color:var(--lp-muted);margin:10px 0 0;min-height:1.5em}
body[data-logistics-presentation="unified"] .j-results{padding:24px;background:white;border:1px solid var(--lp-border);border-radius:9px;min-width:0}
body[data-logistics-presentation="unified"] .j-results[hidden]{display:none!important}
body[data-logistics-presentation="unified"] .lp-result-note{font-size:15px;color:var(--lp-muted);margin:-3px 0 18px}
body[data-logistics-presentation="unified"] #metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
body[data-logistics-presentation="unified"] #metrics>.j-metric{margin:0;min-width:0}
body[data-logistics-presentation="unified"] #metrics>:not(.j-metric){grid-column:1/-1}
body[data-logistics-presentation="unified"] #metrics .j-reading{font-size:15px;line-height:1.5}
body[data-logistics-presentation="unified"] #metrics .j-impact{padding:14px}
body[data-logistics-presentation="unified"] #metrics .j-result-main strong{font-size:clamp(25px,3vw,40px)}
body[data-logistics-presentation="unified"] #metrics .j-causal{margin:10px 0 0}
body[data-logistics-presentation="unified"] .lp-result-explanation{border-top:1px solid var(--lp-border);margin-top:14px;padding-top:10px}
body[data-logistics-presentation="unified"] .lp-result-explanation>h4{font-size:15px;color:var(--lp-ink);margin:0}
body[data-logistics-presentation="unified"] .lp-rules{margin:22px 0 0;border:1px solid var(--lp-border);border-radius:9px;background:#fff;padding:22px}
body[data-logistics-presentation="unified"] .lp-rules .j-assumption-story{border:0;padding:0;margin:0}
body[data-logistics-presentation="unified"] .lp-rules .j-story-label{display:none}
body[data-logistics-presentation="unified"] .lp-rules h2{font:700 clamp(22px,2.5vw,29px)/1.25 Inter,Arial,sans-serif;color:var(--lp-ink);margin:0 0 10px}
body[data-logistics-presentation="unified"] .lp-cta{margin:24px 0;display:flex;justify-content:space-between;align-items:center;gap:22px;flex-wrap:wrap;background:#173847;color:#fff;padding:26px;border-radius:9px}
body[data-logistics-presentation="unified"] .lp-cta-copy{flex:1 1 270px;min-width:0}
body[data-logistics-presentation="unified"] .lp-cta h2{font:700 clamp(22px,2.5vw,30px)/1.25 Inter,Arial,sans-serif;margin:0 0 8px;letter-spacing:-.025em;color:white}
body[data-logistics-presentation="unified"] .lp-cta p{color:#e0e9ed;font-size:15px;line-height:1.5}
body[data-logistics-presentation="unified"] .lp-cta-actions{display:flex;gap:10px;flex-wrap:wrap}
body[data-logistics-presentation="unified"] .lp-cta-actions a{min-height:50px;max-width:none;white-space:normal;text-align:center;font-size:15px;padding:12px 17px}
body[data-logistics-presentation="unified"] .lp-cta-actions .lp-primary{background:#e5f1ea;color:#173847;border:1px solid #e5f1ea}
body[data-logistics-presentation="unified"] .lp-cta-actions .lp-contact{background:transparent;color:white;border:1px solid #b2c7d0}
@media(max-width:760px){
 body[data-logistics-presentation="unified"] .lp-control-grid,body[data-logistics-presentation="unified"] #metrics{grid-template-columns:minmax(0,1fr)}
 body[data-logistics-presentation="unified"] .lp-context,body[data-logistics-presentation="unified"] .j-start,body[data-logistics-presentation="unified"] .j-controls,body[data-logistics-presentation="unified"] .j-results,body[data-logistics-presentation="unified"] .lp-rules{padding:17px}
}
@media(max-width:520px){
 body[data-logistics-presentation="unified"] .lp-problem-solution,body[data-logistics-presentation="unified"] .j-story-facts{grid-template-columns:minmax(0,1fr)}
 body[data-logistics-presentation="unified"] .lp-cta-actions,body[data-logistics-presentation="unified"] .lp-cta-actions a,body[data-logistics-presentation="unified"] .lp-apply-row button{width:100%}
 body[data-logistics-presentation="unified"] .lp-cta{padding:20px}
}
`;

function mount(spec){
 const body=document.body,head=document.querySelector(".j-try-head"),sim=document.querySelector(".j-simulator"),start=document.querySelector(".j-start"),controls=document.getElementById("adjust"),outcome=document.getElementById("outcome"),metrics=document.getElementById("metrics"),full=document.querySelector(".j-breadcrumb-next"),next=document.querySelector(".j-next"),end=document.querySelector(".j-end");
 const contact=end?.querySelector("a.j-btn"),rules=sim?.querySelector(":scope > details.j-more"),reset=document.getElementById("reset");
 if(!head||!sim||!start||!controls||!outcome||!metrics||!full||!next||!end||!contact||!rules||!reset)return;
 const ix=Math.max(0,["es","ca","en"].indexOf(document.documentElement.lang)),l=a=>a[ix];
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const h= head.querySelector("h1");
 if(!h)return;
 body.dataset.logisticsPresentation="unified";
 const style=el("style");style.textContent=STYLE;document.head.append(style);
 head.querySelector(".j-jumps")?.remove();
 head.querySelector(":scope > p:not(.kicker)")?.remove();
 const ctx=el("section","lp-context");ctx.append(el("h2","lp-section-title",l(["Contexto","Context","Context"])));
 const list=el("ul");for(const item of spec.context)list.append(el("li","",l(item)));
 ctx.append(list);head.append(ctx);
 head.append(el("h2","lp-case-question",l(spec.question)));
 const ps=el("div","lp-problem-solution");
 for(const [label,copy] of [[[ "Problema","Problema","Problem"],spec.problem],[["Solución","Solució","Solution"],spec.solution]]){
   const card=el("article");card.append(el("h3","",l(label)),el("p","",l(copy)));ps.append(card);
 }
 head.append(ps);
 // Preserve actual baseline values from the original model and describe their units and meaning.
 start.querySelector(".j-guide-action")?.remove();
 const disclosures=Array.from(start.querySelectorAll("details.j-more"));
 const sources=disclosures.at(-1);
 disclosures.slice(0,-1).forEach(d=>d.remove());
 if(sources){sources.querySelector("summary").textContent=l(["Fuentes y supuestos de partida","Fonts i supòsits de partida","Sources and starting assumptions"]);sources.open=false;}
 const cards=Array.from(start.querySelectorAll(".j-story-facts > div"));
 cards.forEach((card,i)=>{const k=spec.kpis[i];if(!k)return;card.querySelector("span").textContent=l(k[0]);card.append(el("p","lp-kpi-desc",l(k[1])));});
 const note=el("p","lp-source-note",l(["Datos sintéticos: son resultados del ejemplo, no mediciones reales ni ahorros garantizados. Las fuentes indican los sistemas que se utilizarían en una implantación.","Dades sintètiques: són resultats de l’exemple, no mesures reals ni estalvis garantits. Les fonts indiquen els sistemes que s’utilitzarien en una implantació.","Synthetic data: example results, not actual measurements or guaranteed savings. Sources indicate systems that would be used in an implementation."]));
 if(sources)sources.before(note);else start.firstElementChild.append(note);
 // Preserve native range controls and existing calculation listeners. Stop draft input events before
 // they reach the engine, then dispatch them only when the user explicitly checks the scenario.
 const inputList=Array.from(controls.querySelectorAll("input[type=range]"));
 const definitions=LOG_MODELS[spec.model].inputs;
 const grid=el("div","lp-control-grid");
 controls.querySelector("h2").after(el("p","lp-control-intro",l(["Ajusta las variables de la solución y comprueba el efecto frente al punto de partida.","Ajusta les variables de la solució i comprova l’efecte respecte del punt de partida.","Adjust the solution inputs and check the effect against the starting point."])));
 for(const input of inputList){
   const label=input.closest("label.j-control"),info=label?.nextElementSibling;
   if(!label)continue;
   const unit=el("div","lp-control-unit");unit.append(label);
   if(info?.classList.contains("j-compact-control")){
     const meaning=info.querySelector(".j-info > div > p")?.textContent;
     if(meaning)unit.append(el("p","lp-meaning",meaning));
     info.remove();
   }
   grid.append(unit);
 }
 controls.insertBefore(grid,reset);
 const row=el("div","lp-apply-row"),apply=el("button","j-btn lp-apply",l(["Comprobar resultado","Comprovar resultat","Check result"])),status=el("p","lp-status","");
 apply.type="button";apply.setAttribute("aria-controls","outcome");status.setAttribute("role","status");
 reset.before(row);row.append(apply,reset);row.after(status);
 outcome.querySelector("h2").textContent=l(["Resultado de tu escenario","Resultat del teu escenari","Your scenario result"]);
 outcome.querySelector("h2").after(el("p","lp-result-note",l(["Compara la situación inicial con el escenario que acabas de modelizar.","Compara la situació inicial amb l’escenari que acabes de modelitzar.","Compare the starting situation with the scenario you just modelled."])));
 outcome.hidden=true;
 const waiting=l(["Modifica las variables y pulsa Comprobar resultado.","Modifica les variables i prem Comprovar resultat.","Change the inputs and select Check result."]);
 const pending=l(["Cambios pendientes de comprobar.","Canvis pendents de comprovar.","Changes waiting to be checked."]);
 const complete=l(["Resultado comprobado.","Resultat comprovat.","Result checked."]);
 status.textContent=waiting;
 const fmt=(v,u)=>{
   const loc=ix===2?"en-IE":ix===1?"ca-ES":"es-ES";
   if(u==="eur"||u==="eur4")return new Intl.NumberFormat(ix===2?"en-IE":"es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:u==="eur4"?3:2}).format(v);
   return new Intl.NumberFormat(loc,{maximumFractionDigits:2}).format(v)+({pct:" %",hours:" h",minutes:" min",km:" km"}[u]||"");
 };
 let committing=false;
 controls.addEventListener("input",event=>{
   if(committing||!inputList.includes(event.target))return;
   event.stopPropagation();
   const i=inputList.indexOf(event.target),output=document.getElementById("out-"+i);
   if(output)output.textContent=fmt(Number(event.target.value),definitions[i]?.unit);
   outcome.hidden=true;status.textContent=pending;
 },true);
 function showExplanations(){
   for(const metric of metrics.querySelectorAll(".j-metric")){
     const rows=metric.querySelectorAll(".j-comparison .j-bar-row > span");
     if(rows[1])rows[1].textContent=l(["Tu escenario modelizado","El teu escenari modelitzat","Your modelled scenario"]);
     const details=metric.querySelector(":scope > details.j-more");
     if(details){
       const visible=el("section","lp-result-explanation"),summary=details.querySelector("summary");
       if(summary){visible.append(el("h4","",summary.textContent));summary.remove();}
       while(details.firstChild)visible.append(details.firstChild);
       details.replaceWith(visible);
     }
   }
 }
 apply.addEventListener("click",()=>{
   committing=true;
   try{for(const input of inputList)input.dispatchEvent(new Event("input",{bubbles:true}));}
   finally{committing=false;}
   showExplanations();
   outcome.hidden=false;status.textContent=complete;
   outcome.focus({preventScroll:true});
   outcome.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 });
 reset.addEventListener("click",()=>{outcome.hidden=true;status.textContent=waiting;});
 // Keep mathematical rules visible at the end, preserving the original explanation.
 const ruleSection=el("section","lp-rules");
 rules.querySelector("summary")?.remove();
 while(rules.firstChild)ruleSection.append(rules.firstChild);
 rules.replaceWith(ruleSection);
 // Preserve the actual deep-solution and commercial contact destinations, combine only the final CTA.
 const deep=next.querySelector("a[data-demo-event=layer3_open]")||full;
 const cta=el("section","lp-cta"),copy=el("div","lp-cta-copy"),actions=el("div","lp-cta-actions");
 copy.append(el("h2","",l(["Descubre la solución especializada","Descobreix la solució especialitzada","Discover the specialised solution"])),el("p","",l(["Explora más variables, escenarios y restricciones. Podemos adaptar el sistema a tu operación y tus datos.","Explora més variables, escenaris i restriccions. Podem adaptar el sistema a la teva operació i les teves dades.","Explore more inputs, scenarios and constraints. We can tailor the system to your operation and data."])));
 const a=deep.cloneNode(true),b=contact.cloneNode(true);
 a.className="j-btn lp-primary";a.textContent=l(["Explorar la solución completa","Explorar la solució completa","Explore the full solution"]);
 b.className="j-btn lp-contact";b.textContent=l(["Contactar","Contactar","Contact us"]);
 actions.append(a,b);cta.append(copy,actions);
 next.replaceWith(cta);end.remove();full.remove();
}

/* Refined pilot: only the control-tower case. Other review cases retain their current layout. */
const TOWER_STYLE=`
body[data-tower-refinement] .j-try-head{padding-bottom:26px}
body[data-tower-refinement] .j-try-head>.kicker{color:#254655;font-size:15px;letter-spacing:.08em;margin:0 0 15px}
body[data-tower-refinement] .j-try-head h1{max-width:none!important;margin:0!important;padding:clamp(23px,4vw,47px);background:#205655;color:white!important;border-radius:10px;font-size:clamp(32px,4.1vw,56px);line-height:1.16;text-align:center;overflow-wrap:break-word}
body[data-tower-refinement] .lp-context{border:0;border-radius:0;background:transparent;padding:0!important;margin:30px 0 0}
body[data-tower-refinement] .lp-section-title{font-size:clamp(26px,3vw,36px);margin-bottom:16px}
body[data-tower-refinement] .lp-context ul{padding:0;list-style:none;gap:12px}
body[data-tower-refinement] .lp-context li{display:flex;align-items:center;gap:16px;background:#f0f5f5;border:1px solid #d5e2e2;border-radius:8px;padding:17px 22px;font-size:clamp(18px,2vw,22px);font-weight:550;line-height:1.4;min-height:65px}
body[data-tower-refinement] .lp-context li:before{content:"";width:9px;height:9px;border-radius:50%;background:#437b70;flex:none}
body[data-tower-refinement] .lp-case-question{margin:40px 0 24px;text-align:center;font-size:clamp(25px,3vw,37px);line-height:1.25}
body[data-tower-refinement] .lp-problem-solution{width:100%;gap:16px;align-items:stretch}
body[data-tower-refinement] .lp-problem-solution article{padding:clamp(20px,3vw,36px);display:flex;flex-direction:column;justify-content:center;text-align:center;min-height:165px;border-radius:9px}
body[data-tower-refinement] .lp-problem-solution article:first-child{background:#f5efea;border-color:#e1d3c7}
body[data-tower-refinement] .lp-problem-solution article+article{background:#e8f1ec;border-color:#bfd5c8}
body[data-tower-refinement] .lp-problem-solution h3{font-size:clamp(23px,2.7vw,33px);margin-bottom:14px}
body[data-tower-refinement] .lp-problem-solution p{font-size:clamp(18px,1.9vw,22px);line-height:1.45}
body[data-tower-refinement] .j-start{margin-top:8px;padding:clamp(19px,3vw,30px)!important}
body[data-tower-refinement] .j-start h2,body[data-tower-refinement] .j-controls h2,body[data-tower-refinement] .j-results h2{font-size:clamp(27px,3vw,36px);margin-bottom:21px}
body[data-tower-refinement] .j-story-facts>div{padding:24px;gap:9px}
body[data-tower-refinement] .j-story-facts>div span{font-size:19px}
body[data-tower-refinement] .tower-kpi-bullets{list-style:disc;margin:6px 0 0;padding-left:22px;display:grid;gap:6px}
body[data-tower-refinement] .tower-kpi-bullets li{font-size:17px;line-height:1.45;color:#334e5b}
body[data-tower-refinement] .j-controls{padding:clamp(18px,3vw,30px)!important}
body[data-tower-refinement] .lp-control-intro{font-size:20px;margin:0 0 20px}
body[data-tower-refinement] .lp-control-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
body[data-tower-refinement] .lp-control-unit{padding:21px;display:flex;flex-direction:column;gap:12px}
body[data-tower-refinement] .tower-control-title{font:700 clamp(20px,2.2vw,26px)/1.3 Inter,Arial,sans-serif;color:#183647}
body[data-tower-refinement] .tower-control-select{display:block;width:100%;min-height:55px;border:1px solid #9eb4bf;border-radius:6px;padding:11px 14px;background:white;color:#183647;font:650 21px/1.3 Inter,Arial,sans-serif;cursor:pointer}
body[data-tower-refinement] .tower-control-select:focus-visible{outline:3px solid #91b9d1;outline-offset:3px}
body[data-tower-refinement] .tower-engine-label{display:none!important}
body[data-tower-refinement] .tower-more{border-top:1px solid #d8e2e6;padding-top:10px;margin-top:auto}
body[data-tower-refinement] .tower-more summary{font-size:16px;font-weight:650;color:#315e7b;cursor:pointer}
body[data-tower-refinement] .tower-more p{font-size:16px;color:#425b69;margin:10px 0 0;line-height:1.5}
body[data-tower-refinement] .lp-apply-row{margin-top:6px}
body[data-tower-refinement] .lp-apply{font-size:18px;padding:14px 24px;min-height:54px}
body[data-tower-refinement] .j-results{padding:clamp(18px,3vw,30px)!important}
body[data-tower-refinement] .tower-analysis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:0 0 20px}
body[data-tower-refinement] .tower-analysis article{background:#f1f5f7;border:1px solid #d5e0e6;border-radius:8px;padding:20px}
body[data-tower-refinement] .tower-analysis article+article{background:#edf5f1;border-color:#c9ddd1}
body[data-tower-refinement] .tower-analysis h3{font-size:clamp(20px,2.2vw,26px);margin:0 0 12px;color:#183647}
body[data-tower-refinement] .tower-analysis ul,body[data-tower-refinement] .tower-decision ul{padding-left:22px;margin:0;display:grid;gap:8px}
body[data-tower-refinement] .tower-analysis li,body[data-tower-refinement] .tower-decision li{font-size:17px;line-height:1.45}
body[data-tower-refinement] .tower-conclusion{padding:19px 22px;margin:0 0 22px;background:#edf3f7;border-left:4px solid #597f97;border-radius:6px}
body[data-tower-refinement] .tower-conclusion h3{font-size:23px;margin:0 0 9px;color:#183647}
body[data-tower-refinement] .tower-conclusion p{font-size:18px;line-height:1.5;color:#2d4858}
body[data-tower-refinement] .tower-decision{grid-column:1/-1;background:#eaf3ed;border:1px solid #c5dbce;border-radius:9px;padding:24px;margin-top:8px}
body[data-tower-refinement] .tower-decision h3{font-size:clamp(23px,2.7vw,31px);margin:0 0 14px;color:#214b40}
body[data-tower-refinement] .lp-rules{padding:0!important;overflow:hidden;border:1px solid #c8d8e2;margin-top:30px}
body[data-tower-refinement] .lp-rules .j-assumption-story{padding:0!important}
body[data-tower-refinement] .lp-rules h2{background:#294b60;color:white!important;padding:24px 28px;margin:0!important;font-size:clamp(27px,3.2vw,38px);text-align:center}
body[data-tower-refinement] .lp-rules .j-business-economics{padding:22px 26px 0;margin:0;font-size:18px;line-height:1.5}
body[data-tower-refinement] .lp-rules .j-model-rule{margin:20px 24px 24px;padding:20px;background:#edf3f7}
body[data-tower-refinement] .lp-rules .j-model-rule>strong{font-size:21px}
body[data-tower-refinement] .lp-rules .j-mechanism-points li{font-size:17px;line-height:1.5;margin:7px 0}
@media(max-width:760px){body[data-tower-refinement] .lp-control-grid,body[data-tower-refinement] .tower-analysis{grid-template-columns:1fr}}
@media(max-width:520px){body[data-tower-refinement] .lp-context li{padding:14px 16px}body[data-tower-refinement] .lp-problem-solution{grid-template-columns:1fr}body[data-tower-refinement] .lp-problem-solution article{min-height:0}body[data-tower-refinement] .lp-rules .j-model-rule{margin:15px}body[data-tower-refinement] .lp-rules .j-business-economics{padding:17px 17px 0}}
`;
function refineTower(){
 const body=document.body,ctx=document.querySelector(".lp-context"),controls=document.getElementById("adjust"),outcome=document.getElementById("outcome"),metrics=document.getElementById("metrics"),start=document.querySelector(".j-start");
 if(!ctx||!controls||!outcome||!metrics||!start)return;
 const ix=Math.max(0,["es","ca","en"].indexOf(document.documentElement.lang)),l=(es,ca,en)=>[es,ca,en][ix];
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const style=el("style");style.textContent=TOWER_STYLE;document.head.append(style);body.dataset.towerRefinement="true";
 const context=[
 l("Cada día llegan incidencias de transporte que requieren revisión","Cada dia arriben incidències de transport que requereixen revisió","Transport exceptions arrive every day and require review"),
 l("El equipo dispone de una capacidad limitada para revisarlas","L’equip disposa d’una capacitat limitada per revisar-les","The team has limited review capacity"),
 l("Las incidencias pendientes pueden generar un coste operativo","Les incidències pendents poden generar un cost operatiu","Outstanding exceptions may generate operating costs")];
 ctx.querySelector("ul").replaceChildren(...context.map(t=>el("li","",t)));
 document.querySelector(".lp-case-question").textContent=l("¿Qué cambiaría si ajustásemos la capacidad de revisión?","Què canviaria si ajustéssim la capacitat de revisió?","What would change if we adjusted review capacity?");
 const problemCards=document.querySelectorAll(".lp-problem-solution article p");
 problemCards[0].textContent=l("Las incidencias sin revisar acumulan riesgo y trabajo pendiente","Les incidències sense revisar acumulen risc i feina pendent","Unreviewed exceptions accumulate risk and outstanding work");
 problemCards[1].textContent=l("Ajustar la capacidad de revisión para reducir incidencias pendientes y valorar el coste esperado","Ajustar la capacitat de revisió per reduir incidències pendents i valorar el cost esperat","Adjust review capacity to reduce outstanding exceptions and assess expected cost");
 const kpiBullets=[
 [l("Coste del equipo y del refuerzo","Cost de l’equip i del reforç","Team and extra capacity costs"),l("Pérdidas esperadas por incidencias pendientes y revisadas","Pèrdues esperades per incidències pendents i revisades","Expected losses from outstanding and reviewed exceptions")],
 [l("Casos que no se pueden revisar durante la jornada","Casos que no es poden revisar durant la jornada","Cases that cannot be reviewed during the working day"),l("Trabajo pendiente al finalizar el día","Feina pendent en acabar el dia","Outstanding work at the end of the day")]];
 start.querySelectorAll(".j-story-facts > div").forEach((card,i)=>{
  card.querySelector(".lp-kpi-desc")?.remove();
  const ul=el("ul","tower-kpi-bullets");for(const t of kpiBullets[i]||[])ul.append(el("li","",t));card.append(ul);
 });
 // Keep the example's provenance inside the existing Sources disclosure rather than interrupting the narrative.
 const note=start.querySelector(".lp-source-note"),source=start.querySelector("details.j-more");
 if(note&&source){source.querySelector("div")?.prepend(note);if(note.parentElement===start||note.parentElement===start.firstElementChild)note.remove();}
 controls.querySelector("h2").textContent=l("Modelización de escenarios","Modelització d’escenaris","Scenario modelling");
 controls.querySelector(".lp-control-intro").textContent=l("Ajusta las decisiones y comprueba el resultado","Ajusta les decisions i comprova el resultat","Adjust the decisions and check the result");
 const definitions=LOG_MODELS.journeyLog0.inputs;
 const titles=[
 l("Define el número de incidencias diarias","Defineix el nombre d’incidències diàries","Set the number of daily exceptions"),
 l("Define las revisiones por hora","Defineix les revisions per hora","Set reviews per hour"),
 l("Define el coste por incidencia pendiente","Defineix el cost per incidència pendent","Set the cost per outstanding exception"),
 l("Define el impacto evitable al revisar a tiempo","Defineix l’impacte evitable en revisar a temps","Set the impact avoidable through timely review"),
 l("Define el coste del refuerzo de capacidad","Defineix el cost del reforç de capacitat","Set the cost of extra capacity")];
 const helps=[
 l("¿Qué consideramos incidencias diarias?","Què considerem incidències diàries?","What counts as a daily exception?"),
 l("¿Qué significa revisiones por hora?","Què significa revisions per hora?","What does reviews per hour mean?"),
 l("¿Qué representa este coste?","Què representa aquest cost?","What does this cost represent?"),
 l("¿Qué impacto se puede evitar?","Quin impacte es pot evitar?","What impact can be avoided?"),
 l("¿Cómo se valora el refuerzo?","Com es valora el reforç?","How is extra capacity valued?")];
 const explanations=[
 l("Avisos de transporte que necesitan comprobarse o resolverse durante la jornada, como retrasos, errores documentales o discrepancias de servicio","Avisos de transport que cal comprovar o resoldre durant la jornada, com retards, errors documentals o discrepàncies de servei","Transport alerts requiring checks or resolution during the day, such as delays, documentation errors or service discrepancies"),
 l("Número de incidencias que el equipo puede revisar en una hora. En este caso dispone de seis horas de revisión al día","Nombre d’incidències que l’equip pot revisar en una hora. En aquest cas disposa de sis hores de revisió al dia","Number of exceptions the team can review in an hour. This case assumes six review hours per day"),
 l("Valor esperado del impacto de una incidencia que queda pendiente, incluidos posibles costes de gestión o penalizaciones. No implica un pago seguro","Valor esperat de l’impacte d’una incidència pendent, inclosos possibles costos de gestió o penalitzacions. No implica un pagament segur","Expected impact of an outstanding exception, including possible handling costs or penalties. It is not a guaranteed payment"),
 l("Proporción del impacto esperado que puede evitarse al revisar a tiempo. El resto del riesgo permanece","Proporció de l’impacte esperat que es pot evitar revisant a temps. La resta del risc es manté","Share of expected impact avoidable through timely review. Remaining risk persists"),
 l("Coste diario de añadir capacidad por encima de seis revisiones por hora. La capacidad extra debe compensar su coste","Cost diari d’afegir capacitat per sobre de sis revisions per hora. La capacitat extra ha de compensar el seu cost","Daily cost of adding capacity above six reviews per hour. Extra capacity must justify its cost")];
 const ranges=Array.from(controls.querySelectorAll("input[type=range]"));
 const base=ranges.map(r=>Number(r.value)),selects=[];
 const num=v=>new Intl.NumberFormat(ix===2?"en-IE":ix===1?"ca-ES":"es-ES",{maximumFractionDigits:2}).format(v);
 const eur=v=>new Intl.NumberFormat(ix===2?"en-IE":"es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:2}).format(v);
 ranges.forEach((range,i)=>{
  const unit=range.closest(".lp-control-unit"),original=range.closest("label");
  if(!unit||!original)return;
  original.classList.add("tower-engine-label");original.setAttribute("aria-hidden","true");range.tabIndex=-1;
  unit.querySelector(".lp-meaning")?.remove();
  const label=el("label","tower-control-title",titles[i]);label.htmlFor="tower-select-"+i;
  const select=el("select","tower-control-select");select.id=label.htmlFor;
  const d=definitions[i];
  for(let n=Number(range.min);n<=Number(range.max)+1e-8;n+=Number(range.step)){
   const v=Number(n.toFixed(8));const suffix=d.unit==="pct"?" %":"";
   const option=el("option","",d.unit==="eur"?eur(v):num(v)+suffix);option.value=String(v);select.append(option);
  }
  select.value=range.value;selects.push(select);
  select.addEventListener("change",()=>{range.value=select.value;range.dispatchEvent(new Event("input",{bubbles:true}));range.dispatchEvent(new Event("change",{bubbles:true}));});
  const info=el("details","tower-more");info.append(el("summary","",helps[i]),el("p","",explanations[i]));
  unit.prepend(label,select);unit.append(info);
 });
 document.getElementById("reset").addEventListener("click",()=>selects.forEach((s,i)=>s.value=ranges[i].value));
 const initial=LOG_MODELS.journeyLog0.run(...base);
 const val=(rows,key)=>rows.find(m=>m.key===key).value;
 const analysis=el("div","tower-analysis"),conclusion=el("section","tower-conclusion");
 outcome.querySelector("h2").textContent=l("Análisis del escenario inicial y modelizado","Anàlisi de l’escenari inicial i modelitzat","Starting and modelled scenario analysis");
 outcome.querySelector(".lp-result-note")?.after(analysis,conclusion);
 function renderTowerResult(){
  const now=ranges.map(r=>Number(r.value)),result=LOG_MODELS.journeyLog0.run(...now);
  const a=val(initial,"pending"),b=val(result,"pending"),ca=val(initial,"totalCost"),cb=val(result,"totalCost");
  analysis.replaceChildren();
  for(const [title,inputs,remaining,cost] of [[l("Escenario inicial","Escenari inicial","Starting scenario"),base,a,ca],[l("Tu escenario modelizado","El teu escenari modelitzat","Your modelled scenario"),now,b,cb]]){
   const card=el("article");card.append(el("h3","",title));const ul=el("ul");
   for(const [label,value] of [[l("Incidencias diarias","Incidències diàries","Daily exceptions"),num(inputs[0])],[l("Revisiones por hora","Revisions per hora","Reviews per hour"),num(inputs[1])],[l("Incidencias pendientes","Incidències pendents","Outstanding exceptions"),num(remaining)],[l("Coste diario estimado","Cost diari estimat","Estimated daily cost"),eur(cost)]]){
    const li=el("li");li.append(el("strong","",label+": "),document.createTextNode(value));ul.append(li);
   }card.append(ul);analysis.append(card);
  }
  const backlog=b<a?l("Las incidencias pendientes disminuyen en ","Les incidències pendents disminueixen en ","Outstanding exceptions decrease by ")+num(a-b):b>a?l("Las incidencias pendientes aumentan en ","Les incidències pendents augmenten en ","Outstanding exceptions increase by ")+num(b-a):l("Las incidencias pendientes se mantienen","Les incidències pendents es mantenen","Outstanding exceptions remain unchanged");
  const cost=cb<ca?l("El coste diario modelizado disminuye en ","El cost diari modelitzat disminueix en ","Modelled daily cost decreases by ")+eur(ca-cb):cb>ca?l("El coste diario modelizado aumenta en ","El cost diari modelitzat augmenta en ","Modelled daily cost increases by ")+eur(cb-ca):l("El coste diario modelizado no cambia","El cost diari modelitzat no canvia","Modelled daily cost remains unchanged");
  const assumption=now.slice(2).some((v,i)=>v!==base[i+2]);
  const caveat=assumption?l(" También has cambiado hipótesis económicas o de eficacia, por lo que la diferencia no equivale a una mejora operativa demostrada."," També has canviat hipòtesis econòmiques o d’eficàcia, de manera que la diferència no equival a una millora operativa demostrada."," You also changed economic or effectiveness assumptions, so the difference is not a demonstrated operational improvement."):"";
  conclusion.replaceChildren(el("h3","",l("Conclusión","Conclusió","Conclusion")),el("p","",backlog+". "+cost+"."+caveat));
  metrics.querySelector(".j-decision-summary")?.remove();
  const decision=el("section","tower-decision"),ul=el("ul");
  decision.append(el("h3","",l("¿Qué decisión podrías llegar a tomar?","Quina decisió podries arribar a prendre?","What decision could you make?")));
  const first=b>0?l("Valorar refuerzo o redistribución de capacidad para reducir las "+num(b)+" incidencias pendientes del escenario","Valorar reforç o redistribució de capacitat per reduir les "+num(b)+" incidències pendents de l’escenari","Consider extra or redistributed capacity to reduce the "+num(b)+" outstanding exceptions in the scenario"):l("Mantener cobertura suficiente para revisar las incidencias del escenario y comprobar su coste","Mantenir cobertura suficient per revisar les incidències de l’escenari i comprovar-ne el cost","Maintain enough coverage to review the scenario’s exceptions and check its cost");
  const second=cb>ca?l("Revisar si el mayor coste del escenario se justifica por el nivel de servicio o riesgo evitado","Revisar si el cost superior de l’escenari es justifica pel nivell de servei o risc evitat","Assess whether the higher scenario cost is justified by service levels or avoided risk"):l("Validar el coste modelizado con datos de la empresa antes de decidir","Validar el cost modelitzat amb dades de l’empresa abans de decidir","Validate the modelled cost against company data before deciding");
  for(const t of [first,second,l("Priorizar las incidencias de mayor impacto y fijar un umbral de trabajo pendiente","Prioritzar les incidències de més impacte i fixar un llindar de feina pendent","Prioritise higher-impact exceptions and set a backlog threshold")])ul.append(el("li","",t));
  decision.append(ul);metrics.append(decision);
 }
 controls.querySelector(".lp-apply").addEventListener("click",renderTowerResult);
}

const spec=presentationFor(new URLSearchParams(location.search).get("case"));

function editorialTower(spec){
 const head=document.querySelector(".j-try-head"),sim=document.querySelector(".j-simulator"),controls=document.getElementById("adjust"),oldResults=document.getElementById("outcome"),next=document.querySelector(".j-next"),end=document.querySelector(".j-end");
 if(!head||!sim||!controls||!oldResults||!next||!end)return;
 const lang=document.documentElement.lang,ix=Math.max(0,["es","ca","en"].indexOf(lang)),l=(a,b,c)=>[a,b,c][ix],loc=l("es-ES","ca-ES","en-IE");
 const title=head.querySelector("h1").textContent,deep=next.querySelector("a[data-demo-event=layer3_open]")?.cloneNode(true),contact=end.querySelector("a.j-btn")?.cloneNode(true);
 const ranges=[...controls.querySelectorAll("input[type=range]")],base=ranges.map(x=>+x.value),defs=LOG_MODELS.journeyLog0.inputs;
 if(ranges.length!==5)return;
 const n=v=>new Intl.NumberFormat(loc,{maximumFractionDigits:1}).format(v),money=v=>new Intl.NumberFormat(loc,{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(v);
 const E=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!==undefined)a.textContent=txt;return a};
 const list=(items,cls="")=>{const u=E("ul",cls);items.forEach(t=>u.append(E("li","",t)));return u};
 const heading=(t)=>E("h2","et-heading",t);
 const section=(cls)=>E("section","et-band "+cls);
 const icon=(kind)=>{
 const v=E("span","et-icon");v.setAttribute("aria-hidden","true");
 const paths={
 warning:'<path d="M10.3 4.9 2.4 18.5A1.7 1.7 0 0 0 3.9 21h16.2a1.7 1.7 0 0 0 1.5-2.5L13.7 4.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4.5"/><circle cx="12" cy="17" r=".65" fill="currentColor"/>',
 bars:'<path d="M3 4v17h18"/><rect x="6" y="13" width="3" height="5" rx=".5"/><rect x="11" y="10" width="3" height="8" rx=".5"/><rect x="16" y="7" width="3" height="11" rx=".5"/>',
 gear:'<path d="M10 2h4l.6 3.1 1.8.8 2.7-1.8 2.8 2.8-1.8 2.7.8 1.8 3.1.6v4l-3.1.6-.8 1.8 1.8 2.7-2.8 2.8-2.7-1.8-1.8.8L14 26h-4l-.6-3.1-1.8-.8-2.7 1.8-2.8-2.8 1.8-2.7-.8-1.8L0 16v-4l3.1-.6.8-1.8-1.8-2.7 2.8-2.8 2.7 1.8 1.8-.8Z" transform="translate(2.4 .8) scale(.8)"/><circle cx="12" cy="12" r="3.5"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="m12 12 9-9m-4 0h4v4"/>',
 document:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
 down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',up:'<path d="M12 20V5m-6 6 6-6 6 6"/>',equal:'<path d="M5 9h14M5 15h14"/>'
 };v.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(paths[kind]||paths.target)+'</svg>';return v;
 };
 document.body.dataset.editorialTower="true";
 const brand=document.querySelector(".j-brand"),brandImage=brand?.querySelector("img");
 if(brand&&brandImage){const fallback=E("span","et-brand-fallback");fallback.setAttribute("aria-hidden","true");fallback.innerHTML='<svg viewBox="0 0 48 48" width="48" height="48" fill="currentColor"><rect x="6" y="29" width="8" height="13" rx="1"/><rect x="20" y="19" width="8" height="23" rx="1"/><rect x="34" y="6" width="8" height="36" rx="1"/></svg>';brandImage.after(fallback);const fail=()=>brand.classList.add("et-logo-failed");brandImage.addEventListener("error",fail);if(brandImage.complete&&!brandImage.naturalWidth)fail();}
 const style=E("style");style.textContent=`
 body[data-editorial-tower] {--et-ink:#102b3b;--et-teal:#205655;--et-sage:#8cad78;--et-serif:var(--font-display,Georgia,serif);background:#faf9f7}
 body[data-editorial-tower] main>.j-width{max-width:none!important;width:100%!important;padding:0!important;margin:0!important}
 body[data-editorial-tower] .j-breadcrumb{max-width:1320px;margin:12px auto!important;padding:0 28px}
 body[data-editorial-tower] .j-try-head,body[data-editorial-tower] .j-simulator,body[data-editorial-tower] .j-next,body[data-editorial-tower] .j-end{display:none!important}
 .et-root{color:var(--et-ink);font-family:var(--font-body,Inter,Arial,sans-serif);font-size:15px;line-height:1.55;background:#faf9f7}
 .et-root *{box-sizing:border-box}.et-root p{margin:0;color:inherit}.et-root h1,.et-root h2,.et-root h3{font-family:var(--et-serif);font-weight:600;letter-spacing:-.03em;color:var(--et-ink);line-height:1.2;margin:0}
 .et-hero{background:#205655;color:white;padding:clamp(25px,4vw,47px) 25px;text-align:center}.et-hero h1{font-size:clamp(32px,4vw,54px);max-width:1320px;margin:auto;color:white!important}
 .et-band{padding:27px max(28px,calc((100% - 1320px)/2));width:100%}.et-heading{text-align:center;font-size:clamp(26px,3vw,37px);margin:0 0 20px!important}.et-context .et-heading,.et-model .et-heading{display:flex;align-items:center;justify-content:center;gap:22px}.et-context .et-heading:before,.et-context .et-heading:after,.et-model .et-heading:before,.et-model .et-heading:after{content:"";height:1px;background:#c5ccca;width:clamp(20px,14vw,200px)}
 .et-context ul{max-width:950px;margin:0 auto;padding-left:28px;display:grid;gap:5px;font-size:clamp(15px,1.3vw,18px)}.et-root li::marker{color:#205655}
 .et-problem{background:#f1eeea}.et-pair{display:grid;grid-template-columns:1fr 1fr;gap:24px}.et-card{min-width:0;border:1px solid #ded5cb;border-radius:12px;background:#f8f4ef;padding:25px;display:flex;align-items:center;gap:22px}.et-card+ .et-card{background:#e8efe7;border-color:#cddacf}.et-card h3{font-size:29px;margin-bottom:8px}.et-card p{font-size:17px}.et-icon{display:inline-flex;flex:none;width:52px;color:#245a54;align-items:center;justify-content:center}.et-icon svg{width:37px;height:37px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.et-card:first-child .et-icon{color:#785d42}.et-card>div{border-left:1px solid #c7cbc5;padding-left:22px}
 .et-model{padding-bottom:18px}.et-model-box{max-width:1000px;margin:auto;display:grid;grid-template-columns:minmax(180px,.7fr) 1.6fr;align-items:center;gap:25px;background:#edf2ed;border:1px solid #dfe8de;border-radius:12px;padding:20px 30px}.et-model-label{display:flex;align-items:center;gap:15px}.et-model-label h3{font-size:25px}.et-model-box ul{border-left:1px solid #b9c9bf;margin:0;padding:0 0 0 32px;display:grid;gap:3px}
 .et-work{display:grid;grid-template-columns:minmax(245px, .75fr) minmax(0,2fr);gap:15px;align-items:start;padding-top:12px;padding-bottom:15px}.et-controls,.et-results{background:#f2efeb;border:1px solid #e8e3dd;border-radius:12px;padding:15px;min-width:0}.et-controls h2,.et-results h2{font-size:clamp(22px,2.2vw,30px);margin:0 0 12px}.et-controls .j-control{display:grid;grid-template-columns:1fr auto;gap:8px;padding:12px 0;margin:0;border-bottom:1px solid #e2e0da;font-size:14px}.et-controls .j-control output{font-size:16px;background:white;border:1px solid #d2d7d0;padding:3px 7px;border-radius:5px}.et-controls .j-control input{accent-color:#205655;width:100%}.et-controls .j-control small{font-size:11px}.et-controls .et-control-note{font-size:13px;color:#52686a;margin:0 0 6px}.et-controls #reset{margin:14px 0 0;width:100%;border:1px solid #b8c5bd;background:white;border-radius:5px;padding:10px;color:#205655;font-weight:650;cursor:pointer}
 .et-results-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.et-chart{border:1px solid #e5e0da;background:#fffefa;border-radius:9px;padding:12px;min-width:0}.et-chart h3{font-size:clamp(17px,1.7vw,23px)}.et-chart-top{display:flex;justify-content:space-between;align-items:start;gap:6px}.et-change{font-size:13px;font-weight:700;white-space:nowrap;color:#386b39;background:#e6efdc;padding:4px 7px;border-radius:5px}.et-change.bad{color:#9e4336;background:#f7e7e2}.et-chart svg{display:block;width:100%;height:auto;overflow:visible}.et-chart svg text{font-family:var(--font-body,Arial,sans-serif);font-size:11px;fill:#25353b}.et-chart svg .value{font-weight:700;font-size:13px}.et-chart p{font-size:12px;color:#5a6c6d}.et-trend{grid-column:1/-1}.et-legend{display:flex;flex-wrap:wrap;gap:15px;font-size:12px;margin:5px 0 0}.et-legend span:before{content:"";display:inline-block;width:17px;height:3px;vertical-align:middle;background:#205655;margin-right:6px}.et-legend span+span:before{background:#8cad78}
 .et-insight{max-width:1100px;margin:0 auto 8px;padding:13px 20px;background:#e9efe6;border-radius:9px;display:flex;align-items:center;justify-content:center;gap:12px;font-weight:650;color:#234b40}.et-insight .et-icon{width:32px}.et-insight .et-icon svg{width:28px;height:28px}
 .et-endgrid{display:grid;grid-template-columns:1.1fr 1fr;gap:26px;padding-top:15px}.et-endgrid h2{font-size:clamp(23px,2.5vw,33px);margin:0 0 15px}.et-endgrid ul{padding-left:22px;margin:0;display:grid;gap:9px}.et-rules{border-left:1px solid #d5dad3;padding-left:25px}.et-rules ul{background:#f1eee9;border-radius:10px;padding:17px 20px 17px 35px;font-size:14px}
 .et-cta{background:linear-gradient(110deg,#205655,#153e42);color:white;display:flex;align-items:center;justify-content:space-between;gap:22px;flex-wrap:wrap}.et-cta h2{font-size:30px;color:white!important;margin-bottom:6px}.et-cta p{color:#e4eeee}.et-actions{display:flex;gap:10px;flex-wrap:wrap}.et-actions a{background:#f1f5ed!important;color:#163d3b!important;border:1px solid #f1f5ed;padding:12px 16px;border-radius:5px;font-size:14px;font-weight:650;text-decoration:none}.et-actions a+ a{background:transparent!important;color:white!important}
 @media(max-width:850px){.et-work,.et-pair,.et-endgrid{grid-template-columns:1fr}.et-rules{border-left:0;padding-left:0}.et-model-box{grid-template-columns:1fr}.et-model-box ul{border-left:0;padding-left:23px}.et-band{padding-left:20px;padding-right:20px}.et-controls .j-control{padding:9px 0}}
 @media(max-width:480px){.et-results-grid{grid-template-columns:1fr}.et-trend{grid-column:auto}.et-card{padding:17px;gap:12px}.et-card>div{padding-left:12px}.et-card .et-icon{width:32px}.et-card .et-icon svg{width:28px}}

 /* Editorial spacing and visual polish, isolated to SC01-P07. */
 .et-root{font-size:18px;line-height:1.6}
 .et-hero{padding:clamp(30px,4vw,55px) 25px}
 .et-band{padding-top:48px;padding-bottom:48px}
 .et-heading{font-size:clamp(30px,3.2vw,43px);margin-bottom:28px!important}
 .et-context ul{font-size:clamp(18px,1.55vw,21px);gap:10px}
 .et-pair{gap:28px}
 .et-card{padding:34px;gap:26px;min-height:180px;background:#fcf1ef;border-color:#e6c6bf;box-shadow:0 4px 16px #38232007}
 .et-card:first-child h3,.et-card:first-child .et-icon{color:#a44940}
 .et-card+.et-card{background:#edf5eb;border-color:#c8dfc7}
 .et-card+.et-card h3,.et-card+.et-card .et-icon{color:#337147}
 .et-card h3{font-size:34px;margin-bottom:12px}
 .et-card p{font-size:19px;line-height:1.55}
 .et-card .et-icon{width:80px;height:80px;border-radius:20px;background:#f6ddd7}
 .et-card+.et-card .et-icon{background:#dcebd8}
 .et-icon svg{width:48px;height:48px;stroke-width:1.8}
 .et-model{padding-bottom:32px}.et-model-box{max-width:1120px;padding:32px 38px;gap:32px}
 .et-model-label h3{font-size:29px}.et-model-box ul{gap:8px;font-size:18px}
 .et-work{gap:24px;padding-top:20px;padding-bottom:32px;grid-template-columns:minmax(285px,.8fr) minmax(0,2fr)}
 .et-controls,.et-results{padding:24px;box-shadow:0 5px 22px #19362d08}
 .et-controls h2,.et-results h2{font-size:clamp(26px,2.4vw,34px);margin-bottom:20px}
 .et-controls .et-control-note{font-size:16px;line-height:1.5;margin-bottom:12px}
 .et-controls .j-control{font-size:16px;padding:19px 0;gap:12px}
 .et-controls .j-control output{font-size:19px;padding:5px 9px}
 .et-controls .j-control small{font-size:13px}
 .et-controls #reset{font-size:16px;padding:13px;margin-top:20px}
 .et-results-grid{gap:17px}
 .et-chart{padding:17px;background:#fff;border-color:#dfdfd8;box-shadow:0 3px 12px #20362e06}
 .et-chart-top{flex-wrap:wrap;align-items:center;margin-bottom:10px}
 .et-chart h3{font-size:clamp(21px,1.8vw,26px)}
 .et-change{font-size:15px;padding:5px 9px}
 .et-chart svg text{font-size:12px}.et-chart svg .value{font-size:15px}
 .et-chart p{font-size:14px;line-height:1.5;margin-top:8px}
 .et-legend{font-size:15px;gap:18px;margin-top:12px}
 .et-chart .et-hover{cursor:crosshair;outline:none}
 .et-chart .et-hover:focus{stroke:#203d39;stroke-width:2}
 .et-chart .et-area{opacity:.22;transition:opacity .15s}
 .et-chart .et-area:hover{opacity:.42}
 .et-chart .et-tooltip{font-size:15px;min-height:3em;margin:10px 0 3px;padding:10px 14px;background:#edf3ee;border:1px solid #d5e4d7;border-radius:7px;color:#234b40;font-weight:600}
 .et-insight{padding:20px 26px;font-size:19px;max-width:1200px;gap:16px}
 .et-insight .et-icon{width:44px}.et-insight .et-icon svg{width:40px;height:40px}
 .et-endgrid{gap:40px;padding-top:32px}.et-endgrid h2{font-size:clamp(27px,2.6vw,36px);margin-bottom:24px}
 .et-endgrid ul{gap:13px;font-size:18px}
 .et-endgrid>section:first-child ul{padding:0;list-style:none}
 .et-endgrid>section:first-child li{position:relative;padding:15px 16px 15px 49px;border:1px solid #dbe5d8;background:#f5f8f2;border-radius:9px;line-height:1.45}
 .et-endgrid>section:first-child li:before{content:"→";position:absolute;left:15px;top:15px;color:#337147;background:#e1ebdd;width:25px;height:25px;border-radius:50%;text-align:center;font-weight:700;line-height:25px}
 .et-rules{padding-left:32px}.et-rules ul{font-size:16px;padding:24px 25px 24px 42px}
 .et-cta{padding-top:38px;padding-bottom:38px}.et-cta h2{font-size:35px}.et-actions a{font-size:16px;padding:14px 20px}
 @media(max-width:1000px){.et-work{grid-template-columns:1fr}.et-controls{display:grid;grid-template-columns:1fr 1fr;gap:0 24px}.et-controls h2,.et-controls .et-control-note,.et-controls #reset{grid-column:1/-1}}
 @media(max-width:850px){.et-band{padding-top:32px;padding-bottom:32px}.et-card{min-height:0;padding:24px}.et-rules{padding-left:0}.et-model-box{padding:24px}.et-endgrid{gap:28px}}
 @media(max-width:580px){.et-controls{display:block}.et-controls,.et-results{padding:15px}.et-results-grid{grid-template-columns:1fr}.et-trend{grid-column:auto}.et-card .et-icon{width:54px;height:54px;border-radius:13px}.et-card .et-icon svg{width:36px;height:36px}.et-card h3{font-size:28px}.et-card p{font-size:17px}.et-chart .et-tooltip{font-size:13px}.et-chart svg text{font-size:11px}}

 /* V3: balanced charts, explanatory callouts and aligned decision cards */
 .et-root .et-band{box-sizing:border-box;padding-left:max(32px,calc((100% - 1320px)/2));padding-right:max(32px,calc((100% - 1320px)/2))}
 .et-root .et-work{grid-template-columns:minmax(265px,.77fr) minmax(0,2fr);gap:24px}
 .et-root .et-results-grid{grid-template-columns:repeat(2,minmax(0,1fr));align-items:stretch}
 .et-root .et-chart{display:flex;flex-direction:column;gap:12px;padding:22px;overflow:hidden;border:1px solid #dfe5df;border-radius:13px;background:linear-gradient(180deg,#fff,#fbfcfa)}
 .et-root .et-chart-top{min-height:64px;align-items:flex-start;justify-content:space-between;margin:0;gap:9px}
 .et-root .et-chart-top h3{flex:1 1 155px;line-height:1.23}
 .et-root .et-chart .et-plot{width:100%;margin:auto 0;min-width:0}
 .et-root .et-chart svg{width:100%;height:auto;overflow:hidden}
 .et-root .et-chart .et-caption{font-size:14px;line-height:1.5;color:#516765;margin-top:auto;padding-top:10px;border-top:1px solid #e6e9e3}
 .et-root .et-chart .et-bar-labels{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;padding:0 6px}
 .et-root .et-bar-labels span{font-size:13px;line-height:1.3;color:#526662;font-weight:600}
 .et-root .et-bar-labels strong{display:block;font-size:20px;color:#143c3c;font-variant-numeric:tabular-nums;margin-bottom:4px}
 .et-root .et-chart svg .et-hover{outline:none!important;stroke:none!important}
 .et-root .et-chart svg .et-hover:focus-visible{stroke:#456b62!important;stroke-dasharray:3 4;stroke-width:1!important}
 .et-root .et-trend-key{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .et-root .et-trend-key article{background:#edf3f1;border-radius:9px;padding:12px;min-width:0;border-top:3px solid #205655}
 .et-root .et-trend-key article:nth-child(2){background:#f0f5eb;border-color:#78a46c}
 .et-root .et-trend-key article:nth-child(3){background:#f3f5ef;border-color:#63945a}
 .et-root .et-trend-key article.bad{background:#fcf0ed;border-color:#be6c5e}
 .et-root .et-trend-key b{font-size:15px;display:block;color:#193e3b}
 .et-root .et-trend-key strong{display:block;font:600 clamp(25px,2.4vw,36px)/1.2 var(--et-serif);margin:7px 0;color:#205655}
 .et-root .et-trend-key p{font-size:13px;line-height:1.45;margin:0;color:#49615a}
 .et-root .et-tooltip{min-height:0;margin:0;font-size:14px}
 .et-root .et-endgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:stretch;padding-top:30px}
 .et-root .et-endgrid>section{min-width:0;display:flex;flex-direction:column;padding:30px;border-radius:14px;border:1px solid #c9dec8;background:#eaf3e7;box-shadow:0 5px 16px #17382c08}
 .et-root .et-endgrid>section.et-rules{background:#edf1f3;border:1px solid #d0dde2}
 .et-root .et-endgrid>section h2{display:flex;align-items:center;gap:13px;min-height:60px;font-size:clamp(25px,2.35vw,33px);line-height:1.2;margin:0 0 20px}
 .et-root .et-endgrid h2 .et-icon{width:48px;height:48px;border-radius:12px;background:#d6e8d4}
 .et-root .et-endgrid h2 .et-icon svg{width:30px;height:30px}
 .et-root .et-endgrid .et-rules h2 .et-icon{background:#dce7ec;color:#426477}
 .et-root .et-endgrid>section ul{display:grid;align-content:start;gap:10px;padding:0;margin:0;background:transparent;list-style:none;border-radius:0;font-size:16px;flex:1}
 .et-root .et-endgrid>section li{position:relative;line-height:1.45;background:#ffffffb8;border:1px solid #ffffff;border-radius:8px;padding:13px 15px 13px 46px;min-height:52px}
 .et-root .et-endgrid>section li:before{content:"→";position:absolute;left:13px;top:13px;width:23px;height:23px;line-height:23px;text-align:center;border-radius:50%;background:#dcebd8;color:#316c47;font-weight:700}
 .et-root .et-endgrid>.et-rules li:before{content:"•";background:#dae6ed;color:#426477}
 @media(max-width:1050px){.et-root .et-work{grid-template-columns:1fr}}
 @media(max-width:850px){.et-root .et-band{padding-left:22px;padding-right:22px}.et-root .et-endgrid{grid-template-columns:1fr}.et-root .et-endgrid>section h2{min-height:0}}
 @media(max-width:620px){.et-root .et-results-grid{grid-template-columns:1fr}.et-root .et-trend-key{grid-template-columns:1fr}.et-root .et-chart{padding:16px}.et-root .et-endgrid>section{padding:20px}.et-root .et-chart-top{min-height:0}.et-root .et-band{padding-left:16px;padding-right:16px}}

 /* V4 final details */
 body[data-editorial-tower] .j-brand img{display:block!important;visibility:visible!important;opacity:1!important;object-fit:contain;flex:0 0 auto;width:76px!important;height:48px!important}
 body[data-editorial-tower] .j-brand .et-brand-fallback{display:none;width:48px;height:48px;flex:none;color:inherit}
 body[data-editorial-tower] .j-brand.et-logo-failed img{display:none!important}
 body[data-editorial-tower] .j-brand.et-logo-failed .et-brand-fallback{display:inline-flex}
 .et-root .et-icon{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-sizing:border-box}
 .et-root .et-icon svg{display:block;flex:none;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.65}
 .et-root .et-model-label .et-icon{width:64px;height:64px;border-radius:16px;background:#dce8df}
 .et-root .et-model-label .et-icon svg{width:40px;height:40px}
 .et-root .et-card .et-icon svg{width:48px;height:48px}
 .et-root .et-horizon{display:flex;align-items:center;gap:8px;align-self:flex-start;border:1px solid #d5e0dc;border-radius:6px;padding:8px 14px;color:#365c53;background:#edf3ef;font-size:15px;font-weight:600;line-height:1.3}
 .et-root .et-trend-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:8px}
 .et-root .et-trend-head h3{flex:1 1 250px}
 .et-root .et-insight{display:grid;grid-template-columns:minmax(210px,1.15fr) minmax(0,1fr) minmax(0,1fr);align-items:stretch;gap:0;max-width:none;margin:0;padding:0;overflow:hidden;text-align:left;background:#f3f5f2;border:1px solid #d7e1d8;box-shadow:0 4px 16px #17382c08;border-radius:13px;font-weight:400}
 .et-root .et-insight-heading{display:flex;align-items:center;gap:15px;padding:24px;background:#e8efea}
 .et-root .et-insight-heading .et-icon{width:52px;height:52px;border-radius:13px;background:#d6e5dc;color:#205655}
 .et-root .et-insight-heading .et-icon svg{width:34px;height:34px}
 .et-root .et-insight-heading h3{font-size:clamp(21px,2vw,28px);line-height:1.22}
 .et-root .et-insight-heading p{font-size:13px;font-weight:500;color:#526960;margin-top:5px}
 .et-root .et-insight-metric{display:flex;flex-direction:column;justify-content:center;padding:23px 26px;border-left:1px solid #d7e1d8;min-width:0;background:#f9fbf8}
 .et-root .et-insight-metric.good{background:#edf5eb;color:#337147}
 .et-root .et-insight-metric.bad{background:#fbefed;color:#a44940}
 .et-root .et-insight-metric.neutral{background:#f1f3f2;color:#53645f}
 .et-root .et-insight-metric .et-delta-value{display:flex;align-items:center;gap:9px;font:600 clamp(28px,3vw,42px)/1.1 var(--et-serif);font-variant-numeric:tabular-nums}
 .et-root .et-insight-metric .et-icon{width:28px;height:28px;color:inherit}
 .et-root .et-insight-metric .et-icon svg{width:24px;height:24px}
 .et-root .et-insight-metric p{color:#344d47;font-size:15px;font-weight:600;line-height:1.35;margin-top:8px}
 .et-root .et-insight-metric small{font-size:12px;color:#50635e;margin-top:5px}
 @media(max-width:850px){.et-root .et-insight{grid-template-columns:repeat(2,minmax(0,1fr))}.et-root .et-insight-heading{grid-column:1/-1}.et-root .et-insight-metric{border-top:1px solid #d7e1d8;padding:18px}.et-root .et-insight-metric:nth-child(2){border-left:0}}
 @media(max-width:480px){.et-root .et-insight{grid-template-columns:1fr}.et-root .et-insight-metric{border-left:0}.et-root .et-card .et-icon svg{width:34px;height:34px}}
 
 body[data-editorial-tower] .et-root .et-delta-value,body[data-editorial-tower] .et-root .et-insight-metric .et-delta-value{font-family:var(--font-body,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif);font-weight:650;font-variant-numeric:tabular-nums;letter-spacing:-.025em}
 body[data-editorial-tower] .et-root .et-icon svg{display:block;overflow:hidden;flex-shrink:0}
`;style.textContent+=finalPresentationCSS;document.head.append(style);
 const root=E("div","et-root"),hero=E("section","et-hero");hero.append(E("h1","",title));root.append(hero);
 const context=section("et-context");context.append(heading(l("Contexto","Context","Context")),list([l("Cada día llegan incidencias de transporte que requieren revisión.","Cada dia arriben incidències de transport que requereixen revisió.","Transport exceptions arrive every day and require review."),l("El equipo dispone de una capacidad de revisión limitada.","L’equip disposa d’una capacitat de revisió limitada.","The team has limited review capacity."),l("Las incidencias no revisadas pueden generar costes, retrasos y trabajo pendiente.","Les incidències no revisades poden generar costos, retards i feina pendent.","Unreviewed exceptions can lead to costs, delays and outstanding work.")]));const baselineRows=LOG_MODELS.journeyLog0.run(...base);
 context.append(startingPanel([{label:l("Incidencias pendientes / día","Incidències pendents / dia","Outstanding exceptions / day"),value:n(baselineRows.find(m=>m.key==="pending").value)},{label:l("Coste esperado / día","Cost esperat / dia","Expected cost / day"),value:money(baselineRows.find(m=>m.key==="totalCost").value)}],l,"capacity"));root.append(context);
 const prob=section("et-problem"),pair=E("div","et-pair");prob.append(heading(l("¿Qué cambiaría si ajustásemos la capacidad de revisión?","Què canviaria si ajustéssim la capacitat de revisió?","What would change if we adjusted review capacity?")),pair);
 [[l("Problema","Problema","Problem"),spec.problem[ix],"warning"],[l("Solución","Solució","Solution"),l("Ajustar la capacidad de revisión para reducir incidencias pendientes y valorar el coste esperado.","Ajustar la capacitat de revisió per reduir incidències pendents i valorar el cost esperat.","Adjust review capacity to reduce outstanding exceptions and assess expected cost."),"bars"]].forEach(([t,p,k])=>{const c=E("article","et-card"),d=E("div");d.append(E("h3","",t),E("p","",p));c.append(icon(k),d);pair.append(c)});root.append(prob);
 const model=section("et-model"),mb=E("div","et-model-box"),ml=E("div","et-model-label");ml.append(icon("gear"),E("h3","",l("Qué considera el modelo","Què considera el model","What the model considers")));mb.append(ml,list([l("Volumen diario de incidencias recibidas","Volum diari d’incidències rebudes","Daily volume of incoming exceptions"),l("Capacidad de revisión: seis horas de equipo al día","Capacitat de revisió: sis hores d’equip al dia","Review capacity: six team-hours per day"),l("Coste esperado por incidencia pendiente","Cost esperat per incidència pendent","Expected cost per outstanding exception"),l("Impacto evitable con una revisión a tiempo","Impacte evitable amb una revisió a temps","Impact avoidable with timely review"),l("Coste del equipo y del refuerzo de capacidad","Cost de l’equip i del reforç de capacitat","Team and additional capacity costs")]));model.append(heading(l("Modelización de escenarios","Modelització d’escenaris","Scenario modelling")),mb);root.append(model);
 const work=section("et-work"),panel=E("section","et-controls"),results=E("section","et-results"),grid=E("div","et-results-grid");panel.id="editorial-adjust";results.id="editorial-outcome";panel.append(E("h2","",l("Ajusta el escenario","Ajusta l’escenari","Adjust the scenario")),E("p","et-control-note",l("Modifica las variables y observa la comparativa al instante.","Modifica les variables i observa la comparativa a l’instant.","Change inputs and see the comparison instantly.")));
 ranges.forEach((r,i)=>{const label=r.closest("label");panel.append(label);r.setAttribute("aria-label",defs[i].label[lang]||defs[i].label.es)});const reset=document.getElementById("reset");panel.append(reset);
 results.append(E("h2","",l("Resultados: comparación de escenarios","Resultats: comparació d’escenaris","Results: scenario comparison")),grid);work.append(panel,results);root.append(work);
 const insight=E("div","et-insight"),insHeading=E("div","et-insight-heading"),insCopy=E("div"),incMetric=E("div","et-insight-metric"),costMetric=E("div","et-insight-metric");
 insCopy.append(E("h3","",l("Impacto de tu escenario","Impacte del teu escenari","Impact of your scenario")),E("p","",l("Comparación con la situación inicial","Comparació amb la situació inicial","Compared with the starting situation")));insHeading.append(icon("target"),insCopy);insight.append(insHeading,incMetric,costMetric);insight.setAttribute("aria-live","polite");const insBand=section("et-insight-band");insBand.style.paddingTop="0";insBand.style.paddingBottom="10px";insBand.append(insight);root.append(insBand);
 const bottom=section("et-endgrid"),dec=E("section"),rules=E("section","et-rules"),dl=E("ul");dec.append(E("h2","",l("Conclusiones y decisiones a tomar","Conclusions i decisions a prendre","Conclusions and decisions")),dl);rules.append(E("h2","",l("Reglas del caso","Regles del cas","Case rules")),list([l("Ejemplo parametrizable: los resultados no son ahorros garantizados.","Exemple parametritzable: els resultats no són estalvis garantits.","Parameterized example: results are not guaranteed savings."),l("Seis horas de revisión al día; coste fijo de equipo: 180 €/día.","Sis hores de revisió al dia; cost fix d’equip: 180 €/dia.","Six review hours per day; fixed team cost: €180/day."),l("El coste total incluye riesgo pendiente, riesgo residual tras revisar y refuerzo.","El cost total inclou risc pendent, risc residual i reforç.","Total cost includes outstanding risk, residual reviewed risk and extra capacity."),l("Validar las hipótesis con datos reales antes de decidir.","Validar les hipòtesis amb dades reals abans de decidir.","Validate assumptions with actual data before deciding.")]));dec.querySelector("h2").prepend(icon("target"));rules.querySelector("h2").prepend(icon("document"));bottom.append(dec,rules);root.append(bottom);
 const cta=section("et-cta"),copy=E("div"),actions=E("div","et-actions");copy.append(E("h2","",l("Contactar con SC-Analytics","Contactar amb SC-Analytics","Contact SC-Analytics")),E("p","",l("Analiza tus escenarios de logística y toma decisiones basadas en datos.","Analitza els teus escenaris logístics i pren decisions basades en dades.","Analyse logistics scenarios and make data-driven decisions.")));if(contact){contact.textContent=l("Solicitar una demo →","Sol·licitar una demo →","Request a demo →");actions.append(contact)}if(deep){deep.textContent=l("Explorar la solución completa →","Explorar la solució completa →","Explore the full solution →");actions.append(deep)}cta.append(copy,actions);root.append(cta);head.before(root);
 const actual=l("Baseline actual","Escenari actual","Current baseline"),proposed=l("Escenario propuesto","Escenari proposat","Proposed scenario");
 const val=(rows,key)=>rows.find(m=>m.key===key).value,initial=LOG_MODELS.journeyLog0.run(...base);
 const svg=(content,w,h)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img">'+content+'</svg>';

 function nice(v){const raw=Math.max(v,1)/4,p=Math.pow(10,Math.floor(Math.log10(raw))),q=raw/p;return Math.max(1,(q<=1?1:q<=2?2:q<=2.5?2.5:q<=5?5:10)*p);}
 function bar(title,a,b,format,desc){
  const card=E("article","et-chart"),top=E("div","et-chart-top"),delta=a===0?null:(b-a)/a*100,change=E("span","et-change"+(b>a?" bad":""),delta===null?n(b-a):((delta>0?"+":"")+n(delta)+" %"));
  top.append(E("h3","",title),change);card.append(top);
  const step=nice(Math.max(a,b)*1.12),max=step*4,W=360,H=210,L=64,R=16,T=18,B=185,ww=W-L-R,y=v=>B-v/max*(B-T),xx=i=>L+ww*(i===0?.25:.75);
  const colors=["#205655",b>a?"#be6c5e":"#78a46c"];let p='<defs><linearGradient id="et-b0" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#347775"/><stop offset="1" stop-color="#205655"/></linearGradient><linearGradient id="et-b1" x1="0" x2="0" y1="0" y2="1"><stop stop-color="'+(b>a?"#d39b8b":"#a8c99a")+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient></defs>';
  // Use solid colors to avoid duplicate gradient IDs across the two SVGs.
  p="";
  for(let i=0;i<=4;i++){const v=step*i,yy=y(v);p+='<path d="M'+L+' '+yy+'H'+(W-R)+'" stroke="#e1e7e1" stroke-width="1"/><text x="'+(L-9)+'" y="'+(yy+4)+'" text-anchor="end">'+format(v)+'</text>';}
  [a,b].forEach((v,i)=>{const x=xx(i),yy=y(v),h=Math.max(0,B-yy);p+='<rect x="'+(x-35)+'" y="'+yy+'" width="70" rx="5" height="'+h+'" fill="'+colors[i]+'"><title>'+(i?proposed:actual)+': '+format(v)+'</title></rect><text class="value" x="'+x+'" y="'+(yy-8)+'" text-anchor="middle">'+format(v)+'</text>';});
  const wrap=E("div","et-plot");wrap.innerHTML=svg(p,W,H);wrap.querySelector("svg").setAttribute("aria-label",title+" · "+actual+": "+format(a)+" · "+proposed+": "+format(b));
  const labels=E("div","et-bar-labels");[actual,proposed].forEach(t=>labels.append(E("span","",t)));
  card.append(wrap,labels,E("p","et-caption",desc));return card;
 }
 function trend(a,b){
  const card=E("article","et-chart et-trend"),trendHead=E("div","et-trend-head");trendHead.append(E("h3","",l("Incidencias acumuladas sin revisar","Incidències acumulades sense revisar","Cumulative unreviewed exceptions")),E("span","et-horizon",l("Horizonte: 30 días","Horitzó: 30 dies","Horizon: 30 days")));card.append(trendHead);
  const better=b<a,worse=b>a,col=better?"#63945a":worse?"#be6c5e":"#879997",scenarioColor=worse?"#be6c5e":"#78a46c",step=nice(Math.max(a,b)*30*1.12),max=step*4,L=57,R=110,T=24,B=220,W=700,H=273,x=d=>L+d*(W-L-R)/30,y=v=>B-v/max*(B-T);
  const gapLabel=better?l("Mejora acumulada","Millora acumulada","Cumulative improvement"):worse?l("Incidencias adicionales","Incidències addicionals","Additional exceptions"):l("Sin diferencia","Sense diferència","No difference");
  const key=E("div","et-trend-key");
  const entries=[[actual,n(a*30),l("Sin cambiar la capacidad inicial.","Sense canviar la capacitat inicial.","Without changing starting capacity.")],[proposed,n(b*30),l("Con los parámetros seleccionados.","Amb els paràmetres seleccionats.","With the selected inputs.")],[gapLabel,n(Math.abs(a-b)*30),l("Diferencia entre ambas situaciones al día 30.","Diferència entre les dues situacions al dia 30.","Difference between scenarios on day 30.")]];
  entries.forEach(([label,value,description],i)=>{const c=E("article",worse&&i>0?"bad":"");c.append(E("b","",label),E("strong","",value),E("p","",description));key.append(c)});card.append(key);
  let p="";
  for(let i=0;i<=4;i++){const v=step*i,yy=y(v);p+='<path d="M'+L+' '+yy+'H'+(W-R)+'" stroke="#e0e7e0"/><text x="'+(L-9)+'" y="'+(yy+4)+'" text-anchor="end">'+n(v)+'</text>';}
  for(let d=0;d<=30;d+=5)p+='<text x="'+x(d)+'" y="240" text-anchor="middle">'+d+'</text>';
  p+='<text x="'+((L+W-R)/2)+'" y="264" text-anchor="middle">'+l("Días","Dies","Days")+'</text><path d="M'+L+' '+B+' L'+x(30)+' '+y(a*30)+' L'+x(30)+' '+y(b*30)+' Z" fill="'+col+'" opacity=".22"/>';
  [a,b].forEach((v,i)=>{const c=i?scenarioColor:"#205655";p+='<path d="M'+L+' '+B+' L'+x(30)+' '+y(v*30)+'" fill="none" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/>';for(let d=5;d<=30;d+=5)p+='<circle cx="'+x(d)+'" cy="'+y(v*d)+'" r="3.5" fill="'+c+'" stroke="#fff" stroke-width="1.2"/>';});
  function bubble(px,py,value,c){return '<rect x="'+px+'" y="'+py+'" rx="5" width="72" height="24" fill="#fff" stroke="'+c+'" stroke-opacity=".5"/><text class="value" x="'+(px+36)+'" y="'+(py+16)+'" text-anchor="middle" fill="'+c+'">'+value+'</text>';}
  const ya=y(a*30),yb=y(b*30),split=Math.abs(ya-yb)<29,byA=Math.max(3,Math.min(B-12,ya-12-(split?13:0))),byB=Math.max(3,Math.min(B+8,yb-12+(split?13:0)));
  p+=bubble(x(30)+9,byA,n(a*30),"#205655");if(a!==b)p+=bubble(x(30)+9,byB,n(b*30),scenarioColor);
  const gap=Math.abs(a-b)*15,mid=y((a+b)*15/2);if(gap>0)p+='<path d="M'+x(15)+' '+y(a*15)+'V'+y(b*15)+'" stroke="'+col+'" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="'+x(15)+'" cy="'+mid+'" r="5" fill="'+col+'" stroke="white" stroke-width="2"/>'+bubble(x(15)+10,Math.max(3,mid-12),(better?"−":"+")+n(gap),col);
  const wrap=E("div","et-plot");wrap.innerHTML=svg(p,W,H);const chart=wrap.querySelector("svg"),NS="http://www.w3.org/2000/svg";chart.setAttribute("aria-label",l("Comparación acumulada de incidencias sin revisar","Comparació acumulada d’incidències sense revisar","Cumulative comparison of unreviewed exceptions"));
  const tooltip=E("p","et-tooltip");tooltip.setAttribute("aria-live","polite");const defaultText=()=>{tooltip.textContent=l("Pasa el cursor por el gráfico para comparar cualquier día. En 30 días: ","Passa el cursor pel gràfic per comparar qualsevol dia. En 30 dies: ","Hover over the chart to compare any day. In 30 days: ")+gapLabel.toLowerCase()+" · "+n(Math.abs(a-b)*30)+".";};
  const marker=document.createElementNS(NS,"line");marker.setAttribute("stroke","#315f57");marker.setAttribute("stroke-width","1");marker.setAttribute("stroke-dasharray","3 4");marker.setAttribute("visibility","hidden");marker.setAttribute("pointer-events","none");chart.append(marker);
  function show(d){marker.setAttribute("x1",x(d));marker.setAttribute("x2",x(d));marker.setAttribute("y1",T);marker.setAttribute("y2",B);marker.setAttribute("visibility","visible");tooltip.textContent=l("Día ","Dia ","Day ")+d+" · "+actual+": "+n(a*d)+" · "+proposed+": "+n(b*d)+" · "+gapLabel+": "+n(Math.abs(a-b)*d)+".";}
  function hide(){marker.setAttribute("visibility","hidden");defaultText();}
  for(let d=1;d<=30;d++){const hit=document.createElementNS(NS,"rect");hit.setAttribute("x",x(d)-8);hit.setAttribute("y",T);hit.setAttribute("width",16);hit.setAttribute("height",B-T);hit.setAttribute("fill","transparent");hit.setAttribute("class","et-hover");if(d%5===0){hit.setAttribute("tabindex","0");hit.setAttribute("aria-label",l("Día ","Dia ","Day ")+d+": "+n(a*d)+" / "+n(b*d));}hit.addEventListener("pointerenter",()=>show(d));hit.addEventListener("focus",()=>show(d));hit.addEventListener("blur",hide);chart.append(hit);}
  chart.addEventListener("pointerleave",hide);defaultText();card.append(wrap,tooltip,E("p","et-caption",l("Proyección con volumen constante y sin revisión posterior de pendientes. La zona sombreada es la diferencia acumulada, no un ahorro económico.","Projecció amb volum constant i sense revisió posterior de pendents. La zona ombrejada és la diferència acumulada, no un estalvi econòmic.","Projection with constant volume and no later clearance. Shading is the cumulative difference, not monetary savings.")));return card;
 }

 function render(){const now=ranges.map(r=>+r.value),res=LOG_MODELS.journeyLog0.run(...now),a=val(initial,"pending"),b=val(res,"pending"),ca=val(initial,"totalCost"),cb=val(res,"totalCost");grid.replaceChildren(bar(l("Incidencias pendientes / día","Incidències pendents / dia","Outstanding exceptions / day"),a,b,n,l("Incidencias no revisadas al finalizar la jornada.","Incidències no revisades al final de la jornada.","Exceptions not reviewed by end of day.")),bar(l("Coste esperado / día","Cost esperat / dia","Expected cost / day"),ca,cb,money,l("Equipo, refuerzo y pérdidas esperadas.","Equip, reforç i pèrdues esperades.","Team, extra capacity and expected losses.")),trend(a,b));
 const d=a-b,c=ca-cb;
 function deltaMetric(node,difference,format,label){const tone=difference>0?"good":difference<0?"bad":"neutral";node.className="et-insight-metric "+tone;const v=E("div","et-delta-value");v.append(icon(difference>0?"down":difference<0?"up":"equal"),E("span","",(difference>0?"−":difference<0?"+":"")+format(Math.abs(difference))));node.replaceChildren(v,E("p","",label),E("small","",difference>0?l("Reducción estimada","Reducció estimada","Estimated reduction"):difference<0?l("Aumento estimado","Augment estimat","Estimated increase"):l("Sin cambios","Sense canvis","No change")));}
 deltaMetric(incMetric,d,n,l("Incidencias pendientes al día","Incidències pendents al dia","Outstanding exceptions per day"));
 deltaMetric(costMetric,c,money,l("Coste esperado al día","Cost esperat al dia","Expected cost per day"));
 const items=[b>0?l("Refuerza o redistribuye la capacidad mientras queden incidencias sin revisar.","Reforça o redistribueix la capacitat mentre quedin incidències sense revisar.","Reinforce or reallocate capacity while exceptions remain unreviewed."):l("Mantén la capacidad: todas las incidencias quedan cubiertas.","La capacitat cobreix totes les incidències de l’escenari.","Capacity covers all scenario exceptions."),cb>ca?l("El coste aumenta: comprueba si el riesgo evitado justifica el refuerzo.","El cost augmenta: comprova si el risc evitat justifica el reforç.","Cost rises: check whether avoided risk justifies additional capacity."):l("Valida que el refuerzo compense las pérdidas evitadas.","Compara el cost del reforç amb les pèrdues esperades evitades.","Compare extra capacity cost with avoided expected losses."),now.slice(2).some((v,i)=>v!==base[i+2])?l("Has cambiado hipótesis económicas o de eficacia; no atribuyas toda la diferencia a la capacidad.","Has canviat hipòtesis econòmiques o d’eficàcia; no atribueixis tota la diferència a la capacitat.","Economic or effectiveness assumptions changed; do not attribute the entire difference to capacity."):l("Prioriza las incidencias de mayor impacto.","Prioritza incidències de més impacte i fixa un llindar de feina pendent.","Prioritise higher-impact exceptions and set an outstanding-work threshold.")];dl.replaceChildren(...items.map(t=>E("li","",t)));}
 ranges.forEach(r=>r.addEventListener("input",render));reset.addEventListener("click",render);
 // Pre-populate a useful alternative while leaving the original baseline unchanged.
 ranges[1].value=String(Math.min(+ranges[1].max,base[1]+1));ranges[1].dispatchEvent(new Event("input",{bubbles:true}));render();
}

if(document.body.dataset.sector==="SC01"&&document.body.dataset.layer==="2"&&spec){if(spec.model==="journeyLog0")editorialTower(spec);else if(!document.body.dataset.editorialShared)mount(spec);}
