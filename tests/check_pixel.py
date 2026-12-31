"""Optional real Chromium regression for the five-view portrait (pip install playwright)."""
import functools
import http.server
import os
from pathlib import Path
import tempfile
import threading
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
class QuietServer(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
server = http.server.ThreadingHTTPServer(
    ('127.0.0.1', 0), functools.partial(QuietServer,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url = os.environ.get('PIXEL_TEST_URL', f'http://127.0.0.1:{server.server_port}/')
errors=[]
def trace(page):
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'favicon' not in m.text else None)
def pose(page, expected):
    expect(page.locator('[data-pixel-viewer]')).to_have_attribute('data-pose',expected)
def ready(page):
    trace(page)
    page.goto(url)
    page.locator('[data-pixel-portrait]').scroll_into_view_if_needed()
    page.wait_for_function("Array.from(document.querySelectorAll('[data-pixel-image]')).length===4 && Array.from(document.querySelectorAll('[data-pixel-image]')).every(i=>i.complete&&i.naturalWidth===512)")
def capture(page,name):
    if destination := os.environ.get('PIXEL_SCREENSHOT_DIR'):
        page.locator('[data-pixel-portrait]').screenshot(path=str(Path(destination)/name))

try:
    with sync_playwright() as pw:
        chrome = os.environ.get('CHROME_EXECUTABLE')
        kwargs = {'executable_path':chrome} if chrome else {}
        browser = pw.chromium.launch(**kwargs)
        page=browser.new_page(viewport={'width':1280,'height':900},reduced_motion='no-preference')
        ready(page)
        stage=page.locator('[data-pixel-viewer]'); box=stage.bounding_box()
        for frac,expected in zip([.05,.26,.50,.72,.95], ['left','left-angle','front','right-angle','right']):
            page.mouse.move(box['x']+frac*box['width'],box['y']+box['height']/2)
            pose(page,expected)
            visible=page.locator('[data-pixel-image]').evaluate_all("(els)=>els.filter(e=>getComputedStyle(e).visibility==='visible').map(e=>e.dataset.pixelImage)")
            assert len(visible)==1,visible
        page.mouse.move(10,10);pose(page,'front')
        stage.focus();page.keyboard.press('Home');pose(page,'left')
        page.keyboard.press('End');pose(page,'right')
        page.keyboard.press('ArrowLeft');pose(page,'right-angle')
        page.get_by_role('button',name='Front view').click();pose(page,'front')
        expect(page.get_by_role('button',name='Front view')).to_have_attribute('aria-pressed','true')
        capture(page,'pixel-preview-dark.png')
        page.get_by_role('button',name='Switch to light theme').click()
        page.locator('[data-pixel-portrait]').scroll_into_view_if_needed()
        capture(page,'pixel-preview-light.png')
        expect(page.locator('html')).to_have_attribute('data-theme','light')
        assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
        page.close()
        page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2)
        ready(page)
        stage=page.locator('[data-pixel-viewer]');box=stage.bounding_box()
        page.touchscreen.tap(box['x']+box['width']*.1,box['y']+box['height']*.5);pose(page,'left')
        page.get_by_role('button',name='Right profile').tap();pose(page,'right')
        page.get_by_role('button',name='Front view').tap();pose(page,'front')
        assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
        capture(page,'pixel-preview-mobile.png')
        page.close()
        page=browser.new_page(viewport={'width':1000,'height':800},reduced_motion='reduce')
        ready(page)
        box=page.locator('[data-pixel-viewer]').bounding_box()
        page.mouse.move(box['x']+box['width']*.9,box['y']+box['height']*.5)
        page.wait_for_timeout(100);pose(page,'front')
        page.get_by_role('button',name='Right profile').click();pose(page,'right')
        page.close()
        page=browser.new_page(java_script_enabled=False,viewport={'width':1200,'height':800})
        page.goto(url);page.locator('[data-pixel-portrait]').scroll_into_view_if_needed()
        pose(page,'front');expect(page.locator('[data-pixel-controls]')).to_be_hidden()
        expect(page.locator('[data-pixel-image=front]')).to_be_visible()
        page.close();browser.close()
    assert not errors,errors
    print('PASS: all five pointer poses; single frame; reset; keyboard; manual controls; theme; mobile touch; reduced motion; no-JS fallback; no overflow; no browser/CSP errors.')
finally:
    server.shutdown()
