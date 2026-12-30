"""Recette sans accès distant, avec le vrai moteur du Labo."""
from pathlib import Path
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = 'https://atelier.test/swipe/atelier/index.html?v=012'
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
    p.click('[data-play="arch.depart"]')
    def ready(count=1):
        p.wait_for_function('n=>player.items.length===n && player.items.every(v=>v.ready) && !player.busy',arg=count)
    ready()
    def geometry(f):
        return f.evaluate("""()=>['.hIsland','#hPlume','#hBulle'].map(s=>{
            const b=document.querySelector(s).getBoundingClientRect()
            return [b.x,b.y,b.width,b.height]
        })""")
    f=p.frames[1]
    assert p.evaluate('!player.run && player.pos===0')
    before=geometry(f)
    f.click('#hPlay',timeout=12000)
    p.wait_for_function('player.pos>0',timeout=6000)
    p.wait_for_function('player.pos===1800 && !player.run',timeout=18000)
    assert before==geometry(f)
    for s in ['#homeTitle i','#homeTitle span','#homeTitle b','.hLine','#hPlay','#hSub','#hAlbum','#hDemo','#hMeet','#hAudio','#hSettings','#hHelp']:
        assert not f.is_visible(s),s
    p.click('#first')
    ready()
    p.evaluate('seek(1030)')
    ready()
    assert p.frames[1].is_visible('#homeTitle i')
    assert not p.frames[1].is_visible('#homeTitle span')
    assert before==geometry(p.frames[1])
    p.select_option('#compare','format')
    ready(2)
    assert p.evaluate('!player.run && player.pos===0')
    views=p.frames[1:]
    initial=[geometry(frame) for frame in views]
    for frame in views:
        assert frame.is_visible('#hPlay') and not frame.locator('#hLab,#hSurprises').count()
    views[1].click('#hPlay')
    p.wait_for_function('player.pos>0')
    p.click('#last')
    ready(2)
    assert initial==[geometry(frame) for frame in views]
    assert all(not frame.is_visible('#hPlay') and frame.evaluate('ui.idx===0') for frame in views)
    p.click('#leave')
    p.emulate_media(reduced_motion='reduce')
    p.click('[data-play="arch.depart"]')
    assert 'désactivée' in p.inner_text('#playStatus') and len(p.frames)==1
    assert not errors,errors
    print('Jouer, pause, point retardataire, géométrie, double vue, score, mouvements réduits OK')
    browser.close()
