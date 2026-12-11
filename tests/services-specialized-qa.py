import json, threading, functools, subprocess
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urljoin, urlencode
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
families=json.loads(subprocess.check_output(["node","--input-type=module","-e","import {services} from './shared/service-journey-catalog.js'; console.log(JSON.stringify(services.map(s=>({id:s.id,paths:s.paths.map(c=>c.id)}))))"],cwd=ROOT,text=True))
failures=[]; checked=0; total=sum(len(f["paths"]) for f in families)
print("Catalog specialized service paths:",total,flush=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True)
    ctx=browser.new_context(viewport={"width":1440,"height":960})
    ctx.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
    page=ctx.new_page()
    page.set_default_timeout(5000)
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    for f in families:
        for i,case in enumerate(f["paths"]):
            family=f["id"]; errors.clear()
            key=family+"/"+case
            try:
                width=[390,768,1024,1366,1440,1920][i%6]
                page.set_viewport_size({"width":width,"height":960})
                page.goto(base+"/industry-lab/services/?"+urlencode({"service":family,"case":case,"lang":"es"}),wait_until="domcontentloaded")
                href=page.locator(".sj-next .btn").first.get_attribute("href")
                assert href,"missing specialized link"
                page.goto(urljoin(base,href),wait_until="domcontentloaded")
                page.locator(".dc-editorial-context").wait_for(state="visible")
                panel=page.locator(".sv-explorer").first
                panel.wait_for(state="visible")
                assert panel.locator(".sv-row").count()>=2,"missing chart"
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),"page overflow"
                title=panel.locator(".sv-chart-title").inner_text()
                select=panel.locator("select").first
                if select.locator("option").count()>1:
                    select.select_option(index=1)
                    assert panel.locator(".sv-chart-title").inner_text()!=title,"metric selection unchanged"
                panel.locator("select").nth(1).select_option("table")
                assert panel.locator(".sv-table tr").count()>=2,"missing table"
                panel.locator("select").nth(1).select_option("bars")
                assert panel.locator(".sv-row").count()>=2,"missing bars"
                assert not errors,errors[:3]
                checked+=1
            except Exception as e:
                failures.append([key,str(e)[:350],errors[:3]])
        print(family,"checked",len(f["paths"]),"total pass",checked,"failures",len(failures),flush=True)
    browser.close()
server.shutdown()
print("SERVICE TOTAL",checked,total,"FAILURES",json.dumps(failures,ensure_ascii=False),flush=True)
assert not failures
