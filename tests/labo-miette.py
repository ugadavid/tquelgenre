"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching camping settling counting insisting bouncing pushing shining spotlight typo transfer'.split()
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
    p.locator('#islandChoices button').nth(17).click()
    for t in [300,6800,8950,10900]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=berry]'), (t,errors)
        seek(550)
        ant=p.locator("#miette97").bounding_box()
        tag=p.locator("#label97").bounding_box()
        assert ant["x"] < tag["x"]+tag["width"] < ant["x"]+ant["width"]*.6
        assert abs(ant["y"]-tag["y"])<ant["height"]
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'typo()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    p.route('https://labo.test/**',lambda r:r.fulfill(content_type='text/html',body=html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.typo')
    seek(8950)
    p.dblclick('#hPlay')
    assert p.is_visible('#label97'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.typo')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#label97',timeout=880)
    p.click('#homeLogo')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de Miette, double clic, bienvenue, reprise clavier, pixel')
