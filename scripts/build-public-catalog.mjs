// Public publication package. The commercial tree is the canonical source.
// Never deploy the repository root to the public project.
import {mkdir,readFile,writeFile,rm,readdir,rename,mkdtemp} from "node:fs/promises";
import {join,dirname,resolve,basename,relative} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const output=resolve(process.argv[2]||join(root,"public-catalog-build"));
const manifest=resolve(process.argv[3]||join(root,"public-releases.json"));
if(output===root||basename(output)!=="public-catalog-build")throw Error("Output directory must be named public-catalog-build");
const sectorIds=Array.from({length:18},(_,i)=>"SC"+String(i+1).padStart(2,"0"));
const serviceIds=["predictive-models","optimization","automation-ai","modelling-scenarios","simulations","bi-reporting","custom-apps"];
const raw=JSON.parse(await readFile(manifest,"utf8"));
function validate(values,allowed,name){
 if(!Array.isArray(values)||values.some(v=>!allowed.includes(v))||new Set(values).size!==values.length)throw Error("Invalid "+name+" (unknown or duplicate identifier)");
 return allowed.filter(v=>values.includes(v));
}
const publicSectors=validate(raw.publicSectors,sectorIds,"publicSectors");
const publicServices=validate(raw.publicServices,serviceIds,"publicServices");
const files=new Set(["index.html","industry-lab/app.css","industry-lab/app.js","industry-lab/commercial-navigation.js","industry-lab/demo-analytics.js","industry-lab/editorial-layout.js","industry-lab/executive-index.css","industry-lab/index.html","industry-lab/language.css","industry-lab/language.js","industry-lab/sector-copy.js"]);
const published=publicSectors.length+publicServices.length>0;
const asset=/\.(?:js|mjs|css|json|svg|png|jpe?g|webp|gif|woff2?|ico)$/i;
const isAsset=p=>asset.test(p)&&!/\.(?:test|spec)\.[cm]?js$/i.test(p)&&!/(?:^|\/)(?:tests?|node_modules|\.git)(?:\/|$)/.test(p)&&!p.endsWith("/releases.json");
async function collect(dir,recursive,html){
 for(const entry of await readdir(join(root,dir),{withFileTypes:true})){
  const p=dir+"/"+entry.name;
  if(entry.isSymbolicLink())throw Error("Unexpected symlink in source: "+p);
  if(entry.isDirectory()){if(recursive)await collect(p,true,html);continue;}
  if(isAsset(p)||(html&&p.endsWith(".html")))files.add(p);
 }
}
if(published){
 // Shared JS/CSS are required by the original, unmodified commercial rendering.
 // No HTML page from an unpublished sector/service is ever copied.
 await collect("industry-lab",false,false);
 await collect("shared",true,false);
 for(const id of publicSectors)await collect("industry-lab/"+id.toLowerCase(),true,true);
 for(const id of publicServices)await collect(id,true,true);
 // Common engines and styles are also imported across service boundaries.
 // Include assets only, never the locked service HTML entrypoints.
 await collect("predictive-models",true,false);
 await collect("optimization",true,false);
}
const releases={publicSectors,publicServices,mode:"public",version:5};
const config=JSON.stringify(releases);
const replaceExact=(s,from,to,path)=>{
 if(s.split(from).length!==2)throw Error("Release safety patch no longer matches "+path);
 return s.replace(from,to);
};
const catalogRedirect='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Servicios · SC-Analytics</title><script>const q=new URLSearchParams(location.search);const u=new URL("../",location.href);u.searchParams.set("tab","services");for(const k of ["lang","utm_source","utm_medium","utm_campaign","utm_content"])if(q.has(k))u.searchParams.set(k,q.get(k));location.replace(u.href);</script><a href="../?tab=services">Ver servicios</a></html>';
await mkdir(dirname(output),{recursive:true});
const stage=await mkdtemp(join(dirname(output),".sc-public-stage-"));
const put=async(path,data)=>{await mkdir(dirname(join(stage,path)),{recursive:true});await writeFile(join(stage,path),data);};
try{
 for(const path of files){
  let data=await readFile(join(root,path));
  if(path==="industry-lab/index.html"){
   data=replaceExact(data.toString("utf8"),"<body>",'<body data-audience="public">',path).replace(/<article class="industry-card"[\s\S]*?<\/article>/g,"").replaceAll("Acceso comercial · Experiencias completas.","");
  }
  if(path==="industry-lab/commercial-navigation.js"){
   // Apply the release allowlist centrally, including all deep pages and any
   // caller that previously used null (the unrestricted commercial default).
   data=replaceExact(data.toString("utf8"),'export function openIndustryPicker(lang,allowed=null,current=""){','export function openIndustryPicker(lang,allowed=null,current=""){\n const published=new Set('+JSON.stringify(publicSectors)+');allowed=allowed===null?published:new Set([...allowed].filter(x=>published.has(x)));',path);
  }
  if(path==="shared/experience.js"){
   // The legacy service studio also has a cross-family navigation bar.
   data=replaceExact(data.toString("utf8"),"for(const [id,name] of links){","for(const [id,name] of links.filter(([id])=>"+JSON.stringify(publicServices)+".includes(id))){",path);
  }
  if(path==="predictive-models/index.html"&&!publicServices.includes("optimization")){
   data=data.toString("utf8").replace(/href="\.\.\/optimization\/"/g,'href="../industry-lab/?tab=services"');
  }
  if(path==="industry-lab/experience.js"){
   // Generic shared engine must use the physical sector page, never the URL's
   // sector/industry parameter (e.g. /sc02/?sector=SC05).
   data=replaceExact(data.toString("utf8"),'const requested=(query.get("sector")||query.get("industry")||document.body.dataset.initialSector||"SC01").toUpperCase();','const requested=(document.body.dataset.initialSector||"").toUpperCase();\nif(!'+JSON.stringify(publicSectors)+'.includes(requested))throw Error("Unpublished sector");',path);
  }
  await put(path,data);
 }
 await put("industry-lab/releases.json",config);
 if(publicServices.length){
  // Keep the full commercial UI: do NOT mark its body data-audience=public,
  // since that older presentation flag strips out the specialised solution.
  const path="industry-lab/services/index.html";
  const source=await readFile(join(root,path),"utf8");
  await put(path,replaceExact(source,'src="../../shared/service-journey.js"','src="./public-service-entry.js"',path));
  // Validate exactly one service parameter. Missing, unknown and unpublished
  // service requests go to the public catalogue; never use getService fallback.
  await put("industry-lab/services/public-service-entry.js",
   'const q=new URLSearchParams(location.search);const ids=q.getAll("service");const allowed='+JSON.stringify(publicServices)+';if(ids.length===1&&allowed.includes(ids[0])){await import("../../shared/service-journey.js");}else{const u=new URL("../",location.href);u.searchParams.set("tab","services");for(const k of ["lang","utm_source","utm_medium","utm_campaign","utm_content"])if(q.has(k))u.searchParams.set(k,q.get(k));location.replace(u.href);}');
 }else await put("industry-lab/services/index.html",catalogRedirect);
 // Generic experience.html and shared/service-experience.html are intentionally
 // absent: those legacy entrypoints accepted arbitrary selection queries.
 await put("vercel.json",JSON.stringify({cleanUrls:true,trailingSlash:true,headers:[{source:"/(.*)",headers:[{key:"X-Robots-Tag",value:"noindex,nofollow"},{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"}]},{source:"/industry-lab/releases.json",headers:[{key:"Cache-Control",value:"no-store"}]}]},null,2));
 // Verify the output includes exactly the permitted sector/service HTML routes.
 for(const id of publicSectors)for(const route of ["index.html","overview/index.html","try/index.html"]){if(!files.has("industry-lab/"+id.toLowerCase()+"/"+route))throw Error("Missing required layer "+id+"/"+route);}
 for(const id of publicServices)if(!files.has(id+"/index.html"))throw Error("Missing service deep route "+id);
 // Validate static ES-module imports and source-declared local stylesheet/script dependencies.
 // Fail closed rather than shipping a partial commercial experience.
 for(const path of files){
  if(!/\.(?:js|mjs|html|css)$/.test(path))continue;
  const s=await readFile(join(stage,path),"utf8");
  const refs=[];
  if(/\.[cm]?js$/.test(path))for(const m of s.matchAll(/(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)["'](\.{1,2}\/[^"'\n]+)["']/g))refs.push(m[1]);
  if(path.endsWith(".html"))for(const m of s.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)=["'](\.{1,2}\/[^"'<>]+)["']/gi))refs.push(m[1]);
  if(path.endsWith(".css"))for(const m of s.matchAll(/(?:@import\s*|url\(\s*)["'](\.{1,2}\/[^"'\n]+)["']/g))refs.push(m[1]);
  for(const ref of refs){
   const dep=relative(stage,resolve(stage,dirname(path),ref.split(/[?#]/)[0])).replaceAll("\\","/");
   if(!files.has(dep)&&dep!=="industry-lab/releases.json")throw Error("Missing dependency "+dep+" imported by "+path);
  }
 }
 await rm(output,{recursive:true,force:true});await rename(stage,output);
 console.log("Public catalogue built from commercial source:",config,files.size,"source files");
}catch(e){await rm(stage,{recursive:true,force:true});throw e;}
