"""Replays MBolo, Chromium local avec le pixel intercepté."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'swipe/labo/index.html').as_uri()
scenes = 'asking waving peeking yawning climbing fishing vacation signaling lunching polissage settling counting insisting bouncing pushing shining spotlight fish transfer'.split()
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
    p.locator('#islandChoices button').nth(15).click()
    for t in [300,3300,6500,9700]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=read]'), (t,errors)
        seek(850)
        assert not p.is_visible("#rag95")
        assert p.is_visible("#glasses95")
        assert not p.locator("#read106").count()
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'polish()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.shining')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#glasses95'),errors
    p.click('#wSkip')
    p.wait_for_selector('#read106')
    p.wait_for_timeout(500)
    lens=p.locator("#read106 svg")
    def moment(t):
        p.evaluate("""t=>document.querySelector('#read106').getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=t})""",t)
    moment(500)
    high=lens.bounding_box()
    moment(2700)
    low=lens.bounding_box()
    assert low['y']-high['y'] > .35*high['height']
    assert lens.evaluate("e=>getComputedStyle(e).opacity")=='1'
    eye=p.locator('#read106 i b').first
    x=eye.bounding_box()['x']
    moment(3700)
    assert eye.bounding_box()['x']>x
    assert not p.locator('#night105,#star104,#sock103').count()
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.locator("#read106").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.shining')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#glasses95',timeout=880)
    p.wait_for_selector('#read106')
    p.wait_for_selector('#read106',state='detached',timeout=6500)
    p.click('#homeLogo')
    assert not p.locator("#read106").count()
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants de polissage, double clic, bienvenue, reprise clavier, pixel')
