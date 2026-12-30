"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching recensement settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    p.locator('#islandChoices button').nth(11).click()
    for t in [300,5300,10300,13300]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=roll]'), (t,errors)
        seek(240)
        assert p.is_visible('#three89') and p.is_visible('#paw112')
        assert not p.is_visible('#four112')
        seek(900)
        assert not p.is_visible('#three89') and not p.is_visible('#welcome89')
        assert p.is_visible('#four112') and p.is_visible('#resident89')
        assert p.locator('#four112 text').all_text_contents()==['Et toi !','Population :','4']
        seek(1100)
        assert p.is_visible('#love89')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'census()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.counting')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#census89'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#census89')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#census89')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.counting')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#census89',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#census89')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de recensement, double clic, bienvenue, reprise clavier, pixel')
