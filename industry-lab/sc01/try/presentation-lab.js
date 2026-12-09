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


/* Editorial presentation: scoped to commercial SC01-P07. The original daily economic model is unchanged. */
const TOWER_STYLE=`
body[data-tower-refinement]{--tower-ink:#102c40;--tower-teal:#195657;--tower-green:#82a66f;--tower-paper:#faf9f7;--tower-line:#e1e3df;background:var(--tower-paper);color:var(--tower-ink)}
body[data-tower-refinement] main{overflow-x:clip}
body[data-tower-refinement] main>.j-width{width:100%;max-width:1440px;padding-inline:clamp(18px,3.8vw,56px);box-sizing:border-box;margin-inline:auto}
body[data-tower-refinement] .j-try-head{width:100%;max-width:none;padding:0 0 28px}
body[data-tower-refinement] .j-try-head>.kicker{margin:18px 0 12px;color:#405967;font-size:12px;letter-spacing:.11em}
body[data-tower-refinement] .j-try-head h1{width:auto;max-width:none!important;margin:0!important;padding:clamp(24px,3.5vw,47px) 20px;background:#1c5051;color:white!important;border-radius:0;font:600 clamp(29px,4vw,55px)/1.16 var(--font-display,Georgia,serif);letter-spacing:-.035em;text-align:center;box-shadow:0 0 0 100vmax #1c5051;clip-path:inset(0 -100vmax)}
body[data-tower-refinement] .lp-context{background:transparent;border:0;border-radius:0;padding:24px 0 25px!important;margin:0}
body[data-tower-refinement] .lp-section-title,body[data-tower-refinement] .tower-section-title{display:flex;align-items:center;justify-content:center;gap:20px;text-align:center;font:600 clamp(25px,3vw,37px)/1.2 var(--font-display,Georgia,serif);color:var(--tower-ink);margin:0 auto 17px;max-width:940px}
body[data-tower-refinement] .lp-section-title:before,body[data-tower-refinement] .lp-section-title:after,body[data-tower-refinement] .tower-section-title:before,body[data-tower-refinement] .tower-section-title:after{content:"";height:1px;background:#cbd2d1;flex:1}
body[data-tower-refinement] .lp-context ul{display:grid;gap:5px;max-width:850px;margin:auto;list-style:disc;padding:0 0 0 25px;color:var(--tower-ink);font-size:clamp(15px,1.35vw,19px);line-height:1.55}
body[data-tower-refinement] .lp-context li::marker{color:var(--tower-teal)}
body[data-tower-refinement] .tower-problem-band{background:#f2efeb;padding:25px 0 28px;box-shadow:0 0 0 100vmax #f2efeb;clip-path:inset(0 -100vmax)}
body[data-tower-refinement] .lp-case-question{text-align:center;font:600 clamp(23px,2.7vw,35px)/1.25 var(--font-display,Georgia,serif);margin:0 0 24px;color:var(--tower-ink)}
body[data-tower-refinement] .lp-problem-solution{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
body[data-tower-refinement] .lp-problem-solution article{min-height:145px;display:grid;grid-template-columns:65px 1fr;align-items:center;gap:20px;text-align:left;padding:clamp(17px,2.6vw,32px);border:1px solid #e1d8ce;border-radius:10px;background:#eee8e0}
body[data-tower-refinement] .lp-problem-solution article+article{background:#e5eee7;border-color:#cddbcf}
body[data-tower-refinement] .tower-card-icon{height:64px;display:grid;place-items:center;border-right:1px solid #c8cfc6;padding-right:15px;color:#806a51}
body[data-tower-refinement] .lp-problem-solution article+article .tower-card-icon{color:#527d54}
body[data-tower-refinement] .tower-card-icon svg{width:37px;height:37px}
body[data-tower-refinement] .lp-problem-solution h3{font:600 clamp(23px,2.3vw,31px)/1.2 var(--font-display,Georgia,serif);margin:0 0 8px;color:var(--tower-ink)}
body[data-tower-refinement] .lp-problem-solution p{font-size:clamp(15px,1.35vw,19px);line-height:1.45;margin:0}
body[data-tower-refinement] .j-simulator{padding:0!important;border:0;background:transparent;box-shadow:none}
body[data-tower-refinement] .j-start{display:none!important}
body[data-tower-refinement] .tower-model{padding:4px 0 22px}
body[data-tower-refinement] .tower-model-panel{max-width:1000px;margin:auto;display:grid;grid-template-columns:minmax(160px,.65fr) minmax(0,1.35fr);align-items:center;gap:26px;padding:22px 30px;border:1px solid #dfe7df;background:#eaf0ea;border-radius:12px}
body[data-tower-refinement] .tower-model-panel h3{font:600 clamp(21px,2vw,27px)/1.25 var(--font-display,Georgia,serif);margin:0;padding-right:24px;border-right:1px solid #aebfb4}
body[data-tower-refinement] .tower-model-panel ul{margin:0;padding-left:20px;display:grid;gap:4px;font-size:16px;line-height:1.5}
body[data-tower-refinement] .tower-model-panel li::marker{color:#527d54}
body[data-tower-refinement] .j-sim{display:grid;grid-template-columns:minmax(255px,.74fr) minmax(0,2fr);gap:14px;align-items:stretch}
body[data-tower-refinement] .j-controls,body[data-tower-refinement] .j-results{padding:18px!important;border:1px solid var(--tower-line);background:#f4f2ee;box-shadow:none;border-radius:12px;min-width:0;margin:0}
body[data-tower-refinement] .j-controls h2,body[data-tower-refinement] .j-results h2{font:600 clamp(21px,2.1vw,28px)/1.2 var(--font-display,Georgia,serif);color:var(--tower-ink);margin:0 0 10px}
body[data-tower-refinement] .tower-sub{font-size:13px;color:#52636b;line-height:1.45;margin:0 0 14px}
body[data-tower-refinement] .tower-input{padding:13px 10px;border-bottom:1px solid #e1e3df;background:#fcfbf9;display:grid;gap:8px}
body[data-tower-refinement] .tower-input:first-of-type{border-radius:8px 8px 0 0}
body[data-tower-refinement] .tower-input label{font-size:14px;font-weight:650;color:var(--tower-ink);line-height:1.3}
body[data-tower-refinement] .tower-input-row{display:flex;gap:12px;align-items:center}
body[data-tower-refinement] .tower-input input{width:100%;min-width:0;accent-color:var(--tower-teal);cursor:pointer;height:24px}
body[data-tower-refinement] .tower-input output{font-size:15px;font-weight:650;padding:3px 7px;border:1px solid #d8ddda;border-radius:5px;min-width:57px;text-align:center;white-space:nowrap;background:white;font-variant-numeric:tabular-nums}
body[data-tower-refinement] .tower-input small{font-size:12px;color:#566870;line-height:1.4}
body[data-tower-refinement] .tower-reset{margin:15px 0 0;width:100%;background:white;border:1px solid #a9bbb7;border-radius:6px;color:var(--tower-teal);padding:10px;font-weight:650;cursor:pointer}
body[data-tower-refinement] .tower-reset:focus-visible,body[data-tower-refinement] .tower-input input:focus-visible{outline:2px solid #287b80;outline-offset:3px}
body[data-tower-refinement] .tower-chart-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
body[data-tower-refinement] .tower-chart{min-width:0;border:1px solid var(--tower-line);border-radius:9px;padding:14px;background:#fff}
body[data-tower-refinement] .tower-chart-top{display:flex;justify-content:space-between;align-items:start;gap:6px;flex-wrap:wrap}
body[data-tower-refinement] .tower-chart h3{font:600 19px/1.2 var(--font-display,Georgia,serif);color:var(--tower-ink);margin:0 0 8px}
body[data-tower-refinement] .tower-delta{font-size:14px;font-weight:650;border-radius:5px;padding:3px 7px;background:#e8efe2;color:#355b34;white-space:nowrap}
body[data-tower-refinement] .tower-delta.worse{background:#f3e7e2;color:#8b4d40}
body[data-tower-refinement] .tower-delta.equal{background:#edf0ef;color:#53656a}
body[data-tower-refinement] .tower-bars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:end;min-height:180px;padding:10px 0 0}
body[data-tower-refinement] .tower-bar-group{display:grid;grid-template-rows:150px auto;min-width:0;text-align:center}
body[data-tower-refinement] .tower-bar-space{height:150px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;border-bottom:1px solid #cbd3d1;background:repeating-linear-gradient(to top,transparent 0,transparent 36px,#e9edeb 36px,#e9edeb 37px)}
body[data-tower-refinement] .tower-bar-value{font-size:clamp(13px,1.2vw,16px);font-weight:750;color:#182f3a;white-space:nowrap}
body[data-tower-refinement] .tower-bar{width:62%;max-width:105px;background:var(--tower-teal);border-radius:2px 2px 0 0}
body[data-tower-refinement] .tower-bar.scenario{background:var(--tower-green)}
body[data-tower-refinement] .tower-bar-label{font-size:12px;line-height:1.3;color:#344a55;padding:8px 0 0}
body[data-tower-refinement] .tower-bar-label strong{display:block;color:var(--tower-ink);font-weight:650}
body[data-tower-refinement] .tower-trend{grid-column:1/-1}
body[data-tower-refinement] .tower-trend svg{display:block;width:100%;height:auto;max-height:270px;overflow:visible}
body[data-tower-refinement] .tower-legend{display:flex;gap:15px;flex-wrap:wrap;font-size:12px;color:#40545c;margin:5px 0}
body[data-tower-refinement] .tower-legend span{display:inline-flex;align-items:center;gap:6px}
body[data-tower-refinement] .tower-legend i{width:18px;height:4px;background:var(--tower-teal);display:inline-block}
body[data-tower-refinement] .tower-legend span+span i{background:var(--tower-green)}
body[data-tower-refinement] .tower-insight{margin:16px auto 22px;padding:15px 22px;background:#e5eee5;border:1px solid #d6e3d6;border-radius:9px;text-align:center;font-weight:650;font-size:16px;color:#264c43}
body[data-tower-refinement] .tower-bottom{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin:0 0 24px}
body[data-tower-refinement] .tower-bottom h2{font:600 clamp(23px,2.5vw,32px)/1.2 var(--font-display,Georgia,serif);color:var(--tower-ink);margin:0 0 12px}
body[data-tower-refinement] .tower-bottom ul{margin:0;padding-left:22px;display:grid;gap:8px;font-size:15px;line-height:1.5}
body[data-tower-refinement] .tower-decision-panel li::marker{color:#527d54}
body[data-tower-refinement] .tower-rules-panel{border-left:1px solid #d7ddda;padding-left:28px}
body[data-tower-refinement] .tower-rules-panel ul{background:#f0ede7;border:1px solid #e2ded6;border-radius:8px;padding:16px 18px 16px 36px}
body[data-tower-refinement] .tower-source{margin:10px 0 0;font-size:12px;color:#556670;line-height:1.45}
body[data-tower-refinement] .lp-cta{margin:0;padding:25px 0;box-shadow:0 0 0 100vmax #1c5051;clip-path:inset(0 -100vmax);border-radius:0;background:#1c5051}
body[data-tower-refinement] .lp-cta h2{font:600 clamp(23px,2.7vw,35px)/1.2 var(--font-display,Georgia,serif)}
body[data-tower-refinement] .lp-cta-actions .lp-primary{background:#edf4e9;color:#1c5051}
@media(max-width:900px){body[data-tower-refinement] .j-sim{grid-template-columns:minmax(0,1fr)}body[data-tower-refinement] .tower-input-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}body[data-tower-refinement] .tower-input{border:1px solid #e1e3df;border-radius:7px!important}}
@media(max-width:600px){body[data-tower-refinement] .lp-problem-solution,body[data-tower-refinement] .tower-model-panel,body[data-tower-refinement] .tower-chart-grid,body[data-tower-refinement] .tower-bottom,body[data-tower-refinement] .tower-input-list{grid-template-columns:minmax(0,1fr)}body[data-tower-refinement] .tower-model-panel{padding:18px;gap:12px}body[data-tower-refinement] .tower-model-panel h3{border:0;padding:0}body[data-tower-refinement] .tower-rules-panel{border:0;padding:0}body[data-tower-refinement] .lp-problem-solution article{min-height:0;grid-template-columns:45px 1fr;gap:12px}body[data-tower-refinement] .tower-card-icon{padding-right:7px}body[data-tower-refinement] .tower-card-icon svg{width:30px}body[data-tower-refinement] .j-controls,body[data-tower-refinement] .j-results{padding:12px!important}}
`;
function refineTower(){
 const body=document.body,head=document.querySelector(".j-try-head"),ctx=document.querySelector(".lp-context"),controls=document.getElementById("adjust"),outcome=document.getElementById("outcome"),start=document.querySelector(".j-start"),sim=document.querySelector(".j-simulator"),rules=document.querySelector(".lp-rules");
 if(!head||!ctx||!controls||!outcome||!start||!sim||!rules)return;
 const ix=Math.max(0,["es","ca","en"].indexOf(document.documentElement.lang)),l=(es,ca,en)=>[es,ca,en][ix];
 const el=(tag,cls,t)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
 const list=(items)=>{const ul=el("ul");items.forEach(t=>ul.append(el("li","",t)));return ul};
 const model=LOG_MODELS.journeyLog0,defs=model.inputs;
 const ranges=Array.from(controls.querySelectorAll("input[type=range]"));
 if(ranges.length!==defs.length)return;
 const base=ranges.map(r=>Number(r.value)),values=base.slice();
 // A clearly labelled suggested starting scenario, not a measured improvement.
 values[1]=Math.min(defs[1].max,base[1]+2);
 const loc=ix===2?"en-IE":ix===1?"ca-ES":"es-ES";
 const num=v=>new Intl.NumberFormat(loc,{maximumFractionDigits:1}).format(v);
 const eur=v=>new Intl.NumberFormat(loc,{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(v);
 const fmt=(v,u)=>u==="eur"?eur(v):num(v)+(u==="pct"?" %":"");
 const val=(rows,key)=>rows.find(m=>m.key===key).value;
 const baseRows=model.run(...base);
 body.dataset.towerRefinement="true";
 const style=el("style");style.textContent=TOWER_STYLE;document.head.append(style);
 ctx.querySelector("ul").replaceWith(list([
 l("Cada día llegan incidencias de transporte que requieren revisión.","Cada dia arriben incidències de transport que requereixen revisió.","Transport exceptions arrive every day and require review."),
 l("El equipo dispone de una capacidad de revisión limitada.","L’equip disposa d’una capacitat de revisió limitada.","The team has limited review capacity."),
 l("Las incidencias no revisadas pueden generar costes, retrasos y trabajo pendiente.","Les incidències no revisades poden generar costos, retards i feina pendent.","Unreviewed exceptions can lead to costs, delays and outstanding work.")]));
 const question=head.querySelector(".lp-case-question"),ps=head.querySelector(".lp-problem-solution"),band=el("section","tower-problem-band");
 question.textContent=l("¿Qué cambiaría si ajustásemos la capacidad de revisión?","Què canviaria si ajustéssim la capacitat de revisió?","What would change if we adjusted review capacity?");
 question.before(band);band.append(question,ps);
 const icons=['<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 6a2.3 2.3 0 0 1 4 0l17 30a2.5 2.5 0 0 1-2 4H7a2.5 2.5 0 0 1-2-4z"/><path d="M24 17v11m0 5v1"/></svg>','<svg viewBox="0 0 48 48" fill="currentColor"><rect x="5" y="27" width="9" height="15" rx="1"/><rect x="20" y="17" width="9" height="25" rx="1"/><rect x="35" y="6" width="9" height="36" rx="1"/></svg>'];
 ps.querySelectorAll("article").forEach((card,i)=>{const icon=el("div","tower-card-icon"),copy=el("div");icon.setAttribute("aria-hidden","true");icon.innerHTML=icons[i];copy.append(...card.childNodes);card.append(icon,copy)});
 ps.querySelectorAll("p")[1].textContent=l("Ajustar la capacidad de revisión para reducir incidencias pendientes y valorar el coste esperado.","Ajustar la capacitat de revisió per reduir incidències pendents i valorar el cost esperat.","Adjust review capacity to reduce outstanding exceptions and assess expected cost.");
 const modelSection=el("section","tower-model"),modelPanel=el("div","tower-model-panel");
 modelSection.append(el("h2","tower-section-title",l("Modelización de escenarios","Modelització d’escenaris","Scenario modelling")));
 modelPanel.append(el("h3","",l("Qué considera el modelo","Què considera el model","What the model considers")),list([
 l("Volumen de incidencias recibidas cada día.","Volum d’incidències rebudes cada dia.","Daily incoming exceptions."),
 l("Capacidad de revisión: seis horas diarias de equipo.","Capacitat de revisió: sis hores diàries d’equip.","Review capacity: six team-hours per day."),
 l("Coste esperado por incidencia sin revisar.","Cost esperat per incidència sense revisar.","Expected cost per unreviewed exception."),
 l("Impacto evitable al revisar a tiempo.","Impacte evitable en revisar a temps.","Impact avoidable by timely review."),
 l("Coste del equipo y de ampliar su capacidad.","Cost de l’equip i d’ampliar-ne la capacitat.","Team costs and the cost of expanding capacity.")]));
 modelSection.append(modelPanel);start.after(modelSection);
 // Preserve engine and original source nodes; the editorial renderer uses the same model directly.
 const originalControls=el("div");originalControls.hidden=true;originalControls.append(...controls.childNodes);
 controls.append(originalControls,el("h2","",l("Ajusta el escenario","Ajusta l’escenari","Adjust the scenario")),el("p","tower-sub",l("Prueba tus hipótesis. Los resultados se actualizan automáticamente.","Prova les teves hipòtesis. Els resultats s’actualitzen automàticament.","Test your assumptions. Results update automatically.")));
 const inputs=el("div","tower-input-list"),widgets=[];
 const help=[
 l("Avisos de transporte que requieren revisión.","Avisos de transport que requereixen revisió.","Transport alerts requiring review."),
 l("Seis horas de revisión disponibles cada día.","Sis hores de revisió disponibles cada dia.","Six review hours available daily."),
 l("Valor esperado del impacto si queda pendiente.","Valor esperat de l’impacte si queda pendent.","Expected impact if left outstanding."),
 l("Porcentaje de impacto que puede evitarse.","Percentatge d’impacte que es pot evitar.","Share of impact that can be avoided."),
 l("Coste diario por cada revisión/h adicional sobre 6.","Cost diari per cada revisió/h addicional sobre 6.","Daily cost per additional review/hour above 6.")];
 let horizon=30;
 function addInput(label,min,max,step,value,unit,description,onChange){
  const n=el("div","tower-input"),id="tower-editorial-"+widgets.length,lab=el("label","",label),row=el("div","tower-input-row"),input=el("input"),out=el("output","",fmt(value,unit));
  lab.htmlFor=id;input.id=id;input.type="range";input.min=min;input.max=max;input.step=step;input.value=value;out.htmlFor=id;
  input.addEventListener("input",()=>{const v=Number(input.value);out.textContent=fmt(v,unit);onChange(v);render()});
  row.append(input,out);n.append(lab,row,el("small","",description));inputs.append(n);widgets.push({input,out,unit});return input;
 }
 defs.forEach((d,i)=>addInput(d.label[["es","ca","en"][ix]],d.min,d.max,d.step,values[i],d.unit,help[i],v=>values[i]=v));
 addInput(l("Horizonte de proyección (días)","Horitzó de projecció (dies)","Projection horizon (days)"),7,60,1,horizon,"number",l("Días operativos con llegadas y capacidad constantes.","Dies operatius amb arribades i capacitat constants.","Operating days with constant arrivals and capacity."),v=>horizon=v);
 const reset=el("button","tower-reset",l("Restablecer situación actual","Restablir situació actual","Reset to current situation"));reset.type="button";
 reset.addEventListener("click",()=>{base.forEach((v,i)=>values[i]=v);horizon=30;widgets.forEach((w,i)=>{w.input.value=i<base.length?base[i]:horizon;w.out.textContent=fmt(Number(w.input.value),w.unit)});render()});
 controls.append(inputs,reset);
 const originalOutcome=el("div");originalOutcome.hidden=true;originalOutcome.append(...outcome.childNodes);
 const title=el("h2","",l("Resultados: comparación de escenarios","Resultats: comparació d’escenaris","Results: scenario comparison")),desc=el("p","tower-sub"),charts=el("div","tower-chart-grid");
 outcome.append(originalOutcome,title,desc,charts);outcome.hidden=false;
 const insight=el("p","tower-insight");insight.setAttribute("role","status");sim.querySelector(".j-sim").after(insight);
 const bottom=el("section","tower-bottom"),decision=el("article","tower-decision-panel"),rulePanel=el("article","tower-rules-panel");
 rulePanel.append(el("h2","",l("Reglas del caso","Regles del cas","Case rules")),list([
 l("Seis horas de revisión al día; coste base del equipo: 180 €/día.","Sis hores de revisió al dia; cost base de l’equip: 180 €/dia.","Six review hours per day; base team cost: €180/day."),
 l("La revisión reduce el impacto esperado, no lo elimina necesariamente.","La revisió redueix l’impacte esperat, no l’elimina necessàriament.","Review reduces expected impact, but does not necessarily eliminate it."),
 l("La proyección acumula pendientes desde cero con llegadas y capacidad constantes; no es una previsión calibrada.","La projecció acumula pendents des de zero amb arribades i capacitat constants; no és una previsió calibrada.","The projection accumulates outstanding work from zero with constant arrivals and capacity; it is not a calibrated forecast."),
 l("Los resultados corresponden a un ejemplo y deben validarse con datos operativos reales.","Els resultats corresponen a un exemple i cal validar-los amb dades operatives reals.","Results represent an example and should be validated against real operating data.")]));
 const source=start.querySelector("details.j-more");if(source){const copy=source.cloneNode(true);copy.open=true;copy.className="tower-source";const summary=copy.querySelector("summary");if(summary)summary.replaceWith(el("strong","",summary.textContent));const wrapper=el("div","tower-source");wrapper.append(...copy.childNodes);rulePanel.append(wrapper);}
 bottom.append(decision,rulePanel);rules.replaceWith(bottom);
 const cta=document.querySelector(".lp-cta");if(cta){cta.querySelector("h2").textContent=l("Contactar con SC-Analytics","Contactar amb SC-Analytics","Contact SC-Analytics");cta.querySelector("p").textContent=l("Analiza tus escenarios de logística y toma decisiones basadas en datos.","Analitza els teus escenaris de logística i pren decisions basades en dades.","Analyse logistics scenarios and make data-informed decisions.");}
 const currentLabel=l("Situación actual","Situació actual","Current baseline"),scenarioLabel=l("Escenario propuesto","Escenari proposat","Proposed scenario");
 function barChart(label,a,b,formatter){
  const card=el("article","tower-chart"),top=el("div","tower-chart-top"),delta=el("span","tower-delta");
  const change=b-a;delta.classList.toggle("worse",change>0);delta.classList.toggle("equal",change===0);
  delta.textContent=a!==0?(change>0?"+":change<0?"−":"")+num(Math.abs(change/a*100))+" %":change===0?"0 %":"+"+formatter(change);
  top.append(el("h3","",label),delta);const bars=el("div","tower-bars"),max=Math.max(a,b,1);
  [[a,currentLabel,base[1]],[b,scenarioLabel,values[1]]].forEach(([v,name,rate],i)=>{
   const group=el("div","tower-bar-group"),space=el("div","tower-bar-space"),bar=el("div","tower-bar"+(i?" scenario":"")),label=el("div","tower-bar-label");
   bar.style.height=(v/max*115)+"px";space.append(el("div","tower-bar-value",formatter(v)),bar);
   label.append(el("strong","",name),el("span","",num(rate*6)+" "+l("rev./día","rev./dia","reviews/day")));
   group.append(space,label);bars.append(group);
  });card.append(top,bars);return card;
 }
 function projected(inputs){let p=0;const series=[0];for(let i=1;i<=horizon;i++){p=Math.max(0,p+inputs[0]-inputs[1]*6);series.push(p)}return series}
 function trend(a,b){
  const card=el("article","tower-chart tower-trend"),legend=el("div","tower-legend");
  card.append(el("h3","",l("Evolución de incidencias pendientes","Evolució d’incidències pendents","Projected outstanding exceptions")));
  for(const name of [currentLabel,scenarioLabel]){const span=el("span");span.append(el("i"),document.createTextNode(name));legend.append(span)}
  card.append(legend);
  const W=640,H=230,left=52,right=56,top=14,bottom=37,high=Math.max(1,...a,...b),step=Math.max(1,Math.ceil(high/4)),max=step*4;
  const x=i=>left+i/horizon*(W-left-right),y=v=>H-bottom-v/max*(H-top-bottom);
  const ticks=Array.from({length:5},(_,i)=>i*step).map(v=>'<line x1="'+left+'" x2="'+(W-right)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#e1e7e4"/><text x="'+(left-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+num(v)+'</text>').join("");
  const xt=Array.from(new Set([0,Math.round(horizon/4),Math.round(horizon/2),Math.round(horizon*3/4),horizon])).map(v=>'<text x="'+x(v)+'" y="'+(H-bottom+18)+'" text-anchor="middle">'+v+'</text>').join("");
  const line=(arr,c,dash)=>'<polyline points="'+arr.map((v,i)=>x(i)+','+y(v)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="3" '+(dash?'stroke-dasharray="7 4"':'')+' stroke-linejoin="round"/><circle cx="'+x(horizon)+'" cy="'+y(arr[horizon])+'" r="4" fill="'+c+'"/>';
  const svg=el("div");svg.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+l("Proyección comparada de incidencias pendientes","Projecció comparada d’incidències pendents","Comparative projection of outstanding exceptions")+'"><g font-size="12" fill="#435760">'+ticks+xt+'</g>'+line(a,"#195657",false)+line(b,"#82a66f",true)+'<text x="'+(W-right+8)+'" y="'+(y(a[horizon])+(a[horizon]===b[horizon]?-7:4))+'" font-size="13" fill="#195657" font-weight="700">'+num(a[horizon])+'</text><text x="'+(W-right+8)+'" y="'+(y(b[horizon])+(a[horizon]===b[horizon]?15:4))+'" font-size="13" fill="#527d54" font-weight="700">'+num(b[horizon])+'</text><text x="'+((left+W-right)/2)+'" y="'+(H-2)+'" font-size="12" fill="#435760" text-anchor="middle">'+l("Días operativos","Dies operatius","Operating days")+'</text></svg>';
  card.append(svg,el("p","tower-sub",l("Proyección desde cero: entradas y capacidad diarias constantes. No incluye variabilidad ni recuperación posterior de casos.","Projecció des de zero: entrades i capacitat diàries constants. No inclou variabilitat ni recuperació posterior de casos.","Projection from zero with constant daily arrivals and capacity. No variability or subsequent case recovery.")));return card;
 }
 function render(){
  const rows=model.run(...values),a=val(baseRows,"pending"),b=val(rows,"pending"),ca=val(baseRows,"totalCost"),cb=val(rows,"totalCost");
  desc.textContent=l("Punto de partida fijo frente a tus hipótesis. Costes totales diarios: equipo, refuerzo e impacto esperado.","Punt de partida fix enfront de les teves hipòtesis. Costos totals diaris: equip, reforç i impacte esperat.","Fixed baseline versus your assumptions. Total daily costs: team, extra capacity and expected impact.");
  charts.replaceChildren(barChart(l("Incidencias pendientes al día","Incidències pendents al dia","Daily outstanding exceptions"),a,b,num),barChart(l("Coste total esperado al día","Cost total esperat al dia","Expected total daily cost"),ca,cb,eur),trend(projected(base),projected(values)));
  const diff=a-b,save=ca-cb;
  const first=diff>0?l(num(diff)+" incidencias pendientes menos al día.",num(diff)+" incidències pendents menys al dia.",num(diff)+" fewer outstanding exceptions per day."):diff<0?l(num(-diff)+" incidencias pendientes más al día.",num(-diff)+" incidències pendents més al dia.",num(-diff)+" more outstanding exceptions per day."):l("Las incidencias pendientes no cambian.","Les incidències pendents no canvien.","Outstanding exceptions remain unchanged.");
  const second=save>0?l("El coste esperado baja "+eur(save)+" al día.","El cost esperat baixa "+eur(save)+" al dia.","Expected cost falls by "+eur(save)+" per day."):save<0?l("El coste esperado sube "+eur(-save)+" al día.","El cost esperat puja "+eur(-save)+" al dia.","Expected cost increases by "+eur(-save)+" per day."):l("El coste esperado se mantiene.","El cost esperat es manté.","Expected cost remains unchanged.");
  insight.textContent=first+" "+second;
  const needed=Math.ceil(values[0]/6),changed=values.some((v,i)=>i!==1&&v!==base[i]);
  decision.replaceChildren(el("h2","",l("Conclusiones y decisiones a tomar","Conclusions i decisions a prendre","Conclusions and decisions")),list([
  b>0?l("Para cubrir las llegadas actuales del escenario, valorar al menos "+num(needed)+" revisiones/hora.", "Per cobrir les arribades actuals de l’escenari, valorar almenys "+num(needed)+" revisions/hora.","To cover scenario arrivals, consider at least "+num(needed)+" reviews/hour."):l("La capacidad elegida cubre las llegadas diarias del escenario; comprobar su coste y nivel de servicio.","La capacitat triada cobreix les arribades diàries de l’escenari; comprovar-ne el cost i el servei.","The chosen capacity covers scenario arrivals; check its cost and service level."),
  save>=0?l("Contrastar la reducción de coste esperado con los costes reales de personal y las penalizaciones.","Contrastar la reducció de cost esperat amb els costos reals de personal i les penalitzacions.","Compare the expected cost reduction with actual staffing costs and penalties."):l("Valorar si el mayor coste se justifica por el riesgo evitado y el nivel de servicio.","Valorar si el cost superior es justifica pel risc evitat i el nivell de servei.","Assess whether the higher cost is justified by risk reduction and service levels."),
  l("Priorizar incidencias de mayor impacto y fijar un umbral de pendientes.","Prioritzar incidències de més impacte i fixar un llindar de pendents.","Prioritise higher-impact exceptions and set an outstanding-work threshold.")]));
  if(changed)decision.append(el("p","tower-source",l("Has modificado hipótesis además de la capacidad; la diferencia no es atribuible únicamente al refuerzo.","Has modificat hipòtesis a més de la capacitat; la diferència no és atribuïble únicament al reforç.","You changed assumptions as well as capacity; the difference is not attributable solely to additional review capacity.")));
 }
 render();
}

const spec=presentationFor(new URLSearchParams(location.search).get("case"));
if(document.body.dataset.sector==="SC01"&&document.body.dataset.layer==="2"&&spec){mount(spec);if(spec.model==="journeyLog0")refineTower();}
