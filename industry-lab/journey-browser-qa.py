"""Verify every commercial journey, and the isolated/full technical entry modes."""
import pathlib, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel="chrome",headless=True)
        page=browser.new_page(viewport={"width":1440,"height":960})
        page.route("**/*",lambda route: route.continue_() if route.request.url.startswith(base) else route.abort())
        errors=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        checked=0
        advanced_checked=0
        widths=[390,768,1024,1366,1440,1920]
        for n in range(1,19):
            path=f"/industry-lab/sc{n:02d}"
            page.goto(base+path+"/overview/?lang=es",wait_until="domcontentloaded")
            page.locator(".j-challenge").first.wait_for()
            links=page.locator(".j-challenge").evaluate_all("(els)=>els.map(e=>e.getAttribute('href'))")
            assert len(links)==16 and len(set(links))==16,(n,len(links))
            assert page.locator(".j-steps").count()==0
            assert page.locator(".j-challenge .j-challenge-number").all_text_contents()==[str(n).zfill(2) for n in range(1,17)]
            assert page.locator(".j-group").count()>=3
            page.locator("#open-expert").click()
            assert page.locator("#expert-dialog").evaluate("(e)=>e.open")
            assert page.locator(".j-expert-list a").count()==16
            page.locator("#expert-dialog .j-close").click()
            for href in links:
                page.goto(base+href,wait_until="domcontentloaded")
                page.locator("#metrics .j-metric").first.wait_for()
                assert page.locator(".j-control input").count()==(5 if "SC01-P07" in href else 2),href
                assert page.locator(".j-context").is_visible() and page.locator(".j-chart-help").is_visible()
                assert page.locator(".j-reading").count()==2
                assert page.locator(".j-story").is_visible()
                assert page.locator(".j-control-hint").count()==page.locator(".j-control input").count()
                assert page.locator(".j-causal").count()==2
                assert page.locator(".j-provenance").count()==0
                assert page.locator(".j-source-list li").count()==3
                assert page.locator(".j-control-meaning").count()==page.locator(".j-control input").count()
                assert page.locator(".j-assumption-story").is_visible()
                if page.locator(".j-model-rule").count():
                    assert page.locator(".j-mechanism-points li").count()>=1
                if "SC01-P07" in href:
                    assert page.locator(".j-mechanism-points li").count()==6
                assert page.locator(".j-control-origin,.j-model-limit,.j-origin-example,.j-assumption-cards article p").count()==0
                assert page.locator(".j-simulator .j-guide").count()==1
                assert page.locator(".j-result-main").count()==2
                assert page.locator(".j-chart-help .legend-gain").count()==1
                assert page.locator(".j-back").is_visible() and page.locator(".j-breadcrumb-next").is_visible()
                before=page.locator("#metrics").inner_text()
                assert "NaN" not in before and "undefined" not in before,href
                if page.locator("#preset").count():
                    page.locator("#preset").click()
                    assert page.locator("#metrics").inner_text()!=before,href
                    page.locator("#reset").click()
                    assert page.locator("#metrics").inner_text()==before,href
                link=page.locator(".j-next a").get_attribute("href")
                assert "view=single" in link and "from=" in link,href
                checked+=1
                # Every specialized route, at alternating phone/tablet/laptop/monitor widths.
                page.set_viewport_size({"width":widths[(checked-1)%len(widths)],"height":960})
                page.goto(base+link,wait_until="domcontentloaded")
                page.locator("body.journey-single").wait_for(state="attached")
                page.locator(".deep-case-context").wait_for(state="visible")
                page.locator("link#deep-commercial-style").wait_for(state="attached")
                page.wait_for_function("() => Array.from(document.styleSheets).some(s=>s.href&&s.href.includes('deep-commercial.css'))")
                assert not page.locator(".dc-journey-actions").is_visible() if page.locator(".dc-journey-actions").count() else True,link
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+2"),link
                assert page.locator(".dc-context-summary").is_visible(),link
                if n==1:
                    assert page.locator("#view-panel").is_visible(),link
                else:
                    assert page.locator(".dc-detail-table").is_visible(),link
                    assert page.locator(".deep-control-origin").count()==page.locator("#input-grid input").count(),link
                    if page.locator(".custom-view-details").count():
                        assert page.locator(".custom-view-details").evaluate("el=>el.tagName==='SECTION'"),link
                launch=page.locator("#agent-launch" if n==1 else "#sx-launch")
                if launch.is_visible(): launch.click()
                resize=page.locator(".dc-assistant-size").first
                assert resize.is_visible(),link
                assert resize.evaluate("el=>el.scrollWidth<=el.clientWidth+1"),link
                resize.click()
                assert resize.get_attribute("aria-expanded")=="true",link
                resize.click()
                advanced_checked+=1
                page.set_viewport_size({"width":1440,"height":960})
            page.goto(base+link,wait_until="domcontentloaded")
            page.locator("body.journey-single").wait_for(state="attached")
            back=page.locator("a.nav-industries").first.get_attribute("href")
            assert "/try/" in back, (n,back)
            selector=".workspace>aside" if n==1 else ".sidebar"
            assert not page.locator(selector).is_visible(),n
            assert page.locator(".exec-bullets").first.is_visible(),n
            cards=page.locator(".decision-options>article" if n==1 else ".sx-options>article")
            assert cards.count()>=3,n
            assert page.locator(".deep-case-context").is_visible(),n
            page.wait_for_function("() => Array.from(document.querySelectorAll('.decision-options>article,.sx-options>article')).some(e=>getComputedStyle(e).backgroundColor==='rgb(233, 241, 251)')")
            assert len(set(cards.evaluate_all("(els)=>els.map(e=>getComputedStyle(e).backgroundColor)")))==3,n
        assert not errors,errors[:10]
        print(f"Verified {checked} case journeys and {advanced_checked} responsive specialized views")
        browser.close()
finally:
    server.shutdown()
