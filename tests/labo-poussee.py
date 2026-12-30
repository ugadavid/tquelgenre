"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching poussée settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    hits, errors = [], []
    def block(route):
        hits.append(route.request.url)
        route.abort()
    p.route('https://passage.skys.fr/**', block)
    p.on('pageerror', lambda e: errors.append(str(e)))
    def seek(t):
        p.evaluate("""t=>document.querySelector('#home').getAnimations({subtree:true})
            .forEach(a=>{a.pause();a.currentTime=t})""", t)
    p.goto(url+'#hesitation')
    p.locator('#islandChoices button').nth(14).click()
    for t in [300,2900,5100,7400]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=flip]'), (t,errors)
        seek(540)
        assert not p.is_visible('#hPlay strong')
        seek(920)
        assert p.locator('.stars114:visible').count()==2
        for pal in ['#hPlume','#hBulle']:
            assert p.locator(pal).evaluate("e=>new DOMMatrix(getComputedStyle(e).transform).d<-.7")
        y=p.locator('#hBulle').bounding_box()['y']
        seek(1020)
        assert p.locator('#hBulle').bounding_box()['y'] < y
        assert p.is_visible('#hPlay strong')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'pushTogether()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.pushing')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=flip]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#hPlume .stars114')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#hPlume .stars114')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.pushing')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=flip]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#hPlume .stars114')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de poussée, double clic, bienvenue, reprise clavier, pixel')
