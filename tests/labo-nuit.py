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
    p.locator('#islandChoices button').nth(9).click()
    for t in [300,5300,9000,12400]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=night]'), (t,errors)
        seek(1100)
        assert p.is_visible("#cap105")
        assert not p.locator("#night105").count()
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'camp()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.camping')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#cap105'),errors
    p.click('#wSkip')
    p.wait_for_selector('#night105')
    p.wait_for_timeout(500)
    def pompon():
        # Mesurer les deux éléments dans la même image pendant le flottement.
        return p.evaluate("""() => {
            const pom=document.querySelector('#night105 .pom105').getBoundingClientRect();
            const toy=document.querySelector('#mas .toy').getBoundingClientRect();
            return [(pom.x+pom.width/2-toy.x)/toy.width,(pom.y+pom.height/2-toy.y)/toy.height];
        }""")
    assert pompon()[0] > .75
    positions=[]
    for t in (1700,1750,1800,1850,1900):
        p.evaluate("""t=>document.querySelector('#night105 .tail105').getAnimations().forEach(a=>{a.pause();a.currentTime=t})""",t)
        positions.append(pompon())
    assert any(.23<x<.40 and .32<y<.49 for x,y in positions),positions
    assert not p.locator('#star104,#sock103').count()
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.locator("#night105").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.camping')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#cap105',timeout=880)
    p.wait_for_selector('#night105')
    p.wait_for_selector('#night105',state='detached',timeout=6500)
    p.click('#homeLogo')
    assert not p.locator("#night105").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de camping, double clic, bienvenue, reprise clavier, pixel')
