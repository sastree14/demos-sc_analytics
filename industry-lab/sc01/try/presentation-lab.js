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
const spec=presentationFor(new URLSearchParams(location.search).get("case"));
if(document.body.dataset.sector==="SC01"&&document.body.dataset.layer==="2"&&spec)mount(spec);
