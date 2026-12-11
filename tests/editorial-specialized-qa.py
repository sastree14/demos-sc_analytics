"""Isolated QA for the 2026-12-11 editorial specialized presentation."""
import json, threading, functools
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
errors=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch(headless=True)
    ctx=browser.new_context(viewport={"width":1440,"height":960})
    ctx.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
    page=ctx.new_page()
    page.on("pageerror",lambda e: errors.append(str(e)))
    checked=0
    for n in range(1,19):
        for i in range(1,17):
            path=f"/industry-lab/sc{n:02d}/try/?lang=es&case=SC{n:02d}-P{i:02d}"
            page.set_viewport_size({"width":[390,768,1024,1366,1440,1920][(i+n)%6],"height":960})
            page.goto(base+path,wait_until="domcontentloaded")
            href=page.locator(".j-next a").first.get_attribute("href")
            assert href,(n,i)
            page.goto(base+href,wait_until="domcontentloaded")
            page.locator(".dc-editorial-context").wait_for(state="visible")
            page.locator(".deep-case-context").wait_for(state="visible")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),(n,i,"overflow")
            assert page.locator(".dc-context-summary").is_visible()
            assert page.locator(".dc-context-summary article").count()>=2
            assert all(len(t.strip())>12 for t in page.locator(".dc-context-summary article p").all_text_contents()),(n,i,"missing model explanation")
            chart=page.locator("#custom-chart" if n==1 else "#sx-chart-data")
            assert chart.is_visible(),(n,i,"chart hidden")
            assert chart.locator(".sv-row,.sv-table,.sv-line").count()>0,(n,i,"empty chart")
            if n>1:
                page.locator("#sx-chart-type").select_option("table")
                assert chart.locator(".sv-table tr").count()>0
                page.locator("#sx-chart-type").select_option("bars")
                assert chart.locator(".sv-row").count()>0
            checked+=1
        print("Industry checked:",n,flush=True)
    print("Industry editorial cases checked:",checked,flush=True)
    page.set_viewport_size({"width":1440,"height":960})
    for family in ["predictive-models","optimization","automation-ai","modelling-scenarios","simulations","bi-reporting","custom-apps"]:
        page.goto(base+f"/industry-lab/services/?service={family}&lang=es",wait_until="domcontentloaded")
        link=page.locator("a[href*='case=']").first
        href=link.get_attribute("href")
        assert href,family
        from urllib.parse import urljoin
        page.goto(urljoin(base,href),wait_until="domcontentloaded")
        # Use the actual specialized route offered by each service.
        href=page.locator(".sj-next .btn").first.get_attribute("href")
        assert href,family
        page.goto(urljoin(base,href),wait_until="domcontentloaded")
        page.locator(".dc-editorial-context").wait_for(state="visible")
        panel=page.locator(".sv-explorer").first
        panel.wait_for(state="visible")
        assert panel.locator(".sv-row").count()>=2,family
        panel.locator("select").nth(1).select_option("table")
        assert panel.locator(".sv-table tr").count()>=2,family
        print("Service checked:",family)
    assert not errors,errors[:10]
    browser.close()
server.shutdown()
