"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = browser.new_page(viewport={'width':390,'height':844})
    p.set_default_timeout(4000)
    p.set_default_navigation_timeout(30000)
    hits, errors = [], []
    def block(route):
        hits.append(route.request.url)
        route.abort()
    p.route('https://passage.skys.fr/**', block)
    p.on('pageerror', lambda e: errors.append(str(e)))
    def seek(t):
        p.evaluate("""t=>document.querySelector('#home').getAnimations({subtree:true})
            .forEach(a=>{a.pause();a.currentTime=t})""", t)
    # Figer aussi la minuterie JS de fermeture pendant les mesures de géométrie.
    p.clock.install(time=1704283200)
    p.clock.pause_at(1704283260)
    p.goto(url+'#hesitation')
    p.locator('#islandChoices button').nth(18).click()
    for t in [2300,7100,10100,14200]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=hug]'), (t,errors)
        seek(480)
        assert not p.is_visible('#cancel120')
        top=p.locator('#stamp120').bounding_box()['y']
        seek(636)
        assert p.locator('#stamp120').bounding_box()['y']>top
        assert p.locator('#cancel120').inner_text()=='DEMANDE ANNULÉE'
        seek(1080)
        for item in ['#bag120','#heart98','#bear98','#clerk98','#stamp120','#cancel120']:
            assert p.is_visible(item),item
        assert not p.is_visible('#seal98')
        pink=p.locator('#hPlume').bounding_box()
        blue=p.locator('#hBulle').bounding_box()
        assert pink['x']<blue['x']<pink['x']+pink['width']
        assert p.locator('#bag120').bounding_box()['x']>blue['x']+blue['width']*.75
        p.clock.fast_forward(2500)
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.clock.resume()
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'transfer()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.transfer')
    seek(850)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=hug]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#cancel120')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#cancel120')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.transfer')
    seek(2900)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=hug]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#cancel120')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de la scène La demande de mutation, double clic, bienvenue, reprise clavier, pixel')
