import threading,functools,json
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{s.server_port}"
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True)
 ctx=b.new_context(viewport={"width":1440,"height":960})
 ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base) else r.abort())
 page=ctx.new_page();page.set_default_timeout(6000);errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
 for n in range(1,19):
  for i,w in [(1,390),(7,1366),(16,1920)]:
   page.set_viewport_size({"width":w,"height":960})
   page.goto(base+f"/industry-lab/sc{n:02d}/try/?lang=es&case=SC{n:02d}-P{i:02d}",wait_until="domcontentloaded")
   href=page.locator(".j-next a").first.get_attribute("href");page.goto(urljoin(base,href),wait_until="domcontentloaded")
   nav=page.locator(".dc-solution-nav");nav.wait_for(state="visible")
   nav.locator(".dc-case-index").click()
   dialog=page.locator("#dc-case-dialog");assert dialog.is_visible(),(n,i)
   assert dialog.locator(".dc-case-link").count()==16,(n,i,"index count")
   assert dialog.locator("[aria-current=page]").count()==1,(n,i,"current case")
   if i==7:
    other=dialog.locator(".dc-case-link:not([aria-current])").first
    target=other.get_attribute("href");other.click();page.wait_for_url(target)
    page.locator(".dc-case-index").wait_for(state="visible")
   else:dialog.locator(".dc-case-dialog-head button").click()
   launch=page.locator("#agent-launch" if n==1 else "#sx-launch")
   if not launch.is_visible():
    page.locator("#agent-close" if n==1 else "#sx-close").click()
   assert launch.is_visible(),(n,i,"launcher")
   box=launch.bounding_box();assert box["width"]>=175 and box["height"]>=50,(n,i,box)
   launch.click()
   assert page.locator("#agent-dock" if n==1 else "#sx-agent").is_visible()
   page.locator("#agent-close" if n==1 else "#sx-close").click()
   assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),(n,i,"overflow")
   assert page.locator(".cv-start-final .cv-start-grid strong").evaluate_all("els=>els.every(e=>getComputedStyle(e).whiteSpace==='nowrap')"),(n,i,"KPI wrap")
  print("Industry index and assistant verified",n,flush=True)
 for family in ["predictive-models","optimization","automation-ai","modelling-scenarios","simulations","bi-reporting","custom-apps"]:
  page.set_viewport_size({"width":1366,"height":960});page.goto(base+f"/industry-lab/services/?service={family}&lang=es",wait_until="domcontentloaded")
  href=page.locator("a[href*='case=']").first.get_attribute("href");page.goto(urljoin(base,href),wait_until="domcontentloaded")
  href=page.locator(".sj-next .btn").first.get_attribute("href");page.goto(urljoin(base,href),wait_until="domcontentloaded")
  page.locator(".dc-case-index").click()
  assert page.locator(".dc-case-link").count()>=12,family
  page.locator(".dc-case-link:not([aria-current])").first.click()
  page.locator(".dc-case-index").wait_for(state="visible")
  assert page.locator(".dc-nav-assistant").is_visible()
  print("Service index verified",family,flush=True)
 assert not errors,errors[:10]
 # Public catalogue built from exactly the same files with a public audience marker and no releases.
 p=b.new_context(viewport={"width":1440,"height":960})
 def public_route(r):
  if not r.request.url.startswith(base):return r.abort()
  if "/industry-lab/releases.json" in r.request.url:return r.fulfill(json={"publicSectors":[],"publicServices":[]})
  if r.request.url.split("?")[0].endswith("/industry-lab/"):
   return r.fulfill(content_type="text/html",body=(ROOT/"industry-lab/index.html").read_text().replace("<body>",'<body data-audience="public">'))
  return r.continue_()
 p.route("**/*",public_route);pub=p.new_page()
 for lang in ["es","ca","en"]:
  for tab,grid,total in [("industries","#industry-grid",18),("services","#capability-grid",7)]:
   page.goto(base+f"/industry-lab/?tab={tab}&lang={lang}",wait_until="domcontentloaded")
   pub.goto(base+f"/industry-lab/?tab={tab}&lang={lang}",wait_until="domcontentloaded")
   pub.locator(grid+" .industry-locked").first.wait_for()
   assert pub.locator(grid+" .industry-locked").count()==total
   assert pub.locator(grid+" .release-lock").count()==total
   assert pub.locator(grid+" a.industry-entry").count()==0
   assert page.locator(grid+" a.industry-entry").count()==total
   assert pub.locator(grid+" h3").all_text_contents()==page.locator(grid+" h3").all_text_contents()
   assert pub.locator(grid+" .industry-entry p").all_text_contents()==page.locator(grid+" .industry-entry p").all_text_contents()
   print("Catalogue parity and locks verified",lang,tab,flush=True)
 b.close()
s.shutdown()
