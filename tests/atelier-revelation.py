"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=017'
errors = []
def serve(route):
    req = urlsplit(route.request.url)
    if req.hostname != 'atelier.test':
        errors.append(req.hostname)
        return route.abort()
    route.fulfill(path=root/req.path.lstrip('/'))

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page()
    p.route('**/*', serve)
    p.on("console",lambda m: print(m.text[:180],flush=True) if m.type=="error" else None)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(45000)
    p.goto(url+'#bureau')
    p.click('[data-play="arch.revelation"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#first')
    ready()
    def check(n):
        for t in (0,2250,4600,6400,8650,12000,0):
            p.evaluate('t=>seek(t)',t)
            ready(n)
            for f in p.frames[1:]:
                v=f.evaluate("""()=>{
                  const box=s=>document.querySelector(s).getBoundingClientRect()
                  return [box("#fraise").top/innerHeight,box("#fraise").bottom/innerHeight,box(".hIsland").width,box("[data-fog]").right,document.querySelectorAll(".chute").length,ui.idx]
                }""")
                top,bottom,width,fog,falls,idx=v
                assert idx==0 and falls==2 and width>0
                if t==0: assert top>1 and fog>0
                if t>=6400: assert 0<top<bottom<1 and fog<0
                if os.getenv('PHOTO') and t in (4600,6400,12000): f.frame_element().screenshot(path=f'/tmp/v{n}-{p.frames.index(f)}-{t}.png')
    check(1)
    p.goto(url+'&scene=arch.revelation&compare=format&pause=0#bureau')
    ready(2)
    check(2)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.revelation"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    browser.close()
