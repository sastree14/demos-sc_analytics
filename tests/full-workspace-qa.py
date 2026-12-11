import asyncio,json,threading,functools,subprocess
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
counts={"industry":0,"service":0,"guided":0,"assistant":0,"switch":0};fail=[]
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch()
  sem=asyncio.Semaphore(4)
  async def setup():
   c=await b.new_context(viewport={"width":1440,"height":960})
   await c.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
   p=await c.new_page();p.set_default_timeout(4500);errors=[];p.on("pageerror",lambda e:errors.append(str(e)))
   return c,p,errors
  async def nav(p,url,selector):
   await p.goto(url,wait_until="domcontentloaded")
   await p.locator(selector).first.wait_for(state="visible")
  async def assistant(p,button,pane):
   await p.locator(button).click()
   await p.locator(pane).wait_for(state="visible")
   r=await p.locator(pane).bounding_box()
   assert r and r["height"]>200 and r["width"]>200,("assistant clipped",r)
   assert await p.locator(pane).evaluate("e=>!e.inert&&!e.querySelector('form')?.inert")
   await p.locator(pane+" form").wait_for(state="visible")
   close=p.locator(pane).locator("#sx-close,#agent-close,.sj-guide-close,.sc-guide-close").first if pane!=".dc-guided-assistant" else p.locator(pane+" header button").first
   await close.click()
   await p.locator(pane).wait_for(state="hidden")
   counts["assistant"]+=1
  async def full(p,total,pane,check=True):
   await p.locator(".dc-case-index").click()
   await p.locator("#dc-workspace-index").wait_for(state="visible")
   assert await p.locator(".dc-index-link").count()==total
   assert await p.locator(".dc-index-link[aria-current=page]").count()==1
   assert await p.locator(".dc-band-title").inner_text()!=""
   assert await p.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),"overflow"
   if check:
    await assistant(p,".dc-nav-assistant",pane)
    await p.locator(".dc-sidebar-toggle").click()
    assert not await p.locator("#dc-workspace-index").is_visible()
    await p.locator(".dc-sidebar-toggle").click()
    assert await p.locator("#dc-workspace-index").is_visible()
    other=p.locator(".dc-index-link:not([aria-current])").first
    await other.click()
    await p.locator("#dc-workspace-index").wait_for()
    assert await p.locator(".dc-index-link").count()==total
    counts["switch"]+=1
  async def sector(n):
   async with sem:
    c,p,errors=await setup()
    try:
     for i,w in [(1,390),(7,1366),(16,1920)]:
      try:
       errors.clear()
       await p.set_viewport_size({"width":w,"height":960})
       await nav(p,base+f"/industry-lab/sc{n:02d}/try/?lang=es&case=SC{n:02d}-P{i:02d}",".j-breadcrumb-next")
       if i==7:await assistant(p,".j-assistant-open",".dc-guided-assistant")
       href=await p.locator(".j-breadcrumb-next").get_attribute("href")
       await nav(p,urljoin(base,href),".dc-case-index")
       pane="#agent-dock" if n==1 else "#sx-agent"
       await assistant(p,".dc-nav-assistant",pane)
       await full(p,16,pane,i==7)
       assert await p.locator(".tailored-case").first.is_visible()
       assert not errors,errors[:4]
       counts["industry"]+=1
      except Exception as e:fail.append(["industry",n,i,w,str(e)[:350],errors[:3]])
     print("Industry",n,flush=True)
    finally:await c.close()
  async def service(f):
   async with sem:
    c,p,errors=await setup()
    try:
     for i,case in enumerate(f["paths"]):
      try:
       errors.clear();w=[390,768,1024,1366,1440,1920][i%6];await p.set_viewport_size({"width":w,"height":960})
       await nav(p,base+"/industry-lab/services/?"+urlencode({"service":f["id"],"case":case,"lang":"es"}),".sj-full")
       if i in (0,3):await assistant(p,".sj-assistant-open",".guide-pane")
       counts["guided"]+=1
       href=await p.locator(".sj-full").get_attribute("href")
       await nav(p,urljoin(base,href),".dc-case-index")
       await p.locator(".dc-service-tail .tailored-case").wait_for(state="visible")
       assert not await p.locator("#workflow:visible,#delivery:visible,#limitations:visible").count()
       assert await p.locator(".dc-service-tail .solution-flow li").count()==4
       pane=".guide-pane" if await p.locator(".guide-pane").count() else ".sc-guide"
       if i in (0,3):await assistant(p,".dc-nav-assistant",pane)
       await full(p,len(f["paths"]),pane,i in (0,3))
       assert await p.locator(".dc-service-tail .tailored-case").is_visible()
       assert await p.locator(".dc-service-decisions").is_visible()
       assert await p.locator(".dc-service-decisions .sx-options article").count()>=1
       assert not errors,errors[:4]
       counts["service"]+=1
      except Exception as e:fail.append(["service",f["id"],case,w,str(e)[:350],errors[:3]])
     print("Service",f["id"],flush=True)
    finally:await c.close()
  await asyncio.gather(*(sector(n) for n in range(1,19)),*(service(f) for f in families))
  await b.close()
asyncio.run(main())
print("COUNTS",json.dumps(counts),"FAILURES",json.dumps(fail,ensure_ascii=False),flush=True)
assert not fail
