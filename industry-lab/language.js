// Explicit first-visit language choice, shared across catalogue and demo pages.
const supported=["es","ca","en"];
function read(key){try{return sessionStorage.getItem(key)}catch{return null}}
export function preferredLanguage(initial="es"){
 const requested=new URLSearchParams(location.search).get("lang"),stored=read("scLabLocale");
 return supported.includes(requested)?requested:supported.includes(stored)?stored:supported.includes(initial)?initial:"es";
}
export function syncLanguage(code){if(!supported.includes(code))return;installLocaleLinks();try{sessionStorage.setItem("scLabLocale",code);sessionStorage.setItem("scIndustryLanguage",code)}catch{}}
export function rememberLanguage(code){if(!supported.includes(code))return;syncLanguage(code);try{sessionStorage.setItem("scDemoLanguageConfirmed","1")}catch{}}
export function chooseLanguage(initial,onChoose,{force=false}={}){
 const current=preferredLanguage(initial);
 if(!force&&(read("scDemoLanguageConfirmed")==="1"||supported.includes(new URLSearchParams(location.search).get("lang")))){rememberLanguage(current);onChoose(current);return;}
 if(document.querySelector(".language-entry"))return;
 if(!document.querySelector('link[data-demo-language]')){const link=document.createElement("link");link.rel="stylesheet";link.href=new URL("./language.css",import.meta.url).href;link.dataset.demoLanguage="true";document.head.append(link);}
 const dialog=document.createElement("dialog");dialog.className="language-entry";dialog.setAttribute("aria-labelledby","entry-heading");
 dialog.innerHTML='<form method="dialog"><p class="language-brand">SC-ANALYTICS</p><h2 id="entry-heading">Elige tu idioma<br>Tria la teva llengua<br>Choose your language</h2><div class="language-options"></div></form>';
 document.body.append(dialog);
 for(const [code,label] of [["es","Español"],["ca","Català"],["en","English"]]){
  const button=document.createElement("button");button.value=code;button.lang=code;button.textContent=label;button.autofocus=code===current;dialog.querySelector(".language-options").append(button);
 }
 function finish(code){rememberLanguage(code);dialog.close();dialog.remove();onChoose(code);}
 dialog.querySelector("form").addEventListener("submit",event=>{event.preventDefault();finish(event.submitter?.value||current);});
 dialog.addEventListener("cancel",event=>{event.preventDefault();});
 dialog.showModal();
}
export function choosePageLanguage(initial){chooseLanguage(initial,code=>{if(code===initial)return;const u=new URL(location.href);u.searchParams.set("lang",code);location.replace(u.href);});}

// Carry the selected locale across internal demo navigation, including legacy workbenches.
const localeDocs=new WeakSet();
const demoPath=/^\/(?:industry-lab(?:\/|$)|predictive-models(?:\/|$)|optimization(?:\/|$)|automation-ai(?:\/|$)|modelling-scenarios(?:\/|$)|simulations(?:\/|$)|bi-reporting(?:\/|$)|custom-apps(?:\/|$))/;
export function installLocaleLinks(){if(localeDocs.has(document))return;localeDocs.add(document);document.addEventListener("click",ev=>{const a=ev.target.closest?.("a[href]");if(!a||a.hasAttribute("download")||a.closest(".j-langs,.demo-lang-group,.dc-lang,.language-switch,.lang-switch,[data-lang],[data-locale]"))return;const raw=a.getAttribute("href");if(!raw||raw.startsWith("#"))return;let u;try{u=new URL(raw,location.href)}catch{return}if(u.origin!==location.origin||!demoPath.test(u.pathname))return;const code=supported.includes(document.documentElement.lang)?document.documentElement.lang:preferredLanguage();u.searchParams.set("lang",code);a.href=u.href;rememberLanguage(code);},true);}
