import {studioText} from "./studio-localization.js";
import {DECISION_TEXT} from "./decision-locales.js";
/**
 * Transparent, synthetic-data decision rules for the SC-Analytics Solutions Lab.
 * No autonomous action, remote AI, external permissions or verified savings.
 */
export const familyColors={
 "predictive-models":{name:"Powder blue",main:"#437ca1",light:"#deedf8",soft:"#f1f7fc"},
 "optimization":{name:"Sage green",main:"#438568",light:"#e0efdf",soft:"#f3faf2"},
 "automation-ai":{name:"Soft turquoise",main:"#317f83",light:"#daf1ef",soft:"#effafa"},
 "modelling-scenarios":{name:"Blush pink",main:"#956880",light:"#f7e1eb",soft:"#fcf4f8"},
 "simulations":{name:"Pastel lavender",main:"#756aa2",light:"#e9e2f7",soft:"#f8f5fc"},
 "bi-reporting":{name:"Warm sand",main:"#9a7951",light:"#faefd9",soft:"#fdf9ef"},
 "custom-apps":{name:"Soft coral",main:"#aa7165",light:"#fae2dc",soft:"#fdf5f3"}
};
export const links=[
 ["predictive-models","Predictive Intelligence"],["optimization","Mathematical Optimisation"],
 ["modelling-scenarios","Modelling & Scenarios"],["simulations","Simulation & Risk"],
 ["bi-reporting","BI & Reporting"],["automation-ai","Automation & AI"],["custom-apps","CRM / ERP / Apps"]
];
const money=n=>new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(Number(n)||0);
const percent=n=>(100*n).toFixed(1)+"%";
export const number=value=>{
 if(typeof value==="number")return value;
 const raw=String(value??"").trim();
 // Reject intervals: they are not scalar decision indicators. Preserve compact magnitude.
 if(/\d\s*[–—]\s*[-+]?\d|\d\s+(?:a|to)\s+[-+]?\d|\d\s+[-]\s+\d/i.test(raw.replace(/[€£]/g,"")))return NaN;
 const scale=/\d\s*k\s*$/i.test(raw)?1000:/\d\s*m\s*$/i.test(raw)?1000000:1;
 const s=raw.replace(/[€£\s%]/g,"").replace(/[^0-9.,+\-]/g,"");
 if(!s)return NaN;const comma=s.lastIndexOf(","),dot=s.lastIndexOf(".");
 if(comma>=0&&dot>=0)return scale*Number(comma>dot?s.replaceAll(".","").replace(",","."):s.replaceAll(",",""));
 if(comma>=0)return scale*Number(/,\d{3}$/.test(s)?s.replaceAll(",",""):s.replace(",","."));
 if(dot>=0&&/\.\d{3}$/.test(s))return scale*Number(s.replaceAll(".",""));
 return scale*Number(s);
};
const metric=(result,query)=>result?.metrics?.find(m=>m.label.toLowerCase().includes(query.toLowerCase()));
const get=(result,query)=>number(metric(result,query)?.value);
const make=(level,why,threshold,next,review)=>({level,why,threshold,next,review});
const titles={act:"ACT / REVIEW OPTIONS",prepare:"PREPARE A CONTINGENCY",wait:"WAIT & MONITOR",review:"HUMAN REVIEW REQUIRED"};
export function evaluateDecision({id,result,params={},lang="en"}){
 const tr=(i,fallback)=>lang==="es"?DECISION_TEXT[i][0]:lang==="ca"?DECISION_TEXT[i][1]:fallback;
 const status=level=>({es:{act:"EVALUAR OPCIONES",prepare:"PREPARAR CONTINGENCIA",wait:"MANTENER Y MONITORIZAR",review:"REVISIÓN HUMANA NECESARIA"},ca:{act:"AVALUAR OPCIONS",prepare:"PREPARAR CONTINGÈNCIA",wait:"MANTENIR I MONITORAR",review:"REVISIÓ HUMANA NECESSÀRIA"}}[lang]?.[level]||titles[level]);
 if(!result)return {...make("review",tr(0,"The analysis has not been calculated."),tr(1,"Run an analysis first."),tr(2,"Check the inputs and run the current case."),tr(3,"When valid results are available.")),status:status('review'),id};
 let d;
 switch(id){
 case "revenue":{
  const data=result.future||[],avg=data.reduce((s,x)=>s+x.value,0)/(data.length||1),low=Math.min(...data.map(x=>x.low??x.value)),target=Number(params.capacity)||1;
  d=avg<target?make("review",tr(4,"Average forecast revenue (")+Math.round(avg)+tr(5," €k) is below the monthly target (")+target+tr(6," €k)."),tr(7,"Review the sales plan when average forecast revenue falls below ")+target+tr(8," €k/month."),tr(9,"Evaluate the sales pipeline, conversion and cash forecast."),tr(10,"At the next commercial forecast refresh."))
   :low<target?make("prepare",tr(11,"Average forecast revenue meets the target, but the lower indicative range falls below ")+target+tr(12," €k."),tr(13,"Prepare a downside scenario when the lower indicative range falls below ")+target+tr(8," €k/month."),tr(14,"Review revenue uncertainty and cash contingencies."),tr(10,"At the next commercial forecast refresh."))
   :make("wait",tr(15,"The lower indicative revenue range meets the monthly sales target."),tr(16,"Monitor while the lower indicative range is at or above ")+target+tr(8," €k/month."),tr(17,"Track actual revenue and forecast errors."),tr(10,"At the next commercial forecast refresh."));break;
 }
 case "demand":case "workforce":{
  const data=result.future||[],avg=data.reduce((s,x)=>s+x.value,0)/(data.length||1),high=Math.max(0,...data.map(x=>x.high||x.value)),cap=Number(params.capacity)||1;
  d=avg>cap?make("act",tr(18,"Average expected activity (")+Math.round(avg)+tr(19,") exceeds the configured capacity (")+cap+").",tr(20,"Review capacity if scenario-average activity > ")+cap+".",tr(21,"Compare additional resources with unserved-demand costs."),tr(22,"At the next planning cycle."))
   :high>cap?make("prepare",tr(23,"Average expected activity is ")+Math.round(avg)+tr(24," and the upper illustrative outlook reaches ")+Math.round(high)+tr(25,", above capacity ")+cap+".",tr(26,"Prepare when the upper indicative range exceeds ")+cap+".",tr(27,"Evaluate a temporary capacity option."),tr(28,"At the next forecast refresh."))
   :make("wait",tr(29,"The highest upper estimate (")+Math.round(high)+tr(30,") fits within capacity (")+cap+").",tr(31,"Wait while the upper indicative range is below ")+cap+".",tr(32,"Monitor capacity utilisation and forecast errors."),tr(33,"At the next data refresh."));
  break;
 }
 case "churn":case "delivery":{
  const risk=Number(result.probability)||0,threshold=Number(result.threshold)||.5;
  d=risk>=threshold?make("act",tr(34,"This example risk score of ")+percent(risk)+tr(35," exceeds the chosen threshold."),tr(36,"Escalate when risk ≥ ")+percent(threshold)+".",tr(37,"Review the case before authorising an intervention."),tr(38,"When new customer or delivery evidence arrives."))
   :make("wait",tr(39,"The current example risk score ")+percent(risk)+tr(40," remains below the threshold."),tr(36,"Escalate when risk ≥ ")+percent(threshold)+".",tr(41,"Continue monitoring; do not intervene automatically."),tr(42,"When input signals change."));
  break;
 }
 case "anomaly":d=(result.flags||[]).length?make("review",result.flags.length+tr(43," sample signals were flagged; an alert is not a confirmed incident."),tr(44,"Investigate when the robust deviation exceeds ")+params.sensitivity+tr(45," times the rolling scale."),tr(46,"Inspect flagged readings with an operator."),tr(47,"After the next sensor readings.")):make("wait",tr(48,"No current sample readings crossed the selected anomaly threshold."),tr(49,"Review on new outlying readings."),tr(50,"Continue monitoring."),tr(51,"At the next measurement."));break;
 case "cost":{
  const buffer=result.quote-result.high;
  d=make(buffer<0?"review":"prepare",tr(52,"The illustrative quote of ")+money(result.quote)+tr(53," is ")+money(Math.abs(buffer))+(buffer<0?tr(54," below"):tr(55," above"))+tr(56," the upper cost estimate."),tr(57,"Request a risk review if the upper estimate exceeds the proposed quote."),tr(58,"Validate the estimated range and margin before issuing a quote."),tr(59,"When scope, delivery distance or the target margin changes."));break;
 }
 case "resource-allocation":{
  const gain=get(result,"VALUE VS HEURISTIC");
  d=gain>10000?make("act",tr(60,"The optimal feasible initiative portfolio improves modelled net value by ")+money(gain)+tr(61," over a disclosed baseline."),tr(62,"Consider formal portfolio selection when improvement > €10,000 and the capacity constraints are met."),tr(63,"Validate project interdependencies and submit the feasible portfolio for review."),tr(64,"At the next investment and resource committee."))
  :gain>0?make("prepare",tr(65,"The feasible portfolio improves the illustrative benchmark by ")+money(gain)+".",tr(66,"Prepare alternatives when improvement is positive but ≤ €10,000."),tr(67,"Confirm projected benefits, project hours and constraints."),tr(68,"Before budget allocation."))
  :make("wait",tr(69,"No material modelled benefit over the current reference selection."),tr(70,"Keep the current portfolio when no feasible improvement is found."),tr(71,"Monitor budget and available delivery capacity."),tr(72,"After a project assumption changes."));break;
 }
 case "workforce-allocation":{
  const gain=get(result,"COST REDUCTION"),unserved=get(result,"UNSERVED CASES");
  d=gain>1000?make("act",tr(73,"Reassigning the example team reduces weighted operating cost by ")+money(gain)+tr(74," while respecting team and budget limits."),tr(75,"Review shift allocation when modelled reduction exceeds €1,000."),tr(76,"Check skills, working-time rules and staff availability before approval."),tr(77,"Before the next staffing rota."))
  :unserved>0?make("prepare",tr(78,"Some work remains unserved, but reallocating shifts provides limited modelled cost improvement."),tr(79,"Prepare more cover if unserved cases persist without a feasible reallocation."),tr(80,"Check flexible capacity and shifts with the highest service penalties."),tr(81,"Before the next peak shift."))
  :make("wait",tr(82,"The current shift allocation can meet demand under the selected assumptions."),tr(83,"Wait while all shifts remain covered."),tr(84,"Monitor actual arrivals and productivity."),tr(85,"At the next roster review."));break;
 }
 case "fleet-allocation":{
  const gain=get(result,"COST & SERVICE UPLIFT"),unserved=get(result,"UNSERVED ORDERS");
  d=gain>2000?make("act",tr(86,"Zone allocation improves modelled net service value by ")+money(gain)+tr(87," versus equal-share dispatch."),tr(88,"Review reassignment when value uplift > €2,000."),tr(89,"Evaluate changing fleet allocation before paying for additional vehicles."),tr(90,"Before the next dispatch plan."))
  :unserved>0?make("prepare",tr(91,"The lowest-cost trade-off leaves ")+unserved+tr(92," orders unserved under the selected budget and operating assumptions."),tr(93,"Prepare additional capacity if shortage penalties exceed added vehicle cost."),tr(94,"Compare temporary rental, routing and outsourcing."),tr(95,"At the next vehicle planning cycle."))
  :make("wait",tr(96,"The current fleet allocation can cover modelled demand."),tr(97,"Wait while all selected zones are sufficiently covered."),tr(98,"Track route demand and vehicle availability."),tr(99,"At the next fleet review."));break;
 }
 case "production-mix":{
  const gain=get(result,"IMPROVEMENT VS REFERENCE");
  d=gain>500?make("act",tr(100,"The exact product mix improves expected contribution by ")+money(gain)+tr(101," over the equal-share plan."),tr(102,"Review a production-mix change when uplift > €500."),tr(103,"Validate demand, machine time and batch constraints with production."),tr(104,"Before the next production schedule."))
  :make("wait",tr(105,"The candidate mix does not materially exceed the reference contribution."),tr(106,"Wait while improvement ≤ €500."),tr(107,"Monitor changes in margins, machine availability and orders."),tr(108,"At the next schedule update."));break;
 }
 case "inventory-allocation":{
  const gain=get(result,"CONTRIBUTION IMPROVEMENT"),fill=get(result,"DEMAND FULFILMENT");
  d=gain>500?make("act",tr(109,"The exact allocation produces ")+money(gain)+tr(110," more modelled contribution than the disclosed rule, with ")+String(fill)+tr(111,"% expected fill."),tr(112,"Consider a purchasing-plan review when improvement exceeds €500."),tr(113,"Validate supplier terms and costs, then submit for purchasing approval."),tr(114,"Before the next order cutoff."))
  :make("wait",tr(115,"The exact allocation is not materially better than the stated reference plan."),tr(116,"Wait while contribution uplift ≤ €500."),tr(117,"Monitor SKU demand and supply restrictions."),tr(118,"At the next replenishment run."));break;
 }
 case "invoice-flow":case "order-exceptions":case "service-routing":case "purchase-approvals":case "agent-workflow":{
  const key=id==="invoice-flow"?"EXCEPTIONS":id==="order-exceptions"?"REVIEW QUEUE":id==="service-routing"?"HUMAN ESCALATIONS":id==="agent-workflow"?"REQUIRES HUMAN ACTION":"HUMAN REVIEW QUEUE",count=get(result,key);
  d=count>0?make("review",count+tr(119," example items require policy review or exception handling."),tr(120,"Keep a human checkpoint whenever any exception is present."),tr(121,"Review the flagged sample records; do not execute actual approvals or transfers."),tr(122,"Once missing information has been supplied."))
   :make("prepare",tr(123,"All sample items meet the current illustrative routing conditions."),tr(124,"Release a workflow only after verifying rules and permissions."),tr(125,"Validate exceptions and audit logging on real data."),tr(126,"At the next policy update."));break;
 }
 case "pricing":{
  const increase=number(result.impact?.value),current=result.comparison?.series?.[0]?.a||0;
  d=increase>Math.abs(current)*.05?make("prepare",tr(127,"The modelled pricing alternative improves contribution by ")+money(increase)+".",tr(128,"Pilot changes only if estimated uplift exceeds 5% of baseline contribution."),tr(129,"Run a limited commercial experiment before changing all prices."),tr(130,"After observing customer conversion."))
   :make("wait",tr(131,"Modelled pricing alternatives do not show material improvement."),tr(132,"Wait while uplift ≤ 5% of baseline contribution."),tr(133,"Keep current pricing and monitor volume."),tr(134,"At the next pricing review."));break;
 }
 case "investment":{
  const npv=number(result.impact?.value),down=get(result,"DOWNSIDE NPV");
  d=npv<=0?make("wait",tr(135,"The investment's modelled NPV is ")+money(npv)+".",tr(136,"Wait while NPV ≤ €0."),tr(137,"Validate assumptions and seek alternative investments."),tr(138,"When a material benefit or cost estimate changes."))
  :down<=0?make("prepare",tr(139,"Base NPV is positive, but the downside case is ")+money(down)+".",tr(140,"Run a pilot if base NPV > 0 and downside NPV ≤ 0."),tr(141,"Reduce uncertainty before committing capital."),tr(142,"At the pilot decision point."))
  :make("act",tr(143,"Base and downside NPV are positive under the current assumptions."),tr(144,"Consider formal review when base and downside NPV exceed €0."),tr(145,"Submit to the appropriate financial approval process."),tr(146,"At the capital investment review."));break;
 }
 case "recurring":{
  const x=get(result,"LTV / CAC");d=x<2?make("review",tr(147,"The simplified customer economics have an LTV/CAC of ")+x+"×.",tr(148,"Investigate when LTV/CAC < 2×."),tr(149,"Review retention, acquisition costs and margins."),tr(150,"After verified cohort data."))
    :x<3?make("prepare",tr(151,"LTV/CAC is ")+x+tr(152,"× under the synthetic model."),tr(153,"Prepare if LTV/CAC is between 2× and 3×."),tr(154,"Test a bounded acquisition increase."),tr(155,"At the next cohort review."))
    :make("act",tr(151,"LTV/CAC is ")+x+tr(156,"×, but cash constraints require review."),tr(157,"Consider acquisition expansion only if ratio ≥ 3× and cash is available."),tr(158,"Request approval for a controlled test."),tr(159,"At the next acquisition review."));break;
 }
 case "hire-outsource":{
  const saved=get(result,"SAVINGS VS ALL OUTSOURCE"),hires=get(result,"NEW HIRES");
  d=hires===0?make("wait",tr(160,"Fully outsourced coverage is the lowest-cost option under the current example assumptions."),tr(161,"Wait on permanent hiring while no feasible plan with new staff reduces monthly cost."),tr(162,"Monitor supplier prices and volume persistence."),tr(163,"At the next staffing budget review."))
   :saved>2000?make("act",tr(164,"The cost-minimising scenario uses ")+hires+tr(165," internal hires and reduces modelled cost by ")+money(saved)+tr(166," versus outsourcing all work."),tr(167,"Consider recruitment review when the expected saving exceeds €2,000 per month."),tr(168,"Validate productivity, employer costs and legal constraints before approving recruitment."),tr(169,"Before signing employment contracts."))
   :make("prepare",tr(170,"Internal hiring shows a modest modelled economic advantage."),tr(171,"Prepare if the cost improvement is positive but ≤ €2,000."),tr(172,"Pilot internal capacity or renegotiate an outsourcing contract."),tr(173,"At the next demand review."));break;
 }
 case "business-stress":{
  const risk=get(result,"SERVICE CAPACITY BREACH")/100;
  d=risk>.3?make("act",tr(174,"Simulated capacity is breached in ")+percent(risk)+tr(175," of operating weeks."),tr(176,"Review capacity or contingency when simulated breach risk > 30%."),tr(177,"Compare temporary staffing and flex capacity with expected shortfall cost."),tr(178,"Before the next seasonal demand peak."))
   :risk>.1?make("prepare",tr(179,"Capacity breach risk is ")+percent(risk)+tr(180," under fictional demand and outage shocks."),tr(181,"Prepare contingency when breach risk is 10–30%."),tr(182,"Identify surge suppliers and reserve flexible cover."),tr(183,"At the next resilience exercise."))
   :make("wait",tr(184,"Capacity remains sufficient in most trials."),tr(185,"Maintain the current plan while breach risk ≤ 10%."),tr(186,"Monitor workloads, absences and data quality."),tr(187,"After new workload records arrive."));break;
 }
 case "executive-bi":{
  const revenue=get(result,"TARGET VARIANCE"),service=get(result,"ON-TIME SERVICE")/100,goal=Number(params.service)/100||.92;
  d=revenue<0||service<goal?make("review",[revenue<0?tr(188,"Revenue is ")+money(-revenue)+tr(189," below target."):"",service<goal?tr(190,"On-time service is ")+percent(service)+tr(191," against a ")+percent(goal)+tr(192," target."):""].filter(Boolean).join(" "),tr(193,"Escalate if revenue variance < €0 OR on-time service falls below ")+percent(goal)+".",tr(194,"Assign owners to the failing commercial or operational measures."),tr(195,"At the next executive management review."))
   :make("wait",tr(196,"Commercial and operational example targets are both met."),tr(197,"Monitor while revenue variance ≥ €0 and service ≥ ")+percent(goal)+".",tr(198,"Check underlying margin and capacity signals."),tr(199,"At the next executive reporting refresh."));break;
 }
 case "fleet-assets":{
  const renew=get(result,"RENEWAL CANDIDATES"),prepare=get(result,"PREPARE TO REPLACE");
  d=renew>0?make("act",renew+tr(200," vehicles meet both the configured age and modelled lifecycle-cost conditions."),tr(201,"Review replacement if asset age ≥ ")+String(params.age)+tr(202," years AND retaining it costs > replacement plus ")+money(params.buffer||0)+".",tr(203,"Compare actual repair history, disposal value and leasing offers before approval."),tr(204,"Before each flagged asset's next major maintenance period."))
   :prepare>0?make("prepare",prepare+tr(205," vehicles have a cost warning but do not meet all criteria."),tr(206,"Prepare when retain cost exceeds replacement cost without meeting final approval criteria."),tr(207,"Collect condition and usage evidence before committing."),tr(208,"At the next fleet lifecycle review."))
   :make("wait",tr(209,"No example assets currently meet replacement review criteria."),tr(210,"Continue operating while age and cost thresholds are not both crossed."),tr(211,"Monitor maintenance cost and downtime."),tr(212,"At the next asset inspection."));break;
 }
 case "stock-risk":{
  const risk=get(result,"STOCKOUT PROBABILITY")/100;
  d=risk>.25?make("act",tr(213,"Simulated stockout probability is ")+percent(risk)+".",tr(214,"Review replenishment when risk exceeds 25%."),tr(215,"Compare stock buffers, supplier lead times and shortage exposure."),tr(216,"At the next purchase cycle."))
  :risk>.1?make("prepare",tr(217,"Stockout risk is ")+percent(risk)+tr(218,", above the chosen comfort zone."),tr(219,"Prepare if risk is 10–25%."),tr(220,"Evaluate contingency supply."),tr(114,"Before the next order cutoff."))
  :make("wait",tr(221,"Simulated stockout risk is ")+percent(risk)+".",tr(222,"Monitor while risk ≤ 10%."),tr(223,"Keep observing volatility."),tr(224,"At the next inventory review."));break;
 }
 case "queue-risk":{
  const service=get(result,"SERVICE WITHIN SLA")/100;
  d=service<.8?make("act",tr(225,"Only ")+percent(service)+tr(226," of simulated requests meet the service target."),tr(227,"Review capacity if SLA < 80%."),tr(228,"Test extra staffing or lower handling times."),tr(229,"Before the next peak workload."))
  :service<.93?make("prepare",tr(230,"The modelled service level is ")+percent(service)+".",tr(231,"Prepare extra cover when 80% ≤ SLA < 93%."),tr(232,"Compare flexible staffing."),tr(233,"At the next shift plan."))
  :make("wait",tr(234,"Modelled service performance is ")+percent(service)+".",tr(235,"Keep the plan while SLA ≥ 93%."),tr(236,"Monitor arrival spikes."),tr(237,"After the next peak."));break;
 }
 case "delivery-risk":{
  const chance=get(result,"ON-TIME PROBABILITY")/100;
  d=chance<.8?make("review",tr(225,"Only ")+percent(chance)+tr(238," of simulated paths meet the deadline."),tr(239,"Do not commit before review when probability < 80%."),tr(240,"Revisit the target or add contingency."),tr(241,"Before a contractual deadline is accepted."))
  :chance<.95?make("prepare",tr(242,"The model meets the deadline in ")+percent(chance)+tr(243," of simulated runs."),tr(244,"Prepare contingency between 80% and 95%."),tr(245,"Review dependencies and buffer."),tr(246,"Before the project starts."))
  :make("wait",tr(247,"Simulated on-time probability is ")+percent(chance)+".",tr(248,"Maintain the plan if on-time probability ≥ 95%."),tr(249,"Track real milestone progress."),tr(250,"At the next milestone."));break;
 }
 case "sales-bi":{
  const gap=get(result,"TARGET VARIANCE");
  d=gap<0?make("review",tr(188,"Revenue is ")+money(-gap)+tr(251," below the selected target."),tr(252,"Investigate when net revenue variance < €0."),tr(253,"Inspect the lowest-performing segment or period."),tr(254,"At the next month-end close."))
   :make("wait",tr(255,"Revenue meets the selected reporting target."),tr(256,"Wait while target variance ≥ €0."),tr(257,"Check returns and margins before concluding."),tr(258,"At the next reporting refresh."));break;
 }
 case "logistics-bi":{
  const service=get(result,"ON-TIME DELIVERY")/100,goal=Number(params.goal)/100||.92;
  d=service<goal?make("act",tr(190,"On-time service is ")+percent(service)+tr(259," versus target ")+percent(goal)+".",tr(260,"Investigate if service falls below ")+percent(goal)+".",tr(261,"Review carrier and route-level delays."),tr(262,"At the next service review."))
   :make("wait",tr(263,"The current service rate meets its chosen target."),tr(264,"Maintain plan while service ≥ ")+percent(goal)+".",tr(265,"Watch for emerging late-delivery clusters."),tr(262,"At the next service review."));break;
 }
 case "profitability-bi":{
  const margin=get(result,"OPERATING CONTRIBUTION");
  d=margin<0?make("review",tr(266,"Modelled contribution is ")+money(margin)+".",tr(267,"Investigate when contribution is negative."),tr(268,"Validate costs and product mix with finance."),tr(269,"At the next reporting close."))
   :make("wait",tr(270,"Modelled contribution is positive."),tr(271,"Monitor while contribution remains positive."),tr(272,"Inspect low-margin families."),tr(273,"At the next margin review."));break;
 }
 case "sales-crm":{
  const stale=get(result,"STALE OPPORTUNITIES");
  d=stale?make("prepare",stale+tr(274," deals exceed the chosen activity-age threshold."),tr(275,"Review if stale opportunities > 0."),tr(276,"Assign concrete next steps to owners."),tr(277,"At the next pipeline meeting."))
   :make("wait",tr(278,"No open deals breach the activity rule."),tr(279,"Maintain tracking while all deals have recent activity."),tr(280,"Monitor the pipeline; do not treat weighted value as won revenue."),tr(277,"At the next pipeline meeting."));break;
 }
 case "service-workspace":{
  const risk=get(result,"PROJECTED SLA RISK")/100;
  d=risk>.3?make("act",tr(281,"Projected SLA risk is ")+percent(risk)+".",tr(282,"Review case assignments when projected SLA risk exceeds the chosen 30% boundary."),tr(283,"Rebalance workload and prioritise ageing cases."),tr(284,"Before the next SLA breach."))
   :make("wait",tr(285,"Current modelled SLA risk is ")+percent(risk)+".",tr(286,"Monitor while risk ≤ 30%."),tr(287,"Continue assigning clear case owners."),tr(288,"At the next service meeting."));break;
 }
 default:d=make("prepare",result.decision?.summary||tr(289,"A working model has been calculated, but business sign-off still matters."),tr(290,"Compare current results with relevant operational constraints."),tr(291,"Review the model's evidence and approval rules."),tr(292,"When business assumptions change."));
 }
 return {...d,id,status:status(d.level),actions:result.decision?.actions||[],source:lang==="es"?"Regla de decisión explícita del ejemplo":lang==="ca"?"Regla de decisió explícita de l’exemple":"Transparent example-specific decision rule",limits:lang==="es"?"Datos ficticios. Orientación, no autorización automática ni impacto económico garantizado.":lang==="ca"?"Dades fictícies. Orientació, no autorització automàtica ni impacte econòmic garantit.":"Synthetic business data. Advisory only; not automated authorisation or guaranteed financial impact."};
}
export function explainControl(control,value){
 if(!control)return "Select an editable input to inspect its role in the calculation.";
 const key=control.key.toLowerCase();
 let meaning="This is a scenario assumption. Change it and run the model again to compare the results.";
 if(/threshold|limit|tolerance|sla|goal|confidence|sensitivity/.test(key))meaning="This defines a decision boundary. Changing it can affect review queues and service targets; it does not change historical observations.";
 else if(/budget|cost|price|penalty|rate|margin|outlay|fee/.test(key))meaning="This affects the economic comparison and may change the preferred action.";
 else if(/capacity|staff|agent|stock|order|vehicle|load|volume|count|arrivals|demand/.test(key))meaning="This affects capacity, demand, workload or availability.";
 else if(/growth|uncertainty|volatility|churn|conversion|reliability|adoption/.test(key))meaning="This affects future scenarios and may change model uncertainty or risk.";
 const display=(control.values||control.choices)?.find(([key])=>key===value)?.[1]??(String(value)+(control.unit||""));
 return control.label+" is currently "+display+". "+meaning+" No external system changes when you edit it.";
}
export function explainSensitivity(context,simulate){
 const {controls,params,id,result}=context;
 const base=number(result.impact?.value),tests=[];
 for(const c of controls.filter(c=>c.kind!=="choice")){
  const step=c.step||1,shift=step*Math.max(1,Math.round((c.max-c.min)*.1/step));
  const value=params[c.key]+shift<=c.max?params[c.key]+shift:Math.max(c.min,params[c.key]-shift);
  const outcome=simulate(id,{...params,[c.key]:value});
  const delta=number(outcome.impact?.value)-base;
  if(Number.isFinite(delta))tests.push({label:c.label,from:params[c.key],value,delta,unit:c.unit||""});
 }
 tests.sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta));
 const top=tests[0];
 if(["es","ca"].includes(context.lang)){const l=context.lang,w=(es,ca)=>l==="ca"?ca:es;if(!top||top.delta===0)return w("Al variar las variables numéricas de forma individual, el impacto mostrado no cambió. Otros indicadores pueden variar.","En variar les variables numèriques individualment, l’impacte mostrat no ha canviat. Altres indicadors poden variar.");return studioText(top.label,l)+": "+top.from+top.unit+" → "+top.value+top.unit+"; "+w("variación del impacto: ","variació de l’impacte: ")+money(top.delta)+". "+w("Prueba local, sin modificar el plan.","Prova local, sense modificar el pla.");}
 if(!top||top.delta===0)return "Varying one numeric input at a time by roughly 10% of its range left the displayed "+result.impact.label+" unchanged. Other KPIs can still change.";
 return "For "+result.impact.label+", "+top.label+" produced the largest change in this local test: "+top.from+top.unit+" to "+top.value+top.unit+" changed the result by "+money(top.delta)+". Each numeric input was varied separately by about 10% of its allowed range. Your plan is unchanged.";
}
function localizedGuide(query,context){
 const lang=context.lang,ca=lang==="ca",w=(es,cat)=>ca?cat:es,t=x=>studioText(x,lang),r=context.result||{},d=evaluateDecision(context),q=String(query||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),metrics=r.metrics||[],list=metrics.map(m=>t(m.label)+": "+m.value).join(" · ");
 const control=(context.controls||[]).find(c=>q.includes(t(c.label).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""))||q.includes(c.key.toLowerCase()));
 const metric=metrics.find(m=>q.includes(t(m.label).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")));
 if(/que.*canvi|que.*cambi|llindar|umbral|quan |cuando |threshold/.test(q))return d.threshold+" "+d.review;
 if(/esper|wait/.test(q))return w("Mantener el plan puede ser válido. ","Mantenir el pla pot ser vàlid. ")+d.threshold+" "+d.review;
 if(/compar|alternativ|escenari/.test(q)){const saved=context.alternatives||[];return saved.length?saved.map(a=>a.label+": "+(a.result.metrics||[]).slice(0,2).map(m=>t(m.label)+": "+m.value).join(" · ")).join(" / "):w("Guarda una alternativa, modifica los supuestos y compara los resultados.","Desa una alternativa, modifica els supòsits i compara els resultats.");}
 if(/impact|financ|economic|cost|ahorr|estalvi|benefic/.test(q)&&r.impact){const m=r.impact;return t(m.label)+": "+m.value+". "+w("Resultado del escenario de ejemplo; no acredita un ahorro real.","Resultat de l’escenari d’exemple; no acredita un estalvi real.");}
 if(/por que|per que|decisio|decision|recoman|recomend|accio|accion/.test(q))return d.status+". "+d.why+" "+d.threshold+" "+d.next;
 if(metric){const hint=t(metric.hint||"");return t(metric.label)+": "+metric.value+". "+(hint&&hint!==metric.hint?hint:w("Indicador calculado con los supuestos actuales.","Indicador calculat amb els supòsits actuals."));}
 if(control)return t(control.label)+": "+t(String(context.params?.[control.key]))+". "+w("Modifica esta variable y ejecuta el modelo para comparar resultados. No se cambia ningún sistema externo.","Modifica aquesta variable i executa el model per comparar resultats. No es canvia cap sistema extern.");
 if(/hola|help|ajud|ayud|que pots|que puedes/.test(q))return w("Puedo interpretar indicadores, explicar decisiones, comparar hipótesis y proponer cambios sujetos a tu confirmación.","Puc interpretar indicadors, explicar decisions, comparar hipòtesis i proposar canvis subjectes a la teva confirmació.");
 return list+". "+d.why+" "+d.next;
}
export function answerGuide(query,context){
 if(["es","ca"].includes(context.lang))return localizedGuide(query,context);
 const q=String(query||"").trim().toLowerCase(),{result,decision,controls=[],params={},alternatives=[]}=context;
 const d=decision||evaluateDecision(context),r=result||{};
 if(!q)return "Choose a question or ask about the current decision.";
 if(q.startsWith("explain ")||q.startsWith("explica ")){
  const chosen=controls.find(c=>q.slice(8)===c.label.toLowerCase()||q.slice(8)===c.key.toLowerCase());
  if(chosen)return explainControl(chosen,params[chosen.key]);
  const chosenMetric=(r.metrics||[]).find(m=>q.includes(m.label.toLowerCase()));
  if(chosenMetric)return chosenMetric.label+": "+chosenMetric.value+". "+chosenMetric.hint+" (synthetic scenario).";
 }
 if(/what.*(change|reverse).*decision|when.*action/.test(q))return d.threshold+" "+d.review;
 if(/management|happening|right now/.test(q))return context.label+". "+r.metrics.map(m=>m.label+": "+m.value).join(" · ")+". "+d.status+". "+d.next;
 if(/who are|what can|how can|hello|hola|help/.test(q))return "I am the SC-Analytics Decision Guide: a transparent, rules-based explanation assistant for the current synthetic analysis. I can explain metrics, assumptions, decision thresholds and saved scenarios. I am not a remote LLM.";
 if(/why|por qu|recommend|recomiend|reason|decisi[oó]n/.test(q))return d.status+". "+d.why+" "+d.threshold+" This is advisory, not an automatic business action.";
 if(/wait|esper|do nothing/.test(q))return "Waiting can be valid. "+d.threshold+" "+d.review;
 if(/threshold|umbral|when|cu[aá]ndo|trigger|switch/.test(q))return d.threshold+" "+d.next+" Review: "+d.review;
 if(/scenario|compare|compar|alternative|alternativ/.test(q))return alternatives.length?alternatives.map(a=>a.label+": "+a.decision.status+"; "+a.result.metrics[0]?.label+" "+a.result.metrics[0]?.value).join(" | ")+". Use Compare to inspect all metrics.":"Save Alternative A or B first using the scenario controls, then compare results.";
 if(/cost|€|eur|saving|ahorro|profit|value|impact|benefit|valor/.test(q))return (r.impact?.label||"Illustrative impact")+": "+(r.impact?.value||"not available")+". "+(r.impact?.formula||r.impact?.subtitle||"See report")+" "+(r.impact?.note||"No verified customer savings.");
 if(/risk|riesgo|warn|warning|error|limitation|l[ií]mite/.test(q))return d.status+". "+d.why+" Limit: "+d.limits+" "+(r.methodology||"");
 const requestedMetric=(r.metrics||[]).find(m=>q.includes(m.label.toLowerCase())||q.includes(m.label.toLowerCase().replaceAll(" ","")));
 if(requestedMetric)return requestedMetric.label+" = "+requestedMetric.value+". "+requestedMetric.hint+" This metric is computed for the active synthetic scenario.";
 if(/chart|gr[aá]fic|graph|report|informe|pdf|metric|indicador/.test(q))return "The active analysis is "+(r.chart?.title||r.case?.name||"the selected scenario")+". "+(r.chart?.subtitle||r.decision?.summary||"")+" Open the full report for evidence and actions.";
 const control=controls.find(c=>q.includes(c.key.toLowerCase())||c.label.toLowerCase().split(" ").some(x=>x.length>4&&q.includes(x)));
 if(control)return explainControl(control,params[control.key]);
 if(/change|modify|vary|variable|parameter|modific|cambi|what if|qu[eé] pasa|10%|15%|20%/.test(q))return explainControl(controls[0],params[controls[0]?.key])+" Use the scenario controls and then run the model. I do not change inputs without your confirmation.";
 return d.why+" I can explain the action, the threshold, business impact, parameter effects and saved scenarios. Ask about one of these.";
}
