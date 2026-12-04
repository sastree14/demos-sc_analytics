import "./demo-analytics.js";
import {VALUE_BULLETS} from "./editorial-layout.js";
import {SECTOR_SUMMARIES,SECTOR_TEASERS} from "./sector-copy.js";
import {chooseLanguage} from "./language.js";
const labels = {
 es:{skip:"Saltar al contenido",allDemos:"Todas las demos",website:"Web oficial",heroTitle:"Empieza por el problema. Descubre cómo tomar mejores decisiones.",heroLead:"Explora situaciones empresariales ilustrativas y demostraciones técnicas. Los sistemas reales se diseñan a medida de los datos, procesos y restricciones de cada organización.",explore:"Explorar experiencias",tour:"¿Cómo navegar?",synthetic:"Los datos son sintéticos y no representan resultados obtenidos para clientes.",discoverEyebrow:"ENCUENTRA TU PUNTO DE PARTIDA",discoverTitle:"¿Qué te gustaría explorar?",industryTab:"Por industria",capabilityTab:"Por capacidad",industriesIntro:"Explora 18 industrias, cada una con 16 herramientas de decisión. Son ejemplos cuantitativos para experimentar, no soluciones validadas con datos de clientes.",capabilitiesIntro:"Siete familias de capacidades técnicas con demostraciones públicas e interactivas.",pilotEyebrow:"SC01 / PRIMERA EXPERIENCIA SECTORIAL",pilotTitle:"Logística y transporte: del plan al escenario.",pilotCopy:"Explora 16 retos logísticos con variables ajustables, escenarios A, B y C, resultados calculados y explicaciones transparentes. Los motores son ilustrativos, no un plan operativo real.",pilotExisting:"Explorar las 16 herramientas logísticas",pilotContact:"Comentar un problema logístico",ctaTitle:"¿Y si las restricciones fueran las de tu organización?",ctaCopy:"Estas demostraciones son ejemplos. En SC-Analytics diseñamos modelos, algoritmos y aplicaciones adaptados a los sistemas y decisiones de cada empresa. También nos interesa intercambiar perspectivas con profesionales de distintos sectores.",ctaButton:"Conversemos sobre tu caso",ctaLinkedIn:"Seguir el trabajo en LinkedIn",footer:"Experiencias ilustrativas; soluciones a medida.",backDemos:"Volver a las demos",pilotStatus:"6 escenarios simulados",upcoming:"6 escenarios simulados",related:"Explorar esta industria",industryAvailable:"6 escenarios simulados",industryExplore:"Explorar esta industria",suggest:"Sugerir un problema",open:"Abrir demo",tourBack:"Anterior",tourNext:"Continuar",tourFinish:"Empezar a explorar",tourSkip:"Saltar guía"},
 ca:{skip:"Saltar al contingut",allDemos:"Totes les demos",website:"Web oficial",heroTitle:"Comença pel problema. Descobreix com prendre millors decisions.",heroLead:"Explora situacions empresarials il·lustratives i demostracions tècniques. Els sistemes reals es dissenyen a mida de les dades, els processos i les restriccions de cada organització.",explore:"Explorar experiències",tour:"Com navegar?",synthetic:"Les dades són sintètiques i no representen resultats aconseguits per a clients.",discoverEyebrow:"TROBA EL TEU PUNT DE PARTIDA",discoverTitle:"Què t'agradaria explorar?",industryTab:"Per indústria",capabilityTab:"Per capacitat",industriesIntro:"Explora 18 indústries, cadascuna amb 16 eines de decisió. Són exemples quantitatius per experimentar, no solucions validades amb dades de clients.",capabilitiesIntro:"Set famílies de capacitats tècniques amb demostracions públiques i interactives.",pilotEyebrow:"SC01 / PRIMERA EXPERIÈNCIA SECTORIAL",pilotTitle:"Logística i transport: del pla a l'escenari.",pilotCopy:"Explora 16 reptes logístics amb variables ajustables, escenaris A, B i C, resultats calculats i explicacions transparents. Els models són il·lustratius.",pilotExisting:"Explorar les 16 eines logístiques",pilotContact:"Comentar un problema logístic",ctaTitle:"I si les restriccions fossin les de la teva organització?",ctaCopy:"Aquestes demostracions són exemples. A SC-Analytics dissenyem models, algoritmes i aplicacions adaptats als sistemes i decisions de cada empresa. També ens interessa intercanviar punts de vista amb professionals de diferents sectors.",ctaButton:"Parlem del teu cas",ctaLinkedIn:"Seguir la feina a LinkedIn",footer:"Experiències il·lustratives; solucions a mida.",backDemos:"Tornar a les demos",pilotStatus:"6 escenaris simulats",upcoming:"6 escenaris simulats",related:"Explorar aquesta indústria",industryAvailable:"6 escenaris simulats",industryExplore:"Explorar aquesta indústria",suggest:"Suggerir un problema",open:"Obrir demo",tourBack:"Anterior",tourNext:"Continuar",tourFinish:"Començar a explorar",tourSkip:"Saltar la guia"},
 en:{skip:"Skip to content",allDemos:"All demos",website:"Official website",heroTitle:"Start with the problem. Explore better decisions.",heroLead:"Explore illustrative business situations and technical demonstrations. Real systems are built around each organization's data, processes and constraints.",explore:"Explore experiences",tour:"How to navigate",synthetic:"All data is synthetic, not verified client outcomes.",discoverEyebrow:"CHOOSE WHERE TO START",discoverTitle:"What would you like to explore?",industryTab:"By industry",capabilityTab:"By capability",industriesIntro:"Explore 18 industries, each with 16 interactive decision tools. These are interactive quantitative examples, not validated client systems.",capabilitiesIntro:"Seven technical capability families with public interactive demos.",pilotEyebrow:"SC01 / FIRST INDUSTRY EXPERIENCE",pilotTitle:"Logistics and transport: from plan to scenario.",pilotCopy:"Explore 16 logistics tools with adjustable inputs, A, B and C scenarios, modelled outcomes and transparent explanations. The engines are illustrative, not deployable business plans.",pilotExisting:"Explore 16 logistics tools",pilotContact:"Discuss a logistics problem",ctaTitle:"What if these constraints were your organization's?",ctaCopy:"These demonstrations are examples. SC-Analytics designs models, algorithms and applications tailored to the systems and decisions of each organization. We also welcome technical conversations with professionals in any industry.",ctaButton:"Discuss your situation",ctaLinkedIn:"Follow us on LinkedIn",footer:"Illustrative experiences; tailored business solutions.",backDemos:"Back to demos",pilotStatus:"6 simulated scenarios",upcoming:"6 simulated scenarios",related:"Explore this industry",industryAvailable:"6 simulated scenarios",industryExplore:"Explore this industry",suggest:"Suggest a problem",open:"Open demo",tourBack:"Previous",tourNext:"Continue",tourFinish:"Start exploring",tourSkip:"Skip guide"}
};
const editorial={"es":{"heroTitle":"Mejores decisiones para cada industria.","heroLead":"Descubre cómo anticipar problemas, optimizar recursos y mejorar resultados con sistemas de decisión diseñados a medida de tu empresa.","explore":"Explorar industrias","tour":"Cómo funciona","discoverTitle":"Encuentra las soluciones de tu sector","industriesIntro":"Elige tu industria y explora los retos donde la predicción, la optimización y la automatización pueden aportar valor.","industryExplore":"Descubrir soluciones","footer":"Sistemas de decisión a medida.","ctaCopy":"Diseñamos modelos, algoritmos y aplicaciones adaptados a tus datos, procesos y decisiones. Conversemos sobre los retos de tu organización."},"ca":{"heroTitle":"Millors decisions per a cada indústria.","heroLead":"Descobreix com anticipar problemes, optimitzar recursos i millorar resultats amb sistemes de decisió dissenyats a mida de la teva empresa.","explore":"Explorar indústries","tour":"Com funciona","discoverTitle":"Troba les solucions del teu sector","industriesIntro":"Tria la teva indústria i explora els reptes on la predicció, l'optimització i l'automatització poden aportar valor.","industryExplore":"Descobrir solucions","footer":"Sistemes de decisió a mida.","ctaCopy":"Dissenyem models, algoritmes i aplicacions adaptats a les teves dades, processos i decisions. Parlem dels reptes de la teva organització."},"en":{"heroTitle":"Better decisions for every industry.","heroLead":"Discover how to anticipate problems, optimise resources and improve results with decision systems tailored to your business.","explore":"Explore industries","tour":"How it works","discoverTitle":"Find solutions for your industry","industriesIntro":"Choose your industry and explore challenges where prediction, optimisation and automation can create value.","industryExplore":"Discover solutions","footer":"Tailored decision systems.","ctaCopy":"We design models, algorithms and applications around your data, processes and decisions. Let's discuss your organisation's challenges."}};for(const locale of Object.keys(editorial))Object.assign(labels[locale],editorial[locale]);
for(const [l,v] of Object.entries({es:"Consultoría e ingeniería a medida: desarrollamos, integramos y mejoramos sistemas contigo. No vendemos un producto cerrado.",ca:"Consultoria i enginyeria a mida: desenvolupem, integrem i millorem sistemes amb tu. No venem un producte tancat.",en:"Bespoke consulting and engineering: we build, integrate and improve systems alongside you. We do not sell a packaged product."}))labels[l].bespoke=v;
for(const [l,v] of Object.entries({es:["Mejores decisiones para cada industria.","Predicción, optimización y automatización diseñadas a medida."],ca:["Millors decisions per a cada indústria.","Predicció, optimització i automatització dissenyades a mida."],en:["Better decisions for every industry.","Forecasting, optimisation and automation tailored to your business."]})){labels[l].heroTitle=v[0];labels[l].heroLead=v[1];}
const industries=[
["SC01","Logística y transporte","Logística i transport","Logistics & transport","Rutas, asignación, puntualidad y margen","Rutes, assignació, puntualitat i marge","Routing, capacity, delivery performance and margin"],
["SC02","Distribución mayorista","Distribució majorista","Wholesale distribution","Stock, reposición y capital","Estoc, reposició i capital","Stock, replenishment and working capital"],
["SC03","Industria manufacturera","Indústria manufacturera","Manufacturing","Producción, cuellos de botella y recursos","Producció, colls d'ampolla i recursos","Production, bottlenecks and resources"],
["SC04","Alimentación y bebidas","Alimentació i begudes","Food & beverage","Demanda, caducidad y merma","Demanda, caducitat i minva","Demand, shelf life and waste"],
["SC05","Farmacéutico y químico","Farmacèutic i químic","Pharma & chemicals","Lotes, rendimiento y trazabilidad","Lots, rendiment i traçabilitat","Batches, yield and traceability"],
["SC06","Restauración organizada","Restauració organitzada","Restaurant groups","Turnos, ingredientes y servicio","Torns, ingredients i servei","Staffing, ingredients and service"],
["SC07","Hoteles y alojamientos","Hotels i allotjaments","Hotels & accommodation","Ocupación, ingresos y personal","Ocupació, ingressos i personal","Occupancy, revenue and staffing"],
["SC08","Retail y e-commerce","Retail i comerç electrònic","Retail & e-commerce","Promociones, margen y devoluciones","Promocions, marge i devolucions","Promotions, margins and returns"],
["SC09","Clínicas y centros sanitarios","Clíniques i centres sanitaris","Healthcare clinics","Agendas y capacidad","Agendes i capacitat","Scheduling and capacity"],
["SC10","Construcción e instalaciones","Construcció i instal·lacions","Construction & installation","Coste, planificación y materiales","Cost, planificació i materials","Costs, schedules and materials"],
["SC11","Inmobiliario y gestión de activos","Immobiliari i gestió d'actius","Real estate & asset management","Ocupación, caja y mantenimiento","Ocupació, caixa i manteniment","Occupancy, cash flow and maintenance"],
["SC12","Finanzas y seguros","Finances i assegurances","Finance & insurance","Riesgo, alertas y siniestros","Risc, alertes i sinistres","Risk, alerts and claims"],
["SC13","Consultorías y servicios profesionales","Consultories i serveis professionals","Consulting & professional services","Proyectos, capacidad y rentabilidad","Projectes, capacitat i rendibilitat","Projects, capacity and profitability"],
["SC14","Servicios y mantenimiento","Serveis i manteniment","Field service & maintenance","Técnicos, SLA y repuestos","Tècnics, SLA i recanvis","Technicians, SLAs and spare parts"],
["SC15","Tecnología, software y SaaS","Tecnologia, software i SaaS","Technology, software & SaaS","Retención, activación e IA","Retenció, activació i IA","Retention, activation and AI"],
["SC16","Educación y formación","Educació i formació","Education & training","Abandono, horarios y recursos","Abandonament, horaris i recursos","Retention, schedules and resources"],
["SC17","Energía y servicios industriales","Energia i serveis industrials","Energy & industrial services","Picos, consumo y equipos","Pics, consum i equips","Peaks, energy usage and equipment"],
["SC18","Turismo, ocio y eventos","Turisme, oci i esdeveniments","Tourism, leisure & events","Aforo, demanda y precios","Aforament, demanda i preus","Attendance, demand and pricing"]
];
import {capabilities} from "./capabilities.js";
const tourContent={
 es:[["Elige tu idioma","Puedes cambiar el idioma en cualquier momento. Este catálogo está traducido; la traducción completa de los cálculos y reportes existentes forma parte del siguiente desarrollo."],["Elige un sector o una capacidad","En el catálogo sectorial verás 18 industrias; podrás explorar los retos de cada industria."],["Experimenta con un caso realista","En las demos técnicas puedes modificar condiciones y ejecutar cálculos con datos sintéticos. Cada experiencia aborda retos propios de su actividad."],["Conversemos cuando te resulte útil","Si un escenario te interesa, puedes comentar tu caso o visitar nuestras páginas. No necesitas dejar tus datos para explorar."]],
 ca:[["Tria l'idioma","Pots canviar l'idioma sempre que vulguis. Aquest catàleg ja està traduït; la traducció completa dels càlculs i informes és una fase posterior."],["Tria un sector o una capacitat","Hi ha 18 indústries; podràs explorar els reptes de cada indústria."],["Experimenta amb un cas realista","A les demos tècniques pots canviar condicions i executar càlculs amb dades sintètiques. Cada experiència aborda reptes propis de la seva activitat."],["Parlem quan et sigui útil","Si un escenari t'interessa, pots comentar el teu cas o visitar les nostres pàgines sense donar dades per explorar."]],
 en:[["Choose your language","You can change languages at any time. This catalog is translated; full translation of calculations and reports in the existing demos is a later development phase."],["Choose an industry or capability","The catalog features 18 industries, with interactive tools tailored to each industry alongside the existing technical demos."],["Explore a realistic scenario","Existing technical demos let you adjust assumptions and run calculations on synthetic data. Each of the 18 industries now has 16 illustrative interactive tools."],["Discuss an idea when ready","If a scenario looks relevant, you can contact us or explore our website. No sign-up is required."]]
};
let lang=(navigator.language||"").toLowerCase().startsWith("ca")?"ca":(navigator.language||"").toLowerCase().startsWith("en")?"en":"es";
let step=0;
const byId=(id)=>document.getElementById(id);
function tr(key){return (labels[lang]&&labels[lang][key])||labels.es[key]||key;}
function cardTitle(entry){return entry[lang==="ca"?2:lang==="en"?3:1];}
function cardDesc(entry){return entry[lang==="ca"?5:lang==="en"?6:4];}
function applyLanguage(next){
 lang=next;document.documentElement.lang=next;
 document.querySelectorAll("[data-i18n]").forEach(node=>node.textContent=tr(node.dataset.i18n));
 document.querySelectorAll("[data-lang]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===lang)));
 renderIndustries();renderCapabilities();renderTour();

 try{sessionStorage.setItem("scLabLocale",lang);}catch(_){}
}
const onPublicPages=location.hostname==="sastree14.github.io" || !new URLSearchParams(location.search).has("review");
let publicSectors=new Set(Array.from({length:18},(_,i)=>"SC"+String(i+1).padStart(2,"0")));
const requestLabel={es:"Solicitar una demostración",ca:"Demanar una demostració",en:"Request a walkthrough"};
const upcoming={es:"Presentación previa bajo solicitud",ca:"Presentació prèvia a petició",en:"Preview on request"};
function sectorLink(code){
 const available=!onPublicPages || publicSectors.has(code);
 return available ? "./"+code.toLowerCase()+"/overview/?lang="+lang : "https://www.sc-analytics.io/contact?intent=problem&sector="+code;
}
function renderIndustries(){
 const strengths=byId('hero-strengths');if(strengths)strengths.replaceChildren(...VALUE_BULLETS[lang].map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));
 const grid=byId("industry-grid");grid.replaceChildren();
 industries.forEach(item=>{
  const code=item[0],pilot=code==="SC01";
  const card=document.createElement("article");card.className="industry-card";
  const codeEl=document.createElement("span");codeEl.className="code";codeEl.style.display="flex";codeEl.style.alignItems="center";codeEl.style.gap="13px";
  const n=Number(code.slice(2))-1, tone=["#537d8c","#7386a3","#9a7256","#718a56","#6a80a6","#b07871","#b19162","#987caf","#5d8991","#9d815e","#719384","#637eaa","#8176aa","#7b967e","#687db3","#a18065","#558e8a","#a67b96"][n], paths=["<rect x=\"5\" y=\"13\" width=\"23\" height=\"20\" rx=\"3\"/><path d=\"M28 21h8l7 8v4H28\"/><circle cx=\"14\" cy=\"35\" r=\"4\"/><circle cx=\"36\" cy=\"35\" r=\"4\"/>","<path d=\"M5 14 24 5l19 9v20L24 43 5 34Z\"/><path d=\"m5 14 19 10 19-10M24 24v19M14 10l19 10\"/>","<path d=\"M5 41V20l12-8v10l13-10v10h13v19Z\"/><path d=\"M34 22V6h6v16M12 29h5v5h-5zm11 0h5v5h-5zm11 0h5v5h-5z\"/>","<path d=\"M12 6h10v6l4 5v22a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V17l4-5Z\"/><path d=\"M8 23h18v12H8M32 15h11l-2 26h-7zm-1 0h13M38 15l2-9\"/>","<path d=\"M17 6h14M20 6v14L8 37a3 3 0 0 0 3 5h26a3 3 0 0 0 3-5L28 20V6M14 30h20\"/><circle cx=\"21\" cy=\"35\" r=\"1.5\"/><circle cx=\"28\" cy=\"38\" r=\"1\"/>","<circle cx=\"24\" cy=\"24\" r=\"13\"/><circle cx=\"24\" cy=\"24\" r=\"8\"/><path d=\"M5 7v12m-3-12v7h6V7M5 19v22M43 7v34m0-34c-5 5-6 13 0 17\"/>","<path d=\"M7 40V7h34v33M4 40h40M18 40V28h12v12\"/><path d=\"M13 13h6v5h-6zm16 0h6v5h-6zM13 23h6m10 0h6\"/><path d=\"M21 9h6\"/>","<path d=\"M9 16h30l4 26H5Z\"/><path d=\"M17 18v-6a7 7 0 0 1 14 0v6\"/><path d=\"M16 32h16\"/>","<rect x=\"5\" y=\"10\" width=\"38\" height=\"32\" rx=\"5\"/><path d=\"M18 10V6h12v4M21 16h6v7h7v6h-7v7h-6v-7h-7v-6h7Z\"/>","<path d=\"M6 42h36M14 42V6h4v36M6 13h36L18 6M7 13l11 10 10-10M34 13v16m-3 0h6v5h-6z\"/>","<path d=\"M5 22 24 6l19 16M10 20v22h28V20M19 42V29h10v13\"/><path d=\"M14 24h4m12 0h4\"/>","<path d=\"M5 16 24 6l19 10v4H5ZM4 44h40M7 40h34M10 36h28M13 20v16m11-16v16m11-16v16\"/>","<rect x=\"6\" y=\"15\" width=\"36\" height=\"27\" rx=\"4\"/><path d=\"M18 15v-6h12v6M6 27h36M21 27v5h6v-5\"/>","<path d=\"m9 39 17-17a11 11 0 0 1 14-14l-7 7 4 4 7-7a11 11 0 0 1-14 14L13 43Z\"/><circle cx=\"13\" cy=\"39\" r=\"1\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"29\" rx=\"4\"/><path d=\"M17 42h14M24 36v6M17 15l-6 6 6 6m14-12 6 6-6 6m-4-14-6 16\"/>","<path d=\"m4 18 20-11 20 11-20 11Z\"/><path d=\"M12 23v12c8 7 16 7 24 0V23m8-5v16\"/>","<path d=\"m27 4-17 25h13l-2 15 17-26H25Z\"/>","<path d=\"M6 12h36v9a6 6 0 0 0 0 12v9H6v-9a6 6 0 0 0 0-12Z\"/><path d=\"M27 15v5m0 5v5m0 5v4M13 27h8\"/>"][n];
  const icon=document.createElement("span");icon.setAttribute("aria-hidden","true");icon.style.cssText="display:grid;place-items:center;width:116px;height:116px;border-radius:22px;background:"+tone+"24;box-shadow:inset 0 1px 0 #ffffffc0,0 3px 9px "+tone+"20;color:"+tone;
  icon.innerHTML='<svg width="93" height="93" viewBox="0 0 48 48" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" >'+paths+'</svg>';icon.className="industry-icon";codeEl.append(icon);
  const h=document.createElement("h3");h.textContent=cardTitle(item);
  const p=document.createElement("p");p.textContent=SECTOR_TEASERS[code][lang];
  const status=document.createElement("span");status.className="status"+(pilot?" pilot-status":"");status.textContent=({es:"Explora tus retos empresariales",ca:"Explora els teus reptes empresarials",en:"Explore your business challenges"})[lang];
  const link=document.createElement("a");link.href=sectorLink(code);link.textContent=tr("industryExplore");
  link.href=sectorLink(code);
  if(onPublicPages && !publicSectors.has(code)){status.textContent=upcoming[lang];link.textContent=requestLabel[lang];}
 const entry=document.createElement("a");entry.className="industry-entry";entry.href=link.href;entry.setAttribute("aria-label",cardTitle(item)+" · "+link.textContent);card.style.setProperty("--industry-tone",tone);const cta=document.createElement("span");cta.className="industry-cta";cta.textContent="↗";cta.setAttribute("aria-hidden","true");entry.append(codeEl,h,p,cta);card.append(entry);grid.append(card);
 });
}
function renderCapabilities(){
 const grid=byId("capability-grid");grid.replaceChildren();
 capabilities.forEach(item=>{
  const card=document.createElement("article");card.className="capability-card";
  const h=document.createElement("h3");h.textContent=cardTitle(item);
  const p=document.createElement("p");p.textContent=cardDesc(item);
  const a=document.createElement("a");a.href="../shared/service-experience.html?service="+encodeURIComponent(item[0])+"&lang="+encodeURIComponent(lang);a.className="capability-entry";
  const icon=document.createElement("span");icon.className="capability-symbol";icon.setAttribute("aria-hidden","true");icon.textContent=({"predictive-models":"↗","optimization":"⌘","automation-ai":"⇄","modelling-scenarios":"◈","simulations":"≈","bi-reporting":"▥","custom-apps":"▦"})[item[0]]||"•";
  const action=document.createElement("span");action.className="capability-action";action.textContent=lang==="es"?"Descubrir aplicaciones":lang==="ca"?"Descobrir aplicacions":"Discover applications";
  a.append(icon,h,p,action);card.append(a);grid.append(card);
 });
}
function selectTab(target){
 const industriesTab=target==="industries";
 byId("industries").hidden=!industriesTab;byId("capabilities").hidden=industriesTab;
 byId("tab-industries").setAttribute("aria-selected",String(industriesTab));
 byId("tab-capabilities").setAttribute("aria-selected",String(!industriesTab));
}
function renderTour(){
 const t=tourContent[lang][step];
 byId("tour-counter").textContent=(step+1)+" / 4";
 byId("tour-title").textContent=t[0];byId("tour-text").textContent=t[1];
 byId("tour-back").textContent=tr("tourBack");byId("tour-back").disabled=step===0;
 byId("tour-next").textContent=step===3?tr("tourFinish"):tr("tourNext");
 byId("tour-skip").textContent=tr("tourSkip");
 const choices=byId("tour-language");choices.replaceChildren();
 if(step===0){
 [["es","Español"],["ca","Català"],["en","English"]].forEach(([code,label])=>{
 const btn=document.createElement("button");btn.type="button";btn.textContent=label;btn.setAttribute("aria-pressed",String(code===lang));btn.addEventListener("click",()=>applyLanguage(code));choices.append(btn);
 });
 }
}
const tour=byId("tour");
function closeTour(){tour.close();try{sessionStorage.setItem("scLabTourSeen","1");}catch(_){}}
byId("open-tour").addEventListener("click",()=>{step=0;renderTour();tour.showModal();});
byId("close-tour").addEventListener("click",closeTour);byId("tour-skip").addEventListener("click",closeTour);
byId("tour-back").addEventListener("click",()=>{step=Math.max(0,step-1);renderTour();});
byId("tour-next").addEventListener("click",()=>{if(step<3){step++;renderTour();}else{closeTour();byId("discover").scrollIntoView({behavior:"smooth"});}});
tour.addEventListener("close",()=>{try{sessionStorage.setItem("scLabTourSeen","1");}catch(_){}});
document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>applyLanguage(btn.dataset.lang)));
byId("tab-industries").addEventListener("click",()=>selectTab("industries"));byId("tab-capabilities").addEventListener("click",()=>selectTab("capabilities"));
try{const stored=sessionStorage.getItem("scLabLocale");if(["es","ca","en"].includes(stored))lang=stored;}catch(_){}
applyLanguage(lang);
chooseLanguage(lang,applyLanguage);

if(onPublicPages)fetch("./releases.json").then(r=>r.json()).then(data=>{publicSectors=new Set(data.publicSectors);applyLanguage(lang);}).catch(()=>{});
