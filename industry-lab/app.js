import {chooseLanguage,preferredLanguage,rememberLanguage,syncLanguage} from "./language.js";
import {installCommercialNav,installIndustryPicker,industries,iconPaths,tones} from "./commercial-navigation.js";




const labels = {
 es:{skip:"Saltar al contenido",allDemos:"Todas las demos",website:"Web oficial",heroTitle:"Empieza por el problema. Descubre cómo tomar mejores decisiones.",heroLead:"Explora situaciones empresariales ilustrativas y demostraciones técnicas. Los sistemas reales se diseñan a medida de los datos, procesos y restricciones de cada organización.",explore:"Explorar experiencias",tour:"¿Cómo navegar?",synthetic:"Los datos son sintéticos y no representan resultados obtenidos para clientes.",discoverEyebrow:"ENCUENTRA TU PUNTO DE PARTIDA",discoverTitle:"¿Qué te gustaría explorar?",industryTab:"Por industria",capabilityTab:"Por capacidad",industriesIntro:"Explora 18 industrias, cada una con 16 herramientas de decisión. Son ejemplos cuantitativos para experimentar, no soluciones validadas con datos de clientes.",capabilitiesIntro:"Siete familias de capacidades técnicas con demostraciones públicas e interactivas.",pilotEyebrow:"SC01 / PRIMERA EXPERIENCIA SECTORIAL",pilotTitle:"Logística y transporte: del plan al escenario.",pilotCopy:"Explora 16 retos logísticos con variables ajustables, escenarios A, B y C, resultados calculados y explicaciones transparentes. Los motores son ilustrativos, no un plan operativo real.",pilotExisting:"Explorar las 16 herramientas logísticas",pilotContact:"Comentar un problema logístico",ctaTitle:"¿Y si las restricciones fueran las de tu organización?",ctaCopy:"Estas demostraciones son ejemplos. En SC-Analytics diseñamos modelos, algoritmos y aplicaciones adaptados a los sistemas y decisiones de cada empresa. También nos interesa intercambiar perspectivas con profesionales de distintos sectores.",ctaButton:"Conversemos sobre tu caso",ctaLinkedIn:"Seguir el trabajo en LinkedIn",footer:"Experiencias ilustrativas; soluciones a medida.",backDemos:"Volver a las demos",pilotStatus:"6 escenarios simulados",upcoming:"6 escenarios simulados",related:"Explorar esta industria",industryAvailable:"6 escenarios simulados",industryExplore:"Explorar esta industria",suggest:"Sugerir un problema",open:"Abrir demo",tourBack:"Anterior",tourNext:"Continuar",tourFinish:"Empezar a explorar",tourSkip:"Saltar guía"},
 ca:{skip:"Saltar al contingut",allDemos:"Totes les demos",website:"Web oficial",heroTitle:"Comença pel problema. Descobreix com prendre millors decisions.",heroLead:"Explora situacions empresarials il·lustratives i demostracions tècniques. Els sistemes reals es dissenyen a mida de les dades, els processos i les restriccions de cada organització.",explore:"Explorar experiències",tour:"Com navegar?",synthetic:"Les dades són sintètiques i no representen resultats aconseguits per a clients.",discoverEyebrow:"TROBA EL TEU PUNT DE PARTIDA",discoverTitle:"Què t'agradaria explorar?",industryTab:"Per indústria",capabilityTab:"Per capacitat",industriesIntro:"Explora 18 indústries, cadascuna amb 16 eines de decisió. Són exemples quantitatius per experimentar, no solucions validades amb dades de clients.",capabilitiesIntro:"Set famílies de capacitats tècniques amb demostracions públiques i interactives.",pilotEyebrow:"SC01 / PRIMERA EXPERIÈNCIA SECTORIAL",pilotTitle:"Logística i transport: del pla a l'escenari.",pilotCopy:"Explora 16 reptes logístics amb variables ajustables, escenaris A, B i C, resultats calculats i explicacions transparents. Els models són il·lustratius.",pilotExisting:"Explorar les 16 eines logístiques",pilotContact:"Comentar un problema logístic",ctaTitle:"I si les restriccions fossin les de la teva organització?",ctaCopy:"Aquestes demostracions són exemples. A SC-Analytics dissenyem models, algoritmes i aplicacions adaptats als sistemes i decisions de cada empresa. També ens interessa intercanviar punts de vista amb professionals de diferents sectors.",ctaButton:"Parlem del teu cas",ctaLinkedIn:"Seguir la feina a LinkedIn",footer:"Experiències il·lustratives; solucions a mida.",backDemos:"Tornar a les demos",pilotStatus:"6 escenaris simulats",upcoming:"6 escenaris simulats",related:"Explorar aquesta indústria",industryAvailable:"6 escenaris simulats",industryExplore:"Explorar aquesta indústria",suggest:"Suggerir un problema",open:"Obrir demo",tourBack:"Anterior",tourNext:"Continuar",tourFinish:"Començar a explorar",tourSkip:"Saltar la guia"},
 en:{skip:"Skip to content",allDemos:"All demos",website:"Official website",heroTitle:"Start with the problem. Explore better decisions.",heroLead:"Explore illustrative business situations and technical demonstrations. Real systems are built around each organization's data, processes and constraints.",explore:"Explore experiences",tour:"How to navigate",synthetic:"All data is synthetic, not verified client outcomes.",discoverEyebrow:"CHOOSE WHERE TO START",discoverTitle:"What would you like to explore?",industryTab:"By industry",capabilityTab:"By capability",industriesIntro:"Explore 18 industries, each with 16 interactive decision tools. These are interactive quantitative examples, not validated client systems.",capabilitiesIntro:"Seven technical capability families with public interactive demos.",pilotEyebrow:"SC01 / FIRST INDUSTRY EXPERIENCE",pilotTitle:"Logistics and transport: from plan to scenario.",pilotCopy:"Explore 16 logistics tools with adjustable inputs, A, B and C scenarios, modelled outcomes and transparent explanations. The engines are illustrative, not deployable business plans.",pilotExisting:"Explore 16 logistics tools",pilotContact:"Discuss a logistics problem",ctaTitle:"What if these constraints were your organization's?",ctaCopy:"These demonstrations are examples. SC-Analytics designs models, algorithms and applications tailored to the systems and decisions of each organization. We also welcome technical conversations with professionals in any industry.",ctaButton:"Discuss your situation",ctaLinkedIn:"Follow us on LinkedIn",footer:"Illustrative experiences; tailored business solutions.",backDemos:"Back to demos",pilotStatus:"6 simulated scenarios",upcoming:"6 simulated scenarios",related:"Explore this industry",industryAvailable:"6 simulated scenarios",industryExplore:"Explore this industry",suggest:"Suggest a problem",open:"Open demo",tourBack:"Previous",tourNext:"Continue",tourFinish:"Start exploring",tourSkip:"Skip guide"}
};
const editorial={"es":{"heroTitle":"Mejores decisiones para cada industria.","heroLead":"Descubre cómo anticipar problemas, optimizar recursos y mejorar resultados con sistemas de decisión diseñados a medida de tu empresa.","explore":"Explorar industrias","tour":"Cómo funciona","discoverTitle":"Encuentra las soluciones de tu sector","industriesIntro":"Elige tu industria y explora los retos donde la predicción, la optimización y la automatización pueden aportar valor.","industryExplore":"Descubrir soluciones","footer":"Sistemas de decisión a medida.","ctaCopy":"Diseñamos modelos, algoritmos y aplicaciones adaptados a tus datos, procesos y decisiones. Conversemos sobre los retos de tu organización."},"ca":{"heroTitle":"Millors decisions per a cada indústria.","heroLead":"Descobreix com anticipar problemes, optimitzar recursos i millorar resultats amb sistemes de decisió dissenyats a mida de la teva empresa.","explore":"Explorar indústries","tour":"Com funciona","discoverTitle":"Troba les solucions del teu sector","industriesIntro":"Tria la teva indústria i explora els reptes on la predicció, l'optimització i l'automatització poden aportar valor.","industryExplore":"Descobrir solucions","footer":"Sistemes de decisió a mida.","ctaCopy":"Dissenyem models, algoritmes i aplicacions adaptats a les teves dades, processos i decisions. Parlem dels reptes de la teva organització."},"en":{"heroTitle":"Better decisions for every industry.","heroLead":"Discover how to anticipate problems, optimise resources and improve results with decision systems tailored to your business.","explore":"Explore industries","tour":"How it works","discoverTitle":"Find solutions for your industry","industriesIntro":"Choose your industry and explore challenges where prediction, optimisation and automation can create value.","industryExplore":"Discover solutions","footer":"Tailored decision systems.","ctaCopy":"We design models, algorithms and applications around your data, processes and decisions. Let's discuss your organisation's challenges."}};for(const locale of Object.keys(editorial))Object.assign(labels[locale],editorial[locale]);
for(const [l,v] of Object.entries({es:"Consultoría e ingeniería a medida: desarrollamos, integramos y mejoramos sistemas contigo. No vendemos un producto cerrado.",ca:"Consultoria i enginyeria a mida: desenvolupem, integrem i millorem sistemes amb tu. No venem un producte tancat.",en:"Bespoke consulting and engineering: we build, integrate and improve systems alongside you. We do not sell a packaged product."}))labels[l].bespoke=v;
for(const [l,v] of Object.entries({es:["Mejores decisiones para cada industria.","Predicción, optimización y automatización diseñadas a medida."],ca:["Millors decisions per a cada indústria.","Predicció, optimització i automatització dissenyades a mida."],en:["Better decisions for every industry.","Forecasting, optimisation and automation tailored to your business."]})){labels[l].heroTitle=v[0];labels[l].heroLead=v[1];}


const tourContent={"es":[["Elige tu idioma","Cambia el idioma del catálogo desde la cabecera."],["Explora industrias y servicios","Elige entre las 18 industrias y las siete familias de servicios."],["Prueba una decisión","Explora el reto, modifica hipótesis y consulta la solución completa."],["Presenta una solución a medida","Utiliza la experiencia para conversar sobre el problema del cliente y los datos necesarios."]],"ca":[["Tria l’idioma","Canvia l’idioma del catàleg a la capçalera."],["Explora indústries i serveis","Tria entre les 18 indústries i les set famílies de serveis."],["Prova una decisió","Explora el repte, modifica hipòtesis i consulta la solució completa."],["Presenta una solució a mida","Utilitza l’experiència per parlar del problema del client i les dades necessàries."]],"en":[["Choose your language","Change the catalogue language in the header."],["Explore industries and services","Choose between 18 industries and seven service families."],["Test a decision","Explore the challenge, adjust assumptions and inspect the complete solution."],["Present a tailored solution","Use the experience to discuss the client's challenge and required data."]]};
let lang=(navigator.language||"").toLowerCase().startsWith("ca")?"ca":(navigator.language||"").toLowerCase().startsWith("en")?"en":"es";
let step=0;
const byId=(id)=>document.getElementById(id);
function tr(key){return (labels[lang]&&labels[lang][key])||labels.es[key]||key;}
function cardTitle(entry){return entry[lang==="ca"?2:lang==="en"?3:1];}
function cardDesc(entry){return entry[lang==="ca"?5:lang==="en"?6:4];}
function applyLanguage(next){
 installCommercialNav({lang:next,nav:document.querySelector(".header-links")});
 lang=next;document.documentElement.lang=next;
 document.querySelectorAll("[data-i18n]").forEach(node=>node.textContent=tr(node.dataset.i18n));
 document.querySelectorAll("[data-lang]").forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.lang===lang)));
 renderIndustries();renderCapabilities();renderTour();
 updateTabHero(!byId("industries").hidden);
 const home=byId("catalogue-home");if(home)home.href="./?tab=industries&lang="+lang;

 syncLanguage(lang);
}
for(const [l,copy] of Object.entries({es:["Servicios","Solicitar acceso anticipado","Descubre cómo abordamos los retos de 18 industrias. Iremos abriendo las experiencias de forma progresiva."],ca:["Serveis","Demanar accés anticipat","Descobreix com abordem els reptes de 18 indústries. Obrirem les experiències progressivament."],en:["Services","Request early access","Discover how we approach challenges across 18 industries. Experiences will open progressively."]})){labels[l].publicServices=copy[0];labels[l].earlyRequest=copy[1];labels[l].industriesIntro=copy[2];}
for(const [l,c] of Object.entries({es:["Por servicios","18 industrias. Descubre sus retos y las próximas experiencias.","Siete familias de servicios con experiencias interactivas y soluciones a medida.","Ejemplos interactivos de decisiones empresariales. Explora las industrias y servicios que iremos abriendo progresivamente."],ca:["Per serveis","18 indústries. Descobreix els reptes i les properes experiències.","Set famílies de serveis amb experiències interactives i solucions a mida.","Exemples interactius de decisions empresarials. Explora les indústries i serveis que obrirem progressivament."],en:["By service","18 industries. Discover their challenges and upcoming experiences.","Seven service families with interactive experiences and tailored solutions.","Interactive examples of business decisions. Explore industries and services as we release them."]})){labels[l].capabilityTab=c[0];labels[l].industriesIntro=c[1];labels[l].capabilitiesIntro=c[2];labels[l].heroLead=c[3];}
const onPublicPages=document.body.dataset.audience==='public'||location.hostname==='sc-analytics-demos-public.vercel.app'||location.hostname==='sc-analytics-demos-public-sastree14s-projects.vercel.app';
const capabilities=[["predictive-models","Machine Learning","Predicció i ML","Predictive intelligence","Predicción, clasificación y patrones","Pronòstics, risc i classificació","Forecasts, risk and classification"],["optimization","Optimización matemática","Optimització matemàtica","Mathematical optimisation","Asignación, inventario y planificación","Assignació, inventari i planificació","Allocation, inventory and planning"],["automation-ai","Automatización e IA","Automatització i IA","Automation & AI","Workflows, reglas y supervisión","Fluxos, regles i supervisió","Workflows, rules and review"],["modelling-scenarios","Modelización y escenarios","Modelització i escenaris","Modelling & scenarios","Precio, inversión y rentabilidad","Preu, inversió i rendibilitat","Pricing, investment and profit"],["simulations","Simulación y riesgo","Simulació i risc","Simulation & risk","Incertidumbre y contingencias","Incertesa i contingències","Uncertainty and contingencies"],["bi-reporting","BI y reporting","BI i reporting","BI & reporting","Indicadores y reporting ejecutivo","Indicadors i reporting executiu","Metrics and executive reports"],["custom-apps","Aplicaciones a medida","Aplicacions a mida","Custom applications","CRM, aprobaciones y gestión","CRM, aprovacions i gestió","CRM, approvals and management"]];
const serviceIcons=["<path d=\"M5 38V10M5 38h38M10 31l9-10 8 5 13-16\"/><circle cx=\"19\" cy=\"21\" r=\"3\"/><circle cx=\"40\" cy=\"10\" r=\"3\"/>","<path d=\"M8 36 24 8l16 28Z\"/><circle cx=\"24\" cy=\"25\" r=\"5\"/><path d=\"M24 8v12M8 36l12-8m20 8-12-8\"/>","<rect x=\"17\" y=\"5\" width=\"14\" height=\"10\" rx=\"3\"/><rect x=\"4\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><rect x=\"28\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M24 15v9H12v8m12-8h12v8\"/>","<path d=\"M7 39V9m0 30h35M12 32l10-17 10 8 10-13M12 32l10-5 10 5 10-3\"/>","<path d=\"M5 39h38M8 36c8 0 7-25 16-25s8 25 16 25\"/><path d=\"M24 11v28M13 25v14M35 25v14\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"34\" rx=\"3\"/><path d=\"M12 34V22h6v12m5 0V15h6v19m5 0V25h5v9M5 12h38\"/>","<rect x=\"5\" y=\"6\" width=\"38\" height=\"36\" rx=\"4\"/><path d=\"M5 16h38M17 16v26M23 23h13m-13 8h13\"/>"];
const lockMarkup="<span class=\"release-lock\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3m-4 5v2\"/></svg></span>";
let publicServices=new Set();
let publicSectors=new Set();
const requestLabel={es:"Solicitar acceso anticipado",ca:"Demanar accés anticipat",en:"Request early access"};
const upcoming={es:"Próximamente",ca:"Properament",en:"Coming soon"};
const serviceNames = {
  "predictive-models": [
    "Machine Learning",
    "Machine Learning",
    "Machine Learning"
  ],
  "optimization": [
    "Optimización matemática",
    "Optimització matemàtica",
    "Mathematical optimisation"
  ],
  "simulations": [
    "Simulación y riesgo",
    "Simulació i risc",
    "Simulation and risk"
  ],
  "automation-ai": [
    "Automatización, RPA y agentes",
    "Automatització, RPA i agents",
    "Automation, RPA and agents"
  ],
  "modelling-scenarios": [
    "Modelización y escenarios",
    "Modelització i escenaris",
    "Modelling and scenarios"
  ],
  "bi-reporting": [
    "Business Intelligence y estadística",
    "Business Intelligence i estadística",
    "Business intelligence and statistics"
  ],
  "custom-apps": [
    "CRM, ERP y aplicaciones a medida",
    "CRM, ERP i aplicacions a mida",
    "CRM, ERP and custom applications"
  ]
};
const serviceHero = {"es": ["Explora nuestros servicios", "Elige un servicio y descubre sus aplicaciones en tu empresa.", "Ver servicios"], "ca": ["Explora els nostres serveis", "Tria un servei i descobreix les seves aplicacions a la teva empresa.", "Veure serveis"], "en": ["Explore our services", "Choose a service to discover its business applications.", "Explore services"]};
function makeCard(item,i,isService){
 const code=item[0],available=!onPublicPages||(isService?publicServices:publicSectors).has(code), tone=tones[i];
 const prompt = isService ? serviceNames[code] : null;
 const column = ["es","ca","en"].indexOf(lang);
 const card=document.createElement("article");card.className="industry-card"+(available?"":" industry-locked");card.style.setProperty("--industry-tone",tone);
 const entry=document.createElement(available?"a":"div");entry.className="industry-entry";if(!available)entry.setAttribute("aria-disabled","true");
 if(available){entry.href=isService?"./services/?service="+encodeURIComponent(code)+"&lang="+lang:"./"+code.toLowerCase()+"/overview/?lang="+lang;entry.setAttribute("aria-label",isService?prompt[column]:cardTitle(item)+" · "+tr("open"));}
 const visual=document.createElement("span");visual.className="release-visual";
 const icon=document.createElement("span");icon.className="industry-icon release-icon";icon.setAttribute("aria-hidden","true");icon.style.color=tone;icon.style.background=tone+"24";
 icon.innerHTML='<svg width="86" height="86" viewBox="0 0 48 48" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(isService?serviceIcons:iconPaths)[i]+'</svg>';
 visual.append(icon);if(!available)visual.insertAdjacentHTML("beforeend",lockMarkup);
 const h=document.createElement("h3");h.textContent=isService?prompt[column]:cardTitle(item);
 const p=document.createElement("p");p.textContent=isService?cardDesc(item):cardDesc(item);
 const status=document.createElement("span");status.className="release-status";status.textContent=available?({es:"Disponible",ca:"Disponible",en:"Available"})[lang]:upcoming[lang];
 entry.append(visual,h,p,status);if(available){const action=document.createElement("span");action.className="release-action";action.textContent=(isService?({es:"Explorar aplicaciones",ca:"Explorar aplicacions",en:"Explore applications"})[lang]:tr("open"));entry.append(action);}
 card.append(entry);return card;
}
function releaseSummary(id){
 const node=byId(id);if(!node)return;node.replaceChildren();
 node.classList.add("release-cta");node.classList.toggle("release-cta-public",onPublicPages);
 const copy=onPublicPages?{
 es:["Acceso anticipado","¿Quieres explorar una demo que aún no está publicada?","Descubre cómo aplicar nuestras soluciones a tu empresa en una demostración privada, sin compromiso.","Solicitar una demo privada"],
 ca:["Accés anticipat","Vols explorar una demo que encara no s’ha publicat?","Descobreix com aplicar les nostres solucions a la teva empresa en una demostració privada, sense compromís.","Demana una demo privada"],
 en:["Early access","Want to explore a demo that has not been published yet?","Discover how our solutions could work for your business in a private, no-obligation walkthrough.","Request a private demo"]
 }:{es:["Soluciones a medida","¿No encuentras exactamente tu reto?","Cuéntanos qué decisión necesitas mejorar. Podemos adaptar la solución a tus datos y procesos.","Coméntanos tu caso"],
 ca:["Solucions a mida","No trobes exactament el teu repte?","Explica’ns quina decisió necessites millorar. Podem adaptar la solució a les teves dades i processos.","Explica’ns el teu cas"],
 en:["Tailored solutions","Not seeing your exact challenge?","Tell us which decision you need to improve. We can tailor the solution to your data and processes.","Discuss your case"]};
 const [k,h,p,label]=copy[lang]||copy.es,body=document.createElement("div"),eyebrow=document.createElement("span"),title=document.createElement("h3"),desc=document.createElement("p"),a=document.createElement("a");
 body.className="release-cta-copy";eyebrow.className="release-cta-kicker";eyebrow.textContent=k;title.textContent=h;desc.textContent=p;body.append(eyebrow,title,desc);a.className="release-cta-button";a.href="https://www.sc-analytics.io/contact?intent="+(onPublicPages?"opportunity":"problem");a.textContent=label;node.append(body,a);
}
function renderIndustries(){byId("industry-grid").replaceChildren(...industries.map((x,i)=>makeCard(x,i,false)));releaseSummary("release-summary");}
function renderCapabilities(){byId("capability-grid").replaceChildren(...capabilities.map((x,i)=>makeCard(x,i,true)));releaseSummary("service-release-summary");}
function updateTabHero(industriesTab){
 const note=document.querySelector('[data-i18n="synthetic"]');if(note)note.hidden=!industriesTab;
 document.getElementById("explore-title").textContent=industriesTab?tr("discoverTitle"):({es:"Servicios",ca:"Serveis",en:"Services"})[lang];
 const keys=["heroTitle","heroLead","explore"];
 keys.forEach((key,i)=>{
   const node=document.querySelector('[data-i18n="'+key+'"]');
   if(node)node.textContent=industriesTab?tr(key):serviceHero[lang][i];
 });
}
function selectTab(target,updateUrl=true){
 const industriesTab=target==="industries";
 updateTabHero(industriesTab);
 byId("industries").hidden=!industriesTab;byId("capabilities").hidden=industriesTab;
 byId("tab-industries").setAttribute("aria-selected",String(industriesTab));
 byId("tab-capabilities").setAttribute("aria-selected",String(!industriesTab));
 if(updateUrl){const u=new URL(location.href);u.searchParams.set("tab",industriesTab?"industries":"services");history.replaceState(null,"",u);}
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
installIndustryPicker(document.querySelector('[data-i18n="explore"]'),{enabled:()=>!byId("industries").hidden,allowed:()=>onPublicPages?publicSectors:null});
const tour=byId("tour");
function closeTour(){tour.close();try{sessionStorage.setItem("scLabTourSeen","1");}catch(_){}}
byId("open-tour").addEventListener("click",()=>{step=0;renderTour();tour.showModal();});
byId("close-tour").addEventListener("click",closeTour);byId("tour-skip").addEventListener("click",closeTour);
byId("tour-back").addEventListener("click",()=>{step=Math.max(0,step-1);renderTour();});
byId("tour-next").addEventListener("click",()=>{if(step<3){step++;renderTour();}else{closeTour();byId("discover").scrollIntoView({behavior:"smooth"});}});
tour.addEventListener("close",()=>{try{sessionStorage.setItem("scLabTourSeen","1");}catch(_){}});
document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>{rememberLanguage(btn.dataset.lang);applyLanguage(btn.dataset.lang);}));
byId("tab-industries").addEventListener("click",()=>selectTab("industries"));byId("tab-capabilities").addEventListener("click",()=>selectTab("capabilities"));
try{const stored=sessionStorage.getItem("scLabLocale");if(["es","ca","en"].includes(stored))lang=stored;}catch(_){}
const requestedLang=new URLSearchParams(location.search).get("lang");if(["es","ca","en"].includes(requestedLang))lang=requestedLang;
lang=preferredLanguage(lang);
applyLanguage(lang);
selectTab(new URLSearchParams(location.search).get("tab")==="services"?"capabilities":"industries",false);
chooseLanguage(lang,applyLanguage);
// Analytics is non-critical and must not prevent the catalogue from rendering.
import("./demo-analytics.js").catch(()=>{});

if(onPublicPages)fetch("./releases.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("release");return r.json()}).then(data=>{publicSectors=new Set(Array.isArray(data.publicSectors)?data.publicSectors.filter(x=>/^SC(0[1-9]|1[0-8])$/.test(x)):[]);publicServices=new Set(Array.isArray(data.publicServices)?data.publicServices.filter(x=>capabilities.some(c=>c[0]===x)):[]);applyLanguage(lang);}).catch(()=>{publicSectors=new Set();publicServices=new Set();applyLanguage(lang);});
