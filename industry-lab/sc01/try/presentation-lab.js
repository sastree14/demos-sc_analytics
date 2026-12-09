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

const EDITORIAL_TOWER_STYLE="\nbody[data-tower-editorial]{--teal:#205655;--ink:#112b3b;--sage:#7da46c;--paper:#fbfaf8;--line:#deded8;--serif:\"Playfair Display\",Georgia,serif;background:var(--paper);color:var(--ink);font:15px/1.6 Inter,Arial,sans-serif}\nbody[data-tower-editorial] .j-header{background:#fbfaf8;color:#112b3b;border-bottom:1px solid #dcded8;padding:12px max(24px,calc((100vw - 1320px)/2));position:relative}\nbody[data-tower-editorial] .j-brand{font-family:var(--serif);font-size:25px;gap:12px}\nbody[data-tower-editorial] .j-brand img{display:none}\nbody[data-tower-editorial] .j-brand:before{content:\"\";width:30px;height:29px;background:linear-gradient(to top,#205655 0 42%,transparent 42%) 0 0/7px 100% no-repeat,linear-gradient(to top,#205655 0 69%,transparent 69%) 11px 0/7px 100% no-repeat,linear-gradient(#205655,#205655) 22px 0/7px 100% no-repeat}\nbody[data-tower-editorial] .j-brand small{color:#53636b;font:600 10px/1.4 Inter,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase}\nbody[data-tower-editorial] .j-contact{border-color:#b9c9c4}\nbody[data-tower-editorial] main{max-width:none;overflow:hidden}\nbody[data-tower-editorial] main>.j-width{max-width:none;padding:0}\nbody[data-tower-editorial] .j-breadcrumb{max-width:1320px;margin:auto;padding:12px 28px}\n.te-wrap{width:min(100%,1376px);margin:auto;padding-inline:28px}\n.te-hero{background:linear-gradient(110deg,#205655,#184b4b);color:white;padding:25px 28px 32px;text-align:center}\n.te-hero h1{font:600 clamp(29px,3.8vw,52px)/1.2 var(--serif);letter-spacing:-.035em;margin:0 auto;max-width:1320px;color:#fff;text-wrap:balance}\n.te-section{padding:27px 0 31px}\n.te-section h2,.te-end h2{font:600 clamp(24px,2.4vw,34px)/1.25 var(--serif);letter-spacing:-.035em;color:var(--ink);text-align:center;margin:0 0 21px}\n.te-section .te-lined{display:flex;align-items:center;justify-content:center;gap:20px}\n.te-lined:before,.te-lined:after{content:\"\";height:1px;width:min(17vw,270px);background:#c9cecb}\n.te-context ul{width:fit-content;max-width:100%;margin:0 auto;padding-left:23px;display:grid;gap:5px;font-size:16px}\n.te-context li::marker,.te-model li::marker{color:#205655}\n.te-framing{background:#f2efeb;border-block:1px solid #eae6e1}\n.te-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}\n.te-pair article{display:flex;align-items:center;gap:22px;border:1px solid #dcd3c9;border-radius:11px;padding:24px 28px;background:#ece7df;min-height:126px}\n.te-pair article+article{background:#e5eee7;border-color:#cddbd1}\n.te-pair h3,.te-model h3,.te-panel h3,.te-chart h3{font:600 24px/1.25 var(--serif);letter-spacing:-.025em;margin:0 0 6px}\n.te-pair p{font-size:15px;line-height:1.55}\n.te-symbol{flex:0 0 65px;color:#745c42;border-right:1px solid #c8c8bc;padding-right:20px}\n.te-symbol svg{width:43px;height:43px;display:block}\n.te-pair article+article .te-symbol,.te-model .te-symbol{color:#517f53}\n.te-model{display:flex;align-items:center;gap:24px;margin:0 auto;max-width:1000px;background:#eaf1ec;border:1px solid #dce6df;border-radius:11px;padding:19px 28px}\n.te-model h3{flex:0 0 190px}\n.te-model ul{padding-left:24px;margin:0;display:grid;gap:2px;border-left:1px solid #bdcdc4;padding-left:35px;font-size:14px}\n.te-dashboard{display:grid;grid-template-columns:minmax(245px, .34fr) minmax(0,1fr);gap:14px;align-items:start;padding-top:0}\n.te-panel{border:1px solid #e2dfda;background:#f5f2ee;border-radius:12px;padding:19px;min-width:0}\n.te-panel h2{font:600 25px/1.25 var(--serif);text-align:left;margin:0 0 8px;letter-spacing:-.035em}\n.te-panel .te-sub{font-size:12px;color:#52666b;margin:0 0 17px}\n.te-controls-inner{background:#fcfbf9;border-radius:9px;padding:0 13px}\n.te-control{padding:14px 0;border-bottom:1px solid #e7e5df;display:block}\n.te-control:last-child{border-bottom:0}\n.te-control-head{display:flex;gap:8px;align-items:start;justify-content:space-between;font-size:13px;font-weight:650;line-height:1.4}\n.te-control output{display:block;min-width:48px;text-align:center;background:#fff;border:1px solid #d2d7d2;border-radius:5px;padding:4px 6px;color:#112b3b;font:600 13px/1.4 Inter,sans-serif}\n.te-control input{width:100%;accent-color:#205655;margin:9px 0 0;cursor:pointer}\n.te-control small{display:block;color:#596b72;font-size:11px;line-height:1.4}\n.te-reset{width:100%;margin-top:14px;padding:9px;background:transparent;color:#205655;border:1px solid #aebfb7;border-radius:6px;cursor:pointer;font-weight:600}\n.te-results{background:#f5f3ef;border-radius:12px;padding:14px;min-width:0}\n.te-results>h2{font:600 25px/1.25 var(--serif);letter-spacing:-.035em;text-align:left;margin:0 0 6px}\n.te-results>p{font-size:12px;color:#596b72;margin:0 0 12px}\n.te-charts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.te-chart{border:1px solid #e2e1da;background:#fdfcfb;border-radius:9px;padding:13px;min-width:0;overflow:hidden}\n.te-chart h3{font-size:20px}\n.te-chart .te-delta{font-weight:700;font-size:13px;color:#426b36;text-align:right;margin:0;min-height:21px}\n.te-chart .te-delta[data-worse]{color:#9e4b38}\n.te-chart svg{width:100%;display:block;overflow:visible;font:11px Inter,Arial,sans-serif;color:var(--ink)}\n.te-chart svg text{fill:currentColor}\n.te-trend{grid-column:1/-1}\n.te-legend{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;font-size:12px;color:#344a54;margin:6px 0}\n.te-legend span{display:flex;align-items:center;gap:6px}\n.te-legend i{width:14px;height:4px;background:#205655;display:inline-block;border-radius:2px}\n.te-legend span+span i{background:#7da46c}\n.te-chart-caption{font-size:11px;color:#5a6b71;margin:5px 0 0}\n.te-insight{display:flex;gap:15px;align-items:center;max-width:1090px;margin:16px auto 0;padding:16px 21px;background:#e8efe7;color:#23483f;border-radius:9px;font:600 18px/1.45 var(--serif)}\n.te-insight svg{width:30px;flex:none}\n.te-end{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding-block:31px 35px}\n.te-end h2{text-align:left;margin-bottom:14px;font-size:clamp(23px,2.3vw,31px)}\n.te-end article+article{border-left:1px solid #d8d9d3;padding-left:28px}\n.te-end ul{margin:0;padding-left:20px;display:grid;gap:8px;font-size:14px}\n.te-decision li::marker{color:#517f53}\n.te-rulebox{background:#f0ede8;padding:17px 20px;border-radius:9px}\n.te-rulebox li::marker{color:#205655}\n.te-cta{background:linear-gradient(105deg,#205655 0%,#174b4d 58%,#346c6b 100%);color:white;padding:23px 0}\n.te-cta .te-wrap{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}\n.te-cta h2{font:600 28px/1.3 var(--serif);color:white;letter-spacing:-.025em;margin:0 0 4px}\n.te-cta p{font-size:14px;color:#e3efea}\n.te-cta a{background:#f4f7f0;color:#153b3e;font-weight:650;display:inline-flex;align-items:center;padding:11px 16px;border:1px solid #e7efe7;border-radius:7px;gap:8px}\n.te-cta a+ a{margin-left:7px;background:transparent;color:white}\n.te-engine{display:none!important}\n@media(max-width:900px){.te-dashboard{grid-template-columns:minmax(210px,.43fr) minmax(0,1fr)}.te-charts{grid-template-columns:1fr}.te-pair article{padding:18px;gap:14px}.te-wrap{padding-inline:20px}.te-model h3{flex-basis:155px}.te-symbol{flex-basis:51px;padding-right:10px}}\n@media(max-width:660px){.te-wrap{padding-inline:15px}.te-section{padding-block:22px}.te-pair,.te-dashboard,.te-end{grid-template-columns:1fr}.te-end article+article{border-left:0;padding-left:0;border-top:1px solid #d8d9d3;padding-top:20px}.te-model{flex-wrap:wrap;padding:16px;gap:10px}.te-model h3{flex:1}.te-model ul{flex:0 0 100%;border:0;padding-left:20px}.te-pair article{min-height:0}.te-hero{padding:20px 15px}.te-results{padding:10px}.te-panel{padding:14px}.te-cta a+ a{margin-left:0;margin-top:8px}.te-lined:before,.te-lined:after{width:10vw}.te-legend{gap:10px}}\n";
function editorialTower(){
 const main=document.querySelector("main>.j-width"),head=main?.querySelector(".j-try-head"),oldSim=main?.querySelector(".j-simulator"),oldNext=main?.querySelector(".j-next"),oldEnd=document.querySelector("main>.j-end"),oldControls=document.getElementById("adjust"),oldOutcome=document.getElementById("outcome");
 if(!main||!head||!oldSim||!oldControls||!oldOutcome||!oldNext)return;
 const lang=document.documentElement.lang,ix=Math.max(0,["es","ca","en"].indexOf(lang)),l=(es,ca,en)=>[es,ca,en][ix];
 const n=(tag,cls,t)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(t!==undefined)a.textContent=t;return a;};
 const fmt=(v,money=false)=>new Intl.NumberFormat(lang==="en"?"en-IE":lang==="ca"?"ca-ES":"es-ES",money?{style:"currency",currency:"EUR",maximumFractionDigits:0}:{maximumFractionDigits:1}).format(v);
 const svg=(path)=>{const a=n("span","te-symbol");a.innerHTML='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';return a;};
 const style=n("style");style.textContent=EDITORIAL_TOWER_STYLE;document.head.append(style);document.body.dataset.towerEditorial="true";
 const title=head.querySelector("h1").textContent,deep=oldNext.querySelector("a[data-demo-event=layer3_open]")?.cloneNode(true),contact=oldEnd?.querySelector("a.j-btn")?.cloneNode(true)||document.querySelector(".j-header .j-contact")?.cloneNode(true);
 const ranges=Array.from(oldControls.querySelectorAll("input[type=range]")),base=ranges.map(r=>Number(r.value)),reset=document.getElementById("reset");
 if(ranges.length!==5||!reset)return;
 const hero=n("section","te-hero");hero.append(n("h1","",title));head.before(hero);
 const section=(cls,title,lined=false)=>{const outer=n("section","te-section "+cls),wrap=n("div","te-wrap");outer.append(wrap);if(title)wrap.append(n("h2",lined?"te-lined":"",title));return [outer,wrap];};
 const list=(items)=>{const a=n("ul");items.forEach(t=>a.append(n("li","",t)));return a;};
 const [ctx,cw]=section("te-context",l("Contexto","Context","Context"),true);
 cw.append(list([l("Cada día llegan incidencias de transporte que requieren revisión.","Cada dia arriben incidències de transport que requereixen revisió.","Transport exceptions arrive every day and require review."),l("El equipo dispone de una capacidad de revisión limitada.","L’equip disposa d’una capacitat de revisió limitada.","The team has limited review capacity."),l("Las incidencias no revisadas pueden generar costes, retrasos y trabajo pendiente.","Les incidències no revisades poden generar costos, retards i feina pendent.","Unreviewed exceptions can generate costs, delays and outstanding work.")]));
 const [fr,fw]=section("te-framing",l("¿Qué cambiaría si ajustásemos la capacidad de revisión?","Què canviaria si ajustéssim la capacitat de revisió?","What would change if we adjusted review capacity?"));
 const pair=n("div","te-pair");
 const pc=(icon,t,copy)=>{const a=n("article"),b=n("div");b.append(n("h3","",t),n("p","",copy));a.append(svg(icon),b);return a;};
 pair.append(pc('<path d="M20 5 36 33H4Z"/><path d="M20 15v9m0 4h.01"/>',l("Problema","Problema","Problem"),l("Las incidencias sin revisar acumulan riesgo operativo y trabajo pendiente.","Les incidències sense revisar acumulen risc operatiu i feina pendent.","Unreviewed exceptions accumulate operational risk and outstanding work.")),pc('<path d="M6 33V24h7v9Zm11 0V15h7v18Zm11 0V6h7v27Z" fill="currentColor" stroke="none"/>',l("Solución","Solució","Solution"),l("Ajustar la capacidad de revisión para reducir incidencias pendientes y valorar el coste esperado.","Ajustar la capacitat de revisió per reduir incidències pendents i valorar el cost esperat.","Adjust review capacity to reduce outstanding exceptions and assess expected cost.")));fw.append(pair);
 const [mo,mw]=section("te-modelling",l("Modelización de escenarios","Modelització d’escenaris","Scenario modelling"),true),model=n("div","te-model");
 model.append(svg('<circle cx="20" cy="20" r="6"/><path d="M16 4h8l1 5 4 2 5-2 4 7-4 4v4l4 4-4 7-5-2-4 2-1 5h-8l-1-5-4-2-5 2-4-7 4-4v-4l-4-4 4-7 5 2 4-2Z" transform="translate(2 1) scale(.9)"/>'),n("h3","",l("Qué considera el modelo","Què considera el model","What the model considers")),list([l("Volumen diario de incidencias recibidas","Volum diari d’incidències rebudes","Daily volume of incoming exceptions"),l("Capacidad de revisión durante seis horas al día","Capacitat de revisió durant sis hores al dia","Review capacity over six hours per day"),l("Impacto esperado por incidencia sin revisar","Impacte esperat per incidència sense revisar","Expected impact per unreviewed exception"),l("Proporción de impacto evitable al revisar a tiempo","Proporció d’impacte evitable en revisar a temps","Share of impact avoidable with timely review"),l("Coste del equipo y de ampliar su capacidad","Cost de l’equip i d’ampliar-ne la capacitat","Team cost and cost of additional capacity")]));mw.append(model);
 const dash=n("section","te-wrap te-dashboard"),panel=n("section","te-panel"),results=n("section","te-results"),form=n("div","te-controls-inner");
 panel.id="tower-adjust";panel.append(n("h2","",l("Ajusta el escenario","Ajusta l’escenari","Adjust the scenario")),n("p","te-sub",l("Mueve los controles y compara los resultados al instante.","Mou els controls i compara els resultats a l’instant.","Move the controls and compare results instantly.")),form);
 const labels=[l("Incidencias recibidas al día","Incidències rebudes al dia","Incoming exceptions per day"),l("Capacidad diaria de revisión","Capacitat diària de revisió","Daily review capacity"),l("Coste por incidencia no revisada","Cost per incidència no revisada","Cost per unreviewed exception"),l("Impacto evitable al revisar","Impacte evitable en revisar","Impact avoidable by review"),l("Coste diario del refuerzo","Cost diari del reforç","Daily extra capacity cost")];
 const hints=[l("Avisos por jornada","Avisos per jornada","Alerts per day"),l("Revisiones en 6 horas de equipo","Revisions en 6 hores d’equip","Reviews over 6 team-hours"),l("Pérdida esperada por caso pendiente","Pèrdua esperada per cas pendent","Expected loss per outstanding case"),l("Porcentaje de riesgo que puede evitarse","Percentatge de risc que es pot evitar","Share of risk that can be avoided"),l("Por cada revisión/h adicional sobre 6","Per cada revisió/h addicional sobre 6","Per extra review/hour above 6")];
 const display=ranges.map((r,i)=>{
  const lab=n("label","te-control"),row=n("div","te-control-head"),out=n("output");out.id="tower-out-"+i;out.htmlFor=r.id;row.append(n("span","",labels[i]),out);lab.htmlFor=r.id;lab.append(row,r,n("small","",hints[i]));form.append(lab);return out;
 });
 const horizon=n("input");horizon.type="range";horizon.min="7";horizon.max="90";horizon.step="1";horizon.value="30";horizon.id="tower-days";
 const hl=n("label","te-control"),hr=n("div","te-control-head"),ho=n("output");hl.htmlFor=horizon.id;ho.htmlFor=horizon.id;hr.append(n("span","",l("Horizonte temporal","Horitzó temporal","Time horizon")),ho);hl.append(hr,horizon,n("small","",l("Días de operación con las mismas condiciones","Dies d’operació amb les mateixes condicions","Operating days under the same conditions")));form.append(hl);
 reset.className="te-reset";panel.append(reset);
 results.id="tower-outcome";results.append(n("h2","",l("Resultados: comparación de escenarios","Resultats: comparació d’escenaris","Results: scenario comparison")),n("p","",l("La situación actual permanece fija. Los resultados del escenario propuesto cambian con tus decisiones.","La situació actual es manté fixa. Els resultats de l’escenari proposat canvien amb les teves decisions.","The current baseline stays fixed. Proposed results change with your decisions.")));
 const charts=n("div","te-charts"),chart=(t,cls="")=>{const a=n("article","te-chart "+cls);a.append(n("h3","",t));const d=n("p","te-delta"),plot=n("div"),cap=n("p","te-chart-caption");a.append(d,plot,cap);charts.append(a);return {a,d,plot,cap};};
 const pc1=chart(l("Incidencias sin revisar","Incidències sense revisar","Unreviewed exceptions")),pc2=chart(l("Coste esperado total","Cost esperat total","Total expected cost")),trend=chart(l("Evolución de incidencias sin revisar acumuladas","Evolució d’incidències sense revisar acumulades","Cumulative unreviewed exceptions"),"te-trend");trend.d.remove();
 const legend=n("div","te-legend");for(const t of [l("Situación actual","Situació actual","Current baseline"),l("Escenario propuesto","Escenari proposat","Proposed scenario")]){const s=n("span");s.append(n("i"),document.createTextNode(t));legend.append(s);}trend.a.insertBefore(legend,trend.cap);
 results.append(charts);dash.append(panel,results);
 const insight=n("div","te-insight");insight.setAttribute("aria-live","polite");insight.innerHTML='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="15" cy="17" r="12"/><circle cx="15" cy="17" r="6"/><path d="m15 17 13-13m-7 0h7v7"/></svg>';const insightText=n("span");insight.append(insightText);
 const end=n("section","te-wrap te-end"),dec=n("article","te-decision"),rules=n("article"),decList=list([]);
 dec.append(n("h2","",l("Conclusiones y decisiones a tomar","Conclusions i decisions a prendre","Conclusions and decisions")),decList);rules.append(n("h2","",l("Reglas del caso","Regles del cas","Case assumptions")));
 const rb=n("div","te-rulebox");rb.append(list([l("6 horas de revisión por día y 30 € por hora de equipo.","6 hores de revisió al dia i 30 € per hora d’equip.","6 review hours per day and €30 per team-hour."),l("Coste total = equipo + refuerzo + riesgo esperado de casos revisados y no revisados.","Cost total = equip + reforç + risc esperat de casos revisats i no revisats.","Total cost = team + extra capacity + expected risk of reviewed and unreviewed cases."),l("La proyección acumula incidencias no revisadas por jornada; no simula su resolución posterior.","La projecció acumula incidències no revisades per jornada; no en simula la resolució posterior.","The projection accumulates daily unreviewed exceptions; it does not simulate their later resolution."),l("Ejemplo parametrizable: validar hipótesis y costes con datos operativos reales.","Exemple parametritzable: validar hipòtesis i costos amb dades operatives reals.","Configurable example: validate assumptions and costs using operational data.")]));rules.append(rb);end.append(dec,rules);
 const cta=n("section","te-cta"),ctw=n("div","te-wrap"),copy=n("div"),links=n("div");copy.append(n("h2","",l("Contactar con SC-Analytics","Contactar amb SC-Analytics","Contact SC-Analytics")),n("p","",l("Analiza tus escenarios de logística y toma decisiones basadas en datos.","Analitza els teus escenaris de logística i pren decisions basades en dades.","Analyse your logistics scenarios and make data-driven decisions.")));
 if(contact){contact.className="";contact.textContent=l("Solicitar una demo →","Sol·licitar una demo →","Request a demo →");links.append(contact);}if(deep){deep.className="";deep.textContent=l("Explorar la solución completa →","Explorar la solució completa →","Explore the full solution →");links.append(deep);}ctw.append(copy,links);cta.append(ctw);
 const engine=n("div","te-engine");engine.append(oldOutcome);oldOutcome.hidden=true;head.replaceWith(ctx,fr,mo,dash,insight,end,cta,engine);oldSim.remove();oldNext.remove();oldEnd?.remove();
 // Retain original engine output IDs so original analytics and model event listeners continue working.
 const engineOutputs=n("div","te-engine");for(let i=0;i<ranges.length;i++){const o=n("output");o.id="out-"+i;engineOutputs.append(o);}engine.append(engineOutputs);
 const run=v=>Object.fromEntries(LOG_MODELS.journeyLog0.run(...v).map(x=>[x.key,x.value]));
 const initial=run(base);
 const ceiling=v=>{if(v<=0)return 1;const p=10**Math.floor(Math.log10(v));return Math.ceil(v/p*1.12)*p;};
 const signed=(v,money=false)=>(v<0?"−":v>0?"+":"")+fmt(Math.abs(v),money);
 const sbase=l("Actual","Actual","Current"),snew=l("Propuesto","Proposat","Proposed");
 function bar(c,a,b,money,days){
  const max=ceiling(Math.max(a,b)),W=360,H=205,left=money?76:54,right=13,top=26,bottom=37,baseline=H-bottom,y=v=>baseline-(v/max)*(baseline-top),space=W-left-right,x1=left+space*.28,x2=left+space*.75,bw=Math.min(74,space*.31);
  let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+fmt(a,money)+' vs '+fmt(b,money)+'">';
  for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);s+='<line x1="'+left+'" x2="'+(W-right)+'" y1="'+yy+'" y2="'+yy+'" stroke="#e1e3df"/><text x="'+(left-7)+'" y="'+(yy+4)+'" text-anchor="end">'+fmt(v,money)+'</text>';}
  for(const [x,v,fill,label] of [[x1,a,"#205655",sbase],[x2,b,"#7da46c",snew]]){s+='<rect x="'+(x-bw/2)+'" y="'+y(v)+'" width="'+bw+'" height="'+(baseline-y(v))+'" rx="2" fill="'+fill+'"/><text x="'+x+'" y="'+(y(v)-6)+'" text-anchor="middle" font-weight="700" font-size="12">'+fmt(v,money)+'</text><text x="'+x+'" y="'+(baseline+17)+'" text-anchor="middle">'+label+'</text>';}
  c.plot.innerHTML=s+'</svg>';c.d.textContent=a!==0?signed((b-a)/a*100)+" %":signed(b-a,money);c.d.toggleAttribute("data-worse",b>a);c.cap.textContent=l("Total estimado durante ","Total estimat durant ","Estimated total over ")+days+l(" días de operación."," dies d’operació."," operating days.");
 }
 function line(a,b,days){
  const W=720,H=218,left=60,right=67,top=15,bottom=34,baseY=H-bottom,max=ceiling(Math.max(a,b)*days),x=d=>left+d/days*(W-left-right),y=v=>baseY-v/max*(baseY-top);
  let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+fmt(a*days)+' vs '+fmt(b*days)+'">';
  for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);s+='<line x1="'+left+'" x2="'+(W-right)+'" y1="'+yy+'" y2="'+yy+'" stroke="#e1e3df"/><text x="'+(left-7)+'" y="'+(yy+4)+'" text-anchor="end">'+fmt(v)+'</text>';}
  for(const d of [...new Set([0,Math.round(days/4),Math.round(days/2),Math.round(days*3/4),days])])s+='<text x="'+x(d)+'" y="'+(H-15)+'" text-anchor="middle">'+d+'</text>';
  for(const [v,col] of [[a,"#205655"],[b,"#7da46c"]]){s+='<path d="M '+x(0)+' '+y(0)+' L '+x(days)+' '+y(v*days)+'" fill="none" stroke="'+col+'" stroke-width="3"/><circle cx="'+x(days)+'" cy="'+y(v*days)+'" r="4" fill="'+col+'"/>';}
  for(const [v,col,offset] of [[a,"#205655",a===b?-8:0],[b,"#517f53",a===b?14:0]])s+='<text x="'+(x(days)+8)+'" y="'+(y(v*days)+4+offset)+'" fill="'+col+'" font-weight="700">'+fmt(v*days)+'</text>';
  trend.plot.innerHTML=s+'</svg>';trend.cap.textContent=l("Eje horizontal: días de operación. Cada día suma los casos que quedan sin revisar en esa jornada.","Eix horitzontal: dies d’operació. Cada dia suma els casos que queden sense revisar en aquella jornada.","Horizontal axis: operating days. Each day adds cases left unreviewed on that day.");
 }
 function render(){
  const v=ranges.map(r=>Number(r.value)),r=run(v),days=Number(horizon.value);
  for(let i=0;i<v.length;i++)display[i].textContent=i===1?fmt(v[i]*6):i===2||i===4?fmt(v[i],true):i===3?fmt(v[i])+" %":fmt(v[i]);
  ho.textContent=days;
  bar(pc1,initial.pending*days,r.pending*days,false,days);bar(pc2,initial.totalCost*days,r.totalCost*days,true,days);line(initial.pending,r.pending,days);
  const pd=(r.pending-initial.pending)*days,cd=(r.totalCost-initial.totalCost)*days;
  insightText.textContent=l("Frente a la situación actual: ","Respecte de la situació actual: ","Compared with the current baseline: ")+signed(pd)+l(" incidencias sin revisar y "," incidències sense revisar i "," unreviewed exceptions and ")+signed(cd,true)+l(" de coste esperado en "," de cost esperat en "," in expected cost over ")+days+l(" días."," dies."," days.");
  const assumptions=v[0]!==base[0]||v.slice(2).some((z,i)=>z!==base[i+2]);
  const decision=[r.pending>0?l("Valorar cómo cubrir las "+fmt(r.pending)+" incidencias diarias que siguen sin revisión.","Valorar com cobrir les "+fmt(r.pending)+" incidències diàries que segueixen sense revisió.","Assess how to cover the "+fmt(r.pending)+" daily exceptions still unreviewed."):l("La capacidad propuesta cubre todas las incidencias diarias del escenario.","La capacitat proposada cobreix totes les incidències diàries de l’escenari.","Proposed capacity covers all daily exceptions in the scenario."),cd<0?l("El escenario reduce el coste esperado en "+fmt(-cd,true)+" durante el periodo; comprobar que el refuerzo sea viable.","L’escenari redueix el cost esperat en "+fmt(-cd,true)+" durant el període; comprovar que el reforç sigui viable.","The scenario reduces expected cost by "+fmt(-cd,true)+" over the period; check that extra capacity is feasible."):cd>0?l("El coste esperado aumenta en "+fmt(cd,true)+". Valorar si la mejora del servicio lo justifica.","El cost esperat augmenta en "+fmt(cd,true)+". Valorar si la millora del servei ho justifica.","Expected cost rises by "+fmt(cd,true)+". Assess whether service improvements justify it."):l("El coste esperado no cambia respecto a la situación actual.","El cost esperat no canvia respecte de la situació actual.","Expected cost is unchanged from the baseline."),assumptions?l("Has cambiado hipótesis de demanda, riesgo o coste; la diferencia no se atribuye solo a la capacidad.","Has canviat hipòtesis de demanda, risc o cost; la diferència no s’atribueix només a la capacitat.","You changed demand, risk or cost assumptions; the difference is not due to capacity alone."):l("Priorizar las incidencias de mayor impacto y validar el coste del refuerzo con datos reales.","Prioritzar les incidències de més impacte i validar el cost del reforç amb dades reals.","Prioritise higher-impact exceptions and validate extra capacity costs with real data.")];
  decList.replaceChildren(...decision.map(t=>n("li","",t)));
 }
 ranges.forEach(r=>r.addEventListener("input",render));horizon.addEventListener("input",render);reset.addEventListener("click",()=>{horizon.value="30";render();});
 // Start with a visible, non-trivial proposal while preserving the original baseline and reset.
 ranges[1].value=String(Math.min(Number(ranges[1].max),base[1]+Number(ranges[1].step)));ranges[1].dispatchEvent(new Event("input",{bubbles:true}));render();
}

const spec=presentationFor(new URLSearchParams(location.search).get("case"));
if(document.body.dataset.sector==="SC01"&&document.body.dataset.layer==="2"&&spec){if(spec.model==="journeyLog0")editorialTower();else mount(spec);}
