// Progressive disclosure for decision summaries; full original wording stays accessible.
export function bullets(text){return String(text??"").split(/(?<=[.!?;])\s+(?=[A-ZÀ-Ü¿¡])|;\s+/u).map(x=>x.trim()).filter(Boolean);}
export function shortText(text,max=145){const s=String(text??"").trim();if(s.length<=max)return s;const cut=s.lastIndexOf(" ",max);return s.slice(0,cut>max*.6?cut:max).replace(/[,:;.]$/,"")+"…";}
export function compactList(text,escape,max=145){return '<ul class="exec-bullets">'+bullets(text).slice(0,3).map(x=>'<li>'+escape(shortText(x,max))+'</li>').join("")+'</ul>';}
export function disclosure(label,html){return '<details class="exec-more"><summary>'+label+'</summary><div>'+html+'</div></details>';}
