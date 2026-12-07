// Commercial SC01 layer-two review: five distinct layouts, existing decision engine unchanged.
import "../../journey.js";

const CASES = {
  "SC01-P07": {mode:"brief", number:"01", title:["Ejecutiva · esencial","Executiva · essencial","Executive · essentials"], lead:["Una decisión rápida: ¿cuánta capacidad de revisión necesitas?","Una decisió ràpida: quanta capacitat de revisió necessites?","A quick decision: how much review capacity do you need?"], points:[
    [["Detectar","Detectar","Detect"],["Incidencias que quedan pendientes.","Incidències que queden pendents.","Exceptions left outstanding."]],
    [["Comparar","Comparar","Compare"],["Coste esperado y capacidad de revisión.","Cost esperat i capacitat de revisió.","Expected cost and review capacity."]],
    [["Decidir","Decidir","Decide"],["Si compensa reforzar el equipo.","Si compensa reforçar l’equip.","Whether extra team capacity is worthwhile."]]
  ]},
  "SC01-P08": {mode:"visual", number:"02", title:["Visual · resultados primero","Visual · resultats primer","Visual · results first"], lead:["Compara el coste esperado y las averías antes de decidir cuántos vehículos revisar.","Compara el cost esperat i les avaries abans de decidir quants vehicles revisar.","Compare expected cost and breakdowns before deciding how many vehicles to inspect."], points:[
    [["Riesgo","Risc","Risk"],["Probabilidad de avería.","Probabilitat d’avaria.","Breakdown probability."]],
    [["Prevención","Prevenció","Prevention"],["Vehículos revisados.","Vehicles revisats.","Vehicles inspected."]],
    [["Impacto","Impacte","Impact"],["Coste e incidencias esperadas.","Cost i incidències esperades.","Expected cost and incidents."]]
  ]},
  "SC01-P10": {mode:"technical", number:"03", title:["Técnica · explicación bajo demanda","Tècnica · explicació a demanda","Technical · explanation on demand"], lead:["Identifica las desviaciones que pueden pasar desapercibidas y entiende qué explica el resultado.","Identifica les desviacions que poden passar desapercebudes i entén què explica el resultat.","Identify deviations that may go unnoticed and understand what drives the result."], points:[
    [["Datos","Dades","Data"],["Servicios, costes y desviaciones registradas.","Serveis, costos i desviacions registrades.","Recorded services, costs and deviations."]],
    [["Hipótesis","Hipòtesis","Assumptions"],["Frecuencia de desviaciones y porcentaje de detección.","Freqüència de desviacions i percentatge de detecció.","Deviation frequency and detection rate."]],
    [["Interpretación","Interpretació","Interpretation"],["El coste no detectado es una estimación; no es dinero recuperado.","El cost no detectat és una estimació; no són diners recuperats.","Undetected cost is an estimate, not recovered cash."]]
  ]},
  "SC01-P16": {mode:"consultative", number:"04", title:["Consultiva · todo a la vista","Consultiva · tot a la vista","Consultative · everything visible"], lead:["¿Qué cambiaría si parte de la revisión documental se automatizara?","Què canviaria si s’automatitzés part de la revisió documental?","What would change if part of document review were automated?"], points:[
    [["Problema","Problema","Problem"],["Documentos que consumen tiempo de revisión.","Documents que consumeixen temps de revisió.","Documents that consume review time."]],
    [["Solución","Solució","Solution"],["Automatizar pasos repetitivos y mantener revisión humana.","Automatitzar passos repetitius i mantenir revisió humana.","Automate repetitive steps and retain human review."]],
    [["Valor","Valor","Value"],["Comparar horas y costes bajo distintas hipótesis.","Comparar hores i costos amb hipòtesis diferents.","Compare hours and costs under different assumptions."]]
  ]},
  "SC01-P03": {mode:"decision", number:"05", title:["Decisión · alternativas y consecuencias","Decisió · alternatives i conseqüències","Decision · alternatives and consequences"], lead:["No se trata solo de recorrer menos kilómetros: decide qué capacidad y tiempo necesitas para cubrir las entregas.","No es tracta només de recórrer menys quilòmetres: decideix quina capacitat i temps necessites per cobrir els lliuraments.","It is not just about fewer kilometres: decide what capacity and shift time you need to cover deliveries."], points:[
    [["A · Plan inicial","A · Pla inicial","A · Starting plan"],["Mantén la capacidad y el turno de referencia.","Mantén la capacitat i el torn de referència.","Keep baseline capacity and shift duration."]],
    [["B · Tu alternativa","B · La teva alternativa","B · Your alternative"],["Modifica el vehículo o la duración del turno.","Modifica el vehicle o la durada del torn.","Change vehicle capacity or shift length."]],
    [["C · Qué validar","C · Què validar","C · What to validate"],["Compara costes y entregas pendientes antes de elegir.","Compara costos i lliuraments pendents abans de triar.","Compare cost and unserved deliveries before choosing."]]
  ]}
};
export function presentationFor(caseId){return CASES[caseId] || null;}
const spec = presentationFor(new URLSearchParams(location.search).get("case"));
const body = document.body;


function mount(spec) {
  const head = document.querySelector(".j-try-head");
  const sim = document.querySelector(".j-simulator");
  const metrics = document.getElementById("metrics");
  const controls = document.getElementById("adjust");
  const full = document.querySelector(".j-breadcrumb-next");
  if (!head || !sim || !metrics || !controls || !full) return;
  const ix = Math.max(0, ["es","ca","en"].indexOf(document.documentElement.lang));
  const l = values => values[ix];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  body.dataset.logisticsPresentation = spec.mode;
  const style = el("style");
  style.textContent = STYLE;
  document.head.append(style);
  const panel = el("section","lp-intro");
  panel.setAttribute("aria-label",l(["Presentación del reto","Presentació del repte","Challenge presentation"]));
  panel.append(el("p","lp-design",spec.number+" · "+l(spec.title)));
  panel.append(el("p","lp-lead",l(spec.lead)));
  const points = el("ul","lp-points");
  for (const [label,copy] of spec.points) {
    const li = el("li");
    li.append(el("strong","",l(label)),el("span","",l(copy)));
    points.append(li);
  }
  if (spec.mode === "technical") {
    const details = el("details","lp-intro-details");
    details.append(el("summary","",l(["Qué vamos a analizar","Què analitzarem","What we will analyse"])),points);
    panel.append(details);
  } else panel.append(points);
  const actions = el("div","lp-actions");
  const deep = full.cloneNode(true);
  deep.className = "j-btn lp-primary";
  deep.textContent = l(["Explorar la solución completa","Explorar la solució completa","Explore the full solution"]);
  actions.append(deep);
  const contact = document.querySelector(".j-end a.j-btn");
  if (contact) {
    const c = contact.cloneNode(true);
    c.className = "j-secondary lp-contact";
    c.textContent = l(["Hablemos de tu caso","Parlem del teu cas","Discuss your case"]);
    actions.append(c);
  }
  panel.append(actions,el("p","lp-caveat",l(["Ejemplo con datos sintéticos. Los resultados no son ahorros observados ni una previsión validada.","Exemple amb dades sintètiques. Els resultats no són estalvis observats ni una previsió validada.","Example using synthetic data. Results are not observed savings or a validated forecast."])));
  head.append(panel);
  if (spec.mode === "visual" || spec.mode === "decision") {
    const grid = el("div","lp-control-grid");
    const labels = Array.from(controls.querySelectorAll(":scope > label.j-control"));
    for (const label of labels) {
      const unit = el("div","lp-control-unit");
      const next = label.nextElementSibling;
      unit.append(label);
      if (next && next.classList.contains("j-compact-control")) unit.append(next);
      grid.append(unit);
    }
    const reset = document.getElementById("reset");
    if (reset) controls.insertBefore(grid,reset); else controls.append(grid);
  }
  function bulletize(root) {
    for (const div of root.querySelectorAll(".j-info > div")) {
      const ps = Array.from(div.children).filter(x=>x.tagName==="P");
      if (!ps.length) continue;
      const ul=el("ul","lp-explainer-list");
      ps.forEach((p,i)=>{
        const li=el("li");
        li.append(el("strong","",i===0?l(["Significado: ","Significat: ","Meaning: "]):l(["Prueba: ","Prova: ","Try: "])));
        while(p.firstChild) li.append(p.firstChild);
        ul.append(li); p.remove();
      });
      div.prepend(ul);
    }
  }
  function expand(root) {
    // Replace native disclosures with visible semantic sections only for layout 04.
    for(const d of Array.from(root.querySelectorAll("details")).reverse()){
      const section = el("section",d.className+" lp-expanded");
      if(d.id) section.id=d.id;
      const summary=Array.from(d.children).find(n=>n.tagName==="SUMMARY");
      if(summary){const h=el("h3","lp-expanded-heading",summary.textContent);summary.remove();section.append(h);}
      while(d.firstChild) section.append(d.firstChild);
      d.replaceWith(section);
    }
  }
  if(spec.mode==="technical" || spec.mode==="consultative") bulletize(sim);
  if(spec.mode==="consultative") expand(sim);
  let observer;
  const refresh = () => {
    if (observer) observer.disconnect();
    if(spec.mode==="consultative"){bulletize(metrics);expand(metrics);}
    if(spec.mode==="decision"){
      const decision = metrics.querySelector(":scope > .j-decision-summary");
      if(decision && metrics.firstElementChild!==decision) metrics.prepend(decision);
    }
    if(observer) observer.observe(metrics,{childList:true});
  };
  observer = new MutationObserver(refresh);
  refresh();
}
const STYLE = `
body[data-logistics-presentation]{--lp-ink:#183647;--lp-border:#d5e0e6;--lp-muted:#506777;--lp-blue:#315e7b}
body[data-logistics-presentation] .lp-intro{margin:20px 0 0;padding:20px 22px;background:#fff;border:1px solid var(--lp-border);border-radius:10px;display:grid;gap:14px}
body[data-logistics-presentation] .lp-design{color:var(--lp-blue);font-size:12px;font-weight:750;letter-spacing:.08em;text-transform:uppercase}
body[data-logistics-presentation] .lp-lead{font-size:clamp(17px,2vw,22px);font-weight:650;color:var(--lp-ink);line-height:1.35;max-width:900px;margin:0}
body[data-logistics-presentation] .lp-points{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
body[data-logistics-presentation] .lp-points li{display:flex;flex-direction:column;gap:5px;padding:12px 14px;background:#f3f6f8;border-left:3px solid #7998ac;border-radius:5px;min-width:0}
body[data-logistics-presentation] .lp-points strong{font-size:15px;color:var(--lp-ink)}
body[data-logistics-presentation] .lp-points span{font-size:14px;color:var(--lp-muted);line-height:1.45}
body[data-logistics-presentation] .lp-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
body[data-logistics-presentation] .lp-primary{background:#205655;color:#fff;min-height:48px}
body[data-logistics-presentation] .lp-contact{min-height:48px;color:var(--lp-ink)}
body[data-logistics-presentation] .lp-caveat{font-size:12px;color:#526777;line-height:1.45;margin:0;max-width:none}
body[data-logistics-presentation] .lp-control-unit{min-width:0}
body[data-logistics-presentation] .lp-explainer-list{list-style:disc;padding:0 0 0 19px;margin:0;display:grid;gap:6px;line-height:1.45}
body[data-logistics-presentation] .lp-explainer-list strong{font-weight:700;color:var(--lp-ink)}
/* 01 · compact executive view: reduce duplicated readings, retain underlying disclosures. */
body[data-logistics-presentation="brief"] .lp-intro{padding:16px 20px;gap:10px}
body[data-logistics-presentation="brief"] .lp-points li{background:none;border-left:0;padding:5px 12px 5px 0;border-right:1px solid var(--lp-border);border-radius:0}
body[data-logistics-presentation="brief"] .lp-points li:last-child{border-right:0}
body[data-logistics-presentation="brief"] .j-simulator{padding:16px;background:#f8fafb}
body[data-logistics-presentation="brief"] .j-start{padding:15px 18px}
body[data-logistics-presentation="brief"] .j-start h2{font-size:23px}
body[data-logistics-presentation="brief"] .j-mini-trial,body[data-logistics-presentation="brief"] .j-reading,body[data-logistics-presentation="brief"] .j-comparison{display:none}
body[data-logistics-presentation="brief"] .j-compact-control{margin-bottom:11px}
body[data-logistics-presentation="brief"] .j-impact{padding:12px}
body[data-logistics-presentation="brief"] .j-metric{padding:12px 14px}
body[data-logistics-presentation="brief"] .j-simulator .j-more{margin-top:8px;padding:8px 11px}
body[data-logistics-presentation="brief"] .j-decision-summary{margin-top:10px;padding:12px 14px}
/* 02 · KPI dashboard: results first, side-by-side indicators and separate input cards. */
body[data-logistics-presentation="visual"] .lp-intro{background:#edf3f7}
body[data-logistics-presentation="visual"] .lp-points li{background:#fff;border:1px solid var(--lp-border);border-left:3px solid #6487a0}
body[data-logistics-presentation="visual"] .j-sim{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
body[data-logistics-presentation="visual"] .j-results{grid-row:1}
body[data-logistics-presentation="visual"] .j-controls{grid-row:2;background:#eaf1f5}
body[data-logistics-presentation="visual"] #metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
body[data-logistics-presentation="visual"] #metrics > :not(.j-metric){grid-column:1/-1}
body[data-logistics-presentation="visual"] #metrics .j-metric{margin:0;min-width:0}
body[data-logistics-presentation="visual"] .j-result-main strong{font-size:clamp(28px,3.8vw,48px)}
body[data-logistics-presentation="visual"] .j-reading{display:none}
body[data-logistics-presentation="visual"] .j-story-facts{display:none}
body[data-logistics-presentation="visual"] .lp-control-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:12px}
body[data-logistics-presentation="visual"] .lp-control-unit{background:white;border:1px solid var(--lp-border);border-radius:8px;padding:14px}
/* 03 · progressive disclosure: compact visible intro, structured deeper information. */
body[data-logistics-presentation="technical"] .lp-intro{border-left:4px solid #527c9c}
body[data-logistics-presentation="technical"] .lp-intro-details{border:1px solid var(--lp-border);border-radius:6px;padding:11px 14px;background:#f7f9fa}
body[data-logistics-presentation="technical"] .lp-intro-details summary{cursor:pointer;font-weight:700;color:var(--lp-blue)}
body[data-logistics-presentation="technical"] .lp-intro-details[open] .lp-points{margin-top:12px}
body[data-logistics-presentation="technical"] .j-simulator details summary{font-weight:700;color:#315e7b}
body[data-logistics-presentation="technical"] .j-simulator .j-more[open]{border-color:#90aaba}
body[data-logistics-presentation="technical"] .j-info[open]>div{border-left:3px solid #7998ac}
/* 04 · all information visible, no accordions inside the simulator. */
body[data-logistics-presentation="consultative"] .lp-intro{background:#f8fafb}
body[data-logistics-presentation="consultative"] .lp-points{grid-template-columns:1fr}
body[data-logistics-presentation="consultative"] .lp-points li{display:grid;grid-template-columns:minmax(105px,.3fr) minmax(0,1fr);align-items:start;background:#fff}
body[data-logistics-presentation="consultative"] .j-simulator{background:white;border:1px solid var(--lp-border)}
body[data-logistics-presentation="consultative"] .j-sim{grid-template-columns:minmax(0,1fr)}
body[data-logistics-presentation="consultative"] .j-controls{background:#f0f4f6}
body[data-logistics-presentation="consultative"] .lp-expanded{display:block;background:#fff;border:1px solid var(--lp-border);border-radius:7px;padding:12px 14px;margin:12px 0}
body[data-logistics-presentation="consultative"] .lp-expanded-heading{font:700 15px/1.35 Inter,Arial,sans-serif;color:var(--lp-ink);margin:0 0 8px;letter-spacing:0}
body[data-logistics-presentation="consultative"] .lp-expanded p,body[data-logistics-presentation="consultative"] .lp-expanded li{font-size:14px;line-height:1.5}
body[data-logistics-presentation="consultative"] .lp-expanded.j-info>div{background:transparent;border:0;padding:0}
body[data-logistics-presentation="consultative"] .j-mini-trial{display:none}
body[data-logistics-presentation="consultative"] .j-assumption-story{margin:0;padding:8px 0;border:0}
/* 05 · scenario decision layout: alternatives at the top, conclusion and impact before inputs. */
body[data-logistics-presentation="decision"] .lp-intro{border-top:4px solid #315e7b;background:#f5f8fa}
body[data-logistics-presentation="decision"] .lp-points li{background:#fff;border:1px solid #cbd9e1;border-top:3px solid #668ca2;border-left:1px solid #cbd9e1;padding:15px}
body[data-logistics-presentation="decision"] .lp-points li:nth-child(2){border-top-color:#205655}
body[data-logistics-presentation="decision"] .j-sim{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}
body[data-logistics-presentation="decision"] .j-results{grid-column:1;grid-row:1}
body[data-logistics-presentation="decision"] .j-controls{grid-column:2;grid-row:1;background:#eaf1f5}
body[data-logistics-presentation="decision"] .j-decision-summary{margin:0 0 15px;background:#eef3f8;border-color:#c5d5e3}
body[data-logistics-presentation="decision"] .j-decision-summary h3{color:#254b67}
body[data-logistics-presentation="decision"] .j-mini-trial{display:none}
body[data-logistics-presentation="decision"] .lp-control-unit{padding:10px 0;border-bottom:1px solid #cbd9e1}
body[data-logistics-presentation="decision"] .j-start{border-left:4px solid #7998ac}
@media(max-width:850px){
  body[data-logistics-presentation="decision"] .j-sim{grid-template-columns:minmax(0,1fr)}
  body[data-logistics-presentation="decision"] .j-controls{grid-column:1;grid-row:2}
  body[data-logistics-presentation="visual"] #metrics{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:600px){
  body[data-logistics-presentation] .lp-intro{padding:14px;gap:10px}
  body[data-logistics-presentation] .lp-points,body[data-logistics-presentation="visual"] .lp-control-grid{grid-template-columns:minmax(0,1fr)}
  body[data-logistics-presentation="brief"] .lp-points li{border-right:0;border-bottom:1px solid var(--lp-border);padding:6px 0}
  body[data-logistics-presentation="consultative"] .lp-points li{grid-template-columns:minmax(0,1fr)}
  body[data-logistics-presentation] .lp-actions>a{width:100%;text-align:center;white-space:normal}
}
`;

if (body.dataset.sector === "SC01" && body.dataset.layer === "2" && spec) mount(spec);
