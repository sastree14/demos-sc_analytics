// Shared commercial navigation. No bookings or emails are sent by the demo.
const booking="https://calendly.com/arnau-sastre-sc-analytics/30min";
const mailbox="arnau.sastre@sc-analytics.io";
const word=(lang,es,ca,en)=>({es,ca,en})[lang]||es;
function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function styles(){if(document.getElementById("commercial-nav-style"))return;const s=element("style");s.id="commercial-nav-style";s.textContent=`
.demo-nav-button{display:inline-flex!important;justify-content:center;align-items:center;gap:7px;min-height:44px;padding:10px 15px!important;border:1px solid #a9bdc8!important;border-radius:7px!important;color:white!important;background:transparent!important;font-size:13px!important;font-weight:650!important;text-decoration:none!important;line-height:1.35;white-space:nowrap;cursor:pointer}.demo-nav-button:hover,.demo-nav-button:focus-visible{background:#ffffff18!important;outline:2px solid #a7c7d7;outline-offset:2px}.demo-nav-button.primary{background:#c9e5d9!important;color:#163849!important;border-color:#c9e5d9!important}.demo-lang-group{display:flex;align-items:center;gap:4px;padding:4px;border:1px solid #a9bdc8;border-radius:7px}.demo-lang-group a{font-size:12px!important;font-weight:700!important;opacity:1!important;text-decoration:none!important;padding:8px 10px!important;border-radius:4px;color:#e4edf1!important}.demo-lang-group a[aria-current]{background:#e4f1eb!important;color:#173b49!important}.demo-dialog{width:min(650px,calc(100vw - 28px));max-height:85vh;overflow:auto;background:white;color:#193747;border:1px solid #c8d7dc;border-radius:14px;padding:26px;box-shadow:0 24px 80px #102e4750;font:15px/1.5 system-ui,sans-serif}.demo-dialog::backdrop{background:#0d2435b5;backdrop-filter:blur(3px)}.demo-dialog h2{font:650 clamp(24px,3vw,32px)/1.2 system-ui,sans-serif;letter-spacing:-.6px;margin:9px 0 10px}.demo-dialog p{color:#526a77;margin:0 0 16px}.demo-dialog-head{display:flex;justify-content:space-between;align-items:center;gap:10px}.demo-dialog-head small{letter-spacing:1.2px;font-size:11px;font-weight:750;color:#526c7c}.demo-dialog-close{border:1px solid #d0dde3;background:white;color:#193747;width:36px;height:36px;border-radius:6px;cursor:pointer;font-size:23px;line-height:1}.demo-choice-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.demo-choice{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px;text-align:left;background:#f3f7fa;color:#193747;border:1px solid #c6d6df;border-radius:8px;text-decoration:none;font:650 14px/1.4 system-ui,sans-serif;cursor:pointer;min-height:57px}.demo-choice:hover,.demo-choice:focus-visible{border-color:#3c7187;background:#e6f0f3;outline:2px solid #abc8d5;outline-offset:2px}.demo-choice-list.cases{grid-template-columns:1fr}.demo-dialog-back{background:white;border:1px solid #b9ccd5;border-radius:6px;color:#284f64;font-weight:650;padding:8px 12px;cursor:pointer;margin:0 0 14px}.demo-find{display:inline-flex;flex-direction:column;align-items:flex-start;gap:5px;border:1px solid #b2d8ca;border-radius:9px;padding:16px 21px;background:#d9ede3;color:#173a48;text-align:left;font:700 17px/1.35 system-ui,sans-serif;cursor:pointer;min-height:66px;box-shadow:0 5px 16px #0e223329}.demo-find small{font-weight:500;font-size:13px}.demo-find:hover,.demo-find:focus-visible{background:#f0faf5;outline:3px solid #a8cbd7;outline-offset:3px}.demo-step-number{display:inline-grid;place-items:center;min-width:42px;height:42px;border-radius:50%;background:#1c4558;color:white;font:750 17px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;margin-right:10px}.demo-back-line{margin:0 0 12px}.demo-expert-card{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:23px;border:1px solid #ffffff80;border-radius:9px;background:#ffffff0b;color:white;cursor:pointer;text-align:left}.demo-expert-card strong{font:650 28px/1.15 system-ui,sans-serif}.demo-expert-card small{font-size:15px;color:#edf4f7}.demo-expert-card span{background:#eef6f2;color:#193747;border-radius:6px;padding:11px 15px;font-size:14px;font-weight:700;width:100%}.demo-expert-card:hover{background:#ffffff19}@media(max-width:600px){.demo-choice-list{grid-template-columns:1fr}.demo-dialog{padding:18px}.demo-nav-button{padding:8px 11px!important;min-height:39px;font-size:12px!important}.demo-lang-group a{padding:7px!important}.demo-find{width:100%}}
/* Match the catalogue language selector: a compact neutral card, full-width choices, no directional decoration. */
nav.header-links>a.demo-nav-button,.j-header nav>a.demo-nav-button,.sj-header nav>a.demo-nav-button{background:#ffffff09!important;border:1px solid #a3c4bd!important;color:#fff!important;padding:12px 18px!important;min-height:46px;font-size:14px!important;font-weight:650!important;border-radius:7px!important;text-decoration:none!important;box-shadow:none!important}
nav.header-links>a.demo-nav-button:hover,.j-header nav>a.demo-nav-button:hover,.sj-header nav>a.demo-nav-button:hover{background:#e0f2e8!important;color:#143f35!important;border-color:#a3c4bd!important}
.demo-find{display:inline-flex;flex-direction:row;align-items:center;justify-content:center;min-height:50px;padding:13px 23px;border:1px solid #f3f8f6;border-radius:6px;background:#f3f8f6;color:#173a48;box-shadow:none;font:650 16px/1.35 system-ui,sans-serif;max-width:100%;text-align:center;gap:0}
.demo-find:hover{background:#dceee6;border-color:#dceee6;outline:none}.demo-find:focus-visible{outline:2px solid #a8cbd7;outline-offset:3px}
.demo-finder-dialog{width:min(92vw,460px);max-height:85vh;padding:30px;border:1px solid #d5e0e6;border-radius:12px;background:#fff;box-shadow:0 24px 80px #102e4750;color:#183748}
.demo-finder-dialog::backdrop{background:#102332bb;backdrop-filter:blur(3px)}
.demo-finder-dialog .demo-dialog-head{margin:0 0 16px}.demo-finder-dialog .demo-dialog-head small{font-size:11px;font-weight:750;letter-spacing:1.6px;color:#52717e}
.demo-finder-dialog .demo-dialog-close{border:0;width:30px;height:30px;background:transparent;color:#526a77;font-size:24px}
.demo-finder-dialog h2{font:600 clamp(20px,4.7vw,27px)/1.45 system-ui,sans-serif;letter-spacing:-.4px;margin:0 0 8px}
.demo-finder-dialog p{font:400 14px/1.5 system-ui,sans-serif;margin:0 0 20px;color:#526a77}
.demo-finder-dialog .demo-choice-list{display:grid;grid-template-columns:1fr;gap:9px}
.demo-finder-dialog .demo-choice{display:flex;justify-content:flex-start;align-items:center;min-height:48px;width:100%;border:1px solid #c5d5df;background:#f4f7f9;color:#183748;text-align:left;padding:13px 15px;border-radius:6px;font:600 1rem/1.4 system-ui,sans-serif;box-shadow:none}
.demo-finder-dialog .demo-choice:hover,.demo-finder-dialog .demo-choice:focus-visible{background:#e5edf5;outline:2px solid #42698f;outline-offset:2px}
.demo-finder-dialog .demo-dialog-back{display:block;width:100%;margin:16px 0 0;min-height:42px;padding:9px 14px;border:1px solid #c5d5df;border-radius:6px;background:white;font:600 13px/1.4 system-ui,sans-serif;text-align:center;color:#36576a}
@media(max-width:850px){nav.header-links>a.demo-nav-button,.j-header nav>a.demo-nav-button,.sj-header nav>a.demo-nav-button{padding:10px 13px!important;font-size:13px!important;min-height:43px}}@media(max-width:520px){nav.header-links>a.demo-nav-button,.j-header nav>a.demo-nav-button,.sj-header nav>a.demo-nav-button{padding:8px 9px!important;font-size:11px!important;min-height:39px}.demo-finder-dialog{padding:22px}.demo-find{width:auto;min-height:48px;font-size:15px}}

/* Scoped contact dialog — no global contact class, no inherited section layout. */
dialog.demo-dialog.demo-contact-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(480px,calc(100vw - 32px));max-width:480px;max-height:calc(100dvh - 32px);height:fit-content;padding:30px;border:1px solid #d5e0e6;border-radius:12px;background:#fff;color:#183748;box-shadow:0 24px 80px #102e4750;overflow:auto;text-align:left;font:400 15px/1.5 system-ui,sans-serif}
dialog.demo-contact-dialog::backdrop{background:#102332bb;backdrop-filter:blur(3px)}
.demo-contact-dialog .demo-dialog-head{display:flex;justify-content:space-between;align-items:center;margin:0 0 19px;gap:12px}
.demo-contact-dialog .demo-dialog-head small{font:750 11px/1.4 system-ui,sans-serif;letter-spacing:1.6px;color:#52717e}
.demo-contact-dialog button.demo-dialog-close{display:grid;place-items:center;flex:0 0 32px;width:32px;height:32px;min-height:0;padding:0;border:1px solid transparent;border-radius:6px;background:transparent;color:#526a77;box-shadow:none;font:400 23px/1 system-ui,sans-serif;cursor:pointer}
.demo-contact-dialog button.demo-dialog-close:hover{background:#f1f5f7;border-color:#d5e0e6}
.demo-contact-dialog button.demo-dialog-close:focus-visible{outline:2px solid #42698f;outline-offset:2px}
.demo-contact-dialog .demo-dialog-body{margin:0;padding:0;background:transparent;color:#183748}
.demo-contact-dialog h2.demo-contact-heading{font:650 clamp(23px,4.7vw,28px)/1.25 system-ui,sans-serif;letter-spacing:-.6px;color:#183748;margin:0 0 8px;padding:0;border:0;text-align:left}
.demo-contact-dialog h2.demo-contact-heading:focus{outline:none}
.demo-contact-dialog p.demo-contact-intro{font:400 14px/1.5 system-ui,sans-serif;color:#526a77;margin:0 0 24px;padding:0}
.demo-contact-dialog .demo-contact-options{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:0;padding:0;background:transparent;border:0;width:100%;max-width:none;box-sizing:border-box}
.demo-contact-dialog a.demo-contact-option{box-sizing:border-box;display:flex;align-items:center;justify-content:flex-start;gap:13px;width:100%;max-width:none;min-height:84px;padding:15px;margin:0;border:1px solid #c5d5df;border-radius:7px;background:#f4f7f9;color:#183748;text-decoration:none;text-align:left;white-space:normal;box-shadow:none;cursor:pointer;font:400 14px/1.45 system-ui,sans-serif}
.demo-contact-dialog a.demo-contact-option:hover,.demo-contact-dialog a.demo-contact-option:focus-visible{background:#e5edf5;border-color:#8faec1;color:#183748;outline:2px solid #42698f;outline-offset:2px}
.demo-contact-dialog .demo-contact-icon{display:grid;place-items:center;width:40px;height:40px;flex:0 0 40px;border:1px solid #d5e0e6;border-radius:7px;background:white;color:#315d70}
.demo-contact-dialog .demo-contact-copy{display:flex;flex-direction:column;min-width:0;gap:4px}
.demo-contact-dialog .demo-contact-title{display:block;color:#183748;font:650 15px/1.35 system-ui,sans-serif;margin:0}
.demo-contact-dialog .demo-contact-description{display:block;color:#526a77;font:400 12.5px/1.4 system-ui,sans-serif;margin:0}
.demo-contact-dialog p.demo-contact-footer{border-top:1px solid #e0e8ed;padding:17px 0 0;margin:23px 0 0;color:#627883;font:400 12px/1.55 system-ui,sans-serif;text-align:left}
@media(max-width:520px){dialog.demo-dialog.demo-contact-dialog{padding:22px;width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}.demo-contact-dialog a.demo-contact-option{padding:12px;gap:10px}.demo-contact-dialog .demo-contact-title{font-size:14px}.demo-contact-dialog .demo-contact-icon{width:34px;height:34px;flex-basis:34px}}
`;document.head.append(s);}
function dialog(lang,kicker,title){styles();const old=document.querySelector("dialog.demo-dialog");if(old){old.close();old.remove();}const d=element("dialog","demo-dialog");d.setAttribute("aria-label",title);const top=element("div","demo-dialog-head");top.append(element("small","",kicker));const close=element("button","demo-dialog-close","×");close.type="button";close.setAttribute("aria-label",word(lang,"Cerrar","Tancar","Close"));close.onclick=()=>d.close();top.append(close);const body=element("div","demo-dialog-body");d.append(top,body);document.body.append(d);d.addEventListener("close",()=>d.remove(),{once:true});return {d,body};}
function choice(label,href){const n=element(href?"a":"button","demo-choice");if(href)n.href=href;else n.type="button";n.append(element("span","",label));return n;}
// Contact options use unique classes: the catalogue's .contact is a full-width dark section.
function contactIcon(kind){
 const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");
 for(const [k,v] of Object.entries({viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}))svg.setAttribute(k,v);
 const shapes=kind==="calendar"?[["rect",{x:"3",y:"5",width:"18",height:"16",rx:"2"}],["path",{d:"M16 3v4M8 3v4M3 10h18M8 15h2m4 0h2"}]]:[["rect",{x:"3",y:"5",width:"18",height:"14",rx:"2"}],["path",{d:"m3 7 9 6 9-6"}]];
 for(const [tag,attrs] of shapes){const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);svg.append(el);}
 return svg;
}
function contactOption(kind,title,description,href){
 const a=element("a","demo-contact-option");a.href=href;
 const icon=element("span","demo-contact-icon");icon.append(contactIcon(kind));
 const copy=element("span","demo-contact-copy");copy.append(element("strong","demo-contact-title",title),element("span","demo-contact-description",description));
 a.append(icon,copy);return a;
}
export function openContact(lang,context=""){
 const w=(es,ca,en)=>word(lang,es,ca,en);
 const title=w("¿Hablamos de tu caso?","Parlem del teu cas?","Let's discuss your situation");
 const {d,body}=dialog(lang,"SC-ANALYTICS",title);
 d.classList.add("demo-contact-dialog");
 const h=element("h2","demo-contact-heading",title);h.tabIndex=-1;
 body.append(h,element("p","demo-contact-intro",w("Elige cómo prefieres contactar.","Tria com prefereixes contactar.","Choose how you would like to get in touch.")));
 const options=element("div","demo-contact-options");
 const call=contactOption("calendar",w("Reservar una llamada de 30 minutos","Reservar una trucada de 30 minuts","Book a 30-minute call"),w("Elige el día y la hora en Calendly.","Tria el dia i l’hora al Calendly.","Choose a date and time in Calendly."),booking);
 call.target="_blank";call.rel="noopener noreferrer";
 const subject=w("Consulta sobre una demo de SC-Analytics","Consulta sobre una demo de SC-Analytics","SC-Analytics demo enquiry")+(context?" — "+context:"");
 const email=contactOption("mail",w("Enviar un correo electrónico","Enviar un correu electrònic","Send an email"),w("Abre tu correo con el asunto preparado.","Obre el teu correu amb l’assumpte preparat.","Open your email with a prepared subject."),"mailto:"+mailbox+"?subject="+encodeURIComponent(subject));
 options.append(call,email);body.append(options,element("p","demo-contact-footer",w("Sin compromiso. Hablemos de lo que necesita tu empresa.","Sense compromís. Parlem del que necessita la teva empresa.","No obligation. Let's discuss what your business needs.")));
 d.showModal();h.focus({preventScroll:true});
}
const wired=new WeakSet();
export function installCommercialNav({lang="es",nav,back,context="",addContact=true}={}){
 styles();const w=(es,ca,en)=>word(lang,es,ca,en);
 if(nav){
  if(back){let a=nav.querySelector("[data-demo-back]");if(!a){a=element("a","demo-nav-button");a.dataset.demoBack="true";nav.prepend(a);}a.href=back;a.textContent=w("Volver atrás","Tornar enrere","Go back");}
  if(addContact){let a=nav.querySelector("[data-demo-contact]")||Array.from(nav.querySelectorAll("a")).find(n=>isContact(n));if(!a){a=element("a","demo-nav-button");a.href="https://www.sc-analytics.io/contact";nav.append(a);}a.dataset.demoContact="true";a.textContent=w("Contacto","Contacte","Contact");a.classList.add("demo-nav-button");a.classList.remove("primary");}
  nav.querySelectorAll(":scope > a").forEach(a=>{a.classList.add("demo-nav-button");a.classList.remove("primary");});nav.querySelector(".j-langs")?.classList.add("demo-lang-group");
 }
 document.documentElement.dataset.demoContactContext=context;
 if(!wired.has(document)){wired.add(document);document.addEventListener("click",ev=>{const a=ev.target.closest?.("a,button");if(!a||!(a.hasAttribute("data-demo-contact")||isContact(a)))return;if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();openContact(document.documentElement.lang||"es",document.documentElement.dataset.demoContactContext||"");});}
}
function isContact(a){try{const u=new URL(a.href,location.href);return /^(www\.)?sc-analytics\.io$/.test(u.hostname)&&/^\/(?:es\/|ca\/|en\/)?contact\/?$/.test(u.pathname);}catch{return false;}}
export function installChallengeFinder(trigger,lang,groups,{expert=false}={}){
 if(!trigger||!groups.length)return;const w=(es,ca,en)=>word(lang,es,ca,en);if(trigger.classList.contains("demo-find")){trigger.textContent=w("Encuentra tu reto","Troba el teu repte","Find your challenge");trigger.setAttribute("aria-haspopup","dialog");}trigger.addEventListener("click",ev=>{ev.preventDefault();const title=expert?w("Explora la solución completa","Explora la solució completa","Explore the full solution"):w("¿Qué es lo que más te preocupa?","Què és el que més et preocupa?","What concerns you most?"),{d,body}=dialog(lang,"SC-ANALYTICS · "+w("TU RETO","EL TEU REPTE","YOUR CHALLENGE"),title);d.classList.add("demo-finder-dialog");
 function categories(){body.replaceChildren(element("h2","",title),element("p","",w("Selecciona una categoría.","Tria una categoria.","Choose a category.")));const list=element("div","demo-choice-list");groups.forEach(g=>{const a=choice(g.label);a.onclick=()=>cases(g);list.append(a);});body.append(list);}
 function cases(g){const back=element("button","demo-dialog-back",w("Cambiar categoría","Canviar categoria","Change category"));back.type="button";back.onclick=()=>{categories();body.querySelector("button.demo-choice")?.focus();};body.replaceChildren(element("h2","",g.label),element("p","",w("Selecciona el reto que quieres explorar.","Tria el repte que vols explorar.","Choose the challenge to explore.")));const list=element("div","demo-choice-list cases");g.cases.forEach(c=>list.append(choice(c.label,c.href)));body.append(list,back);list.querySelector("a")?.focus();}
 categories();d.showModal();});}
