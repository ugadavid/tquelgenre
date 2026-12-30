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
    p.locator('#islandChoices button').nth(16).click()
    for t in [300,2900,7200,8600]:
        p.click('#again99')
        seek(t)
        p.click('#catch101')
        assert p.is_visible('#home[data-caught=clap]'), (t,errors)
        seek(420)
        assert p.is_visible('#fame96') and p.is_visible('#you115')
        def gap(t):
            seek(t)
            left=p.locator('#left115 ellipse').bounding_box()
            right=p.locator('#right115 ellipse').bounding_box()
            return right['x']-left['x']-left['width']
        assert gap(552)>0 and gap(672)<0 and gap(804)>0 and gap(924)<0
        seek(1080)
        assert not p.is_visible('#fame96') and p.is_visible('#eyes101')
        assert p.locator('#you115').text_content()=='TOI !'
        assert p.locator('#arrow96').evaluate('e=>new DOMMatrix(getComputedStyle(e).transform).b>.6')
        p.wait_for_selector('#home[data-caught]',state='detached')
        assert p.is_visible('#again99')
    p.click('#back99')
    # Forcer uniquement le choix et la pause initiale dans la copie en mémoire.
    html = Path(__file__).resolve().parents[1].joinpath('swipe/labo/index.html').read_text()
    html = html.replace('playlist[position++]()', 'spotlight()').replace('},delay)\n }\n function finishScene','},800)\n }\n function finishScene')
    from serve_labo import serve_labo
    p.route('https://labo.test/**',lambda r:serve_labo(r,html))
    p.goto('https://labo.test/#accueil')
    p.wait_for_selector('#home.spotlight')
    seek(5100)
    p.dblclick('#hPlay')
    assert p.is_visible('#home[data-caught=clap]'),errors
    p.click('#wSkip')
    p.wait_for_timeout(500)
    assert not p.is_visible('#you115')
    p.keyboard.press('ArrowRight')
    p.wait_for_timeout(1400)
    p.click('#homeLogo')
    assert not p.is_visible('#you115')
    assert '2 sur 16' in p.inner_text('#hSub')
    p.wait_for_selector('#home.spotlight')
    seek(7100)
    p.press('#hPlay','Enter')
    p.wait_for_selector('#home[data-caught=clap]',timeout=880)
    p.click('#homeLogo')
    assert not p.is_visible('#you115')
    assert '2 sur 16' in p.inner_text('#hSub')
    assert not errors and len(hits)==2,(errors,hits)
    print('OK 4 instants d’applaudissements, double clic, bienvenue, reprise clavier, pixel')
