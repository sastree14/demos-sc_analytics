// Builds the locked public catalogue from the same commit as the commercial demos.
// No demo engines or individual sector/service routes are copied. This is intentionally
// the zero-release build. To publish a case, package the current commercial source and
// its dependencies for that release, and validate access restrictions before deployment.
import {mkdir,readFile,writeFile,rm} from "node:fs/promises";
import {join,dirname,resolve} from "node:path";
const out=resolve(process.argv[2]||"public-catalog-build");
if(out===process.cwd()||!out.endsWith("public-catalog-build"))throw Error("Output directory must be named public-catalog-build");
const files=["index.html","industry-lab/app.css","industry-lab/app.js","industry-lab/commercial-navigation.js","industry-lab/demo-analytics.js","industry-lab/editorial-layout.js","industry-lab/executive-index.css","industry-lab/index.html","industry-lab/language.css","industry-lab/language.js","industry-lab/sector-copy.js"];
const put=async(path,data)=>{await mkdir(dirname(join(out,path)),{recursive:true});await writeFile(join(out,path),data,"utf8")};
await rm(out,{recursive:true,force:true});
for(const path of files){let data=await readFile(path,"utf8");if(path==="industry-lab/index.html")data=data.replace("<body>",'<body data-audience="public">').replace(/<article class="industry-card"[\s\S]*?<\/article>/g,"").replaceAll("Acceso comercial · Experiencias completas.","");await put(path,data)}
await put("industry-lab/releases.json",JSON.stringify({publicSectors:[],publicServices:[],mode:"public",version:4}));
await put("industry-lab/services/index.html",`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Servicios · SC-Analytics</title><script>const q=new URLSearchParams(location.search);const u=new URL("../",location.href);u.searchParams.set("tab","services");if(["es","ca","en"].includes(q.get("lang")))u.searchParams.set("lang",q.get("lang"));location.replace(u.href);</script><a href="../?tab=services">Ver servicios</a></html>`);
await put("vercel.json",JSON.stringify({cleanUrls:true,trailingSlash:true,headers:[{source:"/(.*)",headers:[{key:"X-Robots-Tag",value:"noindex,nofollow"},{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"}]},{source:"/industry-lab/releases.json",headers:[{key:"Cache-Control",value:"no-store"}]}]}));
console.log("Locked catalogue generated:",out);
