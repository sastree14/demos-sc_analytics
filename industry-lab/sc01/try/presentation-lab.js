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
if(document.body.dataset.sector==="SC01"&&document.body.dataset.layer==="2"&&spec){mount(spec);if(spec.model==="journeyLog0")refineTower();}
