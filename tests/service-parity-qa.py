import asyncio, json, subprocess, threading, functools, tempfile
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urljoin,urlencode
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
def serve(path):
 s=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(path)));threading.Thread(target=s.serve_forever,daemon=True).start();return s,f"http://127.0.0.1:{s.server_port}"
server,base=serve(ROOT)
tmp=tempfile.TemporaryDirectory()
publicroot=Path(tmp.name)/"public-catalog-build"
subprocess.check_call(["node","scripts/build-public-catalog.mjs",str(publicroot)],cwd=ROOT)
pubserver,pubbase=serve(publicroot)
families=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {services} from './shared/service-journey-catalog.js'; console.log(JSON.stringify(services.map(s=>({id:s.id,paths:s.paths.map(c=>c.id)}))))"],cwd=ROOT,text=True))
widths=[390,768,1024,1366,1440,1920]
fail=[];counts={"catalog":0,"overview":0,"guided":0,"services":0,"industries":0}
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch()
  async def setup():
   c=await b.new_context(viewport={"width":1440,"height":960})
   await c.route("**/*",lambda r:r.continue_() if r.request.url.startswith((base,pubbase)) else r.abort())
   p=await c.new_page();p.set_default_timeout(5000);errors=[];p.on("pageerror",lambda e:errors.append(str(e)))
   return c,p,errors
  async def nav(p,url,selector):
   await p.goto(url,wait_until="domcontentloaded");await p.locator(selector).first.wait_for(state="visible")
   await p.evaluate("()=>document.fonts.ready")
   await p.wait_for_timeout(70)
  async def overflow(p):
   return await p.evaluate("()=>document.documentElement.scrollWidth <= innerWidth+2")
  async def kpis(p):
   return await p.locator(".cv-kpi-value").evaluate_all("""els=>els.every(e=>[...e.children].every(c=>{const r=c.getBoundingClientRect(),box=e.closest('.cv-start-grid>div').getBoundingClientRect();return r.right<=box.right+1&&r.left>=box.left-1&&getComputedStyle(c).whiteSpace==='nowrap'}))""")
  async def check_band(p,count):
   n=p.locator(".dc-solution-nav")
   await n.wait_for()
   assert await n.locator("button").count()==2,"band extra buttons"
   assert await n.locator(".dc-section-links").count()==0,"redundant section nav"
   await n.locator(".dc-case-index").click()
   d=p.locator("#dc-case-dialog")
   assert await d.is_visible() and await d.locator(".dc-case-link").count()==count,"index count"
   assert await d.locator("[aria-current=page]").count()==1,"current case"
   await d.locator(".dc-case-dialog-head button").click()
  async def catalog():
   c,p,errors=await setup()
   try:
    for lang in ["es","ca","en"]:
     for tab,grid,total in [("industries","#industry-grid",18),("services","#capability-grid",7)]:
      for w in [390,768,1440,1920]:
       await p.set_viewport_size({"width":w,"height":960})
       await nav(p,base+f"/industry-lab/?tab={tab}&lang={lang}",grid+" a.industry-entry")
       names=await p.locator(grid+" h3").all_text_contents()
       assert len(names)==total
       assert await p.locator(grid+" .industry-entry").evaluate_all("""els=>els.every(e=>{let s=e.querySelector('.release-status').getBoundingClientRect(),a=e.querySelector('.release-action').getBoundingClientRect(),r=e.getBoundingClientRect();return a.top>=s.bottom+2&&a.bottom<=r.bottom+1})"""),"badge overlaps action"
       assert await overflow(p),"commercial overflow"
       await nav(p,pubbase+f"/industry-lab/?tab={tab}&lang={lang}",grid+" .industry-locked")
       assert await p.locator(grid+" .industry-locked").count()==total
       assert await p.locator(grid+" a.industry-entry").count()==0
       assert await p.locator(grid+" h3").all_text_contents()==names
       assert await overflow(p),"public overflow"
       counts["catalog"]+=1
    assert (await p.request.get(pubbase+"/industry-lab/sc01/")).status==404
    assert (await p.request.get(pubbase+"/predictive-models/")).status==404
    assert not errors,errors[:4]
   except Exception as e:fail.append(["catalog",str(e)])
   finally:await c.close()
   print("Catalogue checks",counts["catalog"],flush=True)
  sem=asyncio.Semaphore(3)
  async def service(f):
   async with sem:
    c,p,errors=await setup()
    try:
     await nav(p,base+"/industry-lab/services/?"+urlencode({"service":f["id"],"lang":"es"}),".j-group .j-challenge")
     assert await p.locator(".j-challenge").count()==len(f["paths"])
     assert await p.locator(".j-challenge-number").count()==len(f["paths"])
     assert await p.locator(".j-hero .j-expert").is_visible()
     assert await overflow(p)
     counts["overview"]+=1
     for i,case in enumerate(f["paths"]):
      errors.clear();w=widths[i%len(widths)]
      await p.set_viewport_size({"width":w,"height":960})
      try:
       await nav(p,base+"/industry-lab/services/?"+urlencode({"service":f["id"],"case":case,"lang":"es"}),".se-context")
       assert await p.locator(".case-head").is_visible()
       assert not await p.locator(".guide-pane").is_visible()
       assert await p.locator(".demo-nav:visible,.steps:visible").count()==0
       assert await kpis(p),"clipped starting metric"
       assert await overflow(p),"guided page overflow"
       if i in (0,3):
        await p.locator(".sj-assistant-open").click()
        assert await p.locator(".guide-pane").is_visible()
        await p.locator(".sj-guide-close").click()
        assert not await p.locator(".guide-pane").is_visible()
       counts["guided"]+=1
       href=await p.locator(".sj-next .btn").get_attribute("href")
       assert href and "#workbench" not in href
       await nav(p,urljoin(base,href),".dc-editorial-context")
       await p.wait_for_function("()=>[...document.styleSheets].some(x=>x.href&&x.href.includes('solution-band.css'))")
       assert await overflow(p),"deep page overflow"
       assert await kpis(p),"deep clipped starting metric"
       assert await p.locator(".sv-explorer").first.is_visible()
       if await p.locator(".dc-studio-hero").count():
        assert await p.evaluate("""()=>{let h=document.querySelector('.dc-studio-hero'),t=document.querySelector('.sc-toolbar'),i=document.querySelector('.sc-impact-board');return [t,i].every(e=>!e||(h.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING))}"""),"legacy tools before hero"
       await check_band(p,len(f["paths"]))
       if i in (0,3):
        await p.locator(".dc-nav-assistant").click()
        panel=p.locator(".sc-guide,.guide-pane").first
        assert await panel.is_visible(),"assistant not opened"
        await panel.locator(".sc-guide-close,.sj-guide-close").click()
        assert not await panel.is_visible()
       assert not errors,errors[:4]
       counts["services"]+=1
      except Exception as e:fail.append([f["id"],case,w,str(e)[:350],errors[:3]])
     print("Service",f["id"],"checked",len(f["paths"]),flush=True)
    except Exception as e:fail.append([f["id"],"overview",str(e)])
    finally:await c.close()
  async def industries():
   c,p,errors=await setup()
   try:
    for n in range(1,19):
     for i,w in [(1,390),(7,1366),(16,1920)]:
      try:
       errors.clear()
       await p.set_viewport_size({"width":w,"height":960})
       await nav(p,base+f"/industry-lab/sc{n:02d}/try/?lang=es&case=SC{n:02d}-P{i:02d}",".j-breadcrumb-next")
       assert await kpis(p),"guided clipped starting metric"
       href=await p.locator(".j-next a").first.get_attribute("href")
       await nav(p,urljoin(base,href),".deep-case-context")
       await p.wait_for_function("()=>[...document.styleSheets].some(x=>x.href&&x.href.includes('solution-band.css'))")
       await check_band(p,16)
       assert await overflow(p),"industry overflow"
       assert await kpis(p),"deep clipped starting metric"
       assert not errors,errors[:4]
       counts["industries"]+=1
      except Exception as e:fail.append([n,i,w,str(e)[:300],errors[:3]])
     print("Industry checked",n,flush=True)
   finally:await c.close()
  await asyncio.gather(catalog(),industries(),*(service(f) for f in families))
  await b.close()
asyncio.run(main())
print("COUNTS",json.dumps(counts),"FAILURES",json.dumps(fail,ensure_ascii=False),flush=True)
assert not fail
