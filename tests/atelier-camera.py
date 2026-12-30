"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=011'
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
    p.click('[data-play="arch.camera"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    p.evaluate('pause()')
    p.click('#last')
    ready()
    def geometry():
        return [f.evaluate("""()=>{
          const b=document.querySelector('.hIsland').getBoundingClientRect();
          const scale=name=>new DOMMatrix(getComputedStyle(document.querySelector('[data-plane='+name+']')).transform).a;
          return [b.width,b.top,b.bottom,innerHeight,scale('horizon'),scale('nuages'),scale('brume')]
        }""") for f in p.frames[1:]]
    end=geometry()[0]
    assert p.evaluate('player.pos===4800 && !player.run')
    p.click('#first')
    ready()
    start=geometry()[0]
    assert .419<end[0]/start[0]<.421
    assert start[6]/end[6]>start[5]/end[5]>start[4]/end[4]>1
    print('Recul et trois distances',start,end)
    p.select_option('#speed','0.25')
    p.select_option('#compare','depth')
    p.evaluate('pause();player.pos=2300')
    ready(2)
    a,b=geometry()
    assert a[0]==b[0] and a[6]<b[6] and p.evaluate('player.speed===.25')
    assert all(f.is_visible('#hPlume') and f.is_visible('#hBulle') for f in p.frames[1:])
    p.select_option('#compare','format')
    p.evaluate('pause()')
    ready(2)
    p.click('#last')
    ready(2)
    for result in geometry():
        assert 0<result[1]<result[2]<result[3],result
    print('Portrait et paysage',geometry())
    p.click('#leave')
    p.wait_for_function('!player.items.length')
    p.goto(url+'&scene=arch.camera&pause=1600#catalogue')
    ready()
    assert p.evaluate('player.pos===1600 && !player.run')
    p.keyboard.press('Escape')
    p.wait_for_selector('#projection',state='hidden')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.camera"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    print('Lien direct, fermeture, mouvements réduits et isolation OK')
    browser.close()
