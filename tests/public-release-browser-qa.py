from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from tempfile import TemporaryDirectory
from urllib.parse import urljoin, urlsplit, parse_qs
import json
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

def serve(path):
    s = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(path)))
    Thread(target=s.serve_forever, daemon=True).start()
    return s, f"http://127.0.0.1:{s.server_port}"

with TemporaryDirectory() as td:
    m=Path(td)/"manifest.json"; out=Path(td)/"public-catalog-build"
    m.write_text(json.dumps({"publicSectors":["SC01","SC02"],"publicServices":["optimization"]}))
    subprocess.run(["node",str(root/"scripts/build-public-catalog.mjs"),str(out),str(m)],check=True)
    public_server, public = serve(out)
    commercial_server, commercial = serve(root)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel="chrome",headless=True,args=["--no-sandbox"])
            context = browser.new_context(viewport={"width":1440,"height":960})
            page = context.new_page()
            page.set_default_timeout(12000)
            # External fonts/maps/analytics are not needed for isolation and must
            # never emit public traffic or production conversion events in CI.
            page.route("**/*",lambda route: route.continue_() if route.request.url.startswith((public,commercial)) else route.abort())
            errors=[]
            page.on("pageerror",lambda e: errors.append(str(e)))
            def open_path(base,path):
                response=page.goto(base+path,wait_until="domcontentloaded")
                assert response and response.ok,(base,path,response.status if response else None)
                page.wait_for_load_state("load")
                language=page.locator("dialog.language-entry[open]")
                if language.is_visible():
                    lang=parse_qs(urlsplit(path).query).get("lang",["es"])[0]
                    language.locator("button[value='"+lang+"']").click()
                    language.wait_for(state="hidden")
                consent=page.locator("#demo-consent-reject")
                if consent.is_visible(): consent.click()
            def picker():
                p=page.locator("[aria-haspopup='dialog'][data-industry-picker],a.nav-industries[aria-haspopup='dialog'],a[data-i18n='all'][aria-haspopup='dialog']").first
                p.click()
                dialog=page.locator(".demo-industry-dialog")
                dialog.wait_for(state="visible")
                assert dialog.locator("a[data-sector]").evaluate_all("(a)=>a.map(x=>x.dataset.sector)")==["SC01","SC02"]
                assert dialog.locator("[data-sector='SC05']").get_attribute("aria-disabled")=="true"
                page.keyboard.press("Escape")
                if dialog.is_visible(): dialog.evaluate("(el)=>el.close()")
            for lang in ["es","ca","en"]:
                print("Checking logistics language",lang,flush=True)
                overview="/industry-lab/sc01/overview/?lang="+lang
                open_path(commercial,overview)
                page.locator(".j-challenge").first.wait_for()
                commercial_titles=page.locator(".j-challenge").all_inner_texts()
                first=page.locator(".j-challenge").first.get_attribute("href")
                open_path(public,overview)
                page.locator(".j-challenge").first.wait_for()
                assert page.locator(".j-challenge").all_inner_texts()==commercial_titles
                assert len(commercial_titles)>0
                page.locator("#open-expert").click()
                expert=page.locator(".demo-expert-menu")
                expert.wait_for(state="visible")
                assert expert.locator("a[data-demo-case],a.demo-choice").count()>=16
                page.keyboard.press("Escape")
                if expert.is_visible(): expert.evaluate("(el)=>el.close()")
                assert page.locator("html").get_attribute("lang")==lang
                picker()
                casepath=urlsplit(urljoin(public+overview,first)).path+"?"+urlsplit(urljoin(public+overview,first)).query
                open_path(commercial,casepath)
                page.locator("#metrics .j-metric").first.wait_for()
                metrics=page.locator("#metrics").inner_text()
                deep_href=page.locator(".j-next a").get_attribute("href")
                open_path(public,casepath)
                page.locator("#metrics .j-metric").first.wait_for()
                assert page.locator("#metrics").inner_text()==metrics
                assert page.locator(".j-simulator .j-guide").count()==1
                picker()
                deep_url=urljoin(public+casepath,deep_href)
                deep_path=urlsplit(deep_url).path+"?"+urlsplit(deep_url).query
                open_path(public,deep_path)
                page.locator(".deep-case-context").wait_for(state="visible")
                page.locator("#agent-launch").wait_for(state="visible")
                assert page.locator("html").get_attribute("lang")==lang
                picker()
            # Deep sector selection must not follow URL parameters.
            open_path(public,"/industry-lab/sc02/?sector=SC05&industry=SC05&lang=es")
            page.wait_for_function("document.body.dataset.sector==='SC02'")
            # Locked route files cannot be loaded by address, even with aliases.
            for path in ["/industry-lab/sc05/","/industry-lab/sc05/overview/","/industry-lab/sc05/try/","/industry-lab/experience.html?sector=SC05","/shared/service-experience.html?service=automation-ai","/automation-ai/"]:
                assert page.request.get(public+path).status==404,path
            # Service route retains the real commercial UI including expert layer.
            service="/industry-lab/services/?service=optimization&lang=es"
            open_path(public,service)
            page.locator("#service-expert").wait_for(state="visible")
            page.locator("#service-expert").click()
            page.locator(".demo-expert-menu").wait_for(state="visible")
            assert page.locator(".demo-expert-menu a").count()>1
            for query in ["service=automation-ai","service=optimization&service=automation-ai","service=unknown",""]:
                page.goto(public+"/industry-lab/services/?"+query,wait_until="domcontentloaded")
                page.wait_for_url("**/industry-lab/?tab=services*")
                assert page.locator("#service-expert").count()==0
            assert not errors,errors
            context.close()
            browser.close()
        print("PASS: ES/CA/EN commercial parity, three layers, assistants, modal allowlist, URL isolation, specialised service.")
    finally:
        public_server.shutdown()
        commercial_server.shutdown()
