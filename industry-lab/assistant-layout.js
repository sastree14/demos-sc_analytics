// Stable fixed assistant: its position depends only on the global header, role band and final CTA.
export function assistantGeometry(headerBottom,roleBottom,closingTop,viewportHeight,panelHeight){
 const base=Math.max(12,headerBottom+14);
 const top=Math.max(base,roleBottom+14);
 const bottom=Math.min(viewportHeight-14,closingTop-14);
 const scale=Math.max(0,Math.min(1,(bottom-top)/Math.max(1,panelHeight)));
 const opacity=Math.max(0,Math.min(1,scale*3));
 return {top,scale,opacity};
}
export function placeAssistant({dock,launch,header,roles,closing,desktop}){
 if(!dock||!header||!roles||!closing)return;
 const h=header.getBoundingClientRect(),r=roles.getBoundingClientRect(),c=closing.getBoundingClientRect();
 const vh=window.innerHeight,base=Math.max(12,h.bottom+14);
 const panelHeight=desktop?Math.max(1,vh-base-14):Math.min(680,vh*.74);
 const g=assistantGeometry(h.bottom,r.bottom,c.top,vh,panelHeight);
 const scale=desktop?g.scale:Math.max(0,Math.min(1,(c.top-base-14)/Math.max(1,Math.min(panelHeight,vh-base-14))));
 const opacity=desktop?g.opacity:Math.min(1,scale*3);
 dock.style.setProperty("--assistant-y",Math.max(0,g.top-base)+"px");
 dock.style.setProperty("--assistant-scale",String(scale));
 dock.style.setProperty("--assistant-opacity",String(opacity));
 dock.classList.toggle("assistant-vanished",scale<=.01);
 dock.inert=scale<=.01;
 if(launch){const gone=c.top<=base+14;launch.classList.toggle("assistant-vanished",gone);launch.inert=gone;}
}
