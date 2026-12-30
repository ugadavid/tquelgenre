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
    p.locator('#islandChoices button').nth(3).click()
    for t in [900,2900,4500,5650]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=puff]'), (t,errors)
        seek(300)
        cheeks=p.locator('#hBulle .cheek119')
        assert cheeks.count()==2
        assert cheeks.first.bounding_box()['width']>2*cheeks.last.bounding_box()['width']
        for moment in [540,1100]:
            seek(moment)
            assert p.locator('#home .zip119:visible').count()==2
            assert p.locator('#home .hSleep .gape:visible').count()==0
            width=p.locator('#hBulle').bounding_box()['width']
            assert all(cheeks.nth(i).bounding_box()['width']>.32*width for i in range(2))
        assert p.is_visible('#eyes101')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'yawn()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.yawning')
    seek(850)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=puff]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('.cheek119')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('.cheek119')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.yawning')
    seek(2900)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=puff]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('.cheek119')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de la scène Bâillement contagieux, double clic, bienvenue, reprise clavier, pixel')
