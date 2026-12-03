import {capabilities} from '../industry-lab/capabilities.js';
import {chooseLanguage} from '../industry-lab/language.js';
const copy = {
 es:['¿Qué decisiones te gustaría mejorar?','Descubre cómo la predicción, el análisis, la optimización y la tecnología pueden ayudarte a tomar mejores decisiones. Empieza por tu reto, prueba una alternativa y explora la solución completa.','Explora por servicio','7 servicios · 45 caminos de decisión','Abrir demo','Prefiero explorar por sector','Comentar mi caso con SC-Analytics','Ver servicios y trabajos de SC-Analytics'],
 ca:['Quines decisions t’agradaria millorar?','Descobreix com la predicció, l’anàlisi, l’optimització i la tecnologia poden ajudar-te a prendre millors decisions. Comença pel repte i prova una alternativa.','Explora per servei','7 serveis · 45 camins de decisió','Obrir demo','Prefereixo explorar per sector','Comentar el meu cas amb SC-Analytics','Veure serveis i projectes de SC-Analytics'],
 en:['What decisions would you like to improve?','Discover how prediction, analytics, optimisation and technology can help you make better decisions. Start with your challenge, try an alternative and explore the full solution.','Explore by service','7 services · 45 decision paths','Open demo','Explore by industry','Discuss my case with SC-Analytics','Explore SC-Analytics services and projects']
};
function render(lang){
 const [title,intro,heading,count,open,sectors,contact,website]=copy[lang];
 const q=s=>document.querySelector(s);
 const i={es:1,ca:2,en:3}[lang];
 document.documentElement.lang=lang;
 document.title=title+' · SC-Analytics';
 q('#service-language').value=lang;
 q('h1').textContent=title;q('.lead').textContent=intro;
 const company=document.createElement('a');company.href='https://www.sc-analytics.io/services';company.textContent=website;
 q('.lead + .lead').replaceChildren(company);
 q('.rule span').textContent=heading;q('.rule span:last-child').textContent=count;
 for(const card of document.querySelectorAll('.grid a')){
  const family=capabilities.find(row=>card.dataset.family===row[0]||card.getAttribute('href')==='./'+row[0]+'/');
  if(!family)continue;card.dataset.family=family[0];card.href='./shared/service-experience.html?service='+encodeURIComponent(family[0])+'&lang='+lang;
  if(!card.querySelector('.service-symbol')){const icon=document.createElement('span');icon.className='service-symbol';icon.setAttribute('aria-hidden','true');icon.textContent=({"predictive-models":"↗","optimization":"⌘","automation-ai":"⇄","modelling-scenarios":"◈","simulations":"≈","bi-reporting":"▥","custom-apps":"▦"})[family[0]];card.prepend(icon);}
  card.querySelector('h2').textContent=family[i];card.querySelector('p').textContent=family[i+3];card.querySelector('.num').hidden=true;
  card.querySelector('.bottom span').textContent=lang==='es'?'Descubrir aplicaciones':lang==='ca'?'Descobrir aplicacions':'Discover applications';
 }
 q('#sector-hub').textContent=sectors+' ↗';q('#service-contact').textContent=contact+' ↗';
 q('.footer span').textContent='© SC-Analytics';q('.footer a').textContent='SC-Analytics ↗';
}
const initial=navigator.language.startsWith('ca')?'ca':navigator.language.startsWith('es')?'es':'en';
render(initial);chooseLanguage(initial,render);
document.querySelector('#service-language').addEventListener('change',event=>render(event.target.value));
