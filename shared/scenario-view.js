// Shared data-driven visualisation; compare the same metric and unit.
const w=(l,es,ca,en)=>({es,ca,en})[l]||es;
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=String(text);return e;};
const nf=(l,v)=>new Intl.NumberFormat(l==="en"?"en-IE":l==="ca"?"ca-ES":"es-ES",{maximumFractionDigits:2}).format(v);
export function drawScenarioSeries(host,rows,{lang="es",type="bars",title="",format=v=>nf(lang,v)}={}){
 const data=rows.filter(x=>Number.isFinite(x.value));host.replaceChildren();
 if(title)host.append(node("h4","sv-chart-title",title));
 if(!data.length){host.append(node("p","sv-empty",w(lang,"No hay datos numéricos para esta selección.","No hi ha dades numèriques per a aquesta selecció.","No numeric data for this selection.")));return;}
 if(type==="table"){const t=node("table","sv-table"),body=node("tbody");for(const r of data){const tr=node("tr");tr.append(node("th","",r.label),node("td","",r.display??format(r.value)));tr.firstChild.scope="row";body.append(tr);}t.append(body);host.append(t);return;}
 const shown=data.slice(0,60),min=Math.min(0,...shown.map(x=>x.value)),max=Math.max(0,...shown.map(x=>x.value)),span=max-min||1,zero=100*(0-min)/span;
 if(type==="line"&&shown.length>1){
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 760 250");svg.setAttribute("role","img");svg.setAttribute("aria-label",title||w(lang,"Gráfico de líneas","Gràfic de línies","Line chart"));const make=(tag,attrs,text)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e;};
  const W=760,H=250,L=105,R=22,T=18,B=42,y=v=>T+(max-v)/span*(H-T-B),x=i=>L+i*(W-L-R)/(shown.length-1);
  for(let i=0;i<5;i++){const v=min+(max-min)*i/4;svg.append(make("line",{x1:L,x2:W-R,y1:y(v),y2:y(v),stroke:"#dbe4e6"}),make("text",{x:L-8,y:y(v)+4,"text-anchor":"end","font-size":"12",fill:"currentColor"},format(v)));}
  svg.append(make("polyline",{points:shown.map((r,i)=>x(i)+","+y(r.value)).join(" "),fill:"none",stroke:"#236b70","stroke-width":"3","stroke-linejoin":"round"}));
  for(let i=0;i<shown.length;i++){const r=shown[i],p=make("circle",{cx:x(i),cy:y(r.value),r:4,fill:"#236b70"});p.append(make("title",{},r.label+": "+(r.display??format(r.value))));svg.append(p);if(i===0||i===shown.length-1||i%Math.ceil(shown.length/5)===0)svg.append(make("text",{x:x(i),y:H-11,"text-anchor":i===0?"start":i===shown.length-1?"end":"middle","font-size":"12",fill:"currentColor"},String(r.label).slice(0,16)));}
  const wrap=node("div","sv-line");wrap.append(svg);host.append(wrap);
 }else{
  const chart=node("div","sv-bars");for(const r of shown){const row=node("div","sv-row"),label=node("span","sv-label",r.label),track=node("div","sv-track"),axis=node("i","sv-axis"),bar=node("b","sv-bar"+(r.value<0?" negative":""));axis.style.left=zero+"%";bar.style.left=(100*(Math.min(0,r.value)-min)/span)+"%";bar.style.width=(100*Math.abs(r.value)/span)+"%";track.append(axis,bar);row.append(label,track,node("strong","sv-number",r.display??format(r.value)));chart.append(row);}host.append(chart);
 }
 if(data.length>shown.length)host.append(node("p","sv-count",w(lang,"Primeros 60 valores de ","Primers 60 valors de ","First 60 values of ")+data.length));
}
export function parseMetricValue(raw,lang="en"){
 if(typeof raw==="number")return Number.isFinite(raw)?raw:null;const s=String(raw??"").trim().replace(/\u2212/g,"-");const m=s.match(/^([€$£]?\s*[+-]?[\d.,\s]+)\s*(?:%|€|\$|£|[a-zA-ZÀ-ÿ]+)?$/);if(!m)return null;let x=m[1].replace(/[€$£\s]/g,"");if(x.includes(",")&&x.includes(".")){if(x.lastIndexOf(",")>x.lastIndexOf("."))x=x.replace(/\./g,"").replace(",",".");else x=x.replace(/,/g,"");}else if(x.includes(",")){x=lang==="en"&&/^[-+]?\d{1,3}(,\d{3})+$/.test(x)?x.replace(/,/g,""):x.replace(",",".");}else if(lang!=="en"&&/^[-+]?\d{1,3}(\.\d{3})+$/.test(x))x=x.replace(/\./g,"");const n=Number(x);return Number.isFinite(n)?n:null;
}
export function installMetricExplorer(host,{lang="es",baseline=[],current=[],label=m=>m.label,sourceLang="en",id="service"}={}){
 if(!host)return;let panel=host.querySelector(":scope > .sv-explorer");const state=panel?{metric:panel.querySelector("select")?.value,type:panel.querySelectorAll("select")[1]?.value}:{};
 if(!panel){panel=node("section","sv-explorer");host.append(panel);}panel.replaceChildren();
 const h=node("h3","",w(lang,"Personalizar la visualización","Personalitzar la visualització","Customise the visualisation")),p=node("p","sv-help",w(lang,"Elige un indicador y compara el punto de partida con el escenario ejecutado.","Tria un indicador i compara el punt de partida amb l’escenari executat.","Choose a metric and compare the baseline with the executed scenario."));
 const eligible=current.map((m,i)=>({m,i,a:parseMetricValue(baseline.find(b=>b.label===m.label)?.value,sourceLang),b:parseMetricValue(m.value,sourceLang)})).filter(r=>r.a!==null&&r.b!==null);
 if(!eligible.length){panel.remove();return;}
 const grid=node("div","sv-selectors"),make=(name,caption,options)=>{const lab=node("label","",caption),select=node("select");select.id=id+"-"+name;for(const [v,t] of options){const op=node("option","",t);op.value=v;select.append(op);}lab.append(select);grid.append(lab);return select;},m=make("metric",w(lang,"Indicador","Indicador","Metric"),eligible.map(r=>[r.i,label(r.m)])),t=make("view",w(lang,"Representación","Representació","View"),[["bars",w(lang,"Barras","Barres","Bars")],["table",w(lang,"Tabla","Taula","Table")]]);
 if(eligible.some(r=>String(r.i)===state.metric))m.value=state.metric;if(state.type)t.value=state.type;const chart=node("div","sv-render");chart.setAttribute("aria-live","polite");panel.append(h,p,grid,chart);
 const redraw=()=>{const r=eligible.find(x=>String(x.i)===m.value)||eligible[0],base=baseline.find(x=>x.label===r.m.label);drawScenarioSeries(chart,[{label:w(lang,"Situación inicial","Situació inicial","Starting position"),value:r.a,display:base.value},{label:w(lang,"Escenario ejecutado","Escenari executat","Executed scenario"),value:r.b,display:r.m.value}],{lang,type:t.value,title:label(r.m)});};m.onchange=t.onchange=redraw;redraw();
}
