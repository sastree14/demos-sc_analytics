// Fixed width and typography. Only the available panel height changes.
export function assistantGeometry({headerBottom,roleBottom,closingTop,viewportHeight,documentHeight,closingDocumentTop,desktop,mobileSmall=false}){
 const gap=desktop?14:mobileSmall?8:12;
 const base=Math.max(gap,headerBottom+gap);
 const fullHeight=desktop?Math.max(0,viewportHeight-base-gap):Math.max(0,Math.min(mobileSmall?680:700,viewportHeight*(mobileSmall?.74:1)-2*gap,viewportHeight-base-gap));
 const top=desktop?Math.max(base,roleBottom+gap):Math.max(base,viewportHeight-gap-fullHeight);
 const normalHeight=Math.max(0,Math.min(fullHeight,viewportHeight-gap-top));
 const finalTop=Math.max(top+gap,viewportHeight-Math.max(0,documentHeight-closingDocumentTop)+gap);
 const progress=Math.max(0,Math.min(1,(viewportHeight-closingTop)/Math.max(1,viewportHeight-finalTop)));
 const available=Math.max(0,closingTop-gap-top);
 const height=Math.max(0,Math.min(normalHeight,available,fullHeight*(1-progress)));
 return {top,height,fullHeight,progress,compact:height<185,headerOnly:height<100,hidden:height<2};
}
export function placeAssistant({dock,launch,header,roles,closing,desktop}){
 if(!dock||!header||!roles||!closing)return;
 if(document.body.dataset.deepCommercial){dock.style.setProperty("--assistant-top","24px");dock.style.setProperty("--assistant-height",Math.max(200,window.innerHeight-42)+"px");dock.classList.remove("assistant-compact","assistant-header-only","assistant-vanished");dock.inert=false;dock.querySelectorAll("form,.agent-body,.sx-agent-body").forEach(n=>n.inert=false);if(launch){launch.classList.remove("assistant-vanished");launch.inert=false;}return;}
 const h=header.getBoundingClientRect(),r=roles.getBoundingClientRect(),c=closing.getBoundingClientRect();
 const g=assistantGeometry({headerBottom:h.bottom,roleBottom:r.bottom,closingTop:c.top,viewportHeight:window.innerHeight,documentHeight:document.documentElement.scrollHeight,closingDocumentTop:c.top+window.scrollY,desktop,mobileSmall:window.innerWidth<=600});
 dock.style.setProperty("--assistant-top",Math.round(g.top)+"px");
 dock.style.setProperty("--assistant-height",Math.round(g.height)+"px");
 dock.classList.toggle("assistant-compact",g.compact);dock.classList.toggle("assistant-header-only",g.headerOnly);
 dock.classList.toggle("assistant-vanished",g.hidden);dock.inert=g.hidden;
 const form=dock.querySelector("form"),body=dock.querySelector(".agent-body,.sx-agent-body");
 if(form)form.inert=g.compact;if(body)body.inert=g.headerOnly;
 if(launch){const gone=!document.body.dataset.deepCommercial&&g.progress>=.995;launch.classList.toggle("assistant-vanished",gone);launch.inert=gone;}
}
