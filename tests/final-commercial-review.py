import asyncio,json,threading,functools,subprocess,re,time
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urljoin,urlencode
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
families=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {services} from './shared/service-journey-catalog.js'; console.log(JSON.stringify(services.map(s=>({id:s.id,paths:s.paths.map(c=>c.id)}))))"],cwd=ROOT,text=True))
counts={"industry":0,"service":0,"guided":0,"first_paint":0,"isolation":0,"contact":0,"catalogue":0};fail=[];examples=[]
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch()
  sem=asyncio.Semaphore(5)
  async def setup(width=1440):
   c=await b.new_context(viewport={"width":width,"height":960})
   await c.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
   p=await c.new_page();p.set_default_timeout(12000);errors=[];p.on("pageerror",lambda e:errors.append(str(e)))
   return c,p,errors
  async def nav(p,url,selector):
   await p.goto(url,wait_until="domcontentloaded")
   if await p.locator("html[data-sc-boot]").count():
    await p.wait_for_function("document.documentElement.dataset.scBoot !== 'pending'")
    assert await p.locator("html[data-sc-boot=ready]").count()==1,"boot failure"
   await p.locator(selector).first.wait_for(state="visible")
  async def overflow(p):
   return await p.evaluate("()=>document.documentElement.scrollWidth <= innerWidth+2")
  async def overflow_details(p):
   return await p.evaluate("()=>[...document.querySelectorAll('body *')].filter(e=>{let r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+3&&getComputedStyle(e).position!=='fixed'}).map(e=>[e.tagName,e.id,String(e.className).slice(0,90),Math.round(e.getBoundingClientRect().right)]).slice(0,12)")
  async def studio_locale(p,lang):
   assert await p.locator("html").get_attribute("lang")==lang
   assert await p.locator('link[rel="icon"]').first.get_attribute("href")=="https://www.sc-analytics.io/brand/logo-white.png"
   if await p.locator(".dc-studio-insight").count():
    assert await p.locator(".dc-studio-insight").is_visible()
    assert await p.locator(".dc-studio-insight p").first.evaluate("e=>parseFloat(getComputedStyle(e).fontSize)>=14")
    assert await p.locator(".dc-studio-insight p").first.evaluate("e=>getComputedStyle(e).color==='rgb(41, 75, 86)'")
   if lang in ("es","ca"):
    texts=await p.locator(".chart-header:visible,.panel-head:visible,.driver-label:visible,.driver-footnote:visible,.dc-studio-insight:visible,.dc-service-decisions>header:visible").all_text_contents()
    joined=" ".join(texts)
    for old in ["What shapes the cost estimate?","Estimated cost contribution by input feature.","Support pricing with a cost estimate","Conclusions and decisions","Risk scores across the validation sample","Observed costs versus fitted estimates","Production signal monitoring","Order volume","Automation effect"]:
     assert old not in joined,old
   return True
  async def service(f):
   async with sem:
    c,p,errors=await setup()
    try:
     for i,case in enumerate(f["paths"]):
      for lang in ["es","ca","en"]:
       width=[390,768,1024,1366,1440,1920][i%6]
       if f["id"]=="predictive-models" and case in ("churn","workforce"):width=1024 if case=="churn" else 390
       try:
        errors.clear();await p.set_viewport_size({"width":width,"height":960})
        await nav(p,base+"/industry-lab/services/?"+urlencode({"service":f["id"],"case":case,"lang":lang}),".sj-full")
        counts["guided"]+=1
        href=await p.locator(".sj-full").get_attribute("href")
        await nav(p,urljoin(base,href),".dc-case-index")
        await studio_locale(p,lang)
        assert await overflow(p),("individual overflow",await overflow_details(p))
        href=await p.locator(".dc-case-index").get_attribute("href")
        if href:
         await nav(p,urljoin(base,href),"#dc-workspace-index")
         assert await p.locator(".dc-index-link").count()==len(f["paths"])
         assert await overflow(p),("workspace overflow",await overflow_details(p))
         await studio_locale(p,lang)
        assert not errors,errors[:4]
        counts["service"]+=1
       except Exception as e:fail.append([f["id"],case,lang,width,str(e)[:600],errors[:3]])
     print("Service family",f["id"],"checked",len(f["paths"])*3,flush=True)
    finally:await c.close()
  async def industry(n):
   async with sem:
    c,p,errors=await setup()
    try:
     for i in range(1,17):
      for lang,width in [("es",390),("ca",1366),("en",1920)]:
       try:
        errors.clear();await p.set_viewport_size({"width":width,"height":960})
        await nav(p,base+f"/industry-lab/sc{n:02d}/try/?lang={lang}&case=SC{n:02d}-P{i:02d}",".j-breadcrumb-next")
        href=await p.locator(".j-breadcrumb-next").get_attribute("href")
        await nav(p,urljoin(base,href),".dc-case-index")
        assert await p.locator("html").get_attribute("lang")==lang
        assert await p.locator("html[data-sc-boot=ready]").count()==1
        assert await overflow(p),("overflow",await overflow_details(p))
        assert not errors,errors[:4];counts["industry"]+=1
       except Exception as e:fail.append(["industry",n,i,lang,width,str(e)[:400],errors[:3]])
    finally:await c.close()
    print("Industry",n,flush=True)
  async def first_paint():
   for path in ["/predictive-models/?case=cost&lang=es&from=service-journey","/industry-lab/sc02/?case=SC02-P03&lang=es&view=single&from=SC02-P03"]:
    c=await b.new_context(viewport={"width":1366,"height":960});p=await c.new_page()
    async def route(r):
     if not r.request.url.startswith(base):return await r.abort()
     if re.search(r"/(?:deep-commercial\.css|studio\.js|experience\.js)(?:\?|$)",r.request.url):await asyncio.sleep(.8)
     return await r.continue_()
    await c.route("**/*",route)
    try:
     await p.goto(base+path,wait_until="commit")
     await p.wait_for_function("document.documentElement.dataset.scBoot==='pending' && document.body")
     assert await p.evaluate("getComputedStyle(document.body).opacity")== "0"
     await p.wait_for_function("document.documentElement.dataset.scBoot==='ready'",timeout=20000)
     assert await p.evaluate("getComputedStyle(document.body).opacity")=="1"
     assert await p.locator(".dc-header").is_visible()
     counts["first_paint"]+=1
    except Exception as e:fail.append(["first paint",path,str(e)])
    finally:await c.close()
  async def isolation():
   # Ten independent browser sessions run the same regression with different business inputs.
   expected=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {runCase,initial} from './predictive-models/studio-engine.js'; console.log(JSON.stringify(Array.from({length:10},(_,i)=>runCase('cost',{...initial.cost,volume:100+i*30}).impact.value)))"],cwd=ROOT,text=True))
   gate=asyncio.Event();ready=0;lock=asyncio.Lock()
   async def visitor(i):
    nonlocal ready
    c,p,errors=await setup(1366)
    try:
     lang=["es","ca","en"][i%3]
     await nav(p,base+"/predictive-models/?"+urlencode({"case":"cost","lang":lang,"from":"service-journey","scope":"all"}),".dc-studio-insight")
     slider=p.locator("#control-volume")
     await slider.evaluate("(e,v)=>{e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",100+i*30)
     async with lock:
      ready+=1
      if ready==10:gate.set()
     await asyncio.wait_for(gate.wait(),35)
     started=time.monotonic();await p.locator("#run-analysis").click()
     await p.wait_for_function("!document.getElementById('run-analysis').disabled",timeout=20000)
     actual=await p.locator("#impact-value").text_content()
     assert actual==expected[i],(i,actual,expected[i])
     assert await p.locator("html").get_attribute("lang")==lang
     assert not errors,errors[:3]
     counts["isolation"]+=1
     examples.append([i,lang,100+i*30,actual,round(time.monotonic()-started,3)])
    except Exception as e:fail.append(["isolation",i,str(e)[:600],errors[:3]])
    finally:await c.close()
   await asyncio.gather(*(visitor(i) for i in range(10)))
  async def commercial():
   for lang in ["es","ca","en"]:
    c,p,errors=await setup(1366)
    try:
     await nav(p,base+"/industry-lab/?lang="+lang,"#industry-grid")
     assert await p.locator("#industry-grid .industry-card").count()==18
     await p.locator("#tab-capabilities").click()
     assert await p.locator("#capability-grid .industry-card").count()==7
     counts["catalogue"]+=1
     await nav(p,base+"/predictive-models/?case=cost&lang="+lang+"&scope=all&from=service-journey",".dc-contact-end")
     related=p.locator(".dc-contact-end .dc-final-secondary").first
     assert await related.is_visible()
     await p.locator(".dc-final-button").click()
     assert await p.locator(".demo-contact-dialog[open]").is_visible()
     mail=await p.locator(".demo-contact-dialog a[href^='mailto:']").get_attribute("href")
     assert "subject=" in mail and "body=" in mail and "case%3Dcost" in mail,mail
     assert await p.locator(".demo-contact-dialog a[href*='calendly.com']").is_visible()
     assert not errors,errors
     counts["contact"]+=1
    except Exception as e:fail.append(["commercial",lang,str(e)[:800],errors[:3]])
    finally:await c.close()
  await first_paint()
  await isolation()
  await commercial()
  await asyncio.gather(*(service(f) for f in families),*(industry(n) for n in range(1,19)))
  await b.close()
asyncio.run(main())
server.shutdown()
print("COUNTS",json.dumps(counts),"ISOLATION",json.dumps(examples),"FAILURES",json.dumps(fail,ensure_ascii=False),flush=True)
assert not fail
