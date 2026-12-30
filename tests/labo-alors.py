"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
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
    p.locator('#islandChoices button').nth(0).click()
    for t in [200,850,1800,3250]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=grin]'), (t,errors)
        seek(160)
        plume=p.locator('#hPlume')
        y=plume.bounding_box()['y']
        assert not p.is_visible('#grin116')
        seek(650)
        assert plume.bounding_box()['y']>y
        width=p.locator('#grin116').bounding_box()['width']
        seek(970)
        assert p.locator('#grin116').bounding_box()['width']>1.2*width
        assert p.is_visible('#glint116') and p.is_visible('#halo116')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'ask()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.asking')
    seek(850)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=grin]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#innocent116')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#innocent116')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.asking')
    seek(2900)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=grin]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#innocent116')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de la scène Alors ?, double clic, bienvenue, reprise clavier, pixel')
