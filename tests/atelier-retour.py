"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=018'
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
    p.click('[data-play="arch.retour"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#first')
    ready()
    def check(n):
        for f in p.frames[1:]:
            f.evaluate("""()=>document.addEventListener('focusin',e=>{if(e.target.id==='hPlay')window.sawPlay=true})""")
        for t in (0,2100,5100,6700,8500,9700,12500,0):
            p.evaluate('t=>seek(t)',t)
            ready(n)
            for f in p.frames[1:]:
                v=f.evaluate("""()=>{
                  const get=s=>document.querySelector(s)
                  return [ui.idx,ui.items.length,!!get('#fraise'),!!get('#capitaine'),!!window.sawPlay,
                    get('#hPlay span')?.textContent,get('#hSub')?.textContent,get('#gouter')&&getComputedStyle(get('#gouter')).opacity]
                }""")
                print(t,v,p.evaluate("document.activeElement.tagName+document.activeElement.id"),flush=True)
                assert p.evaluate("document.activeElement.tagName !== 'IFRAME'")
                if os.getenv('PHOTO') and t==12500: f.frame_element().screenshot(path=f'/tmp/a{n}-{p.frames.index(f)}-{t}.png')
                assert v[0]==3 and v[2]==(t<5300)
                if t==2100: assert v[7]=='1'
                if t==9700: assert v[7]=='0'
                if t==12500:
                    assert v[3:7]==[False,n==1,'Reprendre',f'Carte 4 sur {v[1]}'],v
    check(1)
    p.goto(url+'&scene=arch.retour&compare=format&pause=0#bureau')
    ready(2)
    check(2)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.retour"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    browser.close()
