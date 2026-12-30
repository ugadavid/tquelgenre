"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching camping settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    p.locator('#islandChoices button').nth(4).click()
    for t in [300,3500,5300,7800]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=star]'), (t,errors)
        seek(1100)
        assert p.is_visible("#hWish")
        assert not p.locator("#star104").count()
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'climb()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.climbing')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#hWish'),errors
    p.click('#wSkip')
    p.wait_for_selector('#star104')
    p.wait_for_timeout(500)
    star=p.locator("#star104").bounding_box()
    toy=p.locator("#mas .toy").bounding_box()
    assert 0.48 < (star["x"]+star["width"]/2-toy["x"])/toy["width"] < 0.62
    assert 0.20 < (star["y"]+star["height"]/2-toy["y"])/toy["height"] < 0.33
    assert p.locator("#star104 #gameGold104 stop").count()==3
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.locator("#star104").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.climbing')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#hWish',timeout=880)
    p.wait_for_selector('#star104')
    p.wait_for_selector('#star104',state='detached',timeout=6500)
    p.click('#homeLogo')
    assert not p.locator("#star104").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de courte échelle, double clic, bienvenue, reprise clavier, pixel')
