"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=016'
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
    p.click('[data-play="arch.traversee"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#first')
    ready()
    def check(n):
        for t in (0,4500,6000,8000,8900,9100,10000,0):
            p.evaluate('t=>seek(t)',t)
            ready(n)
            for f in p.frames[1:]:
                v=f.evaluate("""()=>{
                  const x=s=>document.querySelector(s).getBoundingClientRect().left/innerWidth
                  return [x('[data-flight=vol] > div'),x('#butin'),x('[data-flight=blanc]'),x('[data-flight=loin]'),x('[data-flight=proche]'),document.querySelector('.hIsland').getBoundingClientRect().width,ui.idx]
                }""")
                bird,fruit,cloud,far,near,width,idx=v
                assert idx==0
                if t==0: assert fruit<0 and cloud>=1
                if t==4500: assert bird>1 and 0<fruit<1 and near<far<0
                if t>=8900: assert fruit>1 and cloud<-.33
                if n==1 and os.getenv('PHOTO'): f.frame_element().screenshot(path=f'/tmp/t{t}.png')
    check(1)
    p.goto(url+'&scene=arch.traversee&compare=format&pause=0#bureau')
    ready(2)
    check(2)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.traversee"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    browser.close()
