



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

const tourContent={"es":[["Elige tu idioma","Cambia entre castellano, catalán e inglés desde la cabecera."],["Explora industrias y servicios","Encuentra 18 industrias y siete familias de servicios en las dos pestañas del catálogo."],["Descubre las próximas aperturas","Las tarjetas con candado no se pueden abrir. Las experiencias disponibles permiten explorar decisiones."],["Solicita una demo privada","Puedes conocer cualquier experiencia antes de su lanzamiento: utiliza el formulario o el correo directo."]],"ca":[["Tria l’idioma","Canvia entre castellà, català i anglès a la capçalera."],["Explora indústries i serveis","Troba 18 indústries i set famílies de serveis a les dues pestanyes."],["Descobreix les properes obertures","Les targetes amb cadenat no es poden obrir. Les experiències disponibles permeten explorar decisions."],["Demana una demo privada","Pots conèixer qualsevol experiència abans del llançament amb el formulari o per correu."]],"en":[["Choose your language","Switch between Spanish, Catalan and English in the header."],["Explore industries and services","Find 18 industries and seven service families in the two catalogue tabs."],["Discover upcoming releases","Locked cards cannot be opened. Available experiences let you explore decisions."],["Request a private demo","Explore any experience ahead of release by using the form or email."]]};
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
 updateTabHero(!byId("industries").hidden);
 const home=byId("catalogue-home");if(home)home.href="./?tab=industries&lang="+lang;

 try{sessionStorage.setItem("scLabLocale",lang);}catch(_){}
}
for(const [l,copy] of Object.entries({es:["Servicios","Solicitar acceso anticipado","Descubre cómo abordamos los retos de 18 industrias. Iremos abriendo las experiencias de forma progresiva."],ca:["Serveis","Demanar accés anticipat","Descobreix com abordem els reptes de 18 indústries. Obrirem les experiències progressivament."],en:["Services","Request early access","Discover how we approach challenges across 18 industries. Experiences will open progressively."]})){labels[l].publicServices=copy[0];labels[l].earlyRequest=copy[1];labels[l].industriesIntro=copy[2];}
for(const [l,c] of Object.entries({es:["Por servicios","18 industrias. Descubre sus retos y las próximas experiencias.","Siete familias de servicios con experiencias interactivas y soluciones a medida.","Ejemplos interactivos de decisiones empresariales. Explora las industrias y servicios que iremos abriendo progresivamente."],ca:["Per serveis","18 indústries. Descobreix els reptes i les properes experiències.","Set famílies de serveis amb experiències interactives i solucions a mida.","Exemples interactius de decisions empresarials. Explora les indústries i serveis que obrirem progressivament."],en:["By service","18 industries. Discover their challenges and upcoming experiences.","Seven service families with interactive experiences and tailored solutions.","Interactive examples of business decisions. Explore industries and services as we release them."]})){labels[l].capabilityTab=c[0];labels[l].industriesIntro=c[1];labels[l].capabilitiesIntro=c[2];labels[l].heroLead=c[3];}
const onPublicPages=true;
const capabilities=[["predictive-models","Predicción y ML","Predicció i ML","Predictive intelligence","Pronósticos, riesgo, clasificación","Pronòstics, risc i classificació","Forecasts, risk and classification"],["optimization","Optimización matemática","Optimització matemàtica","Mathematical optimisation","Asignación, inventario y planificación","Assignació, inventari i planificació","Allocation, inventory and planning"],["automation-ai","Automatización e IA","Automatització i IA","Automation & AI","Workflows, reglas y supervisión","Fluxos, regles i supervisió","Workflows, rules and review"],["modelling-scenarios","Modelización y escenarios","Modelització i escenaris","Modelling & scenarios","Precio, inversión y rentabilidad","Preu, inversió i rendibilitat","Pricing, investment and profit"],["simulations","Simulación y riesgo","Simulació i risc","Simulation & risk","Incertidumbre y contingencias","Incertesa i contingències","Uncertainty and contingencies"],["bi-reporting","BI y reporting","BI i reporting","BI & reporting","Indicadores y reporting ejecutivo","Indicadors i reporting executiu","Metrics and executive reports"],["custom-apps","Aplicaciones a medida","Aplicacions a mida","Custom applications","CRM, aprobaciones y gestión","CRM, aprovacions i gestió","CRM, approvals and management"]];
const iconPaths=["<rect x=\"5\" y=\"13\" width=\"23\" height=\"20\" rx=\"3\"/><path d=\"M28 21h8l7 8v4H28\"/><circle cx=\"14\" cy=\"35\" r=\"4\"/><circle cx=\"36\" cy=\"35\" r=\"4\"/>","<path d=\"M5 14 24 5l19 9v20L24 43 5 34Z\"/><path d=\"m5 14 19 10 19-10M24 24v19M14 10l19 10\"/>","<path d=\"M5 41V20l12-8v10l13-10v10h13v19Z\"/><path d=\"M34 22V6h6v16M12 29h5v5h-5zm11 0h5v5h-5zm11 0h5v5h-5z\"/>","<path d=\"M12 6h10v6l4 5v22a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V17l4-5Z\"/><path d=\"M8 23h18v12H8M32 15h11l-2 26h-7zm-1 0h13M38 15l2-9\"/>","<path d=\"M17 6h14M20 6v14L8 37a3 3 0 0 0 3 5h26a3 3 0 0 0 3-5L28 20V6M14 30h20\"/><circle cx=\"21\" cy=\"35\" r=\"1.5\"/><circle cx=\"28\" cy=\"38\" r=\"1\"/>","<circle cx=\"24\" cy=\"24\" r=\"13\"/><circle cx=\"24\" cy=\"24\" r=\"8\"/><path d=\"M5 7v12m-3-12v7h6V7M5 19v22M43 7v34m0-34c-5 5-6 13 0 17\"/>","<path d=\"M7 40V7h34v33M4 40h40M18 40V28h12v12\"/><path d=\"M13 13h6v5h-6zm16 0h6v5h-6zM13 23h6m10 0h6\"/><path d=\"M21 9h6\"/>","<path d=\"M9 16h30l4 26H5Z\"/><path d=\"M17 18v-6a7 7 0 0 1 14 0v6\"/><path d=\"M16 32h16\"/>","<rect x=\"5\" y=\"10\" width=\"38\" height=\"32\" rx=\"5\"/><path d=\"M18 10V6h12v4M21 16h6v7h7v6h-7v7h-6v-7h-7v-6h7Z\"/>","<path d=\"M6 42h36M14 42V6h4v36M6 13h36L18 6M7 13l11 10 10-10M34 13v16m-3 0h6v5h-6z\"/>","<path d=\"M5 22 24 6l19 16M10 20v22h28V20M19 42V29h10v13\"/><path d=\"M14 24h4m12 0h4\"/>","<path d=\"M5 16 24 6l19 10v4H5ZM4 44h40M7 40h34M10 36h28M13 20v16m11-16v16m11-16v16\"/>","<rect x=\"6\" y=\"15\" width=\"36\" height=\"27\" rx=\"4\"/><path d=\"M18 15v-6h12v6M6 27h36M21 27v5h6v-5\"/>","<path d=\"m9 39 17-17a11 11 0 0 1 14-14l-7 7 4 4 7-7a11 11 0 0 1-14 14L13 43Z\"/><circle cx=\"13\" cy=\"39\" r=\"1\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"29\" rx=\"4\"/><path d=\"M17 42h14M24 36v6M17 15l-6 6 6 6m14-12 6 6-6 6m-4-14-6 16\"/>","<path d=\"m4 18 20-11 20 11-20 11Z\"/><path d=\"M12 23v12c8 7 16 7 24 0V23m8-5v16\"/>","<path d=\"m27 4-17 25h13l-2 15 17-26H25Z\"/>","<path d=\"M6 12h36v9a6 6 0 0 0 0 12v9H6v-9a6 6 0 0 0 0-12Z\"/><path d=\"M27 15v5m0 5v5m0 5v4M13 27h8\"/>"], serviceIcons=["<path d=\"M5 38V10M5 38h38M10 31l9-10 8 5 13-16\"/><circle cx=\"19\" cy=\"21\" r=\"3\"/><circle cx=\"40\" cy=\"10\" r=\"3\"/>","<path d=\"M8 36 24 8l16 28Z\"/><circle cx=\"24\" cy=\"25\" r=\"5\"/><path d=\"M24 8v12M8 36l12-8m20 8-12-8\"/>","<rect x=\"17\" y=\"5\" width=\"14\" height=\"10\" rx=\"3\"/><rect x=\"4\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><rect x=\"28\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M24 15v9H12v8m12-8h12v8\"/>","<path d=\"M7 39V9m0 30h35M12 32l10-17 10 8 10-13M12 32l10-5 10 5 10-3\"/>","<path d=\"M5 39h38M8 36c8 0 7-25 16-25s8 25 16 25\"/><path d=\"M24 11v28M13 25v14M35 25v14\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"34\" rx=\"3\"/><path d=\"M12 34V22h6v12m5 0V15h6v19m5 0V25h5v9M5 12h38\"/>","<rect x=\"5\" y=\"6\" width=\"38\" height=\"36\" rx=\"4\"/><path d=\"M5 16h38M17 16v26M23 23h13m-13 8h13\"/>"], tones=["#537d8c","#7386a3","#9a7256","#718a56","#6a80a6","#b07871","#b19162","#987caf","#5d8991","#9d815e","#719384","#637eaa","#8176aa","#7b967e","#687db3","#a18065","#558e8a","#a67b96"];
const lockMarkup="<span class=\"release-lock\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3m-4 5v2\"/></svg></span>";
let publicServices=new Set();
let publicSectors=new Set();
const requestLabel={es:"Solicitar acceso anticipado",ca:"Demanar accés anticipat",en:"Request early access"};
const upcoming={es:"Próximamente",ca:"Properament",en:"Coming soon"};
const servicePrompts = {
  "predictive-models": [
    "¿Qué necesitas saber antes de comprometerte?",
    "Què necessites saber abans de comprometre’t?",
    "What do you need to know before you commit?",
    "Anticipar demanda, coste o riesgo",
    "Anticipar demanda, cost o risc",
    "Anticipate demand, cost or risk"
  ],
  "optimization": [
    "¿Dónde rendiría más la próxima hora de tu equipo?",
    "On rendiria més la propera hora del teu equip?",
    "Where would one more hour of team time help most?",
    "Comparar repartos de recursos",
    "Comparar repartiments de recursos",
    "Compare resource allocations"
  ],
  "automation-ai": [
    "¿Qué trabajo sigue esperando a que alguien copie un dato?",
    "Quina feina encara espera que algú copiï una dada?",
    "What work is waiting for someone to copy a figure?",
    "Elegir qué automatizar",
    "Triar què automatitzar",
    "Choose what to automate"
  ],
  "modelling-scenarios": [
    "¿Cuánto margen te queda si cambias el precio?",
    "Quin marge et queda si canvies el preu?",
    "How much margin would a price change leave?",
    "Probar una hipótesis de negocio",
    "Provar una hipòtesi de negoci",
    "Test a business assumption"
  ],
  "simulations": [
    "¿Aguantaría tu plan una mala semana?",
    "El teu pla aguantaria una mala setmana?",
    "Could your plan withstand a bad week?",
    "Poner a prueba un plan",
    "Posar a prova un pla",
    "Stress-test a plan"
  ],
  "bi-reporting": [
    "¿Qué cifra debería hacerte actuar hoy?",
    "Quina xifra t’hauria de fer actuar avui?",
    "Which number should prompt action today?",
    "Investigar una desviación",
    "Investigar una desviació",
    "Investigate a variance"
  ],
  "custom-apps": [
    "¿Qué aprobación se ha quedado sin responsable?",
    "Quina aprovació s’ha quedat sense responsable?",
    "Which approval is waiting for an owner?",
    "Seguir una operación de principio a fin",
    "Seguir una operació de principi a fi",
    "Trace a transaction from start to finish"
  ]
};
const serviceHero = {
  "es": [
    "¿Qué decisión te cuesta tomar hoy?",
    "Elige una pregunta que reconozcas en tu empresa. Descubre qué podrías medir y qué decisión cambiaría con esa información.",
    "Encontrar mi reto"
  ],
  "ca": [
    "Quina decisió et costa prendre avui?",
    "Tria una pregunta que reconeguis a la teva empresa. Descobreix què podries mesurar i quina decisió canviaria amb aquesta informació.",
    "Trobar el meu repte"
  ],
  "en": [
    "Which decision is holding you up today?",
    "Choose a question you recognise from your business. See what you could measure and which decision that information could change.",
    "Find my challenge"
  ]
};
function makeCard(item,i,isService){
 const code=item[0],available=!onPublicPages||(isService?publicServices:publicSectors).has(code), tone=tones[i];
 const prompt = isService ? servicePrompts[code] : null;
 const column = ["es","ca","en"].indexOf(lang);
 const card=document.createElement("article");card.className="industry-card"+(available||isService?"":" industry-locked");card.style.setProperty("--industry-tone",tone);
 const entry=document.createElement(available||isService?"a":"div");entry.className="industry-entry";
 if(available||isService){entry.href=isService?(available?"./services/"+code+"/?lang="+lang:"./services/?service="+code+"&lang="+lang):"./"+code.toLowerCase()+"/overview/?lang="+lang;entry.setAttribute("aria-label",isService?prompt[column]+" · "+prompt[column+3]:cardTitle(item)+" · "+tr("open"));}
 const visual=document.createElement("span");visual.className="release-visual";
 const icon=document.createElement("span");icon.className="industry-icon release-icon";icon.setAttribute("aria-hidden","true");icon.style.color=tone;icon.style.background=tone+"24";
 icon.innerHTML='<svg width="86" height="86" viewBox="0 0 48 48" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+(isService?serviceIcons:iconPaths)[i]+'</svg>';
 visual.append(icon);if(!available&&!isService)visual.insertAdjacentHTML("beforeend",lockMarkup);
 const h=document.createElement("h3");h.textContent=isService?prompt[column]:cardTitle(item);
 const p=document.createElement("p");p.textContent=isService?cardTitle(item)+" · "+cardDesc(item):cardDesc(item);
 const status=document.createElement("span");status.className="release-status";status.textContent=available?({es:"Disponible",ca:"Disponible",en:"Available"})[lang]:upcoming[lang];
 entry.append(visual,h,p);if(!isService)entry.append(status);if(available||isService){const action=document.createElement("span");action.className="release-action";action.textContent=(isService?prompt[column+3]:tr("open"))+" →";entry.append(action);}
 card.append(entry);return card;
}
const earlyCopy={"es":{"tag":"ACCESO ANTICIPADO","title":"Solicita una demo privada","desc":"¿Te interesa alguna industria o servicio antes de su lanzamiento? Te enseñamos las experiencias personalmente y exploramos tu caso, sin compromiso.","contact":"Solicitar una demo privada","email":"Escríbenos por email","subject":"SC-Analytics | Solicitud de demostración privada","body":"Hola,\n\nMe gustaría conocer una demostración privada de SC-Analytics.\n\nIndustria o servicio de interés: \nEmpresa: \n\nGracias."},"ca":{"tag":"ACCÉS ANTICIPAT","title":"Demana una demo privada","desc":"T’interessa alguna indústria o servei abans del llançament? T’ensenyem les experiències personalment i explorem el teu cas, sense compromís.","contact":"Demanar una demo privada","email":"Escriu-nos per correu","subject":"SC-Analytics | Sol·licitud de demostració privada","body":"Hola,\n\nM’agradaria conèixer una demostració privada de SC-Analytics.\n\nIndústria o servei d’interès: \nEmpresa: \n\nGràcies."},"en":{"tag":"EARLY ACCESS","title":"Request a private demo","desc":"Interested in an industry or service before its launch? We can walk you through the experience and explore your business needs, with no commitment.","contact":"Request a private demo","email":"Email us directly","subject":"SC-Analytics | Private demo request","body":"Hello,\n\nI would like to explore a private SC-Analytics demo.\n\nIndustry or service of interest: \nCompany: \n\nThank you."}};
function releaseSummary(id){
 const node=byId(id);if(!node)return;node.replaceChildren();
 if(!onPublicPages){node.textContent=({es:"Acceso comercial · Experiencias completas.",ca:"Accés comercial · Experiències completes.",en:"Commercial access · Full experiences."})[lang];return;}
 const c=earlyCopy[lang]||earlyCopy.es;node.className="release-summary early-access";node.setAttribute("aria-label",c.tag);
 const block=document.createElement("div");block.className="early-copy";
 const tag=document.createElement("span");tag.className="early-kicker";tag.textContent=c.tag;
 const title=document.createElement("h3");title.textContent=c.title;
 const desc=document.createElement("p");desc.textContent=c.desc;block.append(tag,title,desc);
 const actions=document.createElement("div");actions.className="early-actions";
 const contact=document.createElement("a");contact.className="early-primary";contact.href="https://www.sc-analytics.io/contact?intent=opportunity";contact.textContent=c.contact+" →";
 const email=document.createElement("a");email.className="early-email";email.href="mailto:arnau.sastre@sc-analytics.io?subject="+encodeURIComponent(c.subject)+"&body="+encodeURIComponent(c.body);email.textContent=c.email;
 actions.append(contact,email);node.append(block,actions);
}
function renderIndustries(){byId("industry-grid").replaceChildren(...industries.map((x,i)=>makeCard(x,i,false)));releaseSummary("release-summary");}
function renderCapabilities(){byId("capability-grid").replaceChildren(...capabilities.map((x,i)=>makeCard(x,i,true)));releaseSummary("service-release-summary");byId("capability-grid").after(byId("service-release-summary"));}
function updateTabHero(industriesTab){
 document.getElementById("explore-title").textContent=industriesTab?tr("discoverTitle"):({es:"Elige la decisión que quieres mejorar",ca:"Tria la decisió que vols millorar",en:"Choose the decision you want to improve"})[lang];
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
const requestedLang=new URLSearchParams(location.search).get("lang");if(["es","ca","en"].includes(requestedLang))lang=requestedLang;
applyLanguage(lang);
selectTab(new URLSearchParams(location.search).get("tab")==="services"?"capabilities":"industries",false);
// Analytics is non-critical and must not prevent the catalogue from rendering.
import("./demo-analytics.js").catch(()=>{});

if(onPublicPages)fetch("./releases.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("release");return r.json()}).then(data=>{publicSectors=new Set(Array.isArray(data.publicSectors)?data.publicSectors.filter(x=>/^SC(0[1-9]|1[0-8])$/.test(x)):[]);publicServices=new Set(Array.isArray(data.publicServices)?data.publicServices.filter(x=>capabilities.some(c=>c[0]===x)):[]);applyLanguage(lang);}).catch(()=>{publicSectors=new Set();publicServices=new Set();applyLanguage(lang);});
