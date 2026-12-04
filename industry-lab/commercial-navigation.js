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
.demo-finder-dialog.demo-expert-menu{width:min(92vw,720px)}.demo-finder-dialog .demo-expert-full{display:flex;justify-content:center;min-height:52px;margin:0 0 17px;background:#205655;color:white;border:1px solid #205655;text-align:center}.demo-finder-dialog .demo-expert-full:hover,.demo-finder-dialog .demo-expert-full:focus-visible{background:#153f3f;color:white}.demo-finder-dialog.demo-expert-menu .demo-choice-list{grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:600px){.demo-finder-dialog.demo-expert-menu .demo-choice-list{grid-template-columns:1fr}}

dialog.demo-dialog.demo-industry-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(940px,calc(100vw - 32px));max-width:940px;max-height:calc(100dvh - 32px);height:fit-content;padding:29px;background:white;color:#183748;border:1px solid #d5e0e6;border-radius:12px;box-shadow:0 24px 80px #102e4750;overflow:auto;text-align:left;font:400 15px/1.5 system-ui,sans-serif}
.demo-industry-dialog::backdrop{background:#102332bb;backdrop-filter:blur(3px)}
.demo-industry-dialog .demo-dialog-head{margin:0 0 17px}
.demo-industry-dialog .demo-dialog-close{border:0;background:transparent;color:#526a77;box-shadow:none;width:32px;height:32px;padding:0;min-height:0;font:400 23px/1 system-ui,sans-serif;cursor:pointer}
.demo-industry-dialog .demo-dialog-close:hover{background:#eef3f6}
.demo-industry-dialog h2.demo-industry-heading{font:650 clamp(23px,3vw,30px)/1.25 system-ui,sans-serif;letter-spacing:-.4px;margin:0 0 8px;color:#183748;padding:0}
.demo-industry-dialog h2:focus{outline:none}
.demo-industry-dialog p.demo-industry-intro{font:400 14px/1.5 system-ui,sans-serif;color:#526a77;margin:0 0 22px}
.demo-industry-dialog .demo-industry-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0;margin:0;background:transparent;width:100%}
.demo-industry-dialog .demo-industry-tile{box-sizing:border-box;display:flex;align-items:center;justify-content:flex-start;gap:12px;min-height:74px;padding:12px;margin:0;border:1px solid #c5d5df;border-radius:7px;background:#f8fafb;color:#183748;text-decoration:none;text-align:left;white-space:normal;box-shadow:none;line-height:1.35}
.demo-industry-dialog a.demo-industry-tile:hover,.demo-industry-dialog a.demo-industry-tile:focus-visible{background:#e5edf5;border-color:#8faec1;outline:2px solid #42698f;outline-offset:2px;color:#183748}
.demo-industry-dialog .demo-industry-tile.is-current{border-color:#729b93;background:#e8f1ed}
.demo-industry-dialog .demo-industry-tile.is-locked{background:#f6f7f8;color:#526a77}
.demo-industry-dialog .demo-industry-icon{display:grid;place-items:center;flex:0 0 43px;width:43px;height:43px;border-radius:7px;box-shadow:0 1px 3px #102e4714}
.demo-industry-dialog .demo-industry-icon svg{width:29px;height:29px;display:block}
.demo-industry-dialog .demo-industry-name{display:flex;flex-direction:column;gap:3px;min-width:0}
.demo-industry-dialog .demo-industry-name strong{font:650 15px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}
.demo-industry-dialog .demo-industry-name small{font:400 11px/1.35 system-ui,sans-serif;color:#627883}
@media(max-width:780px){.demo-industry-dialog .demo-industry-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){dialog.demo-dialog.demo-industry-dialog{padding:20px;width:calc(100vw - 24px);max-height:calc(100dvh - 24px)}.demo-industry-dialog .demo-industry-grid{grid-template-columns:1fr;gap:8px}.demo-industry-dialog .demo-industry-tile{min-height:61px;padding:9px 12px}.demo-industry-dialog .demo-industry-icon{flex-basis:38px;width:38px;height:38px}}
.demo-finder-dialog.demo-expert-menu .demo-choice-list .demo-choice{gap:10px}.demo-finder-dialog .demo-expert-number{display:inline-grid;place-items:center;flex:0 0 28px;width:28px;height:28px;background:#e2ebef;border:1px solid #c8d8df;color:#244c5d;border-radius:5px;font:750 13px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums}.demo-finder-dialog .demo-expert-label{font:700 17px/1.4 system-ui,sans-serif;color:#183748;margin:22px 0 13px}

.demo-industry-dialog a.demo-catalogue-all{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:48px;margin:0 0 20px;padding:12px 16px;border:1px solid #205655;border-radius:7px;background:#205655;color:white;text-decoration:none;text-align:center;font:650 15px/1.4 system-ui,sans-serif}.demo-industry-dialog a.demo-catalogue-all:hover,.demo-industry-dialog a.demo-catalogue-all:focus-visible{background:#153f3f;color:white;outline:2px solid #729b93;outline-offset:2px}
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
export function installChallengeFinder(trigger,lang,groups,{expert=false,fullHref=""}={}){
 if(!trigger||!groups.length)return;const w=(es,ca,en)=>word(lang,es,ca,en);if(trigger.classList.contains("demo-find")){trigger.textContent=w("Encuentra tu reto","Troba el teu repte","Find your challenge");trigger.setAttribute("aria-haspopup","dialog");}trigger.addEventListener("click",ev=>{ev.preventDefault();const title=expert?w("Explora la solución completa","Explora la solució completa","Explore the full solution"):w("¿Qué es lo que más te preocupa?","Què és el que més et preocupa?","What concerns you most?"),{d,body}=dialog(lang,"SC-ANALYTICS · "+w("TU RETO","EL TEU REPTE","YOUR CHALLENGE"),title);d.classList.add("demo-finder-dialog");
 function categories(){body.replaceChildren(element("h2","",title),element("p","",w("Selecciona una categoría.","Tria una categoria.","Choose a category.")));const list=element("div","demo-choice-list");groups.forEach(g=>{const a=choice(g.label);a.onclick=()=>cases(g);list.append(a);});body.append(list);}
 function cases(g){const back=element("button","demo-dialog-back",w("Cambiar categoría","Canviar categoria","Change category"));back.type="button";back.onclick=()=>{categories();body.querySelector("button.demo-choice")?.focus();};body.replaceChildren(element("h2","",g.label),element("p","",w("Selecciona el reto que quieres explorar.","Tria el repte que vols explorar.","Choose the challenge to explore.")));const list=element("div","demo-choice-list cases");g.cases.forEach(c=>list.append(choice(c.label,c.href)));body.append(list,back);list.querySelector("a")?.focus();}
 if(expert&&fullHref){body.replaceChildren(element("h2","",w("¿Por dónde empezamos?","Per on comencem?","Where shall we start?")));const full=choice(w("Explorar la solución completa","Explorar la solució completa","Explore the full solution"),fullHref);full.classList.add("demo-expert-full");body.append(full,element("p","demo-expert-label",w("O elige una solución concreta","O tria una solució concreta","Or choose a specific solution")));const list=element("div","demo-choice-list");groups.flatMap(g=>g.cases).forEach((c,i)=>{const a=choice(c.label,c.href);const num=element("span","demo-expert-number",String(i+1).padStart(2,"0"));num.setAttribute("aria-hidden","true");a.prepend(num);list.append(a);});body.append(list);d.classList.add("demo-expert-menu");}else categories();d.showModal();});}

export const industries=[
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
export const iconPaths=["<rect x=\"5\" y=\"13\" width=\"23\" height=\"20\" rx=\"3\"/><path d=\"M28 21h8l7 8v4H28\"/><circle cx=\"14\" cy=\"35\" r=\"4\"/><circle cx=\"36\" cy=\"35\" r=\"4\"/>","<path d=\"M5 14 24 5l19 9v20L24 43 5 34Z\"/><path d=\"m5 14 19 10 19-10M24 24v19M14 10l19 10\"/>","<path d=\"M5 41V20l12-8v10l13-10v10h13v19Z\"/><path d=\"M34 22V6h6v16M12 29h5v5h-5zm11 0h5v5h-5zm11 0h5v5h-5z\"/>","<path d=\"M12 6h10v6l4 5v22a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3V17l4-5Z\"/><path d=\"M8 23h18v12H8M32 15h11l-2 26h-7zm-1 0h13M38 15l2-9\"/>","<path d=\"M17 6h14M20 6v14L8 37a3 3 0 0 0 3 5h26a3 3 0 0 0 3-5L28 20V6M14 30h20\"/><circle cx=\"21\" cy=\"35\" r=\"1.5\"/><circle cx=\"28\" cy=\"38\" r=\"1\"/>","<circle cx=\"24\" cy=\"24\" r=\"13\"/><circle cx=\"24\" cy=\"24\" r=\"8\"/><path d=\"M5 7v12m-3-12v7h6V7M5 19v22M43 7v34m0-34c-5 5-6 13 0 17\"/>","<path d=\"M7 40V7h34v33M4 40h40M18 40V28h12v12\"/><path d=\"M13 13h6v5h-6zm16 0h6v5h-6zM13 23h6m10 0h6\"/><path d=\"M21 9h6\"/>","<path d=\"M9 16h30l4 26H5Z\"/><path d=\"M17 18v-6a7 7 0 0 1 14 0v6\"/><path d=\"M16 32h16\"/>","<rect x=\"5\" y=\"10\" width=\"38\" height=\"32\" rx=\"5\"/><path d=\"M18 10V6h12v4M21 16h6v7h7v6h-7v7h-6v-7h-7v-6h7Z\"/>","<path d=\"M6 42h36M14 42V6h4v36M6 13h36L18 6M7 13l11 10 10-10M34 13v16m-3 0h6v5h-6z\"/>","<path d=\"M5 22 24 6l19 16M10 20v22h28V20M19 42V29h10v13\"/><path d=\"M14 24h4m12 0h4\"/>","<path d=\"M5 16 24 6l19 10v4H5ZM4 44h40M7 40h34M10 36h28M13 20v16m11-16v16m11-16v16\"/>","<rect x=\"6\" y=\"15\" width=\"36\" height=\"27\" rx=\"4\"/><path d=\"M18 15v-6h12v6M6 27h36M21 27v5h6v-5\"/>","<path d=\"m9 39 17-17a11 11 0 0 1 14-14l-7 7 4 4 7-7a11 11 0 0 1-14 14L13 43Z\"/><circle cx=\"13\" cy=\"39\" r=\"1\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"29\" rx=\"4\"/><path d=\"M17 42h14M24 36v6M17 15l-6 6 6 6m14-12 6 6-6 6m-4-14-6 16\"/>","<path d=\"m4 18 20-11 20 11-20 11Z\"/><path d=\"M12 23v12c8 7 16 7 24 0V23m8-5v16\"/>","<path d=\"m27 4-17 25h13l-2 15 17-26H25Z\"/>","<path d=\"M6 12h36v9a6 6 0 0 0 0 12v9H6v-9a6 6 0 0 0 0-12Z\"/><path d=\"M27 15v5m0 5v5m0 5v4M13 27h8\"/>"];
export const tones=["#537d8c","#7386a3","#9a7256","#718a56","#6a80a6","#b07871","#b19162","#987caf","#5d8991","#9d815e","#719384","#637eaa","#8176aa","#7b967e","#687db3","#a18065","#558e8a","#a67b96"];

const industryPickerBindings=new WeakSet();
const sectorRoot=()=>new URL("./",import.meta.url);
export async function publishedIndustries(){
 try{const response=await fetch(new URL("releases.json",sectorRoot()),{cache:"no-store"});if(!response.ok)return new Set();const data=await response.json();return new Set(Array.isArray(data.publicSectors)?data.publicSectors:[]);}catch{return new Set();}
}
function catalogueLink(lang,tab){
 const label=tab==="industries"?word(lang,"Ver todas las industrias","Veure totes les indústries","View all industries"):word(lang,"Ver todos los servicios","Veure tots els serveis","View all services");
 const a=element("a","demo-catalogue-all",label),u=new URL("./",sectorRoot());
 u.searchParams.set("tab",tab);u.searchParams.set("lang",lang);
 for(const k of ["utm_source","utm_medium","utm_campaign","utm_content"]){const v=new URL(location.href).searchParams.get(k);if(v)u.searchParams.set(k,v);}
 a.href=u.href;return a;
}
export function openIndustryPicker(lang,allowed=null,current=""){
 const w=(es,ca,en)=>word(lang,es,ca,en),title=w("Elige tu industria","Tria la teva indústria","Choose your industry");
 const {d,body}=dialog(lang,"SC-ANALYTICS",title);d.classList.add("demo-industry-dialog");
 const h=element("h2","demo-industry-heading",title);h.tabIndex=-1;
 body.append(h,element("p","demo-industry-intro",w("Selecciona el sector que quieres explorar.","Selecciona el sector que vols explorar.","Select the industry you want to explore.")));
 body.append(catalogueLink(lang,"industries"));
 const grid=element("div","demo-industry-grid"),index=({es:1,ca:2,en:3})[lang]||1;
 for(let i=0;i<industries.length;i++){
  const item=industries[i],code=item[0],available=allowed===null||allowed.has(code);
  const a=element(available?"a":"div","demo-industry-tile");a.dataset.sector=code;
  if(available){const u=new URL(code.toLowerCase()+"/overview/",sectorRoot());u.searchParams.set("lang",lang);for(const k of ["utm_source","utm_medium","utm_campaign","utm_content"]){const v=new URL(location.href).searchParams.get(k);if(v)u.searchParams.set(k,v);}a.href=u.href;}
  else{a.classList.add("is-locked");a.setAttribute("aria-disabled","true");}
  if(code===current){a.classList.add("is-current");if(available)a.setAttribute("aria-current","page");}
  const icon=element("span","demo-industry-icon");icon.setAttribute("aria-hidden","true");icon.style.color=tones[i];icon.style.background=tones[i]+"24";
  icon.innerHTML='<svg width="29" height="29" viewBox="0 0 48 48" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[i]+'</svg>';
  const copy=element("span","demo-industry-name");copy.append(element("strong","",item[index]));
  if(!available)copy.append(element("small","",w("Próximamente","Properament","Coming soon")));
  a.append(icon,copy);grid.append(a);
 }
 body.append(grid);d.showModal();h.focus({preventScroll:true});
}
export function installIndustryPicker(trigger,{enabled=()=>true,allowed=()=>null,current=()=>""}={}){
 if(!trigger||industryPickerBindings.has(trigger))return;industryPickerBindings.add(trigger);trigger.setAttribute("aria-haspopup","dialog");
 trigger.addEventListener("click",async ev=>{if(!enabled()||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();const lang=document.documentElement.lang||"es";const value=allowed();const sectors=value&&typeof value.then==="function"?await value:value;openIndustryPicker(lang,sectors,current());});
}

// One shared service directory for the catalogue and both navigation dialogs.
export const serviceDirectory=[{"id":"predictive-models","names":["Machine Learning","Machine Learning","Machine Learning"],"description":["Predicción, clasificación y patrones","Pronòstics, risc i classificació","Forecasts, risk and classification"],"color":"#365d91"},{"id":"optimization","names":["Optimización matemática","Optimització matemàtica","Mathematical optimisation"],"description":["Asignación, inventario y planificación","Assignació, inventari i planificació","Allocation, inventory and planning"],"color":"#37685e"},{"id":"automation-ai","names":["Automatización, RPA y agentes","Automatització, RPA i agents","Automation, RPA and agents"],"description":["Workflows, reglas y supervisión","Fluxos, regles i supervisió","Workflows, rules and review"],"color":"#387779"},{"id":"modelling-scenarios","names":["Modelización y escenarios","Modelització i escenaris","Modelling and scenarios"],"description":["Precio, inversión y rentabilidad","Preu, inversió i rendibilitat","Pricing, investment and profit"],"color":"#815572"},{"id":"simulations","names":["Simulación y riesgo","Simulació i risc","Simulation and risk"],"description":["Incertidumbre y contingencias","Incertesa i contingències","Uncertainty and contingencies"],"color":"#695789"},{"id":"bi-reporting","names":["Business Intelligence y estadística","Business Intelligence i estadística","Business intelligence and statistics"],"description":["Indicadores y reporting ejecutivo","Indicadors i reporting executiu","Metrics and executive reports"],"color":"#966831"},{"id":"custom-apps","names":["CRM, ERP y aplicaciones a medida","CRM, ERP i aplicacions a mida","CRM, ERP and custom applications"],"description":["CRM, aprobaciones y gestión","CRM, aprovacions i gestió","CRM, approvals and management"],"color":"#a16355"}];
export const serviceIcons=["<path d=\"M5 38V10M5 38h38M10 31l9-10 8 5 13-16\"/><circle cx=\"19\" cy=\"21\" r=\"3\"/><circle cx=\"40\" cy=\"10\" r=\"3\"/>","<path d=\"M8 36 24 8l16 28Z\"/><circle cx=\"24\" cy=\"25\" r=\"5\"/><path d=\"M24 8v12M8 36l12-8m20 8-12-8\"/>","<rect x=\"17\" y=\"5\" width=\"14\" height=\"10\" rx=\"3\"/><rect x=\"4\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><rect x=\"28\" y=\"32\" width=\"16\" height=\"11\" rx=\"3\"/><path d=\"M24 15v9H12v8m12-8h12v8\"/>","<path d=\"M7 39V9m0 30h35M12 32l10-17 10 8 10-13M12 32l10-5 10 5 10-3\"/>","<path d=\"M5 39h38M8 36c8 0 7-25 16-25s8 25 16 25\"/><path d=\"M24 11v28M13 25v14M35 25v14\"/>","<rect x=\"5\" y=\"7\" width=\"38\" height=\"34\" rx=\"3\"/><path d=\"M12 34V22h6v12m5 0V15h6v19m5 0V25h5v9M5 12h38\"/>","<rect x=\"5\" y=\"6\" width=\"38\" height=\"36\" rx=\"4\"/><path d=\"M5 16h38M17 16v26M23 23h13m-13 8h13\"/>"];
const servicePickerBindings=new WeakSet();
export async function publishedServices(){
 try{const response=await fetch(new URL("releases.json",sectorRoot()),{cache:"no-store"});if(!response.ok)return new Set();const data=await response.json();return new Set(Array.isArray(data.publicServices)?data.publicServices:[]);}catch{return new Set();}
}
export function openServicePicker(lang,allowed=null,current=""){
 const w=(es,ca,en)=>word(lang,es,ca,en),title=w("Elige tu servicio","Tria el teu servei","Choose your service");
 const {d,body}=dialog(lang,"SC-ANALYTICS",title);d.classList.add("demo-industry-dialog","demo-service-dialog");
 const h=element("h2","demo-industry-heading",title);h.tabIndex=-1;
 body.append(h,element("p","demo-industry-intro",w("Selecciona el servicio que quieres explorar.","Selecciona el servei que vols explorar.","Select the service you want to explore.")));
 body.append(catalogueLink(lang,"services"));
 const grid=element("div","demo-industry-grid"),index=({es:0,ca:1,en:2})[lang]??0;
 serviceDirectory.forEach((item,i)=>{
 const available=allowed===null||allowed.has(item.id),a=element(available?"a":"div","demo-industry-tile");a.dataset.service=item.id;
 if(available){const u=new URL("services/",sectorRoot());u.searchParams.set("service",item.id);u.searchParams.set("lang",lang);for(const k of ["utm_source","utm_medium","utm_campaign","utm_content"]){const v=new URL(location.href).searchParams.get(k);if(v)u.searchParams.set(k,v);}a.href=u.href;}else{a.classList.add("is-locked");a.setAttribute("aria-disabled","true");}
 if(item.id===current){a.classList.add("is-current");if(available)a.setAttribute("aria-current","page");}
 const icon=element("span","demo-industry-icon");icon.setAttribute("aria-hidden","true");icon.style.color=item.color;icon.style.background=item.color+"24";icon.innerHTML='<svg width="29" height="29" viewBox="0 0 48 48" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+serviceIcons[i]+'</svg>';
 const copy=element("span","demo-industry-name");copy.append(element("strong","",item.names[index]));if(!available)copy.append(element("small","",w("Próximamente","Properament","Coming soon")));
 a.append(icon,copy);grid.append(a);
 });body.append(grid);d.showModal();h.focus({preventScroll:true});
}
export function installServicePicker(trigger,{enabled=()=>true,allowed=()=>null,current=()=>""}={}){
 if(!trigger||servicePickerBindings.has(trigger))return;servicePickerBindings.add(trigger);trigger.setAttribute("aria-haspopup","dialog");
 trigger.addEventListener("click",async ev=>{if(!enabled()||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey||ev.button!==0)return;ev.preventDefault();const lang=document.documentElement.lang||"es";const value=allowed();const services=value&&typeof value.then==="function"?await value:value;openServicePicker(lang,services,current());});
}
export function installCatalogueButtons(nav,{lang="es",industryAllowed=()=>null,serviceAllowed=()=>null,currentIndustry=()=>"",currentService=()=>""}={}){
 if(!nav)return;const w=(es,ca,en)=>word(lang,es,ca,en);
 let industry=nav.querySelector("[data-industry-picker]")||nav.querySelector("#catalogue-home");if(!industry){industry=element("a","demo-nav-button");nav.prepend(industry);}
 industry.removeAttribute("data-i18n");industry.dataset.industryPicker="true";industry.textContent=w("Industrias","Indústries","Industries");industry.classList.add("demo-nav-button");
 const root=new URL("./",sectorRoot());root.searchParams.set("tab","industries");root.searchParams.set("lang",lang);industry.href=root.href;
 let service=nav.querySelector("[data-service-picker]");if(!service){service=element("a","demo-nav-button");}if(industry.nextElementSibling!==service)industry.after(service);service.dataset.servicePicker="true";service.textContent=w("Servicios","Serveis","Services");service.classList.add("demo-nav-button");root.searchParams.set("tab","services");service.href=root.href;
 installIndustryPicker(industry,{allowed:industryAllowed,current:currentIndustry});installServicePicker(service,{allowed:serviceAllowed,current:currentService});
}
