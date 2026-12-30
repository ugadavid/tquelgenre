"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching civilisation settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    p.locator('#islandChoices button').nth(10).click()
    for t in [300,3300,8700,13300]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=house]'), (t,errors)
        seek(530)
        assert not p.is_visible('.smoke111')
        assert p.is_visible('#hut88')
        assert p.evaluate("""['#hPlume','#hBulle'].every(id=>Number(getComputedStyle(document.querySelector(id)).zIndex)>Number(getComputedStyle(document.querySelector('#village88')).zIndex))""")
        seek(1100)
        assert p.locator('.smoke111:visible').count()==3
        assert p.is_visible('#flue111') and not p.is_visible('#plot88')
        assert p.locator('#hPlume').bounding_box()['x']<p.locator('#hut88').bounding_box()['x']<p.locator('#hBulle').bounding_box()['x']
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'village()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.settling')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#village88'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#village88')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#village88')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.settling')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#village88',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#village88')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de civilisation, double clic, bienvenue, reprise clavier, pixel')
