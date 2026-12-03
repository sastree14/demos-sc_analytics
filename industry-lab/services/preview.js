import {services} from "./catalog.js";
const q=new URLSearchParams(location.search);
const lang=["ca","en"].includes(q.get("lang"))?q.get("lang"):"es";
const i=["es","ca","en"].indexOf(lang);
const service=services.find(s=>s.id===q.get("service"));
const hub="../?tab=services&lang="+lang;
const prompts={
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
if(!service){location.replace(hub);}else{
 document.documentElement.lang=lang;
 document.title=service.title[lang]+" · SC-Analytics";
 document.documentElement.style.setProperty("--accent",service.color);
 const t=(es,ca,en)=>[es,ca,en][i];
 const contact=new URL("https://www.sc-analytics.io/contact");
 contact.searchParams.set("intent","problem");
 contact.searchParams.set("ref","demo-service:"+service.id);
 const options=service.paths.map(c=>{
   const url=new URL(contact);url.searchParams.set("case",c.id);
   return `<article class="sj-card"><small class="kicker">${c.title[lang]}</small><h3>${i===0?c.hook:c.title[lang]}</h3>${i===0?`<p>${c.why}</p><p class="decision-use">${c.act}</p>`:""}<a class="card-action" href="${url}">${t("Ver este caso con SC-Analytics","Veure aquest cas amb SC-Analytics","Explore this case with SC-Analytics")} →</a></article>`;
 }).join("");
 const languages=["es","ca","en"].map(l=>`<a hreflang="${l}" href="?service=${service.id}&lang=${l}">${l.toUpperCase()}</a>`).join("");
 document.getElementById("main").innerHTML=`<header class="sj-header"><a class="sj-brand" href="${hub}"><img alt="SC-Analytics" src="https://www.sc-analytics.io/brand/logo-white.png"><b>SC-Analytics</b></a><nav><a href="${hub}">← ${t("Servicios","Serveis","Services")}</a>${languages}</nav></header><section class="sj-hero"><div class="sj-width"><p class="kicker">${service.title[lang]}</p><h1>${prompts[service.id][i]}</h1><p class="lead">${i===0?service.lead:prompts[service.id][i+3]}</p><div class="hero-actions"><a class="btn light" href="#cases">${t("Elegir mi caso","Triar el meu cas","Choose my case")} ↓</a><a class="btn outline" href="${contact}">${t("Solicitar una demo privada","Demanar una demo privada","Request a private demo")}</a></div></div></section><section id="cases" class="sj-width sj-section"><h2>${t("¿Qué necesitas decidir?","Què necessites decidir?","What do you need to decide?")}</h2><div class="sj-grid">${options}</div></section>`;
}
